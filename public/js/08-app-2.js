// ================= LECKE =================
let L = null;
function optionPool(lesson) {
  const learned = LESSONS.filter(l => S.done[l.key]).flatMap(l => l.words);
  const m = new Map(); lesson.words.concat(learned).forEach(w => m.set(w.id, w));
  return [...m.values()];
}
function buildQueue(lesson) {
  const q = [], u = UNITS[lesson.ui];
  if (lesson.type === 'd') {
    const d = lesson.d, mine = d.lines.map((x, i) => ({ x, i })).filter(o => o.x.who === 'B');
    q.push({ k: 'dread', d });
    mine.forEach(o => q.push({ k: 'dturn', d, i: o.i }));
    shuffle(mine.filter(o => lineToks(o.x).length >= 3 && lineToks(o.x).length <= 9)).slice(0, 2).forEach(o => q.push({ k: 'build', s: lineSent(o.x), extra: dlgExtra(d, o.x) }));
    const theirs = d.lines.map((x, i) => ({ x, i })).filter(o => o.x.who === 'A');
    if (theirs.length) q.push({ k: 'dlisten', d, i: shuffle(theirs)[0].i });
    q.push({ k: 'dread', d, final: true });
    return q;
  }
  if (GRAM[u.t] && (lesson.key.endsWith('l0') || lesson.type === 's')) q.push({ k: 'gram', ui: lesson.ui, again: lesson.type === 's' });
  if (lesson.type === 'w') {
    const ws = lesson.words, letters = u.pron || (u.track === 'abc' && !u.S.length);
    // 1. bemutatás + azonnali felismerés
    ws.forEach(w => { q.push({ k: 'intro', w }); q.push({ k: 'mc', m: 'hz2hu', w }); });
    q.push({ k: 'match', ws: shuffle(ws).slice(0, 4) });
    // 2. vegyes gyakorlás + korábbi szavak ismétlése
    const mix = []; ws.forEach(w => (u.pron ? ['listen', 'tone'] : [shuffle(['hu2hz', 'listen', 'tone'])[0]]).forEach(m => mix.push({ k: 'mc', m, w })));
    const rev = reviewWords(lesson, 3).map(w => ({ k: 'mc', m: shuffle(['hz2hu', 'hu2hz'])[0], w, rev: true }));
    q.push(...shuffle(mix.concat(rev)));
    // 3. aktív felidézés: beírás emlékezetből
    if (!letters) shuffle(ws).forEach(w => q.push({ k: 'type', w }));
  } else {
    q.push({ k: 'match', ws: shuffle(lesson.words).slice(0, 4) });
    const ss = shuffle(lesson.sents), later = [];
    for (let i = 0; i < ss.length; i += 2) {
      const a = ss[i], b = ss[i + 1];
      q.push({ k: 'sintro', s: a }); if (b) q.push({ k: 'sintro', s: b });
      if (b) { q.push({ k: 'smean', s: a, sents: lesson.sents }); q.push({ k: 'build', s: b }); later.push(a); }
      else q.push({ k: 'build', s: a });
    }
    const lw = shuffle(lesson.words);
    q.push(...shuffle(later.map(s => ({ k: 'build', s })).concat(lw.slice(0, 2).map(w => ({ k: 'mc', m: 'listen', w })))));
  }
  return q;
}
// korábbi leckék szavai közül a leggyengébbek (alacsony szint, régen látott)
function reviewWords(lesson, n) {
  const own = new Set(lesson.words.map(w => w.id));
  const pool = LESSONS.filter(l => l.track === lesson.track && S.done[l.key] && l.type === 'w').flatMap(l => l.words).filter(w => !own.has(w.id));
  const uniq = [...new Map(pool.map(w => [w.id, w])).values()];
  return shuffle(uniq).sort((a, b) => ((S.progress[a.id] || {}).box || 0) - ((S.progress[b.id] || {}).box || 0)).slice(0, n);
}
function startLesson(i) {
  const lesson = LESSONS[i];
  L = { i, lesson, pool: optionPool(lesson), queue: buildQueue(lesson), done: 0, correct: 0, wrong: 0, missed: new Map(), t0: Date.now(), ex: null };
  $('#lesson').classList.remove('hidden'); document.body.classList.add('locked');
  resetClose(); next();
}
function drawHearts() { const h = $('#lHearts'); h.classList.toggle('hidden', !L || !L.skip); if (L && L.skip) h.textContent = '♥'.repeat(Math.max(0, L.hearts)) + '♡'.repeat(3 - Math.max(0, L.hearts)); }
function resetClose() { drawHearts(); const b = $('#lClose'); b.classList.remove('armed'); b.textContent = '×'; delete b.dataset.armed; }
$('#lClose').onclick = () => {
  const b = $('#lClose');
  if (b.dataset.armed) { quitLesson(); return; }
  b.dataset.armed = 1; b.classList.add('armed'); b.textContent = 'Kilépés? A haladás elvész'; setTimeout(() => { if (L) resetClose(); }, 3000);
};
function quitLesson() { L = null; stopAudio(); $('#lesson').classList.add('hidden'); document.body.classList.remove('locked'); show($('.view.on').id); }
function setBar() { const tot = L.done + L.queue.length + (L.ex ? 1 : 0); $('#lBar').style.width = (L.done / Math.max(1, tot) * 100) + '%'; }
function next() {
  if (L.ex) L.done++;
  if (L.skip && L.hearts <= 0) return failSkip();
  L.ex = L.queue.shift() || null;
  if (!L.ex && L.test && testExtend()) L.ex = L.queue.shift();
  setBar();
  if (!L.ex) return L.test ? finishTest() : L.skip ? finishSkip() : finishLesson();
  L.sel = null; L.answered = false;
  $('#lFoot').className = 'l-foot'; $('#lBody').scrollTop = 0;
  ({ intro: rIntro, mc: rMC, match: rMatch, build: rBuild, smean: rSmean, fix: rFix, gram: rGram, dread: rDread, dturn: rDturn, dlisten: rDlisten, sintro: rSintro, type: rType })[L.ex.k](L.ex);
  if (L.ex && L.ex.rev) { const t = $('.l-title'); if (t) t.insertAdjacentHTML('beforebegin', '<div class="rev-tag">Ismétlés egy korábbi leckéből</div>'); }
  if (L.test) { const t = $('.l-title'); if (t) t.insertAdjacentHTML('beforebegin', `<div class="pill" style="margin-bottom:6px">${L.ex.sec[0] === 'u' ? 'HSK 1' : L.ex.sec === 'h2' ? 'HSK 2' : 'HSK 3'}</div>`); }
}
function foot(html) { $('#lFootIn').innerHTML = html; }
function checkFoot(enabled) {
  if (L.test) {
    foot(`<div class="row"><button class="btn" id="idk">Nem tudom</button><button class="btn green grow" id="chk" ${enabled ? '' : 'disabled'}>Tovább</button></div>`);
    $('#idk').onclick = () => { L.res.push({ sec: L.ex.sec, ok: false }); next(); };
  } else foot(`<button class="btn green block" id="chk" ${enabled ? '' : 'disabled'}>Ellenőrzés</button>`);
  $('#chk').onclick = check;
}
const pyOn = () => S.settings.showPy;

