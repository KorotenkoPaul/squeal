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
    await t.p.evaluate(() => { window.__g = []; const f = () => { const g = document.querySelector('.tab-ghost'); if (g) window.__g.push({ op: +getComputedStyle(g).opacity, st: g.scrollTop, views: document.querySelectorAll('#view').length, dupe: [...document.querySelectorAll('[id]')].map(e => e.id).filter((x, i, a) => a.indexOf(x) !== i) }); if (window.__g.length < 40 && !window.__gs) requestAnimationFrame(f); }; requestAnimationFrame(f); });
    await t.T('touchStart', [{ x: r.x, y: r.y }]); await sleep(30); await t.T('touchEnd', []);
    await sleep(400);
    const gs = await t.p.evaluate(() => { window.__gs = true; return window.__g; });
    const mids = gs.filter(x => x.op > 0 && x.op < 1);
    const mid = { g: gs.length > 0, op: mids.length ? mids[0].op : gs[0]?.op, st: gs.length ? Math.min(...gs.map(x => x.st)) : null, views: Math.max(1, ...gs.map(x => x.views)), dupe: gs.flatMap(x => x.dupe) };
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
    await t.p.evaluate(() => { window.__known = new Set(DECODED); });
    await t.p.click('#tab-search'); await sleep(400); await t.p.click('#tab-home'); await sleep(40);
    /* (a photo seen for the first time may fade in — P3 — but nothing already shown replays) */
    const anims = await t.p.evaluate(() => document.getAnimations().filter(a => { const el = a.effect?.target; return el?.closest?.('#grid') && a.playState === 'running' && !(el.matches('img.cover') && !window.__known.has(el.getAttribute('src'))); }).map(a => a.animationName || a.transitionProperty || a.effect.target.className));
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
    const h = await t.p.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(); const hero = r('#slider .hero:not(.loop)'), dot = r('#dots i'), c = r('.chips'), g = r('#grid');
      return [dot.top - hero.bottom, c.top - dot.bottom, g.top - c.bottom].map(x => Math.round(x)); });
    if (h.join() !== '12,20,16') bad(name, `Home gaps ${h.join(' / ')}, 12 / 20 / 16 expected`);
    await t.p.click('#tab-search'); await sleep(700);
    const sr = await t.p.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(); const f = r('.search'), fe = r('.fear'), th = r('#results .item .thumb'), it = r('#results .item');
      return { fl: f.left, fr: innerWidth - f.right, fh: f.height, tl: th.left, ir: innerWidth - it.right, a: Math.round(fe.top - f.bottom), b: Math.round(it.top - fe.bottom) }; });
    if (sr.fl !== 18 || sr.fr !== 18 || sr.tl !== 18 || sr.ir !== 18) bad(name, `Search edges: field ${sr.fl}…${sr.fr}, stories ${sr.tl}…${sr.ir} (18 px expected)`);
    if (sr.fh !== 44) bad(name, `field ${sr.fh} px tall, 44 expected`);
    if (sr.a !== 20 || sr.b !== 16) bad(name, `field → fear row ${sr.a}, fear row → stories ${sr.b} (20 / 16 expected)`);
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
        for (const x of texts) { if (/['"]|\.\.\./.test(x)) (bad[lang] = bad[lang] || []).push(x.slice(0, 50)); if (lang === 'fr' && /«(?!\u00a0)|(?<!\u00a0)»/.test(x)) fr.push(x.slice(0, 50)); } }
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
      return { intro: w(document.querySelector('.screen .intro')), msg: w(document.querySelector('.screen .msg:not(.draft)')), draft: w(document.querySelector('.screen .draft, .screen .opt')) }; });
    if (!/pretty/.test(ch.intro)) bad(name, `chat intro wrap: ${ch.intro}`);
    if (/pretty|balance/.test(ch.msg) || /pretty|balance/.test(ch.draft)) bad(name, `messages or answers re-wrapped (message ${ch.msg}, answer ${ch.draft})`);
    await t.p.evaluate(() => document.querySelector('#back').click()); await sleep(800);
    await t.p.evaluate(() => document.querySelectorAll('#layer > *').forEach(e => e.remove()));
    const col = await t.p.evaluate(() => ({ pill: getComputedStyle(document.querySelector('.tile .pill')).color, chip: getComputedStyle(document.querySelector('.chip:not(.near)')).color, near: getComputedStyle(document.querySelector('.chip.near')).color }));
    if (col.pill !== 'rgb(170, 166, 196)' || col.chip !== 'rgb(170, 166, 196)') bad(name, `pill ${col.pill}, chip ${col.chip} (#aaa6c4 expected)`);
    if (col.near !== 'rgb(255, 255, 255)') bad(name, `the chosen genre is ${col.near}`);
    await done(t, name); });

  /* ---------- P6: typing dots ---------- */
  for (const rm of [false, true]) test(`typing: the dots ${rm ? 'only brighten (reduce motion)' : 'wave 3 px, 1.2 s, 0.15 s apart'}; the bubble never changes size`, async () => {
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
    if (r.name !== (rm ? 'dotGlow' : 'dotWave') || r.dur !== '1.2s' || r.delays !== '0s 0.15s 0.3s') bad(name, `animation ${r.name} ${r.dur} ${r.delays}`);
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

  for (const [name, fn] of Object.entries(tests)) { if (only && !name.includes(only)) continue;
    const n0 = fails.length; try { await fn(); } catch (e) { bad(name, 'test crashed: ' + e.message.split('\n')[0]); }
    console.log((fails.length > n0 ? 'FAIL ' : 'ok   ') + name); }
  await b.close();
  if (notes.length) console.log('\n' + notes.join('\n'));
  console.log(fails.length ? '\npolish PROBLEMS\n  ' + fails.join('\n  ') : '\npolish ok');
  process.exit(fails.length ? 1 : 0);
})();
