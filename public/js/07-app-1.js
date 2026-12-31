// ================= TUDÁSFELMÉRŐ – HSK 2 / HSK 3 kérdések =================
// mean: szó jelentése · smean: mondat jelentése · fill: hiányzó szó · build: mondatépítés. Az első opció a helyes.
const HSKQ = {
  h2: [
    { t: 'mean', hz: '已经', py: 'yǐ jīng', o: ['már', 'még', 'mindig', 'soha'] },
    { t: 'mean', hz: '因为', py: 'yīn wèi', o: ['mert', 'ezért', 'de', 'ha'] },
    { t: 'mean', hz: '便宜', py: 'pián yi', o: ['olcsó', 'drága', 'kényelmes', 'gyors'] },
    { t: 'mean', hz: '准备', py: 'zhǔn bèi', o: ['készülni', 'pihenni', 'segíteni', 'utazni'] },
    { t: 'mean', hz: '觉得', py: 'jué de', o: ['úgy érzi, gondolja', 'tudja', 'látja', 'elfelejti'] },
    { t: 'mean', hz: '旅游', py: 'lǚ yóu', o: ['utazni, kirándulni', 'dolgozni', 'úszni', 'főzni'] },
    { t: 'mean', hz: '帮助', py: 'bāng zhù', o: ['segíteni', 'kérdezni', 'várni', 'tanítani'] },
    { t: 'smean', zh: '我已经吃饭了。', py: 'Wǒ yǐ jīng chī fàn le.', o: ['Már ettem.', 'Még nem ettem.', 'Enni szeretnék.', 'Holnap eszem.'] },
    { t: 'smean', zh: '因为下雨，所以我不去了。', py: 'Yīn wèi xià yǔ, suǒ yǐ wǒ bú qù le.', o: ['Mivel esik, nem megyek el.', 'Esik, de elmegyek.', 'Ha esik, elmegyek.', 'Tegnap esett, ezért nem mentem el.'] },
    { t: 'smean', zh: '他比我高。', py: 'Tā bǐ wǒ gāo.', o: ['Ő magasabb nálam.', 'Én magasabb vagyok nála.', 'Egyforma magasak vagyunk.', 'Ő nem magas.'] },
    { t: 'smean', zh: '你吃过北京烤鸭吗？', py: 'Nǐ chī guo Běi jīng kǎo yā ma?', o: ['Ettél már pekingi kacsát?', 'Szereted a pekingi kacsát?', 'Hol lehet pekingi kacsát enni?', 'Ma pekingi kacsát eszünk?'] },
    { t: 'fill', zh: '他正在___电视。', hu: 'Éppen tévét néz.', o: ['看|kàn', '看见|kàn jiàn', '听|tīng', '说|shuō'] },
    { t: 'fill', zh: '这件衣服太贵___。', hu: 'Ez a ruha túl drága.', o: ['了|le', '的|de', '吗|ma', '呢|ne'] },
    { t: 'fill', zh: '我还___去过中国。', hu: 'Még nem voltam Kínában.', o: ['没|méi', '不|bù', '别|bié', '很|hěn'] },
    { t: 'fill', zh: '他跑得很___。', hu: 'Gyorsan fut.', o: ['快|kuài', '快乐|kuài lè', '高兴|gāo xìng', '便宜|pián yi'] },
    { t: 'build', hu: 'Ő magasabb nálam.', s: '他|tā 比|bǐ 我|wǒ 高|gāo', x: '很|hěn 是|shì' },
  ],
  h3: [
    { t: 'mean', hz: '突然', py: 'tū rán', o: ['hirtelen', 'lassan', 'mindig', 'gyakran'] },
    { t: 'mean', hz: '担心', py: 'dān xīn', o: ['aggódni', 'örülni', 'mérgelődni', 'csodálkozni'] },
    { t: 'mean', hz: '环境', py: 'huán jìng', o: ['környezet', 'kormány', 'egészség', 'kultúra'] },
    { t: 'mean', hz: '满意', py: 'mǎn yì', o: ['elégedett', 'csalódott', 'ideges', 'fáradt'] },
    { t: 'mean', hz: '解决', py: 'jiě jué', o: ['megoldani', 'eldönteni', 'elmagyarázni', 'megérteni'] },
    { t: 'mean', hz: '经常', py: 'jīng cháng', o: ['gyakran', 'ritkán', 'néha', 'soha'] },
    { t: 'mean', hz: '终于', py: 'zhōng yú', o: ['végre', 'hirtelen', 'mégis', 'egyébként'] },
    { t: 'smean', zh: '我把作业写完了。', py: 'Wǒ bǎ zuò yè xiě wán le.', o: ['Befejeztem a házi feladatot.', 'Még nem kezdtem el a házit.', 'Elfelejtettem a házit.', 'Holnap írom meg a házit.'] },
    { t: 'smean', zh: '他被老师批评了。', py: 'Tā bèi lǎo shī pī píng le.', o: ['A tanár megszidta őt.', 'Ő megszidta a tanárt.', 'A tanár megdicsérte őt.', 'Ő tanár lett.'] },
    { t: 'smean', zh: '虽然很累，但是我很高兴。', py: 'Suī rán hěn lèi, dàn shì wǒ hěn gāo xìng.', o: ['Bár fáradt vagyok, boldog vagyok.', 'Mivel fáradt vagyok, nem vagyok boldog.', 'Ha fáradt vagyok, nem vagyok boldog.', 'Nem vagyok fáradt, és boldog vagyok.'] },
    { t: 'smean', zh: '你越说我越不明白。', py: 'Nǐ yuè shuō wǒ yuè bù míng bai.', o: ['Minél többet magyarázol, annál kevésbé értem.', 'Ha többet magyaráznál, akkor jobban megérteném.', 'Értem, amit mondasz.', 'Mondd el még egyszer, nem értem.'] },
    { t: 'fill', zh: '我___他借了一本书。', hu: 'Kölcsönkértem tőle egy könyvet.', o: ['跟|gēn', '把|bǎ', '被|bèi', '比|bǐ'] },
    { t: 'fill', zh: '门开___，请进。', hu: 'Nyitva van az ajtó, gyere be.', o: ['着|zhe', '过|guo', '的|de', '得|de'] },
    { t: 'fill', zh: '我听不___你说的话。', hu: 'Nem értem, amit mondasz.', o: ['懂|dǒng', '会|huì', '能|néng', '要|yào'] },
    { t: 'fill', zh: '他汉语说___很好。', hu: 'Nagyon jól beszél kínaiul.', o: ['得|de', '的|de', '地|de', '了|le'] },
    { t: 'build', hu: 'Befejeztem a házi feladatot.', s: '我|wǒ 把|bǎ 作业|zuò_yè 写|xiě 完|wán 了|le', x: '被|bèi 过|guo' },
  ],
};
function parseSent([hu, str]) {
  const toks = str.split(' ').map(t => { const [hz, py] = t.split('|'); return { hz: hz.replace(/_/g, ' '), py: py.replace(/_/g, ' ') }; });
  const q = hu.trim().endsWith('?');
  return { hu, toks, zh: ZH ? toks.map(t => t.hz).join('') + (q ? '？' : '。') : toks.map(t => t.hz).join(' ') + (q ? '؟' : '.'), py: toks.map(t => t.py).join(' ') + (q ? '?' : '.') };
}
const PAL = ['#e0412f', '#de8424', '#2e9a5c', '#2f6fd0', '#8e4ec6', '#c2417a', '#0f8f8a', '#6b5a4a', '#b5671f', '#3c7d3a'];
function wordFrom(s, u) {
  if (!s.includes('|')) return W(s);
  const [hz, py, hu] = s.split('|');
  let w = BASE.find(x => x.hz === hz && x.py === py);
  if (!w) { w = { id: hz + '|' + py, hz, py, hu, cat: u.t, lvl: u.lvl, track: u.track }; BASE.push(w); }
  return w;
}
UNITS.forEach((u, ui) => { u.track = u.track || 'main'; u.lvl = u.track === 'main' ? (u.lvl || 1) : 0; if (u.track === 'main') u.track = 'h' + u.lvl; u.col = u.col || PAL[ui % PAL.length]; u.L = u.L.map(ws => ws.map(s => wordFrom(s, u))); });
function parseDlg(d) {
  return { t: d.t, ctx: d.ctx, lines: d.lines.map(str => { const [who, zh, py, hu, ...wr] = str.split('|'); return { who, zh, py, hu, wrong: wr.map(x => { const [z, p] = x.split('~'); return { zh: z, py: p }; }) }; }) };
}
const ORDER = UNITS.map((u, i) => i).sort((a, b) => (UNITS[b].first ? 1 : 0) - (UNITS[a].first ? 1 : 0) || a - b);
const LESSONS = [];
ORDER.forEach(ui => { const u = UNITS[ui];
  u.L.forEach((ws, li) => LESSONS.push({ key: `u${ui}l${li}`, ui, track: u.track, type: 'w', words: ws, title: (u.track === 'abc' && !u.S.length ? 'Betűk' : 'Szavak') + (u.L.length > 1 ? ` ${li + 1}` : '') }));
  if (u.S.length) LESSONS.push({ key: `u${ui}s`, ui, track: u.track, type: 's', words: u.L.flat(), sents: u.S.map(parseSent), title: 'Mondatok' });
  (u.D || []).forEach((d, di) => LESSONS.push({ key: `u${ui}d${di}`, ui, track: u.track, type: 'd', words: [], d: parseDlg(d), title: d.t }));
});

