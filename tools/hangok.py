"""Felolvasott hangok generálása a nyelvtanulóhoz.

A public/audio/szovegek-<nyelv>.json listában lévő szavakat és mondatokat
neurális hanggal MP3-ba menti (public/audio/<nyelv>/), és elkészíti az
index.json-t, amiből az app tudja, melyik szöveghez melyik fájl tartozik.
Újrafuttatva csak a hiányzókat készíti el.

Saját felvétel: tedd a public/audio/<nyelv>/sajat/ mappába, a fájl neve
legyen pontosan a szöveg, pl. sajat/你好.mp3 – ilyenkor az szól a gépi helyett.

Futtatás: sh tools/hangok.sh   (vagy: python tools/hangok.py [zh] [ar])
"""
import asyncio
import hashlib
import json
import os
import shutil
import sys
import time

import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = os.path.join(ROOT, 'public', 'audio')
# A = alap hang (női), B = a párbeszédek másik szereplője (férfi)
VOICES = {
    'zh': {'A': 'zh-CN-XiaoxiaoNeural', 'B': 'zh-CN-YunxiNeural'},
    'ar': {'A': 'ar-SA-ZariyahNeural', 'B': 'ar-SA-HamedNeural'},
}
RATE = '-10%'          # kicsit lassabb, tanuláshoz
PARALLEL = 4           # egyszerre ennyi kérés
SAVE_EVERY = 100       # ennyi új fájl után frissíti az index.json-t
SLEEP = float(os.environ.get("HANGOK_SLEEP", "1"))


# Csend a hang elejére és végére: a telefon lejátszója különben levágja az első/utolsó hangokat.
PAD_START_MS = 350
PAD_END_S = 0.35
VER = 'p1'   # ha a feldolgozás változik, ezt kell átírni – a régi fájlokat újrafeldolgozza


def fname(voice, text, ver=VER):
    key = f'{voice}|{RATE}|{text}' + (f'|{ver}' if ver else '')
    return hashlib.md5(key.encode('utf-8')).hexdigest()[:16] + '.mp3'


async def pad(src, dst):
    """Csendet tesz a hang elé és mögé, és egységes MP3-ba menti."""
    part = dst + '.part'
    proc = await asyncio.create_subprocess_exec(
        'ffmpeg', '-loglevel', 'error', '-y', '-i', src,
        '-af', f'adelay={PAD_START_MS}:all=1,apad=pad_dur={PAD_END_S}',
        '-ac', '1', '-ar', '24000', '-b:a', '64k', '-f', 'mp3', part)
    await proc.wait()
    if proc.returncode != 0 or not os.path.exists(part) or os.path.getsize(part) < 400:
        try:
            os.remove(part)
        except OSError:
            pass
        return False
    os.replace(part, dst)
    return True


def write_index(lang, items):
    folder = os.path.join(AUDIO, lang)
    idx = {}
    for text, who in items:
        f = fname(VOICES[lang][who], text)
        if os.path.exists(os.path.join(folder, f)):
            idx[('B|' if who == 'B' else '') + text] = f
    own = os.path.join(folder, 'sajat')
    if os.path.isdir(own):
        for f in sorted(os.listdir(own)):
            if f.lower().endswith('.mp3'):
                idx[f[:-4]] = 'sajat/' + f
    tmp = os.path.join(folder, 'index.json.tmp')
    with open(tmp, 'w', encoding='utf-8') as fh:
        json.dump(idx, fh, ensure_ascii=False, separators=(',', ':'))
    os.replace(tmp, os.path.join(folder, 'index.json'))
    return len(idx)


async def make(text, voice, path):
    err = None
    for attempt in range(5):
        try:
            part = path + '.raw'
            await edge_tts.Communicate(text, voice, rate=RATE).save(part)
            if os.path.getsize(part) < 400:
                raise RuntimeError('üres hangfájl jött vissza')
            ok = await pad(part, path)
            os.remove(part)
            if not ok:
                raise RuntimeError('a hang feldolgozása nem sikerült')
            return True
        except Exception as e:  # hálózati hiba, túl sok kérés stb. – vár és újrapróbálja
            err = e
            try:
                os.remove(part)
            except OSError:
                pass
            await asyncio.sleep(3 * (attempt + 1) * SLEEP)
    print(f'  nem sikerült: {text}  ({err})', flush=True)
    return False


async def run_lang(lang):
    src = os.path.join(AUDIO, f'szovegek-{lang}.json')
    if not os.path.exists(src):
        print(f'{lang}: nincs szöveglista ({src})')
        return
    with open(src, encoding='utf-8') as fh:
        items = [(t, 'B' if w == 'B' else 'A') for t, w in json.load(fh)]
    folder = os.path.join(AUDIO, lang)
    os.makedirs(folder, exist_ok=True)
    todo = [(t, w) for t, w in items if not os.path.exists(os.path.join(folder, fname(VOICES[lang][w], t)))]
    print(f'{lang}: {len(items)} szöveg, ebből {len(todo)} elkészítendő', flush=True)
    sem = asyncio.Semaphore(PARALLEL)
    done = ok = 0
    t0 = time.time()

    async def one(text, who):
        nonlocal done, ok
        async with sem:
            voice = VOICES[lang][who]
            dst = os.path.join(folder, fname(voice, text))
            old = os.path.join(folder, fname(voice, text, ver=''))
            if os.path.exists(old) and await pad(old, dst):   # régi, vágatlan fájl: csak újrafeldolgozza
                os.remove(old)
                ok += 1
            elif await make(text, voice, dst):
                ok += 1
            done += 1
            if done % SAVE_EVERY == 0:
                write_index(lang, items)
                print(f'  {lang}: {done}/{len(todo)} kész ({int(time.time() - t0)} mp)', flush=True)

    await asyncio.gather(*(one(t, w) for t, w in todo))
    n = write_index(lang, items)
    print(f'{lang}: kész, {ok} új fájl, összesen {n} hang az indexben', flush=True)


async def main():
    if not shutil.which('ffmpeg'):
        sys.exit('Hiányzik az ffmpeg (a tools/hangok.sh telepíti).')
    langs = [a for a in sys.argv[1:] if a in VOICES] or list(VOICES)
    for lang in langs:
        await run_lang(lang)


if __name__ == '__main__':
    asyncio.run(main())
