// The story page's opening and the answers of an interactive chat — the three trial looks of each (TEST-VARIANTS,
// 2026-12-19: Menu → "Design test", squeal:ui). + BUGS #173, #174, #209.
// Answers: A drafts in the chat, B reply bubbles in the panel, C a poll card in the panel; every answer test runs for
// all three (CHOICES=AB to run some). Every frame through a choice is recorded; the test fails if anything written
// before moves down (or apart) — also when the window changes size after the answer (#173). When the answers arrive
// right after a voice message the chat makes two calm movements, not one lurch (#174). 2 and 3 answers, long answers in
// German and Russian on a 320 px screen, double taps, reduce motion, an ending, "Back to a choice", the doodles' fall.
// Opening: the page grows out of the tapped card and ✕ sends it back into it — from a tile, the slider, Favourites,
// Search and the random reel; ✕ mid-way, a storm of taps, swipes, reduce motion; for A, B and C of the opening: nothing
// written on the page shows while the window is still small (Pavel: the Read button slid out of the tile's edge).
// Run: node web/tests/variants.js
const { chromium } = require('playwright');
const { pageUrl, PHONES, phone, watch, sleep } = require('./lib');
const CH = '.screen .opt:not(.on):not(.going):not(.fly)';
const CHOICES = [...(process.env.CHOICES || 'ABC')], OPENS = [...(process.env.OPENS || 'ABC')];
/* every frame: where each message (and the description) stands */
const SAMPLER = () => { window.__r = []; window.__ev = []; window.__born = {}; let uid = 0; const ids = new WeakMap();
  const f = t => { const log = document.querySelector('.screen #log'); if (log) { const o = {};
      log.querySelectorAll('.msg, .intro').forEach(m => { if (!ids.has(m)) { ids.set(m, ++uid); window.__born[uid] = t; } o[ids.get(m)] = m.getBoundingClientRect().top; });
      window.__r.push({ t, o }); }
    requestAnimationFrame(f); }; requestAnimationFrame(f); };
/* frames where a message that has stood for 0.7 s moved down, or moved against the others */
function jumps({ r, ev, born }) { const out = [];
  for (let i = 1; i < r.length; i++) { const a = r[i - 1], c = r[i], old = Object.keys(c.o).filter(id => id in a.o && c.t - born[id] > 700); if (!old.length) continue;
    const ds = old.map(id => c.o[id] - a.o[id]), down = Math.max(...ds), apart = Math.max(...ds) - Math.min(...ds), e = ev.filter(e => e.t <= c.t).at(-1);
    if (down > .6 || apart > .6) out.push(`${down > .6 ? 'down ' + down.toFixed(0) : 'apart ' + apart.toFixed(0)} px, ${(c.t - (e?.t || 0)).toFixed(0)} ms after "${e?.n}"`); }
  return out; }
