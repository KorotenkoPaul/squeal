// The story page's opening — the three trial looks of how its words come (TEST-VARIANTS, 2026-12-19: Menu → "Design
// test", squeal:ui) — and the Menu's "Design test" strip itself.
// The page grows out of the tapped card and ✕ sends it back into it — from a tile, the slider, Favourites, Search and
// the random reel; ✕ mid-way, a storm of taps, swipes, reduce motion; for A, B and C of the opening: nothing written on
// the page shows while the window is still small (Pavel: the Read button slid out of the tile's edge).
// Run: node web/tests/variants-opening.js   (≈ 2 min; OPENS=AB to run some; D opens the page as A does)
// (was a part of variants.js — BUGS 251)
const { suite, sleep } = require('./variants-lib');
const OPENS = [...(process.env.OPENS || 'ABCD')];
suite('variants-opening', 'out of the card — tile, slider, Favourites, Search, random reel, ✕, ✕ mid-way, tap storm, Read and back, swipes, reduce motion; A/B/C: nothing written shows while the window is small; Menu → Design test (5 languages)',
async ({ fails, notes, part, open }) => {
  /* ---- the story page grows out of the tapped card and ✕ sends it back into it ---- */
  /* every frame: where the page stands (its box as drawn) */
  const WATCH = () => { window.__s = []; window.__on = true; let last = performance.now();
    const f = t => { const all = document.querySelectorAll('.sheet'), s = all[all.length - 1], r = s?.getBoundingClientRect();
      const op = e => { let o = 1; for (let a = e; a && a !== s; a = a.parentElement) o *= +getComputedStyle(a).opacity; return o; };
      const c = s ? Math.max(0, ...[...s.querySelectorAll('.pv-body > *'), s.querySelector('.chrome')].filter(Boolean).map(op)) : 0;   // the most visible of the words and buttons under the cover
      /* (2026-12-26, Text reveal A) the title and genre line are the hero: they may ride with the window — but never cut by its edge */
      let cut = 0; const cap = s?.querySelector('.cap'); if (cap && op(cap) > .1) { const m = /inset\(\s*[-\d.]+px\s+[-\d.]+px\s+([-\d.]+)px/.exec(getComputedStyle(s).clipPath), k = r.width / s.offsetWidth;
        cut = Math.max(0, cap.getBoundingClientRect().bottom - (r.top + (s.offsetHeight - (m ? +m[1] : 0)) * k)); }
      window.__s.push({ t, dt: t - last, n: all.length, l: r?.left, y: r?.top, w: r?.width, o: s ? +getComputedStyle(s).opacity : 0, c, cut }); last = t; if (window.__on) requestAnimationFrame(f); }; requestAnimationFrame(f); };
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
    /* the words and buttons under the cover wait until the page has room: none shows while the window is under 80 % of the screen's width (D, 2026-12-19; since 2026-12-26 the title and genre line may ride with the window, never cut) */
    if (opening && W - ow > 60) { const early = f.find(x => x.w < ow + (W - ow) * .8 && x.c > .1); if (early) fails.push(`${name}: words or buttons already show (${early.c.toFixed(2)}) while the page is only ${early.w.toFixed(0)} px wide`); }
    { const cut = f.find(x => x.cut > 1.5); if (cut) fails.push(`${name}: the title shows cut by the window's edge (${cut.cut.toFixed(0)} px under it, the page ${cut.w.toFixed(0)} px wide)`); }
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
    { const f = (await frames(p)).filter(x => x.n && x.w != null && x.t >= held - 20); let leap = 0;   // (from the held frame on)
      for (let i = 1; i < f.length; i++) leap = Math.max(leap, Math.abs(f[i].w - f[i - 1].w) / Math.max(1, f[i].dt / 16.7));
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
  /* ---- Motion 9: a look saved before the new defaults. The Menu wrote every row at once, so its "A" opening and "off"
     progress may be just the old defaults: they become D and A; any other letter was picked and stays ---- */
  await part('saved look from before (migration)', async name => {
    const cases = [[null, { choice: 'A', open: 'D', prog: 'A', pull: '0', undo: '0', reveal: 'A' }],
      [{ choice: 'A', open: 'A' }, { choice: 'A', open: 'D', prog: 'A', pull: '0', undo: '0', reveal: 'A' }],                  // (before Motion 8: two rows)
      [{ choice: 'B', open: 'A', prog: '0' }, { choice: 'B', open: 'D', prog: 'A', pull: '0', undo: '0', reveal: 'A' }],
      [{ choice: 'A', open: 'C', prog: '0' }, { choice: 'A', open: 'C', prog: 'A', pull: '0', undo: '0', reveal: 'A' }],
      [{ choice: 'A', open: 'A', prog: 'B' }, { choice: 'A', open: 'D', prog: 'B', pull: '0', undo: '0', reveal: 'A' }],
      [{ choice: 'A', open: 'A', prog: '0', v: 2 }, { choice: 'A', open: 'A', prog: '0', pull: '0', undo: '0', reveal: 'A' }],   // picked after the change: kept
      [{ choice: 'A', open: 'D', prog: 'A', reveal: '0', v: 2 }, { choice: 'A', open: 'D', prog: 'A', pull: '0', undo: '0', reveal: '0' }],   // (2026-12-26: the old cascade picked on purpose: kept)
      [{ open: 'A', prog: '0' }, { choice: 'A', open: 'A', prog: '0', pull: '0', undo: '0', reveal: 'A' }],                      // (not written by the Menu: kept)
      [{ open: 'X', prog: 7 }, { choice: 'A', open: 'D', prog: 'A', pull: '0', undo: '0', reveal: 'A' }]];
    const { ctx, p, errs } = await open();
    for (const [saved, want] of cases) { const got = await p.evaluate(sv => { if (sv) localStorage.setItem('squeal:ui', JSON.stringify(sv)); else localStorage.removeItem('squeal:ui'); return uiVar(); }, saved);
      const pick = o => JSON.stringify(Object.fromEntries(Object.keys(want).map(k => [k, o[k]])));   // (rows added later by other builds are not this check's business)
      if (pick(got) !== pick(want)) fails.push(`${name}: saved ${JSON.stringify(saved)} reads ${JSON.stringify(got)}, ${JSON.stringify(want)} expected`); }
    /* with nothing saved, a story opens the new way: the picture in the chat header is the cover, the line is under it */
    await p.evaluate(() => localStorage.removeItem('squeal:ui')); await p.reload(); await sleep(900);
    await p.locator('.tile[data-id="clown"]').scrollIntoViewIfNeeded(); await p.locator('.tile[data-id="clown"]').tap(); await sleep(900); await p.tap('#pv-read'); await sleep(900);
    const ch = await p.evaluate(() => ({ pic: !!document.querySelector('.screen .avatar.pic img'), line: !!document.querySelector('.screen .hprog'), ring: !!document.querySelector('.screen .hring') }));
    if (!ch.pic || !ch.line || ch.ring) fails.push(`${name}: with nothing saved the chat is not opened the new way (${JSON.stringify(ch)})`);
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close(); });
  /* ---- TEST-VARIANTS: Menu → "Design test": two rows of A / B / C, in 5 languages; a pick is kept and used ---- */
  await part('menu: design test', async name => { const { ctx, p, errs } = await open({ size: { width: 320, height: 568 }, ui: {} });
    await p.tap('#tab-menu'); await sleep(500);
    /* Motion 8: a third row (part progress: – / A / B, off by default) and D for the opening */
    const rows = await p.evaluate(() => [...document.querySelectorAll('#ui-test .ui-row')].map(r => ({ t: r.firstElementChild.textContent.trim(), n: r.querySelectorAll('button').length, on: r.querySelector('[aria-checked="true"]')?.dataset.v })));
    /* Motion 9: the defaults are A (answers), D (opening), A (progress line) */
    /* Motion 10: a fourth row (swipe down: – / A, off by default) */
    /* Motion 12: a fifth row (undo remove: – / A, off by default) */
    /* research build 2026-12-26: three more rows (Continue row, Next story, Calm tiles: – / A, A by default) — other rows may follow */
    const by = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('#ui-test .ui-seg')].map(g => [g.dataset.ui, g.querySelector('[aria-checked="true"]')?.dataset.v + '/' + g.querySelectorAll('button').length])));
    if (rows.length < 9 || rows[0].on !== 'A' || rows[1].on !== 'D' || rows[2].on !== 'A' || rows[3].on !== '0' || rows[4].on !== '0' || rows.slice(0, 5).map(r => r.n).join() !== '3,4,3,2,2'
      || by.cont !== 'A/2' || by.next !== 'A/2' || by.tiles !== 'A/2') fails.push(`${name}: rows ${JSON.stringify(rows)} (3/4/3/2/2 A, D, A, –, –, then Continue row, Next story, Calm tiles – / A on A expected)`);
    /* (2026-12-26: "Text on opening" — found by its key, A of 4; library pass 2026-12-26: Endings list and Library – / A on A, Shelves – / A on –; chat round 2: Message status – / A on A) */
    if (rows.length < 9 || rows[0].on !== 'A' || rows[1].on !== 'D' || rows[2].on !== 'A' || rows[3].on !== '0' || rows[4].on !== '0' || by.reveal !== 'A/4' || rows.slice(0, 5).map(r => r.n).join() !== '3,4,3,2,2') fails.push(`${name}: rows ${JSON.stringify(rows)} (3/4/3/2/2 … 4, A, D, A, –, – … A by default expected)`);
    if ((by.ends && by.ends !== 'A/2') || (by.lib && by.lib !== 'A/2') || (by.shelf && by.shelf !== '0/2')) fails.push(`${name}: library rows ${by.ends} ${by.lib} ${by.shelf} (A/2, A/2, 0/2 expected)`);
    if (by.rcpt !== 'A/2') fails.push(`${name}: Message status ${by.rcpt} (A/2 expected)`);
    await p.locator('#ui-test [data-ui="choice"] [data-v="C"]').tap(); await p.locator('#ui-test [data-ui="open"] [data-v="D"]').tap(); await p.locator('#ui-test [data-ui="prog"] [data-v="B"]').tap(); await sleep(200);
    const ui = await p.evaluate(() => uiVar()); if (ui.choice !== 'C' || ui.open !== 'D' || ui.prog !== 'B') fails.push(`${name}: the pick is not kept (${JSON.stringify(ui)})`);
    /* and back to the old defaults, picked on purpose now: kept after a reload (they are not taken for an old save) */
    await p.locator('#ui-test [data-ui="open"] [data-v="A"]').tap(); await p.locator('#ui-test [data-ui="prog"] [data-v="0"]').tap(); await sleep(200);
    await p.reload(); await sleep(700);
    const ui2 = await p.evaluate(() => uiVar()); if (ui2.choice !== 'C' || ui2.open !== 'A' || ui2.prog !== '0') fails.push(`${name}: A and off, picked in the Menu, are not kept after a reload (${JSON.stringify(ui2)})`);
    const fit = await p.evaluate(() => [...document.querySelectorAll('#ui-test .ui-row')].every(r => r.firstElementChild.getBoundingClientRect().right <= r.lastElementChild.getBoundingClientRect().left && r.lastElementChild.getBoundingClientRect().right <= innerWidth));
    if (!fit) fails.push(`${name}: a row of the strip overlaps or leaves the screen at 320 px`);
    for (const [lang, word] of [['de', 'Design-Test'], ['fr', 'Test de design'], ['es', 'Prueba de diseño'], ['ru', 'Тест дизайна'], ['en', 'Design test']]) {
      await p.evaluate(l => { localStorage.setItem('squeal:lang', JSON.stringify(l)); }, lang); await p.reload(); await sleep(700); await p.tap('#tab-menu'); await sleep(400);
      const h = await p.locator('#ui-test .ui-h').innerText(); if (h.trim().toLowerCase() !== word.toLowerCase()) fails.push(`${name}: ${lang} heading "${h}"`); }
    await p.evaluate(() => { const v = document.getElementById('view'); v.scrollTo(0, 1e5); }); await sleep(300);
    const seen = await p.evaluate(() => { const r = document.querySelector('#ui-test').getBoundingClientRect(); return r.bottom <= innerHeight; }); if (!seen) fails.push(`${name}: the strip cannot be reached at 320 × 568`);
    errs.forEach(e => fails.push(`${name}: ${e}`)); await ctx.close(); });
});
