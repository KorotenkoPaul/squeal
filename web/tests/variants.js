// TEST-VARIANTS + BUGS #173. Three ways a story page opens (A/B/C) and three looks of the answers (A/B/C), switched in
// Menu → "Design test" (saved as squeal:ui). For every look of the answers this test records every frame through a
// choice and fails if anything written before moves down (or apart) — also when the window changes size after the
// answer (#173: the room kept under the answer was dropped on any resize and the whole chat jumped down). #174: when
// the answers arrive right after a voice message the chat makes two calm movements, not one lurch.
// Run: node web/tests/variants.js
const { chromium } = require('playwright');
const { pageUrl, PHONES, phone, watch, sleep } = require('./lib');
const CH = '.screen .draft:not(.on), .screen .opt:not(.on)';
/* every frame: where each message (and the description) stands */
const SAMPLER = () => { window.__r = []; window.__ev = []; window.__born = {}; let uid = 0; const ids = new WeakMap();
  const f = t => { const log = document.querySelector('.screen #log'); if (log) { const o = {};
      log.querySelectorAll('.msg:not(.draft), .intro').forEach(m => { if (!ids.has(m)) { ids.set(m, ++uid); window.__born[uid] = t; } o[ids.get(m)] = m.getBoundingClientRect().top; });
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
  const part = async (name, fn) => { try { await fn(name); } catch (e) { fails.push(`${name}: could not be done — ${String(e.message || e).split('\n')[0]}`); for (const c of live) await c.close().catch(() => {}); } live.clear(); };
  const open = async (ui, { fast = false, extra = {}, size = PHONES.iphone16 } = {}) => { const ctx = await phone(b, size, extra); live.add(ctx); ctx.setDefaultTimeout(8000); const p = await ctx.newPage(), errs = watch(p), url = pageUrl({ fast });
    await p.goto(url); await p.evaluate(ui => { localStorage.clear(); localStorage.setItem('squeal:premium', 'true'); localStorage.setItem('squeal:lang', '"en"'); localStorage.setItem('squeal:ui', JSON.stringify(ui)); }, ui);
    await p.goto(url); await sleep(1500); return { ctx, p, errs }; };
  const atChoice = (p, back = 1) => p.evaluate(back => { const s = STORIES.find(x => x.id === 'two-knocks'), e = s.episodes[0];
    localStorage.setItem('squeal:p:two-knocks', JSON.stringify({ ep: 0, pos: [e.nodes[e.start].messages.length - back], path: [e.start], v: s.v })); openStory('two-knocks', 0); }, back);
  const mark = (p, n) => p.evaluate(n => window.__ev.push({ t: performance.now(), n }), n);

  /* ---- answers: nothing written before moves after a tap on an answer (#173) ---- */
  for (const v of ['A', 'B', 'C']) for (const k of [0, 1]) await part(`answers ${v}, answer ${k + 1}`, async name => {
    const { ctx, p, errs } = await open({ choice: v });
    await atChoice(p, 0); await sleep(1500); await p.evaluate(SAMPLER);
    const n = await p.locator(CH).count(); if (n !== 2) fails.push(`${name}: ${n} answers shown, 2 expected`);
    for (let i = 0; i < n; i++) { const bx = await p.locator(CH).nth(i).boundingBox(); if (!bx || bx.height < 40 || bx.y < 60 || bx.y + bx.height > 852) fails.push(`${name}: answer ${i + 1} is not a full, visible button (${JSON.stringify(bx)})`); }
    const text = await p.locator(CH).nth(k).innerText();
    await mark(p, 'answer tapped'); await p.locator(CH).nth(k).tap(); await sleep(700);
    await mark(p, 'window resized'); await p.evaluate(() => dispatchEvent(new Event('resize'))); await sleep(900);   // an iPhone does this by itself: its bars come and go
    const sent = await p.evaluate(() => [...document.querySelectorAll('.screen #log .msg.me:not(.draft)')].at(-1)?.textContent);
    if (sent?.trim() !== text.trim()) fails.push(`${name}: the answer sent is "${sent}", not "${text}"`);
    if (await p.locator(CH).count()) fails.push(`${name}: answers still on screen after the tap`);
    await sleep(1800);
    for (let i = 0; i < 4; i++) { await mark(p, 'tap to continue'); await p.tap('.screen #foot'); await sleep(i % 2 ? 300 : 2100); }
    await sleep(1200);
    const j = jumps(await p.evaluate(() => ({ r: window.__r, ev: window.__ev, born: window.__born })));
    if (j.length) fails.push(`${name}: the conversation jumped — ${j.slice(0, 3).join('; ')}${j.length > 3 ? ` (+${j.length - 3} more)` : ''}`);
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close();
  });
  /* ---- #174: the answers arrive right after a voice message — two calm movements, never one added to the other ---- */
  for (const v of ['A', 'B', 'C']) await part(`answers ${v} arriving after a voice message`, async name => {
    const { ctx, p, errs } = await open({ choice: v });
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
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close();
  });
  /* ---- answers: quick and double taps, reduced motion; each look reads to an ending and comes back to a choice ---- */
  for (const v of ['A', 'B', 'C']) {
    for (const extra of [{}, { reducedMotion: 'reduce' }]) await part(`answers ${v}${extra.reducedMotion ? ' (reduce motion)' : ''}`, async name => {
      const { ctx, p, errs } = await open({ choice: v }, { fast: true, extra });
      await atChoice(p, 1); await sleep(1200); await p.evaluate(SAMPLER); await mark(p, 'start');
      await p.tap('.screen #foot'); await p.waitForSelector(CH, { timeout: 20000 });
      await sleep(extra.reducedMotion ? 100 : 900);
      const bx = await p.locator(CH).nth(1).boundingBox(), x = bx.x + bx.width / 2, y = bx.y + bx.height / 2;
      await mark(p, 'double tap on an answer'); await p.touchscreen.tap(x, y); await sleep(90); await p.touchscreen.tap(x, y); await sleep(2500);
      const mine = await p.evaluate(() => { const s = STORIES.find(x => x.id === 'two-knocks'), e = s.episodes[0], pr = JSON.parse(localStorage.getItem('squeal:p:two-knocks')); return { path: pr.path, pos: pr.pos[0], first: e.nodes[e.start].messages.length }; });
      if (mine.path?.length !== 2) fails.push(`${name}: a double tap on an answer made ${mine.path?.length - 1} choices`);
      let ended = false;
      for (let i = 0; i < 60 && !ended; i++) { if (await p.locator('.screen #again').count()) { ended = true; break; }
        if (await p.locator(CH).count() && !(await p.locator('.screen .draft.on, .screen .opt.on').count())) { await sleep(500); await mark(p, 'answer tapped'); await p.locator(CH).first().tap(); await sleep(1900); continue; }
        await mark(p, 'tap to continue'); await p.tap('.screen #foot').catch(() => {}); await sleep(500); }
      if (!ended) fails.push(`${name}: no ending reached`);
      await sleep(900);
      const j = jumps(await p.evaluate(() => ({ r: window.__r, ev: window.__ev, born: window.__born })));
      if (j.length) fails.push(`${name}: the conversation jumped — ${j.slice(0, 3).join('; ')}`);
      if (ended) { await p.tap('.screen .turn'); await sleep(1600); if (await p.locator(CH).count() < 2) fails.push(`${name}: "Back to a choice" shows no answers`);
        await p.locator(CH).first().tap(); await sleep(1500); if (await p.locator(CH).count()) fails.push(`${name}: after "Back to a choice" an answer cannot be picked`); }
      errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close();
    });
  }
  /* ---- the story page: three ways in and out ---- */
  for (const v of ['A', 'B', 'C']) await part(`opening ${v}`, async name => {
    const { ctx, p, errs } = await open({ open: v });
    const state = () => p.evaluate(() => { const all = [...document.querySelectorAll('.sheet')], s = all.find(x => !x._closing && !x._leaving), r = s?.getBoundingClientRect();
      return { n: all.length, live: !!s, rect: r ? [r.left, r.top, r.width, r.height].map(Math.round) : null, moving: !!s?._anim, read: (() => { const q = s?.querySelector('#pv-read')?.getBoundingClientRect(); return q ? q.bottom <= innerHeight + 1 && q.top > 0 : false; })(), chat: !!document.querySelector('.screen') }; });
    const tile = () => p.locator('.tile[data-id="clown"]'), tapX = async () => { const bx = await p.locator('#pv-back').boundingBox(); await p.touchscreen.tap(bx.x + bx.width / 2, bx.y + bx.height / 2); };
    await tile().scrollIntoViewIfNeeded(); await sleep(300);
    /* opens, covers the screen, "Read" in sight; frames stay short */
    await p.evaluate(() => { window.__f = []; let last = performance.now(); const f = t => { window.__f.push(t - last); last = t; if (window.__on) requestAnimationFrame(f); }; window.__on = true; requestAnimationFrame(f); });
    await tile().tap(); await sleep(v === 'A' ? 150 : 120);
    let s = await state(); if (!s.live) fails.push(`${name}: the page did not open`); if (v !== 'A' && !s.moving) fails.push(`${name}: no opening motion`); if (v === 'A' && s.moving) fails.push(`${name}: A must appear at once`);
    await sleep(700); s = await state();
    const longest = await p.evaluate(() => { window.__on = false; return Math.max(...window.__f.slice(1)); }); notes.push(`${name}: longest frame ${longest.toFixed(0)} ms`);
    if (longest > 50) fails.push(`${name}: a frame of ${longest.toFixed(0)} ms while opening`);
    if (s.moving || JSON.stringify(s.rect) !== JSON.stringify([0, 0, 393, 852]) || !s.read) fails.push(`${name}: the open page is not full screen and at rest (${JSON.stringify(s)})`);
    /* ✕ closes; the home under it is alive */
    await tapX(); await sleep(700); s = await state(); if (s.n) fails.push(`${name}: ✕ left ${s.n} page(s) behind`);
    /* ✕ while still opening; a tile tapped while it is still closing */
    await sleep(500); await tile().tap(); await sleep(110); await tapX(); await sleep(140); await p.locator('.tile[data-id="nobodys-home"]').tap({ force: true }).catch(() => {}); await sleep(900);
    s = await state(); if (s.n > 1 || s.moving) fails.push(`${name}: after open → ✕ → another story, ${s.n} pages, moving ${s.moving}`);
    if (s.live) { await tapX(); await sleep(700); }
    /* a storm of taps: tile, ✕, tile, ✕ … then everything still works */
    { const tb = await tile().boundingBox(), tx = tb.x + tb.width / 2, ty = tb.y + tb.height / 2;                      // the tile's middle and the ✕, whatever is there at the moment
      for (let i = 0; i < 16; i++) { if (i % 3 === 1) await p.touchscreen.tap(33, 29); else await p.touchscreen.tap(tx, ty); await sleep(30 + (i * 53) % 190); } }
    await sleep(900); s = await state(); if (s.chat) { await p.tap('.screen #back'); await sleep(800); s = await state(); }
    if (s.live) { await tapX(); await sleep(700); } s = await state(); if (s.n || s.chat) fails.push(`${name}: after a storm of taps ${s.n} page(s) stay, chat ${s.chat}`);
    /* open → Read → back: home again, no page left; swipe down closes */
    await sleep(500); await tile().tap(); await sleep(700); await p.tap('#pv-read'); await sleep(900); s = await state(); if (!s.chat) fails.push(`${name}: "Read" opened no chat`);
    await p.tap('.screen #back'); await sleep(800); s = await state(); if (s.n || s.chat) fails.push(`${name}: back from the chat left ${s.n} page(s), chat ${s.chat}`);
    await sleep(400); await tile().tap(); await sleep(250);            // a swipe begun while it is still opening
    const cdp = await ctx.newCDPSession(p), T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
    await T('touchStart', [{ x: 200, y: 300 }]); for (let i = 1; i <= 12; i++) { await T('touchMove', [{ x: 200, y: 300 + i * 30 }]); await sleep(16); } await T('touchEnd', []); await sleep(900);
    s = await state(); if (s.n) fails.push(`${name}: a swipe down left ${s.n} page(s)`);
    await sleep(400); await tile().tap(); await sleep(700); s = await state(); if (!s.live || s.moving) fails.push(`${name}: after all that a story no longer opens`);
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close();
  });
  /* ---- reduce motion: B and C appear at once; the switch in Menu saves the pick ---- */
  for (const v of ['B', 'C']) await part(`opening ${v} (reduce motion)`, async () => { const { ctx, p, errs } = await open({ open: v }, { extra: { reducedMotion: 'reduce' } });
    await p.locator('.tile[data-id="clown"]').tap(); await sleep(60);
    if (await p.evaluate(() => !!document.querySelector('.sheet')?._anim || !document.querySelector('.sheet'))) fails.push(`opening ${v} (reduce motion): not at once`);
    errs.forEach(e => fails.push(`opening ${v} (reduce motion): ${e}`)); await ctx.close(); });
  await part('menu switch', async () => { const { ctx, p, errs } = await open({}, { size: { width: 320, height: 568 } });
    await p.tap('#tab-menu'); await sleep(500);
    await p.tap('#ui-test [data-ui="open"] [data-v="C"]'); await p.tap('#ui-test [data-ui="choice"] [data-v="B"]'); await sleep(200);
    const ui = await p.evaluate(() => localStorage.getItem('squeal:ui')); if (ui !== '{"open":"C","choice":"B"}') fails.push(`menu switch saved ${ui}`);
    const fit = await p.evaluate(() => { const r = document.querySelector('#ui-test').getBoundingClientRect(), v = document.querySelector('#view'); return { right: r.right <= innerWidth, reach: v.scrollHeight - v.clientHeight }; });
    if (!fit.right) fails.push('menu switch is wider than a 320 px screen');
    await p.goto(pageUrl()); await sleep(1200); await p.tap('#tab-menu'); await sleep(400);
    if (await p.getAttribute('#ui-test [data-ui="open"] [data-v="C"]', 'aria-checked') !== 'true') fails.push('menu switch forgot the pick after a reload');
    errs.forEach(e => fails.push(`menu switch: ${e}`)); await ctx.close(); });
  await b.close();
  console.log(notes.join('\n'));
  console.log(fails.length ? 'variants PROBLEMS\n  ' + fails.join('\n  ') : 'variants ok: answers A/B/C — nothing written before moves after an answer (also when the window resizes), no lurch when the answers arrive, double taps, reduce motion, endings, back to a choice; opening A/B/C — open, ✕, ✕ mid-way, tap storm, Read and back, swipe down, reduce motion; menu switch');
  process.exit(fails.length ? 1 : 0);
})();
