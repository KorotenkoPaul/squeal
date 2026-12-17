// Regression tests for the bugs of 2026-12-17 (BUGS.md #175–#181), each one failing on the build before its fix.
// Real touches (CDP) on iPhone-sized pages; the refresh is recorded frame by frame with the CPU slowed 4×.
// Run: node web/tests/regress.js            (all)
//      node web/tests/regress.js refresh    (only the tests whose name has "refresh")
//      SQUEAL_HTML=/path/to/old.html node web/tests/regress.js   (another build)
const { chromium } = require('playwright');
const { pageUrl, PHONES, SMALL, phone, watch, sleep } = require('./lib');
const only = process.argv[2] || '';
const fails = [], notes = [];
(async () => {
  const b = await chromium.launch(), url = pageUrl();
  const open = async (size = PHONES.iphone16, { ls = {}, throttle = 1, lang = 'en', premium = true } = {}) => {
    const ctx = await phone(b, size), p = await ctx.newPage(), errs = watch(p);
    await p.goto(url); await p.evaluate(({ ls, lang, premium }) => { localStorage.clear(); localStorage.setItem('squeal:premium', String(premium)); localStorage.setItem('squeal:lang', JSON.stringify(lang));
      for (const [k, v] of Object.entries(ls)) localStorage.setItem('squeal:' + k, JSON.stringify(v)); }, { ls, lang, premium });
    await p.goto(url); await sleep(1500);
    const cdp = await ctx.newCDPSession(p); if (throttle > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle });
    const T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
    const tap = async (x, y, hold = 40) => { await T('touchStart', [{ x, y }]); await sleep(hold); await T('touchEnd', []); };
    const box = sel => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const q = e.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2, w: q.width, h: q.height, top: q.top, bottom: q.bottom }; }, sel);
    const tapSel = async (sel, hold) => { const r = await box(sel); if (!r) return false; await tap(r.x, r.y, hold); return true; };
    const drag = async (x0, y0, x1, y1, n = 16, ms = 16, lift = true) => { await T('touchStart', [{ x: x0, y: y0 }]);
      for (let k = 1; k <= n; k++) { await T('touchMove', [{ x: x0 + (x1 - x0) * k / n, y: y0 + (y1 - y0) * k / n }]); await sleep(ms); } if (lift) await T('touchEnd', []); };
    return { ctx, p, cdp, errs, T, tap, box, tapSel, drag, W: size.width, H: size.height };
  };
  const tests = {};
  const test = (name, fn) => { tests[name] = fn; };
  const bad = (name, msg) => fails.push(`${name}: ${msg}`);

  /* ---------- #176: a swipe up while the page is refreshing ---------- */
  /* every frame: where the page's top edge, the first card, the eyes and the finger are */
  const REC = () => { window.__r = []; window.__fy = null; let last = performance.now();
    window.addEventListener('touchmove', e => { window.__fy = e.touches[0].clientY; }, { capture: true, passive: true });
    window.addEventListener('touchstart', e => { window.__fy = e.touches[0].clientY; }, { capture: true, passive: true });
    window.addEventListener('touchend', () => { window.__fy = null; }, { capture: true, passive: true });
    const f = t => { const v = document.getElementById('view'), c = v.querySelector('.label'), e = document.querySelector('.ptr svg');
      window.__r.push({ t, dt: t - last, view: v.getBoundingClientRect().top, card: c ? c.getBoundingClientRect().top : null, eyes: e.getBoundingClientRect().top, fy: window.__fy, st: v.scrollTop, room: !!v.querySelector('.ptr-room') });
      last = t; if (window.__on) requestAnimationFrame(f); }; window.__on = true; requestAnimationFrame(f); };
  for (const [size, sname] of [[PHONES.iphone16, '393'], [SMALL, '320']]) for (const up of [260, 40]) {
    const name = `refresh, then a swipe up ${up} px (${sname} wide, CPU 4x slower)`;
    test(name, async () => {
      const t = await open(size, { throttle: 4 }), { p } = t, x = t.W / 2;
      const rest = await p.evaluate(() => ({ card: document.querySelector('#view .label').getBoundingClientRect().top }));
      await p.evaluate(REC);
      await t.drag(x, 200, x, 480, 14, 16); await sleep(420);          // the eyes are down and open: it is refreshing
      const mid = await p.evaluate(() => ({ busy: PULLING, card: document.querySelector('#view .label').getBoundingClientRect().top, eyes: document.querySelector('.ptr svg').getBoundingClientRect().top }));
      if (!mid.busy) bad(name, 'the refresh did not start');
      if (Math.abs(mid.card - rest.card - 76) > 1.5) bad(name, `while refreshing the page stands ${(mid.card - rest.card).toFixed(1)} px down, not 76`);
      const i0 = await p.evaluate(() => window.__r.length);
      const y0 = Math.round(t.H * .62); await t.drag(x, y0, x, y0 - up, 14, 16); const i1 = await p.evaluate(() => window.__r.length);
      await sleep(3200);
      const r = await p.evaluate(() => { window.__on = false; return window.__r; });
      const sw = r.slice(i0, i1).filter(f => f.fy != null);
      /* 1. the page is not cut off at a lowered edge: its top edge is the top of the screen while the finger scrolls it */
      const cut = Math.max(...sw.map(f => f.view));
      if (cut > 1) bad(name, `the stories scroll inside a page whose top edge stands ${cut.toFixed(0)} px down (a strip under the eyes)`);
      /* 2. the eyes go with the stories, frame by frame (same distance between them all the way) */
      const gap = sw.map(f => f.card - f.eyes), drift = Math.max(...gap) - Math.min(...gap);
      if (drift > 1.5) bad(name, `the eyes do not go up with the stories: the distance between them changed by ${drift.toFixed(0)} px`);
      /* 3. the stories follow the finger 1:1 once the scroll has started (the phone's own scrolling) */
      const moved = r[i0].card - r[i1].card, finger = up;               // (the first few px of a touch are the phone's own "is it a scroll?" allowance)
      if (moved < finger - 30 || moved > finger + 2) bad(name, `finger went up ${finger.toFixed(0)} px, the stories ${moved.toFixed(0)} px`);
      /* 4. nothing jumps: no frame moves the stories more than the finger's fastest step (+ a little), none moves them down */
      let worst = 0, down = 0; for (let k = i0 + 1; k < r.length; k++) { const s = r[k].card - r[k - 1].card; if (-s > worst) worst = -s; if (s > 1 && r[k].t < r[i1].t) down = Math.max(down, s); }
      const fstep = up / 14 * Math.max(1, Math.ceil(Math.max(...sw.map(f => f.dt)) / 16)) + 12;
      if (worst > Math.max(fstep, 40)) bad(name, `a jump of ${worst.toFixed(0)} px in one frame`);
      if (down) bad(name, `the stories moved down ${down.toFixed(0)} px during the swipe up`);
      /* 5. frames */
      const long = Math.max(...r.slice(i0).map(f => f.dt));
      if (process.env.FRAMES) console.log(r.slice(i0).filter(f => f.dt > 34).map(f => `${(f.t - r[i0].t).toFixed(0)}ms:${f.dt.toFixed(0)}`).join(' '));
      if (long > 100) bad(name, `a frame of ${long.toFixed(0)} ms`);   // (the new stories are drawn in one frame: 50–67 ms with the CPU 4x slower, as before the fix)
      /* 6. the refresh ends cleanly: no room left, page not shifted, eyes away, and the stories exactly where the swipe left them */
      const end = await p.evaluate(() => { const v = document.getElementById('view'); return { PULLING, tr: v.style.transform, room: !!document.querySelector('.ptr-room'), st: v.scrollTop, card: v.querySelector('.label').getBoundingClientRect().top,
        eyes: document.querySelector('.ptr').getBoundingClientRect().bottom, eyesIn: document.querySelector('.ptr').parentElement.id, fresh: !!v.querySelector('#grid .tile') }; });
      if (end.PULLING || end.tr || end.room || end.eyes > 0.5 || end.eyesIn !== 'app' || !end.fresh) bad(name, 'the refresh did not end cleanly: ' + JSON.stringify(end));
      /* the eyes' room is taken out without the stories moving (scrolled past it), or the page glides back to its top (still in sight) */
      const k = r.findIndex((f, n) => n > i1 && !f.room && r[n - 1].room), before = r[k - 1], hop = k > 0 ? Math.abs(r[k].card - before.card) : NaN;
      if (!(k > 0)) bad(name, 'the eyes\' room was never there or never taken out');
      else if (before.st >= 76 && (hop > 1 || Math.abs(end.card - before.card) > 1)) bad(name, `the stories moved ${Math.max(hop, Math.abs(end.card - before.card)).toFixed(0)} px when the refresh ended`);
      else if (before.st < 76 && (hop > 30 || Math.abs(end.card - rest.card) > 1)) bad(name, `the page did not glide back to its top: step ${hop.toFixed(0)} px, ends at ${end.card.toFixed(1)} px (rest ${rest.card.toFixed(1)})`);
      /* the way back up is a glide, not a jump */
      const tail = r.slice(i1); let tj = 0; for (let k = 1; k < tail.length; k++) tj = Math.max(tj, Math.abs(tail[k].card - tail[k - 1].card));
      if (tj > 40) bad(name, `a jump of ${tj.toFixed(0)} px in one frame after the finger lifted`);
      notes.push(`${name}: top edge ${cut.toFixed(0)} px, eyes–stories drift ${drift.toFixed(1)} px, finger ${finger.toFixed(0)} → stories ${moved.toFixed(0)} px, biggest step ${worst.toFixed(0)} px, longest frame ${long.toFixed(0)} ms`);
      t.errs.forEach(e => bad(name, e)); await t.ctx.close();
    });
  }
  /* pulled deep and swiped up at once, while the page is still gliding up to the eyes */
  test('refresh, deep pull and a swipe up at once', async () => {
    const name = 'refresh, deep pull and a swipe up at once', t = await open(PHONES.iphone16, { throttle: 4 }), { p } = t, x = t.W / 2;
    const rest = await p.evaluate(() => document.querySelector('#view .label').getBoundingClientRect().top);
    await p.evaluate(REC); await t.drag(x, 160, x, 640, 14, 16); await sleep(60);
    const i0 = await p.evaluate(() => window.__r.length);
    await t.drag(x, 520, x, 300, 12, 16); await sleep(3400);
    const r = await p.evaluate(() => { window.__on = false; return window.__r; });
    let worst = 0; for (let k = i0 + 1; k < r.length; k++) worst = Math.max(worst, Math.abs(r[k].card - r[k - 1].card));
    if (worst > 60) bad(name, `a jump of ${worst.toFixed(0)} px in one frame`);
    const k = r.findIndex((f, n) => n > i0 && !f.room && r[n - 1].room);
    const end = await p.evaluate(() => { const v = document.getElementById('view'); return { PULLING, tr: v.style.transform, room: !!document.querySelector('.ptr-room'), card: v.querySelector('.label').getBoundingClientRect().top, eyes: document.querySelector('.ptr').getBoundingClientRect().bottom, eyesIn: document.querySelector('.ptr').parentElement.id }; });
    if (end.PULLING || end.tr || end.room || end.eyes > .5 || end.eyesIn !== 'app') bad(name, 'the refresh did not end cleanly: ' + JSON.stringify(end));
    if (!(k > 0) || (r[k - 1].st >= 76 && Math.abs(end.card - r[k - 1].card) > 1)) bad(name, 'the stories moved when the refresh ended');
    notes.push(`${name}: biggest step ${worst.toFixed(0)} px, ends at ${end.card.toFixed(0)} px (rest ${rest.toFixed(0)})`);
    t.errs.forEach(e => bad(name, e)); await t.ctx.close();
  });
  /* the refresh untouched still looks as it did: 76 px down, back up, clean */
  test('refresh left alone', async () => {
    const name = 'refresh left alone', t = await open(PHONES.iphone16), { p } = t, x = t.W / 2;
    const rest = await p.evaluate(() => document.querySelector('#view .label').getBoundingClientRect().top);
    await p.evaluate(REC); await t.drag(x, 200, x, 520, 14, 16); await sleep(3200);
    const r = await p.evaluate(() => { window.__on = false; return window.__r; });
    const held = r.filter(f => Math.abs(f.card - rest - 76) < 1).length, eyesLow = Math.max(...r.map(f => f.eyes));
    if (held < 30) bad(name, `the page did not wait 76 px down (${held} frames)`);
    const settle = r.slice(r.findLastIndex(f => f.fy != null) + 1); let j = 0; for (let k = 1; k < settle.length; k++) j = Math.max(j, Math.abs(settle[k].card - settle[k - 1].card));
    if (j > 30) bad(name, `a jump of ${j.toFixed(0)} px in one frame`);
    const end = await p.evaluate(() => ({ PULLING, tr: document.getElementById('view').style.transform, room: !!document.querySelector('.ptr-room'), card: document.querySelector('#view .label').getBoundingClientRect().top }));
    if (end.PULLING || end.tr || end.room || Math.abs(end.card - rest) > .5) bad(name, 'not back in place: ' + JSON.stringify(end));
    notes.push(`${name}: waited 76 px down for ${held} frames, biggest step after letting go ${j.toFixed(0)} px, eyes never lower than ${eyesLow.toFixed(0)} px`);
    t.errs.forEach(e => bad(name, e)); await t.ctx.close();
  });

  /* ---------- #175: a second finger outside the page, lifted last ---------- */
  /* finger 0 makes the gesture and holds; finger 1 comes down at (x2, y2); they lift in the given order */
  const twoFingers = async (t, a, z, two, order) => { const p0 = { x: a.x, y: a.y, id: 0 }; await t.T('touchStart', [p0]); let cur = p0;
    for (let k = 1; k <= 12; k++) { cur = { id: 0, x: a.x + (z.x - a.x) * k / 12, y: a.y + (z.y - a.y) * k / 12 }; await t.T('touchMove', [cur]); await sleep(16); }
    const p1 = { x: two.x, y: two.y, id: 1 }; await t.T('touchStart', [cur, p1]); await sleep(60);
    if (order === 'cancel') await t.T('touchCancel', []);
    else { await t.T('touchMove', [order === 'gesture finger first' ? p1 : cur]); await sleep(60); await t.T('touchEnd', []); } };   // (a move that lists one finger lifts the other)
  const HOME = () => { const v = document.getElementById('view'), o = [];
    if (PULLING) o.push('the page still counts as pulled (slider clock stopped)');
    if (v.style.transform && !/^translateY\(0px\)$/.test(v.style.transform)) o.push('home page left shifted: ' + v.style.transform);
    if (document.querySelector('.rnd.on')) o.push('the reel left out');
    if (document.querySelector('.ptr-room')) o.push('the eyes\' room left on the page');
    document.querySelectorAll('#layer .screen').forEach(s => { const q = s.getBoundingClientRect(); if (Math.abs(q.left - document.getElementById('app').offsetLeft) > 1) o.push(`chat left half-way at ${q.left.toFixed(0)} px`); });
    if (typeof HSWIPE !== 'undefined' && HSWIPE) o.push('swipe still counts as going');
    return o; };
  for (const order of ['gesture finger first', 'second finger first', 'cancel']) {
    test(`two fingers: refresh owl + tab bar (${order})`, async () => { const name = `owl + tab bar, ${order}`, t = await open(), tb = await t.box('#tab-search');
      await twoFingers(t, { x: 196, y: 250 }, { x: 196, y: 525 }, tb, order); await sleep(3200);
      (await t.p.evaluate(HOME)).forEach(m => bad(name, m)); t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });
    test(`two fingers: random reel + tab bar (${order})`, async () => { const name = `reel + tab bar, ${order}`, t = await open(), tb = await t.box('#tab-fav');
      await t.p.evaluate(() => document.getElementById('view').scrollTo(0, 1e6)); await sleep(500);
      await twoFingers(t, { x: 196, y: 712 }, { x: 196, y: 440 }, tb, order); await sleep(2600);
      if (await t.p.evaluate(() => !!document.querySelector('#layer .sheet'))) { await t.tapSel('#pv-back'); await sleep(900); }   // (let go far enough: a story opened — fine)
      (await t.p.evaluate(HOME)).forEach(m => bad(name, m)); t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });
    test(`two fingers: chat swipe back + home beside it (${order})`, async () => { const name = `chat swipe + home, ${order}`, t = await open();
      await t.p.evaluate(() => openStory('clown', 0)); await sleep(1500);
      await twoFingers(t, { x: 4, y: 400 }, { x: 250, y: 400 }, { x: 150, y: t.H - 32 }, order); await sleep(1500);
      (await t.p.evaluate(HOME)).forEach(m => bad(name, m)); t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });
  }

  for (const [name, fn] of Object.entries(tests)) { if (only && !name.includes(only)) continue;
    const n0 = fails.length; try { await fn(); } catch (e) { bad(name, 'test crashed: ' + e.message.split('\n')[0]); }
    console.log((fails.length > n0 ? 'FAIL ' : 'ok   ') + name); }
  await b.close();
  if (notes.length) console.log('\n' + notes.join('\n'));
  console.log(fails.length ? '\nregress PROBLEMS\n  ' + fails.join('\n  ') : '\nregress ok');
  process.exit(fails.length ? 1 : 0);
})();