// ================= ÁLLAPOT =================
const KEY = LCFG.key;
const store = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } },
  set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
};
const DEF = { progress: {}, days: {}, custom: [], done: {}, xp: 0, settings: { goal: 20, showPy: true, autoSpeak: true, rate: 0.8, listenOn: true, noListenUntil: 0 } };
let S = Object.assign({}, DEF, store.get() || {});
S.settings = Object.assign({}, DEF.settings, S.settings || {});
// ---- mentés: helyben + a saját szerverre, ha az app onnan fut ----
const SYNC = { on: false, ok: null, at: 0, timer: null };
function syncNote() {
  const n = document.getElementById('syncNote'); if (!n) return;
  n.textContent = !SYNC.on ? 'A haladásod ebben a böngészőben tárolódik, ezen az eszközön.'
    : SYNC.ok === false ? 'A szerver most nem érhető el. Helyben mentve, és szinkronizálom, amint újra elérhető.'
    : `A haladásod a szervereden is mentve van${SYNC.at ? ', utoljára ' + new Date(SYNC.at).toLocaleTimeString('hu-HU', { hour: '2-digit', minute: '2-digit' }) : ''}. Bármelyik eszközön ugyanott folytatod.`;
}
async function pushState(keepalive) {
  if (!SYNC.on) return;
  clearTimeout(SYNC.timer);
  try {
    const r = await fetch('api/state/' + KEY, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(S), keepalive: !!keepalive });
    SYNC.ok = r.ok; if (r.ok) SYNC.at = Date.now();
  } catch (e) { SYNC.ok = false; }
  syncNote();
}
function applyRemote(data) {
  S = Object.assign({}, DEF, data); S.settings = Object.assign({}, DEF.settings, S.settings || {});
  store.set(S);
  if (typeof L !== 'undefined' && L) return;
  if (typeof R !== 'undefined' && R) return;
  try { renderHeader(); show(document.querySelector('.view.on').id); } catch (e) {}
}
async function pullState() {
  try {
    const r = await fetch('api/state/' + KEY, { cache: 'no-store' });
    if (r.status === 404) { SYNC.on = true; SYNC.ok = true; if (!S.savedAt) S.savedAt = Date.now(); return pushState(); }
    if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) return;
    const j = await r.json(); if (!j || typeof j.data !== 'object') return;
    SYNC.on = true; SYNC.ok = true; SYNC.at = j.updatedAt || 0;
    if (!S.savedAt || (j.data.savedAt || 0) > S.savedAt) applyRemote(j.data);
    else if ((S.savedAt || 0) > (j.data.savedAt || 0)) pushState();
  } catch (e) { /* nincs szerver (pl. előnézet) – marad a helyi mentés */ }
  syncNote();
}
const save = () => { S.savedAt = Date.now(); store.set(S); if (SYNC.on) { clearTimeout(SYNC.timer); SYNC.timer = setTimeout(pushState, 700); } };
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
const dayStat = (d = today()) => (S.days[d] = S.days[d] || { reviews: 0, xp: 0 });
const allWords = () => BASE.concat(S.custom);
const byId = id => allWords().find(w => w.id === id);
const INTERVAL = [0, 1, 3, 7, 14, 30, 60];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2200); }

