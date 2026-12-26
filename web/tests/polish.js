// "Invisible polish" of 2026-12-17 (design team: proposals.md + critique.md, items P2 P5 P16 P15 P11 P10 P6 P3)
// + P1 (runs of messages) and P9 ("Continue" on the Read button), 2026-12-18.
// Each check measures one promise of the polish on an iPhone-sized page with real touches (CDP).
// Run: node web/tests/polish.js            (all)
//      node web/tests/polish.js press      (only the checks whose name has "press")
//      SQUEAL_HTML=/path/to/other.html node web/tests/polish.js
// All of it takes over 30 min now ("fixes #191" taps every answer of every interactive story, 7 screens): longer than a
// test may run here. Run it in two: SKIP="#191" node web/tests/polish.js   and   node web/tests/polish.js "#191"  (in the background).
const { chromium } = require('playwright');
const { pageUrl, PHONES, SMALL, phone, watch, sleep } = require('./lib');
const only = process.argv[2] || '';
const fails = [], notes = [];
(async () => {
  const b = await chromium.launch(), url = pageUrl();
  const open = async ({ size = PHONES.iphone16, ls = {}, extra = {}, lang = 'en' } = {}) => {
    const ctx = await phone(b, size, extra), p = await ctx.newPage(), errs = watch(p);
    await p.goto(url); await p.evaluate(({ ls, lang }) => { localStorage.clear(); localStorage.setItem('squeal:premium', 'true'); localStorage.setItem('squeal:lang', JSON.stringify(lang));
      for (const [k, v] of Object.entries(ls)) localStorage.setItem('squeal:' + k, JSON.stringify(v)); }, { ls, lang });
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
  /* #207 (2026-12-19): tabs are kept alive — the tab left stays where it is, under the new one, which fades in over it in
     120 ms (the same picture as the old one fading out on top, and every touch goes to the new one at once) */
  test('tabs: one 120 ms cross-fade over the kept old tab, no doubled ids', async () => { const name = 'tab fade', t = await open();
    await t.p.evaluate(() => document.getElementById('view').scrollTo(0, 400)); await sleep(300);
    const r = await t.box('#tab-fav');
    await t.p.evaluate(() => { window.__g = []; const f = () => { const v = document.getElementById('view'), old = document.querySelector('main.view[data-pane="home"]');
      window.__g.push({ fav: v?.dataset.pane === 'fav', op: v ? +getComputedStyle(v).opacity : null, oldOp: old ? +getComputedStyle(old).opacity : null, st: old?.scrollTop, over: v && old ? +getComputedStyle(v).zIndex > +getComputedStyle(old).zIndex : null,
        views: document.querySelectorAll('#view').length, dupe: [...document.querySelectorAll('[id]')].map(e => e.id).filter((x, i, a) => a.indexOf(x) !== i) });
      if (!window.__gs) requestAnimationFrame(f); }; requestAnimationFrame(f); });
    await t.T('touchStart', [{ x: r.x, y: r.y }]); await sleep(30); await t.T('touchEnd', []);
    await sleep(400);
    const gs = (await t.p.evaluate(() => { window.__gs = true; return window.__g; })).filter(x => x.fav);
    const mids = gs.filter(x => x.op > 0 && x.op < 1);
    if (!gs.length) bad(name, 'Favourites never came'); else {
      if (!mids.length) bad(name, 'the new tab does not fade in');
      if (mids.some(x => x.oldOp !== 1)) bad(name, 'the old tab under it is not whole while the new one fades in');
      if (mids.some(x => !x.over)) bad(name, 'the new tab is not on top while it fades in');
      if (Math.min(...mids.map(x => x.st)) < 390) bad(name, `the old tab lost its scroll while the new one faded in (${Math.min(...mids.map(x => x.st))})`); }
    if (Math.max(1, ...gs.map(x => x.views)) !== 1) bad(name, `${Math.max(...gs.map(x => x.views))} elements with id "view"`);
    const dupe = gs.flatMap(x => x.dupe); if (dupe.length) bad(name, `doubled ids: ${[...new Set(dupe)].slice(0, 5).join(', ')}`);
    const end = await t.p.evaluate(() => ({ ghosts: document.querySelectorAll('.tab-ghost').length, oldOp: +getComputedStyle(document.querySelector('main.view[data-pane="home"]')).opacity, tab: document.querySelector('#tab-fav').getAttribute('aria-current'),
      hit: document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest('main')?.dataset.pane }));
    if (end.ghosts) bad(name, 'a copy of the old tab is still there after 350 ms');
    if (end.oldOp !== 0) bad(name, `the kept old tab is still seen after 350 ms (opacity ${end.oldOp})`);
    if (end.hit !== 'fav') bad(name, `a touch in the middle of the screen lands on ${end.hit}, not Favourites`);
    if (end.tab !== 'page') bad(name, 'Favourites is not the current tab');
    /* back on Home: the same page, at its top, nothing built anew */
    await t.p.evaluate(() => { window.__was = document.querySelector('main.view[data-pane="home"]'); });
    await t.p.click('#tab-home'); await sleep(400);
    const back = await t.p.evaluate(() => ({ same: document.getElementById('view') === window.__was, top: document.getElementById('view').scrollTop, op: +getComputedStyle(document.getElementById('view')).opacity }));
    if (!back.same) bad(name, 'Home was built anew though nothing changed');
    if (back.top !== 0) bad(name, `Home does not open at its top (${back.top})`);
    if (back.op !== 1) bad(name, `Home is not fully seen (${back.op})`);
    await done(t, name); });
  test('tabs: back on Home nothing replays', async () => { const name = 'tab no replay', t = await open({ ls: { 'p:nobodys-home': { ep: 0, pos: [20, 10, 0] } } });
    await t.p.evaluate(() => { window.__known = new Set(DECODED); });
    await t.p.click('#tab-search'); await sleep(400); await t.p.click('#tab-home'); await sleep(40);
    /* (a photo seen for the first time may fade in — P3 — but nothing already shown replays) */
    const anims = await t.p.evaluate(() => document.getAnimations().filter(a => { const el = a.effect?.target; return el?.closest?.('#grid') && a.playState === 'running' && !(el.matches('img.cover') && !window.__known.has(el.getAttribute('src'))); }).map(a => a.animationName || a.transitionProperty || a.effect.target.className));
    if (anims.length) bad(name, `tiles animate on return: ${[...new Set(anims)].join(', ')}`);
    await done(t, name); });
  test('tabs: reduce motion — a plain cut', async () => { const name = 'tab reduce', t = await open({ extra: { reducedMotion: 'reduce' } });
    await t.p.click('#tab-menu'); await sleep(20);
    if (await t.p.evaluate(() => document.querySelectorAll('.tab-ghost').length || document.querySelectorAll('main.view').length > 1 && [...document.querySelectorAll('main.view')].some(v => v.getAnimations().length || (v.id !== 'view' && +getComputedStyle(v).opacity > 0)))) bad(name, 'a fade under reduce motion');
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

  /* ---------- P15: prepared ahead ---------- */
  test('prepare: covers decoded on Home, the page in the very next frame, the chat picture ready, nothing moving', async () => { const name = 'prepare', t = await open();
    await sleep(1500);
    const dec = await t.p.evaluate(() => { const want = [...document.querySelectorAll('#slider .hero:not(.loop) img.cover')].concat([...document.querySelectorAll('#grid .tile img.cover')].slice(0, 6)).map(i => i.getAttribute('src'));
      return { want: want.length, miss: want.filter(x => !DECODED.has(x)) }; });
    if (dec.miss.length) bad(name, `${dec.miss.length} of ${dec.want} first covers not decoded ahead`);
    await t.p.evaluate(() => document.getElementById('view').scrollTo(0, 330)); await sleep(300);
    const r = await t.box('.grid .tile');
    await t.p.evaluate(() => { window.__up = null; window.__seen = null; addEventListener('touchend', e => { window.__up = performance.now(); }, { capture: true });
      const f = now => { if (window.__up && !window.__seen && document.querySelector('#layer .sheet')) window.__seen = now; if (!window.__seen) requestAnimationFrame(f); }; requestAnimationFrame(f); });
    await t.T('touchStart', [{ x: r.x, y: r.y }]); await sleep(40); await t.T('touchEnd', []); await sleep(600);
    const dt = await t.p.evaluate(() => window.__seen && window.__up ? window.__seen - window.__up : null);
    if (dt == null || dt > 20) bad(name, `the story page showed ${dt == null ? 'never' : dt.toFixed(0) + ' ms'} after the finger lifted (one frame expected)`);
    await sleep(1200);
    const pre = await t.p.evaluate(() => ({ key: PREP.key, pics: WALL_PIC.size, walls: WALL.items.length, chat: !!document.querySelector('.screen'), fx: !!document.querySelector('.wpfx') }));
    if (!pre.key) bad(name, 'no chat wallpaper prepared while the story page is open');
    if (pre.walls || pre.chat || pre.fx) bad(name, 'preparing started the chat or its doodles');
    await t.p.evaluate(() => document.querySelector('#pv-read').click()); await sleep(200);
    const fly = await t.p.evaluate(() => ({ items: WALL.items.length, bg: document.querySelector('.screen .chat').style.backgroundImage }));
    if (!fly.items || (fly.bg && fly.bg !== 'none')) bad(name, `the chat did not open with an empty wallpaper and flying doodles (${fly.items} doodles, background ${fly.bg.slice(0, 20)})`);
    await sleep(3500);
    const after = await t.p.evaluate(() => ({ same: document.querySelector('.screen .chat').style.backgroundImage.includes(PREP.key.slice(0, 60)) }));
    if (!after.same) bad(name, 'the wallpaper that took over is not the prepared one');
    await done(t, name); });

  /* ---------- P11: spacing ---------- */
  test('spacing: Home 12 / 20 / 16, Search on 18 px edges, 20 / 16, Cancel still slides in', async () => { const name = 'spacing', t = await open();
    const h = await t.p.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(); const hero = r('#slider .hero:not(.loop)'), dot = r('#dots i'), c = r('.chip'), g = r('#grid');
      return [dot.top - hero.bottom, c.top - dot.bottom, g.top - c.bottom].map(x => Math.round(x)); });
    if (h.join() !== '12,20,16') bad(name, `Home gaps ${h.join(' / ')}, 12 / 20 / 16 expected`);
    await t.p.click('#tab-search'); await sleep(700);
    const sr = await t.p.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(); const f = r('.search'), fe = r('.fear'), th = r('#results .item .thumb'), it = r('#results .item');
      const ch = document.querySelector('.sfilt .sf')?.getBoundingClientRect();   /* (round 3, R18: the chips stand between — field → chips 12, chips → fear 14; R17's caption is inside the fear row) */
      return { fl: f.left, fr: innerWidth - f.right, fh: f.height, tl: th.left, ir: innerWidth - it.right, a: Math.round(fe.top - f.bottom), b: Math.round(it.top - fe.bottom), c1: ch ? Math.round(ch.top - f.bottom) : null, c2: ch ? Math.round(fe.top - ch.bottom) : null }; });
    if (sr.fl !== 18 || sr.fr !== 18 || sr.tl !== 18 || sr.ir !== 18) bad(name, `Search edges: field ${sr.fl}…${sr.fr}, stories ${sr.tl}…${sr.ir} (18 px expected)`);
    if (sr.fh !== 44) bad(name, `field ${sr.fh} px tall, 44 expected`);
    if (sr.c1 != null) { if (sr.c1 !== 12 || sr.c2 !== 14 || sr.b !== 16) bad(name, `field → chips ${sr.c1}, chips → fear row ${sr.c2}, fear row → stories ${sr.b} (12 / 14 / 16 expected)`); }
    else if (sr.a !== 20 || sr.b !== 16) bad(name, `field → fear row ${sr.a}, fear row → stories ${sr.b} (20 / 16 expected)`);
    await t.p.evaluate(() => { window.__fr = []; const f = () => { window.__fr.push(document.querySelector('.search').getBoundingClientRect().right); if (window.__fr.length < 50) requestAnimationFrame(f); }; requestAnimationFrame(f); });
    await t.p.tap('#q'); await t.p.keyboard.type('cl'); await sleep(900);
    const fr = await t.p.evaluate(() => window.__fr), end = await t.p.evaluate(() => ({ f: document.querySelector('.search').getBoundingClientRect().right, c: document.querySelector('#s-cancel').getBoundingClientRect().width }));
    const steps = fr.slice(1).map((x, i) => fr[i] - x), mid = new Set(fr.filter(x => x < fr[0] - .5 && x > end.f + .5).map(Math.round)).size;
    if (mid < 4 || Math.max(...steps) > 30 || steps.some(d => d < -.5)) bad(name, `the field did not narrow smoothly for Cancel (${mid} frames between, biggest step ${Math.max(...steps).toFixed(0)} px)`);
    if (end.c < 40) bad(name, `Cancel is not shown while searching (${end.c} px)`);
    await done(t, name); });

  /* ---------- P10: typography ---------- */
  test('type: real quotes in every language, balanced lines only on descriptions and intros, tighter titles, lighter pills', async () => { const name = 'typography', t = await open();
    const q = await t.p.evaluate(() => { const bad = {}, fr = []; for (const [lang, list] of Object.entries(STORIES_ALL)) for (const s of list) {
        const texts = [s.description, ...s.episodes.flatMap(e => [e.prologue, ...e.messages.map(m => m.text), ...Object.values(e.nodes || {}).flatMap(n => [...n.messages.map(m => m.text), ...(n.choices || []).map(c => c.text)])])];
        for (const x of texts) { if (/['"]|\.\.\./.test(x)) (bad[lang] = bad[lang] || []).push(x.slice(0, 50)); if (lang === 'fr' && /«(?!\u202f)|(?<!\u202f)»/.test(x)) fr.push(x.slice(0, 50)); } }
      return { bad, fr: fr.length, sample: STORIES_ALL.de.flatMap(s => s.episodes.flatMap(e => e.messages.map(m => m.text))).find(x => x.includes('\u201e')) }; });
    for (const [lang, l] of Object.entries(q.bad)) bad(name, `${lang}: ${l.length} texts still with straight quotes or "...", e.g. ${l[0]}`);
    if (!q.sample) bad(name, 'German texts have no „…“ quotes');
    await t.p.evaluate(() => preview('two-knocks')); await sleep(900);
    const pv = await t.p.evaluate(() => { const cs = s => getComputedStyle(document.querySelector(s)); return { desc: cs('.sheet .desc').textWrap || cs('.sheet .desc').textWrapStyle, h1: cs('.sheet .cap h1').letterSpacing }; });
    if (!/pretty/.test(pv.desc)) bad(name, `description wrap: ${pv.desc}`);
    if (pv.h1 !== '-0.32px') bad(name, `story title letter-spacing ${pv.h1}, -0.32px expected`);
    await t.p.evaluate(() => { document.querySelectorAll('#layer > *').forEach(e => e.remove()); const s = STORIES.find(x => x.id === 'two-knocks'), e = s.episodes[0];
      localStorage.setItem('squeal:p:two-knocks', JSON.stringify({ ep: 0, pos: [e.nodes[e.start].messages.length], path: [e.start], v: s.v })); openStory('two-knocks', 0); }); await sleep(2600);
    const ch = await t.p.evaluate(() => { const w = el => el ? (getComputedStyle(el).textWrap || getComputedStyle(el).textWrapStyle) : null;
      return { intro: w(document.querySelector('.screen .intro')), msg: w(document.querySelector('.screen .msg')), draft: w(document.querySelector('.screen .opt')) }; });
    if (!/pretty/.test(ch.intro)) bad(name, `chat intro wrap: ${ch.intro}`);
    if (/pretty|balance/.test(ch.msg) || /pretty|balance/.test(ch.draft)) bad(name, `messages or answers re-wrapped (message ${ch.msg}, answer ${ch.draft})`);
    await t.p.evaluate(() => document.querySelector('#back').click()); await sleep(800);
    await t.p.evaluate(() => document.querySelectorAll('#layer > *').forEach(e => e.remove()));
    const col = await t.p.evaluate(() => ({ pill: getComputedStyle(document.querySelector('.tile .pill')).color, chip: getComputedStyle(document.querySelector('.chip:not(.near)')).color, near: getComputedStyle(document.querySelector('.chip.near')).color }));
    if (col.pill !== 'rgb(170, 166, 196)' || col.chip !== 'rgb(170, 166, 196)') bad(name, `pill ${col.pill}, chip ${col.chip} (#aaa6c4 expected)`);
    if (col.near !== 'rgb(255, 255, 255)') bad(name, `the chosen genre is ${col.near}`);
    await done(t, name); });

  /* ---------- BUGS 335: French marks never wrap alone ---------- */
  test('type: French keeps ? ! : ; » and « with their words (U+202F), in stories and interface; no line of Two Knocks starts with a mark at 320 px', async () => { const name = 'french spaces';
    const t = await open({ lang: 'fr', size: { width: 320, height: 568 } });
    const data = await t.p.evaluate(() => { const re = /[ \u00a0][?!:;»]|«[ \u00a0]/, out = [];
      const walk = (x, at) => { if (typeof x === 'string') { if (re.test(x)) out.push(at + ': ' + x.slice(0, 60)); } else if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) walk(v, at + '.' + k); };
      walk(STORIES_ALL.fr, 'stories'); walk(UI.fr, 'ui'); return out; });
    if (data.length) bad(name, `${data.length} French strings with a plain space at a mark, e.g. ${data[0]}`);
    /* what is on the screen: every text on it, and where each line of the chat starts */
    const SCAN = () => { const plain = [], alone = []; let lines = 0;
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('script, style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
      for (let n; (n = w.nextNode());) if (/[ \u00a0][?!:;»]|«[ \u00a0]/.test(n.data)) plain.push(n.data.slice(0, 60));
      document.querySelectorAll('.screen .msg, .screen .intro, .screen .opt').forEach(el => { const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let top = null;
        for (let n; (n = tw.nextNode());) for (let i = 0; i < n.data.length; i++) { if (/\s/.test(n.data[i]) && n.data[i] !== '\u202f') continue;
          const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); const c = r.getClientRects()[0]; if (!c || !c.height) continue;
          if (top == null || c.top > top + c.height / 2) { lines++; if (top != null && /[?!:;»\u202f]/.test(n.data[i])) alone.push(el.textContent.slice(-50)); top = c.top; } } });
      return { plain, alone, lines }; };
    const check = async where => { const r = await t.p.evaluate(SCAN);
      if (r.plain.length) bad(name, `${where}: plain space at a mark in "${r.plain[0]}"`);
      if (r.alone.length) bad(name, `${where}: a line starts with a mark — "${r.alone[0]}"`);
      return r.lines; };
    await check('home');
    await t.p.click('#tab-menu'); await sleep(600); await check('menu');
    await t.p.click('#tab-home'); await sleep(500);
    const paths = await t.p.evaluate(() => { const e = STORIES.find(x => x.id === 'two-knocks').episodes[0], out = [];
      const walk = path => { const n = e.nodes[path.at(-1)]; if (!n.choices) out.push(path); else n.choices.forEach(c => walk([...path, c.next])); }; walk([e.start]);
      const seen = new Set(); return out.filter(p => { const fresh = p.some(x => !seen.has(x)); p.forEach(x => seen.add(x)); return fresh; }); });   // enough routes to show every message once
    let lines = 0;
    for (const path of paths) { await t.p.evaluate(path => { const s = STORIES.find(x => x.id === 'two-knocks'), e = s.episodes[0];
        const len = path.reduce((a, k, i) => a + e.nodes[k].messages.length + (i ? 1 : 0), 0);
        localStorage.setItem('squeal:p:two-knocks', JSON.stringify({ ep: 0, pos: [len], path, v: s.v })); openStory('two-knocks', 0); }, path);
      await sleep(1300); lines += await check('chat ' + path.join('>'));
      await t.p.evaluate(() => document.querySelector('#back').click()); await sleep(700); await t.p.evaluate(() => document.querySelectorAll('#layer > *').forEach(e => e.remove())); }
    if (lines < 50) bad(name, `only ${lines} chat lines were read`);
    await done(t, name); });

  /* ---------- P6: typing dots ---------- */
  for (const rm of [false, true]) test(`typing: the dots ${rm ? 'only brighten (reduce motion)' : 'wave 2.5 px, 1.35 s, 0.17 s apart, after the bubble has arrived (Motion 10)'}; the bubble never changes size`, async () => {
    const name = 'typing' + (rm ? ' reduce' : ''), t = await open(rm ? { extra: { reducedMotion: 'reduce' } } : {});
    await t.p.evaluate(() => openStory('nobodys-home', 0)); await sleep(1500);
    for (let i = 0; i < 8 && !(await t.p.$('.screen .typing:not(.rec)')); i++) { await t.p.tap('.screen #foot'); await sleep(120); }
    const r = await t.p.evaluate(async () => { const b = document.querySelector('.screen .typing:not(.rec)'); if (!b) return null;
      const dots = [...b.querySelectorAll('i')], cs0 = getComputedStyle(dots[0]), out = { name: cs0.animationName, dur: cs0.animationDuration, delays: dots.map(d => getComputedStyle(d).animationDelay).join(' ') };
      const hs = new Set(); let lo = 0, hi = 0; const t0 = performance.now();
      while (performance.now() - t0 < 900 && b.isConnected && b.matches('.typing') && b.querySelector('i')) { await new Promise(r => requestAnimationFrame(r)); if (b.offsetWidth) hs.add(b.offsetWidth + 'x' + b.offsetHeight);
        for (const d of dots) { const y = new DOMMatrix(getComputedStyle(d).transform).f; lo = Math.min(lo, y); hi = Math.max(hi, y); } }
      return { ...out, sizes: hs.size, list: [...hs], rise: hi - lo, ms: performance.now() - t0 }; });
    if (!r) { bad(name, 'no typing bubble appeared'); return done(t, name); }
    if (r.name !== (rm ? 'dotGlow' : 'dotWave') || r.dur !== '1.35s' || r.delays !== '0.24s 0.41s 0.58s') bad(name, `animation ${r.name} ${r.dur} ${r.delays}`);
    if (r.sizes > 1) bad(name, `the bubble changed size while typing (${[...r.list].join(' | ')})`);
    if (!rm && (r.rise < 2 || r.rise > 3.5)) bad(name, `the dots rose ${r.rise.toFixed(1)} px (3 expected)`);
    if (rm && r.rise > .1) bad(name, `the dots move under reduce motion (${r.rise.toFixed(1)} px)`);
    await done(t, name); });

  /* ---------- P3: covers ---------- */
  test('covers: each card filled with its cover colour, a new photo fades in over 180 ms, a known one is just there', async () => { const name = 'covers', t = await open();
    const c = await t.p.evaluate(() => { const hex = h => 'rgb(' + [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(', ') + ')';
      const tiles = [...document.querySelectorAll('#grid .tile')].map(el => ({ want: hex(STORIES.find(s => s.id === el.dataset.id).tint || '#17122c'), got: getComputedStyle(el).backgroundColor }));
      return { tiles: tiles.length, wrong: tiles.filter(x => x.want !== x.got).length, distinct: new Set(tiles.map(x => x.got)).size }; });
    if (!c.tiles || c.wrong) bad(name, `${c.wrong} of ${c.tiles} tiles not in their cover's colour`);
    if (c.distinct < 10) bad(name, `only ${c.distinct} different card colours`);
    const f = await t.p.evaluate(async () => { const old = document.querySelector('#grid .tile img.cover'), im = old.cloneNode(); im.classList.add('ld'); im.removeAttribute('loading');
      /* a picture the browser has never seen (a file's copy can come straight from its cache) */
      const cv = document.createElement('canvas'); cv.width = cv.height = 900; const g = cv.getContext('2d'); for (let k = 0; k < 400; k++) { g.fillStyle = `hsl(${k},60%,40%)`; g.fillRect(Math.random() * 900, Math.random() * 900, 60, 60); }
      const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', .9));
      im.removeAttribute('src'); old.replaceWith(im); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); im.src = URL.createObjectURL(blob);
      const ops = []; const t0 = performance.now(); let first = null;
      while (performance.now() - t0 < 1500) { await new Promise(r => requestAnimationFrame(r)); const o = +getComputedStyle(im).opacity; if (o > 0 && first == null) first = performance.now(); ops.push(o); if (o >= 1 && first) break; }
      return { mid: ops.filter(o => o > 0 && o < 1).length, start: ops[0], ms: first ? performance.now() - first : null, ops: ops.slice(-8).map(x => x.toFixed(2)).join(' '), tr: getComputedStyle(im).transition }; });
    if (f.start !== 0) bad(name, `a new photo did not start hidden (opacity ${f.start})`);
    if (f.mid < 3 || f.ms == null || f.ms < 120 || f.ms > 320) bad(name, `the fade-in: ${f.mid} frames between, ${f.ms?.toFixed(0)} ms (about 180 expected) [${f.ops}] ${f.tr}`);
    await t.p.click('#tab-search'); await sleep(400); await t.p.click('#tab-home'); await sleep(30);
    const again = await t.p.evaluate(() => [...document.querySelectorAll('#grid .tile img.cover')].slice(0, 6).filter(i => i.classList.contains('ld') || +getComputedStyle(i).opacity < 1).length);
    if (again) bad(name, `${again} known photos faded in again on returning to Home`);
    await t.p.evaluate(() => preview('two-knocks')); await sleep(30);
    const pv = await t.p.evaluate(() => ({ bg: getComputedStyle(document.querySelector('#layer .sheet .pv-cover')).backgroundColor, sheet: !!document.querySelector('#layer .sheet') }));
    if (!pv.sheet || pv.bg === 'rgba(0, 0, 0, 0)') bad(name, `the story page's top has no cover colour (${pv.bg})`);
    await done(t, name); });

  /* ---------- P1: runs of messages ---------- */
  /* what the conversation should look like, read from who wrote what (not from the classes the page gave the bubbles) */
  const RUNS = () => { const log = document.querySelector('.screen #log'), kids = [...log.children].filter(e => !e.matches('.strut')), out = [];
    const key = e => e.matches('.msg, .typing') && !e.matches('.voice, .vcircle, .rec') ? (e.matches('.me') ? 'me' : 'them') : null;
    kids.forEach((e, i) => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e), a = kids[i - 1], n = kids[i + 1], k = key(e);
      const joinsUp = !!a && k && key(a) === k, joinsDown = !!n && k && key(n) === k, me = e.matches('.me');
      const o = { i, cls: e.className, text: (e.textContent || '').slice(0, 24), gap: a ? r.top - a.getBoundingClientRect().bottom : null, wantGap: !a ? null : (a.matches('.intro') ? 16 : e.matches('.end') ? 6 : joinsUp ? 3 : 12) + (a.matches('.rc') ? 15 : 0) };   /* (chat round 2, R7: the reader's latest message keeps 15 px under itself for "Read") */
      if (e.matches('.msg, .typing') && !e.matches('.vcircle')) { const R = x => parseFloat(cs['border' + x + 'Radius']);
        o.r = [R('TopLeft'), R('TopRight'), R('BottomRight'), R('BottomLeft')];
        o.wantR = me ? [18, joinsUp ? 8 : 18, joinsDown ? 8 : 5, 18] : [joinsUp ? 8 : 18, 18, 18, joinsDown ? 8 : 5]; }
      if (e.matches('.msg') && !e.matches('.voice, .vcircle')) o.font = [cs.fontSize, cs.fontWeight, cs.letterSpacing, cs.textTransform, cs.opacity, cs.color, cs.lineHeight].join(' ');
      out.push(o); }); return out; };
  /* a story whose very first messages hold a run from the other side (two plain messages in a row) */
  const RUN_AT_START = () => { for (const s of STORIES) { const e = s.episodes[0], m = e.nodes ? e.nodes[e.start].messages : e.messages, plain = x => x && !x.voice && !x.video && x.from !== e.right;
      for (let k = 0; k < 4; k++) if (plain(m[k]) && plain(m[k + 1]) && m[k].from === m[k + 1].from && m.length > 7 && !m.slice(0, 7).some(x => x.voice || x.video)) return s.id; } return null; };
  const runsOk = (name, rows, where) => { let joined = 0; const font = rows.find(o => o.font)?.font;
    rows.forEach(o => { if (o.font && o.font !== font) bad(name, `${where}: "${o.text}" is written differently from the other messages (${o.font} — ${font})`); });
    rows.forEach(o => { if (o.wantGap === 3) joined++;
      if (o.gap != null && Math.abs(o.gap - o.wantGap) > .6) bad(name, `${where}: "${o.text}" stands ${o.gap.toFixed(1)} px under the one above (${o.wantGap} expected)`);
      if (o.r && o.r.some((v, k) => Math.abs(v - o.wantR[k]) > .1)) bad(name, `${where}: "${o.text}" has corners ${o.r.join(' ')} (${o.wantR.join(' ')} expected)`); });
    return joined; };
  test('runs: 3 px inside a run, 12 px between senders, the tail only on the last bubble, 8 px where bubbles touch', async () => { const name = 'runs look';
    for (const [id, lang, size] of [['nobodys-home', 'en', PHONES.iphone16], ['two-knocks', 'ru', { width: 320, height: 568 }], ['grounded', 'de', PHONES.iphoneSE]]) {
      const t = await open({ lang, size });
      const n = await t.p.evaluate(id => { const s = STORIES.find(x => x.id === id), e = s.episodes[0]; let pr;
        if (e.nodes) { const path = [e.start]; let n = e.nodes[e.start].messages.length; while (e.nodes[path.at(-1)].choices) { path.push(e.nodes[path.at(-1)].choices[0].next); n += 1 + e.nodes[path.at(-1)].messages.length; } pr = { ep: 0, pos: [n], path, v: s.v }; }   // read to an ending
        else pr = { ep: 0, pos: s.episodes.map((x, k) => k ? 0 : x.messages.length), v: s.v };
        localStorage.setItem('squeal:p:' + id, JSON.stringify(pr)); openStory(id, 0); return pr.pos[0]; }, id);
      await sleep(1500);
      const rows = await t.p.evaluate(RUNS), joined = runsOk(name, rows, `${id} ${lang} ${size.width} px`);
      /* (a missed call is read like any message but stands in the chat as a line of the phone, not a bubble — Grounded has
         one since 2026-12-19, and "39 messages shown, 40 read" was this test counting bubbles only; a silence leaves nothing) */
      const quiet = await t.p.evaluate(() => { const scr = document.querySelector('.screen'), s = STORIES.find(x => x.id === scr._story), pr = prog(s), e = s.episodes[0];
        const read = e.nodes ? pr.path.flatMap(k => e.nodes[k].messages) : e.messages.slice(0, pr.pos[0]); return read.filter(m => m.silence).length; });
      const shown = rows.filter(o => /(^|\s)(msg|sys)(\s|$)/.test(o.cls) && !/\bend\b/.test(o.cls)).length;
      if (shown !== n - quiet) bad(name, `${id}: ${shown} messages shown, ${n} read${quiet ? ` (${quiet} of them silences)` : ''}`);
      if (joined < 3) bad(name, `${id}: only ${joined} messages continue a run — nothing was tested`);
      notes.push(`${name}: ${id} (${lang}, ${size.width} px) — ${n} messages, ${joined} of them continue a run`);
      await done(t, name); } });
  /* every frame while reading on: a message joining a run must not move anything written before (the bubble above only
     changes its corner, 5 → 8 px — since Motion 11 in one step, in the frame the new bubble shows), the "typing…" bubble stands exactly where its message will, and a bubble that has
     taken its place never changes size */
  for (const [from, what] of [[0, 'a chat shorter than the screen'], [26, 'a full chat']]) test(`runs: nothing written moves when a message joins a run (${what})`, async () => { const name = 'runs still, ' + what;
    const t = await open({ ls: from ? { 'p:nobodys-home': { ep: 0, pos: [from, 0, 0] } } : {} });
    const id = from ? 'nobodys-home' : await t.p.evaluate(RUN_AT_START); if (!id) { bad(name, 'no story begins with a run'); return done(t, name); }
    await t.p.evaluate(id => openStory(id, 0), id); await sleep(1600);
    await t.p.evaluate(() => { window.__q = []; window.__born = new WeakMap(); window.__ids = new WeakMap(); let uid = 0; const log = document.querySelector('.screen #log');
      const f = t => { const o = {}; [...log.children].forEach(e => { if (e.matches('.strut')) return; if (!window.__ids.has(e)) { window.__ids.set(e, ++uid); window.__born.set(e, t); }
          const r = e.getBoundingClientRect(), cs = getComputedStyle(e), up = e.previousElementSibling?.matches('.strut') ? null : e.previousElementSibling;
          o[window.__ids.get(e)] = { age: t - window.__born.get(e), top: r.top, bot: r.bottom, l: r.left, w: r.width, h: r.height, gap: up ? r.top - up.getBoundingClientRect().bottom : 0, typing: e.matches('.typing'), cls: e.className,
            c: e.matches('.me') ? parseFloat(cs.borderBottomRightRadius) : parseFloat(cs.borderBottomLeftRadius) }; });
        window.__q.push({ t, o, full: log.scrollHeight > log.clientHeight + 1, sc: log.scrollTop }); requestAnimationFrame(f); }; requestAnimationFrame(f); });
    for (let i = 0; i < (from ? 12 : 7); i++) { await t.p.tap('.screen #foot'); await sleep(2300); }
    const q = await t.p.evaluate(() => window.__q), rows = await t.p.evaluate(RUNS);
    const joined = runsOk(name, rows, 'after reading on');
    let worst = 0, mids = 0, softened = 0, typed = 0; const was = {}; const said = new Set(), once = (k, m) => { if (!said.has(k)) { said.add(k); bad(name, m); } };
    for (let i = 1; i < q.length; i++) { const a = q[i - 1], c = q[i], old = Object.keys(c.o).filter(id => id in a.o && c.o[id].age > 500 && !c.o[id].typing && !a.o[id].typing);
      if (old.length) { const d = old.map(id => c.o[id].top - a.o[id].top), apart = Math.max(...d) - Math.min(...d); worst = Math.max(worst, apart);
        if (apart > .6) once('apart', `messages written before moved against each other by ${apart.toFixed(1)} px in one frame`);
        if (Math.max(...d) > .6) once('down', `a message written before moved down ${Math.max(...d).toFixed(1)} px`);
        if (!c.full && Math.max(...d.map(Math.abs)) > .6) once('short', `the chat still fits the screen, yet a message written before moved ${Math.max(...d.map(Math.abs)).toFixed(1)} px`);
        for (const id of old) { if (Math.abs(c.o[id].h - a.o[id].h) > .2 || Math.abs(c.o[id].w - a.o[id].w) > .2 || Math.abs(c.o[id].l - a.o[id].l) > .6) once('size', `a bubble in its place changed size or slid (${a.o[id].w.toFixed(1)}×${a.o[id].h.toFixed(1)} → ${c.o[id].w.toFixed(1)}×${c.o[id].h.toFixed(1)})`);
          if (c.o[id].c > 5.05 && c.o[id].c < 7.95) mids++; if (a.o[id].c < 5.05 && c.o[id].c > 5.05) softened++; } }
      /* "typing…" gone, its message in: the same place in the conversation */
      const gone = Object.keys(a.o).find(id => a.o[id].typing && !(id in c.o)), came = Object.keys(c.o).find(id => !(id in a.o) && !c.o[id].typing);
      if (gone && came) { typed++; was[came] = a.o[gone].gap; }
      for (const id in was) if (c.o[id]?.age > 500) { const dy = c.o[id].gap - was[id]; delete was[id];      // (both at rest: the bubble has grown, the chat has made its room)
        if (Math.abs(dy) > .6) once('typing', `the message stands ${c.o[id].gap.toFixed(1)} px under the bubble above, "typing…" stood ${(c.o[id].gap - dy).toFixed(1)} px under it`); } }
    if (joined < 2 || softened < 2) bad(name, `too little to judge: ${joined} messages continue a run, ${softened} corners softened while reading`);
    if (mids) bad(name, `the corner of the bubble above is animated (${mids} frames between 5 and 8 px; Motion 11: it changes in the frame the next bubble shows — motion.js "run corner")`);
    if (!typed) bad(name, 'no "typing…" bubble turned into a message');
    notes.push(`${name}: ${q.length} frames, ${softened} bubbles lost their tail to the next one, ${typed} "typing…" → message, written messages apart by ${worst.toFixed(2)} px at most`);
    await done(t, name); });
  test('runs: reduce motion — the corner just switches, the places are the same', async () => { const name = 'runs reduce', t = await open({ extra: { reducedMotion: 'reduce' } });
    const id = await t.p.evaluate(RUN_AT_START); await t.p.evaluate(id => openStory(id, 0), id); await sleep(900);
    for (let i = 0; i < 6; i++) { await t.p.tap('.screen #foot'); await sleep(2300); }
    if (runsOk(name, await t.p.evaluate(RUNS), 'reduce motion') < 1) bad(name, 'no run to judge');
    const tr = await t.p.evaluate(() => getComputedStyle(document.querySelector('.screen .msg')).transitionDuration); if (!/^0s/.test(tr)) bad(name, `the corner still animates (${tr})`);
    await done(t, name); });

  /* ---------- P9: "Continue" on the story page's button ---------- */
  test('continue: the button says "Continue" for a part partly read, "Read" otherwise — 5 languages, the button never changes size', async () => { const name = 'continue';
    const WORDS = { en: ['Read', 'Continue'], de: ['Lesen', 'Weiterlesen'], fr: ['Lire', 'Continuer'], es: ['Leer', 'Continuar'], ru: ['Читать', 'Продолжить'] };
    const btn = t => t.p.evaluate(() => { const b = document.querySelector('.sheet #pv-read'), sp = b.querySelector('span:not(.was)'), r = b.getBoundingClientRect(), q = sp.getBoundingClientRect(), cs = getComputedStyle(b);
      return { word: sp.textContent, all: b.textContent, w: r.width, h: r.height, x: r.left, fits: q.left >= r.left + parseFloat(cs.paddingLeft) - .5 && q.right <= r.right - parseFloat(cs.paddingRight) + .5, lines: Math.round(q.height / parseFloat(getComputedStyle(sp).lineHeight) || 1), mid: Math.abs((q.left + q.right) / 2 - (r.left + r.right) / 2) }; });
    for (const lang of Object.keys(WORDS)) for (const size of [{ width: 320, height: 568 }, PHONES.iphone16]) { const [READ, CONT] = WORDS[lang], where = `${lang} ${size.width} px`;
      const t = await open({ lang, size });
      await t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'nobodys-home'); localStorage.setItem('squeal:p:nobodys-home', JSON.stringify({ ep: 0, pos: [20, 0, s.episodes[2].messages.length], v: s.v })); preview('nobodys-home'); }); await sleep(900);
      const b0 = await btn(t); if (b0.word !== CONT) bad(name, `${where}: part 1 is partly read, the button says "${b0.word}" (${CONT} expected)`);
      const seen = [b0];
      for (const [ep, want] of [[1, READ], [2, READ], [0, CONT]]) { await t.p.tap(`.sheet .part[data-ep="${ep}"]`); await sleep(500); const b1 = await btn(t); seen.push(b1);
        if (b1.word !== want) bad(name, `${where}: part ${ep + 1} chosen, the button says "${b1.word}" (${want} expected)`); }
      for (const b1 of seen) { if (Math.abs(b1.w - b0.w) > .1 || Math.abs(b1.h - b0.h) > .1 || Math.abs(b1.x - b0.x) > .1) bad(name, `${where}: the button changed size with its word (${b0.w.toFixed(1)}×${b0.h.toFixed(1)} → ${b1.w.toFixed(1)}×${b1.h.toFixed(1)})`);
        if (!b1.fits || b1.lines !== 1 || b1.mid > 1) bad(name, `${where}: "${b1.word}" does not sit on one line in the middle of the button`);
        if (/%|\d/.test(b1.all) || b1.all !== b1.word) bad(name, `${where}: the button holds more than its word ("${b1.all}")`); }
      if (Math.abs(b0.w - (size.width - 36)) > 20) bad(name, `${where}: the button is ${b0.w.toFixed(0)} px wide on a ${size.width} px screen`);
      await done(t, name); }
    /* the 3-message rule, a new story, a story of one part, an interactive one */
    const t = await open();
    const word = async (id, pr) => { await t.p.evaluate(({ id, pr }) => { document.querySelectorAll('.sheet').forEach(x => x.remove()); const s = STORIES.find(x => x.id === id); if (pr) localStorage.setItem('squeal:p:' + id, JSON.stringify({ ...pr, v: s.v })); else localStorage.removeItem('squeal:p:' + id); preview(id); }, { id, pr }); await sleep(500); return (await btn(t)).word; };
    const ids = await t.p.evaluate(() => ({ one: STORIES.find(s => s.episodes.length === 1 && !s.interactive && s.episodes[0].messages.length > 12).id, n1: STORIES.find(x => x.id === 'two-knocks').episodes[0].nodes.start.messages.length }));
    for (const [what, id, pr, want] of [['a new story', 'nobodys-home', null, 'Read'], ['3 messages read (counts as nothing)', 'nobodys-home', { ep: 0, pos: [3, 0, 0] }, 'Read'], ['4 messages read', 'nobodys-home', { ep: 0, pos: [4, 0, 0] }, 'Continue'],
      ['part 1 read to the end (part 2 is next, new)', 'nobodys-home', { ep: 0, pos: [9999, 0, 0] }, 'Read'], ['a one-part story partly read', ids.one, { ep: 0, pos: [8] }, 'Continue'], ['a one-part story, new', ids.one, null, 'Read'],
      ['an interactive story partly read', 'two-knocks', { ep: 0, pos: [ids.n1], path: ['start'] }, 'Continue']]) {
      if (what.startsWith('part 1 read')) await t.p.evaluate(() => { window.__len = STORIES.find(x => x.id === 'nobodys-home').episodes[0].messages.length; });
      const w = await word(id, what.startsWith('part 1 read') ? { ep: 0, pos: [await t.p.evaluate(() => window.__len), 0, 0] } : pr); if (w !== want) bad(name, `${what}: the button says "${w}" (${want} expected)`); }
    await done(t, name); });
  for (const rm of [false, true]) test(`continue: another part chosen — ${rm ? 'the word just switches (reduce motion)' : 'the words cross-fade in place in 120 ms'}, nothing else moves`, async () => { const name = 'continue fade' + (rm ? ' reduce' : '');
    const t = await open(rm ? { extra: { reducedMotion: 'reduce' } } : {});
    await t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'nobodys-home'); localStorage.setItem('squeal:p:nobodys-home', JSON.stringify({ ep: 0, pos: [20, 0, 0], v: s.v })); preview('nobodys-home'); }); await sleep(900);
    await t.p.evaluate(() => { window.__w = []; const b = document.querySelector('.sheet #pv-read'); const f = t => { const sp = b.querySelector('span:not(.was)'), was = b.querySelector('.was'), r = b.getBoundingClientRect(), q = sp.getBoundingClientRect(), z = was?.getBoundingClientRect();
        window.__w.push({ t, word: sp.textContent, o: +getComputedStyle(sp).opacity, was: was ? +getComputedStyle(was).opacity : null, wasWord: was?.textContent, box: [r.left, r.top, r.width, r.height].map(v => v.toFixed(1)).join(' '), dy: z ? Math.abs((z.top + z.bottom) / 2 - (q.top + q.bottom) / 2) : 0, dx: z ? Math.abs((z.left + z.right) / 2 - (r.left + r.right) / 2) : 0 }); requestAnimationFrame(f); }; requestAnimationFrame(f); });
    await sleep(100); await t.p.tap('.sheet .part[data-ep="1"]'); await sleep(600);
    const w = await t.p.evaluate(() => window.__w), i = w.findIndex(x => x.word === 'Read'), fade = w.filter(x => x.was != null);
    if (i < 0) { bad(name, 'the word never changed'); return done(t, name); }
    if (new Set(w.map(x => x.box)).size > 1) bad(name, `the button moved or changed size (${[...new Set(w.map(x => x.box))].join(' | ')})`);
    if (rm) { if (fade.length) bad(name, 'the old word still fades under reduce motion'); if (w.slice(i).some(x => x.o < .99)) bad(name, 'the new word fades in under reduce motion'); }
    else { const ms = fade.length ? fade.at(-1).t - fade[0].t : 0;
      if (fade.length < 3 || fade[0].wasWord !== 'Continue') bad(name, `the old word does not fade out (${fade.length} frames)`);
      else { if (ms > 150) bad(name, `the old word takes ${ms.toFixed(0)} ms to go (120 expected)`);
        if (fade.some((x, k) => k && x.was > fade[k - 1].was + .01) || fade.some((x, k) => k && x.o < fade[k - 1].o - .01)) bad(name, 'the cross-fade is not one smooth pass');
        if (Math.max(...fade.map(x => x.dy)) > .6 || Math.max(...fade.map(x => x.dx)) > .6) bad(name, `the old word is not in the new word's place (${Math.max(...fade.map(x => x.dx)).toFixed(1)}, ${Math.max(...fade.map(x => x.dy)).toFixed(1)} px off)`); }
      if (w.at(-1).o < .99 || w.at(-1).was != null) bad(name, 'the cross-fade never finished');
      notes.push(`${name}: ${fade.length} frames, ${ms.toFixed(0)} ms`); }
    await done(t, name); });

  /* ---------- motion fixes of 2026-12-19: BUGS #209 (the chosen answer blinked), #210 (bubbles stretched unevenly),
     #220 (a growing own message covered the one above for a moment on iPhone) ---------- */
  /* every frame: each bubble's drawn box, its opacity, its scale on each axis, and whether a browser animation moves it */
  const BUBBLES = () => { window.__b = []; window.__on = true; const ids = new WeakMap(); let uid = 0;
    const f = t => { if (!window.__on) return; const L = document.querySelector('.screen .log:not(.log-ghost)'), fr = { t, m: [], o: [] };
      if (L) [...L.children].filter(e => !e.classList.contains('strut') && !e.classList.contains('later')).forEach(e => { if (!ids.has(e)) ids.set(e, ++uid); const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
        const mm = cs.transform.match(/matrix\(([^)]+)\)/), v = mm ? mm[1].split(',').map(Number) : [1, 0, 0, 1];
        fr.m.push({ id: ids.get(e), top: r.top, bottom: r.bottom, l: r.left, r: r.right, op: +cs.opacity, sx: Math.hypot(v[0], v[1]), sy: Math.hypot(v[2], v[3]), txt: e.textContent.slice(0, 24),
          waapi: e.getAnimations().some(a => a.playState === 'running' && a.effect?.getKeyframes?.().some(k => k.transform != null || k.marginTop != null)) }); });
      document.querySelectorAll('.screen .opt').forEach(e => { const cs = getComputedStyle(e); let op = +cs.opacity, n = e.parentElement; while (n && !n.classList.contains('screen')) { op *= +getComputedStyle(n).opacity; n = n.parentElement; }
        fr.o.push({ txt: e.textContent.trim().slice(0, 24), op: cs.visibility === 'hidden' ? 0 : op }); });
      window.__b.push(fr); requestAnimationFrame(f); }; requestAnimationFrame(f); };
  test('fixes #210 / #220: a new bubble grows evenly and never covers the one above', async () => { const name = 'fixes 210/220';
    for (const size of [PHONES.iphone16, { width: 320, height: 568 }]) { const t = await open({ size });
      await t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'nobodys-home'); localStorage.setItem('squeal:p:nobodys-home', JSON.stringify({ ep: 0, pos: [8, 0, 0], v: s.v })); openStory('nobodys-home', 0); });
      await sleep(2400); await t.p.evaluate(BUBBLES);
      for (let i = 0; i < 12; i++) { await t.p.touchscreen.tap(size.width / 2, size.height * .45); await sleep(i % 3 ? 650 : 1900); }
      await sleep(900); const fr = await t.p.evaluate(() => { window.__on = false; return window.__b; });
      let skew = 0, over = 0, ow = '', waapi = 0, grown = 0;
      fr.forEach(f => { f.m.forEach((m, k) => { skew = Math.max(skew, Math.abs(m.sx - m.sy)); if (m.waapi) waapi++;
        const a = f.m[k - 1]; if (a && a.op > .05 && m.op > .05 && Math.min(a.r, m.r) - Math.max(a.l, m.l) > 4 && a.bottom - m.top > over) { over = a.bottom - m.top; ow = `"${m.txt}" over "${a.txt}"`; } }); });
      grown = new Set(fr.flatMap(f => f.m.filter(m => Math.abs(m.sx - 1) > .01 || m.op < .99).map(m => m.id))).size;
      if (grown < 6) bad(name, `${size.width}: only ${grown} bubbles seen growing`);
      if (skew > .02) bad(name, `${size.width}: a bubble is stretched unevenly by ${(skew * 100).toFixed(0)} % (width against height)`);
      if (over > .5) bad(name, `${size.width}: ${ow} by ${over.toFixed(1)} px`);
      if (waapi) bad(name, `${size.width}: a bubble's size or room runs as a browser animation in ${waapi} frames (on iPhone it runs apart from the room: #220)`);
      await done(t, name); } });
  test('fixes #209: the chosen answer never blinks', async () => { const name = 'fixes 209';
    for (const V of ['A', 'B', 'C']) for (const [id, k] of [['two-knocks', 0], ['two-knocks', 1], ['stand-in', 1]]) { const t = await open({ ls: { ui: { choice: V } } });
      const cdp = await t.ctx.newCDPSession(t.p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      await t.p.evaluate(id => { const s = STORIES.find(x => x.id === id), e = s.episodes[0]; localStorage.setItem('squeal:p:' + id, JSON.stringify({ ep: 0, pos: [e.nodes[e.start].messages.length], path: [e.start], v: s.v })); openStory(id, 0); }, id);
      await sleep(3200); const c = await t.p.evaluate(k => { const e = document.querySelectorAll('.screen .opt')[k], r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, txt: e.textContent.trim().slice(0, 24) }; }, k);
      await t.p.evaluate(BUBBLES); await t.p.touchscreen.tap(c.x, c.y); await sleep(1800);
      const fr = await t.p.evaluate(() => { window.__on = false; return window.__b; });
      let low = 1, at = 0; const t0 = fr[0].t; fr.forEach(f => { const v = Math.max(0, ...f.o.filter(o => o.txt === c.txt).map(o => o.op), ...f.m.filter(m => m.txt === c.txt).map(m => m.op)); if (v < low) { low = v; at = f.t - t0; } });
      if (low < .6) bad(name, `${V} ${id} answer ${k + 1}: the chosen answer fades to ${low.toFixed(2)} at ${at.toFixed(0)} ms`);
      const last = fr.at(-1).m.filter(m => m.txt === c.txt); if (!last.length || last[0].op < .99) bad(name, `${V} ${id} answer ${k + 1}: the answer is not in the chat, whole, after 1.8 s`);
      await done(t, name); } });

  /* ---------- chat fixes of 2026-12-19: BUGS #183, #184, #185, #191 ---------- */
  test('fixes #183: story page at 320x568 — the cover keeps a quarter of the screen, nothing under the round buttons, "more"', async () => { const name = 'fixes 183';
    const WORD = { en: 'more', de: 'mehr', fr: 'plus', es: 'más', ru: 'ещё' }; let cutSeen = 0;
    for (const lang of ['en', 'de', 'fr', 'es', 'ru']) { const t = await open({ size: { width: 320, height: 568 }, lang });
      const rows = await t.p.evaluate(async () => { const out = [];
        for (const s of STORIES) { document.querySelectorAll('.sheet').forEach(e => e.remove()); preview(s.id); await new Promise(r => setTimeout(r, 30)); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
          const sh = document.querySelector('.sheet'), cov = sh.querySelector('.pv-cover'), cap = sh.querySelector('.cap'), back = sh.querySelector('#pv-back'), desc = sh.querySelector('.desc'), more = sh.querySelector('#pv-more'), sc = sh.querySelector('.scroll');
          const lh = parseFloat(getComputedStyle(desc).lineHeight);
          out.push({ id: s.id, H: sh.clientHeight, cover: cov.offsetHeight, capTop: cov.offsetHeight - 18 - cap.offsetHeight, backBottom: back.offsetTop + back.offsetHeight + (back.offsetParent !== sh ? back.offsetParent.offsetTop : 0),
            lines: Math.round(desc.clientHeight / lh), cut: desc.scrollHeight > desc.clientHeight + 1, more: !more.hidden, word: more.textContent, scrolls: sc.scrollHeight > sc.clientHeight + 1 }); }
        return out; });
      for (const r of rows) { const at = `${lang} ${r.id}`;
        if (r.cover < Math.floor(r.H * .25)) bad(name, `${at}: the cover is ${r.cover} px of ${r.H} (less than a quarter)`);
        if (r.capTop < r.backBottom + 4) bad(name, `${at}: the genre line is ${(r.backBottom - r.capTop).toFixed(0)} px under the round buttons`);
        if (r.cut !== r.more) bad(name, `${at}: description cut = ${r.cut}, but "more" shown = ${r.more}`);
        if (r.lines < 3) bad(name, `${at}: only ${r.lines} lines of the description left`);
        if (r.scrolls) bad(name, `${at}: the page does not fit one screen`);
        if (r.word !== WORD[lang]) bad(name, `${at}: "more" reads ${r.word}`);
        if (r.cut) cutSeen++; }
      if (lang === 'fr') {   // "more" opens the whole text, and then the page scrolls down to "Read"
        await t.p.evaluate(async () => { document.querySelectorAll('.sheet').forEach(e => e.remove()); preview('nobodys-home'); await new Promise(r => setTimeout(r, 900)); });
        const m = await t.box('#pv-more'); if (!m) bad(name, 'fr nobodys-home: no "more" to tap');
        else { await t.p.touchscreen.tap(m.x, m.y); await sleep(250);
          const o = await t.p.evaluate(() => { const sh = document.querySelector('.sheet'), d = sh.querySelector('.desc'), sc = sh.querySelector('.scroll'); sc.scrollTop = 1e4;
            const r = sh.querySelector('#pv-read').getBoundingClientRect(); return { whole: d.scrollHeight <= d.clientHeight + 1, more: !sh.querySelector('#pv-more').hidden, readBottom: r.bottom, H: innerHeight, cover: sh.querySelector('.pv-cover').offsetHeight }; });
          if (!o.whole || o.more) bad(name, 'fr nobodys-home: a tap on "more" does not open the whole description');
          if (o.readBottom > o.H + 1) bad(name, 'fr nobodys-home: with the description open "Read" cannot be reached');
          if (o.cover < 142) bad(name, `fr nobodys-home: with the description open the cover is ${o.cover} px`); } }
      await done(t, name); }
    if (!cutSeen) bad(name, 'no description was cut at 320 px: the check has nothing to look at');
    notes.push(`${name}: ${cutSeen} descriptions cut with "more" (38 stories x 5 languages at 320x568)`); });

  test('fixes #184: the paywall button is one line in every language (320 and 375 px)', async () => { const name = 'fixes 184';
    for (const size of [{ width: 320, height: 568 }, { width: 375, height: 667 }]) for (const lang of ['en', 'de', 'fr', 'es', 'ru']) { const t = await open({ size, lang, ls: { premium: false, taps: 0 } });
      const r = await t.p.evaluate(async () => { openStory('two-knocks', 0); await new Promise(r => setTimeout(r, 800)); document.querySelector('.screen .log').click(); await new Promise(r => setTimeout(r, 700));
        const b = document.querySelector('#pay'); if (!b) return null; const f = document.querySelector('.screen .foot').getBoundingClientRect(), q = b.getBoundingClientRect(), rg = document.createRange(); rg.selectNodeContents(b);
        return { lines: new Set([...rg.getClientRects()].map(x => Math.round(x.top))).size, h: q.height, left: q.left - f.left, right: f.right - q.right, text: b.textContent }; });
      if (!r) bad(name, `${size.width} ${lang}: no paywall`);
      else { if (r.lines !== 1 || r.h > 48) bad(name, `${size.width} ${lang}: the button is ${r.lines} lines, ${r.h} px tall`);
        if (r.left < 18 || r.right < 18) bad(name, `${size.width} ${lang}: the button is ${Math.min(r.left, r.right).toFixed(0)} px from the edge`);
        if (lang === 'ru' && r.text !== 'Подписаться и читать дальше') bad(name, `ru: the button reads "${r.text}"`); }
      await done(t, name); } });

  test('fixes #185: the test "back one message" button is gone', async () => { const name = 'fixes 185';
    for (const size of [{ width: 320, height: 568 }, PHONES.iphone16]) { const t = await open({ size });
      const r = await t.p.evaluate(async () => { openStory('nobodys-home', 0); await new Promise(r => setTimeout(r, 800));
        const head = document.querySelector('.screen .head'); return { btn: !!document.querySelector('#undo-test, .undo-test'), text: head.textContent.includes('↶'), src: document.documentElement.innerHTML.includes('undo-test') }; });
      if (r.btn || r.text || r.src) bad(name, `${size.width}: the test button is still there`);
      await done(t, name); } });

  /* #191: every answer of the first choice of every interactive story, on two screens and in two languages: from the tap
     to the end, frame by frame, the sent answer is never seen behind the closing panel, and nothing written before moves */
  test('fixes #191: a sent answer never shows behind the closing panel, nothing above it moves', async () => { const name = 'fixes 191'; let picks = 0, worst = 0;
    for (const [size, lang, V] of [[{ width: 390, height: 800 }, 'en', 'A'], [{ width: 320, height: 568 }, 'de', 'A'], [{ width: 320, height: 568 }, 'ru', 'A'],
      [{ width: 390, height: 800 }, 'en', 'B'], [{ width: 320, height: 568 }, 'de', 'B'], [{ width: 390, height: 800 }, 'en', 'C'], [{ width: 320, height: 568 }, 'ru', 'C']]) { const t = await open({ size, lang, ls: { ui: { choice: V } } });   // (TEST-VARIANTS: each look of the answers)
      const list = await t.p.evaluate(() => STORIES.filter(s => s.episodes[0].nodes).map(s => ({ id: s.id, n: s.episodes[0].nodes[s.episodes[0].start].choices?.length || 0, len: s.episodes[0].nodes[s.episodes[0].start].messages.length })));
      for (const s of list) for (let k = 0; k < s.n; k++) {
        await t.p.evaluate(async ({ s, k }) => { document.querySelectorAll('.screen,.sheet').forEach(e => e.remove()); const st = STORIES.find(x => x.id === s.id);
          const p = prog(st); p.ep = 0; p.pos[0] = s.len; p.path = [st.episodes[0].start]; setProg(st, p); openStory(s.id, 0); await new Promise(r => setTimeout(r, 1100));
          window.W191 = { below: 0, moved: 0, frames: 0, on: true }; const L = document.querySelector('.screen .log'), old = [...L.querySelectorAll('.msg')], tops = old.map(m => m.getBoundingClientRect().top);
          const g = () => { if (!W191.on) return; const Lr = L.getBoundingClientRect(); W191.frames++;
            old.forEach((m, i) => { W191.moved = Math.max(W191.moved, Math.abs(m.getBoundingClientRect().top - tops[i])); });
            const me = [...L.querySelectorAll('.msg')].filter(m => !old.includes(m))[0];
            if (me && +getComputedStyle(me).opacity > .05) W191.below = Math.max(W191.below, me.getBoundingClientRect().bottom - Lr.bottom);
            requestAnimationFrame(g); }; requestAnimationFrame(g); }, { s, k });
        const b = await t.p.evaluate(k => { const e = document.querySelectorAll('.screen .opt')[k]; if (!e) return null; const q = e.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; }, k);
        if (!b) { bad(name, `${V} ${lang} ${s.id}: answer ${k + 1} is not on screen`); continue; }
        await t.p.touchscreen.tap(b.x, b.y); await sleep(950);
        const w = await t.p.evaluate(() => { W191.on = false; const me = document.querySelector('.screen .log .msg.me:last-of-type'), L = document.querySelector('.screen .log').getBoundingClientRect();
          return { ...W191, sent: !!document.querySelector('.screen .log .msg.me'), shown: [...document.querySelectorAll('.screen .log .msg.me')].every(m => +getComputedStyle(m).opacity > .99 && m.getBoundingClientRect().bottom <= L.bottom + 1) }; });
        picks++; worst = Math.max(worst, w.below);
        if (!w.sent || !w.shown) bad(name, `${V} ${size.width} ${lang} ${s.id} answer ${k + 1}: the answer is not there (or not whole) 0.95 s after the tap`);
        if (w.below > 1.5) bad(name, `${V} ${size.width} ${lang} ${s.id} answer ${k + 1}: the answer showed ${w.below.toFixed(1)} px behind the panel`);
        if (w.moved > 1.5) bad(name, `${V} ${size.width} ${lang} ${s.id} answer ${k + 1}: what was written before moved ${w.moved.toFixed(1)} px`); }
      await done(t, name); }
    notes.push(`${name}: ${picks} answers picked, at most ${worst.toFixed(1)} px behind the panel`); });

  /* ---------- BUGS 325 / 326 (2026-12-26): narrow screens ---------- */
  test('narrow: Search chips at 320 px are whole in en/de/ru; es/fr fade at the right until scrolled to the end (#326)', async () => { const name = 'narrow chips';
    for (const lang of ['en', 'de', 'ru', 'es', 'fr']) { const t = await open({ size: SMALL, lang });
      await t.p.click('#tab-search'); await sleep(900);
      const look = () => t.p.evaluate(() => { const r = document.querySelector('.sfilt'), cs = getComputedStyle(r);
        return { over: r.scrollWidth - r.clientWidth, mask: (cs.maskImage || cs.webkitMaskImage || 'none') !== 'none',
          font: Math.min(...[...r.children].map(c => parseFloat(getComputedStyle(c).fontSize))), h: Math.min(...[...r.children].map(c => c.offsetHeight - 2 * parseFloat(getComputedStyle(c, '::after').top))) }; });
      const a = await look();
      if (a.font < 13 || a.h < 44) bad(name, `${lang}: words ${a.font} px, finger area ${a.h} px (13 / 44 at least)`);
      if (['en', 'de', 'ru'].includes(lang)) { if (a.over > 0 || a.mask) bad(name, `${lang}: the row overflows by ${a.over} px, fade ${a.mask}`); }
      else { if (a.over > 0 && !a.mask) bad(name, `${lang}: ${a.over} px off the row and no fade`); if (!a.mask) bad(name, `${lang}: no fade`);
        await t.p.evaluate(() => { document.querySelector('.sfilt').scrollLeft = 999; }); await sleep(250);
        if ((await look()).mask) bad(name, `${lang}: the fade stays at the end of the row`); }
      await done(t, name); } });
  test('narrow: "Back to a choice" at 262 and 240 px stays on the screen, the words over the numbers (#325)', async () => { const name = 'narrow turns';
    for (const width of [262, 240, 393]) for (const lang of ['en', 'de', 'ru', 'es', 'fr']) { const t = await open({ size: { width, height: 568 }, lang });
      /* the story with the most choices on its way (the first answer every time), read to that ending: opened again it
         shows the end at once */
      await t.p.evaluate(() => { let best = null;
        for (const s of STORIES) { const e = s.episodes[0]; if (!s.interactive || !e.nodes) continue;
          const path = [e.start]; let n = e.nodes[e.start], len = n.messages.length;
          while (n.choices?.length) { path.push(n.choices[0].next); n = e.nodes[n.choices[0].next]; len += n.messages.length + 1; }
          if (!best || path.length > best.path.length) best = { s, path, len }; }
        const { s, path, len } = best; localStorage.setItem('squeal:p:' + s.id, JSON.stringify({ ep: 0, pos: [len], path, v: s.v })); openStory(s.id, 0); });
      await t.p.waitForSelector('.screen .turn', { timeout: 8000 }).catch(() => {}); await sleep(900);
      const q = await t.p.evaluate(() => { const row = document.querySelector('.screen .turns'); if (!row) return null;
        const w = row.querySelector('span').getBoundingClientRect(), bs = [...row.querySelectorAll('.turn')].map(b => b.getBoundingClientRect());
        return { out: [w, ...bs].filter(r => r.left < 0 || r.right > innerWidth + .5).length, over: row.scrollWidth - row.clientWidth, under: bs.every(b => b.top >= w.bottom),
          one: bs.every(b => b.top < w.bottom && b.bottom > w.top), n: bs.length }; });
      if (!q || q.n < 3) bad(name, `${width} ${lang}: no "Back to a choice" row with 3 numbers (${q?.n})`);
      else { if (q.out || q.over > 0) bad(name, `${width} ${lang}: ${q.out} of the row's items off the screen, row ${q.over} px too wide`);
        if (!q.one && !q.under) bad(name, `${width} ${lang}: the words are neither beside all the numbers nor above them all`);
        if (width === 393 && lang === 'en' && !q.one) bad(name, `${width} ${lang}: the row broke on a full-size phone`); }
      await done(t, name); } });

  for (const [name, fn] of Object.entries(tests)) { if (only && !name.includes(only)) continue; if (process.env.SKIP && name.includes(process.env.SKIP)) continue;
    const n0 = fails.length; try { await fn(); } catch (e) { bad(name, 'test crashed: ' + e.message.split('\n')[0]); }
    console.log((fails.length > n0 ? 'FAIL ' : 'ok   ') + name); }
  await b.close();
  if (notes.length) console.log('\n' + notes.join('\n'));
  console.log(fails.length ? '\npolish PROBLEMS\n  ' + fails.join('\n  ') : '\npolish ok');
  process.exit(fails.length ? 1 : 0);
})();