function exampleFor(w) {
  const t = w.track, uis = [L && L.lesson && L.lesson.ui != null ? L.lesson.ui : -1].concat(ORDER.filter(ui => UNITS[ui].track === t));
  for (const ui of uis) { if (ui < 0) continue; const s = UNITS[ui].S.map(parseSent).find(s => s.toks.some(x => x.hz === w.hz)); if (s) return s; }
  for (const u of UNITS) { const s = u.S.map(parseSent).find(s => s.toks.some(x => x.hz === w.hz)); if (s) return s; }
  return null;
}
function glossOf(t) { const w = BASE.find(x => x.hz === t.hz && stripTone(x.py).toLowerCase() === stripTone(t.py).toLowerCase()) || BASE.find(x => x.hz === t.hz); return w ? w.hu.split(/[,;(]/)[0].trim() : ''; }
const breakdown = s => `<div class="bd">${s.toks.map(t => `<div><span class="hz">${hzHTML(t)}</span>${esc(t.py)}<br>${esc(glossOf(t))}</div>`).join('')}</div>`;
// ---- párbeszéd ----
const PUNCT = /[，。？！、：；…（）,.?!:;"“”،؟]/;
function lineToks(x) {
  if (!ZH) { const ws = x.zh.replace(/[،؟.!?,:;]/g, ' ').split(/\s+/).filter(Boolean), ps = x.py.replace(/[,.?!;:]/g, ' ').split(/\s+/).filter(Boolean); return ws.length === ps.length ? ws.map((hz, i) => ({ hz, py: ps[i] })) : []; }
  const syl = x.py.split(/\s+/).map(p => p.replace(/[,.?!;:…"“”]/g, '')).filter(Boolean), out = []; let k = 0;
  for (const ch of x.zh) { if (PUNCT.test(ch) || ch === ' ') continue; if (ch === '儿' && k > 0 && /r$/.test(syl[k - 1]) && syl[k - 1] !== 'ér' && out.length) { out[out.length - 1].hz += ch; continue; } out.push({ hz: ch, py: syl[k++] || '' }); }
  return k === syl.length ? out : [];
}
function lineSent(x) { return { hu: x.hu, toks: lineToks(x), zh: x.zh, py: x.py }; }
function lineHTML(x) {
  if (!ZH) return esc(x.zh);
  const syl = x.py.split(/\s+/).map(p => p.replace(/[,.?!;:…"“”]/g, '')).filter(Boolean); let k = 0;
  return [...x.zh].map(ch => PUNCT.test(ch) ? esc(ch) : (ch === '儿' && k > 0 && /r$/.test(syl[k - 1]) && syl[k - 1] !== 'ér') ? `<span class="t${toneOf(syl[k - 1])}">${esc(ch)}</span>` : `<span class="t${toneOf(syl[k++] || '')}">${esc(ch)}</span>`).join('');
}
function dlgExtra(d, x) { const used = new Set(lineToks(x).map(t => t.hz)); const pool = shuffle(d.lines.flatMap(l => lineToks(l)).filter(t => !used.has(t.hz))); const out = []; for (const t of pool) { if (!out.some(o => o.hz === t.hz)) out.push(t); if (out.length === 2) break; } return out; }
const PITCH = { A: 1.15, B: 0.85 };
function bubble(x, i, opt = {}) {
  return `<div class="bub ${x.who === 'B' ? 'me' : ''} ${opt.dim ? 'dim' : ''}" data-li="${i}"><div class="who">${x.who === 'B' ? 'Te' : 'Ő'}</div><div class="hz bz">${lineHTML(x)}</div>${pyOn() ? `<div class="bpy">${esc(x.py)}</div>` : ''}<div class="bhu ${L && L.showHu ? '' : 'hidden'}">${esc(x.hu)}</div></div>`;
}
function bindBubbles(d) { $$('#lBody .bub').forEach(b => b.onclick = () => { const x = d.lines[+b.dataset.li]; speak(x.zh, PITCH[x.who]); }); }
function rDread({ d, final }) {
  if (L.showHu === undefined) L.showHu = false;
  const draw = () => {
    $('#lBody').innerHTML = `<div class="l-title">${final ? 'Most már érted? Hallgasd meg még egyszer.' : esc(d.t)}</div><div class="ctx">${esc(d.ctx)}</div>
      <div class="row" style="margin:6px 0 14px;gap:8px"><button class="btn ghost" id="playAll" style="padding:8px 12px;font-size:14px">${SPK} Lejátszás</button><button class="btn ghost" id="togHu" style="padding:8px 12px;font-size:14px">${L.showHu ? 'Fordítás elrejtése' : 'Fordítás mutatása'}</button></div>
      <div class="chat">${d.lines.map((x, i) => bubble(x, i)).join('')}</div><p class="small muted" style="text-align:center">Koppints egy buborékra a meghallgatáshoz.</p>`;
    bindBubbles(d);
    $('#playAll').onclick = () => sayAll(d.lines.map(x => ({ text: x.zh, pitch: PITCH[x.who] })));
    $('#togHu').onclick = () => { L.showHu = !L.showHu; draw(); };
  };
  draw();
  foot(`<button class="btn primary block" id="nx">${final ? 'Befejezés' : 'Gyakoroljuk!'}</button>`); $('#nx').onclick = next;
}
function rDturn(ex) {
  const { d, i } = ex, x = d.lines[i], prev = d.lines.slice(Math.max(0, i - 2), i);
  ex.opts = shuffle([{ ok: true, l: x }, ...x.wrong.map(w => ({ ok: false, l: w }))]).map(o => ({ ok: o.ok, html: `<span class="hz" style="font-size:22px;display:block">${esc(o.l.zh)}</span>${pyOn() ? `<small>${esc(o.l.py)}</small>` : ''}`, zh: o.l.zh }));
  ex.msg = `<span class="hz">${lineHTML(x)}</span><br>${esc(x.hu)}`; ex.say = x.zh;
  $('#lBody').innerHTML = `<div class="l-title">${prev.length ? 'Mit válaszolsz?' : 'Te kezded! Mit mondasz?'}</div><div class="ctx">${esc(d.ctx)}</div>
    <div class="chat">${prev.map((p, k) => bubble(p, i - prev.length + k, { dim: k < prev.length - 1 })).join('')}<div class="bub me ghost"><div class="who">Te</div><div class="bz">…</div></div></div>
    <div class="opts">${ex.opts.map((o, k) => `<button class="opt" data-i="${k}" style="text-align:left">${o.html}</button>`).join('')}</div>`;
  bindBubbles(d); bindOpts(); checkFoot(false);
  const last = prev[prev.length - 1]; if (last && last.who === 'A') autoSay(last.zh);
}
function rDlisten(ex) {
  const { d, i } = ex, x = d.lines[i], others = shuffle(d.lines.filter((l, k) => k !== i)).slice(0, 2);
  ex.opts = shuffle([{ ok: true, t: x.hu }, ...others.map(o => ({ ok: false, t: o.hu }))]).map(o => ({ ok: o.ok, html: esc(o.t) }));
  ex.msg = `<span class="hz">${lineHTML(x)}</span><br>${esc(x.py)}`; ex.say = x.zh;
  const off = listenOff();
  $('#lBody').innerHTML = `<div class="l-title">${off ? 'Mit jelent ez a mondat?' : 'Mit mondott?'}</div>${off ? `<div class="sentence"><div><div class="hz">${lineHTML(x)}</div>${pyOn() ? `<div class="py">${esc(x.py)}</div>` : ''}</div></div>` : `<button class="bigspk" id="sp">${SPK}</button>`}
    <div class="opts">${ex.opts.map((o, k) => `<button class="opt" data-i="${k}">${o.html}</button>`).join('')}</div>`;
  if (!off) { $('#sp').onclick = () => speak(x.zh, PITCH.A); speak(x.zh, PITCH.A); }
  bindOpts(); checkFoot(false);
}
function rSintro({ s }) {
  $('#lBody').innerHTML = `<div class="l-title">Új mondat</div><div class="sint"><button class="spk" id="sp" aria-label="Meghallgatom">${SPK}</button><div class="hz">${sentHzHTML(s)}</div>${pyOn() ? `<div class="py">${pyHTML(s.py)}</div>` : ''}<div class="hu">${esc(s.hu)}</div></div>
    <p class="small muted" style="margin:16px 0 6px">Szóról szóra:</p>${breakdown(s)}<p class="small muted">Nézd meg jól, és mondd ki hangosan – hamarosan neked kell összeraknod.</p>`;
  $('#sp').onclick = () => speak(s.zh); autoSay(s.zh);
  foot(`<button class="btn primary block" id="nx">Megjegyeztem</button>`); $('#nx').onclick = next;
}
const normType = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ʿʾ'’`\-\s.,!?0-9]/g, '').replace(/v/g, ZH ? 'u' : 'v');
function rType(ex) {
  const w = ex.w;
  $('#lBody').innerHTML = `<div class="l-title">Írd le ${ZH ? 'pinyinnel' : 'latin betűkkel'}, emlékezetből</div><div class="type-q">„${esc(w.hu)}”</div>
    <input class="type-in" id="typeIn" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${ZH ? 'pl. ni hao (tónusjel nem kell)' : 'pl. shukran'}">
    <button class="btn text" id="hintBtn" style="margin-top:10px;padding:6px 0">Segítség: mutasd az ${ZH ? 'írásjegyet' : 'arab írást'}</button><div class="hint-box hidden" id="hintBox"><span class="hz">${esc(w.hz)}</span></div>`;
  const inp = $('#typeIn'); setTimeout(() => { try { inp.focus(); } catch (e) {} }, 50);
  $('#hintBtn').onclick = () => { $('#hintBox').classList.remove('hidden'); $('#hintBtn').classList.add('hidden'); ex.hinted = true; };
  foot(`<div class="row"><button class="btn" id="idk">Nem tudom</button><button class="btn green grow" id="chk" disabled>Ellenőrzés</button></div>`);
  inp.oninput = () => { $('#chk').disabled = !inp.value.trim(); };
  inp.onkeydown = e => { if (e.key === 'Enter' && inp.value.trim() && !L.answered) checkType(); };
  $('#chk').onclick = () => checkType(false); $('#idk').onclick = () => checkType(true);
}
function checkType(gaveUp) {
  const ex = L.ex, w = ex.w, inp = $('#typeIn');
  const ok = !gaveUp && normType(inp.value) === normType(w.py);
  inp.disabled = true; inp.classList.add(ok ? 'ok' : 'bad');
  ok ? L.correct++ : (L.wrong++, L.missed.set(w.id, w));
  if (!ok) L.queue.push({ k: 'type', w });
  autoSay(w.hz);
  feedback(ok, ok ? 'Pontosan!' : 'A helyes válasz:', `<span class="hz">${hzHTML(w)}</span> ${pyHTML(w.py)} – ${esc(w.hu)}`);
}
function rGram({ ui, again }) {
  $('#lBody').innerHTML = `<div class="l-title">${again ? 'Ismétlés: nyelvtan' : 'Nyelvtan'}</div><p class="muted" style="margin:-12px 0 16px">${esc(UNITS[ui].t)}</p>${gramHTML(ui)}`;
  foot(`<button class="btn primary block" id="nx">Értem, kezdjük!</button>`); $('#nx').onclick = next;
}
function rIntro({ w }) {
  $('#lBody').innerHTML = `<div class="l-title">Új szó</div><div class="intro"><button class="spk" id="sp">${SPK}</button><div class="hz hzb">${hzHTML(w)}</div><div class="py">${pyHTML(w.py)}</div><div class="hu">${esc(w.hu)}</div>${(() => { const s = exampleFor(w); return s ? `<div class="ex-sent"><div class="ex-k">Példa <button class="spk" id="spEx" aria-label="Példa meghallgatása">${SPK}</button></div><div class="hz">${sentHzHTML(s)}</div><div style="font-weight:600">${esc(s.py)}</div><div class="muted">${esc(s.hu)}</div></div>` : ''; })()}</div><p class="muted small" style="text-align:center;margin-top:14px">${ZH ? 'A színek a tónust jelölik. ' : ''}Hallgasd meg, és mondd ki hangosan!</p>`;
  $('#sp').onclick = () => speak(w.hz);
  const se = $('#spEx'); if (se) se.onclick = () => speak(exampleFor(w).zh);
  autoSay(w.hz);
  foot(`<button class="btn primary block" id="nx">Tovább</button>`); $('#nx').onclick = next;
}
function pickOptions(w, key, mode) {
  const bad = x => x[key] === w[key] || (mode === 'listen' && norm(x.py) === norm(w.py));
  const out = [];
  for (const x of shuffle(L.pool).concat(shuffle(BASE))) { if (!bad(x) && !out.some(o => o[key] === x[key])) out.push(x); if (out.length === 3) break; }
  return shuffle([w, ...out]);
}
function rMC(ex) {
  if (ex.m === 'listen' && listenOff()) ex.m = Math.random() < .5 ? 'hu2hz' : 'hz2hu';
  if (!ZH && ex.m === 'tone') ex.m = 'tr';
  const { w, m } = ex; let title = '', prompt = '', opts, grid = false;
  if (m === 'hz2hu') {
    title = 'Mit jelent?';
    prompt = `<div class="prompt"><button class="spk" id="sp">${SPK}</button><div><div class="hz hzb">${esc(w.hz)}</div>${pyOn() ? `<div class="py">${pyHTML(w.py)}</div>` : ''}</div></div>`;
    opts = pickOptions(w, 'hu', m).map(x => ({ ok: x === w, html: esc(x.hu) }));
  } else if (m === 'hu2hz' || m === 'listen') {
    grid = true;
    title = m === 'hu2hz' ? `Melyik jelenti azt, hogy „${esc(w.hu)}”?` : 'Mit hallasz?';
    prompt = m === 'listen' ? `<button class="bigspk" id="sp">${SPK}</button><div style="text-align:center;margin:-10px 0 18px"><button class="btn text" id="noL" style="font-size:14px;padding:6px 10px">Most nem tudok hallgatni</button></div>` : '';
    opts = pickOptions(w, 'hz', m).map(x => ({ ok: x === w, html: `<span class="hz">${esc(x.hz)}</span>${pyOn() ? `<small>${esc(x.py)}</small>` : ''}` }));
  } else if (m === 'tr') {
    title = 'Hogyan ejtjük?';
    prompt = `<div class="prompt"><button class="spk" id="sp">${SPK}</button><div><div class="hz hzb">${esc(w.hz)}</div><div class="muted" style="font-weight:600">${esc(w.hu)}</div></div></div>`;
    opts = pickOptions(w, 'py', m).map(x => ({ ok: x === w, html: esc(x.py) }));
  } else {
    title = 'Melyik a helyes kiejtés?';
    prompt = `<div class="prompt"><button class="spk" id="sp">${SPK}</button><div><div class="hz hzb">${esc(w.hz)}</div><div class="muted" style="font-weight:700">${esc(w.hu)}</div></div></div>`;
    opts = shuffle([w.py, ...toneVariants(w.py)]).map(p => ({ ok: p === w.py, html: esc(p) }));
  }
  ex.opts = opts;
  $('#lBody').innerHTML = `<div class="l-title">${title}</div>${prompt}<div class="opts ${grid ? 'grid2' : ''}">${opts.map((o, i) => `<button class="opt" data-i="${i}">${o.html}</button>`).join('')}</div>`;
  const sp = $('#sp'); if (sp) sp.onclick = () => speak(w.hz);
  if (m === 'listen') { speak(w.hz); $('#noL').onclick = () => { pauseListening(); rMC(ex); }; }
  else if (m === 'hz2hu') autoSay(w.hz);
  bindOpts(); checkFoot(false);
}
function bindOpts() {
  $$('#lBody .opt').forEach(b => b.onclick = () => {
    if (L.answered) return;
    L.sel = +b.dataset.i; $$('#lBody .opt').forEach(x => x.classList.toggle('sel', x === b));
    if (L.ex.k === 'mc' && (L.ex.m === 'hu2hz')) { const t = b.querySelector('.hz'); if (t) autoSay(t.textContent); }
    $('#chk').disabled = false;
  });
}
function rSmean(ex) {
  const s = ex.s, others = shuffle((ex.sents || L.lesson.sents).filter(x => x !== s)).slice(0, 3);
  ex.opts = shuffle([s, ...others]).map(x => ({ ok: x === s, html: esc(x.hu) }));
  $('#lBody').innerHTML = `<div class="l-title">Mit jelent ez a mondat?</div><div class="sentence"><button class="spk" id="sp">${SPK}</button><div><div class="hz">${sentHzHTML(s)}</div>${pyOn() ? `<div class="py">${pyHTML(s.py)}</div>` : ''}</div></div><div class="opts">${ex.opts.map((o, i) => `<button class="opt" data-i="${i}">${o.html}</button>`).join('')}</div>`;
  $('#sp').onclick = () => speak(s.zh); autoSay(s.zh);
  bindOpts(); checkFoot(false);
}
function rMatch(ex) {
  const ws = ex.ws, left = shuffle(ws), right = shuffle(ws); let sel = null, left_n = ws.length;
  $('#lBody').innerHTML = `<div class="l-title">Párosítsd össze!</div><div class="match"><div class="col">${left.map(w => `<button class="mt" data-id="${esc(w.id)}" data-s="l"><span class="hz">${esc(w.hz)}</span>${pyOn() ? `<small>${esc(w.py)}</small>` : ''}</button>`).join('')}</div><div class="col">${right.map(w => `<button class="mt" data-id="${esc(w.id)}" data-s="r">${esc(w.hu)}</button>`).join('')}</div></div>`;
  foot(`<button class="btn green block" disabled>Párosítsd az összeset</button>`);
  let hadMiss = false;
  $$('#lBody .mt').forEach(b => b.onclick = () => {
    if (b.classList.contains('ok')) return;
    if (b.dataset.s === 'l') autoSay(byId(b.dataset.id).hz);
    if (!sel || sel.dataset.s === b.dataset.s) { $$('#lBody .mt.sel').forEach(x => x.classList.remove('sel')); sel = b; b.classList.add('sel'); return; }
    if (sel.dataset.id === b.dataset.id) {
      [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; });
      sel = null; left_n--;
      if (!left_n) { hadMiss ? L.wrong++ : L.correct++; feedback(true, 'Mind megvan!', ''); }
    } else {
      const a = sel; [a, b].forEach(x => { x.classList.remove('sel'); x.classList.add('no'); setTimeout(() => x.classList.remove('no'), 400); });
      sel = null; hadMiss = true;
    }
  });
}
function rBuild(ex) {
  const s = ex.s, inS = new Set(s.toks.map(t => t.hz));
  const extra = ex.extra || shuffle((ex.words || L.lesson.words).filter(w => !inS.has(w.hz))).slice(0, 2).map(w => ({ hz: w.hz, py: w.py }));
  ex.tiles = shuffle(s.toks.concat(extra)).map((t, i) => ({ ...t, i }));
  ex.ans = [];
  $('#lBody').innerHTML = `<div class="l-title">Fordítsd le ${ZH ? 'kínaira' : 'arabra'}!</div><div class="sentence"><div style="font-size:19px;font-weight:600">${esc(s.hu)}</div></div><div class="answer" id="ans"></div><div class="bank" id="bank"></div>`;
  drawTiles(); checkFoot(false);
}
function tileHTML(t) { return `<span class="hz">${esc(t.hz)}</span>${pyOn() ? `<small>${esc(t.py)}</small>` : ''}`; }
function drawTiles() {
  const ex = L.ex;
  $('#ans').innerHTML = ex.ans.map(i => `<button class="tile" data-i="${i}">${tileHTML(ex.tiles[i])}</button>`).join('');
  $('#bank').innerHTML = ex.tiles.map(t => `<button class="tile ${ex.ans.includes(t.i) ? 'ghost' : ''}" data-i="${t.i}">${tileHTML(t)}</button>`).join('');
  $$('#ans .tile').forEach(b => b.onclick = () => { if (L.answered) return; ex.ans = ex.ans.filter(i => i !== +b.dataset.i); drawTiles(); });
  $$('#bank .tile:not(.ghost)').forEach(b => b.onclick = () => { if (L.answered) return; ex.ans.push(+b.dataset.i); autoSay(ex.tiles[+b.dataset.i].hz); drawTiles(); });
  const c = $('#chk'); if (c) c.disabled = !ex.ans.length;
}
function check() {
  const ex = L.ex; let ok, msg = '';
  if (L.test) {
    ok = ex.k === 'build' ? ex.ans.map(i => ex.tiles[i].hz).join('') === ex.s.toks.map(t => t.hz).join('') : ex.opts[L.sel].ok;
    L.res.push({ sec: ex.sec, ok }); return next();
  }
  if (ex.k === 'build') {
    ok = ex.ans.map(i => ex.tiles[i].hz).join('') === ex.s.toks.map(t => t.hz).join('');
    msg = `${esc(ex.s.hu)}${breakdown(ex.s)}`;
    autoSay(ex.s.zh);
  } else {
    ok = ex.opts[L.sel].ok;
    $$('#lBody .opt').forEach((b, i) => { if (ex.opts[i].ok) b.classList.add('right'); else if (i === L.sel) b.classList.add('wrong'); });
    if (ex.msg) { msg = ex.msg; autoSay(ex.say); }
    else if (ex.k === 'smean') msg = `${esc(ex.s.hu)}${breakdown(ex.s)}`;
    else { const w = ex.w; msg = `<span class="hz">${hzHTML(w)}</span> ${pyHTML(w.py)} – ${esc(w.hu)}`; autoSay(w.hz); }
  }
  ok ? L.correct++ : L.wrong++;
  if (!ok && L.missed) { if (ex.w) L.missed.set(ex.w.id, ex.w); else if (ex.s) L.missed.set(ex.s.zh, ex.s); }
  if (!ok && L.skip) { L.hearts--; drawHearts(); }
  if (!ok && !L.skip) L.queue.push({ ...ex, opts: undefined, tiles: undefined, ans: undefined, msg: undefined });
  feedback(ok, ok ? shuffle(ZH ? ['Helyes!', 'Szuper!', 'Ügyes!', '太好了!'] : ['Helyes!', 'Szuper!', 'Ügyes!', 'ممتاز!'])[0] : 'Helyes válasz:', msg);
}
function feedback(ok, title, msg) {
  L.answered = true;
  $('#lFoot').className = 'l-foot ' + (ok ? 'ok' : 'bad');
  foot(`<div class="fb-title">${title}</div>${msg ? `<div class="fb-text">${msg}</div>` : ''}<button class="btn ${ok ? 'green' : 'red'} block" id="nx">Tovább</button>`);
  $('#nx').onclick = next;
}
function finishLesson() {
  const l = L.lesson, first = !S.done[l.key];
  const acc = Math.round(L.correct / Math.max(1, L.correct + L.wrong) * 100);
  const stars = acc >= 95 ? 3 : acc >= 75 ? 2 : 1;
  if (stars < 2) return lessonFailed(acc);
  const xp = (first ? 10 : 5) + (L.wrong === 0 ? 5 : 0);
  S.xp += xp; dayStat().xp += xp;
  S.done[l.key] = Math.max(S.done[l.key] || 0, stars);
  l.words.forEach(w => { if (!S.progress[w.id]) S.progress[w.id] = { box: 1, due: today() + 1 }; });
  save();
  const secs = Math.round((Date.now() - L.t0) / 1000), tm = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  const goalHit = dayStat().xp >= S.settings.goal && dayStat().xp - xp < S.settings.goal;
  $('#lBar').style.width = '100%';
  $('#lBody').innerHTML = `<div class="end"><div class="end-k">${esc(l.title)} kész</div><div class="end-xp">+${xp} XP</div><div style="font-size:20px;color:var(--accent);letter-spacing:3px">${'★'.repeat(stars)}<span style="color:var(--rule)">${'★'.repeat(3 - stars)}</span></div>
    <div class="endstats"><div class="es"><small>Pontosság</small>${acc}%</div><div class="es"><small>Idő</small>${tm}</div><div class="es"><small>Sorozat</small>${streak()} nap</div></div>
    ${goalHit ? `<p style="font-weight:600;color:var(--ok)">Elérted a mai célodat.</p>` : ''}</div>
    <h3 style="margin-top:18px">${l.type === 'w' ? 'Ebben a leckében tanultad' : l.type === 'd' ? 'A párbeszéd' : 'A lecke mondatai'}</h3><div class="list sumlist">${l.type === 'd' ? l.d.lines.map(x => `<div class="item" data-say="${esc(x.zh)}"><span class="pill" style="flex:none">${x.who === 'B' ? 'Te' : 'Ő'}</span><span class="grow"><div class="hz" style="font-size:18px">${lineHTML(x)}</div><div class="ihu">${esc(x.hu)}</div></span><span class="spk">${SPK}</span></div>`).join('') : l.type === 'w'
      ? l.words.map(w => `<div class="item" data-say="${esc(w.hz)}"><span class="hz ihz">${hzHTML(w)}</span><span class="grow"><div class="ipy">${pyHTML(w.py)}</div><div class="ihu">${esc(w.hu)}</div></span><span class="spk">${SPK}</span></div>`).join('')
      : l.sents.map(s => `<div class="item" data-say="${esc(s.zh)}"><span class="grow"><div class="hz" style="font-size:20px">${sentHzHTML(s)}</div><div class="ihu">${esc(s.hu)}</div></span><span class="spk">${SPK}</span></div>`).join('')}</div>`;
  $$('.sumlist [data-say]').forEach(el => el.onclick = () => speak(el.dataset.say));
  $('#lFoot').className = 'l-foot';
  foot(`<button class="btn primary block" id="nx">Folytatás</button>`);
  $('#nx').onclick = quitLesson;
  L.ex = null;
}

function lessonFailed(acc) {
  const l = L.lesson, i = L.i, missed = [...L.missed.values()];
  $('#lBar').style.width = '100%';
  $('#lBody').innerHTML = `<div class="end"><div class="end-k">${esc(l.title)}</div><h2>Ez most nem lett meg</h2><div style="font-size:20px;color:var(--accent);letter-spacing:3px">★<span style="color:var(--rule)">★★</span></div>
    <div class="endstats"><div class="es"><small>Pontosság</small>${acc}%</div><div class="es"><small>Kell legalább</small>75%</div><div class="es"><small>Hibás</small>${L.wrong}</div></div>
    <p class="muted">A továbblépéshez legalább 2 csillag kell. Csináld meg még egyszer – a második kör mindig jobban megy.</p></div>
    ${missed.length ? `<h3 style="margin-top:14px">Ezeket nézd át</h3><div class="list sumlist">${missed.map(m => m.toks
      ? `<div class="item" data-say="${esc(m.zh)}"><span class="grow"><div class="hz" style="font-size:20px">${sentHzHTML(m)}</div><div class="ihu">${esc(m.hu)}</div></span><span class="spk">${SPK}</span></div>`
      : `<div class="item" data-say="${esc(m.hz)}"><span class="hz ihz">${hzHTML(m)}</span><span class="grow"><div class="ipy">${pyHTML(m.py)}</div><div class="ihu">${esc(m.hu)}</div></span><span class="spk">${SPK}</span></div>`).join('')}</div>` : ''}`;
  $$('.sumlist [data-say]').forEach(el => el.onclick = () => speak(el.dataset.say));
  $('#lFoot').className = 'l-foot';
  foot(`<button class="btn primary block" id="again">Újra a leckét</button><button class="btn text block" id="nx" style="margin-top:8px">Most nem</button>`);
  $('#again').onclick = () => startLesson(i);
  $('#nx').onclick = quitLesson;
  L.ex = null;
}

// ================= UGRÓTESZT =================
function startSkip(i) {
  const range = skipRange(i), wm = new Map(); range.forEach(l => l.words.forEach(w => wm.set(w.id, w)));
  const words = shuffle([...wm.values()]);
  const sents = [...new Set(range.filter(l => l.type === 's').map(l => l.ui))].flatMap(ui => LESSONS.find(l => l.key === `u${ui}s`).sents);
  const nQ = Math.min(15, Math.max(8, Math.round(words.length * .8))), nS = sents.length ? Math.round(nQ / 3) : 0, q = [];
  for (let j = 0; j < nQ - nS; j++) q.push({ k: 'mc', m: shuffle(['hz2hu', 'hu2hz', 'listen', 'tone'])[0], w: words[j % words.length] });
  shuffle(sents).slice(0, nS).forEach((s, j) => q.push(j % 2 || sents.length < 4 ? { k: 'build', s, words } : { k: 'smean', s, sents }));
  const learned = LESSONS.filter(l => S.done[l.key]).flatMap(l => l.words);
  L = { skip: true, hearts: 3, target: i, range, queue: shuffle(q), pool: words.concat(learned), lesson: { words, sents }, done: 0, correct: 0, wrong: 0, t0: Date.now(), ex: null };
  $('#lesson').classList.remove('hidden'); document.body.classList.add('locked');
  resetClose(); next();
}
function finishSkip() {
  const r = L.range;
  r.forEach(l => { S.done[l.key] = S.done[l.key] || 2; l.words.forEach(w => { if (!S.progress[w.id]) S.progress[w.id] = { box: 2, due: today() + 3 }; }); });
  S.xp += 10; dayStat().xp += 10; save();
  $('#lBar').style.width = '100%';
  $('#lBody').innerHTML = `<div class="end"><div class="end-k">Sikeres ugrás</div><div class="end-xp">+10 XP</div><div class="endstats"><div class="es"><small>Kész lecke</small>${r.length}</div><div class="es"><small>Helyes válasz</small>${L.correct}</div><div class="es"><small>Megmaradt</small><span style="color:var(--bad)">${'♥'.repeat(L.hearts)}</span></div></div><p class="small muted">A szavak bekerültek az Ismétlésbe.</p></div>`;
  $('#lFoot').className = 'l-foot'; foot(`<button class="btn primary block" id="nx">Folytatás</button>`); $('#nx').onclick = quitLesson; L.ex = null;
}
function failSkip() {
  $('#lBody').innerHTML = `<div class="end"><div class="end-k">Ugróteszt</div><h2>Elfogytak a szívek</h2><p class="muted">Most nem sikerült az ugrás. Semmi baj – a leckék végigvezetnek az anyagon, és később újra megpróbálhatod.</p></div>`;
  $('#lFoot').className = 'l-foot'; foot(`<button class="btn primary block" id="nx">Vissza</button>`); $('#nx').onclick = quitLesson; L.ex = null;
}

// ================= TUDÁSFELMÉRŐ =================
function hskStage(key) {
  const qs = HSKQ[key], pick = t => shuffle(qs.filter(q => q.t === t));
  return [...pick('mean').slice(0, 3), ...pick('smean').slice(0, 3), ...pick('fill').slice(0, 3), ...pick('build').slice(0, 1)].map(q =>
    q.t === 'build' ? { k: 'build', sec: key, s: parseSent([q.hu, q.s]), extra: q.x.split(' ').map(t => { const [hz, py] = t.split('|'); return { hz, py }; }) } : { k: 'fix', sec: key, q });
}
function startTest() {
  const q = [];
  UNITS.forEach((u, ui) => {
    if (u.lvl !== 1 || u.pron) return;
    const ws = u.L.flat(), sents = u.S.map(parseSent), s = shuffle(sents)[0], sec = 'u' + ui;
    if (ui % 2 === 0) q.push({ k: 'mc', m: Math.random() < .5 ? 'hz2hu' : 'listen', w: shuffle(ws)[0], sec });
    else q.push(Math.random() < .5 ? { k: 'smean', s, sents, sec } : { k: 'build', s, words: ws, sec });
  });
  L = { test: true, stage: 1, queue: q, res: [], done: 0, correct: 0, wrong: 0, pool: BASE, lesson: { words: [], sents: [] }, t0: Date.now(), ex: null };
  $('#lesson').classList.remove('hidden'); document.body.classList.add('locked');
  resetClose(); next();
}
const ratio = pre => { const r = L.res.filter(x => x.sec.startsWith(pre)); return r.length ? r.filter(x => x.ok).length / r.length : null; };
function testExtend() {
  if (L.stage === 1 && ratio('u') >= .8) { L.stage = 2; L.queue = hskStage('h2'); toast('Szép! Jönnek a HSK 2-es kérdések.'); return true; }
  if (L.stage === 2 && ratio('h2') >= .7) { L.stage = 3; L.queue = hskStage('h3'); toast('Nagyon jó! Jönnek a HSK 3-as kérdések.'); return true; }
  return false;
}
function rFix(ex) {
  const q = ex.q, ok0 = q.o[0];
  let title, prompt, grid = false, say = null;
  if (q.t === 'mean') {
    title = 'Mit jelent?'; say = q.hz;
    prompt = `<div class="prompt"><button class="spk" id="sp">${SPK}</button><div><div class="hz hzb">${esc(q.hz)}</div>${pyOn() ? `<div class="py">${pyHTML(q.py)}</div>` : ''}</div></div>`;
    ex.opts = shuffle(q.o).map(o => ({ ok: o === ok0, html: esc(o) }));
  } else if (q.t === 'smean') {
    title = 'Mit jelent ez a mondat?'; say = q.zh;
    prompt = `<div class="sentence"><button class="spk" id="sp">${SPK}</button><div><div class="hz">${esc(q.zh)}</div>${pyOn() ? `<div class="py">${esc(q.py)}</div>` : ''}</div></div>`;
    ex.opts = shuffle(q.o).map(o => ({ ok: o === ok0, html: esc(o) }));
  } else {
    title = 'Melyik illik a helyére?'; grid = true;
    prompt = `<div class="sentence"><div><div class="hz">${esc(q.zh).replace('___', '<span style="display:inline-block;min-width:2.2em;border-bottom:3px solid var(--t4)">&nbsp;</span>')}</div><div class="muted" style="font-weight:700;margin-top:6px">${esc(q.hu)}</div></div></div>`;
    ex.opts = shuffle(q.o).map(o => { const [hz, py] = o.split('|'); return { ok: o === ok0, html: `<span class="hz">${esc(hz)}</span>${pyOn() ? `<small>${esc(py)}</small>` : ''}` }; });
  }
  $('#lBody').innerHTML = `<div class="l-title">${title}</div>${prompt}<div class="opts ${grid ? 'grid2' : ''}">${ex.opts.map((o, i) => `<button class="opt" data-i="${i}">${o.html}</button>`).join('')}</div>`;
  const sp = $('#sp'); if (sp) sp.onclick = () => speak(say);
  if (say) autoSay(say);
  bindOpts(); checkFoot(false);
}
function levelOf(h1, h2, h3) {
  if (h1 < .5) return ['Kezdő', 'Érdemes az elejéről kezdeni – a leckék pont erre valók.'];
  if (h1 < .8) return ['HSK 1 – úton', 'Az alapok nagy része megvan. Az átugorható egységeket alább látod.'];
  if (h2 === null || h2 < .7) return ['HSK 1', 'Az alapok biztosan mennek. A következő lépés a HSK 2-es anyag.'];
  if (h3 === null || h3 < .6) return ['HSK 2', 'Szép szint! A HSK 2-es szókincs és nyelvtan nagyrészt megy.'];
  return ['HSK 3+', 'Kiváló! A HSK 3-as szerkezetek (把, 被, 越…越) is mennek.'];
}
function finishTest() {
  const h1 = ratio('u'), h2 = ratio('h2'), h3 = ratio('h3');
  const units = UNITS.map((u, ui) => {
    if (u.pron) return h1 >= .8;
    if (u.lvl === 2) return h2 !== null && h2 >= .7;
    if (u.lvl === 3) return h3 !== null && h3 >= .8;
    const r = L.res.filter(x => x.sec === 'u' + ui); return h1 >= .6 && r.length > 0 && r.every(x => x.ok);
  });
  const [lvl, desc] = levelOf(h1, h2, h3);
  S.placement = { day: today(), level: lvl, h1, h2, h3, units };
  S.xp += 10; dayStat().xp += 10; save();
  const pct = v => v === null ? '–' : Math.round(v * 100) + '%';
  const bar = (label, v) => `<div style="margin:10px 0"><div class="row between" style="font-weight:800;font-size:14px"><span>${label}</span><span>${pct(v)}</span></div><div class="progressbar"><i style="width:${v === null ? 0 : v * 100}%;background:${v === null ? 'var(--line)' : v >= .7 ? 'var(--ok)' : 'var(--warn)'}"></i></div></div>`;
  const skippable = units.map((p, ui) => p && LESSONS.some(l => l.ui === ui && !S.done[l.key])).filter(Boolean).length;
  $('#lBar').style.width = '100%';
  $('#lBody').innerHTML = `<div class="end" style="padding-top:10px"><div class="end-k">A szinted</div><h2 style="font-size:34px;margin:2px 0 6px;color:var(--accent)">${lvl}</h2><p class="muted" style="margin:0 0 14px">${desc}</p></div>
    <div class="card">${bar('HSK 1 alapok', h1)}${bar('HSK 2', h2)}${bar('HSK 3', h3)}
    ${h2 === null && h1 >= .5 ? '<p class="small muted" style="margin:6px 0 0">A HSK 2-es részhez legalább 80% kell az alapokból.</p>' : ''}</div>
    <div class="card"><h3>Átugorható</h3>${UNITS.map((u, ui) => u.lvl !== 1 ? '' : `<div class="row between" style="padding:7px 0;border-bottom:1px solid var(--line);font-weight:700"><span><span class="hz" style="color:${u.col}">${u.ic}</span> &nbsp;${esc(u.t)}</span><span style="color:${units[ui] ? 'var(--ok)' : 'var(--muted)'}">${units[ui] ? '✓ megy' : 'gyakorolni'}</span></div>`).join('')}${[2, 3].map(lv => { const ok = units[UNITS.findIndex(u => u.lvl === lv)]; return `<div class="row between" style="padding:7px 0;border-bottom:1px solid var(--line);font-weight:700"><span>HSK ${lv} – mind a ${UNITS.filter(u => u.lvl === lv).length} egység</span><span style="color:${ok ? 'var(--ok)' : 'var(--muted)'}">${ok ? '✓ megy' : 'gyakorolni'}</span></div>`; }).join('')}<p class="small muted" style="margin:10px 0 0">Bármelyik leckét később is átugorhatod egy rövid teszttel.</p></div>`;
  $('#lFoot').className = 'l-foot';
  foot(skippable
    ? `<button class="btn primary block" id="apT">${skippable} egység átugrása</button><button class="btn block" id="nx" style="margin-top:10px">Nem ugrom át semmit</button>`
    : `<button class="btn primary block" id="nx">Kész</button>`);
  if (skippable) $('#apT').onclick = () => {
    LESSONS.forEach(l => { if (units[l.ui]) { S.done[l.key] = S.done[l.key] || 3; l.words.forEach(w => { if (!S.progress[w.id]) S.progress[w.id] = { box: 2, due: today() + 3 }; }); } });
    save(); toast('Kész! A tudott szavak bekerültek az Ismétlésbe.'); quitLesson();
  };
  $('#nx').onclick = quitLesson;
  L.ex = null;
}

// ================= ISMÉTLÉS =================
let R = null;
const learnedN = () => Object.values(S.progress).filter(p => p.box >= 1).length;
function renderReviewHome() {
  $('#rv-home').classList.toggle('hidden', !!R); $('#rv-sess').classList.toggle('hidden', !R);
  const d = dueWords().length;
  $('#rvDue').textContent = d; $('#rvLearned').textContent = learnedN();
  $('#rvMastered').textContent = Object.values(S.progress).filter(p => p.box >= 4).length;
  $('#rvStart').disabled = !d;
  $('#rvStart').textContent = d ? 'Ismétlés indítása' : (learnedN() ? 'Mára nincs több ismétlés' : 'Végezz el egy leckét!');
  $('#rvExtra').classList.toggle('hidden', !!d || !learnedN());
}
function startReview(ids) {
  R = { queue: ids, total: ids.length, done: 0 };
  $('#rv-home').classList.add('hidden'); $('#rv-sess').classList.remove('hidden'); showCard();
}
$('#rvStart').onclick = () => startReview(shuffle(dueWords()).map(w => w.id));
$('#rvExtra').onclick = () => startReview(shuffle(allWords().filter(w => S.progress[w.id])).slice(0, 10).map(w => w.id));
$('#rvQuit').onclick = () => { R = null; renderReviewHome(); };
function showCard() {
  const w = byId(R.queue[0]); if (!w) { R.queue.shift(); return R.queue.length ? showCard() : endReview(); }
  const p = S.progress[w.id]; R.flipped = false; R.dir = Math.random() < .7 ? 'hz' : 'hu';
  $('#flash').classList.remove('flipped');
  $('#rvCount').textContent = `${Math.min(R.done + 1, R.total)} / ${R.total}`;
  $('#rvBar').style.width = (R.done / R.total * 100) + '%';
  $('#front').innerHTML = R.dir === 'hz'
    ? `<button class="spk" data-say>${SPK}</button><div class="hz hzb">${esc(w.hz)}</div><div class="hint">Mit jelent? Koppints a megfordításhoz</div>`
    : `<div class="hu" style="font-size:26px">${esc(w.hu)}</div><div class="hint">Hogy mondod ${ZH ? 'kínaiul' : 'arabul'}? Koppints</div>`;
  $('#back').innerHTML = `<button class="spk" data-say>${SPK}</button><div class="hz hzb">${hzHTML(w)}</div><div class="py">${pyHTML(w.py)}</div><div class="hu">${esc(w.hu)}</div>`;
  $$('[data-say]').forEach(b => b.onclick = e => { e.stopPropagation(); speak(w.hz); });
  const nb = Math.min((p ? p.box : 0) + 1, 6); $('#goodHint').textContent = INTERVAL[nb] === 1 ? 'holnap' : INTERVAL[nb] + ' nap';
  $('#rvFlipArea').classList.remove('hidden'); $('#rates').classList.add('hidden');
  if (R.dir === 'hz') autoSay(w.hz);
}
function flip() {
  if (!R || R.flipped) return; R.flipped = true;
  $('#flash').classList.add('flipped'); $('#rvFlipArea').classList.add('hidden'); $('#rates').classList.remove('hidden');
  if (R.dir === 'hu') autoSay(byId(R.queue[0]).hz);
}
$('#flash').onclick = flip; $('#rvFlip').onclick = flip;
$$('#rates .btn').forEach(b => b.onclick = () => rate(b.dataset.r));
function rate(r) {
  const id = R.queue.shift(), p = S.progress[id] || { box: 0 }, t = today();
  dayStat().reviews++;
  if (r === 'again') { S.progress[id] = { box: 1, due: t }; R.queue.splice(Math.min(3, R.queue.length), 0, id); }
  else if (r === 'hard') { S.progress[id] = { box: Math.max(1, p.box), due: t + 1 }; R.done++; }
  else { const nb = Math.min(p.box + 1, 6); S.progress[id] = { box: nb, due: t + INTERVAL[nb] }; R.done++; }
  save(); renderHeader();
  R.queue.length ? showCard() : endReview();
}
function endReview() { const n = R.total; R = null; toast(`Kész! ${n} szót ismételtél át.`); renderReviewHome(); }

// ================= SZÓTÁR =================
let dictCat = 'all';
const trackOf = w => w.cat === MYCAT ? MYCAT : (w.track || (ZH ? 'h1' : 'a1'));
const isKnown = w => !!S.progress[w.id] || w.cat === MYCAT;
function renderDict() {
  const all = allWords(), learned = all.filter(isKnown);
  const cats = ['all'].concat(Object.keys(TRACKS).filter(t => learned.some(w => trackOf(w) === t)), learned.some(w => w.cat === MYCAT) ? [MYCAT] : []);
  if (!cats.includes(dictCat)) dictCat = 'all';
  $('#dictCats').innerHTML = cats.length > 2 ? cats.map(c => `<button class="chip ${c === dictCat ? 'on' : ''}" data-c="${esc(c)}">${c === 'all' ? 'Mind' : TRACKS[c] ? TRACKS[c].n : esc(c)}</button>`).join('') : '';
  $$('#dictCats .chip').forEach(b => b.onclick = () => { dictCat = b.dataset.c; renderDict(); });
  const q = $('#search').value.trim(), nq = norm(q);
  let list = learned;
  if (dictCat !== 'all') list = list.filter(w => trackOf(w) === dictCat);
  if (q) list = list.filter(w => w.hz.includes(q) || norm(w.py).includes(nq) || norm(w.hu).includes(nq));
  $('#dictInfo').textContent = learned.length ? `${learned.length} szó a szótáradban. Még ${all.length - learned.length} vár rád a leckékben. Koppints egy szóra a részletekért.` : '';
  $('#dictList').innerHTML = !learned.length
    ? `<div style="padding:22px 2px"><h3>A szótárad még üres</h3><p class="muted" style="margin:0">Minden elvégzett lecke szavai ide kerülnek, így a szótár veled együtt bővül. Saját szót is felvehetsz fent.</p></div>`
    : list.length ? list.map(w => {
      const p = S.progress[w.id], mine = w.cat === MYCAT;
      return `<div class="item" data-id="${esc(w.id)}"><span class="lvl l${p ? p.box : 0}"></span><span class="hz ihz">${hzHTML(w)}</span><span class="grow"><div class="ipy">${pyHTML(w.py)}</div><div class="ihu">${esc(w.hu)}</div></span>${mine ? `<button class="del" data-del="${esc(w.id)}" aria-label="Törlés">×</button>` : ''}</div>`;
    }).join('') : `<div class="item muted">Nincs találat.</div>`;
  $$('#dictList .item[data-id]').forEach(el => el.onclick = () => openWordSheet(byId(el.dataset.id)));
  $$('#dictList [data-del]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    if (b.dataset.armed) { S.custom = S.custom.filter(w => w.id !== b.dataset.del); delete S.progress[b.dataset.del]; save(); renderDict(); toast('Törölve'); }
    else { b.dataset.armed = 1; b.textContent = '✓?'; b.style.color = 'var(--bad)'; setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = '×'; b.style.color = ''; } }, 2500); }
  });
}
function openWordSheet(w) {
  if (!w) return;
  const p = S.progress[w.id] || { box: 0, due: today() }, d = p.due - today();
  const lvl = p.box >= 4 ? 'Jól megy' : p.box >= 2 ? 'Tanulod' : 'Új szó';
  const due = d <= 0 ? 'ma' : d === 1 ? 'holnap' : `${d} nap múlva`;
  const ex = exampleFor(w);
  $('#sheetHost').innerHTML = `<div class="overlay" id="ov"><div class="sheet" role="dialog" aria-modal="true">
    <div class="row between"><p class="sheet-k" style="margin:0">${esc(w.cat || '')}</p><button class="spk" id="wsSp" aria-label="Meghallgatom">${SPK}</button></div>
    <div class="hz ws-big">${hzHTML(w)}</div><div style="text-align:center;font-size:20px;font-weight:600">${pyHTML(w.py)}</div><div style="text-align:center;font-size:18px;margin-top:4px">${esc(w.hu)}</div>
    <div class="ws-meta"><span>Szint: <b style="color:var(--ink)">${lvl}</b></span><span>Következő ismétlés: <b style="color:var(--ink)">${due}</b></span></div>
    ${ex ? `<div class="ex-sent"><div class="ex-k">Példa <button class="spk" id="wsEx" aria-label="Példa meghallgatása">${SPK}</button></div><div class="hz">${sentHzHTML(ex)}</div>${pyOn() ? `<div class="muted">${esc(ex.py)}</div>` : ''}<div>${esc(ex.hu)}</div></div>` : ''}
    <button class="btn text block" id="clS" style="margin-top:10px">Bezárás</button></div></div>`;
  $('#ov').onclick = e => { if (e.target.id === 'ov') closeSheet(); };
  $('#clS').onclick = closeSheet; $('#wsSp').onclick = () => speak(w.hz);
  if (ex) $('#wsEx').onclick = () => speak(ex.zh);
  speak(w.hz);
}
$('#search').oninput = renderDict;
$('#addToggle').onclick = () => { $('#addForm').classList.toggle('hidden'); $('#fHz').focus(); };
$('#addCancel').onclick = () => $('#addForm').classList.add('hidden');
$('#fPy').oninput = () => { const v = $('#fPy').value; $('#fPyPrev').innerHTML = ZH && /\d/.test(v) ? '→ ' + pyHTML(numToMark(v).trim().replace(/\s+/g, ' ')) : ''; };
$('#addSave').onclick = () => {
  const hz = $('#fHz').value.trim(), py = (ZH ? numToMark($('#fPy').value.trim()) : $('#fPy').value.trim()).replace(/\s+/g, ' '), hu = $('#fHu').value.trim();
  if (ZH ? !/[㐀-鿿]/.test(hz) : !/[\u0600-\u06FF]/.test(hz)) return toast(ZH ? 'Írj be kínai írásjegyet.' : 'Írd be a szót arab betűkkel.');
  if (!py || !hu) return toast(`A(z) ${LCFG.roman.toLowerCase()} és a jelentés is kell.`);
  const id = 'c:' + hz + '|' + py;
  if (allWords().some(w => w.id === id || (w.hz === hz && w.py === py))) return toast('Ez a szó már megvan.');
  S.custom.push({ id, hz, py, hu, cat: MYCAT }); S.progress[id] = { box: 1, due: today() }; save();
  $('#fHz').value = $('#fPy').value = $('#fHu').value = ''; $('#fPyPrev').innerHTML = '';
  $('#addForm').classList.add('hidden'); dictCat = MYCAT; renderDict(); renderHeader();
  toast('Hozzáadva – megjelenik az Ismétlésben.');
};

// ================= PROFIL =================
function renderProfile() {
  const pl = S.placement;
  $('#pPlace').innerHTML = pl ? `Legutóbbi eredmény: <b style="color:var(--accent)">${esc(pl.level)}</b> · HSK 1: ${Math.round(pl.h1 * 100)}%${pl.h2 !== null ? ` · HSK 2: ${Math.round(pl.h2 * 100)}%` : ''}${pl.h3 !== null ? ` · HSK 3: ${Math.round(pl.h3 * 100)}%` : ''}` : 'Még nem töltötted ki.';
  $('#pTest').textContent = pl ? 'Felmérés újra' : 'Felmérés indítása';
  $('#pXp').textContent = S.xp; $('#pStreak').textContent = streak();
  $('#pWords').textContent = learnedN(); $('#pLessons').textContent = Object.keys(S.done).length + '/' + LESSONS.length;
  const t = today(), d = []; for (let i = t - 13; i <= t; i++) d.push(S.days[i] ? S.days[i].xp || 0 : 0);
  const mx = Math.max(S.settings.goal, ...d);
  $('#bars14').innerHTML = d.map(v => `<div class="${!v ? 'zero' : v >= S.settings.goal ? 'goal' : ''}" style="height:${v ? Math.max(8, v / mx * 100) : 4}%" title="${v} XP"></div>`).join('');
  $$('#setGoal button').forEach(b => b.classList.toggle('on', +b.dataset.v === S.settings.goal));
  $('#setPy').classList.toggle('on', S.settings.showPy);
  $('#setAuto').classList.toggle('on', S.settings.autoSpeak);
  const paused = S.settings.listenOn && Date.now() < (S.settings.noListenUntil || 0);
  $('#setListen').classList.toggle('on', S.settings.listenOn && !paused);
  $('#listenNote').textContent = paused ? `Szünetel ${new Date(S.settings.noListenUntil).toLocaleTimeString('hu-HU', { hour: '2-digit', minute: '2-digit' })}-ig` : S.settings.listenOn ? '' : 'Kikapcsolva';
  $('#setRate').value = S.settings.rate;
  renderVoiceSelect();
}
const VTAG = ['gyenge', '', 'online', 'javított', 'prémium'];
function renderVoiceSelect() {
  const sel = $('#setVoice'); if (!sel) return;
  const vs = sortedVoices(), cur = bestVoice();
  sel.innerHTML = `<option value="">Automatikus${cur ? ` (${esc(cur.name)})` : ''}</option>` + vs.map(v => `<option value="${esc(v.name)}" ${S.settings.voiceName === v.name ? 'selected' : ''}>${esc(v.name)}${VTAG[voiceTier(v)] ? ` – ${VTAG[voiceTier(v)]}` : ''}</option>`).join('');
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const good = vs.some(v => voiceTier(v) >= 3);
  if (audCount()) { $('#voiceHelp').textContent = `A szerveren ${audCount()} felvett hang van, ezek szólnak. Az itt választott hang csak ott szól, ahol nincs felvétel (pl. saját szavaknál).`; return; }
  $('#voiceHelp').textContent = !vs.length ? `Nincs ${LCFG.adj} hang ezen az eszközön, ezért nem tud felolvasni.`
    : good ? 'A legjobb hang automatikusan ki van választva. Ha más tetszik jobban, itt átállíthatod.'
    : ios ? `Sokkal szebb hangot kapsz, ha letöltesz egyet: iPhone Beállítások → Kisegítő lehetőségek → Felolvasott tartalom → Hangok → ${ZH ? 'Kínai' : 'Arab'} → válassz egy „Prémium” vagy „Javított” hangot (${ZH ? 'pl. Lili, Tingting vagy Yu-shu' : 'pl. Majed'}), töltsd le, majd nyisd meg újra az appot.`
    : `Ezen az eszközön csak egyszerű hang van. Windowson a Microsoft Edge böngészőben természetes („Natural”) ${LCFG.adj} hangok is vannak, azok sokkal jobbak.`;
}
function onVoicesLoaded() { const v = document.getElementById('v-prof'); if (v && v.classList.contains('on')) renderVoiceSelect(); }
$$('#setGoal button').forEach(b => b.onclick = () => { S.settings.goal = +b.dataset.v; save(); renderProfile(); renderHeader(); });
$('#setPy').onclick = () => { S.settings.showPy = !S.settings.showPy; save(); renderProfile(); };
$('#setListen').onclick = () => {
  const paused = S.settings.listenOn && Date.now() < (S.settings.noListenUntil || 0);
  if (paused) S.settings.noListenUntil = 0; else { S.settings.listenOn = !S.settings.listenOn; S.settings.noListenUntil = 0; }
  save(); renderProfile();
};
$('#setAuto').onclick = () => { S.settings.autoSpeak = !S.settings.autoSpeak; save(); renderProfile(); };
$('#setRate').oninput = e => { S.settings.rate = +e.target.value; save(); };
$('#pTest').onclick = startTest;
$('#testVoice').onclick = () => speak(LCFG.sample);
$('#setVoice').onchange = e => { S.settings.voiceName = e.target.value; save(); renderVoiceSelect(); speak(LCFG.sample); };
$('#expBtn').onclick = async () => {
  const txt = JSON.stringify({ app: 'nyelvtanulo', lang: LANGC, data: S });
  try { await navigator.clipboard.writeText(txt); toast('A haladás a vágólapra került. Az új helyen a „Haladás betöltése” gombbal illeszd be.'); }
  catch (e) { $('#impBox').classList.remove('hidden'); $('#impText').value = txt; $('#impText').select(); toast('Jelöld ki és másold ki a szöveget.'); }
};
$('#impBtn').onclick = () => { $('#impBox').classList.toggle('hidden'); $('#impText').value = ''; };
$('#impDo').onclick = () => {
  try {
    const j = JSON.parse($('#impText').value.trim());
    const data = j && j.app === 'nyelvtanulo' ? j.data : j;
    if (!data || typeof data !== 'object' || !data.settings) throw new Error();
    if (j.lang && j.lang !== LANGC) return toast(`Ez a ${j.lang === 'ar' ? 'arab' : 'kínai'} haladás. Előbb válts arra a nyelvre.`);
    S = Object.assign({}, DEF, data); S.settings = Object.assign({}, DEF.settings, S.settings || {});
    save(); $('#impBox').classList.add('hidden'); renderHeader(); renderProfile(); toast('Haladás betöltve.');
  } catch (e) { toast('Ezt nem tudtam beolvasni. A „Haladás másolása” gombbal kapott szöveget illeszd be.'); }
};
$('#resetBtn').onclick = () => {
  const b = $('#resetBtn');
  if (b.dataset.armed) { S.progress = {}; S.days = {}; S.done = {}; S.xp = 0; delete S.placement; save(); delete b.dataset.armed; b.textContent = 'Haladás törlése'; b.style.color = ''; renderProfile(); renderHeader(); toast('Haladás törölve.'); }
  else { b.dataset.armed = 1; b.textContent = 'Biztos? Koppints újra'; b.style.color = 'var(--bad)'; setTimeout(() => { delete b.dataset.armed; b.textContent = 'Haladás törlése'; b.style.color = ''; }, 3000); }
};

// ================= START =================
// ---- nyelv és felület ----
document.title = `${LCFG.name} – Nyelvtanuló`;
$('#langBtn').textContent = LCFG.glyph; $('#appTitle').textContent = LCFG.name;
$('#pyLabel').textContent = `${LCFG.roman} mutatása`;
$('#fHzLabel').textContent = LCFG.script;
$('#fPyLabel').textContent = ZH ? 'Pinyin – számokkal is írhatod: xue2 xi2' : 'Átírás latin betűkkel, pl. marḥaban vagy marhaban';
$('#fHz').placeholder = ZH ? '学习' : 'مرحبا'; $('#fPy').placeholder = ZH ? 'xué xí' : 'marḥaban'; $('#fHu').placeholder = ZH ? 'tanulni' : 'szia';
$('#search').placeholder = ZH ? 'Keresés: 你好, ni hao, szia…' : 'Keresés: مرحبا, marhaba, szia…';
if (!ZH) { $('#toneCard').classList.add('hidden'); $('#pTestCard').classList.add('hidden'); }
function langProgress(key) { try { const d = JSON.parse(localStorage.getItem(key)); return d && d.done ? Object.keys(d.done).length : 0; } catch (e) { return 0; } }
function openPicker(closable) {
  const z = langProgress('kinai-tanulo-v2'), a = langProgress('arab-tanulo-v1');
  $('#lpZh').textContent = z ? `${z} lecke kész` : ''; $('#lpAr').textContent = a ? `${a} lecke kész` : '';
  $('#lpClose').classList.toggle('hidden', !closable);
  $('#langPick').classList.remove('hidden'); document.body.classList.add('locked');
}
function closePicker() { $('#langPick').classList.add('hidden'); document.body.classList.remove('locked'); }
$$('.lp-opt').forEach(b => b.onclick = () => {
  const lang = b.dataset.lang;
  let stored = false; try { localStorage.setItem(LANG_KEY, lang); stored = localStorage.getItem(LANG_KEY) === lang; } catch (e) {}
  if (lang === LANGC && LANG_SAVED) return closePicker();
  if (!stored) location.hash = lang;
  location.reload();
});
$('#lpClose').onclick = closePicker;
$('#langBtn').onclick = () => openPicker(true);
$('#pLang').onclick = () => openPicker(true);
renderPath(); renderHeader();
if (!LANG_SAVED) openPicker(false);
pullState();
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pullState(); else if (SYNC.on) pushState(true); });