// ================= PINYIN =================
const MARKS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', 'ü': 'ǖǘǚǜ' };
function toneOf(s) { if (!ZH) return 0; for (const ch of s.toLowerCase()) for (const k in MARKS) { const i = MARKS[k].indexOf(ch); if (i >= 0) return i + 1; } return 5; }
const stripTone = s => s.normalize('NFD').replace(/[̀-̇̉-ͯ]/g, '').normalize('NFC');
function markSyl(syl, t) {
  syl = syl.replace(/u:|v/gi, 'ü');
  if (t < 1 || t > 4) return syl;
  const low = syl.toLowerCase(); let idx = -1;
  if (low.includes('a')) idx = low.indexOf('a');
  else if (low.includes('e')) idx = low.indexOf('e');
  else if (low.includes('ou')) idx = low.indexOf('o');
  else for (let i = low.length - 1; i >= 0; i--) if ('aeiouü'.includes(low[i])) { idx = i; break; }
  if (idx < 0) return syl;
  let m = MARKS[low[idx]][t - 1]; if (syl[idx] !== low[idx]) m = m.toUpperCase();
  return syl.slice(0, idx) + m + syl.slice(idx + 1);
}
const numToMark = s => s.replace(/([a-zA-Zü:]+)([0-5])/g, (_, syl, t) => markSyl(syl, +t));
const pyHTML = py => !ZH ? esc(py) : py.split(' ').map(s => `<span class="t${toneOf(s)}">${esc(s)}</span>`).join(' ');
function hzHTML(w) {
  if (!ZH) return esc(w.hz);
  const c = [...w.hz], s = w.py.split(' ');
  return c.length === s.length ? c.map((ch, i) => `<span class="t${toneOf(s[i])}">${esc(ch)}</span>`).join('') : esc(w.hz);
}
const sentHzHTML = s => s.toks.map(hzHTML).join(ZH ? '' : ' ');
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[\s?.]+/g, '');
function toneVariants(py) {
  const syl = py.split(' '), base = syl.map(stripTone), cor = syl.map(toneOf), seen = new Set([py]), out = [];
  if (syl.length === 1) return shuffle([1, 2, 3, 4, 5].filter(t => t !== cor[0])).slice(0, 3).map(t => markSyl(base[0], t));
  let g = 0;
  while (out.length < 3 && g++ < 300) {
    const v = base.map((b, i) => markSyl(b, Math.random() < .6 ? 1 + Math.floor(Math.random() * 4) : cor[i])).join(' ');
    if (!seen.has(v)) { seen.add(v); out.push(v); }
  }
  return out;
}