(async () => {
  const b = await chromium.launch(), fails = [], notes = [];
  const live = new Set();
  const part = async (name, fn) => { if (process.env.ONLY && !name.includes(process.env.ONLY)) return; try { await fn(name); } catch (e) { fails.push(`${name}: could not be done — ${String(e.message || e).split('\n')[0]}`); for (const c of live) await c.close().catch(() => {}); } live.clear(); };
  const open = async ({ fast = false, extra = {}, size = PHONES.iphone16, lang = 'en', ls = {}, ui = { choice: 'A', open: 'A' } } = {}) => { const ctx = await phone(b, size, extra); live.add(ctx); ctx.setDefaultTimeout(8000); const p = await ctx.newPage(), errs = watch(p), url = pageUrl({ fast });
    await p.goto(url); await p.evaluate(({ lang, ls, ui }) => { localStorage.clear(); localStorage.setItem('squeal:premium', 'true'); localStorage.setItem('squeal:lang', JSON.stringify(lang));
      localStorage.setItem('squeal:ui', JSON.stringify(ui));
      for (const [k, v] of Object.entries(ls)) localStorage.setItem('squeal:' + k, JSON.stringify(v)); }, { lang, ls, ui });
    await p.goto(url); await sleep(1500); return { ctx, p, errs }; };
  /* opens the chat of an interactive story standing `back` messages before the answers of `node` (reached by the first
     answers that lead there); `more`: that many answers added to the node (the catalogue has two everywhere) */
  const atChoice = (p, back = 1, { story = 'two-knocks', node = null, more = 0 } = {}) => p.evaluate(({ back, story, node, more }) => { const s = STORIES.find(x => x.id === story), e = s.episodes[0];
    const find = (n, path) => { if (n === (node || e.start)) return path; for (const c of e.nodes[n].choices || []) { const r = find(c.next, [...path, c.next]); if (r) return r; } return null; };
    const path = find(e.start, [e.start]); let n = 0; path.forEach((id, k) => { n += e.nodes[id].messages.length + (k ? 1 : 0); });
    const N = e.nodes[path.at(-1)]; for (let k = 0; k < more; k++) N.choices.push({ ...N.choices[k % 2], text: N.choices[(k + 1) % 2].text.split(' ').reverse().join(' ') });
    localStorage.setItem('squeal:p:' + story, JSON.stringify({ ep: 0, pos: [n - back], path, v: s.v })); openStory(story, 0); return N.choices.length; }, { back, story, node, more });
  const mark = (p, n) => p.evaluate(n => window.__ev.push({ t: performance.now(), n }), n);
  const noJumps = async (p, name) => { const j = jumps(await p.evaluate(() => ({ r: window.__r, ev: window.__ev, born: window.__born })));
    if (j.length) fails.push(`${name}: the conversation jumped — ${j.slice(0, 3).join('; ')}${j.length > 3 ? ` (+${j.length - 3} more)` : ''}`); };
  /* the answers as they stand: each whole on screen, none over another, none wider than the screen, no words cut; A: right
     side of the chat under the last message; B: right-aligned bubbles in the panel; C: full-width rows of a card */
  const answersOk = async (p, name, want, H, V) => { const a = await p.evaluate(() => { const f = document.querySelector('.screen #foot'), log = document.querySelector('.screen #log'), last = [...log.querySelectorAll('.msg')].at(-1).getBoundingClientRect(), fr = f.getBoundingClientRect();
      const ask = [...f.querySelectorAll('.ask, .cont, .cont > span')].find(x => x.textContent === tr('ask'));
      return { W: innerWidth, foot: [fr.top, fr.bottom], ask: ask?.getBoundingClientRect().top, lastBottom: last.bottom, logTop: log.getBoundingClientRect().top, logBottom: log.getBoundingClientRect().bottom,
        o: [...document.querySelectorAll('.screen .opt')].map(o => { const r = o.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(o.querySelector('span') || o); const t = g.getBoundingClientRect();
          return { l: r.left, r: r.right, t: r.top, b: r.bottom, cut: o.scrollWidth > o.clientWidth + 1 || t.right > r.right - 13 || t.bottom > r.bottom - 8 || t.left < r.left + 13 || t.top < r.top + 8 }; }) }; });
    if (a.o.length !== want) fails.push(`${name}: ${a.o.length} answers shown, ${want} expected`);
    /* A: drafts taller than 60 % of the chat (three long ones on the smallest iPhone) leave no room for the message above —
       it is a scroll up away; then only "every draft whole and inside the chat" is asked */
    const crowd = V === 'A' && a.o.length && a.o.at(-1).b - a.o[0].t > .6 * (a.logBottom - a.logTop);
    if (crowd) notes.push(`${name}: the drafts fill the chat — the message above is a scroll away`);
    a.o.forEach((o, i) => { if (o.b - o.t < (V === 'C' ? 44 : 36)) fails.push(`${name}: answer ${i + 1} is only ${(o.b - o.t).toFixed(0)} px tall`);
      if (o.l < 11 || o.r > a.W - 11) fails.push(`${name}: answer ${i + 1} is not inside the screen (${o.l.toFixed(0)}…${o.r.toFixed(0)} of ${a.W})`);
      if (V === 'C' && o.r - o.l < a.W - 60) fails.push(`${name}: answer ${i + 1} is not a full-width row`);
      if (V !== 'C' && Math.abs(o.r - (a.W - 18)) > 1.5) fails.push(`${name}: answer ${i + 1} is not on the right, where sent messages stand (its right edge ${o.r.toFixed(0)})`);
      if (o.t < a.logTop + (crowd ? -10 : 40) || o.b > H) fails.push(`${name}: answer ${i + 1} is off the screen (${o.t.toFixed(0)}…${o.b.toFixed(0)} of ${H})`);
      if (V === 'A' && o.b > a.logBottom + 1) fails.push(`${name}: answer ${i + 1} is behind the bottom panel`);
      if (o.cut) fails.push(`${name}: the words of answer ${i + 1} do not fit`);
      if (i && o.t - a.o[i - 1].b < (V === 'C' ? -.5 : 7.5)) fails.push(`${name}: answer ${i + 1} is ${(o.t - a.o[i - 1].b).toFixed(1)} px under the one above`); });
    if (a.ask == null || a.ask < a.foot[0] || (V !== 'A' && a.ask > a.o[0]?.t)) fails.push(`${name}: "What do you say?" is not in its place`);
    const top = V === 'A' ? a.o[0]?.t : a.foot[0];
    if (!crowd && (a.lastBottom > top + 1 || a.lastBottom < a.logTop + 20)) fails.push(`${name}: the last message is not in sight above the answers (its bottom ${a.lastBottom.toFixed(0)}, answers from ${top?.toFixed(0)}, chat from ${a.logTop.toFixed(0)})`); };

  /* ---- answers: nothing written before moves after a tap on an answer (#173); 2 answers and 3 ---- */
  for (const V of CHOICES) {
  for (const [n, k] of [[2, 0], [2, 1], [3, 2], [3, 0]]) await part(`${V}: ${n} answers, answer ${k + 1}`, async name => {
    const { ctx, p, errs } = await open({ ui: { choice: V } });
    await atChoice(p, 0, { more: n - 2 }); await sleep(1500); await p.evaluate(SAMPLER);
    await answersOk(p, name, n, 852, V);
    const text = await p.locator(CH).nth(k % 2).innerText();                               // (an added answer leads where a real one does, and is sent in its words)
    await mark(p, 'answer tapped'); await p.locator(CH).nth(k).tap(); await sleep(700);
    await mark(p, 'window resized'); await p.evaluate(() => dispatchEvent(new Event('resize'))); await sleep(900);   // an iPhone does this by itself: its bars come and go
    const sent = await p.evaluate(() => [...document.querySelectorAll('.screen #log .msg.me')].at(-1)?.textContent);
    if (sent?.trim() !== text.trim()) fails.push(`${name}: the answer sent is "${sent}", not "${text}"`);
    if (await p.locator('.screen .opt').count()) fails.push(`${name}: answers still on screen after the tap`);
    await sleep(1800);
    for (let i = 0; i < 4; i++) { await mark(p, 'tap to continue'); await p.tap('.screen #foot'); await sleep(i % 2 ? 300 : 2100); }
    await sleep(1200); await noJumps(p, name);
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close();
  });
  /* ---- long answers in German and Russian on the narrowest iPhone (320 × 568), 2 and 3 of them ---- */
  for (const [lang, node] of [['de', 'hen'], ['ru', 'down']]) for (const n of [2, 3]) await part(`${V}: long answers, ${lang}, ${n} of them, 320 px`, async name => {
    const { ctx, p, errs } = await open({ lang, size: { width: 320, height: 568 }, ui: { choice: V } });
    await atChoice(p, 1, { story: 'grounded', node, more: n - 2 }); await sleep(1300); await p.evaluate(SAMPLER); await mark(p, 'tap to continue');
    await p.tap('.screen #foot'); await p.waitForSelector(CH, { timeout: 20000 }); await sleep(1500);
    await answersOk(p, name, n, 568, V);
    const text = await p.locator(CH).nth((n - 1) % 2).innerText();
    await mark(p, 'answer tapped'); await p.locator(CH).nth(n - 1).tap(); await sleep(1200);
    const sent = await p.evaluate(() => { const m = [...document.querySelectorAll('.screen #log .msg.me')].at(-1), r = m?.getBoundingClientRect(), f = document.querySelector('.screen #foot').getBoundingClientRect(); return { text: m?.textContent, seen: !!r && r.bottom <= f.top + 1 && r.right <= innerWidth && r.left >= 0 }; });
    if (sent.text?.trim() !== text.trim()) fails.push(`${name}: the answer sent is "${sent.text}", not "${text}"`);
    if (!sent.seen) fails.push(`${name}: the answer sent is not whole on screen`);
    await sleep(2500); await noJumps(p, name);
    const wide = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1 || document.querySelector('.screen #log').scrollWidth > document.querySelector('.screen #log').clientWidth + 1);
    if (wide) fails.push(`${name}: the chat is wider than the screen`);
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close();
  });
  /* ---- #174: the answers arrive right after a voice message — two calm movements, never one added to the other ---- */
  await part(`${V}: answers arriving after a voice message`, async name => {
    const { ctx, p, errs } = await open({ ui: { choice: V } });
    await atChoice(p, 1); await sleep(1500); await p.evaluate(SAMPLER); await mark(p, 'tap to continue');
    await p.tap('.screen #foot'); await p.waitForSelector(CH, { timeout: 20000 }); await sleep(1600);
    const { r, born } = await p.evaluate(() => ({ r: window.__r, born: window.__born }));
    let prev = 0, top = 0; const kicks = [];
    for (let i = 1; i < r.length; i++) { const a = r[i - 1], c = r[i], id = Object.keys(c.o).find(id => id in a.o && c.t - born[id] > 700); if (!id) continue;
      const v1 = (a.o[id] - c.o[id]) / Math.max(1, (c.t - a.t) / 16.7);                       // px up per 1/60 s
      if (v1 > top) top = v1; if (prev >= 8 && v1 - prev > 8) kicks.push(`${prev.toFixed(0)} → ${v1.toFixed(0)}`); prev = v1; }
    notes.push(`${name}: fastest ${top.toFixed(0)} px a frame`);
    if (top > 30) fails.push(`${name}: the chat moves ${top.toFixed(0)} px in one frame (30 at most)`);
    if (kicks.length) fails.push(`${name}: the chat is kicked while already moving (px a frame: ${kicks.join(', ')})`);
    await answersOk(p, name, 2, 852, V);
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close();
  });
  /* ---- the doodles of the endings an answer closes off fall (and only those) ---- */
  await part(`${V}: doodles fall after an answer`, async name => {
    const { ctx, p, errs } = await open({ ui: { choice: V } });
    await atChoice(p, 0); await sleep(4200);
    await p.locator(CH).first().tap(); await sleep(450);
    const fell = await p.evaluate(() => [...new Set(WALL.items.filter(d => d.phase === 'fall').map(d => d.g))]);
    if (!fell.length || fell.includes('*')) fails.push(`${name}: an answer should drop only the closed-off endings' doodles, fell: ${JSON.stringify(fell)}`);
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close();
  });
  /* ---- answers: quick and double taps, reduced motion; read to an ending and come back to a choice ---- */
  for (const extra of [{}, { reducedMotion: 'reduce' }]) await part(`${V}: answers to an ending${extra.reducedMotion ? ' (reduce motion)' : ''}`, async name => {
    const { ctx, p, errs } = await open({ fast: true, extra, ui: { choice: V } });
    await atChoice(p, 1); await sleep(1200); await p.evaluate(SAMPLER); await mark(p, 'start');
    await p.tap('.screen #foot'); await p.waitForSelector(CH, { timeout: 20000 });
    await sleep(extra.reducedMotion ? 100 : 900);
    const bx = await p.locator(CH).nth(1).boundingBox(), x = bx.x + bx.width / 2, y = bx.y + bx.height / 2;
    await mark(p, 'double tap on an answer'); await p.touchscreen.tap(x, y); await sleep(90); await p.touchscreen.tap(x, y); await sleep(2500);
    const mine = await p.evaluate(() => JSON.parse(localStorage.getItem('squeal:p:two-knocks')));
    if (mine.path?.length !== 2) fails.push(`${name}: a double tap on an answer made ${mine.path?.length - 1} choices`);
    let ended = false;
    for (let i = 0; i < 60 && !ended; i++) { if (await p.locator('.screen #again').count()) { ended = true; break; }
      if (await p.locator(CH).count() && !(await p.locator('.screen .opt.on').count())) { await sleep(500); await mark(p, 'answer tapped'); await p.locator(CH).first().tap(); await sleep(1900); continue; }
      await mark(p, 'tap to continue'); await p.tap('.screen #foot').catch(() => {}); await sleep(500); }
    if (!ended) fails.push(`${name}: no ending reached`);
    await sleep(900); await noJumps(p, name);
    if (ended) { const end = await p.evaluate(() => ({ title: !!document.querySelector('.screen #log .end em'), again: !!document.querySelector('.screen #again'), opts: document.querySelectorAll('.screen .opt').length, pick: document.querySelector('.screen #foot').classList.contains('pick') }));
      if (!end.title || !end.again || end.opts || end.pick) fails.push(`${name}: the ending is not as it should be (${JSON.stringify(end)})`);
      await p.tap('.screen .turn'); await sleep(1600); if (await p.locator(CH).count() < 2) fails.push(`${name}: "Back to a choice" shows no answers`); else await answersOk(p, name + ', back to a choice', 2, 852, V);
      await p.locator(CH).first().tap(); await sleep(1500); if (await p.locator(CH).count()) fails.push(`${name}: after "Back to a choice" an answer cannot be picked`); }
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close();
  });
  }

  /* ---- the story page grows out of the tapped card and ✕ sends it back into it ---- */
  /* every frame: where the page stands (its box as drawn) */
  const WATCH = () => { window.__s = []; window.__on = true; let last = performance.now();
    const f = t => { const all = document.querySelectorAll('.sheet'), s = all[all.length - 1], r = s?.getBoundingClientRect();
      const c = s ? Math.max(0, ...[s.querySelector('.cap'), ...s.querySelectorAll('.pv-body > *'), s.querySelector('.chrome')].filter(Boolean).map(e => +getComputedStyle(e).opacity)) : 0;   // the most visible of the words and buttons on it
      window.__s.push({ t, dt: t - last, n: all.length, l: r?.left, y: r?.top, w: r?.width, o: s ? +getComputedStyle(s).opacity : 0, c }); last = t; if (window.__on) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const frames = p => p.evaluate(() => { window.__on = false; return window.__s; });
  const state = p => p.evaluate(() => { const all = [...document.querySelectorAll('.sheet')], s = all.find(x => !x._closing && !x._leaving), r = s?.getBoundingClientRect();
    return { n: all.length, live: !!s, rect: r ? [r.left, r.top, r.width, r.height].map(Math.round) : null, moving: !!s?._anim, read: (() => { const q = s?.querySelector('#pv-read')?.getBoundingClientRect(); return q ? q.bottom <= innerHeight + 1 && q.top > 0 : false; })(), chat: !!document.querySelector('.screen') }; });
  const tapX = async p => { const bx = await p.evaluate(() => { const r = document.querySelector('#pv-back').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }); await p.touchscreen.tap(bx.x, bx.y); };   // (where it stands this very moment: mid-way it is still on its way to its corner)
  /* the page's frames against the card `o` it belongs to: its width only grows (opening) or only shrinks (closing), and
     at every width it stands on the straight line between the card and the full screen */
  const onCard = (name, fr, o, W, opening) => { const f = fr.filter(x => x.n && x.w != null); if (f.length < 5) { fails.push(`${name}: only ${f.length} frames of the page ${opening ? 'opening' : 'closing'}`); return; }
    const first = f[0], lastF = f.at(-1), ow = Math.min(o.w, W), k = w => (w - ow) / Math.max(1, W - ow);
    for (let i = 1; i < f.length; i++) if (opening ? f[i].w < f[i - 1].w - .6 : f[i].w > f[i - 1].w + .6) { fails.push(`${name}: the page ${opening ? 'shrinks while opening' : 'grows while closing'} (${f[i - 1].w.toFixed(0)} → ${f[i].w.toFixed(0)} px wide)`); break; }
    if (W - ow > 30) { const edge = opening ? first : lastF; if (k(edge.w) > .5) fails.push(`${name}: the page ${opening ? 'starts' : 'ends'} ${edge.w.toFixed(0)} px wide, far from its card (${ow.toFixed(0)} px)`); }
    for (const x of f) { const q = Math.max(0, Math.min(1, W - ow > 30 ? k(x.w) : NaN)); if (isNaN(q)) break; const l = o.l * (1 - q), y = o.t * (1 - q);
      if (Math.abs(x.l - l) > 3 || Math.abs(x.y - y) > 3) { fails.push(`${name}: the page is off the line from its card (at ${x.w.toFixed(0)} px wide it stands at ${x.l.toFixed(0)}, ${x.y.toFixed(0)}; expected ${l.toFixed(0)}, ${y.toFixed(0)})`); break; } }
    if (W - ow <= 30) { const edge = opening ? first : lastF; if (Math.abs(edge.y - o.t) > Math.max(40, o.t * .5)) fails.push(`${name}: the page ${opening ? 'starts' : 'ends'} at ${edge.y.toFixed(0)} px from the top, its card is at ${o.t.toFixed(0)}`); }
    const slow = Math.max(...f.slice(1).map(x => x.dt)); if (slow > 50) fails.push(`${name}: a frame of ${slow.toFixed(0)} ms`);
    /* the words and buttons wait until the page has room: none shows while the window is under 80 % of the screen's width (D, 2026-12-19) */
    if (opening && W - ow > 60) { const early = f.find(x => x.w < ow + (W - ow) * .8 && x.c > .1); if (early) fails.push(`${name}: words or buttons already show (${early.c.toFixed(2)}) while the page is only ${early.w.toFixed(0)} px wide`); }
    if (opening && (lastF.w < W - .5 || Math.abs(lastF.l) > .5 || Math.abs(lastF.y) > .5 || lastF.o < .99)) fails.push(`${name}: the open page is not the full screen (${JSON.stringify(lastF)})`); };
  const box = (p, sel) => p.evaluate(sel => { const e = [...document.querySelectorAll(sel)].find(e => { const r = e.getBoundingClientRect(); return r.width > 40 && r.left >= 0 && r.right <= innerWidth + 1 && r.top > 0 && r.bottom < innerHeight - 90 && e.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); }); if (!e) return null;
    const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, w: r.width, h: r.height }; }, sel);
  const SOURCES = [
    ['a tile', '.tile[data-id]', async p => { await p.evaluate(() => document.getElementById('view').scrollTo(0, 420)); }],
    ['the slider card', '.hero:not(.loop)', async () => {}],
    ['a Favourites row', '.row-card .face', async p => { await p.tap('#tab-fav'); }],
    ['a Search row', '#results [data-id]', async p => { await p.tap('#tab-search'); }],
  ];
  for (const V of OPENS) for (const [what, sel, go] of SOURCES) await part(`${V}: opening from ${what}`, async name => {
    const { ctx, p, errs } = await open({ ls: { favs: ['grave', 'clown', 'two-knocks'] }, ui: { open: V } });
    await go(p); await sleep(900);
    const o = await box(p, sel); if (!o) { fails.push(`${name}: nothing to tap (${sel})`); await ctx.close(); return; }
    await p.evaluate(WATCH); await p.touchscreen.tap(o.l + o.w / 2, o.t + o.h / 2); await sleep(800);
    onCard(name, (await frames(p)).filter(x => x.n), o, 393, true);
    let s = await state(p); if (!s.live || s.moving || JSON.stringify(s.rect) !== JSON.stringify([0, 0, 393, 852]) || !s.read) fails.push(`${name}: the open page is not full screen and at rest (${JSON.stringify(s)})`);
    await p.evaluate(WATCH); await tapX(p); await sleep(700);
    onCard(name + ', ✕', (await frames(p)).filter(x => x.n), o, 393, false);
    s = await state(p); if (s.n) fails.push(`${name}: ✕ left ${s.n} page(s) behind`);
    const seen = await p.evaluate(sel => [...document.querySelectorAll(sel)].every(e => getComputedStyle(e).visibility !== 'hidden'), sel); if (!seen) fails.push(`${name}: a card stayed hidden after ✕`);
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close();
  });
  await part('opening from the random reel', async name => {
    const { ctx, p, errs } = await open(); const cdp = await ctx.newCDPSession(p), T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
    await p.evaluate(() => document.getElementById('view').scrollTo(0, 1e5)); await sleep(500); await p.evaluate(WATCH);
    await T('touchStart', [{ x: 196, y: 712 }]); for (let i = 1; i <= 30; i++) { await T('touchMove', [{ x: 196, y: 712 - i * 19 }]); await sleep(18); } await T('touchEnd', []); await sleep(2400);
    const f = (await frames(p)).filter(x => x.n && x.w != null);
    if (f.length < 5) fails.push(`${name}: the page did not open`);
    else { if (f[0].w > 392 || f[0].y < 150) fails.push(`${name}: the page starts ${f[0].w.toFixed(0)} px wide at ${f[0].y.toFixed(0)} px from the top, not on the chosen row`);
      for (let i = 1; i < f.length; i++) if (f[i].w < f[i - 1].w - .6) { fails.push(`${name}: the page shrinks while opening`); break; }
      const slow = Math.max(...f.slice(1).map(x => x.dt)); if (slow > 50) fails.push(`${name}: a frame of ${slow.toFixed(0)} ms`); }
    let s = await state(p); if (!s.live || s.moving || JSON.stringify(s.rect) !== JSON.stringify([0, 0, 393, 852])) fails.push(`${name}: the open page is not full screen and at rest (${JSON.stringify(s)})`);
    await p.evaluate(WATCH); await tapX(p); await sleep(700); const c = (await frames(p)).filter(x => x.n && x.w != null);
    if (c.length < 5 || c.at(-1).w > 393 * .93 || c.at(-1).o > .5) fails.push(`${name}: ✕ — the page does not shrink away and fade (${JSON.stringify(c.at(-1))})`);
    s = await state(p); if (s.n) fails.push(`${name}: ✕ left ${s.n} page(s) behind`);
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close();
  });
  /* ---- ✕ mid-way, a storm of taps, Read and back, swipes ---- */
  await part('opening: ✕ mid-way, taps, swipes', async name => {
    const { ctx, p, errs } = await open();
    const tile = () => p.locator('.tile[data-id="clown"]');
    await tile().scrollIntoViewIfNeeded(); await sleep(300);
    /* ✕ while still opening: the page turns back from where it stands — no frame in which it leaps */
    /* (the opening is held still a third of the way for this one tap, so that the ✕ is still where the test saw it when
       the touch lands: on a busy machine the 0.38 s were over before the touch, or the ✕ had moved on) */
    await p.evaluate(WATCH); await tile().tap(); const slowed = await p.evaluate(() => { const a = document.querySelector('.sheet')?._anim; if (a) { a.pause(); a.currentTime = 70; } return !!a; }); await sleep(150);
    let s = await state(p); if (!s.live || !s.moving || !slowed) fails.push(`${name}: no opening motion`);
    const held = await p.evaluate(() => performance.now()); await tapX(p); await sleep(700);
    { const f = (await frames(p)).filter(x => x.n && x.w != null && x.t >= held - 20); let leap = 0;   // (from the held frame on) for (let i = 1; i < f.length; i++) leap = Math.max(leap, Math.abs(f[i].w - f[i - 1].w) / Math.max(1, f[i].dt / 16.7));
      const peak = Math.max(...f.map(x => x.w)), turn = f.findIndex(x => x.w === peak); notes.push(`${name}: turned back at ${peak.toFixed(0)} px wide`);
      if (peak > 392) fails.push(`${name}: ✕ mid-way came too late to test (the page was already open)`);
      for (let i = turn + 1; i < f.length; i++) if (f[i].w > f[i - 1].w + .6) { fails.push(`${name}: after ✕ mid-way the page grows again`); break; }
      if (leap > 70) fails.push(`${name}: ✕ mid-way — the page leaps ${leap.toFixed(0)} px in one frame`); }
    s = await state(p); if (s.n) fails.push(`${name}: ✕ mid-way left ${s.n} page(s) behind`);
    if (s.live) { await tapX(p); await sleep(700); }
    /* ✕ while still opening; a tile tapped while it is still closing */
    await sleep(500); await tile().tap(); await sleep(110); await tapX(p); await sleep(140); await p.locator('.tile[data-id="nobodys-home"]').tap({ force: true }).catch(() => {}); await sleep(900);
    s = await state(p); if (s.n > 1 || s.moving) fails.push(`${name}: after open → ✕ → another story, ${s.n} pages, moving ${s.moving}`);
    if (s.live) { await tapX(p); await sleep(700); }
    /* a storm of taps: tile, ✕, tile, ✕ … then everything still works */
    { const tb = await tile().boundingBox(), tx = tb.x + tb.width / 2, ty = tb.y + tb.height / 2;                      // the tile's middle and the ✕, whatever is there at the moment
      for (let i = 0; i < 16; i++) { if (i % 3 === 1) await p.touchscreen.tap(33, 29); else await p.touchscreen.tap(tx, ty); await sleep(30 + (i * 53) % 190); } }
    await sleep(900); s = await state(p); if (s.chat) { await p.tap('.screen #back'); await sleep(800); s = await state(p); }
    if (s.live) { await tapX(p); await sleep(700); } s = await state(p); if (s.n || s.chat) fails.push(`${name}: after a storm of taps ${s.n} page(s) stay, chat ${s.chat}`);
    /* open → Read → back: home again, no page left */
    await sleep(500); await tile().tap(); await sleep(700); await p.tap('#pv-read'); await sleep(900); s = await state(p); if (!s.chat) fails.push(`${name}: "Read" opened no chat`);
    await p.tap('.screen #back'); await sleep(800); s = await state(p); if (s.n || s.chat) fails.push(`${name}: back from the chat left ${s.n} page(s), chat ${s.chat}`);
    /* swipes: down (begun while it is still opening) and right close; left opens the chat */
    const cdp = await ctx.newCDPSession(p), T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
    const swipe = async (dx, dy) => { await T('touchStart', [{ x: 200, y: 300 }]); for (let i = 1; i <= 12; i++) { await T('touchMove', [{ x: 200 + i * dx, y: 300 + i * dy }]); await sleep(16); } await T('touchEnd', []); await sleep(900); };
    await sleep(400); await tile().tap(); await sleep(250); await swipe(0, 30);
    s = await state(p); if (s.n) fails.push(`${name}: a swipe down left ${s.n} page(s)`);
    await sleep(400); await tile().tap(); await sleep(700); await swipe(14, 0);
    s = await state(p); if (s.n) fails.push(`${name}: a swipe right left ${s.n} page(s)`);
    await sleep(400); await tile().tap(); await sleep(700); await swipe(-14, 0);
    s = await state(p); if (!s.chat) fails.push(`${name}: a swipe left opened no chat`); else { await p.tap('.screen #back'); await sleep(800); }
    s = await state(p); if (s.n || s.chat) fails.push(`${name}: after the swipes ${s.n} page(s) stay, chat ${s.chat}`);
    await sleep(400); await tile().tap(); await sleep(700); s = await state(p); if (!s.live || s.moving) fails.push(`${name}: after all that a story no longer opens`);
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close();
  });
  /* ---- reduce motion: the page is there at once and goes at once ---- */
  await part('opening (reduce motion)', async name => { const { ctx, p, errs } = await open({ extra: { reducedMotion: 'reduce' } });
    await p.locator('.tile[data-id="clown"]').scrollIntoViewIfNeeded(); await sleep(300);
    await p.locator('.tile[data-id="clown"]').tap(); await sleep(60);
    const s = await state(p); if (!s.live || s.moving || JSON.stringify(s.rect) !== JSON.stringify([0, 0, 393, 852])) fails.push(`${name}: not at once (${JSON.stringify(s)})`);
    await tapX(p); await sleep(80); if ((await state(p)).n) fails.push(`${name}: ✕ does not close at once`);
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close(); });
  /* ---- TEST-VARIANTS: Menu → "Design test": two rows of A / B / C, in 5 languages; a pick is kept and used ---- */
  await part('menu: design test', async name => { const { ctx, p, errs } = await open({ size: { width: 320, height: 568 }, ui: {} });
    await p.tap('#tab-menu'); await sleep(500);
    const rows = await p.evaluate(() => [...document.querySelectorAll('#ui-test .ui-row')].map(r => ({ t: r.textContent.replace(/[ABC]/g, '').trim(), on: r.querySelector('[aria-checked="true"]')?.textContent })));
    if (rows.length !== 2 || rows.some(r => r.on !== 'A')) fails.push(`${name}: rows ${JSON.stringify(rows)} (2 rows, A by default expected)`);
    await p.locator('#ui-test [data-ui="choice"] [data-v="C"]').tap(); await p.locator('#ui-test [data-ui="open"] [data-v="B"]').tap(); await sleep(200);
    const ui = await p.evaluate(() => uiVar()); if (ui.choice !== 'C' || ui.open !== 'B') fails.push(`${name}: the pick is not kept (${JSON.stringify(ui)})`);
    for (const [lang, word] of [['de', 'Design-Test'], ['fr', 'Test de design'], ['es', 'Prueba de diseño'], ['ru', 'Тест дизайна'], ['en', 'Design test']]) {
      await p.evaluate(l => { localStorage.setItem('squeal:lang', JSON.stringify(l)); }, lang); await p.reload(); await sleep(700); await p.tap('#tab-menu'); await sleep(400);
      const h = await p.locator('#ui-test .ui-h').innerText(); if (h.trim().toLowerCase() !== word.toLowerCase()) fails.push(`${name}: ${lang} heading "${h}"`); }
    await p.evaluate(() => { const v = document.getElementById('view'); v.scrollTo(0, 1e5); }); await sleep(300);
    const seen = await p.evaluate(() => { const r = document.querySelector('#ui-test').getBoundingClientRect(); return r.bottom <= innerHeight; }); if (!seen) fails.push(`${name}: the strip cannot be reached at 320 × 568`);
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close(); });
  await b.close();
  console.log(notes.join('\n'));
  console.log(fails.length ? 'variants PROBLEMS\n  ' + fails.join('\n  ') : 'variants ok: answers A/B/C — 2 and 3 answers, long ones in de/ru at 320 px, nothing written before moves after an answer (also when the window resizes), no lurch when they arrive, double taps, reduce motion, an ending, back to a choice, doodles fall; opening (out of the card) — tile, slider, Favourites, Search, random reel, ✕, ✕ mid-way, tap storm, Read and back, swipes, reduce motion; A/B/C: nothing written shows while the window is small; Menu → Design test (5 languages)');
  process.exit(fails.length ? 1 : 0);
})();
