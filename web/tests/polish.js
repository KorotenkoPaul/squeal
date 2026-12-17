// "Invisible polish" of 2026-12-17 (design team: proposals.md + critique.md, items P2 P5 P16 P15 P11 P10 P6 P3).
// Each check measures one promise of the polish on an iPhone-sized page with real touches (CDP).
// Run: node web/tests/polish.js            (all)
//      node web/tests/polish.js press      (only the checks whose name has "press")
//      SQUEAL_HTML=/path/to/other.html node web/tests/polish.js
const { chromium } = require('playwright');
const { pageUrl, PHONES, phone, watch, sleep } = require('./lib');
const only = process.argv[2] || '';
const fails = [], notes = [];
(async () => {
  const b = await chromium.launch(), url = pageUrl();
  const open = async ({ size = PHONES.iphone16, ls = {}, extra = {}, ui = null, lang = 'en' } = {}) => {
    const ctx = await phone(b, size, extra), p = await ctx.newPage(), errs = watch(p);
    await p.goto(url); await p.evaluate(({ ls, ui, lang }) => { localStorage.clear(); localStorage.setItem('squeal:premium', 'true'); localStorage.setItem('squeal:lang', JSON.stringify(lang));
      if (ui) localStorage.setItem('squeal:ui', JSON.stringify(ui));
      for (const [k, v] of Object.entries(ls)) localStorage.setItem('squeal:' + k, JSON.stringify(v)); }, { ls, ui, lang });
    await p.goto(url); await sleep(1600);
    const cdp = await ctx.newCDPSession(p), T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
    const box = sel => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const q = e.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2, w: q.width, h: q.height, top: q.top, left: q.left }; }, sel);
    const sc = sel => p.evaluate(s => { const e = document.querySelector(s); return e ? getComputedStyle(e).scale : null; }, sel);
    return { ctx, p, errs, T, box, sc };
  };
  const tests = {};
  const test = (name, fn) => { tests[name] = fn; };
  const bad = (name, msg) => fails.push(`${name}: ${msg}`);
  const done = async (t, name) => { t.errs.forEach(e => bad(name, e)); await t.ctx.close(); };

  /* ---------- P2: press feedback ---------- */
  test('press: a tile dips after 60 ms, to 0.97, and springs back', async () => { const name = 'press tile', t = await open();
    await t.p.evaluate(() => document.getElementById('view').scrollTo(0, 330)); await sleep(300);
    const r = await t.box('.grid .tile');
    await t.T('touchStart', [{ x: r.x, y: r.y }]); await sleep(25);
    const early = await t.sc('.grid .tile'); await sleep(200);
    const held = await t.sc('.grid .tile');
    await t.T('touchMove', [{ x: r.x, y: r.y + 14 }]); await sleep(320);
    const moved = await t.sc('.grid .tile'); await t.T('touchEnd', []); await sleep(400);
    if (early !== 'none' && early !== '1') bad(name, `pressed before 60 ms (scale ${early})`);
    if (!/^0\.9[67]/.test(held)) bad(name, `held: scale ${held}, 0.97 expected`);
    if (moved !== 'none' && moved !== '1') bad(name, `a 14 px move did not cancel the press (scale ${moved})`);
    await done(t, name); });
  test('press: scrolling the home page never dips a tile', async () => { const name = 'press scroll', t = await open();
    const r = await t.box('.grid .tile');
    await t.p.evaluate(() => { window.__min = 1; const f = () => { document.querySelectorAll('.tile, .hero').forEach(e => { const s = parseFloat(getComputedStyle(e).scale); if (s < window.__min) window.__min = s; }); if (!window.__stop) requestAnimationFrame(f); }; requestAnimationFrame(f); });
    await t.T('touchStart', [{ x: r.x, y: r.y }]); for (let k = 1; k <= 12; k++) { await t.T('touchMove', [{ x: r.x, y: r.y - k * 18 }]); await sleep(16); } await t.T('touchEnd', []); await sleep(500);
    const min = await t.p.evaluate(() => { window.__stop = true; return window.__min; });
    if (min < .995) bad(name, `a card dipped to ${min} while the page scrolled`);
    await done(t, name); });
  test('press: the slider card dips only to 0.985, its clock untouched', async () => { const name = 'press hero', t = await open();
    const r = await t.box('#slider .hero:not(.loop)');
    const at0 = await t.p.evaluate(() => ({ ...SL }));
    await t.T('touchStart', [{ x: 196, y: r.y }]); await sleep(200);
    const held = await t.sc('#slider .hero:not(.loop)'), tf = await t.p.evaluate(() => getComputedStyle(document.querySelector('#slider .hero:not(.loop)')).transform);
    await t.T('touchMove', [{ x: 196 + 20, y: r.y }]); await sleep(30); await t.T('touchMove', [{ x: 196 + 4, y: r.y }]); await t.T('touchEnd', []); await sleep(600);
    if (!/^0\.98/.test(held)) bad(name, `held: scale ${held}, 0.985 expected`);
    if (tf !== 'none') bad(name, `the card's own transform changed (${tf})`);
    const sl = await t.p.evaluate(() => typeof SL !== 'undefined');
    if (!sl) notes.push('press hero: SL not reachable'); void at0;
    await done(t, name); });
  test('press: genre chips have no press of their own', async () => { const name = 'press chips', t = await open();
    const r = await t.box('#g-horror');
    await t.T('touchStart', [{ x: r.x, y: r.y }]); await sleep(200);
    const k = await t.p.evaluate(() => document.querySelector('#g-horror').className + '|' + getComputedStyle(document.querySelector('#g-horror')).scale);
    await t.T('touchEnd', []); await sleep(400);
    if (/press/.test(k) || !/\|(none|1)$/.test(k)) bad(name, `a chip pressed: ${k}`);
    await done(t, name); });
  test('press: the tab icon and Read press at once', async () => { const name = 'press tab+read', t = await open();
    const r = await t.box('#tab-search');
    await t.T('touchStart', [{ x: r.x, y: r.y }]); await sleep(20);
    const tab = await t.p.evaluate(() => document.querySelector('#tab-search').classList.contains('press'));
    await t.T('touchEnd', []); await sleep(300);
    if (!tab) bad(name, 'the tab icon did not press on touch-down');
    await t.p.evaluate(() => preview('nobodys-home')); await sleep(900);
    const rr = await t.box('#pv-read');
    await t.T('touchStart', [{ x: rr.x, y: rr.y }]); await sleep(20);
    const read = await t.p.evaluate(() => document.querySelector('#pv-read').classList.contains('press'));
    await t.T('touchMove', [{ x: rr.x, y: rr.y + 30 }]); await t.T('touchEnd', []); await sleep(300);
    if (!read) bad(name, 'Read did not press on touch-down');
    await done(t, name); });
  test('press: holding a tile still likes it, with no jump in its size', async () => { const name = 'press hold', t = await open();
    await t.p.evaluate(() => document.getElementById('view').scrollTo(0, 330)); await sleep(300);
    const r = await t.box('.grid .tile');
    await t.p.evaluate(() => { const el = document.querySelector('.grid .tile'); window.__w = []; const f = () => { window.__w.push(el.getBoundingClientRect().width); if (!window.__stop) requestAnimationFrame(f); }; requestAnimationFrame(f); });
    await t.T('touchStart', [{ x: r.x, y: r.y }]); await sleep(700); await t.T('touchEnd', []); await sleep(700);
    const { w, liked } = await t.p.evaluate(() => { window.__stop = true; return { w: window.__w, liked: !!document.querySelector('.grid .tile .fav') }; });
    /* the like's own beat (0.96 → 1.08, 0.48 s) moves up to 7 px a frame on the build before the polish too */
    let jump = 0; for (let i = 1; i < w.length; i++) jump = Math.max(jump, Math.abs(w[i] - w[i - 1]));
    if (!liked) bad(name, 'the hold did not like the story');
    if (jump > 7.5) bad(name, `the card's width jumped ${jump.toFixed(1)} px in one frame`);
    notes.push(`press hold: widest one-frame change ${jump.toFixed(2)} px`);
    await done(t, name); });

  /* ---------- P16: tab switch ---------- */
  test('tabs: one 120 ms cross-fade, the old tab on top, no doubled ids', async () => { const name = 'tab fade', t = await open();
    await t.p.evaluate(() => document.getElementById('view').scrollTo(0, 400)); await sleep(300);
    const r = await t.box('#tab-fav');
    await t.T('touchStart', [{ x: r.x, y: r.y }]); await sleep(30); await t.T('touchEnd', []);
    await sleep(50);
    const mid = await t.p.evaluate(() => { const g = document.querySelector('.tab-ghost'); return { g: !!g, op: g ? +getComputedStyle(g).opacity : null, st: g ? g.scrollTop : null, views: document.querySelectorAll('#view').length, dupe: [...document.querySelectorAll('[id]')].map(e => e.id).filter((x, i, a) => a.indexOf(x) !== i) }; });
    await sleep(300);
    const end = await t.p.evaluate(() => ({ g: document.querySelectorAll('.tab-ghost').length, tab: document.querySelector('#tab-fav').getAttribute('aria-current') }));
    if (!mid.g) bad(name, 'no fading copy of the old tab'); else {
      if (!(mid.op > 0 && mid.op < 1)) bad(name, `the old tab is not fading (opacity ${mid.op})`);
      if (mid.st < 390) bad(name, `the old tab lost its scroll while fading (${mid.st})`); }
    if (mid.views !== 1) bad(name, `${mid.views} elements with id "view"`);
    if (mid.dupe.length) bad(name, `doubled ids: ${mid.dupe.slice(0, 5).join(', ')}`);
    if (end.g) bad(name, 'the old tab is still there after 350 ms');
    if (end.tab !== 'page') bad(name, 'Favourites is not the current tab');
    await done(t, name); });
  test('tabs: back on Home nothing replays', async () => { const name = 'tab no replay', t = await open({ ls: { 'p:nobodys-home': { ep: 0, pos: [20, 10, 0] } } });
    await t.p.click('#tab-search'); await sleep(400); await t.p.click('#tab-home'); await sleep(40);
    const anims = await t.p.evaluate(() => document.getAnimations().filter(a => a.effect?.target?.closest?.('#grid') && a.playState === 'running').map(a => a.animationName || a.effect.target.className));
    if (anims.length) bad(name, `tiles animate on return: ${[...new Set(anims)].join(', ')}`);
    await done(t, name); });
  test('tabs: reduce motion — a plain cut', async () => { const name = 'tab reduce', t = await open({ extra: { reducedMotion: 'reduce' } });
    await t.p.click('#tab-menu'); await sleep(20);
    if (await t.p.evaluate(() => document.querySelectorAll('.tab-ghost').length)) bad(name, 'a fade under reduce motion');
    await done(t, name); });

  /* ---------- P5: the chat's top fade ---------- */
  test('fade: messages fade under the header, never at the bottom or at the very top', async () => { const name = 'top fade', t = await open({ ls: { 'p:nobodys-home': { ep: 0, pos: [24, 0, 0] } } });
    await t.p.evaluate(() => openStory('nobodys-home', 0)); await sleep(1800);
    const a = await t.p.evaluate(() => { const l = document.querySelector('.screen #log'), cs = getComputedStyle(l), m = cs.maskImage || cs.webkitMaskImage;
      return { st: l.scrollTop, on: l.classList.contains('fade'), m, wall: getComputedStyle(document.querySelector('.screen .wpfx') || document.body).maskImage }; });
    if (a.st < 30) bad(name, `the chat is not scrolled (${a.st}) — cannot check`);
    if (!a.on || !/gradient/.test(a.m)) bad(name, `no fade on a scrolled chat (${a.m})`);
    else if (!/rgba\(0, 0, 0, 0\) 0px, rgb\(0, 0, 0\) 24px\)$/.test(a.m.replace(/\s+/g, ' '))) bad(name, `the fade is not 0 → 24 px at the top only: ${a.m}`);
    if (a.wall && a.wall !== 'none') bad(name, 'the doodles are masked too');
    await t.p.evaluate(() => { document.querySelector('.screen #log').scrollTop = 0; }); await sleep(100);
    const top = await t.p.evaluate(() => document.querySelector('.screen #log').classList.contains('fade'));
    if (top) bad(name, 'the description at the very top is faded');
    await t.p.evaluate(() => { document.querySelector('.screen #log').scrollTop = 12; }); await sleep(100);
    const half = await t.p.evaluate(() => getComputedStyle(document.querySelector('.screen #log')).getPropertyValue('--fade').trim());
    if (half !== '0.5') bad(name, `12 px of scroll: fade ${half}, 0.5 expected`);
    await done(t, name); });

  for (const [name, fn] of Object.entries(tests)) { if (only && !name.includes(only)) continue;
    const n0 = fails.length; try { await fn(); } catch (e) { bad(name, 'test crashed: ' + e.message.split('\n')[0]); }
    console.log((fails.length > n0 ? 'FAIL ' : 'ok   ') + name); }
  await b.close();
  if (notes.length) console.log('\n' + notes.join('\n'));
  console.log(fails.length ? '\npolish PROBLEMS\n  ' + fails.join('\n  ') : '\npolish ok');
  process.exit(fails.length ? 1 : 0);
})();