// ================= FELOLVASÁS =================
let voices = [], warned = false;
const loadVoices = () => { try { voices = speechSynthesis.getVoices(); } catch (e) {} if (typeof onVoicesLoaded === 'function') onVoicesLoaded(); };
// ---- a legjobb elérhető hang kiválasztása ----
const vlang = v => (v.lang || '').replace('_', '-').toLowerCase();
function langVoices() { const p = LCFG.speech.slice(0, 2).toLowerCase(); return voices.filter(v => vlang(v).startsWith(p) || LCFG.vre.test(v.lang || '')); }
function voiceTier(v) {
  const id = (v.name + ' ' + (v.voiceURI || '')).toLowerCase();
  if (/eloquence|novelty|compact|espeak/.test(id) || /\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/.test(id)) return 0;
  if (/premium/.test(id)) return 4;
  if (/enhanced|natural|neural|wavenet|siri/.test(id)) return 3;
  if (/online|google/.test(id)) return 2;
  return 1;
}
function voiceScore(v) {
  let s = voiceTier(v) * 100;
  if (vlang(v) === LCFG.speech.toLowerCase()) s += 15;
  if (ZH && /hk|tw|yue|canton/i.test((v.lang || '') + v.name)) s -= 80;
  if (v.localService === false) s += 5;
  return s;
}
const sortedVoices = () => langVoices().slice().sort((a, b) => voiceScore(b) - voiceScore(a));
function bestVoice() { const vs = sortedVoices(); if (!vs.length) return null; return (S.settings.voiceName && vs.find(v => v.name === S.settings.voiceName)) || vs[0]; }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
const listenOff = () => !S.settings.listenOn || Date.now() < (S.settings.noListenUntil || 0);
function autoSay(text) { if (S.settings.autoSpeak && !listenOff()) speak(text); }
function pauseListening() {
  S.settings.noListenUntil = Date.now() + 3600e3; save();
  stopAudio();
  toast('Hallgatós feladatok kikapcsolva 1 órára. A Profilban visszakapcsolhatod.');
}
// ---- felvett hangok a szerverről (tools/hangok.sh készíti); ahol nincs, a telefon felolvasója szól ----
const AUD_BASE = `audio/${LANGC}/`;
let AUD = null, audQ = [], audCur = null;
fetch(AUD_BASE + 'index.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null)
  .then(j => { if (j && typeof j === 'object' && Object.keys(j).length) { AUD = j; if (typeof onVoicesLoaded === 'function') onVoicesLoaded(); } }).catch(() => {});
const audEl = new Audio();
try { audEl.preload = 'auto'; audEl.preservesPitch = true; audEl.webkitPreservesPitch = true; } catch (e) {}
const audCount = () => AUD ? Object.keys(AUD).length : 0;
function audUrl(text, pitch) {
  if (!AUD || !text) return null;
  const b = pitch && typeof PITCH !== 'undefined' && pitch === PITCH.B;
  const f = b ? (AUD['B|' + text] || AUD[text]) : (AUD[text] || AUD['B|' + text]);
  return f ? AUD_BASE + f.split('/').map(encodeURIComponent).join('/') : null;
}
function stopAudio() { audQ = []; audCur = null; try { audEl.pause(); } catch (e) {} try { speechSynthesis.cancel(); } catch (e) {} }
function playAud(it) {
  audCur = it;
  try { speechSynthesis.cancel(); } catch (e) {}
  const r = Math.max(0.5, Math.min(1.5, (S.settings.rate || 0.8) / 0.8));
  audEl.src = it.url; audEl.defaultPlaybackRate = r; audEl.playbackRate = r;
  const pr = audEl.play();
  if (pr && pr.catch) pr.catch(() => { if (audCur === it) { audCur = null; ttsSpeak(it.text, it.pitch); } });
}
audEl.onended = () => { audCur = null; const n = audQ.shift(); if (n) n.url ? playAud(n) : (ttsSpeak(n.text, n.pitch), audEl.onended()); };
audEl.onerror = () => { const it = audCur; if (!it) return; audCur = null; ttsSpeak(it.text, it.pitch); };
function sayAll(items) {
  items = (items || []).filter(it => it && it.text);
  if (!items.length) return;
  if (items.every(it => audUrl(it.text, it.pitch))) {
    stopAudio(); audQ = items.slice(1).map(it => ({ text: it.text, pitch: it.pitch, url: audUrl(it.text, it.pitch) }));
    return playAud({ text: items[0].text, pitch: items[0].pitch, url: audUrl(items[0].text, items[0].pitch) });
  }
  if (!('speechSynthesis' in window)) return speak(items[0].text);
  try { stopAudio(); items.forEach(it => ttsSpeak(it.text, it.pitch, true)); } catch (e) {}
}
function speak(text, pitch, queue) {
  if (!text) return;
  const url = audUrl(text, pitch);
  if (!url) { try { audEl.pause(); } catch (e) {} return ttsSpeak(text, pitch, queue); }
  const it = { text, pitch, url };
  if (queue && audCur) { audQ.push(it); return; }
  audQ = []; playAud(it);
}
function ttsSpeak(text, pitch, queue) {
  if (!text) return;
  if (!('speechSynthesis' in window)) { if (!warned) { warned = true; toast('Ez a böngésző nem tud felolvasni.'); } return; }
  try {
    if (!queue) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = LCFG.speech; u.rate = S.settings.rate; if (pitch) u.pitch = pitch;
    const v = bestVoice();
    if (v) u.voice = v; else if (voices.length && !warned) { warned = true; toast(`Nincs ${LCFG.adj} hang telepítve – a telefon beállításaiban (Kisegítő lehetőségek › Felolvasás) adhatsz hozzá.`); }
    speechSynthesis.speak(u);
  } catch (e) {}
}

// ================= FEJLÉC / NAV =================
function streak() {
  const act = d => S.days[d] && (S.days[d].xp || S.days[d].reviews);
  let d = today(), n = 0; if (!act(d)) d--;
  while (act(d)) { n++; d--; }
  return n;
}
const dueWords = () => { const t = today(); return allWords().filter(w => S.progress[w.id] && S.progress[w.id].due <= t); };
function renderHeader() {
  $('#hStreak').textContent = streak();
  const xp = dayStat().xp, g = S.settings.goal;
  $('#hXp').textContent = `${xp}/${g}`;
  const p = Math.min(1, xp / g) * 94.2;
  $('#ringArc').setAttribute('stroke-dasharray', `${p} 100`);
  $('#ringArc').setAttribute('stroke', xp >= g ? 'var(--ok)' : 'var(--warn)');
  const d = dueWords().length;
  $('#dueBadge').textContent = d; $('#dueBadge').classList.toggle('hidden', !d);
}
function show(v) {
  $$('.view').forEach(x => x.classList.toggle('on', x.id === v));
  $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.v === v));
  if (v === 'v-path') renderPath();
  if (v === 'v-review') renderReviewHome();
  if (v === 'v-dict') renderDict();
  if (v === 'v-prof') renderProfile();
  renderHeader(); window.scrollTo(0, 0);
}
$$('.tab').forEach(t => t.onclick = () => show(t.dataset.v));

