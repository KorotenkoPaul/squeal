// Regression tests for the bugs of 2026-12-17 (BUGS.md #175–#181), each one failing on the build before its fix.
// Real touches (CDP) on iPhone-sized pages; the refresh is recorded frame by frame with the CPU slowed 4×.
// Run: node web/tests/regress.js            (all)
//      node web/tests/regress.js refresh    (only the tests whose name has "refresh")
//      SQUEAL_HTML=/path/to/old.html node web/tests/regress.js   (another build)
const { chromium } = require('playwright');
const { pageUrl, PHONES, SMALL, phone, watch, sleep, settled } = require('./lib');
const only = process.argv[2] || '';
const fails = [], notes = [], WARM = process.env.WARM !== '0';
(async () => {
  const b = await chromium.launch(), url = pageUrl(), urlFast = pageUrl({ fast: true });
  const open = async (size = PHONES.iphone16, { ls = {}, throttle = 1, lang = 'en', premium = true, fast = false } = {}) => {
    const ctx = await phone(b, size), p = await ctx.newPage(), errs = watch(p);
    const url_ = fast ? urlFast : url;
    await p.goto(url_); await p.evaluate(({ ls, lang, premium }) => { localStorage.clear(); localStorage.setItem('squeal:premium', String(premium)); localStorage.setItem('squeal:lang', JSON.stringify(lang));
      for (const [k, v] of Object.entries(ls)) localStorage.setItem('squeal:' + k, JSON.stringify(v)); }, { ls, lang, premium });
    await p.goto(url_); await sleep(1500); if (throttle > 1) await settled(p);   // (#257: frames are timed on a page at rest, not in the middle of its start-up)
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
  /* #182: a frame's length is the one thing here that the test machine itself can spoil (about one recording in fifty has a
     stray 67–83 ms frame, whatever the build: the 4x-slowed processor is shared). So a too-long frame is tried once more on
     a fresh page and fails only if it is too long again — a page that really is slow is slow every time. The limits are not
     changed, and everything else in the test (places, distances, jumps) is judged on every try. */
  const twice = async (name, run) => { const slow = await run(); if (!slow) return; notes.push(`${name}: ${slow} — tried again`);
    const slow2 = await run(); if (slow2) bad(name, `${slow2} (and ${slow} the first time)`); };
  const timed = fn => fn();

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
    test(name, () => twice(name, async () => {
      const t = await open(size, { throttle: 4 }), { p } = t, x = t.W / 2;
      const rest = await p.evaluate(() => ({ card: document.querySelector('#view .label').getBoundingClientRect().top }));
      await p.evaluate(REC); await p.evaluate(() => { window.__cards = [...document.querySelectorAll('#grid .tile, #slider .hero')]; });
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
      /* (measured at the last frame with the finger still down: read "after the swipe" it took in a varying bit of the
         phone's own glide after the lift — 245…263 px for the same swipe, #182. Not behind the finger as that frame saw
         it, and never further than the whole swipe: the phone scrolls a touch ahead of the page's own news of the finger) */
      const lastDown = sw.at(-1), moved = r[i0].card - lastDown.card, finger = y0 - lastDown.fy;   // (the first few px of a touch are the phone's own "is it a scroll?" allowance)
      if (moved < finger - 30 || moved > up + 2) bad(name, `finger went up ${finger.toFixed(0)} px (of ${up}), the stories ${moved.toFixed(0)} px`);
      /* 4. nothing jumps: no frame moves the stories more than the finger's fastest step (+ a little), none moves them down */
      let worst = 0, down = 0; for (let k = i0 + 1; k < r.length; k++) { const s = r[k].card - r[k - 1].card; if (-s > worst) worst = -s; if (s > 1 && r[k].t < r[i1].t) down = Math.max(down, s); }
      const fstep = up / 14 * Math.max(1, Math.ceil(Math.max(...sw.map(f => f.dt)) / 16)) + 12;
      if (worst > Math.max(fstep, 40)) bad(name, `a jump of ${worst.toFixed(0)} px in one frame`);
      if (down) bad(name, `the stories moved down ${down.toFixed(0)} px during the swipe up`);
      /* 5. frames */
      const long = Math.max(...r.slice(i0).map(f => f.dt));
      if (process.env.FRAMES) console.log(r.slice(i0).filter(f => f.dt > 34).map(f => `${(f.t - r[i0].t).toFixed(0)}ms:${f.dt.toFixed(0)}`).join(' '));
      const slow = long > 50 ? `a frame of ${long.toFixed(0)} ms` : null;   // (#182: was allowed 100 — the whole page was built anew in one frame; now nothing is rebuilt: 17–33 ms)
      /* #182: with no new stories the cards are the very same ones (nothing made, nothing removed), and the fade's veils are gone */
      const kept = await p.evaluate(() => { const now = [...document.querySelectorAll('#grid .tile, #slider .hero')]; return { same: now.length === window.__cards.length && now.every((c, k) => c === window.__cards[k]), n: now.length, veils: document.querySelectorAll('.veil').length }; });
      if (!kept.same) bad(name, `the cards were made anew by the refresh though no story changed (${kept.n} cards)`);
      if (kept.veils) bad(name, `${kept.veils} veil(s) of the fade left on the page`);
      /* 6. the refresh ends cleanly: no room left, page not shifted, eyes away, and the stories exactly where the swipe left them */
      const end = await p.evaluate(() => { const v = document.getElementById('view'); return { PULLING, tr: v.style.transform, room: !!document.querySelector('.ptr-room'), st: v.scrollTop, card: v.querySelector('.label').getBoundingClientRect().top,
        eyes: document.querySelector('.ptr').getBoundingClientRect().bottom, eyesIn: document.querySelector('.ptr').parentElement.id, fresh: !!v.querySelector('#grid .tile') }; });
      if (end.PULLING || end.tr || end.room || end.eyes > 0.5 || end.eyesIn !== 'app' || !end.fresh) bad(name, 'the refresh did not end cleanly: ' + JSON.stringify(end));
      /* the eyes' room is taken out without the stories moving (scrolled past it), or the page glides back to its top (still in sight) */
      const k = r.findIndex((f, n) => n > i1 && !f.room && r[n - 1].room), before = r[k - 1], hop = k > 0 ? Math.abs(r[k].card - before.card) : NaN;
      if (process.env.FRAMES && k > 0) console.log('room out: ' + r.slice(Math.max(0, k - 12), k + 6).map(f => `${(f.t - r[i0].t).toFixed(0)}ms st ${f.st.toFixed(1)} card ${f.card.toFixed(1)}${f.room ? '' : ' (no room)'}`).join(' | ') + ` | end ${end.card.toFixed(1)}`);
      if (!(k > 0)) bad(name, 'the eyes\' room was never there or never taken out');
      else if (before.st >= 76 && (hop > 1 || Math.abs(end.card - before.card) > 1)) bad(name, `the stories moved ${Math.max(hop, Math.abs(end.card - before.card)).toFixed(0)} px when the refresh ended`);
      else if (before.st < 76 && (hop > 30 || Math.abs(end.card - rest.card) > 1)) bad(name, `the page did not glide back to its top: step ${hop.toFixed(0)} px, ends at ${end.card.toFixed(1)} px (rest ${rest.card.toFixed(1)})`);
      /* the way back up is a glide, not a jump */
      const tail = r.slice(i1); let tj = 0; for (let k = 1; k < tail.length; k++) tj = Math.max(tj, Math.abs(tail[k].card - tail[k - 1].card));
      if (tj > 40) bad(name, `a jump of ${tj.toFixed(0)} px in one frame after the finger lifted`);
      notes.push(`${name}: top edge ${cut.toFixed(0)} px, eyes–stories drift ${drift.toFixed(1)} px, finger ${finger.toFixed(0)} → stories ${moved.toFixed(0)} px, biggest step ${worst.toFixed(0)} px, longest frame ${long.toFixed(0)} ms`);
      t.errs.forEach(e => bad(name, e)); await t.ctx.close(); return slow;
    }));
  }
  /* #182: only what changed is rebuilt — a changed story gets a new card, a story that is gone loses its card, the rest are the same elements in the new order */
  test('refresh with new stories: only the changed cards are made anew', async () => { const name = 'refresh, new stories', t = await open(), { p } = t;
    const r = await p.evaluate(() => { const v = document.getElementById('view'), grid = v.querySelector('#grid'), top = topOfWeek().map(s => s.id);
      const plain = STORIES.map((s, k) => k).filter(k => !top.includes(STORIES[k].id)), before = new Map([...grid.children].map(c => [c.dataset.id, c]));
      const [a, b, c] = plain, changed = STORIES[a].id, gone = STORIES[b].id, moved = STORIES[c].id;
      STORIES[a] = { ...STORIES[a], title: 'Changed Title' };                       // the same story, changed
      const m = STORIES[c]; STORIES.splice(c, 1); STORIES.splice(b, 1); STORIES.push(m);   // one gone, one moved to the end
      const sliderWas = v.querySelector('#slider'); refreshHome(v);
      const now = [...grid.children], want = STORIES.map(s => s.id);
      return { order: now.map(c => c.dataset.id).join() === want.join(), n: now.length, gone: !!grid.querySelector(`[data-id="${gone}"]`), newCard: now.find(c => c.dataset.id === changed) !== before.get(changed),
        title: now.find(c => c.dataset.id === changed).querySelector('b').textContent, movedSame: now.at(-1) === before.get(moved) && now.at(-1).dataset.id === moved,
        kept: now.filter(c => c.dataset.id !== changed).every(c => c === before.get(c.dataset.id)), slider: v.querySelector('#slider') === sliderWas, sliders: v.querySelectorAll('#slider').length, chips: v.querySelectorAll('.chips').length, changed }; });
    if (!r.order || r.gone) bad(name, `the grid does not show the new list (${r.n} cards, the removed story still there: ${r.gone})`);
    if (!r.newCard || r.title !== 'Changed Title') bad(name, `the changed story's card was not made anew (title "${r.title}")`);
    if (!r.kept || !r.movedSame) bad(name, 'cards of unchanged stories were made anew');
    if (!r.slider || r.sliders !== 1 || r.chips !== 1) bad(name, 'the slider was rebuilt though its five stories did not change');
    await sleep(900); await t.tapSel(`#grid .tile[data-id="${r.changed}"]`); await sleep(900);      // the new card is alive: a tap opens its story
    if (!(await p.evaluate(() => !!document.querySelector('#layer .sheet')))) bad(name, 'a tap on the new card opens nothing');
    /* …and a change in the top five rebuilds the slider (once), the genre row stays the same element */
    await t.tapSel('#pv-back'); await sleep(900);
    const q = await p.evaluate(() => { const v = document.getElementById('view'), chips = v.querySelector('.chips'), k = STORIES.findIndex(s => s.id === topOfWeek()[0].id); STORIES[k] = { ...STORIES[k] };
      const was = v.querySelector('#slider'); refreshHome(v); return { fresh: v.querySelector('#slider') !== was, sliders: v.querySelectorAll('#slider').length, dots: v.querySelectorAll('#dots').length, labels: v.querySelectorAll(':scope > .label').length, chips: v.querySelector('.chips') === chips, heroes: v.querySelectorAll('#slider .hero:not(.loop)').length }; });
    if (!q.fresh || q.sliders !== 1 || q.dots !== 1 || q.labels !== 1 || !q.chips || q.heroes !== 5) bad(name, 'a changed top story: the slider was not rebuilt cleanly: ' + JSON.stringify(q));
    t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });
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

  /* ---------- #230 (the owner, 2026-12-19): pulled, swiped up and straight back down — the eyes stayed up at the top ----------
     Fast flicks with the phone's own glide after them, a second pull while it refreshes (also during the 0.38 s glide up
     to the eyes), and a finger kept on the page after the refresh is over. Every frame: the eyes ride with the page
     (once they are in it), a pull on top of the refresh brings page and eyes down together, the eyes never stare open
     from a page in the reader's hands after the refresh is over, and every sequence ends clean. */
  {
    const P = [200, 420, 14, 16], UP = [600, 200, 8, 16], FLICK = [650, 250, 4, 8], DOWN = [250, 650, 8, 16], FDOWN = [200, 700, 4, 8], DEEP = [150, 600, 16, 16];
    const SEQ = {
      'pull, swipe up, swipe down': [P, 300, UP, 150, DOWN],
      'pull, flick up, flick down, pull': [P, 200, FLICK, 100, FDOWN, 50, P],
      'deep pull, pull again during the glide': [[150, 560, 14, 16], 120, P],
      'pull, flick up, back down and hold': [P, 200, UP, 100, [...DOWN, 2500]],
      'pull, wait, flick, pull and hold': [P, 1500, FLICK, 300, FDOWN, 40, [...P, 800]],
      'deep pull, flick at once, flick back': [DEEP, 30, FLICK, 40, FDOWN],
      'pull, flick up and down three times, pull': [P, 100, FLICK, 30, FDOWN, 30, FLICK, 30, FDOWN, 30, P],
    };
    const RECE = () => { window.__e = []; window.__pulls = []; const v = document.getElementById('view');
      const f = () => { const e = document.querySelector('.ptr svg'), c = v.querySelector('.chips'), ptr = document.querySelector('.ptr'), er = e.getBoundingClientRect();
        window.__e.push({ t: performance.now(), e: er.top, eb: er.bottom, c: c.getBoundingClientRect().top, st: v.scrollTop, room: !!v.querySelector('.ptr-room'), ek: new DOMMatrix(getComputedStyle(ptr).transform).m42,
          open: +document.querySelector('#pe-lids ellipse').getAttribute('cy') < 60, red: document.getElementById('pe-evil').getAttribute('opacity') === '1', F: FINGERS, P: PULLING, vt: v.style.transform });
        if (window.__on) requestAnimationFrame(f); }; window.__on = true; requestAnimationFrame(f); };
    for (const [sname, steps] of Object.entries(SEQ)) test(`refresh, eyes ride with the page: ${sname} (CPU 4x slower)`, async () => {
      const name = `eyes ride with the page: ${sname}`, t = await open(PHONES.iphone16, { throttle: 4 }), { p } = t, x = t.W / 2;
      const rest = await p.evaluate(() => document.querySelector('#view .chips').getBoundingClientRect().top);
      await p.evaluate(RECE);
      for (const s of steps) { if (typeof s === 'number') { await sleep(s); continue; }
        const [y0, y1, n, ms, hold] = s; if (y1 > y0 + 100) await p.evaluate(() => window.__pulls.push({ t: performance.now(), room: !!document.querySelector('.ptr-room'), st: document.getElementById('view').scrollTop }));
        await t.drag(x, y0, x, y1, n, ms, !hold); if (hold) { await sleep(hold); await t.T('touchEnd', []); } }
      await sleep(4500);
      const [r, pulls] = await p.evaluate(() => { window.__on = false; return [window.__e, window.__pulls]; });
      let roomAt = null, redAt = null, stare = 0, left = 0, prev = null;
      for (const f of r) { if (f.room && roomAt == null) roomAt = f.t; if (!f.room) roomAt = null; if (f.red && redAt == null) redAt = f.t; if (!f.red) redAt = null;
        const seen = f.eb > 2 && f.e < t.H;
        if (prev && seen && f.room && prev.room && Math.abs(f.ek) < .3 && Math.abs(prev.ek) < .3 && f.t - roomAt > 420) left = Math.max(left, Math.abs((f.e - f.c) - (prev.e - prev.c)));
        if (seen && f.red && f.open && f.F && f.t - redAt > 600) stare += prev ? f.t - prev.t : 0; else stare = 0;
        if (stare > 300) { bad(name, "the refresh is over, a finger is on the page, and the eyes still stare open from the top"); stare = -1e9; }
        prev = f; }
      if (left > 1.5) bad(name, `the eyes left the page by ${left.toFixed(1)} px in one frame`);
      for (const q of pulls) if (q.room && q.st <= .5) { const w = r.filter(f => f.t >= q.t && f.t < q.t + 400), mx = Math.max(...w.map(f => f.c)) - (rest + 76), ew = Math.max(...w.map(f => f.e)) - Math.min(...w.map(f => f.e));
        if (mx < 20) bad(name, `pulled on top of the refresh: the page came down only ${mx.toFixed(0)} px`); else if (ew < 20) bad(name, 'pulled on top of the refresh: the page came down, the eyes stayed'); }
      const L = r[r.length - 1]; if (L.room || L.P || L.vt || L.eb > 2 || L.open || L.st < 0) bad(name, 'not clean at the end: ' + JSON.stringify(L));
      t.errs.forEach(e => bad(name, e)); await t.ctx.close();
    });
  }

  /* ---------- #204: a new reader's first tile reaches a choice and an ending inside the free taps ---------- */
  for (const pick of ['first', 'last']) test(`first tile: a new reader reaches an ending before the paywall (${pick} answers)`, async () => {
    const name = `first tile (${pick} answers)`, t = await open(PHONES.iphone16, { premium: false, fast: true }), { p } = t;
    const first = await p.evaluate(() => { const s = STORIES.find(x => x.id === document.querySelector('#grid .tile').dataset.id); openStory(s.id, 0); return { id: s.id, ix: !!s.interactive }; });
    if (!first.ix) bad(name, `the first tile (${first.id}) is not interactive`);
    await sleep(1500); let choices = 0, out = null;
    for (let n = 0; n < 400 && !out; n++) {
      const st = await p.evaluate(() => ({ end: !!document.querySelector('.screen .end'), pay: !!document.querySelector('.paywall'), opts: document.querySelectorAll('.screen .opt').length, taps: +localStorage.getItem('squeal:taps') }));
      if (st.end || st.pay) { out = st; break; }
      if (st.opts) { await sleep(700); await p.evaluate(k => { const o = [...document.querySelectorAll('.screen .opt')]; (k === 'first' ? o[0] : o[o.length - 1]).click(); }, pick); choices++; await sleep(1500); continue; }
      await p.evaluate(() => document.querySelector('.screen .foot')?.click()); await sleep(420); }
    if (!out?.end) bad(name, `${first.id}: the paywall came before any ending (${choices} choices made)`);
    else if (!choices) bad(name, `${first.id}: an ending with no choice on the way`);
    else notes.push(`${name}: ${first.id}, ending after ${choices} choices, ${out.taps} free taps left of 100`);
    t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });

  /* ---------- #177: reading on through the end of a part never wipes it ---------- */
  const nearEnd = (p, id, epi, left = 2) => p.evaluate(({ id, epi, left }) => { const s = STORIES.find(x => x.id === id); const pos = s.episodes.map(e => e.messages.length); pos[epi] = pos[epi] - left;
    localStorage.setItem('squeal:p:' + id, JSON.stringify({ ep: epi, pos, v: s.v })); openStory(id, epi); return pos; }, { id, epi, left });
  const state = (p, id) => p.evaluate(id => { const s = STORIES.find(x => x.id === id), scr = document.querySelector('#layer .screen'); return { pos: prog(s).pos, len: s.episodes.map(e => e.messages.length), ep: scr?._ep,
    shown: scr ? scr.querySelectorAll('.log:not(.log-ghost) .msg').length : -1, again: !!scr?.querySelector('#again'), low: scr?.querySelector('#foot')?.lastElementChild?.id }; }, id);
  for (const gap of [300, 600]) for (const epi of [0, 2]) {
    const name = `end of a part: tapping on every ${gap} ms (${epi === 2 ? 'last part' : 'part 1 of 3'})`;
    test(name, async () => { const t = await open(), { p } = t, id = 'the-crossroad';
      await nearEnd(p, id, epi); await sleep(1500);
      const c = await t.box('.screen .cont');                           // the reading finger: on "Tap to continue"
      let wiped = null, restarted = null;
      for (let k = 1; k <= 22; k++) { await t.tap(c.x, c.y, 30); await sleep(gap - 30);
        const st = await state(p, id);
        if (wiped == null && st.pos[epi] < st.len[epi] - 2) wiped = k;
        if (restarted == null && st.ep === epi && !st.again && st.shown < 5 && k > 3) restarted = k; }
      const st = await state(p, id);
      if (wiped != null) bad(name, `the part was wiped at tap ${wiped} (progress ${JSON.stringify(st.pos)} of ${JSON.stringify(st.len)})`);
      if (restarted != null) bad(name, `the part started over at tap ${restarted}`);
      if (epi === 2 && !st.again) bad(name, 'the end of the last part is no longer on screen');
      t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });
  }
  test('end of a part: "Next part" stands where "Tap to continue" stood, "Read again" above it', async () => { const name = 'end buttons';
    for (const size of [PHONES.iphone16, SMALL]) { const t = await open(size), { p } = t, id = 'the-crossroad';
      await nearEnd(p, id, 0, 1); await sleep(1500); const c = await t.box('.screen .cont'); await t.tap(c.x, c.y); await sleep(4500);
      const r = await p.evaluate(() => { const mid = el => { const g = document.createRange(); g.selectNodeContents(el); const q = g.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; };
        const a = document.querySelector('.screen #again'), n = document.querySelector('.screen #next'); return { again: mid(a), next: mid(n), aBottom: a.getBoundingClientRect().bottom, nTop: n.getBoundingClientRect().top }; });
      if (Math.abs(r.next.y - c.y) > .5 || Math.abs(r.next.x - c.x) > .5) bad(name, `${size.width}: "Next part" is ${(r.next.y - c.y).toFixed(1)} px off the place of "Tap to continue"`);
      if (r.aBottom > r.nTop) bad(name, `${size.width}: "Read again" is not above "Next part"`);
      await t.ctx.close(); } });
  test('end of the story: one calm tap on "Read again" starts over, and wipes nothing until you read on', async () => { const name = 'read again, calm', t = await open(), { p } = t, id = 'the-crossroad';
    await nearEnd(p, id, 2, 1); await sleep(1500); const c = await t.box('.screen .cont'); await t.tap(c.x, c.y); await sleep(4500);
    const a = await t.box('.screen #again');
    /* (research build R5, 2026-12-26: at the end of the last part the next story's card stands where "Tap to continue" stood
       — under the reading finger, guarded as "Read again" is — and "Read again" is a quiet word above it) */
    const nx = await p.evaluate(() => { const b = document.querySelector('.screen #nexts'), a = document.querySelector('.screen #again'); if (!b) return null; const q = b.getBoundingClientRect(); return { l: q.left, r: q.right, t: q.top, b: q.bottom, aB: a.getBoundingClientRect().bottom }; });
    if (nx) { if (c.x < nx.l || c.x > nx.r || c.y < nx.t || c.y > nx.b) bad(name, `the next story's card is not where "Tap to continue" stood (${JSON.stringify(nx)}, finger at ${c.x.toFixed(0)}, ${c.y.toFixed(0)})`);
      if (nx.aB > nx.t + .5) bad(name, '"Read again" is not above the next story'); }
    else if (Math.abs(a.y - c.y) > .5) bad(name, `"Read again" is ${(a.y - c.y).toFixed(1)} px off the place of "Tap to continue"`);
    await t.tap(a.x, a.y); await sleep(1800);
    let st = await state(p, id);
    if (st.again || st.shown > 3) bad(name, 'a calm tap on "Read again" did not start the story over: ' + JSON.stringify(st));
    if (st.pos.some((n, k) => n !== st.len[k])) bad(name, 'the progress was wiped at once: ' + JSON.stringify(st.pos));
    /* back and in again: still read to the end */
    await t.tapSel('#back'); await sleep(900); await p.evaluate(id => openStory(id), id); await sleep(1500); st = await state(p, id);
    if (!st.again || st.pos.some((n, k) => n !== st.len[k])) bad(name, 'after a mistaken "Read again" and back, the story is no longer read to its end: ' + JSON.stringify(st));
    /* on purpose: Read again, then really read on — now it counts */
    const a2 = await t.box('.screen #again'); await sleep(1300); await t.tap(a2.x, a2.y); await sleep(1500);
    for (let k = 0; k < 40; k++) { await t.tap(t.W / 2, t.H * .45); await sleep(700); if ((await p.evaluate(() => document.querySelectorAll('.screen .log .msg:not(.typing)').length)) >= 5) break; }
    await sleep(2500); st = await state(p, id);
    if (!(st.ep === 0 && st.pos[0] > 3 && st.pos[0] < st.len[0] && st.pos[1] === 0 && st.pos[2] === 0)) bad(name, 'reading on after "Read again" did not start the story anew: ' + JSON.stringify(st));
    t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });
  test('end buttons: "Read again" dimmed for 1.2 s, then full over 0.25 s; a calm tap after the lock works', async () => { const name = 'read again, dim and gap', t = await open(), { p } = t, id = 'the-crossroad';
    await nearEnd(p, id, 2, 1); await sleep(1500); const c = await t.box('.screen .cont'); await t.tap(c.x, c.y);
    await p.waitForSelector('.screen #again', { timeout: 8000 }); await sleep(500);
    const op = () => p.evaluate(() => +getComputedStyle(document.querySelector('.screen #again')).opacity);
    const o1 = await op(); if (Math.abs(o1 - .45) > .05) bad(name, `during the first 1.2 s "Read again" is not dimmed (opacity ${o1})`);
    const a = await t.box('.screen #again'); await t.tap(a.x, a.y); await sleep(100);
    if ((await state(p, id)).again === false) bad(name, 'a tap in the first 1.2 s was not ignored');
    await sleep(1400); const o2 = await op(); if (o2 < .99) bad(name, `after the lock "Read again" is not at full opacity (${o2})`);
    const tr = await p.evaluate(() => getComputedStyle(document.querySelector('.screen #again')).transitionDuration); if (tr !== '0.25s') bad(name, 'fade is not 0.25 s: ' + tr);
    await t.tap(a.x, a.y); await sleep(1800); const st = await state(p, id);   // one calm tap after the lock (the tap before it was > 0.8 s ago) works
    if (st.again || st.shown > 3) bad(name, 'a calm tap on "Read again" after the lock was swallowed: ' + JSON.stringify(st));
    t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });
  test('end of an interactive story: tapping on never starts it over', async () => { const name = 'interactive end, tapping on', t = await open(), { p } = t;
    /* the shortest way to an ending of Two Knocks: saved one message before the end */
    const ok = await p.evaluate(() => { const s = STORIES.find(x => x.id === 'two-knocks'), e = s.episodes[0]; const walk = (n, path) => { const N = e.nodes[n]; if (N.ending) return path; for (const c of N.choices || []) { const r = walk(c.next, [...path, c.next]); if (r) return r; } return null; };
      const path = walk(e.start, [e.start]); if (!path) return false; let n = 0; path.forEach((id, k) => { n += e.nodes[id].messages.length + (k ? 1 : 0); });
      localStorage.setItem('squeal:p:two-knocks', JSON.stringify({ ep: 0, pos: [n - 1], path, v: s.v })); openStory('two-knocks', 0); window.__n = n; return true; });
    if (!ok) return bad(name, 'no ending found');
    await sleep(1500); const c = await t.box('.screen .cont');
    let lost = null; for (let k = 1; k <= 20; k++) { await t.tap(c.x, c.y, 30); await sleep(570);
      const r = await p.evaluate(() => ({ p: JSON.parse(localStorage.getItem('squeal:p:two-knocks')), shown: document.querySelectorAll('.screen .log:not(.log-ghost) .msg').length, again: !!document.querySelector('.screen #again') }));
      if (lost == null && k > 12 && (!r.again || !r.p.path || r.p.path.length < 2)) lost = k + ': ' + JSON.stringify(r).slice(0, 200); }
    if (lost) bad(name, 'the ending was lost at tap ' + lost);
    t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });

  /* ---------- #178: jerks ---------- */
  test('glide: no late 1-px tick after a message has come in', async () => { const name = 'late tick', t = await open(PHONES.iphone16, { ls: { 'p:nobodys-home': { ep: 0, pos: [20, 0, 0] } } }), { p } = t;
    await p.evaluate(() => openStory('nobodys-home', 0)); await sleep(1500);
    let late = 0, n = 0, worst = '';
    for (let k = 0; k < 8; k++) {
      const m = await p.evaluate(() => new Promise(done => { const log = document.querySelector('.screen .log'), all = log.querySelectorAll('.msg'), ref = all[all.length - 3], t0 = performance.now(), out = []; let last = ref.getBoundingClientRect().top;
        const f = t => { const y = ref.getBoundingClientRect().top; if (Math.abs(y - last) > .01) out.push([t - t0, y - last]); last = y; if (t - t0 < 2600) requestAnimationFrame(f); else done(out); }; requestAnimationFrame(f); log.click(); }));
      /* each run of movement (a "typing…" bubble, then the message): its last step must follow the one before at once */
      for (let i = 1; i < m.length; i++) { const gap = m[i][0] - m[i - 1][0], ends = i === m.length - 1 || m[i + 1][0] - m[i][0] > 120;
        if (ends) { n++; if (gap > 28 && gap < 120 && Math.abs(m[i][1]) <= 1.01) { late++; worst = `${m[i][1].toFixed(0)} px, ${gap.toFixed(0)} ms after the move before it`; } } }
    }
    if (late) bad(name, `${late} of ${n} glides ended with a late tick (${worst})`);
    notes.push(`${name}: ${late} of ${n} glides ended with a late 1-px tick`);
    t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });
  test('random reel: moved by transform, rows ready before the pull, no layout shift', async () => { const name = 'reel';
    for (const size of [PHONES.iphone16, SMALL]) await twice(name, async () => { const t = await open(size, { throttle: 4 }), { p } = t, x = t.W / 2;
      await p.addScriptTag({ content: `window.__cls = 0; new PerformanceObserver(l => l.getEntries().forEach(e => { window.__cls += e.value; })).observe({ type: 'layout-shift' });` });
      await p.evaluate(() => document.getElementById('view').scrollTo(0, 1e6)); await sleep(1500);
      const rows0 = await p.evaluate(() => document.querySelectorAll('.rnd .strip .row').length);
      if (!rows0) bad(name, `${size.width}: the reel's rows are not made ahead of the pull`);
      /* Motion 6: a windowed reel — only the two rows the window can show are on the page (it held 225, all painted in the pull's first frame) */
      if (rows0 > 2) bad(name, `${size.width}: ${rows0} rows in the reel (the window shows two)`);
      await p.evaluate(() => { window.__f = []; let last = performance.now(); const f = t => { window.__f.push(t - last); last = t; if (window.__on) requestAnimationFrame(f); }; window.__on = true; requestAnimationFrame(f); window.__cls = 0; });
      await t.drag(x, t.H - 150, x, t.H - 330, 16, 16, false); await sleep(100);
      const r = await p.evaluate(() => { window.__on = false; const s = document.querySelector('.rnd .slot'); return { f: window.__f.slice(1), cls: window.__cls, top: getComputedStyle(s).top, tr: s.style.transform, on: !!document.querySelector('.rnd.on') }; });
      await t.T('touchEnd', []); await sleep(1200);
      if (!r.on) bad(name, `${size.width}: the reel did not come out`);
      if (r.cls > .001) bad(name, `${size.width}: layout shift ${r.cls.toFixed(3)} while pulling`);
      if (!/translateY/.test(r.tr) || r.top !== '0px') bad(name, `${size.width}: the reel is placed by layout (top ${r.top}), not moved by transform`);
      const max = Math.max(...r.f), slow = max > 50 ? `${size.width}: a frame of ${max.toFixed(0)} ms as the pull begins` : null;
      notes.push(`${name} ${size.width}: ${rows0} rows ready, layout shift ${r.cls.toFixed(3)}, longest frame ${max.toFixed(0)} ms (CPU 4x slower)`);
      t.errs.forEach(e => bad(name, e)); await t.ctx.close(); return slow; }); });
  /* #182: opened three times, each on a fresh page. The doodles are checked every time. The frame in which the chat is
     built (all its messages laid out: ~50 ms of work with the CPU 4x slower, doodles or not) is judged by the best of the
     three: on a shared test machine one opening in six takes 83–117 ms for no reason of the page's (the build before #178's
     fix and the one after it alike), while a build that really got slower is slower every time. The limit was 67 ms; since #214
     (the first chat of a launch laid out ahead, the messages far above added later) it is 50 — openings take 33 ms. */
  test('chat opens: doodles are drawn as they set off, not all in the first frame', async () => { const name = 'chat open', longest = [];
    for (let run = 0; run < 3; run++) { const t = await open(PHONES.iphone16, { throttle: 4, ls: { 'p:nobodys-home': { ep: 0, pos: [20, 10, 0] } } }), { p } = t;
      const r = await p.evaluate(() => new Promise(done => { const f = [], n = []; let last = 0, t0 = 0; const tick = t => { f.push(t - last); last = t; n.push(document.querySelectorAll('.wpfx .wpi').length); if (t - t0 < 2600) requestAnimationFrame(tick); else done({ f, first: n[0], most: Math.max(...n), end: n.at(-1), bg: getComputedStyle(document.querySelector('.screen .chat')).backgroundImage !== 'none' }); };
        /* (the chat is opened at the start of a frame, as a tap is handed to the page: opened at any moment of a frame, the same
           work showed as 50, 67 or 83 ms by where in the frame it happened to begin) */
        requestAnimationFrame(t => { last = t0 = t; requestAnimationFrame(tick); openStory('nobodys-home', 0); }); }));
      if (r.first > 8) bad(name, `${r.first} doodles built in the frame the chat opened`);
      if (r.most < 10) bad(name, `the doodles never flew in (${r.most})`);
      if (!r.bg || r.end) bad(name, `the wallpaper did not settle (pieces left ${r.end}, picture ${r.bg})`);
      const later = Math.max(...r.f.slice(1)); if (later > 67) bad(name, `a frame of ${later.toFixed(0)} ms while the doodles fly in (after the frame the chat opened in)`);
      longest.push(r.f[0]); if (run === 0) notes.push(`${name}: ${r.first} doodles in the first frame, ${r.most} flying at most, longest frame after the first ${later.toFixed(0)} ms`);
      t.errs.forEach(e => bad(name, e)); await t.ctx.close(); }
    const best = Math.min(...longest); if (best > 58) bad(name, `a frame of ${best.toFixed(0)} ms as the chat opens (the best of three openings: ${longest.map(x => x.toFixed(0)).join(', ')} ms)`);
    notes.push(`${name}: the frame the chat opens in, three openings: ${longest.map(x => x.toFixed(0)).join(', ')} ms (CPU 4x slower)`); });
  test('voice message: not an empty box while it grows', async () => { const name = 'voice box', t = await open(), { p } = t;
    const ok = await p.evaluate(() => { const s = STORIES.find(x => x.id === 'two-knocks'), e = s.episodes[0], k = e.nodes[e.start].messages.findIndex(m => m.voice); if (k < 1) return false;
      localStorage.setItem('squeal:p:two-knocks', JSON.stringify({ ep: 0, pos: [k], path: [e.start], v: s.v })); openStory('two-knocks', 0); return true; });
    if (!ok) return bad(name, 'no voice message found in Two Knocks');
    await sleep(1500);
    const r = await p.evaluate(() => new Promise(done => { const log = document.querySelector('.screen .log'), out = []; const t0 = performance.now(); let seen = null;
      const f = t => { const v = [...log.querySelectorAll('.msg')].at(-1); if (v && v.children.length && !v.classList.contains('typing')) { if (seen == null) seen = t; const w = v.querySelector(':scope > .mt'), a = v.getBoundingClientRect(), q = w?.getBoundingClientRect();
          out.push([t - seen, Math.max(...[...v.children].map(c => +getComputedStyle(c).opacity)), !q || Math.max(a.left - q.left, q.right - a.right, a.top - q.top, q.bottom - a.bottom) <= .5]); }   /* (chat round 2: what is seen in it — the recording bubble's mic fading out, or the voice message's own parts fading in) */
        if (t - t0 < 16000 && !(seen && t - seen > 400)) requestAnimationFrame(f); else done(out); }; requestAnimationFrame(f); log.click(); }));
    /* (BUGS 323: the parts wait until the growing frame holds all of them — never cut — so the frame may grow empty for a
       moment after the mic fades; never once it holds them, never over 0.15 s) */
    const em = r.filter(([ms, o]) => ms > 20 && o < .05), empty = em.filter(x => x[2]).length;
    if (!r.length) bad(name, 'the voice message never came');
    if (empty > 1) bad(name, `the bubble stood empty for ${empty} frames after its first, with room for its parts`);
    if (em.length > 9) bad(name, `the frame grew empty for ${em.length} frames (over 0.15 s)`);
    notes.push(`${name}: empty for ${empty} frames with room for its parts, ${em.length} while growing`);
    t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });

  /* ---------- #179: the menu ---------- */
  test('menu at 320 px: one size of words on all tiles, "Active" / "Not active" under Subscription, Russian one-letter words not left alone', async () => { const name = 'menu';
    const want = { en: ['Active', 'Not active'], de: ['Aktiv', 'Nicht aktiv'], fr: ['Actif', 'Non actif'], es: ['Activa', 'No activa'], ru: ['Активна', 'Не активна'] };
    for (const lang of Object.keys(want)) { const t = await open(SMALL, { lang }), { p } = t;
      await t.tapSel('#tab-menu'); await sleep(700);
      const read = () => p.evaluate(() => { const rows = [...document.querySelectorAll('.m-row')]; const v = k => rows.find(r => r.dataset.m === k).querySelector('.m-v'), cs = el => getComputedStyle(el);
        return { sizes: rows.map(r => cs(r.querySelector('.m-t')).fontSize), sub: v('sub').textContent, subCss: [cs(v('sub')).fontSize, cs(v('sub')).color, cs(v('sub')).lineHeight].join(' '), langCss: [cs(v('lang')).fontSize, cs(v('lang')).color, cs(v('lang')).lineHeight].join(' '),
          wide: rows.filter(r => r.querySelector('.m-t').scrollWidth > r.querySelector('.m-t').clientWidth + .5).length,
          lone: rows.flatMap(r => [...r.querySelectorAll('.m-t .w')].map(w => w.textContent)).filter(w => /^[а-яё]$/i.test(w)), broken: rows.flatMap(r => [...r.querySelectorAll('.m-t .w')].filter(w => w.getClientRects().length !== 1).map(w => w.textContent)) }; });
      let r = await read();
      if (new Set(r.sizes).size !== 1) bad(name, `${lang}: the tiles' words are of different sizes: ${r.sizes.join(', ')}`);
      if (r.wide || r.broken.length) bad(name, `${lang}: words do not fit (${r.wide} tiles too wide, broken: ${r.broken.join(', ')})`);
      if (r.sub !== want[lang][0]) bad(name, `${lang}: under Subscription "${r.sub}", expected "${want[lang][0]}"`);
      if (r.subCss !== r.langCss || !r.subCss.startsWith('13px')) bad(name, `${lang}: the status line (${r.subCss}) does not look like the language line (${r.langCss})`);
      if (r.lone.length) bad(name, `${lang}: a one-letter word can be left alone at the end of a line: "${r.lone.join('", "')}"`);
      await t.tapSel('.m-row[data-m="sub"]'); await sleep(500); r = await read();
      if (r.sub !== want[lang][1]) bad(name, `${lang}: subscription off, under it "${r.sub}", expected "${want[lang][1]}"`);
      if (lang === 'ru' || lang === 'de') notes.push(`${name} ${lang} at 320: words ${r.sizes[0]} on all five tiles`);
      t.errs.forEach(e => bad(name, e)); await t.ctx.close(); } });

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

  /* ---------- #212–#215 (2026-12-19): long frames with the CPU 4x slower, 43–47 stories ---------- */
  /* every frame from a moment that starts at the beginning of a frame (as a tap is handed to the page) */
  /* frames come in steps of 16.7 ms and each one is a little off, so "two frames (33 ms) at most" is checked as > 40 and
     "three frames (50 ms)" as > 58 — a frame of 33.4 ms is still two frames */
  const FRAMES = ([code, ms]) => new Promise(done => { const f = []; let last = 0, t0 = 0;
    const tick = t => { f.push(t - last); last = t; if (t - t0 < ms) requestAnimationFrame(tick); else done(f); };
    requestAnimationFrame(t => { last = t0 = t; requestAnimationFrame(tick); (0, eval)(code); }); });
  /* #212: back to Stories — only the cards that can be on the screen are made in the tap's frame, the rest come in the next
     frames, ten at a time, in order; the reel's rows are made in pieces in idle moments (#215) */
  test('tab home: the tap\'s frame, the cards added after it, the reel made in pieces (CPU 4x slower)', () => twice('tab home', async () => { const name = 'tab home';
    const t = await open(PHONES.iphone16, { throttle: 4 }), { p } = t; let slow = null;
    await p.evaluate(() => document.getElementById('tab-fav').click()); await sleep(1200);
    await p.evaluate(() => { window.__cls = 0; new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: 'layout-shift' }); });
    /* #262: the cards below the screen sleep while the tab is away and are woken a few at a time after the fade (the phone
       used to wake two screens of them in the frame after the tap); every card in sight is awake at once */
    const f = await timed(() => p.evaluate(FRAMES, ["document.getElementById('tab-home').click(); window.__sl = [...document.querySelectorAll('#grid .tile')].map(t => [t.style.contentVisibility === 'hidden', t.getBoundingClientRect().top < innerHeight])", 2600]));
    const sl = await p.evaluate(() => ({ asleep: __sl.filter(x => x[0]).length, seenAsleep: __sl.filter(x => x[0] && x[1]).length, below: __sl.filter(x => !x[1]).length, still: document.querySelectorAll('#grid .tile[style*="content-visibility"]').length }));
    if (sl.seenAsleep) bad(name, `${sl.seenAsleep} cards in sight are still asleep in the tap's frame`);
    if (sl.asleep < sl.below - 2) bad(name, `only ${sl.asleep} of the ${sl.below} cards below the screen sleep when the tab comes back (the phone wakes the nearest in the next frame)`);
    if (sl.still) bad(name, `${sl.still} cards are still asleep 2.6 s after the tab came back`);
    const r = await p.evaluate(() => { const want = STORIES.filter(s => genre === 'all' || s.genre === genre).map(s => s.id);
      return { ids: [...document.querySelectorAll('#grid .tile')].map(t => t.dataset.id).join(), want: want.join(), n: want.length, cls: window.__cls,
        rows: document.querySelectorAll('.rnd .strip .row').length, hint: document.getElementById('pull-hint').getBoundingClientRect().top > innerHeight }; });
    if (r.ids !== r.want) bad(name, `the cards are not all there in order after 2.6 s (${r.ids.split(',').length} of ${r.n})`);
    if (r.rows !== 2) bad(name, `the reel has ${r.rows} rows on the page, not the window's 2 (Motion 6)`);
    if (r.cls > .001) bad(name, `layout shift ${r.cls.toFixed(3)}`);
    const first = f[0], later = Math.max(...f.slice(1));
    /* (#212: was 67–83 ms with 43 stories; the reel's rows, made in one piece, took a 50–67 ms frame about a second later) */
    if (first > 58) slow = `the tap's frame ${first.toFixed(0)} ms`; else if (later > 40) slow = `a frame of ${later.toFixed(0)} ms after the tap`;
    notes.push(`${name}: the tap's frame ${first.toFixed(0)} ms, longest after it ${later.toFixed(0)} ms, ${r.n} cards (CPU 4x slower)`);
    t.errs.forEach(e => bad(name, e)); await t.ctx.close(); return slow; }));
  /* #262: a kept Stories tab touched or scrolled before its sleeping cards are woken: all of them wake at once */
  test('tab home, scrolled at once: every card is awake', async () => { const name = 'tab home, scrolled at once';
    const t = await open(PHONES.iphone16), { p } = t;
    await p.evaluate(() => document.getElementById('tab-fav').click()); await sleep(1200);
    await p.evaluate(() => document.getElementById('tab-home').click());
    const n0 = await p.evaluate(() => document.querySelectorAll('#grid .tile[style*="content-visibility"]').length);
    await t.drag(t.W / 2, t.H - 200, t.W / 2, 200, 6, 16); await sleep(60);
    const r = await p.evaluate(() => { const v = document.getElementById('view'); return { asleep: document.querySelectorAll('#grid .tile[style*="content-visibility"]').length, y: v.scrollTop,
      empty: [...document.querySelectorAll('#grid .tile')].filter(x => { const q = x.getBoundingClientRect(); return q.bottom > 0 && q.top < innerHeight && !x.querySelector('b')?.getBoundingClientRect().height; }).length }; });
    if (!n0) bad(name, 'no card was asleep when the tab came back — nothing was tested');
    if (r.asleep) bad(name, `${r.asleep} cards are still asleep after the page was scrolled`);
    if (r.empty) bad(name, `${r.empty} cards in sight show nothing after the scroll`);
    if (r.y < 100) bad(name, `the page did not scroll (${r.y} px)`);
    t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });
  /* #262: the home page left alone. The slider's time line was written 60 times a second in hundredths of a pixel, and
     every frame the page was laid out and repainted for it (186 layouts in 3 s; with the CPU 4x slower the page at rest
     kept the phone busy 60 % of the time). Written a screen pixel at a time: 50. */
  test('home at rest: the page is not laid out every frame', async () => { const name = 'home at rest';
    const t = await open(PHONES.iphone16, { throttle: 4 }), { p, cdp } = t; await cdp.send('Performance.enable'); await sleep(800);
    const met = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value]));
    const w0 = await p.evaluate(() => parseFloat(document.querySelector('.dots .worm b').style.width) || 0), m0 = await met(); await sleep(3000); const m1 = await met();
    const w = await p.evaluate(() => ({ w: document.querySelector('.dots .worm b').style.width, dpr: devicePixelRatio }));
    const lay = m1.LayoutCount - m0.LayoutCount, busy = (m1.TaskDuration - m0.TaskDuration) * 1000;
    if (lay > 100) bad(name, `${lay} layouts in 3 s with nothing happening (the slider's line alone needs about 35)`);
    if (Math.abs(parseFloat(w.w) * w.dpr - Math.round(parseFloat(w.w) * w.dpr)) > .01) bad(name, `the slider's line is ${w.w} wide — not whole screen pixels`);
    if (parseFloat(w.w) === w0) bad(name, `the slider's line does not move (${w.w} for 3 s)`);
    notes.push(`${name}: ${lay} layouts in 3 s, the phone busy ${busy.toFixed(0)} ms of 3000 (CPU 4x slower)`);
    t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });
  /* #213: a story page comes up in one frame of at most 33 ms */
  test('page up: the story page grows in frames of 33 ms at most (CPU 4x slower)', () => twice('page up', async () => { const name = 'page up';
    const t = await open(PHONES.iphone16, { throttle: 4 }), { p } = t;
    const f = await timed(() => p.evaluate(FRAMES, ["preview('nobodys-home')", 1200])), max = Math.max(...f);
    notes.push(`${name}: longest frame ${max.toFixed(0)} ms (CPU 4x slower)`);
    t.errs.forEach(e => bad(name, e)); await t.ctx.close(); return max > 40 ? `a frame of ${max.toFixed(0)} ms (was 50)` : null; }));
  /* #214: a long conversation read before (Under the Wrong Hands, 150 of 156 read): the frame it opens in, and the messages far
     above added in the frames after it without anything on the screen moving */
  test('long chat opens: its end first, the rest added above without a move (CPU 4x slower)', () => twice('long chat', async () => { const name = 'long chat';
    const t = await open(PHONES.iphone16, { throttle: 4, ls: { 'p:under-wrong-hands': { ep: 0, pos: [150] } } }), { p } = t;
    const r = await timed(() => p.evaluate(() => new Promise(done => { const f = [], ys = []; let last = 0, t0 = 0, log, el, made = 0;
      const tick = t => { f.push(t - last); last = t; ys.push(el.getBoundingClientRect().top); if (t - t0 < 1500) requestAnimationFrame(tick);
        else done({ f, ys, made, runs: [...log.querySelectorAll('.msg')].filter((x, k, a) => { const up = a[k - 1], same = !!up && up._run != null && up._run === x._run && up.nextElementSibling === x;
            return same !== x.classList.contains('joined') || (same && !up.classList.contains('more')) || (!same && !x.classList.contains('lead') && up); }).length, later: log.querySelectorAll('.later').length, n: log.querySelectorAll('.msg, .sys').length, bottom: log.scrollHeight - log.clientHeight - log.scrollTop }); };
      requestAnimationFrame(t => { last = t0 = t; openStory('under-wrong-hands', 0); log = document.getElementById('log'); el = log.lastElementChild; made = log.querySelectorAll('.msg, .sys').length; requestAnimationFrame(tick); }); })));
    const drift = Math.max(...r.ys) - Math.min(...r.ys), first = r.f[0], later = Math.max(...r.f.slice(1));
    /* #260: the messages far above the screen are not even made in the frame the chat opens in (all 150 were) */
    if (r.made > 45) bad(name, `${r.made} messages are made in the frame the chat opens in (two screens of them are enough)`);
    if (r.runs) bad(name, `${r.runs} bubbles do not join the one above as they should (same sender in a row: one run)`);
    if (r.later || r.n < 150) bad(name, `not every message read is there after 1.5 s (${r.n}, ${r.later} still to come)`);
    if (drift > 1.01) bad(name, `the last message moved ${drift.toFixed(1)} px while the ones above it came in`);
    if (r.bottom > 2) bad(name, `the conversation is not at its end (${r.bottom.toFixed(0)} px short)`);
    notes.push(`${name}: the frame it opens in ${first.toFixed(0)} ms, longest after it ${later.toFixed(0)} ms, the last message moved ${drift.toFixed(1)} px (CPU 4x slower)`);
    t.errs.forEach(e => bad(name, e)); await t.ctx.close();
    return first > 58 ? `the frame it opens in ${first.toFixed(0)} ms (was 67)` : later > 40 ? `a frame of ${later.toFixed(0)} ms after it opened` : null; }));

  /* #240 (#217): a cover that did not come never shows the broken-picture icon; when the network is back it comes once more */
  test('broken cover: no broken-picture icon, the card keeps its colour; back when the network returns', async () => { const name = 'broken cover';
    for (const size of [PHONES.iphone16, SMALL]) { const ctx = await phone(b, size), p = await ctx.newPage(), errs = watch(p); let down = true;
      await p.route(/covers\/.*\.(png|jpe?g|webp|avif)(\?|$)/, r => down ? r.abort() : r.continue());
      await p.goto(url); await sleep(1500);
      const shown = () => p.evaluate(() => [...document.querySelectorAll('img')].filter(i => { const r = i.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight && getComputedStyle(i).visibility !== 'hidden'; })
        .map(i => ({ src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0, op: +getComputedStyle(i).opacity })));
      const home = await shown(), brokeHome = home.filter(i => !i.ok && i.op > 0);
      if (brokeHome.length) bad(name, `${size.width}: home shows ${brokeHome.length} broken pictures (${brokeHome[0].src})`);
      const tint = await p.evaluate(() => getComputedStyle(document.querySelector('#grid .tile') || document.body).backgroundColor);
      if (/rgba\(0, 0, 0, 0\)/.test(tint)) bad(name, `${size.width}: a tile has no colour of its own under the missing cover`);
      await p.evaluate(() => preview(STORIES[0].id)); await sleep(900);
      const page = await shown(), brokePage = page.filter(i => !i.ok && i.op > 0);
      if (brokePage.length) bad(name, `${size.width}: the story page shows a broken picture (${brokePage[0].src})`);
      down = false; await ctx.setOffline(true); await sleep(100); await ctx.setOffline(false); await sleep(2500);
      const back = await p.evaluate(() => [...document.querySelectorAll('.sheet img.cover, #grid img.cover')].filter(i => { const r = i.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight; }).map(i => i.complete && i.naturalWidth > 0));
      if (!back.length || back.some(v => !v)) bad(name, `${size.width}: after the network came back ${back.filter(v => !v).length} of ${back.length} covers on screen still missing`);
      errs.filter(e => !/ERR_FAILED|Failed to load resource/.test(e)).forEach(e => bad(name, e)); await ctx.close(); } });

  /* #241 (#218): the phone turned to landscape and back — the chat stands at its end, the last message above the panel.
     Safari has no scroll anchoring (Chrome has, and hid the bug): the test turns it off to read like Safari, and also runs as is */
  for (const anchor of ['none', 'auto']) test(`turned phone: the chat stays at its end (scroll anchoring ${anchor})`, async () => { const name = `turned phone, anchoring ${anchor}`;
    for (const size of [SMALL, { width: 430, height: 932 }]) { const t = await open(size, { ls: { 'p:under-wrong-hands': { ep: 0, pos: [120] } } }), { p } = t;
      await p.evaluate(a => { const s = document.createElement('style'); s.textContent = `.log { overflow-anchor: ${a} !important; }`; document.head.append(s); openStory('under-wrong-hands', 0); }, anchor); await sleep(1500);
      const where = () => p.evaluate(() => { const scr = [...document.querySelectorAll('#layer .screen')].pop(), log = scr.querySelector('.log:not(.log-ghost)'), foot = scr.querySelector('#foot') || scr.querySelector('.foot');
        const ms = [...log.querySelectorAll(':scope > .msg')], last = ms[ms.length - 1].getBoundingClientRect(), lr = log.getBoundingClientRect();
        return { off: Math.round(log.scrollHeight - log.clientHeight - log.scrollTop), under: Math.round(last.bottom - Math.min(lr.bottom, foot ? foot.getBoundingClientRect().top : 1e9)), above: Math.round(lr.top - last.top) }; });
      const w0 = await where(); if (w0.off > 8) bad(name, `${size.width}: the chat did not open at its end (${w0.off} px)`);
      for (const k of [0, 1]) {
        await p.setViewportSize({ width: size.height, height: size.width }); await sleep(500);
        const l = await where(); if (l.off > 8 || l.under > 2) bad(name, `${size.width}, turn ${k + 1}, landscape: ${l.off} px from the end, last message ${l.under} px under the panel`);
        await p.setViewportSize(size); await sleep(500);
        const q = await where(); if (q.off > 8 || q.under > 2) bad(name, `${size.width}, turn ${k + 1}, back upright: ${q.off} px from the end, last message ${q.under} px under the panel`);
      }
      t.errs.forEach(e => bad(name, e)); await t.ctx.close(); } });

  /* #253 (the critic's longread.js, Chrome 320 px, Tell the Bees, the phone turned at tap 60: "at tap 100, with two answers,
     the chat is 46-60 px above its end"). Not a place the chat stays in: it is the chat's own glide while the two answers
     take their place (#250) — the test looked 0.9 s after a tap, in the middle of it; the turn only shifted its taps so
     that tap 100 fell there. Held here: with the phone turned before, and without, the answers come in the same way — the
     chat is at its end 0.6 s after they appear and stays there, the last answer above the panel. */
  test('turned phone, then answers: the chat glides to its end as the answers come in, turned or not (320 px)', async () => { const name = 'turned phone, then answers', took = [];
    for (const turn of [true, false]) { const t = await open(SMALL), { p } = t;
      await p.evaluate(() => { const s = STORIES.find(x => x.id === 'tell-the-bees'), e = s.episodes[0];
        localStorage.setItem('squeal:p:tell-the-bees', JSON.stringify({ ep: 0, pos: [e.nodes[e.start].messages.length - 1], path: [e.start], v: s.v })); openStory('tell-the-bees', 0); }); await sleep(1500);
      if (turn) { await p.setViewportSize({ width: SMALL.height, height: SMALL.width }); await sleep(500); await p.setViewportSize(SMALL); await sleep(500); }
      await p.evaluate(() => { window.__g = []; const scr = [...document.querySelectorAll('#layer .screen')].pop(), log = scr.querySelector('.log:not(.log-ghost)'); let t0 = 0;
        const f = t => { const n = scr.querySelectorAll('.opt').length; if (n && !t0) t0 = t; if (t0) __g.push([Math.round(t - t0), Math.round(log.scrollHeight - log.clientHeight - log.scrollTop)]);
          if (!t0 || t - t0 < 1500) requestAnimationFrame(f); }; requestAnimationFrame(f); });
      await t.tap(t.W / 2, t.H * .45); await sleep(4500);
      const r = await p.evaluate(() => { const scr = [...document.querySelectorAll('#layer .screen')].pop(), log = scr.querySelector('.log:not(.log-ghost)'), foot = scr.querySelector('.foot'), o = [...scr.querySelectorAll('.opt')];
        return { g: __g, opts: o.length, under: o.length ? Math.round(o[o.length - 1].getBoundingClientRect().bottom - (foot ? foot.getBoundingClientRect().top : innerHeight)) : null, strut: log.querySelector(':scope > .strut')?.offsetHeight || 0 }; });
      const where = turn ? 'turned' : 'not turned';
      if (r.opts < 2 || !r.g.length) { bad(name, `${where}: the answers did not come (${r.opts})`); await t.ctx.close(); continue; }
      const late = r.g.filter(x => x[0] > 600 && x[1] > 2), settle = (r.g.filter(x => x[1] > 2).pop() || [0])[0];
      if (late.length) bad(name, `${where}: ${late[0][1]} px from its end ${late[0][0]} ms after the answers appeared (and ${late[late.length - 1][1]} px at ${late[late.length - 1][0]} ms)`);
      if (r.under > 0) bad(name, `${where}: the last answer is ${r.under} px under the panel`);
      took.push(settle); notes.push(`${name}: ${where} — at its end ${settle} ms after the answers appear (from ${Math.max(...r.g.map(x => x[1]))} px), last answer ${-r.under} px above the panel`);
      t.errs.forEach(e => bad(name, e)); await t.ctx.close(); }
    if (took.length === 2 && Math.abs(took[0] - took[1]) > 200) bad(name, `turned, the chat reaches its end in ${took[0]} ms; not turned, in ${took[1]} ms`); });

  /* #242: the Menu's languages — calm taps 0.76 s apart always land (4 of 8 were lost); a double tap still picks nothing */
  test('menu languages: calm taps 0.76 s apart always work, a double tap picks nothing', async () => { const name = 'menu languages';
    const t = await open(PHONES.iphone16), { p } = t;
    await t.tapSel('#tab-menu'); await sleep(700);
    const langs = ['de', 'fr', 'es', 'ru', 'en', 'de', 'ru', 'en'], lost = [];
    for (const L of langs) { await t.tapSel('[data-m="lang"]'); await sleep(760); const ok = await t.tapSel(`[data-m="l:${L}"]`); await sleep(760);
      const cur = await p.evaluate(() => LANG); if (!ok || cur !== L) lost.push(`${L}: got ${cur}${ok ? '' : ' (row not found)'}`); }
    if (lost.length) bad(name, `${lost.length} of ${langs.length} picks lost — ${lost.join('; ')}`);
    /* a double tap on "Language": its second tap lands on the language row that fades in at the same place */
    for (const gap of [150, 300, 450]) { await sleep(900); const lang0 = await p.evaluate(() => LANG), r = await t.box('[data-m="lang"]');
      await t.tap(r.x, r.y); await sleep(gap); await t.tap(r.x, r.y); await sleep(900);
      const st = await p.evaluate(() => ({ lang: LANG, list: !!document.querySelector('[data-m^="l:"]') }));
      if (st.lang !== lang0) bad(name, `a double tap (${gap} ms) picked a language: ${lang0} → ${st.lang}`);
      if (!st.list) bad(name, `a double tap (${gap} ms) did not leave the language list open`);
      await t.tapSel('#m-back'); await sleep(900);
      if (await p.evaluate(() => !!document.querySelector('[data-m^="l:"]'))) { await t.drag(40, 400, 300, 400, 10, 16); await sleep(900); } }
    t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });

  /* #243 (#207 leftovers): the Russian letters come early, so the first Menu lets go of no kept tab: Stories after it is
     the kept home page, shown in one short frame (was rebuilt: 75-84 ms with the CPU 4x slower) */
  test('first Menu keeps the home page: Stories after it in a short frame (CPU 4x slower)', () => twice('first menu', async () => { const name = 'first menu';
    const t = await open(PHONES.iphone16, { throttle: 4 }), { p } = t; await sleep(2500);
    const ru = await p.evaluate(() => { const st = []; document.fonts.forEach(f => { if (/U\+400-45F/i.test(f.unicodeRange)) st.push(f.status); }); return st; });
    if (ru.length && ru.some(x => x === 'unloaded')) bad(name, `4 s after start the Russian letters are not asked for yet (${ru.join(',')})`);
    await p.evaluate(() => { document.getElementById('view')._mark = 1; document.getElementById('tab-menu').click(); }); await sleep(1500);
    const f = await timed(() => p.evaluate(FRAMES, ["document.getElementById('tab-home').click()", 900]));
    const same = await p.evaluate(() => document.getElementById('view')._mark === 1);
    if (!same) bad(name, 'the home page was built anew after the first Menu (not kept)');
    const first = f[0], later = Math.max(...f.slice(1));
    notes.push(`${name}: Stories after the first Menu — the tap's frame ${first.toFixed(0)} ms, longest after it ${later.toFixed(0)} ms (CPU 4x slower)`);
    t.errs.forEach(e => bad(name, e)); await t.ctx.close(); return first > 50 || later > 50 ? `a frame of ${Math.max(first, later).toFixed(0)} ms (was 75-84)` : null; }));

  /* #259: the first visit to Search on a large iPhone (430 px), CPU 4x slower — 67–100 ms frames. In the tap's frame only
     the rows that can be on the screen are made (the rest in the next frames, in order, nothing moving), every cover is
     measured once (was twice). The frame itself is timed too, but this machine's own noise is ±30 ms there, so its limit
     is loose (100 ms twice in a row fails); the layouts and restylings of the first two frames are only noted. */
  test('first Search: only the rows on screen in the tap\'s frame, covers measured once (430 px, CPU 4x slower)', () => twice('first search', async () => { const name = 'first search';
    const t = await open({ width: 430, height: 932 }, { throttle: 4 }), { p, cdp } = t; await cdp.send('Performance.enable');
    await p.evaluate(() => { window.__m = new Map(); const was = window.measureCover; window.measureCover = im => { if (im.closest('#results')) __m.set(im, (__m.get(im) || 0) + 1); return was(im); };
      window.__cls = 0; new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: 'layout-shift' }); });
    const counts = async () => { const m = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value])); return [m.LayoutCount, m.RecalcStyleCount]; };
    const c0 = await counts();
    /* the tap, and what stands on the page when its frame is drawn */
    const at = await p.evaluate(() => new Promise(done => requestAnimationFrame(() => { document.getElementById('tab-search').click();
      const rows = () => [...document.querySelectorAll('#results .item')], n0 = rows().length;
      requestAnimationFrame(() => { const r = rows(); done({ n0, n1: r.length, shown: r.filter(x => x.getBoundingClientRect().top < innerHeight).length, top: r[0]?.getBoundingClientRect().top, bottom: document.getElementById('results').getBoundingClientRect().bottom }); }); })));
    const c1 = await counts(); await sleep(900);
    const end = await p.evaluate(() => { const r = [...document.querySelectorAll('#results .item')]; return { ids: r.map(x => x.dataset.id).join(), want: STORIES.filter(s => fearOf(s) === fearLevel).map(s => s.id).join(),
      top: r[0]?.getBoundingClientRect().top, cls: window.__cls, twice: [...__m.values()].filter(n => n > 1).length, never: r.filter(x => { const im = x.querySelector('img.cover[data-safe]'); return im && im.complete && im.naturalWidth && !im._put; }).length,
      minH: document.querySelector('#results .list').style.minHeight, area: document.getElementById('results').clientHeight - 24 + 1 }; });
    const all = end.want.split(',').length;
    if (at.n0 >= all) bad(name, `all ${all} rows of the list are made in the tap's frame (${at.shown} can be seen)`);
    else if (at.n0 < at.shown || at.n0 > at.shown + 4) bad(name, `${at.n0} rows made in the tap's frame, ${at.shown} are on the screen`);
    if (end.ids !== end.want) bad(name, `0.9 s later the list is not whole and in order (${end.ids.split(',').length} of ${all} rows)`);
    if (Math.abs(end.top - at.top) > .5 || end.cls > .001) bad(name, `the list moved while its rows were added (first row ${at.top} → ${end.top}, layout shift ${end.cls.toFixed(3)})`);
    if (end.twice) bad(name, `${end.twice} covers were measured more than once`);
    if (end.never) bad(name, `${end.never} covers were never placed`);
    if (end.minHeight !== undefined || end.minH !== end.area + 'px') bad(name, `the list's springy height is ${end.minH || 'not set'}, the area is ${end.area}px`);
    const lay = c1[0] - c0[0], sty = c1[1] - c0[1];
    await t.ctx.close();
    /* the frame itself, on a fresh page */
    const u = await open({ width: 430, height: 932 }, { throttle: 4 });
    const f = await timed(() => u.p.evaluate(FRAMES, ["document.getElementById('tab-search').click()", 900]));
    notes.push(`${name}: the tap's frame ${f[0].toFixed(0)} ms, longest after it ${Math.max(...f.slice(1)).toFixed(0)} ms; ${at.n0} of ${all} rows in it; ${lay} layouts, ${sty} restylings in the first two frames (CPU 4x slower)`);
    u.errs.forEach(e => bad(name, e)); t.errs.forEach(e => bad(name, e)); await u.ctx.close();
    return f[0] > 92 ? `the tap's frame ${f[0].toFixed(0)} ms` : Math.max(...f.slice(1)) > 58 ? `a frame of ${Math.max(...f.slice(1)).toFixed(0)} ms after the tap` : null; }));

  /* #258 (#252): only the language the app speaks is held in memory. All 75 stories in all 5 languages used to be live
     objects (8 MB after a full clean-up; now under 4), and the browser's own full clean-up of memory — it comes a few
     seconds after the start, in the middle of whatever the reader is doing — took a frame of 100-130 ms with the CPU 4x
     slower. Changing the language must still work everywhere: the stories, the favourites, what was read, the search by
     the English title — and the language left behind is let go. (The limit is for today's 75 stories: about 1.2 MB of
     text a language. Many more stories — raise it.) */
  test('one language in memory: the others are read only when picked, and let go after', async () => { const name = 'one language in memory';
    const t = await open(PHONES.iphone16, { ls: { favs: ['two-knocks'], 'p:nobodys-home': { ep: 0, pos: [20, 0, 0] } } }), { p, cdp } = t;
    await cdp.send('HeapProfiler.enable'); await cdp.send('Performance.enable');
    const heap = async () => { await cdp.send('HeapProfiler.collectGarbage'); return (await cdp.send('Performance.getMetrics')).metrics.find(x => x.name === 'JSHeapUsedSize').value / 1048576; };
    const state = () => p.evaluate(() => ({ lang: LANG, n: STORIES.length, ids: STORIES.map(s => s.id).join(), title: STORIES.find(s => s.id === 'nobodys-home').description,
      pos: prog(STORIES.find(s => s.id === 'nobodys-home')).pos[0], fav: favs().join(), found: searchStories('Two Knocks').map(s => s.id)[0], langs: Object.keys(STORIES_ALL).join() }));
    const pick = async L => { await t.tapSel('[data-m="lang"]'); await sleep(760); await t.tapSel(`[data-m="l:${L}"]`); await sleep(760); await t.tapSel('#m-back'); await sleep(700); };
    const en = await state(), h0 = await heap();
    if (h0 > 5.5) bad(name, `${h0.toFixed(1)} MB of live objects after a full clean-up (one language is under 4; all five were 8)`);
    if (en.langs !== 'en,de,fr,es,ru') bad(name, `the languages in the page: ${en.langs}`);
    await t.tapSel('#tab-menu'); await sleep(700);
    for (const L of ['de', 'ru']) { await pick(L); const s = await state();
      if (s.lang !== L) { bad(name, `${L}: the language is ${s.lang}`); continue; }
      if (s.n !== en.n || s.ids !== en.ids) bad(name, `${L}: ${s.n} stories, or not in the English order (English: ${en.n})`);
      if (s.title === en.title) bad(name, `${L}: the story's description is still the English one`);
      if (s.pos !== 20) bad(name, `${L}: the place in the story is lost (${s.pos}, was 20)`);
      if (s.fav !== 'two-knocks') bad(name, `${L}: favourites are ${s.fav}`);
      if (s.found !== 'two-knocks') bad(name, `${L}: the search by the English title found ${s.found}`);
      await t.tapSel('#tab-fav'); await sleep(600);
      const shown = await p.evaluate(() => { const el = document.querySelector('#view [data-id="two-knocks"]'); return el ? el.textContent.includes(STORIES.find(s => s.id === 'two-knocks').title) : null; });
      if (!shown) bad(name, `${L}: Favourites ${shown === null ? 'does not show the story' : 'shows it under another language\'s title'}`);
      await t.tapSel('#tab-home'); await sleep(600);
      const tiles = await p.evaluate(() => { const el = document.querySelector('#grid .tile'), s = STORIES.find(x => x.id === el.dataset.id); return el.textContent.includes(s.title); });
      if (!tiles) bad(name, `${L}: the first card on Stories has another language's title`);
      await t.tapSel('#tab-menu'); await sleep(700); }
    await pick('en'); await t.tapSel('#tab-home'); await sleep(600); const back = await state(), h1 = await heap();
    if (back.title !== en.title || back.ids !== en.ids || back.pos !== 20) bad(name, 'back in English: the stories are not the ones it started with');
    if (h1 > h0 + 1.2) bad(name, `after German, Russian and English again ${h1.toFixed(1)} MB are held (${h0.toFixed(1)} at the start): a language left behind is not let go`);
    t.errs.forEach(e => bad(name, e)); await t.ctx.close(); });

  /* #313 (2026-12-26, Pavel on the published page): the host's `img { max-width: 100% }` squeezed every cover placed wider
     than its frame into a strip at the frame's left ("the picture sits in a corner"). Every story's page, at 393 and 320:
     the cover is drawn at the size it was given and its photo (or, when the photo is shrunk to show its safe part, the
     blurred backdrop with the photo across the width's middle) covers the whole cover box; and every cover on Home is
     drawn as wide as it was placed. */
  test('cover fills: every story page and Home tile, with the host image rule', async () => { const name = 'cover fills';
    for (const size of [PHONES.iphone16, SMALL]) { const t = await open(size);
      const home = await t.p.evaluate(async () => { document.getElementById('view').scrollTo(0, 1e5); await new Promise(r => setTimeout(r, 1500));
        return [...document.querySelectorAll('img.cover')].filter(i => i.style.width && i.getBoundingClientRect().width > 0 && Math.abs(parseFloat(i.style.width) - i.getBoundingClientRect().width) > 2)
          .map(i => `${i.parentElement.dataset.id || i.parentElement.className}: ${Math.round(i.getBoundingClientRect().width)} of ${Math.round(parseFloat(i.style.width))} px`); });
      if (home.length) bad(name, `${size.width}px Home: ${home.length} covers drawn narrower than placed (${home.slice(0, 4).join('; ')})`);
      const ids = await t.p.evaluate(() => STORIES.filter(s => s.cover).map(s => s.id)), wrong = [];
      for (const id of ids) {
        const m = await t.p.evaluate(async id => { preview(id); await new Promise(r => setTimeout(r, 450));
          const sh = liveSheet(), box = sh?.querySelector('.pv-cover'), im = box?.querySelector('img.cover'); if (!im) return 'no page or cover';
          if (!im.naturalWidth) await new Promise(r => im.addEventListener('load', r, { once: true }));
          await new Promise(r => setTimeout(r, 120));
          const B = box.getBoundingClientRect(), I = im.getBoundingClientRect(), bg = box.querySelector('img.cover-bg:not([hidden])'), G = bg?.getBoundingClientRect();
          const covers = R => R && R.left <= B.left + 1 && R.top <= B.top + 1 && R.right >= B.right - 1 && R.bottom >= B.bottom - 1;
          const out = !im.style.width ? 'never placed' : Math.abs(I.width - parseFloat(im.style.width)) > 2 ? `drawn ${Math.round(I.width)} px wide, placed ${Math.round(parseFloat(im.style.width))}`
            : covers(I) ? '' : !covers(G) ? `photo ${[I.left, I.top, I.width, I.height].map(Math.round)} leaves the box ${[B.width, B.height].map(Math.round)} bare`
            : I.left > B.left + B.width / 2 || I.right < B.left + B.width / 2 ? 'the shrunk photo is off the middle' : '';
          closeSheet(sh, true); for (const s of document.querySelectorAll('#layer > .sheet')) s.remove(); return out; }, id);
        if (m) wrong.push(`${id} (${m})`); }
      if (wrong.length) bad(name, `${size.width}px story page: ${wrong.length} of ${ids.length} covers wrong — ${wrong.slice(0, 5).join('; ')}`);
      t.errs.forEach(e => bad(name, e)); await t.ctx.close(); } });

  /* #314 (2026-12-26, critic at 320 x 568): a tall cover on a small phone was shrunk to show its whole safe part — a stamp
     at the top of the page (tonic 88 x 132 px), cut by the genre line. Every story page, 5 languages, 320 / 375 / 430:
     the photo box is at least 45 % of the page, the photo fills it (cropped, never shrunk), the safe part's middle is in
     sight, the description is 3 lines at most and ends in "more" when cut, and Read is on the screen. */
  test('cover 45: every story page, 5 languages, 320/375/430 — the photo fills at least 45 % of the page', async () => { const name = 'cover 45';
    for (const [w, h] of [[320, 568], [375, 667], [430, 932]]) { const ctx = await phone(b, { width: w, height: h }, { reducedMotion: 'reduce' }), p = await ctx.newPage(), errs = watch(p);
      await p.goto(urlFast); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('squeal:premium', 'true'); localStorage.setItem('squeal:lang', '"en"'); }); await p.goto(urlFast); await sleep(1500);
      for (const L of ['en', 'de', 'fr', 'es', 'ru']) { await p.evaluate(L => setLang(L), L); await sleep(900);
        const out = await p.evaluate(async () => { const out = [];
          for (const s of STORIES.filter(s => s.cover)) { preview(s.id); await new Promise(r => setTimeout(r, 60));
            const sh = liveSheet(), box = sh?.querySelector('.pv-cover'), im = box?.querySelector('img.cover'); if (!im) { out.push(s.id + ': no cover'); continue; }
            if (!im.naturalWidth) await new Promise(r => im.addEventListener('load', r, { once: true }));
            await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); await new Promise(r => setTimeout(r, 30));
            const B = box.getBoundingClientRect(), I = im.getBoundingClientRect(), H = sh.getBoundingClientRect().height, d = sh.querySelector('.desc'), lh = parseFloat(getComputedStyle(d).lineHeight);
            const drawn = Math.min(B.bottom, I.bottom) - Math.max(B.top, I.top), z = im.dataset.safe.split(',').map(Number), zl = I.left + z[0] * I.width, zr = I.left + z[2] * I.width, m = [];
            if (B.height < H * .45 - .5 || drawn < H * .45 - .5) m.push(`photo ${Math.round(drawn)} of ${Math.round(H)} px (${(drawn / H * 100).toFixed(0)} %)`);
            if (!(I.left <= B.left + 1 && I.top <= B.top + 1 && I.right >= B.right - 1 && I.bottom >= B.bottom - 1)) m.push(`photo ${[I.left, I.top, I.width, I.height].map(Math.round)} does not fill its box ${[B.width, B.height].map(Math.round)}`);
            if (zr < B.left + B.width / 2 || zl > B.left + B.width / 2) m.push('the safe part is off the middle');
            if (Math.round(d.clientHeight / lh) > 3) m.push(Math.round(d.clientHeight / lh) + ' lines of description');
            if (d.scrollHeight > d.clientHeight + 1 && sh.querySelector('#pv-more').hidden) m.push('description cut without "more"');
            if (sh.querySelector('#pv-read').getBoundingClientRect().bottom > innerHeight + .5) m.push('Read below the screen');
            if (m.length) out.push(s.id + ': ' + m.join(', '));
            closeSheet(sh, true); for (const x of document.querySelectorAll('#layer > .sheet')) x.remove(); }
          return out; });
        if (out.length) bad(name, `${w} ${L}: ${out.length} of 75 pages wrong — ${out.slice(0, 4).join('; ')}`); }
      errs.forEach(e => bad(name, e)); await ctx.close(); } });

  /* #257: the browser itself is warmed first. The first page of a browser just started is slower whatever it shows (its
     drawing and picture-decoding helpers are started with it): run alone, a frame test got exactly that page, and its
     frames were 50–67 ms where the same test in the middle of the whole file had 33. One page is opened, a story page
     and a chat are shown on it, and it is closed — then the tests begin. */
  if (WARM) { const t = await open(PHONES.iphone16, { throttle: 4 }); await t.p.evaluate(() => preview(STORIES[0].id)); await sleep(900);
    await t.p.evaluate(() => openStory(STORIES[0].id, 0)); await sleep(1800); await t.ctx.close(); }
  for (const [name, fn] of Object.entries(tests)) { if (only && !name.includes(only)) continue;
    const n0 = fails.length; try { await fn(); } catch (e) { bad(name, 'test crashed: ' + e.message.split('\n')[0]); }
    console.log((fails.length > n0 ? 'FAIL ' : 'ok   ') + name); }
  await b.close();
  if (notes.length) console.log('\n' + notes.join('\n'));
  console.log(fails.length ? '\nregress PROBLEMS\n  ' + fails.join('\n  ') : '\nregress ok');
  process.exit(fails.length ? 1 : 0);
})();