// ================= ÚTVONAL =================
const ZH_TRACKS = {
  h1: { n: 'HSK 1', d: 'Alapok: köszönés, számok, család, étel, idő, helyek – kb. 150 szó' },
  h2: { n: 'HSK 2', d: 'Hétköznapok: 了/过/正在, kötőszavak, összehasonlítás, utazás, munka' },
  h3: { n: 'HSK 3', d: 'Haladó szerkezetek: 把/被, 越…越, eredmény- és módkomplementek' },
  life: { n: 'Helyzetek', d: 'Kész mondatok valós helyzetekre: étterem, taxi, bolt, szálloda, munka' },
  el: { n: 'Villamosság', d: 'Kábelszerelés, berendezések, napelempark, mérés – és márkanevek' },
  sl: { n: 'Szleng', d: 'Laza beszélt nyelv és internetes szleng' },
  dlg: { n: 'Párbeszéd', d: 'Valós beszélgetések: hallgasd meg, aztán te válaszolsz. Bármelyiket elkezdheted.' },
};
const TRACKS = ZH ? ZH_TRACKS : AR_TRACKS;
const unlocked = i => { const t = LESSONS[i].track; if (t === 'dlg') return true; for (let j = i - 1; j >= 0; j--) if (LESSONS[j].track === t) return !!S.done[LESSONS[j].key]; return true; };
const curTrack = () => TRACKS[S.track] ? S.track : Object.keys(TRACKS)[0];
const curIdx = (t = curTrack()) => { const i = LESSONS.findIndex(l => l.track === t && !S.done[l.key]); return i < 0 ? LESSONS.length : i; };
const LVLDESC = { 1: 'Alapok', 2: 'Hétköznapok', 3: 'Haladó szerkezetek' };
const OFFS = [0, 55, 80, 55, 0, -55, -80, -55];
function lessonPreview(l) {
  if (l.type === 'w') return `<small class="hz">${l.words.slice(0, 5).map(w => esc(w.hz)).join(ZH ? '　' : '، ')}</small>`;
  if (l.type === 's') return `<small>${l.sents.length} mondat összerakása és megértése</small>`;
  return `<small>${esc(l.d.ctx)}</small>`;
}
function renderPath() {
  const tr = curTrack(), cur = curIdx(tr); let un = 0;
  const pl = S.placement;
  let html = `<nav class="tracks" aria-label="Témák">${Object.entries(TRACKS).map(([key, t]) => { const ls = LESSONS.filter(l => l.track === key); return `<button class="trk ${key === tr ? 'on' : ''}" data-t="${key}"><b>${t.n}</b><small>${ls.filter(l => S.done[l.key]).length} / ${ls.length}</small></button>`; }).join('')}</nav>`;
  html += `<p class="track-d">${esc(TRACKS[tr].d)}</p>`;
  if (ZH && /^h\d$/.test(tr)) html += `<div class="note-row"><div class="grow"><b>Tudásfelmérő</b><span>${pl ? `Legutóbbi eredmény: ${esc(pl.level)}` : 'Kb. 5 perc. Megmutatja a szintedet, és átugorhatod, ami már megy.'}</span></div><button class="btn ${pl ? 'ghost' : 'primary'}" id="tstGo" style="padding:9px 14px">${pl ? 'Újra' : 'Indítás'}</button></div>`;
  ORDER.forEach(ui => { const u = UNITS[ui];
    if (u.track !== tr) return; un++;
    const ls = LESSONS.map((l, i) => ({ l, i })).filter(x => x.l.ui === ui);
    const doneN = ls.filter(x => S.done[x.l.key]).length;
    html += `<section class="chap"><header class="chap-h"><span class="chap-no">${un}.</span><div class="chap-t"><h3>${esc(u.t)}</h3><span>${doneN === ls.length ? 'Kész' : `${doneN} / ${ls.length} kész`}</span></div><span class="chap-g hz" aria-hidden="true">${esc(u.ic)}</span></header><ol class="lessons">`;
    ls.forEach(({ l, i }) => {
      const st = S.done[l.key] ? 'done' : unlocked(i) ? 'open' : 'locked';
      const stat = st === 'done' ? `<span class="st">${'★'.repeat(S.done[l.key])}</span>` : i === cur ? 'Következő' : st === 'locked' ? 'Zárva' : '';
      html += `<li><button class="lrow ${st} ${i === cur ? 'cur' : ''}" data-i="${i}"><span class="lmark"></span><span class="lt"><b>${esc(l.title)}</b>${lessonPreview(l)}</span><span class="lstat">${stat}</span></button></li>`;
    });
    html += `</ol>${GRAM[u.t] ? `<button class="gram-link" data-g="${ui}">Nyelvtani magyarázat</button>` : ''}</section>`;
  });
  if (cur >= LESSONS.length) html += `<div class="all-done"><h3>A(z) ${esc(TRACKS[tr].n)} téma minden leckéje kész.</h3><p class="muted" style="margin:0">Az Ismétlés fülön tartsd frissen a szavakat, vagy válassz egy másik témát fent.</p></div>`;
  $('#path').innerHTML = html;
  $$('.lrow').forEach(n => n.onclick = () => openSheet(+n.dataset.i));
  $$('.gram-link').forEach(b => b.onclick = () => openGram(+b.dataset.g));
  const tg = $('#tstGo'); if (tg) tg.onclick = startTest;
  $$('.trk').forEach(b => b.onclick = () => { S.track = b.dataset.t; save(); renderPath(); window.scrollTo(0, 0); });
  const c = $('.lrow.cur'); if (c && c.closest('.chap') !== $('.chap')) setTimeout(() => c.scrollIntoView({ block: 'center', behavior: 'smooth' }), 60);
}
function openSheet(i) {
  const l = LESSONS[i], u = UNITS[l.ui], ok = unlocked(i), done = S.done[l.key];
  const body = l.type === 'd'
    ? `<p>${esc(l.d.ctx)}</p><p class="small muted">${l.d.lines.length} soros párbeszéd, ebből ${l.d.lines.filter(x => x.who === 'B').length} sor a tiéd.</p>`
    : l.type === 'w'
    ? `<div class="wchips">${l.words.map(w => `<div class="wchip"><span class="hz">${hzHTML(w)}</span><small>${esc(w.hu)}</small></div>`).join('')}</div>`
    : `<p class="muted">Rakj össze ${l.sents.length} mondatot az egység szavaiból, és értsd meg őket hallás után is.</p>`;
  $('#sheetHost').innerHTML = `<div class="overlay" id="ov"><div class="sheet" role="dialog" aria-modal="true"><p class="sheet-k">${esc(u.t)}</p><h2>${esc(l.title)}</h2>${body}
    ${ok ? `<button class="btn primary block" id="goL">${done ? 'Gyakorlás újra' : 'Kezdés'}</button><p class="small muted" style="text-align:center;margin:6px 0 0">+${done ? 5 : 10} XP</p>` : `<p class="muted">Ez a lecke még zárva van. Végezd el az előzőt, vagy ugorj ide egy rövid teszttel.</p>`}
    ${GRAM[u.t] ? `<button class="btn ghost block" id="grL" style="margin-top:12px">Nyelvtani magyarázat</button>` : ''}
    ${!done && l.track !== 'dlg' ? `<button class="btn ghost block" id="skL" style="margin-top:10px">${ok ? 'Átugrom teszttel' : 'Ugrás ide teszttel'}</button><p class="small muted" style="text-align:center;margin:6px 0 0">${skipInfo(i)}</p>` : ''}
    <button class="btn text block" id="clS" style="margin-top:8px">Bezárás</button></div></div>`;
  $('#ov').onclick = e => { if (e.target.id === 'ov') closeSheet(); };
  $('#clS').onclick = closeSheet;
  if (ok) $('#goL').onclick = () => { closeSheet(); startLesson(i); };
  if (!done && l.track !== 'dlg') $('#skL').onclick = () => { closeSheet(); startSkip(i); };
  if (GRAM[u.t]) $('#grL').onclick = () => openGram(l.ui);
}
const hzWrap = t => esc(t).replace(ZH ? /([\u3400-\u9fff，。？！、：；…（）]+)/g : /([\u0600-\u06FF][\u0600-\u06FF\u064B-\u0652 ،؟]*[\u0600-\u06FF؟]|[\u0600-\u06FF])/g, '<span class="hz" style="font-size:1.2em">$1</span>').replace(/\n/g, '<br>');
const gramHTML = ui => (GRAM[UNITS[ui].t] || []).map(([h, t]) => `<div class="gnote"><h3>${hzWrap(h)}</h3><div>${hzWrap(t)}</div></div>`).join('');
function openGram(ui) {
  const u = UNITS[ui];
  $('#sheetHost').innerHTML = `<div class="overlay" id="ov"><div class="sheet" role="dialog" aria-modal="true"><p class="sheet-k">Nyelvtan</p><h2 style="margin-bottom:14px">${esc(u.t)}</h2>${gramHTML(ui)}<button class="btn primary block" id="clS" style="margin-top:6px">Értem</button></div></div>`;
  $('#ov').onclick = e => { if (e.target.id === 'ov') closeSheet(); };
  $('#clS').onclick = closeSheet;
}
function skipRange(i) { const t = LESSONS[i].track; return LESSONS.slice(curIdx(t), i + 1).filter(l => l.track === t); }
function skipInfo(i) { const n = skipRange(i).length; return `${n === 1 ? 'Ennek a leckének' : n + ' lecke'} anyagából kapsz kérdéseket. Három hibát véthetsz; a negyediknél nem sikerül az ugrás.`; }
const closeSheet = () => $('#sheetHost').innerHTML = '';
