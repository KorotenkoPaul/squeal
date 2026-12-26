// Motion 2 (2026-12-20): frame-by-frame checks of what the motion pass changed — nothing blinks, jumps or overlaps.
//   paywall      the button is never cut off by the screen's edge, comes in by fading (BUGS #264)
//   like         the heart button on the story page is there in every frame of a like (BUGS #265)
//   search       tapping the field: the list and the dial dissolve (no one-frame cut), nothing moves; Cancel: the list dissolves in
//   favourites   the removed row closes like a gap: never gone in one frame, never under the row that comes up
//   read again   the read chat leaves as a part does, the bottom panel closes without a jump (116 → 71 px)
//   curves       one family: --m-move / --m-in / --m-pop, the same three in the script
//   bubble       (Motion 3) a new bubble arrives: first seen at about 60 % of its size, grows evenly from its tail corner, a
//                little past its size and back (never more than 3 px), never touches the message above; the chat only climbs
//   genre        (Motion 3) a genre change: the new tiles rise row after row, 30 ms apart; nothing jumps or blinks
//   menu         (Motion 3) Menu ⇄ languages: the words dissolve and the others come in the same places, 0.4 s in all
//   paywall gap  (Motion 3) the panel starts to open with the last message, not after it
//   back         (Motion 3) "Back to a choice" rewinds: what came after the choice leaves to its sides, what was written
//                before it comes down to its place from exactly where it stood (or fades in coming down, when the choice
//                was far above), then the answers grow in; never a cut, a jump or an overlap
//   press        (Motion 4) every other button gives under the finger and springs back (Menu tile, page ✕, part, end
//                buttons): never a one-frame jump; a finger that slides lets go
//   edge         (Motion 4) Home, Favourites and Search's list: what scrolls under the top dissolves over 24 px (none at the top)
//   retap        (Motion 4) the open tab tapped again glides its list to the top, frame by frame; the page is not built anew
//   genre build  (Motion 4, BUGS 270) a genre change makes only the cards that can be seen in its frame, the rest follow
//   rewind again (Motion 5, BUGS 271) "Back to a choice" tapped while the last rewind still moves: the chat is styled
//                once, not once per message (that made Safari's 90–150 ms frame at 320 px)
//   lang pick    (Motion 5, BUGS 274) picking a language: the kept tabs are let go first, the switch waits for an idle
//                moment; the longest frame stays short (it was 117–267 ms with the CPU 4x slower); no tick ghost on the Menu
//   reel         (Motion 6, audit row 43) the random reel is windowed: never more than its two rows on the page, every row in
//                the window whole with its cover, and the story that opens is the row it stopped on; the words under the
//                cards change with a short rise, "Release" in white; the long pull's first frames stay short
//   toast        (Motion 6) the same toast asked for again stays (one nod) instead of fading out and in over itself
//   endings      (Motion 7) endings found are remembered: a new one fills its dot with a pop once, the story page shows it
//   ends parts   (BUGS 287) a story in parts: the end card shows only this part's dots, the page groups them by part (320 px)
//   hints        (Motion 7) first use: the Favourites row peeks and the fear dial glides, once for good, never over a touch
//   reel tab     (BUGS 282) a tab switch while the reel settles: Home comes back with the reel put away
//   fast remove  (BUGS 285) Favourites rows swiped away every 0.2 s: every swipe takes its row (half of them went)
//   reel scroll  (BUGS 286) the page scrolled up while the reel settles: no story page, the reel sinks back calmly
//   drafts       (BUGS 288) answer A: the drafts grow in one after another while the reader taps the chat twice, holds
//                a message, taps the panel or picks the first one at once — each is hidden only until its turn (≤ 0.45 s
//                in the conversation), never left hidden; picked, the others go
//   caption      (BUGS 289) the story page's caption line (genre · time · Interactive · N endings ●●●●) stays on one line:
//                every story, 5 languages, 320 / 375 / 430 px, with and without endings found; the time never parts
//   turn         (BUGS 290) the phone turned while the story page opens: the page ends up covering the app at the new size
//   carry        (Motion 8, "open" D) the page's cover flies into the chat's round picture (only shrinks, only comes
//                nearer, lands on it, never a frame without one of them); ← shrinks the chat into the card; ← mid-flight
//                leaves nothing behind; a swipe slides as before; reduced motion: at once
//   ways in      (Motion 9) D from a tile, the slider, Favourites, Search and the reel: the cover flies and rounds off, the
//                doodles wait for it to land; only transform and opacity move in the flight (BUGS 296: an animated corner
//                cost Safari 320 one 66–386 ms frame); ← into the card (found anew after a language change), else a calm sink
//   cut short    (BUGS 293) ← while the chat still opens (A and D): the doodles hold still under the leaving chat (they
//                kept landing, Safari 320: one 130–370 ms frame); nothing is left behind
//   part progress (Motion 8, "prog") a line by default since Motion 9 ("–" = none); A a line under the chat header, B a ring round the picture; only grows
//   depth        (Motion 10) the screen under a story page dims (30 %) as the page grows and lights up as it goes — ✕, a
//                swipe (with the finger), ← from the chat (A and D); only its opacity moves; nothing open: none
//   catch        (Motion 10) the chat's edge swipe can be caught: let go short, it slides back — a finger on it holds it
//                where it is (no jump) and it follows on; a quick flick slides it away faster than a slow drag
//   pull         (Motion 10, "pull" A) the story page dragged down shrinks with the finger (the point held stays under it)
//                and flies home into its card; short of the way it springs back; "–" slides off as before
//   typing       (Motion 10) the typing dots: 1.35 s beat, 0.17 s apart, rest at first while the bubble arrives
//   launch       (Motion 10) the first paint: the home page's top and its first cards come up in order, row by row;
//                only transform/opacity; then nothing is left marked; reduced motion: the fade only
//   scrolled up  (Motion 11) scrolled up to reread: a reply that comes by itself does not move the view; a "↓" with a
//                count rises above the panel; tapped, the chat glides down to its end and it goes; a tap reading on comes down
//   run corner   (Motion 11) a bubble joining a run: the corner above changes in the frame the new one shows, never animated
//   sent         (Motion 11) A: the picked draft turns into the sent bubble by opacity and a small 0.96 → 1 nod
//   breathe      (Motion 11) "Tap to continue" breathes 3.2 s down to 0.5; a tap brings it back without a snap
//   knock        (Motion 11) a knock moves the resting doodles as a layer of their own — no background animation
//   leave        (Motion 12, BUGS 303) a story unliked on its page opened from Favourites: the page lands in its row, then
//                the row fades and the rows below glide up (it used to vanish and they jumped a row's height)
//   red          (Motion 12, BUGS 304) the red "Remove" stays with the row as it slides back (it vanished in the first
//                frame); only transform/opacity move; the closing gap has no clip-path
//   toast swap   (Motion 12, BUGS 305) other words over a toast still showing: never two toasts readable at once
//   cancel       (Motion 12) Search's Cancel slides in from the edge: its word held at the right end of its growing box
//   undo         (Motion 12, Design test "Undo remove" A) Undo on the toast puts the row back without a jump; off: none
//   undo quick   (BUGS 306) Undo tapped 0.3 s after the toast shows, right after a quick swipe, works (four times in a row); a later Undo opens nothing under it
//   text reveal  (2026-12-26, Design test "Text on opening") the story page's words come with the window, not line by
//                line: at most two groups (hero: genre + title; body: description, author, parts, Read, ✕ ↺ ♡), the body
//                as one (its parts within 30 ms of each other), every word fully there by 0.3 s after the page settles,
//                nothing travels more than 4 px — opening D and A, from a tile and from the slider card; B and C too
//   continue quiet (BUGS 315) reading on never makes the Continue row again; its ring changes in place, never while
//                a bubble moves
//   intro        (2026-12-26) the chat's prologue: left aligned, 78 % wide at most, one opacity fade 0.25-0.3 s
//   ask above    (2026-12-26) answers A: "What do you say?" above the drafts, with the first one; none in the panel
//   reset mark   (2026-12-26) the story page's start over only with progress
//   typing grows (chat round 2, R2) "typing…" itself grows into the message: its dots stay inside it until the words come and
//                cross-fade with them, no frame shows neither dots nor words, the words stand still where they will rest; a voice message grows out of the recording
//                bubble (it was dropped, nothing for 4 frames, and a new bubble popped in at 3x its size)
//   typing whole (2026-12-26, critic) while "typing…" grows into the message the words are either not there (opacity 0)
//                or wholly inside the frame: no frame shows cut letters ("send secur|"); they then fade in, never pop
//   sent guard   (chat round 2, R3/R4 — a guard: the old build passes too) the reader's own message never covers the one above
//                in any frame; the picked answer (A, B, C; right after a voice message too) never fades below 0.9
//   receipts     (chat round 2, R7, Design test "Message status") "Delivered" then "Read" under the reader's latest message
//                only, 11 px, fading in; it goes when the other side's bubble comes, nothing moves down; "–": none
//   time skip    (round 3, R20) a story's "later" line: "20 MINUTES LATER" centred, one line, thin lines at its sides, 5
//                languages; its room opens, then it only fades in (never scaled, never over the message above); the build refuses broken ones
//   search filters (round 3, R17/R18/R30) Search: three chips narrow the list (level or typed), their purple fades in; an empty
//                result says so; "How scary?" on visits 1-3 only; the side words ≥ 70 %; rows with an ending found show dots
//   slider line  (round 3, R24) the slider card's "HORROR · 5 MIN · 4 ENDINGS" under the lettering, inside the card, one line, 5 languages; progress line once started
//   round 4      (BUGS 328–330) the liked card's heart: A a white ♥ with a shadow, no circle; B the purple circle; the fear
//                dial's edges fade over 24 px; under a story page or chat the app is inert, and not once the chat leaves
//   voice loading (round 4, BUGS 331) a voice message on a slow network: a thin ring turns round play until the sound plays,
//                not in the first 0.12 s, never on a quick start; a second tap stops it; reduced motion: the ring stands still
//   reduce       reduced motion: each of these happens at once
// Each fails on the build before the pass (SQUEAL_HTML=/path/to/old.html). Run: node web/tests/motion.js [name]
const { chromium } = require('playwright');
const { pageUrl, PHONES, SMALL, phone, watch, sleep } = require('./lib');
const only = process.argv[2] || '', fails = [], notes = [], bad = (n, m) => fails.push(`${n}: ${m}`);
(async () => {
  const b = await chromium.launch(), url = pageUrl({ fast: true });
  const open = async ({ size = PHONES.iphone16, ls = {}, reduce = false } = {}) => {
    const ctx = await phone(b, size, reduce ? { reducedMotion: 'reduce' } : {}), p = await ctx.newPage(), errs = watch(p);
    await ctx.addInitScript(() => {   /* the watcher: every frame, what fn() returns */
      window.__watch = fn => { const out = []; window.__w = { out, on: true }; const g = () => { if (!window.__w.on) return; out.push(fn()); requestAnimationFrame(g); }; requestAnimationFrame(g); };
      window.__stop = () => { window.__w.on = false; return window.__w.out; }; });
    await p.goto(url); await p.evaluate(ls => { localStorage.clear(); localStorage.setItem('squeal:premium', 'true'); localStorage.setItem('squeal:lang', '"en"');
      for (const [k, v] of Object.entries(ls)) localStorage.setItem('squeal:' + k, typeof v === 'string' ? v : JSON.stringify(v)); }, ls);
    await p.goto(url); await sleep(1500);
    const cdp = await ctx.newCDPSession(p), T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
    const tap = async (x, y) => { await T('touchStart', [{ x, y }]); await sleep(40); await T('touchEnd', []); };
    const xy = sel => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }, sel);
    const tapEl = async sel => { const r = await xy(sel); if (!r) throw new Error('no ' + sel); await tap(r[0], r[1]); };
    const drag = async (x0, y0, x1, y1, n = 12) => { await T('touchStart', [{ x: x0, y: y0 }]); for (let k = 1; k <= n; k++) { await T('touchMove', [{ x: x0 + (x1 - x0) * k / n, y: y0 + (y1 - y0) * k / n }]); await sleep(16); } await T('touchEnd', []); };
    return { ctx, p, errs, T, tap, tapEl, drag, xy, W: size.width, H: size.height };
  };
  const done = async (t, name) => { t.errs.forEach(e => bad(name, e)); await t.ctx.close(); };
  const tests = {};

  tests['paywall: never cut off by the screen, fades in as the panel opens'] = async () => { const name = 'paywall';
    for (const size of [PHONES.iphone16, PHONES.iphoneSE]) { const t = await open({ size });
      await t.p.evaluate(() => { localStorage.setItem('squeal:premium', 'false'); localStorage.setItem('squeal:taps', '2'); openStory('grave', 0); }); await sleep(1500);
      await t.p.evaluate(() => __watch(() => { const b = document.querySelector('#pay'), f = document.getElementById('foot'); if (!b) return null; const r = b.getBoundingClientRect();
        let o = 1; for (let a = b; a && a !== document.body; a = a.parentElement) o *= +getComputedStyle(a).opacity; return { o, bottom: r.bottom, foot: f.getBoundingClientRect().top, vh: innerHeight }; }));
      for (let k = 0; k < 3; k++) { await t.tap(t.W / 2, t.H * .45); await sleep(700); } await sleep(700);
      const f = (await t.p.evaluate(() => __stop())).filter(Boolean);
      if (!f.length) bad(name, `${size.width}: no paywall after the free taps`);
      const cut = f.filter(x => x.o > .02 && x.bottom > x.vh + .5); if (cut.length) bad(name, `${size.width}: the button shows cut off by the screen's edge for ${cut.length} frame(s) (${(cut[0].bottom - cut[0].vh).toFixed(0)} px below it)`);
      const steps = f.map(x => x.o), first = steps.findIndex(o => o > .02), mid = steps.filter(o => o > .05 && o < .95).length;
      if (first >= 0 && steps[first] > .6) bad(name, `${size.width}: the button appears at once (opacity ${steps[first].toFixed(2)} in its first frame)`);
      if (mid < 4) bad(name, `${size.width}: no fade (${mid} frames between 5 % and 95 %)`);
      if (f.at(-1).o < .99 || f.at(-1).bottom > f.at(-1).vh) bad(name, `${size.width}: the paywall did not settle (opacity ${f.at(-1).o}, bottom ${f.at(-1).bottom})`);
      for (let k = 1; k < steps.length; k++) if (steps[k] < steps[k - 1] - .02) { bad(name, `${size.width}: the button's opacity goes back (${steps[k - 1].toFixed(2)} → ${steps[k].toFixed(2)})`); break; }
      await done(t, name); } };

  tests['like: the heart button on the story page is there in every frame'] = async () => { const name = 'like';
    const t = await open(); await t.tapEl('.grid .tile'); await sleep(900);
    const at = await t.xy('#pv-like');
    await t.p.evaluate(at => __watch(() => { /* anything of the button drawn at its place: the button itself, or what stands under it */
      let big = 0; document.querySelectorAll('.chrome .like').forEach(b => { const r = b.getBoundingClientRect(); if (Math.abs(r.left + r.width / 2 - at[0]) < 3 && +getComputedStyle(b).opacity > .5) big = Math.max(big, r.width); }); return big; }), at);
    await t.tap(at[0], at[1]); await sleep(900);
    const f = await t.p.evaluate(() => __stop()), gone = f.filter(w => w < 30).length;
    if (gone) bad(name, `for ${gone} frame(s) there is no button where the heart stands (widest thing there: ${Math.min(...f).toFixed(0)} px)`);
    const st = await t.p.evaluate(() => ({ n: document.querySelectorAll('.chrome .like').length, on: document.querySelector('#pv-like').getAttribute('aria-pressed') }));
    if (st.n !== 1 || st.on !== 'true') bad(name, `after the like: ${st.n} buttons, pressed ${st.on}`);
    /* quick like-unlike-like: still one button, liked */
    for (let k = 0; k < 2; k++) { await t.tap(at[0], at[1]); await sleep(90); } await sleep(900);
    const st2 = await t.p.evaluate(() => ({ n: document.querySelectorAll('.chrome .like').length, on: document.querySelector('#pv-like').getAttribute('aria-pressed'), fav: favs().length }));
    if (st2.n !== 1) bad(name, `after quick taps: ${st2.n} heart buttons left`);
    await done(t, name); };

  tests['search: the list dissolves when the field is tapped, and dissolves in on Cancel; nothing moves'] = async () => { const name = 'search';
    const t = await open(); await t.tapEl('#tab-search'); await sleep(800);
    const look = () => t.p.evaluate(() => __watch(() => { const r = document.getElementById('results'), it = r.querySelector('.item, [data-id]'), f = document.getElementById('fear');
      return { o: +getComputedStyle(r).opacity, n: r.children.length, y: it ? it.getBoundingClientRect().top : null, fo: f.classList.contains('out') ? 0 : +getComputedStyle(f).opacity, fy: f.classList.contains('out') ? null : f.getBoundingClientRect().top }; }));
    await look(); await t.tapEl('#q'); await sleep(500); let f = await t.p.evaluate(() => __stop());
    const vis = f.filter(x => x.n && x.o > .02), mid = vis.filter(x => x.o < .95).length;
    if (mid < 3) bad(name, `tapping the field: the list is cut in one frame (${mid} frames of fading)`);
    const ys = vis.map(x => x.y).filter(y => y != null); if (Math.max(...ys) - Math.min(...ys) > 1) bad(name, `the list moves ${(Math.max(...ys) - Math.min(...ys)).toFixed(0)} px while it fades`);
    const fys = f.filter(x => x.fo > .02 && x.fy != null).map(x => x.fy); if (fys.length && Math.max(...fys) - Math.min(...fys) > 1) bad(name, `the dial moves ${(Math.max(...fys) - Math.min(...fys)).toFixed(0)} px while it fades`);
    if (f.at(-1).n || f.at(-1).fo) bad(name, 'the screen is not clear under the focused field');
    /* typing during the fade shows the matches at once, at full strength */
    await t.tapEl('#s-cancel'); await sleep(700); await t.tapEl('#q'); await sleep(30); await t.p.keyboard.type('gr'); await sleep(250);
    const typed = await t.p.evaluate(() => ({ o: +getComputedStyle(document.getElementById('results')).opacity, hit: !!document.querySelector('#results [data-id="grave"]') }));
    if (!typed.hit || typed.o < .99) bad(name, `typing right after the tap: matches ${typed.hit}, opacity ${typed.o}`);
    await look(); await t.tapEl('#s-cancel'); await sleep(700); f = await t.p.evaluate(() => __stop());
    const k0 = f.findIndex((x, k) => k && x.fo > 0 && f[k - 1].fo === 0 || x.n > 5), inn = f.slice(Math.max(0, k0)).filter(x => x.o > .02 && x.o < .95).length;
    if (inn < 3) bad(name, `Cancel: the level's list is cut in in one frame (${inn} frames of fading)`);
    if (f.at(-1).o < .99 || !f.at(-1).n || f.at(-1).fo < .99) bad(name, 'Cancel: the list and the dial are not back');
    await done(t, name); };

  tests['favourites: the removed row closes like a gap, never under the row that comes up'] = async () => { const name = 'favourites';
    for (const favs of [['grave', 'clown', 'two-knocks'], ['grave', 'clown', 'love-till-death', 'skinless']]) { const t = await open({ ls: { favs } });
      await t.tapEl('#tab-fav'); await sleep(700);
      const r = await t.p.evaluate(() => { const c = document.querySelector('.row-card'); c.dataset.w = '1'; const q = c.getBoundingClientRect(); return [q.right - 30, q.top + q.height / 2]; });
      await t.p.evaluate(() => __watch(() => { const c = document.querySelector('[data-w]'), all = [...document.querySelectorAll('#view > .row-card, #view > .label')].filter(e => e !== c);
        if (!c) return { gone: true }; const q = c.getBoundingClientRect(), cp = getComputedStyle(c).clipPath, m = /inset\(([\d.]+)px [\d.]+px ([\d.]+)px/.exec(cp), top = q.top + (m ? +m[1] : 0), bottom = q.bottom - (m ? +m[2] : 0);
        const o = +getComputedStyle(c).opacity; let over = 0; if (o > .02 && bottom > top) all.forEach(e => { const z = e.getBoundingClientRect(); if (z.bottom > top && z.top < bottom) over = Math.max(over, Math.min(z.bottom, bottom) - Math.max(z.top, top)); });
        return { o, h: Math.max(0, bottom - top), over, ghost: getComputedStyle(c).position === 'absolute' }; }));
      await t.drag(r[0], r[1], r[0] - 300, r[1] + 4); await sleep(1000);
      const f = await t.p.evaluate(() => __stop()), g = f.filter(x => x.ghost);
      if (g.length < 6) bad(name, `${favs.length} rows: the removed row is gone in one frame (${g.length} frames of closing)`);
      const over = Math.max(0, ...f.map(x => x.over || 0)); if (over > 1.5) bad(name, `${favs.length} rows: the row that comes up is drawn over the closing one (${over.toFixed(0)} px)`);
      for (let k = 1; k < g.length; k++) if (g[k].h > g[k - 1].h + .5 || g[k].o > g[k - 1].o + .01) { bad(name, `${favs.length} rows: the closing row grows back (${g[k - 1].h.toFixed(0)} → ${g[k].h.toFixed(0)} px, ${g[k - 1].o} → ${g[k].o})`); break; }
      if (!f.at(-1).gone) bad(name, `${favs.length} rows: the removed row is still in the page`);
      const left = await t.p.evaluate(() => ({ rows: document.querySelectorAll('.row-card').length, favs: favs().length }));
      if (left.rows !== favs.length - 1 || left.favs !== favs.length - 1) bad(name, `${favs.length} rows: ${left.rows} rows, ${left.favs} favourites left`);
      await done(t, name); } };

  tests['read again: the read chat leaves as a part does, the bottom panel closes without a jump'] = async () => { const name = 'read again';
    const t = await open({ ls: { 'p:grave': { ep: 0, pos: [9999] } } });
    const n = await t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'nobodys-home'); const q = prog(s); q.ep = 0; q.pos[0] = s.episodes[0].messages.length; setProg(s, q); openStory('nobodys-home', 0); return s.episodes[0].messages.length; }); await sleep(2600);
    if (!(await t.xy('#again'))) { bad(name, 'no "Read again" at the end of a read part'); return done(t, name); }
    await t.p.evaluate(() => __watch(() => { const f = document.getElementById('foot'), g = document.querySelector('.log-ghost'), c = f && f.querySelector('.cont');
      return { h: f ? f.getBoundingClientRect().height : 0, ghost: g ? [...g.children].filter(e => e.classList.contains('msg') && e.style.visibility !== 'hidden').length : 0, co: c ? +getComputedStyle(c).opacity : null, cy: c ? c.getBoundingClientRect().top : null }; }));
    await sleep(100); await t.tapEl('#again'); await sleep(1500);
    const f = await t.p.evaluate(() => __stop()), h0 = f[0].h, h1 = f.at(-1).h;
    let jump = 0; for (let k = 1; k < f.length; k++) jump = Math.max(jump, Math.abs(f[k].h - f[k - 1].h));
    if (h0 - h1 < 20) notes.push(`${name}: the panel did not change height here (${h0} → ${h1})`);
    else if (jump > 14) bad(name, `the bottom panel jumps ${jump.toFixed(0)} px in one frame (${h0} → ${h1} px)`);
    if (!f.some(x => x.ghost > 0)) bad(name, 'the read conversation is gone in one frame (nothing slides away)');
    const cy = f.filter(x => x.cy != null).map(x => x.cy); if (cy.length && Math.max(...cy) - Math.min(...cy) > 1) bad(name, `"Tap to continue" moves ${(Math.max(...cy) - Math.min(...cy)).toFixed(0)} px while the panel closes`);
    const co = f.filter(x => x.co != null).map(x => x.co); if (co.length && co[0] > .5 && h0 - h1 >= 20) bad(name, `"Tap to continue" appears at once (opacity ${co[0]})`);
    const end = await t.p.evaluate(() => ({ msgs: document.querySelectorAll('#log .msg').length, ghost: !!document.querySelector('.log-ghost'), foot: document.getElementById('foot').className }));
    if (end.msgs || end.ghost || !/hint/.test(end.foot)) bad(name, `after it: ${end.msgs} messages, ghost ${end.ghost}, panel "${end.foot}"`);
    notes.push(`${name}: panel ${h0} → ${h1} px, at most ${jump.toFixed(1)} px a frame`);
    await done(t, name); };

  /* every frame: each bubble of the conversation — its drawn box, opacity, scale on each axis */
  const LOGWATCH = () => { const ids = new WeakMap(); let uid = 0;
    __watch(() => { const L = document.querySelector('.screen .log:not(.log-ghost)'); if (!L) return [];
      return [...L.children].filter(e => !e.classList.contains('strut') && !e.classList.contains('later')).map(e => { if (!ids.has(e)) ids.set(e, ++uid); const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
        const mm = cs.transform.match(/matrix\(([^)]+)\)/), v = mm ? mm[1].split(',').map(Number) : [1, 0, 0, 1];
        return { id: ids.get(e), top: r.top, bottom: r.bottom, l: r.left, r: r.right, w: r.width, h: r.height, op: cs.visibility === 'hidden' ? 0 : +cs.opacity, sx: Math.hypot(v[0], v[1]), sy: Math.hypot(v[2], v[3]), cls: e.className, txt: e.textContent.slice(0, 20) }; }); }); };
  tests['bubble: arrives at 60 % of its size, grows evenly, never touches the message above, the chat only climbs'] = async () => { const name = 'bubble';
    for (const size of [PHONES.iphone16, { width: 320, height: 568 }]) { const t = await open({ size });
      await t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'nobodys-home'); localStorage.setItem('squeal:p:nobodys-home', JSON.stringify({ ep: 0, pos: [14, 0, 0], v: s.v })); openStory('nobodys-home', 0); });
      await sleep(2400); await t.p.evaluate(LOGWATCH);
      for (let i = 0; i < 9; i++) { await t.tap(size.width / 2, size.height * .45); await sleep(i % 3 ? 700 : 1500); }
      await sleep(800); const fr = await t.p.evaluate(() => __stop());
      const first = new Set(fr[0].map(m => m.id)), S = new Map();
      fr.forEach((f, i) => f.forEach((m, k) => { if (!S.has(m.id)) S.set(m.id, []); S.get(m.id).push({ i, m, above: f[k - 1] }); }));
      let grown = 0, from = [], skew = 0, over = 0, touch = 0, tw = '', fall = 0, jump = 0, blink = 0, lateMin = 1;
      for (const [id, ser] of S) {
        if (first.has(id)) {                                       // written before: it may only climb, smoothly
          for (let k = 1; k < ser.length; k++) { const d = ser[k].m.top - ser[k - 1].m.top; if (ser[k].i !== ser[k - 1].i + 1) continue; fall = Math.max(fall, d); jump = Math.max(jump, -d); }
          continue; }
        const fin = ser.at(-1).m; if (ser.length < 6 || /draft|typing/.test(fin.cls) && ser.length < 6) continue;
        const scaled = ser.filter(x => Math.abs(x.m.sx - 1) > .01); if (!scaled.length) continue;   // "typing…" turning into the message: its box grows, it is not scaled
        grown++;
        const seen = ser.find(x => x.m.op > .05); if (seen) from.push(seen.m.sx);
        ser.forEach((x, k) => { skew = Math.max(skew, Math.abs(x.m.sx - x.m.sy)); over = Math.max(over, x.m.w - fin.w, x.m.h - fin.h);
          if (k && x.m.op < ser[k - 1].m.op - .02) blink++;
          const a = x.above; if (a && a.op > .05 && x.m.op > .05 && Math.min(a.r, x.m.r) - Math.max(a.l, x.m.l) > 4 && a.bottom - x.m.top > touch) { touch = a.bottom - x.m.top; tw = `"${x.m.txt}" over "${a.txt}"`; } });
      }
      if (grown < 4) bad(name, `${size.width}: only ${grown} bubbles seen arriving`);
      else { const lo = Math.min(...from), hi = Math.max(...from);
        if (lo < .5) bad(name, `${size.width}: a bubble is first seen at ${(lo * 100).toFixed(0)} % of its size (blown up from a point; about 60 % expected)`);
        if (hi > .8) bad(name, `${size.width}: a bubble is first seen at ${(hi * 100).toFixed(0)} % of its size (it pops in almost whole; about 60 % expected)`);
        notes.push(`${name} ${size.width}: ${grown} bubbles, first seen at ${(lo * 100).toFixed(0)}–${(hi * 100).toFixed(0)} % of their size, at most ${over.toFixed(1)} px past it`); }
      if (skew > .02) bad(name, `${size.width}: a bubble is stretched unevenly by ${(skew * 100).toFixed(0)} % (width against height)`);
      if (over > 3) bad(name, `${size.width}: a bubble gets ${over.toFixed(1)} px bigger than its final size`);
      if (touch > .5) bad(name, `${size.width}: ${tw} by ${touch.toFixed(1)} px`);
      if (blink) bad(name, `${size.width}: an arriving bubble fades back in ${blink} frames (a blink)`);
      if (fall > 1) bad(name, `${size.width}: a message written before moves down ${fall.toFixed(1)} px in a frame while a bubble arrives`);
      if (jump > 30) bad(name, `${size.width}: a message written before jumps up ${jump.toFixed(0)} px in one frame`);
      await done(t, name); } };

  tests['genre: the new tiles rise row after row, 30 ms apart, nothing jumps or blinks'] = async () => { const name = 'genre';
    for (const size of [PHONES.iphone16, { width: 320, height: 568 }]) { const t = await open({ size });
      await t.p.evaluate(() => document.getElementById('view').scrollTo(0, document.querySelector('.chips').offsetTop - 60)); await sleep(400);
      await t.p.evaluate(() => { window.__delays = null;
        __watch(() => { const g = document.getElementById('grid'), ts = [...g.children].slice(0, 14);
          if (!window.__delays && g.classList.contains('swap')) window.__delays = ts.map(e => { const a = e.getAnimations().find(a => a.animationName === 'up'); return a ? Math.round(a.effect.getTiming().delay) : -1; });
          return { t: performance.now(), go: +getComputedStyle(g).opacity, id: ts[0]?.dataset.id, m: ts.filter((e, i) => i % 2 === 0).map(e => { const r = e.getBoundingClientRect(); return { top: r.top, op: +getComputedStyle(e).opacity }; }) }; }); });
      await t.tapEl('#g-horror'); await sleep(1100);
      const f = await t.p.evaluate(() => __stop()), delays = await t.p.evaluate(() => window.__delays);
      const want = delays ? delays.map((_, i) => Math.min(5, i >> 1) * 30) : [];
      if (!delays) bad(name, `${size.width}: the tiles did not rise in`);
      else if (delays.join() !== want.join()) bad(name, `${size.width}: the tiles start at ${delays.join(', ')} ms (row after row expected: ${want.join(', ')})`);
      const k0 = f.findIndex(x => x.id !== f[0].id); if (k0 < 0) bad(name, `${size.width}: the grid did not change`);
      else { const g = f.slice(k0); let jump = 0, blink = 0; const seen = [];
        g[0].m.forEach((_, r) => { const ser = g.map(x => x.m[r]).filter(Boolean); seen[r] = g.find(x => x.m[r] && x.m[r].op * x.go > .03)?.t;
          for (let k = 1; k < ser.length; k++) { jump = Math.max(jump, Math.abs(ser[k].top - ser[k - 1].top)); if (ser[k].op < ser[k - 1].op - .02) blink++; } });
        if (jump > 12) bad(name, `${size.width}: a tile moves ${jump.toFixed(0)} px in one frame`);
        if (blink) bad(name, `${size.width}: a tile fades back in ${blink} frames`);
        if (!(seen[2] - seen[0] >= 30 && seen[2] - seen[0] <= 120)) bad(name, `${size.width}: the 3rd row is first seen ${(seen[2] - seen[0]).toFixed(0)} ms after the 1st (about 60 expected)`);
        const end = g.at(-1); if (end.go < .99 || end.m.some(m => m.op < .99)) bad(name, `${size.width}: the tiles are not whole after 1.1 s`);
        notes.push(`${name} ${size.width}: rows first seen ${seen.slice(0, 4).map(x => (x - seen[0]).toFixed(0)).join(' / ')} ms, at most ${jump.toFixed(1)} px a frame`); }
      const left = await t.p.evaluate(() => ({ swap: document.getElementById('grid').classList.contains('swap'), d: [...document.querySelectorAll('#grid .tile')].filter(e => e.style.getPropertyValue('--d')).length }));
      if (left.swap || left.d) bad(name, `${size.width}: left behind after it: swap ${left.swap}, ${left.d} tiles with a delay`);
      await done(t, name); } };

  tests['menu: Menu ⇄ languages dissolve in the same places, 0.4 s in all'] = async () => { const name = 'menu';
    const t = await open(); await t.tapEl('#tab-menu'); await sleep(800);
    const watch = () => t.p.evaluate(() => __watch(() => { const r = [...document.querySelectorAll('#view [data-m]')].slice(0, 5); return { t: performance.now(), m: r.map(e => e.dataset.m).join(), o: r.map(e => +getComputedStyle(e).opacity), y: r.map(e => e.getBoundingClientRect().top) }; }));
    for (const [what, sel] of [['to the languages', '[data-m="lang"]'], ['back to the menu', '#m-back']]) {
      await watch(); await sleep(80); const t0 = await t.p.evaluate(() => performance.now()); await t.tapEl(sel); await sleep(900);
      const f = await t.p.evaluate(() => __stop()), k = f.findIndex(x => x.m !== f[0].m);
      if (k < 0) { bad(name, `${what}: the rows did not change`); continue; }
      const low = Math.min(...f.map(x => Math.min(...x.o))), whole = f.slice(k).find(x => x.o.every(o => o > .99)), ms = whole ? whole.t - t0 : 1e9;
      let blink = 0, cut = 0; for (let q = 1; q < f.length; q++) { if (q < k && f[q].o[0] > f[q - 1].o[0] + .02) blink++; if (q > k && f[q].o[0] < f[q - 1].o[0] - .02) blink++; cut = Math.max(cut, Math.abs(f[q].o[0] - f[q - 1].o[0])); }
      if (low > .08) bad(name, `${what}: the old words are swapped while still seen (opacity ${low.toFixed(2)})`);
      if (cut > .5) bad(name, `${what}: the words change by ${(cut * 100).toFixed(0)} % in one frame (a cut)`);
      if (blink) bad(name, `${what}: the words flicker (${blink} frames)`);
      if (ms > 500) bad(name, `${what}: takes ${ms.toFixed(0)} ms (0.4 s expected; it was 0.6)`); else if (ms < 300) bad(name, `${what}: takes only ${ms.toFixed(0)} ms`);
      notes.push(`${name} ${what}: ${ms.toFixed(0)} ms from the tap`); }
    await done(t, name); };

  tests['paywall gap: the panel starts to open with the last message'] = async () => { const name = 'paywall gap';
    const t = await open();
    await t.p.evaluate(() => { localStorage.setItem('squeal:premium', 'false'); localStorage.setItem('squeal:taps', '2'); openStory('grave', 0); }); await sleep(1500);
    await t.p.evaluate(() => __watch(() => { const f = document.getElementById('foot'), b = document.querySelector('#pay'); let o = 0; if (b) { o = 1; for (let a = b; a && a !== document.body; a = a.parentElement) o *= +getComputedStyle(a).opacity; }
      return { t: performance.now(), h: f.getBoundingClientRect().height, pay: !!b, o }; }));
    for (let k = 0; k < 3; k++) { await t.tap(t.W / 2, t.H * .45); await sleep(700); } await sleep(600);
    const f = await t.p.evaluate(() => __stop()), k = f.findIndex(x => x.pay);
    if (k < 0) bad(name, 'no paywall after the free taps');
    else { const t0 = f[k].t, h0 = f[k].h, open = f.slice(k).find(x => x.h > h0 + .5), whole = f.slice(k).find(x => x.o > .99);
      if (!open) notes.push(`${name}: the panel did not grow here`); else if (open.t - t0 > 120) bad(name, `the panel starts to open ${(open.t - t0).toFixed(0)} ms after the paywall is due (it waited for the last message)`);
      if (!whole || whole.t - t0 > 560) bad(name, `the paywall is whole ${whole ? (whole.t - t0).toFixed(0) : '—'} ms after it is due (about 0.4 s expected; it was up to 0.65)`);
      notes.push(`${name}: opens ${open ? (open.t - t0).toFixed(0) : '—'} ms in, whole at ${whole ? (whole.t - t0).toFixed(0) : '—'} ms`); }
    await done(t, name); };

  tests['back to a choice: the chat rewinds — no cut, no jump, no overlap'] = async () => { const name = 'back';
    for (const [what, turn, size] of [['the last choice (in sight)', -1, PHONES.iphone16], ['the first choice (far above)', 0, PHONES.iphone16], ['the last choice, 320 px', -1, { width: 320, height: 568 }]]) {
      const t = await open({ size });
      /* "haunted" read to an ending by its first answers: three choices, two messages after the last */
      const info = await t.p.evaluate(turn => { const s = STORIES.find(x => x.id === 'haunted'), e = s.episodes[0], path = [e.start]; let n = 0;
        for (;;) { const nd = e.nodes[path.at(-1)]; n += nd.messages.length; if (!nd.choices) break; n++; path.push(nd.choices[0].next); }
        const q = prog(s); q.ep = 0; q.pos[0] = n; q.path = path; setProg(s, q); openStory('haunted', 0);
        const k = turn < 0 ? path.length - 2 : turn, at = e.nodes[path[k]];
        return { k, last: at.messages.at(-1).text.slice(0, 24), answers: at.choices.length }; }, turn);
      await sleep(2600);
      const sel = `.turn[data-k="${info.k}"]`; if (!(await t.xy(sel))) { bad(name, `${what}: no "Back to a choice" button`); await done(t, name); continue; }
      const stood = await t.p.evaluate(txt => { const L = document.querySelector('.screen .log:not(.log-ghost)'), e = [...L.children].filter(x => x.textContent.slice(0, 24) === txt).pop(), b = L.getBoundingClientRect(); if (!e) return null;
        const r = e.getBoundingClientRect(); return { top: r.top, seen: r.bottom > b.top && r.top < b.bottom }; }, info.last);
      await t.p.evaluate(txt => { const scr0 = document.querySelector('#layer .screen');
        __watch(() => { const scr = document.querySelector('#layer .screen'), L = scr.querySelector('.log:not(.log-ghost)'), G = scr.querySelector('.log-ghost'), f = scr.querySelector('.foot');
          const ms = [...L.children].filter(e => !e.classList.contains('strut') && !e.classList.contains('draft') && !e.classList.contains('ask-l') && !e.classList.contains('later')), dr = [...L.querySelectorAll(':scope > .draft')];
          const box = e => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return { top: r.top, bottom: r.bottom, l: r.left, r: r.right, op: cs.visibility === 'hidden' ? 0 : +cs.opacity }; };
          const lb = L.getBoundingClientRect(), k = ms.filter(e => e.textContent.slice(0, 24) === txt).pop();
          return { t: performance.now(), swapped: scr !== scr0, foot: f.getBoundingClientRect().height, lb: lb.bottom,
            ghost: G ? [...G.children].filter(e => /msg/.test(e.className) && e.style.visibility !== 'hidden' && e.getBoundingClientRect().left < innerWidth && e.getBoundingClientRect().right > 0).length : 0,
            k: k ? box(k) : null, last: ms.length ? box(ms.at(-1)) : null, n: ms.length, dr: dr.map(box) }; }); }, info.last);
      await sleep(120); await t.tapEl(sel); await sleep(1900);
      const f = await t.p.evaluate(() => __stop()), i0 = f.findIndex(x => x.swapped);
      if (i0 < 0) { bad(name, `${what}: nothing happened`); await done(t, name); continue; }
      const g = f.slice(i0), near = !!(stood && stood.seen);
      if (turn < 0 && !near) notes.push(`${name} ${what}: the choice was not in sight here — checked as "far"`);
      if (!g.some(x => x.ghost > 0)) bad(name, `${what}: the chat is cut to the choice in one frame (nothing leaves)`);
      /* what stays: from where it stood, only downwards, never a jump */
      const ks = g.filter(x => x.k); let jump = 0, up = 0, blink = 0;
      for (let q = 1; q < ks.length; q++) { const d = ks[q].k.top - ks[q - 1].k.top, d0 = q > 1 ? ks[q - 1].k.top - ks[q - 2].k.top : d, d2 = q + 1 < ks.length ? ks[q + 1].k.top - ks[q].k.top : d;
        if (Math.abs(d) > 24 && Math.abs(d) > 2.5 * Math.max(Math.abs(d0), Math.abs(d2), 4)) jump = Math.max(jump, Math.abs(d)); if (d < -1) up = Math.max(up, -d);
        if (ks[q].k.op < ks[q - 1].k.op - .02) blink++; }
      if (!ks.length) bad(name, `${what}: the message before the choice is not in the chat`);
      else { if (near && Math.abs(ks[0].k.top - stood.top) > 1.5) bad(name, `${what}: the message before the choice jumps ${(ks[0].k.top - stood.top).toFixed(0)} px when the chat is swapped`);
        if (near && ks[0].k.op < .99) bad(name, `${what}: the message before the choice blinks (opacity ${ks[0].k.op}) though it stays`);
        if (!near && ks[0].k.op > .2) bad(name, `${what}: the conversation before the choice appears at once (opacity ${ks[0].k.op})`);
        if (jump) bad(name, `${what}: the conversation jumps ${jump.toFixed(0)} px in one frame`);
        if (up) bad(name, `${what}: the conversation moves up ${up.toFixed(1)} px while it rewinds`);
        if (blink) bad(name, `${what}: the conversation fades back in ${blink} frames`);
        const moved = ks.at(-1).k.top - ks[0].k.top, ms = (ks.find(x => Math.abs(x.k.top - ks.at(-1).k.top) < .5 && x.k.op > .99)?.t ?? 1e9) - g[0].t;
        if (moved < 20) bad(name, `${what}: the conversation does not come down (${moved.toFixed(0)} px)`);
        if (ms > 900) bad(name, `${what}: the conversation is in place only after ${ms.toFixed(0)} ms`);
        notes.push(`${name} ${what}: comes down ${moved.toFixed(0)} px, in place ${ms.toFixed(0)} ms after the tap`); }
      /* the answers: after the conversation, never over it */
      let over = 0, early = 0; g.forEach(x => { const d = x.dr.find(d => d.op > .05); if (!d || !x.last) return; if (x.last.op > .05 && x.last.bottom - d.top > over) over = x.last.bottom - d.top;
        if (x.k && ks.length && ks.at(-1).k.top - x.k.top > 40) early++; });
      if (over > .5) bad(name, `${what}: an answer covers the message above it by ${over.toFixed(1)} px`);
      if (early) bad(name, `${what}: the answers show while the conversation is still far from its place (${early} frames)`);
      let fj = 0; for (let q = 1; q < g.length; q++) fj = Math.max(fj, Math.abs(g[q].foot - g[q - 1].foot)); if (fj > 14) bad(name, `${what}: the bottom panel jumps ${fj.toFixed(0)} px in one frame`);
      const end = g.at(-1); if (end.ghost || end.dr.length !== info.answers || end.dr.some(d => d.op < .99) || !end.last || end.last.op < .99 || end.dr.at(-1).bottom > end.lb + .5)
        bad(name, `${what}: after it — ${end.ghost} old messages left, ${end.dr.filter(d => d.op > .99).length} of ${info.answers} answers whole, the last answer ${end.dr.length ? (end.dr.at(-1).bottom - end.lb).toFixed(0) : '—'} px under the panel`);
      /* and it still works: an answer can be picked */
      const d = await t.xy('.screen .draft.opt'); if (d) { await t.tap(d[0], d[1]); await sleep(1500); if (await t.p.evaluate(() => document.querySelectorAll('.screen .log:not(.log-ghost) > .draft').length)) bad(name, `${what}: an answer tapped after the rewind is not sent`); }
      await done(t, name); } };

  tests['curves: one family of three, in the styles and in the script'] = async () => { const name = 'curves';
    const t = await open();
    const r = await t.p.evaluate(() => { const cs = getComputedStyle(document.documentElement); return { move: cs.getPropertyValue('--m-move').trim(), inn: cs.getPropertyValue('--m-in').trim(), pop: cs.getPropertyValue('--m-pop').trim(), js: [M_MOVE, M_IN, M_POP],
      src: document.documentElement.innerHTML.match(/cubic-bezier\(\.(25,\.8,\.25,1|2,\.9,\.2,1|3,1\.6,\.5,1|3,1\.5,\.5,1)\)/g) }; });
    if (r.move !== 'cubic-bezier(.32,.72,0,1)' || r.js[0] !== r.move) bad(name, `--m-move is ${r.move} / ${r.js[0]}`);
    if (r.inn !== 'cubic-bezier(.2,.9,.3,1)' || r.js[1] !== r.inn) bad(name, `--m-in is ${r.inn} / ${r.js[1]}`);
    if (!/^linear\(/.test(r.pop) || r.js[2] !== r.pop) bad(name, `--m-pop is not the spring here (${r.pop.slice(0, 30)} / ${String(r.js[2]).slice(0, 30)})`);
    if (r.src) bad(name, `old curves left: ${[...new Set(r.src)].join(', ')}`);
    /* the spring really runs: a pressed tile let go passes 1 a little and comes back */
    await t.p.evaluate(() => document.getElementById('view').scrollTo(0, 330)); await sleep(300);
    const c = await t.xy('.grid .tile');
    await t.p.evaluate(() => __watch(() => +getComputedStyle(document.querySelector('.grid .tile')).scale || 1));
    const cdp = await t.ctx.newCDPSession(t.p); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: c[0], y: c[1] }] }); await sleep(260);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: c[0], y: c[1] + 20 }] }); await sleep(30); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(500);
    const sc = await t.p.evaluate(() => __stop()), top = Math.max(...sc);
    if (Math.min(...sc) > .975) notes.push(`${name}: the tile was not pressed in this run`); else if (top < 1.0005 || top > 1.01) bad(name, `a pressed tile let go peaks at ${top.toFixed(4)} (a spring: a little over 1)`);
    await done(t, name); };

  tests['press: every other button gives under the finger and springs back'] = async () => { const name = 'press';
    const t = await open(); const cdp = await t.ctx.newCDPSession(t.p), T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
    const probe = async (sel, want, label, goes) => { const c = await t.xy(sel); if (!c) return bad(name, `no ${sel}`);
      await t.p.evaluate(s => __watch(() => { const e = document.querySelector(s); return e ? +getComputedStyle(e).scale || 1 : null; }), sel);
      await T('touchStart', [{ x: c[0], y: c[1] }]); await sleep(160); await T('touchEnd', []); await sleep(450);
      const sc = (await t.p.evaluate(() => __stop())).filter(v => v != null), lo = Math.min(...sc), hi = Math.max(...sc);
      let jump = 0; for (let i = 1; i < sc.length; i++) jump = Math.max(jump, Math.abs(sc[i] - sc[i - 1]));
      if (lo > want + .005) bad(name, `${label}: gives only to ${lo.toFixed(3)} (want ${want})`);
      if (goes) { notes.push(`${name}: ${label} gives to ${lo.toFixed(3)} (the page closes under it)`); return; }
      if (hi < 1.0003) bad(name, `${label}: no spring on the way back (peak ${hi.toFixed(4)})`);
      if (Math.abs(sc[sc.length - 1] - 1) > .002) bad(name, `${label}: does not come back (${sc[sc.length - 1]})`);
      if (jump > (1 - want) * .8) bad(name, `${label}: jumps ${jump.toFixed(3)} in one frame`);
      notes.push(`${name}: ${label} ${lo.toFixed(3)} → peak ${hi.toFixed(4)} → 1`); };
    await t.tapEl('#tab-menu'); await sleep(700);
    /* a finger that slides lets go at once */
    const c = await t.xy('.m-row[data-m="lang"]'); await T('touchStart', [{ x: c[0], y: c[1] }]); await sleep(120); await T('touchMove', [{ x: c[0], y: c[1] + 30 }]); await sleep(150);
    const held = await t.p.evaluate(() => +getComputedStyle(document.querySelector('.m-row[data-m="lang"]')).scale || 1); await T('touchEnd', []); await sleep(300);
    if (held < .995) bad(name, `a sliding finger still holds the tile in (${held})`);
    await probe('.m-row[data-m="lang"]', .97, 'Menu tile');
    await t.tapEl('#tab-home'); await sleep(700); await t.p.evaluate(() => preview('nobodys-home')); await sleep(1100);
    if (!(await t.xy('.part[data-ep="1"]'))) { await t.tapEl('.tile'); await sleep(1100); }
    await probe('.part[data-ep="1"]', .97, 'part');
    await probe('#pv-back', .88, 'page ✕', true);
    await done(t, name); };

  tests['edge: what scrolls under the top dissolves over 24 px'] = async () => { const name = 'edge';
    const t = await open({ ls: { favs: ['grave', 'clown', 'two-knocks', 'nobodys-home', 'birdie', 'sublet', 'sublet', 'blue-sky', 'call-light', 'pink-boots'] } });
    const at = (id, y) => t.p.evaluate(([id, y]) => new Promise(r => { const e = document.getElementById(id); e.scrollTop = y; const got = e.scrollTop;
      requestAnimationFrame(() => requestAnimationFrame(() => { const g = document.querySelector('.edge-top'), er = e.getBoundingClientRect(), gr = g?.getBoundingClientRect();
        r({ got, o: g && g.isConnected ? +getComputedStyle(g).opacity : 0, top: gr ? Math.abs(gr.top - er.top) < 1 && Math.abs(gr.width - er.width) < 1 : null }); })); }), [id, y]);
    for (const [tab, id] of [['home', 'view'], ['fav', 'view'], ['search', 'results']]) {
      await t.tapEl('#tab-' + tab); await sleep(600);
      const a = await at(id, 0), b2 = await at(id, 12), c = await at(id, 200);
      if (a.o > 0) bad(name, `${tab}: the edge shows at the very top (${a.o})`);
      if (c.got < 24) { notes.push(`${name}: ${tab} too short to scroll here`); continue; }
      if (c.o < .99 || !c.top) bad(name, `${tab}: no dissolve over the list's top when scrolled (${JSON.stringify(c)})`);
      if (b2.o < .4 || b2.o > .6) bad(name, `${tab}: 12 px of scroll gives ${b2.o} (want 0.5)`);
      await at(id, 200); }
    /* a tab change takes it away at once */
    await t.tapEl('#tab-menu'); await sleep(300);
    if (await t.p.evaluate(() => +getComputedStyle(document.querySelector('.edge-top')).opacity) > 0) bad(name, 'the edge stays on the next tab');
    await done(t, name); };

  tests['retap: the open tab tapped again glides to the top'] = async () => { const name = 'retap';
    const t = await open();
    for (const [tab, id] of [['home', 'view'], ['search', 'results']]) {
      await t.tapEl('#tab-' + tab); await sleep(700);
      await t.p.evaluate(id => { const e = document.getElementById(id); e.scrollTop = 900; e.dataset.same = '1'; }, id); await sleep(200);
      await t.p.evaluate(id => __watch(() => document.getElementById(id)?.scrollTop ?? -1), id);
      await t.tapEl('#tab-' + tab); await sleep(800);
      const ys = await t.p.evaluate(() => __stop()); const same = await t.p.evaluate(id => document.getElementById(id)?.dataset.same === '1', id);
      const mid = ys.filter(y => y > 1 && y < 880).length; let up = true; for (let i = 1; i < ys.length; i++) if (ys[i] > ys[i - 1] + .5) up = false;
      if (!same) bad(name, `${tab}: the page was built anew`);
      if (ys[ys.length - 1] > .5) bad(name, `${tab}: ends at ${ys[ys.length - 1]}, not the top`);
      if (mid < 8) bad(name, `${tab}: only ${mid} frames on the way (a jump, not a glide)`);
      if (!up) bad(name, `${tab}: the glide goes back down somewhere`);
      notes.push(`${name}: ${tab} ${mid} frames from 900 to 0`); }
    await done(t, name); };

  tests['genre build: a genre change makes only the cards in sight in its frame'] = async () => { const name = 'genre build';
    const t = await open();
    await t.tapEl('#g-horror'); await sleep(900);
    await t.p.evaluate(() => __watch(() => document.querySelectorAll('#grid .tile').length));
    await t.tapEl('#g-all'); await sleep(1600);
    const ns = (await t.p.evaluate(() => __stop())), n0 = await t.p.evaluate(() => STORIES.length), first = ns.find(n => n !== ns[0]);
    if (first > 16) bad(name, `${first} cards made in the change's frame (want only those in sight)`);
    if (ns[ns.length - 1] !== n0) bad(name, `${ns[ns.length - 1]} of ${n0} cards in the end`);
    notes.push(`${name}: ${first} cards in the frame, ${n0} after ${ns.findIndex(n => n === n0)} frames`);
    await done(t, name); };

  tests['rewind again: "Back to a choice" while the last rewind still moves styles the chat once, not per message'] = async () => { const name = 'rewind again';
    const t = await open({ size: SMALL }), cdp = await t.ctx.newCDPSession(t.p); await cdp.send('Performance.enable');
    const m = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value]));
    await t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'haunted'), e = s.episodes[0], path = [e.start]; let n = 0;
      for (;;) { const nd = e.nodes[path.at(-1)]; n += nd.messages.length; if (!nd.choices) break; n++; path.push(nd.choices[0].next); }
      const q = prog(s); q.ep = 0; q.pos[0] = n; q.path = path; setProg(s, q); openStory('haunted', 0); }); await sleep(1500);
    const back = () => t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'haunted'), e = s.episodes[0], q = prog(s); q.path = q.path.slice(0, q.path.length - 1);
      let n = 0; q.path.forEach((id, j) => { n += e.nodes[id].messages.length + (j ? 1 : 0); }); q.pos[0] = n; setProg(s, q); openStory('haunted', 0, { back: 1 }); });
    await back(); await sleep(300);                                  // the first rewind is still moving (its messages leaving, the rest coming down)
    const a = await m(); await back(); const z = await m(), n = z.RecalcStyleCount - a.RecalcStyleCount;
    if (n > 40) bad(name, `the chat was styled ${n} times in the tap (once per message: Safari's 90–150 ms frame, BUGS 271)`);
    notes.push(`${name}: styled ${n} times, laid out ${z.LayoutCount - a.LayoutCount} times`);
    await sleep(1500); if (!(await t.p.evaluate(() => document.querySelectorAll('#layer .screen .opt').length))) bad(name, 'no answers after the rewind');
    await done(t, name); };
  tests['lang pick: picking a language never lays the kept tabs out again in the tap'] = async () => { const name = 'lang pick';
    const t = await open(), cdp = await t.ctx.newCDPSession(t.p), worst = [];
    for (const i of [1, 2, 0]) {
      await t.tapEl('#tab-home'); await sleep(900); await t.tapEl('#tab-menu'); await sleep(900);   // Home kept alive behind the Menu
      await t.tapEl('[data-m="lang"]'); await sleep(900);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      await t.p.evaluate(() => __watch(() => ({ t: performance.now(), tick: Math.max(0, ...[...document.querySelectorAll('#view .m-row:not(.l) .m-tick')].map(e => { let o = 1; for (let a = e; a && a !== document.body; a = a.parentElement) o *= +getComputedStyle(a).opacity; return o; })) })));
      await t.tapEl(`.m-row[data-i="${i}"]`); await sleep(900);
      const f = await t.p.evaluate(() => __stop()); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
      worst.push(Math.round(Math.max(...f.slice(1).map((x, k) => x.t - f[k].t)))); await sleep(400);
      const ghost = Math.max(...f.map(x => x.tick)); if (ghost > .03) bad(name, `language ${i}: a tick shows on a Menu tile (opacity ${ghost.toFixed(2)}) while the Menu comes back`);
      const lang = await t.p.evaluate(() => [document.documentElement.lang, document.querySelector('#view [data-m="lang"] .m-v')?.textContent]);
      if (lang[0] !== ['en', 'de', 'fr', 'es', 'ru'][i]) bad(name, `language ${i}: the app speaks ${lang[0]}`); }
    const med = [...worst].sort((x, y) => x - y)[1];
    if (med > 95) bad(name, `longest frame after a pick ${worst.join(' / ')} ms with the CPU 4x slower (was 117–267: every kept tab laid out again, BUGS 274)`);
    notes.push(`${name}: longest frame ${worst.join(' / ')} ms (CPU 4x)`);
    await done(t, name); };
  tests['reel: windowed, whole rows with covers, opens the row it stopped on; the words rise in'] = async () => { const name = 'reel';
    for (const size of [PHONES.iphoneSE, { width: 430, height: 932 }]) { const t = await open({ size }), { p } = t;
      const cdp = await t.ctx.newCDPSession(p), T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
      for (let run = 0; run < 3; run++) {
        await p.evaluate(() => document.getElementById('view').scrollTo(0, 1e6)); await sleep(1200);
        await p.evaluate(() => __watch(() => { const reel = document.querySelector('.rnd .reel'); if (!reel || !document.querySelector('.rnd.on')) return null; const w = reel.getBoundingClientRect(), rows = [...document.querySelectorAll('.rnd .strip .row')];
          const seen = rows.filter(r => { const b = r.getBoundingClientRect(); return b.bottom > w.top + .5 && b.top < w.bottom - .5; });
          const h = document.getElementById('pull-hint');
          return { n: rows.length, seen: seen.length, cover: seen.every(r => { const im = r.querySelector('img.cover'); return !im || (im.complete && im.naturalWidth > 0); }),
            gap: seen.length === 2 ? seen[1].getBoundingClientRect().top - seen[0].getBoundingClientRect().bottom : 0, word: h.textContent, go: h.classList.contains('go'), ho: +getComputedStyle(h).opacity }; }));
        const x = t.W / 2, y = t.H - 120, L = 320 + 260 * run; await T('touchStart', [{ x, y }]);
        for (let k = 1; k <= 30; k++) { await T('touchMove', [{ x, y: y - L * k / 30 }]); await sleep(16); }
        await T('touchEnd', []); await sleep(280);
        const landed = await p.evaluate(() => { const w = document.querySelector('.rnd .reel').getBoundingClientRect(); const r = [...document.querySelectorAll('.rnd .strip .row')].find(r => Math.abs(r.getBoundingClientRect().top - w.top) < 2); return r?.querySelector('b').textContent; });
        await sleep(1100);
        const f = (await p.evaluate(() => __stop())).filter(Boolean), opened = await p.evaluate(() => document.querySelector('#layer .sheet h1')?.textContent);
        const tag = `${size.width} run ${run + 1}`;
        if (!f.length) { bad(name, `${tag}: the reel did not come out`); continue; }
        const many = f.filter(x => x.n > 2); if (many.length) bad(name, `${tag}: ${many[0].n} rows on the page (the window shows two)`);
        if (f.some(x => !x.seen)) bad(name, `${tag}: a frame with an empty window`);
        if (f.some(x => !x.cover)) bad(name, `${tag}: a row in the window without its cover`);
        if (f.some(x => Math.abs(x.gap) > .5)) bad(name, `${tag}: rows in the window are not one strip (gap ${f.find(x => Math.abs(x.gap) > .5).gap.toFixed(1)} px)`);
        if (!landed || landed !== opened) bad(name, `${tag}: stopped on "${landed}", opened "${opened}"`);
        const words = [...new Set(f.map(x => x.word))]; if (!words.includes('Release for a random story')) bad(name, `${tag}: no "Release" (${words.join(' / ')})`);
        if (!f.some(x => x.go && x.word.startsWith('Release'))) bad(name, `${tag}: "Release" is not set apart`);
        const cut = f.findIndex((x, i) => i && x.word !== f[i - 1].word); if (cut > 0 && f[cut].ho > .9) bad(name, `${tag}: the new words appear at once (opacity ${f[cut].ho.toFixed(2)})`);
        await p.evaluate(() => { const s = document.querySelector('#layer .sheet'); s?.querySelector('.x, #pv-x, [aria-label="Close"]')?.click(); }); await sleep(900);
        await p.evaluate(() => { document.querySelectorAll('#layer .sheet').forEach(s => s.remove()); }); await sleep(200);
      }
      await done(t, name); }
    /* the pull's first frames with the CPU 4x slower (they were 74–93 ms: all 225 rows painted as the reel turned visible) */
    const t = await open({ size: PHONES.iphoneSE }), { p } = t, cdp = await t.ctx.newCDPSession(p); const T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
    await sleep(1500); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await p.evaluate(() => document.getElementById('view').scrollTo(0, 1e6)); await sleep(1800);
    await p.evaluate(() => { window.__f = []; let last = performance.now(); const f = t => { __f.push(t - last); last = t; if (window.__on) requestAnimationFrame(f); }; window.__on = true; requestAnimationFrame(f); });
    const x = t.W / 2; await T('touchStart', [{ x, y: t.H - 150 }]); for (let k = 1; k <= 16; k++) { await T('touchMove', [{ x, y: t.H - 150 - 220 * k / 16 }]); await sleep(16); } await sleep(100);
    const fr = await p.evaluate(() => { __on = false; return __f.slice(1); }); await T('touchEnd', []); await sleep(1200);
    const max = Math.max(...fr); notes.push(`reel: longest frame of the pull ${max.toFixed(0)} ms (CPU 4x, 375)`);
    if (max > 67) bad(name, `a frame of ${max.toFixed(0)} ms as the pull begins (CPU 4x)`);
    await done(t, name); };

  tests['toast: the same words again stay and nod, no fade over itself'] = async () => { const name = 'toast';
    const t = await open(), { p } = t;
    await p.evaluate(() => toast('Hello')); await sleep(500);
    await p.evaluate(() => __watch(() => [...document.querySelectorAll('.toast')].map(e => +getComputedStyle(e).opacity)));
    await p.evaluate(() => toast('Hello')); await sleep(350);
    const f = await p.evaluate(() => __stop());
    if (f.some(x => x.length > 1)) bad(name, 'two toasts over each other');
    if (f.some(x => x.length && x[0] < .99)) bad(name, `the toast faded (opacity ${Math.min(...f.map(x => x[0] ?? 1)).toFixed(2)})`);
    await sleep(1600); if (!await p.evaluate(() => document.querySelector('.toast'))) bad(name, 'the toast did not stay its full time again');
    await p.evaluate(() => toast('Other')); await sleep(500);
    const n = await p.evaluate(() => [...document.querySelectorAll('.toast')].map(e => e.textContent).join());
    if (n !== 'Other') bad(name, `other words: ${n}`);
    await done(t, name); };

  /* Motion 7: endings found are remembered; a new one fills its dot with a pop (once), the page shows it next time */
  tests['endings: a new ending fills its dot once, remembered on the story page'] = async () => { const name = 'endings';
    const t = await open();
    const reach = () => t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'do-not-disturb'), e = s.episodes[0];
      const path = [e.start]; while (!e.nodes[path.at(-1)].ending) path.push(e.nodes[path.at(-1)].choices[0].next);
      let n = 0; path.forEach((id, k) => { n += e.nodes[id].messages.length + (k ? 1 : 0); });
      localStorage.setItem('squeal:p:do-not-disturb', JSON.stringify({ ep: 0, pos: [n - 1], path, v: s.v })); openStory('do-not-disturb', 0); return '0:' + path.at(-1); });
    const page0 = await t.p.evaluate(() => { const d = document.createElement('div'); d.innerHTML = sheetHTML(STORIES.find(x => x.id === 'do-not-disturb'), true); return d.querySelectorAll('.edots').length; });
    if (page0) bad(name, 'dots on the page before any ending is found');
    const key = await reach(); await sleep(1300);
    for (let k = 0; k < 4 && !(await t.p.evaluate(() => !!document.querySelector('.screen .end'))); k++) { await t.tapEl('.screen #foot'); await sleep(700); }
    await sleep(200);
    const e1 = await t.p.evaluate(() => { const d = document.querySelector('.screen .end .edots'); return d && { n: d.children.length, on: d.querySelectorAll('.on').length, fresh: d.querySelectorAll('.fresh').length, anim: [...d.querySelectorAll('.fresh')].map(i => getComputedStyle(i).animationName).join() }; });
    const saved = await t.p.evaluate(() => JSON.parse(localStorage.getItem('squeal:ends') || '{}')['do-not-disturb'] || []);
    if (!e1 || e1.n !== 4 || e1.on !== 1 || e1.fresh !== 1 || !/edotInEnd/.test(e1.anim)) bad(name, `the end has no fresh dot (${JSON.stringify(e1)})`);
    if (saved.length !== 1 || saved[0] !== key) bad(name, `ending not remembered (${JSON.stringify(saved)})`);
    /* reached again: filled, no pop */
    await t.p.evaluate(() => document.querySelector('.screen #back').click()); await sleep(900);
    await reach(); await sleep(1300);
    for (let k = 0; k < 4 && !(await t.p.evaluate(() => !!document.querySelector('.screen .end'))); k++) { await t.tapEl('.screen #foot'); await sleep(700); }
    const e2 = await t.p.evaluate(() => { const d = document.querySelector('.screen .end .edots'); return d && { on: d.querySelectorAll('.on').length, fresh: d.querySelectorAll('.fresh').length }; });
    if (!e2 || e2.on !== 1 || e2.fresh) bad(name, `the same ending pops again (${JSON.stringify(e2)})`);
    await t.p.evaluate(() => document.querySelector('.screen #back').click()); await sleep(900);
    /* the page: the dot pops the first time it is shown, then just stands */
    const pg = async () => { await t.p.evaluate(() => preview('do-not-disturb')); await sleep(900);
      const r = await t.p.evaluate(() => { const d = document.querySelector('#layer .sheet .pill.ix .edots'); return d && { on: d.querySelectorAll('.on').length, fresh: d.querySelectorAll('.fresh').length, label: d.closest('.pill').getAttribute('aria-label') }; });
      await t.p.evaluate(() => document.getElementById('pv-back').click()); await sleep(800); return r; };
    const p1 = await pg(), p2 = await pg();
    if (!p1 || p1.on !== 1 || p1.fresh !== 1 || !/1 of 4 found/.test(p1.label)) bad(name, `page dots, first time (${JSON.stringify(p1)})`);
    if (!p2 || p2.on !== 1 || p2.fresh) bad(name, `page dots, second time (${JSON.stringify(p2)})`);
    notes.push(`endings: end ${JSON.stringify(e1)}, page ${JSON.stringify(p1)} → ${JSON.stringify(p2)}`);
    await done(t, name); };

  /* BUGS #287: a story in parts — the end card shows only this part's dots ("Part 1 · Ending n of 4" over 4 dots, not 8);
     the story page shows them all, grouped by part (4 px more between groups), and fits at 320 px */
  tests['endings in parts: the end card counts this part, the page groups by part'] = async () => { const name = 'ends parts';
    const id = 'one-thousand-souls', t = await open({ size: SMALL });
    await t.p.evaluate(id => { const s = STORIES.find(x => x.id === id), e = s.episodes[0];
      const path = [e.start]; while (!e.nodes[path.at(-1)].ending) path.push(e.nodes[path.at(-1)].choices[0].next);
      let n = 0; path.forEach((nid, k) => { n += e.nodes[nid].messages.length + (k ? 1 : 0); });
      localStorage.setItem('squeal:ends', JSON.stringify({ [id]: ['1:' + Object.keys(s.episodes[1].nodes).find(k => s.episodes[1].nodes[k].ending)] }));
      localStorage.setItem('squeal:p:' + id, JSON.stringify({ ep: 0, pos: [n - 1], path, v: s.v })); openStory(id, 0); }, id);
    await sleep(1300);
    for (let k = 0; k < 4 && !(await t.p.evaluate(() => !!document.querySelector('.screen .end'))); k++) { await t.tapEl('.screen #foot'); await sleep(700); }
    await sleep(200);
    const e = await t.p.evaluate(() => { const d = document.querySelector('.screen .end .edots'); return d && { n: d.children.length, on: d.querySelectorAll('.on').length, fresh: d.querySelectorAll('.fresh').length, g: d.querySelectorAll('.g').length, label: d.getAttribute('aria-label') }; });
    if (!e || e.n !== 4 || e.on !== 1 || e.fresh !== 1 || e.g || !/1 of 4 found/.test(e.label || '')) bad(name, `end card of part 1 (${JSON.stringify(e)})`);
    await t.p.evaluate(() => document.querySelector('.screen #back').click()); await sleep(900);
    await t.p.evaluate(id => preview(id), id); await sleep(900);
    const pg = await t.p.evaluate(() => { const d = document.querySelector('#layer .sheet .pill.ix .edots'); if (!d) return null; const is = [...d.children], r = d.getBoundingClientRect(), pill = d.closest('.pill').getBoundingClientRect();
      const gaps = is.slice(1).map((x, k) => Math.round(x.getBoundingClientRect().left - is[k].getBoundingClientRect().right));
      return { n: is.length, on: d.querySelectorAll('.on').length, gaps, w: Math.round(is[0].getBoundingClientRect().width), fit: r.right <= pill.right + .5 && pill.right <= innerWidth, label: d.closest('.pill').getAttribute('aria-label') }; });
    const small = pg && pg.gaps.filter(x => x < 4), big = pg && pg.gaps.filter(x => x >= 4);
    if (!pg || pg.n !== 8 || pg.on !== 2 || pg.w !== 5 || big.length !== 1 || pg.gaps.indexOf(big[0]) !== 3 || big[0] - small[0] !== 4 || !pg.fit || !/2 of 8 found/.test(pg.label)) bad(name, `story page groups (${JSON.stringify(pg)})`);
    notes.push(`ends parts: end ${JSON.stringify(e)}, page ${JSON.stringify(pg)}`);
    await done(t, name); };

  /* Motion 7: first-use hints — the Favourites row peeks once, the fear dial glides once; never again, never over a touch */
  tests['hints: favourites row peeks and the dial glides, once for good'] = async () => { const name = 'hints';
    const t = await open({ ls: { favs: ['do-not-disturb', 'birdie'] } });
    const peek = async () => { await t.tapEl('#tab-fav'); await t.p.evaluate(() => __watch(() => { const c = document.querySelector('.row-card'); return c ? Math.round((c.querySelector('.face').getBoundingClientRect().left - c.getBoundingClientRect().left) * 10) / 10 : 0; })); await sleep(2500); return (await t.p.evaluate(() => __stop())); };
    const f1 = await peek(), min1 = Math.min(...f1), last1 = f1.at(-1);
    if (min1 > -50 || Math.abs(last1) > .5) bad(name, `favourites: no peek or not back home (min ${min1}, last ${last1})`);
    await t.tapEl('#tab-search'); await sleep(200);
    const dial = () => t.p.evaluate(() => __watch(() => { const b = document.querySelector('#fear .lv button'); return b ? parseFloat(getComputedStyle(b).translate) || 0 : 0; }));
    await dial(); await sleep(2400); const d1 = await t.p.evaluate(() => __stop());
    if (Math.min(...d1) > -30 || d1.at(-1) !== 0) bad(name, `dial: no glide or not home (min ${Math.min(...d1)}, last ${d1.at(-1)})`);
    const lvl = await t.p.evaluate(() => fearLevel);
    if (lvl !== 3) bad(name, `the dial's glide chose a level (${lvl})`);
    /* a jump between frames of more than 12 px would be a cut */
    const jumps = [f1, d1].map(a => Math.max(0, ...a.slice(1).map((v, k) => Math.abs(v - a[k]))));
    if (jumps.some(j => j > 16)) bad(name, `a jump in a hint (${jumps.join(' / ')} px a frame)`);
    /* reload: never again (tabs built anew) */
    await t.p.reload(); await sleep(1500);
    const f2 = await peek(); if (Math.min(...f2) < -.5) bad(name, 'favourites peeked a second time');
    await t.tapEl('#tab-search'); await sleep(200); await dial(); await sleep(1500); const d2 = await t.p.evaluate(() => __stop());
    if (Math.min(...d2) < 0) bad(name, 'the dial glided a second time');
    notes.push(`hints: row peek to ${min1} px, dial to ${Math.min(...d1).toFixed(1)} px, largest step ${jumps.map(j => j.toFixed(1)).join(' / ')} px`);
    await done(t, name);
    /* a touch before the hint: none, and it is kept for later */
    const t2 = await open({ ls: { favs: ['do-not-disturb'] } }); await t2.tapEl('#tab-search'); await sleep(150); await t2.tap(t2.W / 2, t2.H * .8);
    await sleep(1600); const h = await t2.p.evaluate(() => JSON.parse(localStorage.getItem('squeal:hints') || '{}'));
    if (h.dial) bad(name, 'the dial hint was used up by a touch before it'); await done(t2, name); };

  /* BUGS 282 (critic): a tab switch while the reel settles — on the way back to Home the reel is put away, not left out */
  tests['reel tab: away and back mid-spin, the reel is put away'] = async () => { const name = 'reel tab';
    const t = await open({ size: PHONES.iphoneSE }), { p } = t, x = t.W / 2;
    await p.evaluate(() => document.getElementById('view').scrollTo(0, 1e6)); await sleep(1200);
    const cdp = await t.ctx.newCDPSession(p), T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
    await T('touchStart', [{ x, y: t.H - 150 }]); for (let k = 1; k <= 16; k++) { await T('touchMove', [{ x, y: t.H - 150 - 220 * k / 16 }]); await sleep(16); } await sleep(100); await T('touchEnd', []);
    await sleep(150); await t.tapEl('#tab-search'); await sleep(500); await t.tapEl('#tab-home'); await sleep(1000);
    const st = await p.evaluate(() => ({ cls: document.querySelector('.rnd')?.className, say: document.querySelector('#pull-hint')?.textContent, tr: document.getElementById('view').style.transform }));
    if (/\bon\b|ready/.test(st.cls || '')) bad(name, `the reel is left out after the tab came back (${JSON.stringify(st)})`);
    await done(t, name); };

  tests['fast remove: rows swiped away every 0.2 s all go'] = async () => { const name = 'fast remove';
    const favs = ['grave', 'clown', 'two-knocks', 'love-till-death', 'skinless', 'nobodys-home', 'tell-the-bees', 'haunted'];
    const t = await open({ ls: { favs, hints: { swipe: true } } }), { p } = t; await t.tapEl('#tab-fav'); await sleep(700);
    const n0 = await p.evaluate(() => favs().length); let swiped = 0;
    for (let k = 0; k < 6; k++) { const r = await p.evaluate(() => { const c = document.querySelector('.row-card'); if (!c) return null; const q = c.getBoundingClientRect(); return [q.right - 30, q.top + q.height / 2]; });
      if (!r) break; await t.drag(r[0], r[1], r[0] - 260, r[1], 8); swiped++; await sleep(90); }   // (as the critic's edge.js: ~0.2 s from swipe to swipe)
    await sleep(1200);
    const left = await p.evaluate(() => ({ favs: favs().length, rows: document.querySelectorAll('.row-card').length, out: document.querySelectorAll('.row-out').length }));
    if (left.favs !== n0 - swiped || left.rows !== left.favs || left.out) bad(name, `${swiped} quick swipes took ${n0 - left.favs} rows (${JSON.stringify(left)})`);
    /* the row on its way out is out of the list's gestures at once, with the same look */
    const r = await p.evaluate(() => { const c = document.querySelector('.row-card'); c.dataset.w = '1'; const q = c.getBoundingClientRect(); return [q.right - 30, q.top + q.height / 2]; });
    await t.drag(r[0], r[1], r[0] - 260, r[1], 8); await sleep(40);
    const g = await p.evaluate(() => { const c = document.querySelector('[data-w]'); return c && { card: c.classList.contains('row-card'), pe: getComputedStyle(c).pointerEvents, red: getComputedStyle(c.querySelector('.remove')).backgroundColor, abs: getComputedStyle(c.querySelector('.remove')).position }; });
    if (!g || g.card || g.pe !== 'none' || g.abs !== 'absolute') bad(name, `the leaving row still takes gestures or lost its look (${JSON.stringify(g)})`);
    await done(t, name); };

  tests['reel scroll: scrolled up mid-spin, no story page, the reel sinks back calmly'] = async () => { const name = 'reel scroll';
    for (const at of [60, 250]) { const t = await open({ size: PHONES.iphoneSE }), { p } = t, x = t.W / 2;
      await p.evaluate(() => document.getElementById('view').scrollTo(0, 1e6)); await sleep(1200);
      const cdp = await t.ctx.newCDPSession(p), T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
      await T('touchStart', [{ x, y: t.H - 150 }]); for (let k = 1; k <= 16; k++) { await T('touchMove', [{ x, y: t.H - 150 - 220 * k / 16 }]); await sleep(16); } await sleep(100); await T('touchEnd', []);
      await sleep(at);
      await p.evaluate(() => __watch(() => { const s = document.querySelector('.rnd .slot'), v = document.getElementById('view'); return { on: document.querySelector('.rnd').classList.contains('on'), y: s ? new DOMMatrix(getComputedStyle(s).transform).f : 0, v: new DOMMatrix(getComputedStyle(v).transform).f }; }));
      await T('touchStart', [{ x, y: t.H * .3 }]); for (let k = 1; k <= 10; k++) { await T('touchMove', [{ x, y: t.H * .3 + 30 * k }]); await sleep(16); } await T('touchEnd', []);
      await sleep(1500); const f = await p.evaluate(() => __stop());
      const st = await p.evaluate(() => ({ pv: !!document.querySelector('#pv-read') && document.querySelector('#pv-read').getBoundingClientRect().height > 0, cls: document.querySelector('.rnd').className, say: document.querySelector('#pull-hint')?.textContent, tr: document.getElementById('view').style.transform }));
      if (st.pv) bad(name, `${at} ms: the story page popped out after the page was scrolled up`);
      if (/\bon\b|ready|chosen/.test(st.cls) || st.tr && st.tr !== 'none') bad(name, `${at} ms: the reel is left out (${JSON.stringify(st)})`);
      /* calm: the page comes down over several frames, never more than 40 px a frame */
      const k0 = f.findIndex(q => !q.on), moving = f.slice(0, k0 < 0 ? f.length : k0).filter((q, k, a) => k && Math.abs(q.v - a[k - 1].v) > .5).length;
      let jump = 0; for (let k = 1; k < f.length; k++) jump = Math.max(jump, Math.abs(f[k].v - f[k - 1].v));
      notes.push(`reel scroll ${at} ms: ${moving} frames of coming down, largest step ${jump.toFixed(0)} px`);
      if (!st.pv && (moving < 4 || jump > 40)) bad(name, `${at} ms: the reel is not put away calmly (${moving} frames of coming down, largest step ${jump.toFixed(0)} px)`);
      await done(t, name); } };

  tests['drafts: interrupted while they grow in, every draft still shows (or goes with a pick)'] = async () => { const name = 'drafts';
    const W = PHONES.iphoneSE.width, H = PHONES.iphoneSE.height;
    const hold = async (t, x, y, ms) => { await t.T('touchStart', [{ x, y }]); await sleep(ms); await t.T('touchEnd', []); };
    const ways = {
      'two taps on the chat': async t => { await t.tap(W * .87, H * .42); await sleep(150); await t.tap(W * .87, H * .42); },
      'a held message': t => hold(t, 75, 139, 520),
      'a tap on the panel': t => t.tap(W * .34, H - 49),
      'the first one picked at once': async t => { for (let k = 0; k < 40; k++) { const r = await t.xy('.screen #log > .draft[data-k="0"]');
        if (r) await t.tap(r[0], r[1]); if (await t.p.evaluate(() => !!document.querySelector('.screen #log > .draft.on') || !document.querySelector('.screen #log > .draft'))) break; await sleep(25); } },
      'two taps, a hold, a tap (chaos seed 364)': async t => { for (let k = 0; k < 2; k++) { await t.tap(328, 281); await sleep(150); } await hold(t, 75, 139, 520); await t.tap(126, 618); } };
    for (const [way, act] of Object.entries(ways)) { const t = await open({ size: PHONES.iphoneSE, ls: { ui: { choice: 'A' } } });
      await t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'two-knocks'), e = s.episodes[0], ms = e.nodes[e.start].messages;
        ms.at(-1).dur = 1;                                                  // (the voice message before the choice: 1 s of "recording", not 10)
        localStorage.setItem('squeal:p:two-knocks', JSON.stringify({ ep: 0, pos: [ms.length - 1], path: [e.start], v: s.v })); openStory('two-knocks', 0); });
      await sleep(1300);
      await t.p.evaluate(() => { window.__born = {}; __watch(() => { const now = performance.now();
        return [...document.querySelectorAll('.screen .log:not(.log-ghost) > .draft')].map(d => { const k = d.dataset.k; if (!(k in window.__born)) window.__born[k] = now;
          return { k, at: now - window.__born[k], hid: d.style.visibility === 'hidden' }; }); }); });
      await t.tap(W / 2, H * .4);                                           // reads the voice message: the drafts follow it
      await t.p.waitForFunction(() => document.querySelector('.screen #log > .draft'), null, { polling: 'raf', timeout: 8000 });
      await act(t); await sleep(1600);
      const f = await t.p.evaluate(() => __stop()), end = await t.p.evaluate(() => [...document.querySelectorAll('.screen .log:not(.log-ghost) > .draft')].map(d => ({ k: d.dataset.k, hid: d.style.visibility === 'hidden', on: d.classList.contains('on') })));
      const long = f.flat().filter(d => d.hid && d.at > 450); if (long.length) bad(name, `${way}: draft ${long[0].k + 1} hidden in the conversation for ${long.at(-1).at.toFixed(0)} ms`);
      const hid = end.filter(d => d.hid); if (hid.length) bad(name, `${way}: ${hid.length} draft(s) left hidden (${end.length} in the chat)`);
      const picked = await t.p.evaluate(() => { const e = STORIES.find(x => x.id === 'two-knocks').episodes[0]; return [...document.querySelectorAll('.screen #log > .msg.me')].some(m => m.textContent === e.nodes[e.start].choices[0].text); });
      if (way.includes('picked') ? !picked || end.length : end.length !== 2) bad(name, `${way}: ${end.length} draft(s) in the chat${way.includes('picked') ? `, the answer sent: ${picked}` : ', 2 expected'}`);
      notes.push(`drafts, ${way}: hidden at most ${Math.max(0, ...f.flat().filter(d => d.hid).map(d => d.at)).toFixed(0)} ms`);
      await done(t, name); } };

  /* BUGS 289 (critic's capwrap.js): "8 MIN" stood as "8" over "MIN" at 320 px. Each story's page is made by the page's own
     code (sheetHTML + fitCap) at the page's real size and style; nothing may wrap or run past the right edge */
  tests['caption: the story page caption stays on one line'] = async () => { const name = 'caption'; let checked = 0; const lv = {};
    for (const size of [SMALL, PHONES.iphoneSE, { width: 430, height: 932 }]) for (const L of ['en', 'de', 'fr', 'es', 'ru']) for (const found of [false, true]) {
      const t = await open({ size, ls: { lang: JSON.stringify(L) } });
      if (found) { await t.p.evaluate(() => localStorage.setItem('squeal:ends', JSON.stringify(Object.fromEntries(STORIES.map(s => [s.id, s.episodes.flatMap((e, i) => e.nodes ? Object.keys(e.nodes).filter(n => e.nodes[n].ending).map(n => i + ':' + n) : [])]))))); await t.p.reload(); await sleep(1200); }
      const r = await t.p.evaluate(L => { if (LANG !== L) throw new Error('language ' + LANG + ', not ' + L); return STORIES.map(s => { const d = document.createElement('section'); d.className = 'sheet still'; d.style.cssText = `position:fixed;left:0;top:0;width:${innerWidth}px;height:${innerHeight}px;visibility:hidden`;
        d.innerHTML = sheetHTML(s, true); document.body.appendChild(d); if (window.fitCap) fitCap(d, s);
        const sm = d.querySelector('.cap small'), c = d.querySelector('.cap'), tm = d.querySelector('#pv-time'), q = tm.getBoundingClientRect(), lh = parseFloat(getComputedStyle(tm).fontSize) * 1.6;
        const right = Math.max(...[...sm.children].map(e => e.getBoundingClientRect().right)), room = c.getBoundingClientRect().right;
        const out = { id: s.id, wrap: tm.getClientRects().length > 1 || q.height > lh, over: right - room, lv: (sm.className.match(/fit(\d)/) || [0, 0])[1] }; d.remove(); return out; }); }, L);
      checked += r.length; r.forEach(x => { lv[x.lv] = (lv[x.lv] || 0) + 1; });
      const badOnes = r.filter(x => x.wrap || x.over > .5);
      if (badOnes.length) bad(name, `${size.width} ${L}${found ? ' all endings found' : ''}: ${badOnes.length} caption(s) wrap or run over (${badOnes.slice(0, 3).map(x => x.id + (x.wrap ? ' time wraps' : '') + (x.over > .5 ? ' ' + x.over.toFixed(0) + ' px over' : '')).join(', ')})`);
      await done(t, name); }
    /* the real page: opened by a tap at 320 px, Russian, every ending of a long story found */
    const t = await open({ size: SMALL, ls: { lang: '"ru"' } });
    await t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'no-shade'); localStorage.setItem('squeal:ends', JSON.stringify({ 'no-shade': s.episodes.flatMap((e, i) => Object.keys(e.nodes || {}).filter(n => e.nodes[n].ending).map(n => i + ':' + n)) })); preview('no-shade'); });
    await sleep(1500);
    const live = await t.p.evaluate(() => { const tm = document.querySelector('.sheet #pv-time'); if (!tm) return null; const sm = tm.parentNode; return { rects: tm.getClientRects().length, h: tm.getBoundingClientRect().height, over: sm.scrollWidth - sm.clientWidth, cls: sm.className }; });
    if (!live) bad(name, 'the no-shade page did not open'); else if (live.rects > 1 || live.h > 22 || live.over > 0) bad(name, `the open page at 320 px (ru, all found): ${JSON.stringify(live)}`);
    notes.push(`caption: ${checked} captions on one line; steps used ${JSON.stringify(lv)}; the open page ${JSON.stringify(live)}`);
    await done(t, name); };

  /* BUGS 290 (critic's chaos WebKit 320, seed 496): the phone turned while the story page was opening (or while anything on
     it moved) — the window's new size was let go, and the page stayed 480 px wide at left 44 (made on its side) or 320 px
     wide in a turned window, until it was closed */
  tests['carry: D, the cover flies from the story page into the chat picture and back into the card'] = async () => { const name = 'carry';
    const t = await open({ ls: { ui: { open: 'D' } } });
    const tile = await t.p.evaluate(() => { document.getElementById('view').scrollTo(0, 380); return null; }); await sleep(500);
    const card = await t.p.evaluate(() => { const e = [...document.querySelectorAll('.tile[data-id]')].find(e => { const r = e.getBoundingClientRect(); return r.top > 80 && r.bottom < innerHeight - 100; }); e.dataset.w = 'card'; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }; });
    await t.tap(card.x, card.y); await sleep(1000);
    await t.p.evaluate(() => __watch(() => { const d = document.querySelector('.carry.round'), av = document.querySelector('.screen .avatar'), sc = document.querySelector('.screen');
      const r = d?.getBoundingClientRect(), a = av?.getBoundingClientRect();
      return { n: document.querySelectorAll('.carry').length, d: r ? { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, o: +getComputedStyle(d).opacity } : null,
        av: av ? +getComputedStyle(av).opacity : null, a: a ? { x: a.left + a.width / 2, y: a.top + a.height / 2 } : null, sc: sc ? +getComputedStyle(sc).opacity : null, t: performance.now() }; }));
    await t.tapEl('#pv-read'); await sleep(900);
    const f = await t.p.evaluate(() => __stop()), fl = f.filter(x => x.d);
    if (fl.length < 8) bad(name, `the cover's flight has only ${fl.length} frames`);
    else { for (let k = 1; k < fl.length; k++) if (fl[k].d.w > fl[k - 1].d.w + .5) { bad(name, `the flying cover grows back (${fl[k - 1].d.w.toFixed(0)} → ${fl[k].d.w.toFixed(0)} px)`); break; }
      const end = f.at(-1).a, d0 = fl[0].d; let far = Math.hypot(d0.x - end.x, d0.y - end.y);
      for (const x of fl) { const dd = Math.hypot(x.d.x - end.x, x.d.y - end.y); if (dd > far + 2) { bad(name, `the cover turns away from the chat picture (${far.toFixed(0)} → ${dd.toFixed(0)} px)`); break; } far = Math.min(far, dd); }
      const last = fl.at(-1).d; if (Math.abs(last.x - end.x) > 3 || Math.abs(last.y - end.y) > 3 || last.w > 45) bad(name, `the cover does not land on the chat picture (${JSON.stringify(last)} vs ${JSON.stringify(end)})`); }
    /* never a frame with neither: once the chat is there, the copy or the picture is seen */
    const gap = f.filter(x => x.sc != null && x.sc > .5 && (x.av ?? 0) < .9 && (!x.d || x.d.o < .9)); if (gap.length) bad(name, `the picture blinks: ${gap.length} frame(s) with neither the copy nor the chat's picture`);
    let st = await t.p.evaluate(() => ({ n: document.querySelectorAll('.carry').length, cv: document.querySelector('.sheet .pv-cover')?.style.visibility, pic: !!document.querySelector('.screen .avatar.pic img, .screen .avatar.pic svg'), o: +getComputedStyle(document.querySelector('.screen')).opacity }));
    if (st.n || st.cv || !st.pic || st.o < .99) bad(name, `after the flight: ${JSON.stringify(st)}`);
    /* ← in D: the chat shrinks into the card it all came from */
    await t.p.evaluate(() => __watch(() => { const sc = document.querySelector('.screen'); return sc ? sc.getBoundingClientRect().width : null; }));
    await t.tapEl('#back'); await sleep(800);
    const ws = (await t.p.evaluate(() => __stop())).filter(x => x != null);
    if (ws.length < 5) bad(name, `← : the chat went in ${ws.length} frames`); else { for (let k = 1; k < ws.length; k++) if (ws[k] > ws[k - 1] + .5) { bad(name, '← : the chat grows while it goes back'); break; }
      if (Math.min(...ws) > card.w * 1.3) bad(name, `← : the chat does not go into the card (narrowest ${Math.min(...ws).toFixed(0)} px, card ${card.w.toFixed(0)})`); }
    st = await t.p.evaluate(() => ({ s: document.querySelectorAll('.screen, .sheet, .carry').length, card: getComputedStyle(document.querySelector('[data-w="card"]')).visibility }));
    if (st.s || st.card !== 'visible') bad(name, `← left ${JSON.stringify(st)}`);
    /* ← mid-flight, and a storm of taps: nothing is left behind */
    for (const wait of [60, 160, 300]) { await t.tap(card.x, card.y); await sleep(900); await t.tapEl('#pv-read'); await sleep(wait); await t.tapEl('#back'); await sleep(900);
      st = await t.p.evaluate(() => ({ s: document.querySelectorAll('.screen, .sheet, .carry').length, hid: [...document.querySelectorAll('[data-id]')].filter(e => getComputedStyle(e).visibility === 'hidden').length }));
      if (st.s || st.hid) bad(name, `← ${wait} ms into the flight left ${JSON.stringify(st)}`); }
    /* a swipe opens the chat its own way (it slides; no copy flies) */
    await t.tap(card.x, card.y); await sleep(1000); await t.drag(t.W * .8, t.H * .6, t.W * .2, t.H * .6, 8); await sleep(80);
    if (await t.p.evaluate(() => document.querySelectorAll('.carry').length)) bad(name, 'a swipe made the cover fly');
    await sleep(700); await done(t, name);
    /* reduced motion: at once, no copy */
    const r = await open({ ls: { ui: { open: 'D' } }, reduce: true });
    await r.p.evaluate(() => { lastCard = document.querySelector('.tile[data-id]'); preview(lastCard.dataset.id); }); await sleep(400);
    await r.tapEl('#pv-read'); await sleep(30);
    st = await r.p.evaluate(() => ({ n: document.querySelectorAll('.carry').length, a: document.querySelector('.screen')?.getAnimations().length }));
    if (st.n || st.a) bad(name, `reduced motion: the cover still flies (${JSON.stringify(st)})`);
    await done(r, name); };

  /* BUGS 293 (critic's carry.js, Safari 320): ← while the chat's opening still ran gave one frame of 130–370 ms (A and D).
     The doodles' landing carried on under the chat's way out — every doodle moved by hand each frame, new ones made, then
     the plain wallpaper swapped in — and in D the card was measured after the tap had already changed the page. Now a
     chat on its way out holds its doodles still and the card is measured first. Counted, not timed: the doodle layer
     must not change once ← is tapped (the old build changed it 100+ times in 0.25 s); the frames are noted (CPU 4x) */
  tests['cut short: ← during the opening stops the opening\'s own work (doodles hold still), nothing left behind'] = async () => { const name = 'cut short';
    for (const v of ['A', 'D']) for (const wait of [60, 160, 300]) { const t = await open({ size: SMALL, ls: { ui: { open: v } } });
      const cdp = await t.ctx.newCDPSession(t.p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      const id = await t.p.evaluate(() => { const s = STORIES.find(s => { const e = s.episodes[0]; return wallItems(e.wallpaperEndings ? { common: e.wallpaper, endings: e.wallpaperEndings } : e.wallpaper, s.id + ':0').length > 8 && document.getElementById('t-' + s.id); });
        document.getElementById('t-' + s.id).scrollIntoView({ block: 'center' }); return s.id; }); await sleep(500);
      await t.tapEl('#t-' + id); await sleep(1000); await t.tapEl('#pv-read'); await sleep(wait);
      const before = await t.p.evaluate(() => { const fx = document.querySelector('.screen .wpfx'), ch = document.querySelector('.screen .chat'); window.__mut = 0; window.__armed = false;
        addEventListener('click', e => { if (e.target.closest?.('#back')) { window.__mut = 0; window.__armed = true; } }, true);   // (counted from the ← itself: before it the doodles move, as they should)
        if (fx) { window.__mo = new MutationObserver(l => { if (window.__armed) window.__mut += l.length; }); window.__mo.observe(fx, { childList: true, subtree: true, attributes: true }); window.__mo.observe(ch, { attributes: true, attributeFilter: ['style'] }); }
        window.__fr = []; let l = performance.now(); window.__on = true; const g = n => { if (!window.__on) return; window.__fr.push(n - l); l = n; requestAnimationFrame(g); }; requestAnimationFrame(g);
        return { n: fx ? fx.children.length : -1, moving: WALL.raf !== 0 }; });
      await t.p.evaluate(() => document.querySelector('.screen #back').click()); await sleep(250);   // (a click, not a touch: in A the button is still sliding in, and a touch lands where it stood a moment before)
      const mid = await t.p.evaluate(() => { const r = window.__armed ? window.__mut : -1; window.__mo?.disconnect(); return r; });
      await sleep(900);
      const end = await t.p.evaluate(() => { window.__on = false; return { left: document.querySelectorAll('.screen, .sheet, .carry, .wpfx').length, hid: [...document.querySelectorAll('[data-id]')].filter(e => getComputedStyle(e).visibility === 'hidden').length, fr: Math.round(Math.max(...window.__fr.slice(1, 12))) }; });
      const tag = `${v}, ← ${wait} ms after Read (${id})`;
      if (before.n < 0 || !before.moving) bad(name, `${tag}: the doodles were not landing when ← came (${JSON.stringify(before)}) — the test does not test`);
      else if (mid < 0) bad(name, `${tag}: ← was not taken`);
      else if (mid > 0) bad(name, `${tag}: the doodles kept landing under the leaving chat (${mid} changes in 0.25 s)`);
      if (end.left || end.hid) bad(name, `${tag}: left ${JSON.stringify(end)}`);
      notes.push(`cut short ${tag}: ${before.n} doodles, ${mid} changes after ←, longest frame ${end.fr} ms (CPU 4x)`);
      await done(t, name); } };

  /* Motion 9 (D the default): every way in is the same — tile, slider, Favourites, Search, the random reel: "Read" carries the
     cover into the chat's picture; the doodles set off only as it lands (not under its flight); the square cover rounds off on
     its way. ← goes into the card the story came from; if that card was made anew (language change, the list redrawn) into
     the same story's card on screen now; no card in sight (scrolled away, another tab, the reel put away): it sinks to 92 %
     and fades — never a slide sideways. Nothing is left behind or hidden. */
  tests['ways in: D from every source, and ← back into each (or a calm sink when the card is gone)'] = async () => { const name = 'ways in';
    const SRC = { tile: ['.tile[data-id]', t => t.p.evaluate(() => document.getElementById('view').scrollTo(0, 380))], slider: ['.hero:not(.loop)', async () => {}],
      fav: ['.row-card .face', t => t.p.evaluate(() => document.getElementById('tab-fav').click())], search: ['#results [data-id]', t => t.p.evaluate(() => document.getElementById('tab-search').click())], reel: [null, null] };
    const DIST = { none: async () => {}, scrolled: t => t.p.evaluate(() => { const v = document.getElementById('view'); v.scrollTo(0, v.scrollTop > 2000 ? 0 : v.scrollTop + 3000); }),
      lang: t => t.p.evaluate(() => { setLang('ru'); store.set('lang', 'ru'); render(); }), tab: t => t.p.evaluate(() => document.getElementById(tab === 'home' ? 'tab-menu' : 'tab-home').click()) };
    const want = { 'tile/none': 'card', 'tile/scrolled': 'sink', 'tile/lang': 'card', 'tile/tab': 'sink', 'slider/none': 'card', 'slider/tab': 'sink', 'fav/none': 'card', 'fav/lang': 'card', 'search/none': 'card', 'search/tab': 'card', 'reel/none': 'sink', 'reel/lang': 'sink' };
    for (const [key, exp] of Object.entries(want)) { const [src, dist] = key.split('/'); const t = await open({ ls: { favs: ['grave', 'clown', 'two-knocks'] } });
      if (src === 'reel') await t.p.evaluate(() => { lastCard = null; preview(STORIES[5].id); });
      else { await SRC[src][1](t); await sleep(900);
        const c = await t.p.evaluate(s => { const e = [...document.querySelectorAll(s)].find(e => { const r = e.getBoundingClientRect(); return r.width > 20 && r.top >= 0 && r.bottom < innerHeight - 90; }); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, SRC[src][0]);
        if (!c) { bad(name, `${key}: no card to tap`); await done(t, name); continue; } await t.tap(...c); }
      await sleep(1000);
      /* the round-off (BUGS 296): the cover's round cut ("iris") against the cover's diagonal — 1 and more = square
         corners, the picture's circle ≈ 0.7 or less */
      await t.p.evaluate(() => __watch(() => { const g = document.querySelector('.carry:not(.round)'), i = g?.querySelector('.iris'), d = document.querySelector('.carry.round'), fx = document.querySelector('.screen .wpfx');
        const gr = g?.getBoundingClientRect(), ir = i?.getBoundingClientRect();
        return { t: performance.now(), g: gr && ir ? ir.width / Math.hypot(gr.width, gr.height) : null, d: d ? d.getBoundingClientRect().width : null, fx: fx ? fx.children.length : 0 }; }));
      /* (BUGS 296) what moves in the flight: only transform and opacity. An animated corner (border-radius) or clip is
         drawn again every frame in Safari — one 66–386 ms frame at 320 px */
      const props = await t.p.evaluate(() => { document.querySelector('#pv-read').click();
        return new Promise(res => requestAnimationFrame(() => requestAnimationFrame(() => res([...new Set(document.getAnimations().filter(a => a.effect?.target?.closest?.('.carry, .screen .avatar'))
          .flatMap(a => a.effect.getKeyframes().flatMap(k => Object.keys(k))).filter(k => !['offset', 'computedOffset', 'easing', 'composite', 'transform', 'opacity'].includes(k)))]))));
      });
      if (props.length) bad(name, `${key}: the flight animates ${props.join(', ')} (only transform and opacity are drawn by the GPU)`);
      await sleep(1300);
      const f = (await t.p.evaluate(() => __stop())), fl = f.filter(x => x.d != null);
      if (fl.length < 8) bad(name, `${key}: the cover did not fly (${fl.length} frames)`);
      else { const rs = f.filter(x => x.g != null).map(x => x.g); if (!(Math.min(...rs) < .8)) bad(name, `${key}: the cover does not round off on its way (round cut down to ${(Math.min(...rs) * 100).toFixed(0)} % of its diagonal)`);
        const big = fl[0].d, first = f.find(x => x.fx > 0), at = first ? f.filter(x => x.d != null && x.t <= first.t).at(-1) : null;
        if (first && at && at.d > 38 + (big - 38) * .1) bad(name, `${key}: the doodles set off under the flight (the cover still ${at.d.toFixed(0)} of ${big.toFixed(0)} px)`); }
      await DIST[dist](t); await sleep(400);
      await t.p.evaluate(() => __watch(() => { const s = document.querySelector('#layer .screen'); if (!s) return null; const r = s.getBoundingClientRect(); const cp = getComputedStyle(s).clipPath; return { l: r.left, w: r.width, cx: r.left + r.width / 2, o: +getComputedStyle(s).opacity, clip: !!cp && cp !== 'none' && !/^inset\(0px( 0px)*( round 0px)?\)$/.test(cp) }; }));
      await t.p.evaluate(() => document.querySelector('#layer .screen #back').click()); await sleep(800);
      const o = (await t.p.evaluate(() => __stop())).filter(Boolean), W = t.W, mid = o[Math.min(o.length - 1, 8)];
      const side = o.some(x => x.l > 12 && x.w > W * .97), mode = !mid ? '?' : side ? 'slide' : mid.clip ? 'card' : mid.w < W * .995 && Math.abs(mid.cx - W / 2) < 2 ? 'sink' : '?';
      if (mode !== exp) bad(name, `${key}: ← went "${mode}", "${exp}" expected (${JSON.stringify(mid)})`);
      for (let k = 1; k < o.length; k++) if (o[k].w > o[k - 1].w + .5) { bad(name, `${key}: ← grows back`); break; }
      const left = await t.p.evaluate(() => ({ s: document.querySelectorAll('#layer .screen, #layer .sheet, .carry').length, hid: [...document.querySelectorAll('[data-id],[data-open]')].filter(e => getComputedStyle(e).visibility === 'hidden').length }));
      if (left.s || left.hid) bad(name, `${key}: ← left ${JSON.stringify(left)}`);
      notes.push(`ways in ${key}: ← ${mode}, ${o.length} frames`);
      await done(t, name); } };

  tests['part progress: the line under the chat header (A) and the ring (B) follow the reading; "–" shows none'] = async () => { const name = 'part progress';
    for (const v of ['0', 'A', 'B']) { const t = await open({ ls: { ui: { prog: v } } });
      await t.p.evaluate(() => openStory('two-knocks', 0)); await sleep(800);
      const get = () => t.p.evaluate(() => { const e = document.querySelector('.screen .hprog') || document.querySelector('.screen .hring')?.parentNode; return { line: !!document.querySelector('.screen .hprog'), ring: !!document.querySelector('.screen .hring'), f: e ? +e.style.getPropertyValue('--f') : null,
        w: (() => { const b = document.querySelector('.screen .hprog b'); return b ? b.getBoundingClientRect().width : null; })(), W: innerWidth }; });
      let g = await get();
      if (v === '0' && (g.line || g.ring)) bad(name, 'off (–), but the header shows progress');
      if (v === 'A' && (!g.line || g.ring)) bad(name, `A: ${JSON.stringify(g)}`);
      if (v === 'B' && (!g.ring || g.line)) bad(name, `B: ${JSON.stringify(g)}`);
      if (v !== '0') { const fs = [g.f]; for (let k = 0; k < 5; k++) { await t.tap(t.W / 2, t.H * .45); await sleep(600); fs.push((await get()).f); }
        for (let k = 1; k < fs.length; k++) if (fs[k] < fs[k - 1]) { bad(name, `${v}: the progress goes back (${fs.join(' → ')})`); break; }
        if (!(fs.at(-1) > fs[0]) || fs.at(-1) >= 1) bad(name, `${v}: the progress does not grow with the reading (${fs.join(' → ')})`);
        if (v === 'A') { await sleep(600); g = await get(); if (Math.abs(g.w - g.W * g.f) > 2) bad(name, `A: the line is ${g.w.toFixed(0)} px for ${g.f}`); } }
      await done(t, name); } };

  tests['turn: the phone turned while the story page opens, the page covers the app'] = async () => { const name = 'turn';
    const P = SMALL, Lnd = { width: SMALL.height, height: SMALL.width };
    for (const [from, to, at] of [[Lnd, P, 60], [P, Lnd, 60], [Lnd, P, 250], [P, Lnd, 250]]) { const t = await open({ size: from });
      await t.p.evaluate(() => { const e = document.querySelector('.grid .tile'); e.scrollIntoView({ block: 'center' }); }); await sleep(300);
      await t.tapEl('.grid .tile'); await sleep(at); await t.p.setViewportSize(to); await sleep(1500);
      const r = await t.p.evaluate(() => { const s = document.querySelector('#layer .sheet'), a = document.getElementById('app').getBoundingClientRect(); if (!s) return null; const q = s.getBoundingClientRect(); return { l: q.left, w: q.width, h: q.height, al: a.left, aw: a.width, vh: innerHeight }; });
      const tag = `opened at ${from.width}x${from.height}, turned to ${to.width}x${to.height} after ${at} ms`;
      if (!r) bad(name, `${tag}: no page`); else if (Math.abs(r.l - r.al) > 1 || Math.abs(r.w - r.aw) > 1 || Math.abs(r.h - r.vh) > 1) bad(name, `${tag}: the page stands at left ${r.l}, ${r.w}x${r.h} (the app: left ${r.al}, ${r.aw}x${r.vh})`);
      await done(t, name); }
    /* a swipe whose end never came (lifted over something taken out of the page): the next touch, even on a button, puts it back */
    const t = await open({ size: P }); await t.tapEl('.grid .tile'); await sleep(900);
    await t.p.evaluate(() => { const s = document.querySelector('#layer .sheet'), o = s.querySelector('.desc'), q = o.getBoundingClientRect(), x = q.left + 20, y = q.top + 5;
      const ev = (type, pts) => { const e = new Event(type, { bubbles: true, cancelable: true }); Object.defineProperty(e, 'touches', { value: pts }); Object.defineProperty(e, 'changedTouches', { value: pts.length ? pts : [{ clientX: x + 60, clientY: y }] }); return e; };
      o.dispatchEvent(ev('touchstart', [{ clientX: x, clientY: y }])); for (let k = 1; k <= 6; k++) o.dispatchEvent(ev('touchmove', [{ clientX: x + k * 10, clientY: y }]));
      o.remove(); o.dispatchEvent(ev('touchend', []));                       // (the end goes to a node no longer in the page)
      const b = s.querySelector('#pv-like'); b.dispatchEvent(ev('touchstart', [{ clientX: 1, clientY: 1 }])); b.dispatchEvent(ev('touchend', [])); });
    await sleep(600);
    const sw = await t.p.evaluate(() => { const s = [...document.querySelectorAll('#layer .sheet')].find(x => !x._closing && !x._leaving); return s ? { l: s.getBoundingClientRect().left, tf: s.style.transform, hs: HSWIPE } : null; });
    if (!sw) bad(name, 'a tap on ♡ after a swipe with a lost end closed the page (the old swipe carried on)');
    else if (Math.abs(sw.l) > 1 || sw.tf || sw.hs) bad(name, `a swipe with a lost end is left standing (${JSON.stringify(sw)})`);
    await done(t, name); };

  tests['text reveal: the words come with the window — two groups at most, no travel, all there soon after'] = async () => { const name = 'text reveal';
    const cases = [['D', '', '.grid .tile'], ['D', '', '.slider .hero:not(.loop)'], ['A', '', '.grid .tile'], ['A', '', '.slider .hero:not(.loop)'], ['D', 'B', '.grid .tile'], ['D', 'C', '.grid .tile']];
    for (const [open_, rv, sel] of cases) { const ui = { open: open_, v: 2 }; if (rv) ui.reveal = rv;
      const t = await open({ ls: { ui } }), tag = `open ${open_}${rv ? ', text ' + rv : ''}, ${sel.startsWith('.grid') ? 'tile' : 'slider card'}`;
      await t.p.evaluate(s => { const e = document.querySelector(s); e.scrollIntoView({ block: 'center' }); window.__t0 = 0;
        addEventListener('touchstart', () => { if (!window.__t0) window.__t0 = performance.now(); }, { capture: true, once: true }); }, sel); await sleep(400);
      await t.p.evaluate(() => __watch(() => { const sh = document.querySelector('#layer .sheet'); if (!sh) return null;
        const cs = getComputedStyle(sh), rest = (cs.transform === 'none' || /^matrix\(1, 0, 0, 1, 0, 0\)$/.test(cs.transform)) && !/[1-9]/.test((cs.clipPath.match(/inset\(([^r)]*)/) || ['', ''])[1]);
        const of = el => { let o = 1, tr = 0; for (let a = el; a; a = a.parentElement) { const c = getComputedStyle(a); o *= +c.opacity;
            if (a !== sh && c.transform !== 'none') { const m = new DOMMatrix(c.transform), r = a.getBoundingClientRect(); tr += Math.hypot(m.e, m.f) + Math.abs(1 - m.a) * Math.max(r.width, r.height) / 2; }
            if (a === sh) break; } return { o, tr }; };
        const els = { cap: sh.querySelector('.cap'), desc: sh.querySelector('.desc-w'), by: sh.querySelector('.by'), parts: sh.querySelector('.parts'), read: sh.querySelector('#pv-read'), chrome: sh.querySelector('.chrome') };
        const out = { t: performance.now(), rest }; for (const k in els) if (els[k]) out[k] = of(els[k]); return out; }));
      await t.tapEl(sel); await sleep(1300);
      const t0 = await t.p.evaluate(() => window.__t0), f = (await t.p.evaluate(() => __stop())).filter(Boolean).map(x => ({ ...x, t: x.t - t0 }));
      if (!f.length) { bad(name, `${tag}: no page`); await done(t, name); continue; }
      const keys = ['cap', 'desc', 'by', 'parts', 'read', 'chrome'].filter(k => f.at(-1)[k]), body = ['desc', 'by', 'parts', 'read'].filter(k => f.at(-1)[k]);
      const at = k => (f.find(x => x[k].o >= .5) || { t: Infinity }).t;
      const bt = body.map(at), spread = Math.max(...bt) - Math.min(...bt);
      if (spread > 30) bad(name, `${tag}: the words under the cover come one after another (${body.map((k, i) => k + ' ' + bt[i].toFixed(0)).join(', ')} ms)`);
      const times = keys.map(at).sort((a, b) => a - b), groups = times.filter((x, i) => !i || x - times[i - 1] > 30).length;
      if (groups > 2) bad(name, `${tag}: ${groups} separate arrivals (${keys.map(k => k + ' ' + at(k).toFixed(0)).join(', ')} ms) — at most two groups`);
      const settle = (f.find(x => x.rest) || { t: Infinity }).t, full = Math.max(...keys.map(k => (f.find((x, i) => f.slice(i).every(y => y[k].o >= .99)) || { t: Infinity }).t));
      if (full > settle + 300) bad(name, `${tag}: the last word is fully there ${(full - settle).toFixed(0)} ms after the page settled (at ${settle.toFixed(0)} ms) — over 300`);
      const far = Math.max(...f.flatMap(x => keys.map(k => x[k].o > .02 ? x[k].tr : 0)));
      if (far > 4) bad(name, `${tag}: a word travels ${far.toFixed(1)} px on its way in (4 at most)`);
      await done(t, name); } };

  /* R8 / BUGS 312: the purple oval stands over the chosen chip's fill (Motion 13 hid it under the chips' own fills) */
  tests['genre chip: the chosen genre stands on the purple oval, over the chips\' fills'] = async () => { const name = 'genre chip';
    const t = await open();
    for (const g of ['all', 'horror']) { if (g !== 'all') { await t.tapEl('#g-' + g); await sleep(900); }
      const r = await t.p.evaluate(g => { const c = document.getElementById('g-' + g), ind = document.querySelector('.chip-ind'), q = c.getBoundingClientRect();
        ind.style.pointerEvents = 'auto'; const top = document.elementFromPoint(q.left + 6, q.top + q.height / 2); ind.style.pointerEvents = '';
        return { top: top === ind ? 'oval' : top?.className || top?.tagName, bg: getComputedStyle(ind).backgroundColor }; }, g);
      if (r.top !== 'oval') bad(name, `${g}: the chip's own fill covers the oval at its edge (${r.top} on top)`); }
    await done(t, name); };

  /* R14: "Tap to continue" fades out after the 5th reading tap and comes back after 10 s without a tap */
  tests['tap hint: "Tap to continue" fades after the 5th tap, back after 10 s idle'] = async () => { const name = 'tap hint';
    const t = await open({ size: PHONES.iphoneSE });
    await t.p.evaluate(() => openStory('grave', 0)); await sleep(1500);
    const op = () => t.p.evaluate(() => { const c = document.querySelector('#foot > .cont:not(.two)'); return c ? +getComputedStyle(c).opacity : null; });
    const readTap = async () => { const n0 = await t.p.evaluate(() => READ_TAPS ?? 0); for (let k = 0; k < 8; k++) { await t.tap(t.W / 2, t.H * .4); await sleep(650);
      if ((await t.p.evaluate(() => typeof READ_TAPS === 'number' ? READ_TAPS : -1)) !== n0) return; } };
    for (let k = 0; k < 4; k++) await readTap();
    const o4 = await op(); if (!(o4 > .5)) bad(name, `after 4 taps the hint is already faded (${o4})`);
    await t.p.evaluate(() => __watch(() => { const c = document.querySelector('#foot > .cont:not(.two)'); return c ? +getComputedStyle(c).opacity : null; }));
    await readTap(); await sleep(900);
    const f = (await t.p.evaluate(() => __stop())).filter(x => x != null), mid = f.filter(o => o > .05 && o < .85).length;
    const o5 = await op(); if (!(o5 < .05)) bad(name, `after the 5th tap the hint is still there (opacity ${o5})`);
    else if (mid < 4) bad(name, `the hint goes in one cut (${mid} frames between)`);
    await sleep(10000); await t.p.evaluate(() => __watch(() => { const c = document.querySelector('#foot > .cont:not(.two)'); return c ? +getComputedStyle(c).opacity : null; })); await sleep(1400);
    const g = (await t.p.evaluate(() => __stop())).filter(x => x != null), back = g.at(-1);
    if (!(back > .5)) bad(name, `10 s without a tap: the hint did not come back (opacity ${back})`);
    for (let k = 1; k < g.length; k++) if (g[k] - g[k - 1] > .35) { bad(name, `coming back it jumps ${g[k - 1].toFixed(2)} → ${g[k].toFixed(2)} in one frame`); break; }
    await readTap(); await sleep(900); const o6 = await op(); if (!(o6 < .05)) bad(name, `the next tap does not fade it again (${o6})`);
    await done(t, name); };

  /* R6: the paywall says what opens, the price and period, "Cancel any time · Restore"; nothing cut off at 320 px */
  tests['paywall words: what opens, the price, cancel any time, Restore'] = async () => { const name = 'paywall words';
    for (const [size, lang] of [[SMALL, 'de'], [PHONES.iphoneSE, 'en'], [SMALL, 'ru'], [SMALL, 'en'], [SMALL, 'fr'], [SMALL, 'es']]) { const t = await open({ size, ls: { lang: JSON.stringify(lang) } });
      await t.p.evaluate(() => { localStorage.setItem('squeal:premium', 'false'); localStorage.setItem('squeal:taps', '1'); openStory('grave', 0); }); await sleep(1500);
      for (let k = 0; k < 3; k++) { await t.tap(t.W / 2, t.H * .4); await sleep(800); } await sleep(900);
      const r = await t.p.evaluate(() => { const w = document.querySelector('.paywall'); if (!w) return null; const rs = document.getElementById('pay-restore'), q = w.getBoundingClientRect();
        return { head: w.querySelector(':scope > span')?.textContent || '', bg: getComputedStyle(w.querySelector('#pay')).backgroundColor, what: w.querySelector('.pay-what')?.textContent || '', terms: w.querySelector('.pay-terms')?.textContent || '', price: typeof payPrice === 'function' ? payPrice() : null, restore: !!rs, bottom: q.bottom, vh: innerHeight,
          over: [...w.querySelectorAll('*')].some(e => { const b = e.getBoundingClientRect(); return b.width && (b.left < -.5 || b.right > innerWidth + .5); }) }; });
      if (!r) { bad(name, `${size.width} ${lang}: no paywall`); await done(t, name); continue; }
      if (!/\d/.test(r.what)) bad(name, `${size.width} ${lang}: no line saying what opens (${r.what})`);
      if (r.bg !== 'rgb(123, 87, 201)') bad(name, `${size.width} ${lang}: the button is not the accent purple (${r.bg})`);
      const head = { en: 'Your free messages are used up', de: 'Deine Gratis-Nachrichten sind aufgebraucht', fr: 'Vos messages gratuits sont épuisés', es: 'Se acabaron tus mensajes gratis', ru: 'Бесплатные сообщения закончились' }[lang];
      if (r.head !== head) bad(name, `${size.width} ${lang}: the heading reads "${r.head}"`);
      if (!r.price || !r.terms.includes(r.price)) bad(name, `${size.width} ${lang}: no price in "${r.terms}"`);
      if (!r.restore) bad(name, `${size.width} ${lang}: no Restore`);
      /* BUGS 318: Restore on its own line under the terms, centred; 44 px to tap; each of the two on one line */
      const rl = r.restore && await t.p.evaluate(() => { const rs = document.getElementById('pay-restore'), tm = document.querySelector('.pay-terms'), a = rs.getBoundingClientRect(), b = tm.getBoundingClientRect(), pad = parseFloat(getComputedStyle(rs, '::after').height), cy = a.top + a.height / 2;
        const lines = e => { const g = document.createRange(); g.selectNodeContents(e); return new Set([...g.getClientRects()].filter(x => x.width).map(x => Math.round(x.bottom / 6))).size; };
        return { pad, under: a.top >= b.bottom - .5, off: Math.abs(a.left + a.width / 2 - innerWidth / 2), l: [lines(tm), lines(rs)], hit: [-20, 18].filter(d => document.elementFromPoint(a.left + a.width / 2, cy + d) !== rs) }; });
      if (rl && (rl.pad < 44 || rl.hit.length)) bad(name, `${size.width} ${lang}: Restore tap area under 44 px (pad ${rl.pad}, misses at ${rl.hit})`);
      if (rl && (!rl.under || rl.off > 1)) bad(name, `${size.width} ${lang}: Restore is not on its own centred line (under ${rl.under}, off ${rl.off.toFixed(1)})`);
      if (rl && rl.l.join() !== '1,1') bad(name, `${size.width} ${lang}: terms / Restore on ${rl.l} lines`);
      if (r.bottom > r.vh + .5 || r.over) bad(name, `${size.width} ${lang}: cut off (bottom ${r.bottom.toFixed(0)} of ${r.vh}, sideways ${r.over})`);
      if (r.restore) { await sleep(600); await t.tapEl('#pay-restore'); await sleep(300); const toast = await t.p.evaluate(() => document.querySelector('.toast')?.textContent || '');
        if (!toast) bad(name, `${size.width} ${lang}: Restore does nothing`); }
      await done(t, name); } };

  /* BUGS 319: the note after ↺ is under the row of buttons, one line, over no button: 320 px, 5 languages, its three texts */
  tests['restart note: one line under the buttons, over neither ✕ nor ↺'] = async () => { const name = 'restart note';
    for (const lang of ['en', 'de', 'fr', 'es', 'ru']) { const t = await open({ size: SMALL, ls: { lang: JSON.stringify(lang), 'p:grave': { ep: 0, pos: [30] } } });
      await t.p.evaluate(() => preview('grave')); await sleep(1400);
      const look = () => t.p.evaluate(() => { const n = document.querySelector('#layer .sheet .note:not(.out)'); if (!n) return null; const q = n.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(n);
        const over = [...document.querySelectorAll('#layer .sheet :is(#pv-back, #pv-reset:not(.none), #pv-like)')].filter(b => { const r = b.getBoundingClientRect(); return q.left < r.right && q.right > r.left && q.top < r.bottom && q.bottom > r.top; }).map(b => b.id);
        return { text: n.textContent, over, lines: new Set([...g.getClientRects()].map(x => Math.round(x.bottom / 6))).size, two: n.classList.contains('two'), cut: n.scrollWidth > n.clientWidth + 1, inside: q.left >= -.5 && q.right <= innerWidth + .5 }; });
      const check = r => { if (!r) return bad(name, `${lang}: no note`); if (r.over.length || r.lines !== 1 || r.two || r.cut || !r.inside) bad(name, `${lang} "${r.text}": ${r.lines} line(s), over ${r.over.join() || 'nothing'}, cut ${r.cut}, inside ${r.inside}`); };
      await t.tapEl('#pv-reset'); await sleep(900); check(await look());
      /* the two other texts in the same box */
      for (const k of ['storyOver', 'allOver']) { await t.p.evaluate(k => { const n = document.querySelector('#layer .sheet .note') || document.querySelector('#layer .sheet .chrome').appendChild(Object.assign(document.createElement('div'), { className: 'note' })); n.textContent = tr(k); }, k); await sleep(100); check(await look()); }
      await done(t, name); } };

  /* R11: the story page: three lines of description and "more"; marks for voice, video, parts where the story has them */
  tests['page marks: three lines and "more", marks for voice, video and parts'] = async () => { const name = 'page marks';
    for (const size of [SMALL, PHONES.iphone16]) { const t = await open({ size });
      for (const [id, want] of [['two-knocks', 2], ['nobodys-home', 1], ['grave', 0]]) {
        await t.p.evaluate(id => preview(id), id); await sleep(1300);
        const r = await t.p.evaluate(() => { const sh = document.querySelector('#layer .sheet'), d = sh.querySelector('.desc'), lh = parseFloat(getComputedStyle(d).lineHeight), m = sh.querySelector('#pv-more'), rd = sh.querySelector('#pv-read').getBoundingClientRect();
          return { lines: Math.round(d.clientHeight / lh), full: d.scrollHeight > d.clientHeight + 1, more: !m.hidden, marks: sh.querySelectorAll('.marks .mark').length, read: rd.bottom <= innerHeight + .5 }; });
        if (r.lines > 3) bad(name, `${size.width} ${id}: ${r.lines} lines of description before the button (3 at most)`);
        if (r.full && !r.more) bad(name, `${size.width} ${id}: the description is cut without "more"`);
        if (r.marks !== want) bad(name, `${size.width} ${id}: ${r.marks} marks, ${want} expected`);
        if (!r.read) bad(name, `${size.width} ${id}: Read is below the screen`);
        if (id === 'two-knocks' && r.more) { await t.tapEl('#pv-more'); await sleep(300); const open_ = await t.p.evaluate(() => document.querySelector('#layer .sheet .desc').classList.contains('open')); if (!open_) bad(name, `${size.width}: "more" does not open the description`); }
        await t.p.evaluate(() => { const sh = document.querySelector('#layer .sheet'); sh && closeSheet(sh, true); }); await sleep(800); }
      await done(t, name); } };

  /* R1: the Continue row — only with a story started; made while the chat covers Home; nothing moves as the chat leaves;
     a tap opens the chat where the reader stopped; off in the Design test: none */
  tests['continue: a row of started stories between the dots and the genres'] = async () => { const name = 'continue';
    let t = await open({ size: PHONES.iphoneSE });
    if (await t.p.$('.cont-row')) bad(name, 'a row with nothing started');
    await t.p.evaluate(() => openStory('grave', 0)); await sleep(1300);
    for (let k = 0; k < 7; k++) { await t.tap(t.W / 2, t.H * .4); await sleep(700); }
    const under = await t.p.evaluate(() => !!document.querySelector('#view .cont-row [data-cont="grave"]'));
    if (!under) bad(name, 'the row is not there under the chat after reading on');
    await t.p.evaluate(() => __watch(() => { const r = document.querySelector('#view .cont-row'), c = document.querySelector('#view > .chips'); return [r ? r.getBoundingClientRect().top : null, c.getBoundingClientRect().top]; }));
    await t.tapEl('#back'); await sleep(900);
    const f = await t.p.evaluate(() => __stop()), ys = f.map(x => x[1]), rs = f.map(x => x[0]);
    if (Math.max(...ys) - Math.min(...ys) > .5 || rs.some(y => y == null)) bad(name, `Home moves while the chat leaves (genres ${Math.min(...ys).toFixed(0)}–${Math.max(...ys).toFixed(0)}, row ${rs.includes(null) ? 'missing in some frames' : 'there'})`);
    const pos = await t.p.evaluate(() => prog(STORIES.find(s => s.id === 'grave')).pos[0]);
    const ring = await t.p.evaluate(() => { const q = document.querySelector('.cont-card .cc-ring').getBoundingClientRect(); return [q.width, q.height]; });
    if (ring.join() !== '26,26') bad(name, `the card's ring is ${ring} px (26)`);
    const g = await t.p.evaluate(() => { const r = document.querySelector('.cont-row'), d = document.getElementById('dots').getBoundingClientRect(), c = document.querySelector('#view > .chips').getBoundingClientRect(), q = r.getBoundingClientRect(); return { above: q.top - d.bottom, below: c.top + 5 - q.bottom, h: q.height }; });
    if (Math.abs(g.above - 20) > 1.5 || Math.abs(g.below - 16) > 1.5) bad(name, `spacing dots → row ${g.above.toFixed(1)} (20), row → genres ${g.below.toFixed(1)} (16)`);
    await t.tapEl('.cont-card[data-cont="grave"]'); await sleep(1300);
    const st = await t.p.evaluate(() => ({ chat: !!document.querySelector('#layer .screen:not(.sheet)'), sheet: !!liveSheet(), n: document.querySelectorAll('#log .msg').length }));
    if (!st.chat || st.sheet) bad(name, `the tap opened ${st.sheet ? 'the story page' : 'nothing'}, not the chat`);
    else if (st.n < pos) bad(name, `the chat opened at ${st.n} messages, the reader stopped at ${pos}`);
    await done(t, name);
    /* two started (the last opened first), and the Design test's "–" */
    t = await open({ ls: { 'p:nobodys-home': { ep: 1, pos: [999, 40, 0] }, 'p:grave': { ep: 0, pos: [30] }, recent: ['grave', 'nobodys-home'] } });
    const two = await t.p.evaluate(() => [...document.querySelectorAll('.cont-row [data-cont]')].map(b => b.dataset.cont + ':' + b.querySelector('small').textContent));
    if (two.join() !== 'grave:Continue,nobodys-home:Continue · Part 2') bad(name, `two started: ${JSON.stringify(two)}`);
    await done(t, name);
    t = await open({ ls: { 'p:grave': { ep: 0, pos: [30] }, ui: { cont: '0', v: 2 } } });
    if (await t.p.$('.cont-row')) bad(name, 'Design test "–": the row is still there');
    await done(t, name); };

  /* BUGS 315: reading on with the row under the chat — the row is never made again for a ring's change (it was made in
     the frame after every message, during the bubbles: 132-143 ms frames in Safari); nothing of it changes while a bubble
     moves; the ring catches up in place (at rest, or at ← at the latest) */
  tests['continue quiet: reading on does not make the Continue row again; the ring changes in place'] = async () => { const name = 'continue quiet';
    const t = await open({ size: PHONES.iphoneSE, ls: { 'p:grave': { ep: 0, pos: [6] }, recent: ['grave'] } });
    if (!(await t.p.$('#view .cont-row [data-cont="grave"]'))) { bad(name, 'no row for a started story'); await done(t, name); return; }
    await t.p.evaluate(() => { window.__row0 = document.querySelector('#view .cont-row'); window.__cm = []; const busy = () => document.getAnimations().some(a => a.playState === 'running' && a.effect?.getTiming?.().iterations !== Infinity);
      new MutationObserver(ms => ms.forEach(m => { if (m.target.closest?.('.cont-row') || [...m.addedNodes, ...m.removedNodes].some(n => n.classList?.contains('cont-row'))) __cm.push({ kind: m.type, busy: busy(), chat: !!document.querySelector('#layer .screen:not(.sheet)') }); }))
        .observe(document.getElementById('view'), { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'aria-label'] }); openStory('grave', 0); });
    await sleep(1400);
    for (let k = 0; k < 6; k++) { await t.tap(t.W / 2, t.H * .4); await sleep(260); }
    await sleep(1400);
    const mid = await t.p.evaluate(() => ({ same: document.querySelector('#view .cont-row') === __row0, m: __cm.slice() }));
    if (!mid.same) bad(name, 'the row was made again while reading on');
    const busy = mid.m.filter(x => x.busy && x.chat); if (busy.length) bad(name, `${busy.length} change(s) to the row while something moved in the chat`);
    const made = mid.m.filter(x => x.kind === 'childList'); if (made.length) bad(name, `${made.length} change(s) of the row's make-up while reading on`);
    await t.tapEl('#back'); await sleep(900);
    const end = await t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'grave'), p = prog(s), f = Math.max(.04, Math.min(1, partPct(s, p, nextPart(s, p)))), fl = document.querySelector('#view .cont-row [data-cont="grave"] .fl');
      return { same: document.querySelector('#view .cont-row') === __row0, want: (1 - f).toFixed(3), got: fl ? fl.style.strokeDashoffset : null, pos: p.pos[0] }; });
    if (end.pos <= 6) bad(name, `reading did not move on (${end.pos})`);
    if (!end.same) bad(name, 'the row was made again when the chat left');
    if (end.got == null || Math.abs(+end.got - +end.want) > .002) bad(name, `the ring shows ${end.got}, the progress is ${end.want}`);
    await done(t, name); };

  /* R5: at the end of the last part the next story is the main button; it opens that story's page and the chat goes */
  tests['next story: the ending leads on to a story not read yet'] = async () => { const name = 'next story';
    const end = () => { const s = STORIES.find(x => x.id === 'two-knocks'), e = s.episodes[0]; let n = e.start, path = [n];
      while (!e.nodes[n].ending) { n = e.nodes[n].choices[0].next; path.push(n); } let len = 0; path.forEach((x, k) => { len += e.nodes[x].messages.length + (k ? 1 : 0); });
      localStorage.setItem('squeal:p:two-knocks', JSON.stringify({ ep: 0, pos: [len], path, v: s.v })); };
    let t = await open(); await t.p.evaluate(end); await t.p.evaluate(() => openStory('two-knocks')); await sleep(1600);
    const c = await t.p.evaluate(() => { const b = document.getElementById('nexts'); if (!b) return null; const s = STORIES.find(x => x.id === b.dataset.next), a = document.getElementById('again'), r = b.getBoundingClientRect(), q = a.getBoundingClientRect();
      return { id: s.id, genre: s.genre, ix: s.interactive, read: progress(s), below: r.top >= q.bottom - .5, onScreen: r.bottom <= innerHeight + .5, againH: q.height }; });
    if (!c) bad(name, 'no next story at the ending');
    else { if (c.read !== 0) bad(name, `the next story is already read (${c.read} %)`);
      if (c.genre !== 'horror' || !c.ix) bad(name, `the next story is not an interactive horror one (${c.id}: ${c.genre}, interactive ${c.ix})`);
      if (!c.below || !c.onScreen) bad(name, `the card is not the bottom, main button (${JSON.stringify(c)})`);
      if (c.againH > 40) bad(name, `"Start over" is still a big button (${c.againH.toFixed(0)} px)`);
      await sleep(300); await t.tapEl('#nexts'); await sleep(1200);
      const st = await t.p.evaluate(() => ({ chats: document.querySelectorAll('#layer .screen:not(.sheet)').length, sheets: [...document.querySelectorAll('#layer .sheet')].map(x => x._story?.id) }));
      if (st.chats || st.sheets.length !== 1 || st.sheets[0] !== c.id) bad(name, `after the tap: ${st.chats} chat(s), pages ${JSON.stringify(st.sheets)} (want only ${c.id})`);
      await t.tapEl('#pv-back'); await sleep(900);
      const left = await t.p.evaluate(() => document.querySelectorAll('#layer > *').length); if (left) bad(name, `✕ left ${left} thing(s) over Home`); }
    await done(t, name);
    t = await open({ ls: { ui: { next: '0', v: 2 } } }); await t.p.evaluate(end); await t.p.evaluate(() => openStory('two-knocks')); await sleep(1600);
    if (await t.p.$('#nexts')) bad(name, 'Design test "–": the card is still there');
    await done(t, name);
    t = await open({ ls: { 'p:nobodys-home': { ep: 0, pos: [999, 0, 0] } } }); await t.p.evaluate(() => openStory('nobodys-home', 0)); await sleep(1600);
    if (await t.p.$('#nexts')) bad(name, 'the end of part 1 of 3 offers another story (it is "Next part" there)');
    await done(t, name); };

  /* R9: calm tiles — with a genre chosen the tiles do not repeat it; "Interactive · N endings" is the plain pill with a dot */
  tests['calm tiles: no repeated genre, a quiet Interactive pill'] = async () => { const name = 'calm tiles';
    let t = await open();
    /* item 6 (2026-12-26): genre and time are one quiet line of text, no pills; the endings quiet text after the dot */
    const all = await t.p.evaluate(() => { const tiles = [...document.querySelectorAll('#grid .tile')];
      return { g: document.querySelectorAll('#grid .tile .pills .pill:not(.ix)').length, n: tiles.length, loud: [...document.querySelectorAll('#grid .pill.ix')].filter(p => !p.classList.contains('q')).length,
        line: tiles.filter(t => { const s = STORIES.find(x => x.id === t.dataset.id), l = t.querySelector('.tm-l'); return !l || l.textContent !== GENRES[s.genre] + ' · ' + readMin(s) || l.getBoundingClientRect().height > 20; }).map(t => t.dataset.id),
        bgs: [...document.querySelectorAll('#grid .tile .pill.ix')].filter(p => getComputedStyle(p).backgroundColor !== 'rgba(0, 0, 0, 0)').length,
        dot: (() => { const p = document.querySelector('#grid .tile .pill.ix'); if (!p) return null; const d = getComputedStyle(p, '::before'); return d.width + ' ' + d.backgroundColor; })() }; });
    if (all.g) bad(name, `"All": ${all.g} genre / time pills on ${all.n} tiles (one quiet line expected)`);
    if (all.line.length) bad(name, `"All": ${all.line.length} tiles without the one line "Genre · N min" (${all.line.slice(0, 3).join(', ')})`);
    if (all.bgs) bad(name, `${all.bgs} endings marks still drawn as pills`);
    if (all.dot !== '5px rgb(154, 123, 224)') bad(name, `the endings dot is ${all.dot}`);
    if (all.loud) bad(name, `${all.loud} purple Interactive pills`);
    await t.tapEl('#g-horror'); await sleep(1100);
    const h = await t.p.evaluate(() => [...document.querySelectorAll('#grid .tile .pill, #grid .tile .tm-l')].filter(p => p.textContent.includes(GENRES.horror)).length);
    if (h) bad(name, `Horror chosen: ${h} tiles still say "Horror"`);
    await done(t, name);
    t = await open({ ls: { ui: { tiles: '0', v: 2 } } }); await t.tapEl('#g-horror'); await sleep(1100);
    const off = await t.p.evaluate(() => ({ h: [...document.querySelectorAll('#grid .tile .pill')].filter(p => p.textContent === GENRES.horror).length, q: document.querySelectorAll('#grid .pill.ix.q').length }));
    if (!off.h || off.q) bad(name, `Design test "–": not as before (${JSON.stringify(off)})`);
    await done(t, name); };

  /* item 3 (2026-12-26): the chat's prologue — left aligned, no wider than a bubble (78 %), comes in ONE opacity fade of
     0.25–0.3 s of its own (no line after line, nothing of its own slides); D and A, from "Read" */
  tests['intro: the chat\'s prologue is left aligned, bubble wide, one fade of 0.25-0.3 s'] = async () => { const name = 'intro';
    for (const op of ['D', 'A']) { const t = await open({ size: PHONES.iphoneSE, ls: { ui: { open: op, v: 2 } } }), { p } = t;
      await p.evaluate(() => preview('grave')); await sleep(1300);
      await p.evaluate(() => __watch(() => { const i = document.querySelector('#layer .log .intro'); if (!i) return null; const l = i.parentElement, r = i.getBoundingClientRect(), lr = l.getBoundingClientRect(), cs = getComputedStyle(l);
        return { t: performance.now(), o: +getComputedStyle(i).opacity, al: getComputedStyle(i).textAlign, left: r.left - lr.left - parseFloat(cs.paddingLeft), w: r.width / (l.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)),
          props: i.getAnimations().flatMap(a => a.effect.getKeyframes().flatMap(k => Object.keys(k))).filter(k => !['offset', 'easing', 'composite', 'computedOffset'].includes(k)).join() }; }));
      await t.tapEl('#pv-read'); await sleep(900);
      const f = (await p.evaluate(() => __stop())).filter(Boolean);
      if (!f.length) { bad(name, `${op}: no prologue`); await done(t, name); continue; }
      const z = f.at(-1);
      if (z.al !== 'left' && z.al !== 'start') bad(name, `${op}: the prologue is ${z.al}-aligned`);
      if (Math.abs(z.left) > 1) bad(name, `${op}: the prologue stands ${z.left.toFixed(1)} px from the chat's left edge`);
      if (z.w > .781) bad(name, `${op}: the prologue is ${(z.w * 100).toFixed(0)} % of the chat's width (78 % at most, as a bubble)`);
      const props = [...new Set(f.flatMap(x => x.props ? x.props.split(',') : []))]; if (props.some(k => k !== 'opacity')) bad(name, `${op}: the prologue's own animation moves ${props.join()}`);
      const k0 = f.findIndex(x => x.o > .01), k1 = f.findIndex(x => x.o >= .999), mid = f.filter(x => x.o > .02 && x.o < .98).length;
      if (k0 < 0 || k1 < 0) bad(name, `${op}: the prologue never fades in fully`);
      else { const ms = f[k1].t - f[Math.max(0, k0 - 1)].t; if (ms < 200 || ms > 340) bad(name, `${op}: the fade takes ${ms.toFixed(0)} ms (0.25-0.3 s)`);
        if (mid < 6) bad(name, `${op}: only ${mid} frames of fading`);
        for (let k = k0 + 1; k <= k1; k++) if (f[k].o < f[k - 1].o - .01) { bad(name, `${op}: the fade goes back`); break; } }
      await done(t, name); } };

  /* item 4 (2026-12-26): answers A — "What do you say?" stands above the drafts (in the conversation, at their right edge),
     comes with the first draft, in the panel nothing is left to read; picked, it goes with the others */
  tests['ask above: "What do you say?" stands above the drafts and comes with the first one'] = async () => { const name = 'ask above';
    const t = await open({ size: PHONES.iphoneSE }), { p } = t;
    await p.evaluate(() => { const s = STORIES.find(x => { const e = x.episodes[0], n = e.nodes?.[e.start], m = n?.messages.at(-1); return n?.choices && m && !m.voice && !m.video && !m.call && !m.silence && !m.deleted && m.from !== e.right && n.messages.length > 1; }), e = s.episodes[0];
      localStorage.setItem('squeal:p:' + s.id, JSON.stringify({ ep: 0, pos: [e.nodes[e.start].messages.length - 1], path: [e.start], v: s.v })); openStory(s.id, 0); });   /* (a story whose last message before its first choice is plain text: the drafts come right after it) */
    await sleep(1600);
    await p.evaluate(() => __watch(() => { const a = document.querySelector('#layer .log > .ask-l'), d = document.querySelector('#layer .log > .draft'), vis = e => e && getComputedStyle(e).visibility !== 'hidden' && e.getBoundingClientRect().height > 0;
      return { t: performance.now(), a: vis(a) ? +getComputedStyle(a).opacity : null, d: vis(d) ? 1 : 0, aB: a ? a.getBoundingClientRect().bottom : null, dT: d ? d.getBoundingClientRect().top : null, aR: a ? a.getBoundingClientRect().right : null, dR: d ? d.getBoundingClientRect().right : null,
        foot: [...document.querySelectorAll('#layer #foot span')].filter(e => e.textContent === tr('ask') && getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > .05).length }; }));
    await t.tap(t.W / 2, t.H * .45); await sleep(4200);
    const f = await p.evaluate(() => __stop()), at = f.at(-1);
    if (at.a == null) bad(name, 'no "What do you say?" over the drafts');
    else { if (!(at.aB <= at.dT + .5)) bad(name, `the label is not above the first draft (its bottom ${at.aB?.toFixed(0)}, the draft's top ${at.dT?.toFixed(0)})`);
      if (Math.abs(at.aR - at.dR) > 1) bad(name, `the label's right edge ${at.aR.toFixed(0)}, the drafts' ${at.dR.toFixed(0)}`);
      const ka = f.findIndex(x => x.a != null && x.a > .01), kd = f.findIndex(x => x.d);
      if (ka >= 0 && kd >= 0 && Math.abs(f[ka].t - f[kd].t) > 40) bad(name, `the label comes ${(f[ka].t - f[kd].t).toFixed(0)} ms ${f[ka].t < f[kd].t ? 'before' : 'after'} the first draft`);
      if (ka >= 0 && f[ka].a > .6) bad(name, `the label appears at once (opacity ${f[ka].a.toFixed(2)})`); }
    if (f.some(x => x.foot)) bad(name, 'the panel still shows "What do you say?"');
    await t.tapEl('#layer .log > .draft'); await sleep(900);
    const gone = await p.evaluate(() => document.querySelectorAll('#layer .log > .ask-l').length); if (gone) bad(name, 'the label stays after the answer');
    await done(t, name); };

  /* item 5 (2026-12-26): ↺ on the story page only when the story has progress; ✕ and ♡ always */
  tests['reset mark: the story page shows start over only with progress'] = async () => { const name = 'reset mark';
    const t = await open({ ls: { 'p:grave': { ep: 0, pos: [12] } } }), { p } = t;
    const look = () => p.evaluate(() => { const v = s => { const e = document.querySelector('#layer .sheet ' + s); return !!e && getComputedStyle(e).visibility !== 'hidden' && e.getBoundingClientRect().width > 0; }; return { reset: v('#pv-reset'), x: v('#pv-back'), like: v('#pv-like') }; });
    for (const [id, want] of [['clown', false], ['grave', true]]) { await p.evaluate(id => preview(id), id); await sleep(1300);
      const r = await look(); if (r.reset !== want) bad(name, `${id}: ↺ ${r.reset ? 'shown' : 'hidden'} (${want ? 'it has' : 'no'} progress)`); if (!r.x || !r.like) bad(name, `${id}: ✕ ${r.x}, ♡ ${r.like}`);
      if (id === 'grave') { await t.tapEl('#pv-reset'); await sleep(1400); const r2 = await look(); if (r2.reset) bad(name, 'after start over (nothing read) ↺ is still there'); }
      await p.evaluate(() => { const sh = document.querySelector('#layer .sheet'); sh && closeSheet(sh, true); }); await sleep(800); }
    await done(t, name); };

  tests['reduce: with reduced motion each of these happens at once'] = async () => { const name = 'reduce';
    let t = await open({ reduce: true, ls: { favs: ['grave', 'clown', 'two-knocks'] } });
    await t.p.evaluate(() => { localStorage.setItem('squeal:premium', 'false'); localStorage.setItem('squeal:taps', '1'); openStory('grave', 0); }); await sleep(900);
    for (let k = 0; k < 3; k++) { await t.tap(t.W / 2, t.H * .45); await sleep(450); }
    const pay = await t.p.evaluate(() => { const b = document.querySelector('#pay'); if (!b) return null; let o = 1; for (let a = b; a && a !== document.body; a = a.parentElement) o *= +getComputedStyle(a).opacity; return { o, bottom: b.getBoundingClientRect().bottom, vh: innerHeight }; });
    if (!pay || pay.o < .99 || pay.bottom > pay.vh) bad(name, `the paywall is not simply there (${JSON.stringify(pay)})`);
    await t.p.evaluate(() => { localStorage.setItem('squeal:premium', 'true'); document.querySelector('#back').click(); }); await sleep(600);
    await t.tapEl('#tab-fav'); await sleep(500);
    const r = await t.p.evaluate(() => { const c = document.querySelector('.row-card'); c.dataset.w = '1'; const q = c.getBoundingClientRect(); return [q.right - 30, q.top + q.height / 2]; });
    await t.drag(r[0], r[1], r[0] - 300, r[1] + 4); await sleep(330);
    if (await t.p.evaluate(() => !!document.querySelector('[data-w]'))) bad(name, 'the removed row lingers');
    /* (the Search tab is built in the tap's frame, and with the whole suite running at once it can take more than 0.5 s:
       wait for its field, as a reader would, instead of a fixed pause — it crashed 1 run in 3 with "no #q") */
    const qIn = () => t.p.waitForFunction(() => { const q = document.getElementById('q'); if (!q) return false; const r = q.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight; }, null, { timeout: 1500 }).then(() => true, () => false);
    let qOk = false; for (let k = 0; k < 3 && !qOk; k++) { await t.tapEl('#tab-search'); qOk = await qIn(); }   // (a tap that came while the removed row was still closing is tried again)
    if (!qOk) throw new Error('no #q: the Search tab did not open after 3 taps'); await sleep(200);
    await t.tapEl('#q'); await sleep(40);
    const s = await t.p.evaluate(() => ({ n: document.getElementById('results').children.length, out: document.getElementById('fear').classList.contains('out') }));
    if (s.n || !s.out) bad(name, `the search is not cleared at once (${s.n} rows, dial out ${s.out})`);
    /* Motion 4: Cancel and the dial only fade (nothing slides) */
    const tp = await t.p.evaluate(() => [getComputedStyle(document.getElementById('s-cancel')).transitionProperty, getComputedStyle(document.getElementById('fear')).transform]);
    if (tp[0] !== 'opacity' || tp[1] !== 'none') bad(name, `Search still slides under reduced motion (${tp.join(' / ')})`);
    await done(t, name); };


  /* ---- Motion 10 ---- */
  const dep = () => { const d = document.getElementById('depth'); return d ? +getComputedStyle(d).opacity : 0; };
  tests['depth: the screen under a story page dims as it grows, lights up as it goes (✕, swipe, ←)'] = async () => { const name = 'depth';
    for (const open_ of ['A', 'D']) { const t = await open({ ls: { ui: { open: open_ } } }), { p } = t;
      await p.evaluate(dep => { window.__dep = new Function('return (' + dep + ')()'); }, dep.toString());
      await p.evaluate(() => __watch(() => __dep())); await t.tapEl('.grid .tile'); await sleep(700);
      let f = await p.evaluate(() => __stop()), mid = f.filter(o => o > .02 && o < .28).length;
      if (Math.abs(f.at(-1) - .3) > .01) bad(name, `${open_}: under the open page the shade is ${f.at(-1)} (0.3 expected)`);
      if (mid < 3) bad(name, `${open_}: the shade comes at once (${mid} frames between)`);
      for (let k = 1; k < f.length; k++) if (f[k] < f[k - 1] - .01) { bad(name, `${open_}: the shade goes back while the page opens`); break; }
      /* the animations on it: opacity only */
      const props = await p.evaluate(() => [...new Set((document.getElementById('depth')?.getAnimations() || []).flatMap(a => a.effect.getKeyframes().flatMap(k => Object.keys(k))))].filter(k => !['offset', 'easing', 'composite', 'computedOffset'].includes(k)).join());
      if (props && props !== 'opacity') bad(name, `the shade animates ${props}`);
      await p.evaluate(() => __watch(() => __dep())); await t.tapEl('#pv-back'); await sleep(600);
      f = await p.evaluate(() => __stop()); mid = f.filter(o => o > .02 && o < .28).length;
      if (f.at(-1) > .005 || mid < 3) bad(name, `${open_}: ✕ — the shade ends at ${f.at(-1)}, ${mid} frames between`);
      /* a sideways swipe on the page: the shade follows the finger */
      await t.tapEl('.grid .tile'); await sleep(800);
      await t.T('touchStart', [{ x: 60, y: t.H * .5 }]); for (let k = 1; k <= 6; k++) { await t.T('touchMove', [{ x: 60 + k * 15, y: t.H * .5 }]); await sleep(16); }
      await sleep(60); const held = await p.evaluate(() => __dep()); await sleep(150); await t.T('touchEnd', []); await sleep(500);
      if (!(held > .1 && held < .27)) bad(name, `${open_}: a page swiped half way: the shade is ${held.toFixed(3)} (between 0.1 and 0.27 expected)`);
      if (Math.abs(await p.evaluate(() => __dep()) - .3) > .01) bad(name, `${open_}: the swipe called off: the shade is not back to 0.3`);
      /* Read, then ←: lights up with the chat going */
      await t.tapEl('#pv-read'); await sleep(900);
      await p.evaluate(() => __watch(() => __dep())); await t.tapEl('#back'); await sleep(700);
      f = await p.evaluate(() => __stop()); mid = f.filter(o => o > .02 && o < .28).length;
      if (f.at(-1) > .005 || mid < 3) bad(name, `${open_}: ← from the chat — the shade ends at ${f.at(-1)}, ${mid} frames between`);
      /* whatever empties the layer, no shade is left */
      await t.tapEl('.grid .tile'); await sleep(700); await p.evaluate(() => document.querySelectorAll('#layer > *').forEach(e => e.remove())); await sleep(300);
      if (await p.evaluate(() => __dep()) > .005) bad(name, `${open_}: the page taken away, the shade stays`);
      await done(t, name); } };

  tests['catch: the chat let go mid-swipe can be caught where it is; a flick goes faster'] = async () => { const name = 'catch';
    const t = await open(), { p } = t; await t.tapEl('.grid .tile'); await sleep(800); await t.tapEl('#pv-read'); await sleep(1100);
    const sx = () => p.evaluate(() => { const s = document.querySelector('#layer .screen'); return s ? s.getBoundingClientRect().left : null; });
    /* drag 120 px, stop, let go (slides back), catch it 70 ms later */
    await t.T('touchStart', [{ x: 6, y: t.H * .55 }]); for (let k = 1; k <= 10; k++) { await t.T('touchMove', [{ x: 6 + k * 12, y: t.H * .55 }]); await sleep(16); }
    await sleep(160); await t.T('touchEnd', []);
    await p.evaluate(() => __watch(() => { const s = document.querySelector('#layer .screen'); return s ? s.getBoundingClientRect().left : null; }));
    await sleep(70); const at = await sx();
    await t.T('touchStart', [{ x: at + 60, y: t.H * .5 }]); await sleep(120);
    const heldA = await sx(); await sleep(100); const heldB = await sx();
    if (!(at > 20)) bad(name, `the chat had already slid back (${at})`);
    else { if (Math.abs(heldB - heldA) > 2) bad(name, `caught, the chat keeps moving (${heldA.toFixed(0)} → ${heldB.toFixed(0)})`);
      if (heldA > at + 2 || heldA < 4) bad(name, `caught at ${at.toFixed(0)} px, it stands at ${heldA.toFixed(0)} (it went on sliding)`); }
    for (let k = 1; k <= 6; k++) { await t.T('touchMove', [{ x: at + 60 + k * 5, y: t.H * .5 }]); await sleep(16); }
    await sleep(40); const moved = await sx(); if (Math.abs(moved - (heldA + 30)) > 6) bad(name, `after the catch the chat does not follow the finger (${heldA.toFixed(0)} + 30 → ${moved.toFixed(0)})`);
    await sleep(150); await t.T('touchEnd', []); await sleep(500);
    const f = (await p.evaluate(() => __stop())).filter(x => x != null);
    for (let k = 2; k < f.length; k++) if (Math.abs(f[k] - f[k - 1]) > 40) { bad(name, `the chat jumps ${Math.round(f[k] - f[k - 1])} px in one frame`); break; }
    if (Math.abs(await sx()) > 1) bad(name, 'the chat did not settle back');
    /* a quick flick: away in less time than a slow drag past the line */
    const dur = async (fast) => { await t.T('touchStart', [{ x: 6, y: t.H * .55 }]);
      for (let k = 1; k <= (fast ? 3 : 14); k++) { await t.T('touchMove', [{ x: 6 + k * (fast ? 70 : 16), y: t.H * .55 }]); await sleep(fast ? 8 : 16); }
      if (!fast) await sleep(160); await t.T('touchEnd', []); await sleep(20);
      const ms = await p.evaluate(() => { const s = document.querySelector('#layer .screen'); return s ? parseFloat(s.style.transition.split(' ')[1]) : null; });
      await sleep(600); return ms; };
    const slow = await dur(false); await t.tapEl('.grid .tile'); await sleep(800); await t.tapEl('#pv-read'); await sleep(1100); const fast = await dur(true);
    if (!(slow >= 290) || !(fast < slow - 30 && fast >= 160)) bad(name, `slide away: slow ${slow} ms, flick ${fast} ms (≈300, and a flick quicker, ≥ 160)`);
    if (await p.evaluate(() => document.querySelectorAll('#layer > *').length)) bad(name, 'something is left in the layer');
    await done(t, name); };

  tests['pull: (A) the page dragged down shrinks with the finger and flies home into its card; "–" slides as before'] = async () => { const name = 'pull';
    for (const v of ['A', '0']) { const t = await open({ ls: { ui: { pull: v } } }), { p } = t;
      const card = await p.evaluate(() => { const e = document.querySelector('.grid .tile'); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }; });
      await t.tap(card.x, card.y); await sleep(900);
      await p.evaluate(() => __watch(() => { const s = document.querySelector('#layer .sheet'); if (!s) return null; const r = s.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width }; }));
      const x0 = t.W * .5, y0 = t.H * .35; await t.T('touchStart', [{ x: x0, y: y0 }]);
      for (let k = 1; k <= 14; k++) { await t.T('touchMove', [{ x: x0, y: y0 + k * 22 }]); await sleep(16); } await sleep(40);
      const held = await p.evaluate(([x0, y0]) => { const s = document.querySelector('#layer .sheet'), r = s.getBoundingClientRect(), k = r.width / s.offsetWidth;
        return { k, gy: r.top + k * (y0 - 0) }; }, [x0, y0]);
      if (v === 'A') { if (!(held.k < .96 && held.k > .8)) bad(name, `A: the page dragged 308 px is at ${(held.k * 100).toFixed(0)} % (80–96 expected)`);
        if (Math.abs(held.gy - (y0 + 308)) > 8) bad(name, `A: the point held is ${Math.round(held.gy - y0 - 308)} px from the finger`); }
      else if (Math.abs(held.k - 1) > .001) bad(name, `–: the page shrinks (${held.k})`);
      await t.T('touchEnd', []); await sleep(650);
      const f = (await p.evaluate(() => __stop())).filter(Boolean);
      const last = f.at(-1), gone = await p.evaluate(() => document.querySelectorAll('#layer .sheet').length);
      if (gone) bad(name, `${v}: the page is still there`);
      if (v === 'A') for (let k = 1; k < f.length; k++) if (Math.hypot(f[k].x - f[k - 1].x, f[k].y - f[k - 1].y) > 90) { bad(name, `${v}: the page jumps ${Math.round(Math.hypot(f[k].x - f[k - 1].x, f[k].y - f[k - 1].y))} px in one frame`); break; }
      if (v === 'A' && (last.w > card.w * 1.4 || Math.abs(last.x + last.w / 2 - card.x) > 40)) bad(name, `A: it does not fly into the card (ends ${Math.round(last.w)} px wide at x ${Math.round(last.x + last.w / 2)}; card ${Math.round(card.w)} at ${Math.round(card.x)})`);
      /* short of the way: back to its place, square again */
      await t.tap(card.x, card.y); await sleep(900);
      await t.T('touchStart', [{ x: x0, y: y0 }]); for (let k = 1; k <= 4; k++) { await t.T('touchMove', [{ x: x0, y: y0 + k * 18 }]); await sleep(16); } await sleep(160); await t.T('touchEnd', []); await sleep(600);
      const st = await p.evaluate(() => { const s = document.querySelector('#layer .sheet'); return s ? { w: s.getBoundingClientRect().width, t: s.style.transform, c: s.style.clipPath, d: +getComputedStyle(document.getElementById('depth')).opacity } : null; });
      if (!st || Math.abs(st.w - t.W) > 1 || st.t || st.c) bad(name, `${v}: called off, the page is not back (${JSON.stringify(st)})`);
      else if (Math.abs(st.d - .3) > .01) bad(name, `${v}: called off, the shade is ${st.d}`);
      await done(t, name); } };

  tests['typing: the dots rest while the bubble arrives, then a 1.35 s wave, 0.17 s apart'] = async () => { const name = 'typing';
    const t = await open(), { p } = t; await p.evaluate(() => openStory('grave', 0)); await sleep(1200);
    await p.evaluate(() => __watch(() => { const d = [...document.querySelectorAll('#layer .typing:not(.rec) i')]; if (!d.length) return null;
      return d.map(i => { const a = i.getAnimations()[0]; return a ? { ms: a.effect.getTiming().duration, dl: a.effect.getTiming().delay, ct: a.currentTime, y: i.getBoundingClientRect().top } : null; }); }));
    for (let k = 0; k < 4; k++) { await t.tap(t.W / 2, t.H * .45); await sleep(500); }
    const f = (await p.evaluate(() => __stop())).filter(x => x && x[0]);
    if (!f.length) { bad(name, 'no typing bubble seen'); return done(t, name); }
    const a = f[0]; if (a[0].ms !== 1350 || a.map(x => Math.round(x.dl)).join() !== '240,410,580') bad(name, `beat ${a[0].ms} ms, delays ${a.map(x => x.dl).join()} (1350; 240, 410, 580 expected)`);
    await done(t, name); };

  tests['launch: the home page comes up in order, row by row (only transform and opacity); reduced motion: the fade only'] = async () => { const name = 'launch';
    for (const reduce of [false, true]) { const ctx = await phone(b, PHONES.iphone16, reduce ? { reducedMotion: 'reduce' } : {}), p = await ctx.newPage(), errs = watch(p);
      await ctx.addInitScript(() => { window.__f = []; const g = () => { const v = document.getElementById('view'); if (v) { const o = e => e ? +getComputedStyle(e).opacity : null, y = e => e ? e.getBoundingClientRect().top : null;
          const ts = v.querySelectorAll('#grid > .tile'); window.__f.push({ app: o(document.getElementById('app') || document.querySelector('.app')), sl: o(v.querySelector('.slider')), t0: o(ts[0]), t4: o(ts[4]), y0: y(ts[0]), rv: document.querySelector('.app').classList.contains('reveal'),
            props: [...new Set(document.getAnimations().filter(a => a.animationName === 'revealIn').flatMap(a => a.effect.getKeyframes().flatMap(k => Object.keys(k))))].filter(k => !['offset', 'easing', 'composite', 'computedOffset'].includes(k)).join() }); }
        if (window.__f.length < 400) requestAnimationFrame(g); }; requestAnimationFrame(g); });
      await p.goto(url); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('squeal:lang', '"en"'); }); await p.reload(); await sleep(2600);
      const f = await p.evaluate(() => window.__f), on = f.filter(x => x.rv);
      if (!reduce) { if (on.length < 5) bad(name, `the reveal ran ${on.length} frames`);
        const k = on.findIndex(x => x.t4 > .05), j = on.findIndex(x => x.t0 > .05), q = on.findIndex(x => x.sl > .05 && x.app > .05);
        if (!(j >= 0 && k > j)) bad(name, `the third row did not come after the first (first row from frame ${j}, third ${k})`);
        const props = [...new Set(on.map(x => x.props).filter(Boolean))].join();
        if (props && props.split(',').some(x => !['opacity', 'transform'].includes(x))) bad(name, `the reveal animates ${props}`); }
      else if (on.some(x => x.props)) bad(name, 'reduced motion: the home page still moves at launch');
      const end = await p.evaluate(() => ({ rv: document.querySelector('.app').classList.contains('reveal'), m: document.querySelectorAll('.tile.rv').length }));
      if (end.rv || end.m) bad(name, `after the launch: ${JSON.stringify(end)}`);
      errs.forEach(e => bad(name, e)); await ctx.close(); } };

  /* ---- Motion 11 ---- */
  const toChoice = (p, id = 'two-knocks') => p.evaluate(id => { const s = STORIES.find(x => x.id === id), e = s.episodes[0];
    localStorage.setItem('squeal:p:' + id, JSON.stringify({ ep: 0, pos: [e.nodes[e.start].messages.length], path: [e.start], v: s.v })); openStory(id, 0); }, id);
  const gapOf = () => { const l = document.querySelector('#layer .screen .log'); return l ? l.scrollHeight - l.clientHeight - l.scrollTop : null; };
  tests['scrolled up: what comes by itself does not pull the view down — a "↓" with a count does; tapped, it glides down'] = async () => { const name = 'scrolled up';
    const t = await open(), { p } = t; await toChoice(p); await sleep(2600);
    await t.tapEl('#layer .log > .draft'); await sleep(120);   // the other side answers by itself, 1 s on
    await t.drag(t.W / 2, t.H * .3, t.W / 2, t.H * .72, 10); await sleep(80);
    const g0 = await p.evaluate(gapOf);
    if (!(g0 > 150)) { bad(name, `the drag did not scroll up (${g0})`); return done(t, name); }
    await p.evaluate(g => { window.__g = new Function('return (' + g + ')()'); }, gapOf.toString());
    await p.evaluate(() => __watch(() => ({ g: __g(), top: document.querySelector('#layer .log').scrollTop, pill: document.querySelector('#layer .newpill')?.classList.contains('on') || false, n: document.querySelector('#layer .newpill b')?.textContent || '' })));
    await sleep(2600);
    let f = await p.evaluate(() => __stop());
    const moved = Math.max(...f.map(x => Math.abs(x.top - f[0].top)));
    if (moved > 2) bad(name, `the reply came and the view moved ${Math.round(moved)} px (the reader had scrolled up ${Math.round(g0)} px)`);
    const last = f.at(-1);
    if (!last.pill) bad(name, 'no "↓" button after the reply came out of sight');
    else if (!(+last.n >= 1)) bad(name, `the "↓" has no count (${JSON.stringify(last.n)})`);
    /* it rises (transform), never in one frame */
    const st = await p.evaluate(() => { const e = document.querySelector('#layer .newpill'); if (!e) return null; const r = e.getBoundingClientRect(), f = document.querySelector('#layer .foot').getBoundingClientRect();
      return { bottom: r.bottom, footTop: f.top, right: r.right, w: r.width }; });
    if (st && !(st.bottom <= st.footTop - 4 && st.bottom >= st.footTop - 30 && st.right <= t.W - 8)) bad(name, `the "↓" is not just above the panel at the right (${JSON.stringify(st)})`);
    /* tapped: glides down frame by frame, the button goes */
    await p.evaluate(() => __watch(() => __g())); await t.tapEl('#layer .newpill'); await sleep(800);
    f = await p.evaluate(() => __stop());
    const steps = f.slice(1).map((g, k) => f[k] - g), mid = f.filter(g => g > 4 && g < f[0] - 4).length;
    if (f.at(-1) > 2) bad(name, `the "↓" tapped: the chat stops ${Math.round(f.at(-1))} px short of its end`);
    if (mid < 4) bad(name, `the "↓" tapped: the chat jumps down (${mid} frames between)`);
    if (steps.some(d => d < -1)) bad(name, 'the "↓" tapped: the chat goes back up on the way');
    if (await p.evaluate(() => document.querySelector('#layer .newpill')?.classList.contains('on'))) bad(name, 'the "↓" stays after the chat came down');
    /* read on: a tap that reads on brings the chat down by itself (and scrolling down by hand takes the button away) */
    await sleep(1500); await t.drag(t.W / 2, t.H * .3, t.W / 2, t.H * .72, 10); await sleep(1200);
    const tapNow = await p.evaluate(() => !document.querySelector('#layer .log > .draft') && !!document.querySelector('#layer .foot .cont'));
    if (tapNow) { await t.tap(t.W / 2, t.H * .45); await sleep(900); const g = await p.evaluate(gapOf); if (g > 2) bad(name, `a tap that reads on, while scrolled up: the chat stays ${Math.round(g)} px up`); }
    await done(t, name); };

  tests['run corner: a bubble joining a run — the one above loses its pointed corner in the frame the new one shows; no corner is animated'] = async () => { const name = 'run corner';
    const t = await open(), { p } = t; await p.evaluate(() => openStory('drop-line', 0)); await sleep(1500);
    await p.evaluate(() => __watch(() => { const l = document.querySelector('#layer .log'); if (!l) return null;
      const anims = document.getAnimations().filter(a => { const k = a.effect?.getKeyframes?.() || []; return a.transitionProperty?.includes('radius') || k.some(x => Object.keys(x).some(y => /Radius/.test(y))); }).map(a => a.transitionProperty || 'anim').join();
      const kids = [...l.children].filter(e => e.matches('.msg, .typing'));
      const out = kids.map(e => ({ more: e.classList.contains('more'), op: +getComputedStyle(e).opacity, j: e.classList.contains('joined') }));
      return { anims, out }; }));
    for (let k = 0; k < 8; k++) { await t.tap(t.W / 2, t.H * .45); await sleep(700); }
    const f = (await p.evaluate(() => __stop())).filter(Boolean);
    const ra = [...new Set(f.map(x => x.anims).filter(Boolean))];
    if (ra.length) bad(name, `a corner is animated: ${ra.join(' | ')}`);
    /* for every frame: a bubble marked "more" while the bubble after it (of its run) is not yet seen */
    let early = 0; for (const x of f) for (let k = 0; k + 1 < x.out.length; k++) if (x.out[k].more && x.out[k + 1].j && x.out[k + 1].op < .01) early++;
    if (early) bad(name, `the corner above changed ${early} frame(s) before the new bubble was seen`);
    if (!f.some(x => x.out.some(o => o.more))) bad(name, 'no run joined in this reading (the check saw nothing)');
    await done(t, name); };

  tests['sent: A — the picked draft becomes the sent bubble by opacity and a small nod; only transform/opacity move'] = async () => { const name = 'sent';
    const t = await open(), { p } = t; await toChoice(p); await sleep(2600);
    await p.evaluate(() => { document.querySelector('#layer .log > .draft').id = 'picked'; });
    await p.evaluate(() => __watch(() => { const d = document.getElementById('picked'); if (!d) return null;
      const props = [...new Set(d.getAnimations().flatMap(a => a.transitionProperty ? [a.transitionProperty] : a.effect.getKeyframes().flatMap(k => Object.keys(k))))].filter(k => !['offset', 'easing', 'composite', 'computedOffset'].includes(k));
      const fl = d.querySelector('.dfill'), r = d.getBoundingClientRect();
      return { props, fill: fl ? +getComputedStyle(fl).opacity : null, cls: d.className, x: r.left, y: r.top, w: r.width, h: r.height, sc: r.width / (d.offsetWidth || 1) }; }));
    await t.tapEl('#picked'); await sleep(900);
    const f = (await p.evaluate(() => __stop())).filter(Boolean);
    const props = [...new Set(f.flatMap(x => x.props))].filter(x => !['transform', 'opacity', 'scale', 'translate'].includes(x));
    if (props.length) bad(name, `the picked draft animates ${props.join()}`);
    const fills = f.map(x => x.fill).filter(x => x != null), mid = fills.filter(o => o > .05 && o < .95).length;
    if (mid < 3) bad(name, `the sent colour does not fade in (${mid} frames between)`);
    const sc = f.map(x => x.sc), lo = Math.min(...sc);
    if (!(lo < .985 && lo > .94)) bad(name, `no small nod (smallest ${lo.toFixed(3)}; 0.94–0.985 expected)`);
    const end = f.at(-1); if (!/\bmsg\b/.test(end.cls) || /sent-in|draft/.test(end.cls) || end.fill != null) bad(name, `it does not end as a plain sent bubble (${end.cls})`);
    await done(t, name); };

  tests['breathe: "Tap to continue" breathes calmly (3.2 s, to 0.5) and a tap brings it back without a snap'] = async () => { const name = 'breathe';
    const t = await open(), { p } = t; await p.evaluate(() => openStory('nobodys-home', 0)); await sleep(1500);
    await t.tap(t.W / 2, t.H * .45); await sleep(900);
    const an = await p.evaluate(() => { const f = document.querySelector('#layer .foot'); f.classList.add('idle'); const a = f.querySelector('.cont').getAnimations()[0]; return a ? a.effect.getTiming().duration : null; });
    if (an !== 3200) bad(name, `a breath lasts ${an} ms (3200 expected)`);
    await sleep(1550);
    const low = await p.evaluate(() => +getComputedStyle(document.querySelector('#layer .foot .cont')).opacity);
    if (!(low < .6 && low > .45)) bad(name, `mid-breath it is at ${low} (about 0.5 expected)`);
    await p.evaluate(() => __watch(() => { const c = document.querySelector('#layer .foot .cont'); return c ? +getComputedStyle(c).opacity : null; }));
    await t.tap(t.W / 2, t.H * .45); await sleep(1200);
    const f = (await p.evaluate(() => __stop())).filter(x => x != null);
    let snap = 0; for (let k = 1; k < f.length; k++) snap = Math.max(snap, Math.abs(f[k] - f[k - 1]));
    if (snap > .15) bad(name, `a tap snaps it by ${snap.toFixed(2)} in one frame`);
    if (Math.abs(f.at(-1) - .9) > .02) bad(name, `after the tap it stands at ${f.at(-1)} (0.9 expected)`);
    await done(t, name); };

  tests['knock: the resting doodles twitch as a layer that only moves (no background animation), then all is as before'] = async () => { const name = 'knock';
    const { execFileSync } = require('child_process'), path = require('path');
    const story = JSON.parse(execFileSync('python3', [path.join(__dirname, '..', 'build.py'), '--check', path.join(__dirname, 'fixtures', 'phone-tricks.json')], { encoding: 'utf8' }));
    const t = await open(), { p } = t;
    await p.evaluate(story => { const like = STORIES.find(s => s.id === 'two-knocks'); STORIES.push({ ...story, v: 'fx', cover: like.cover, tint: like.tint }); openStory('fx-phone-tricks', 0); }, story); await sleep(2400);
    for (let k = 0; k < 2; k++) { await t.tap(t.W / 2, t.H * .45); await sleep(1100); }
    const bg0 = await p.evaluate(() => document.querySelector('#layer .chat').style.backgroundImage);
    await p.evaluate(() => __watch(() => { const c = document.querySelector('#layer .chat'), l = c.querySelector(':scope > .wpknock');
      const props = [...new Set(document.getAnimations().flatMap(a => a.effect.getKeyframes().flatMap(k => Object.keys(k))))].filter(k => /background/i.test(k));
      return { props, lay: !!l, ty: l ? new DOMMatrix(getComputedStyle(l).translate === 'none' ? 'none' : 'translate(' + getComputedStyle(l).translate.split(' ').map(v => v || '0px').join(',') + ')').m42 : 0, hid: getComputedStyle(c).backgroundImage === 'none' }; }));
    await t.tap(t.W / 2, t.H * .45); await sleep(1300);
    const f = await p.evaluate(() => __stop());
    const bp = [...new Set(f.flatMap(x => x.props))]; if (bp.length) bad(name, `a knock animates ${bp.join()}`);
    const lay = f.filter(x => x.lay); if (lay.length < 6) bad(name, `the doodles' layer is there ${lay.length} frames`);
    if (lay.some(x => !x.hid)) bad(name, 'the chat\'s own doodles show under the layer (twice)');
    if (!lay.some(x => x.ty > 1)) bad(name, 'the layer does not move');
    const end = await p.evaluate(() => { const c = document.querySelector('#layer .chat'); return { lay: !!c.querySelector('.wpknock'), k: c.classList.contains('knocking'), bg: c.style.backgroundImage }; });
    if (end.lay || end.k || end.bg !== bg0 || !bg0 || bg0 === 'none') bad(name, `after the knock: ${JSON.stringify({ ...end, bg: end.bg === bg0 ? 'same' : 'changed', bg0: bg0 ? bg0.slice(0, 20) : bg0 })}`);
    await done(t, name); };

  /* ---- Motion 12: the screens around the stories ---- */
  tests['leave: a story taken out of Favourites on its page — the row leaves after the page lands, the rows below glide up'] = async () => { const name = 'leave';
    const t = await open({ ls: { favs: ['grave', 'clown', 'two-knocks', 'birdie', 'no-shade'], hints: { swipe: 1 } } }), { p } = t;
    await t.tapEl('#tab-fav'); await sleep(800);
    const id = await p.evaluate(() => document.querySelectorAll('.row-card')[1].dataset.id);
    await t.tapEl(`#r-${id} .face`); await sleep(1000); await t.tapEl('#pv-like'); await sleep(700);
    await p.evaluate(id => __watch(() => { const c = document.querySelector('#r-' + id); return { sheet: !!document.querySelector('#layer .sheet'), row: c ? +getComputedStyle(c).opacity : null,
      tops: [...document.querySelectorAll('#view .row-card')].filter(e => e.id !== 'r-' + id).map(e => e.getBoundingClientRect().top) }; }), id);
    await t.tapEl('#pv-back'); await sleep(1300);
    const f = await p.evaluate(() => __stop()), after = f.filter(x => !x.sheet);
    const seen = after.filter(x => x.row != null && x.row > .9).length, fading = after.filter(x => x.row != null && x.row > .05 && x.row < .9).length;
    if (seen < 3) bad(name, `the row is gone ${seen} frame(s) after the page landed`);
    if (fading < 4) bad(name, `the row does not fade (${fading} frames between)`);
    let jump = 0; for (let k = 1; k < after.length; k++) after[k].tops.forEach((y, i) => { const y0 = after[k - 1].tops[i]; if (y0 != null) jump = Math.max(jump, Math.abs(y - y0)); });
    if (jump > 40) bad(name, `a row below jumps ${jump.toFixed(0)} px in one frame`);
    const end = await p.evaluate(id => ({ row: !!document.querySelector('#r-' + id), rows: document.querySelectorAll('.row-card').length, fav: favs().includes(id) }), id);
    if (end.row || end.rows !== 4 || end.fav) bad(name, `at the end: ${JSON.stringify(end)}`);
    await done(t, name); };

  tests['red: the red "Remove" moves with the row both ways and only by transform; the gap closes with no clip'] = async () => { const name = 'red';
    const t = await open({ ls: { favs: ['grave', 'clown', 'two-knocks'], hints: { swipe: 1 } } }), { p } = t;
    await t.tapEl('#tab-fav'); await sleep(800);
    const r = await p.evaluate(() => { const c = document.querySelector('.row-card'); c.dataset.w = '1'; const q = c.getBoundingClientRect(); return [q.right - 30, q.top + q.height / 2]; });
    await p.evaluate(() => __watch(() => { const c = document.querySelector('[data-w]'); if (!c) return null; const q = c.getBoundingClientRect(), face = c.querySelector('.face').getBoundingClientRect(), vis = c.querySelector('.rm-vis'), btn = c.querySelector('.remove');
      let red = 0; if (vis) { if (getComputedStyle(vis).visibility === 'visible') red = Math.max(0, q.right - vis.firstElementChild.getBoundingClientRect().left); } else if (getComputedStyle(btn).visibility === 'visible') red = btn.getBoundingClientRect().width;
      const anims = document.getAnimations().filter(a => c.contains(a.effect?.target)).flatMap(a => a.transitionProperty ? [a.transitionProperty] : a.effect.getKeyframes().flatMap(k => Object.keys(k))).filter(k => !['offset', 'easing', 'composite', 'computedOffset'].includes(k));
      return { shift: q.right - face.right, red, anims }; }));
    await t.drag(r[0], r[1], r[0] - 120, r[1] + 2, 8); await sleep(600);
    await t.tap(t.W / 2, t.H - 140); await sleep(700);
    const f = (await p.evaluate(() => __stop())).filter(Boolean);
    const gap = f.filter(x => x.shift > 14 && x.red < x.shift - 8 - 4); if (gap.length) bad(name, `the row slides over an empty gap: ${gap.length} frame(s) (shift ${gap[0].shift.toFixed(0)} px, red ${gap[0].red.toFixed(0)} px)`);
    const props = [...new Set(f.flatMap(x => x.anims))].filter(k => !['transform', 'opacity', 'scale', 'translate'].includes(k)); if (props.length) bad(name, `swiping animates ${props.join()}`);
    if (!f.some(x => x.shift > 60) || f.at(-1).shift > 1) bad(name, `the row did not open and close (${f.map(x => x.shift | 0).join(' ')})`);
    /* the removal's gap: no clip-path */
    await p.evaluate(() => __watch(() => document.getAnimations().flatMap(a => a.effect?.getKeyframes ? a.effect.getKeyframes().flatMap(k => Object.keys(k)) : []).filter(k => /clip/i.test(k))));
    const r2 = await t.xy('[data-w]'); await t.drag(r2[0] + 150, r2[1], r2[0] - 300, r2[1] + 4); await sleep(1000);
    const clip = (await p.evaluate(() => __stop())).flat(); if (clip.length) bad(name, `the closing gap animates ${[...new Set(clip)].join()}`);
    await done(t, name); };

  tests['toast swap: other words take the place of a toast still showing — never two lines over each other'] = async () => { const name = 'toast swap';
    const t = await open(), { p } = t;
    for (const gap of [300, 900]) {
      await p.evaluate(() => toast('Demo: subscribed — no tap limit')); await sleep(gap);
      await p.evaluate(() => __watch(() => [...document.querySelectorAll('.toast')].map(e => +getComputedStyle(e).opacity)));
      await p.evaluate(() => toast('Demo: free reader — 100 taps')); await sleep(500);
      const f = await p.evaluate(() => __stop()), both = f.filter(x => x.filter(o => o > .3).length > 1);
      if (both.length) bad(name, `${gap} ms: two toasts readable at once for ${both.length} frame(s) (${both[0].map(o => o.toFixed(2)).join(' / ')})`);
      const end = await p.evaluate(() => [...document.querySelectorAll('.toast')].map(e => e.textContent)); if (end.length !== 1 || !/free/.test(end[0])) bad(name, `${gap} ms: at the end ${JSON.stringify(end)}`);
      await sleep(2200); }
    await done(t, name); };

  tests['cancel: Search\'s Cancel slides in from the screen\'s edge — its word held at the right end of its box'] = async () => { const name = 'cancel';
    const t = await open(), { p } = t;
    await t.tapEl('#tab-search'); await sleep(800);
    const word = () => { const b = document.querySelector('#s-cancel'), q = b.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(b); const w = g.getBoundingClientRect(), pr = parseFloat(getComputedStyle(b).paddingRight) || 0;
      return { bw: q.width, off: (q.right - pr) - w.right, o: +getComputedStyle(b).opacity }; };
    await p.evaluate(w => __watch(new Function('return (' + w + ')()')), word.toString());
    await t.tapEl('#q'); await sleep(500);
    let f = (await p.evaluate(() => __stop())).filter(x => x.bw > 4 && x.o > .05);
    if (f.length < 3) bad(name, `Cancel came in ${f.length} frame(s)`);
    const off = f.filter(x => Math.abs(x.off) > 2); if (off.length) bad(name, `the word is not held at the box's right end while it grows: ${off.length} frame(s) (${off[0].off.toFixed(0)} px off at ${off[0].bw.toFixed(0)} px wide)`);
    await p.evaluate(w => __watch(new Function('return (' + w + ')()')), word.toString());
    await t.tapEl('#s-cancel'); await sleep(500);
    f = (await p.evaluate(() => __stop())).filter(x => x.bw > 4 && x.o > .05);
    const off2 = f.filter(x => Math.abs(x.off) > 2); if (off2.length) bad(name, `going, the word is not held at the right end: ${off2.length} frame(s)`);
    await done(t, name); };

  tests['undo: Design test "Undo remove" A — the toast\'s Undo puts the row back, the rows below make room, it fades in'] = async () => { const name = 'undo';
    for (const ui of [{ undo: 'A', v: 2 }, null]) { const t = await open({ ls: { favs: ['grave', 'clown', 'two-knocks', 'birdie', 'no-shade'], hints: { swipe: 1 }, ...(ui ? { ui } : {}) } }), { p } = t;
      await t.tapEl('#tab-fav'); await sleep(800);
      const id = await p.evaluate(() => document.querySelectorAll('.row-card')[1].dataset.id), r = await t.xy(`#r-${id}`);
      await t.drag(r[0] + 150, r[1], r[0] - 300, r[1] + 4); await sleep(900);
      const btn = await t.xy('.toast .t-act');
      if (!ui) { if (btn) bad(name, 'an Undo with "Undo remove" off (–)'); await done(t, name); continue; }
      if (!btn) { bad(name, 'no Undo on the toast after a removal'); await done(t, name); continue; }
      await p.evaluate(id => __watch(() => { const c = document.querySelector('#r-' + id); return { row: c ? +getComputedStyle(c).opacity : null, tops: Object.fromEntries([...document.querySelectorAll('#view .row-card')].filter(e => e.id !== 'r-' + id).map(e => [e.id, e.getBoundingClientRect().top])) }; }), id);
      await t.tap(btn[0], btn[1]); await sleep(900);
      const f = await p.evaluate(() => __stop());
      const mid = f.filter(x => x.row != null && x.row > .05 && x.row < .95).length; if (mid < 4) bad(name, `the row comes back in ${mid} frame(s) of fading in`);
      let jump = 0; for (let k = 1; k < f.length; k++) for (const [i, y] of Object.entries(f[k].tops)) { const y0 = f[k - 1].tops[i]; if (y0 != null) jump = Math.max(jump, Math.abs(y - y0)); }
      if (jump > 40) bad(name, `a row jumps ${jump.toFixed(0)} px in one frame`);
      const end = await p.evaluate(id => ({ fav: favs().includes(id), row: !!document.querySelector('#r-' + id), rows: document.querySelectorAll('.row-card').length, toast: document.querySelectorAll('.toast').length }), id);
      if (!end.fav || !end.row || end.rows !== 5) bad(name, `after Undo: ${JSON.stringify(end)}`);
      await done(t, name); } };

  /* BUGS 306: a quick swipe ends in a flick, and Chrome sends the tap that stops it no click — Undo tapped 0.3 s after the
     toast showed did nothing. Four times in a row (each removal's Undo), then twice 1.1 s after the toast (its click comes:
     the row put back under the finger must not open). */
  tests['undo quick: Undo tapped 0.3 s after the toast shows, right after a quick swipe, puts the row back'] = async () => { const name = 'undo quick';
    const t = await open({ ls: { hints: { swipe: 1 }, ui: { undo: 'A', v: 2 } } }), { p, T } = t;   /* a full list: rows stand under the toast */
    await p.evaluate(() => { localStorage.setItem('squeal:favs', JSON.stringify(STORIES.slice(0, 14).map(s => s.id))); }); await p.reload(); await sleep(1500);
    await t.tapEl('#tab-fav'); await sleep(900);
    for (const [k, at] of [[1, 520], [2, 520], [3, 520], [0, 520], [1, 1300], [0, 1300]]) {   /* (a later tap: its click does come — it must not open the row put back under it) */
      const id = await p.evaluate(k => document.querySelectorAll('.row-card')[k].dataset.id, k), r = await t.xy(`#r-${id}`);
      await T('touchStart', [{ x: t.W - 30, y: r[1] }]); for (let s = 1; s <= 8; s++) { await T('touchMove', [{ x: t.W - 30 - s * 30, y: r[1] }]); await sleep(12); } await T('touchEnd', []);
      /* the toast shows 0.22 s after the lift; the tap comes 0.3 s after that (where the toast's Undo will stand) */
      const t0 = Date.now(); await sleep(260);
      const btn = await p.evaluate(() => { const e = [...document.querySelectorAll('.toast .t-act')].find(e => !e.closest('.toast')._gone); if (!e) return null; const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; });
      if (!btn) { bad(name, `removal ${k}: no Undo on the toast`); break; }
      await sleep(Math.max(0, at - (Date.now() - t0))); await t.tap(btn[0], btn[1]); await sleep(700);
      const end = await p.evaluate(id => ({ fav: favs().includes(id), row: !!document.querySelector('#r-' + id), toast: [...document.querySelectorAll('.toast')].length, pages: document.querySelectorAll('#layer > *').length }), id);
      if (!end.fav || !end.row) { bad(name, `removal ${k}: Undo tapped ${at - 220} ms after the toast showed did nothing (${JSON.stringify(end)})`); break; }
      if (end.pages) { bad(name, `removal ${k}: the Undo tap also opened the story now under it (${end.pages} page(s))`); break; }
      await sleep(600); }
    await done(t, name); };

  /* chat round 2 (2026-12-26): R2, R3/R4 guard, R7 */
  const toMsg = async (t, id, k) => t.p.evaluate(([id, k]) => { document.querySelectorAll('#layer > *').forEach(n => n.remove()); const s = STORIES.find(x => x.id === id), e = s.episodes[0];
    localStorage.setItem('squeal:p:' + id, JSON.stringify(e.nodes ? { ep: 0, pos: [k], path: [e.start], v: s.v } : { ep: 0, pos: [k], v: s.v })); openStory(id, 0); }, [id, k]);
  const lastBubble = () => __watch(() => { const l = [...document.querySelectorAll('#layer .screen .log:not(.log-ghost)')].pop(); if (!l) return null;
    let e = l.lastElementChild; while (e && (e.classList.contains('strut') || e.classList.contains('tghost'))) e = e.previousElementSibling; if (!e) return null;
    const r = e.getBoundingClientRect(), g = e.querySelector(':scope > .tghost'), w = e.querySelector(':scope > .mt');
    return { typing: e.classList.contains('typing'), me: e.classList.contains('me'), voice: e.classList.contains('voice'), w: r.width * 1, h: r.height, o: +getComputedStyle(e).opacity,
      g: g ? +getComputedStyle(g).opacity : 0, wo: w ? +getComputedStyle(w).opacity : (e.classList.contains('typing') ? 0 : 1), wy: w ? w.getBoundingClientRect().top : null,
      fits: (() => { if (!w) return true; const q = w.getBoundingClientRect(); return Math.max(r.left - q.left, q.right - r.right, r.top - q.top, q.bottom - r.bottom) <= .5; })(),
      cut: (() => { if (!w || +getComputedStyle(w).opacity < .005) return 0; const q = w.getBoundingClientRect(); return Math.max(0, r.left - q.left, q.right - r.right, r.top - q.top, q.bottom - r.bottom); })(),   /* how far the words that show stick out of the bubble's frame (cut letters) */
      wch: w ? (w.textContent || '').trim().slice(0, 18) : '' }; });
  /* one "typing…" → message change in a list of frames: the typing's last frame and the message's first ones */
  const turns = f => { const out = []; for (let k = 1; k < f.length; k++) if (f[k - 1] && f[k] && f[k - 1].typing && !f[k].typing && !f[k].me) out.push({ before: f[k - 1], after: f.slice(k, k + 18) }); return out; };

  tests['typing grows: "typing…" itself becomes the message — its dots fade inside it, never an empty bubble, words still'] = async () => { const name = 'typing grows';
    const t = await open(); await toMsg(t, 'nobodys-home', 8); await sleep(3000);
    await t.p.evaluate(lastBubble); for (let k = 0; k < 9; k++) { await t.tap(t.W / 2, t.H * .45); await sleep(1100); }
    const f = await t.p.evaluate(() => __stop()), tt = turns(f);
    if (tt.length < 3) bad(name, `only ${tt.length} "typing…" → message changes seen`);
    tt.forEach(({ before, after }, i) => { const a = after[0];
      if (Math.abs(a.w - before.w) > 3 || Math.abs(a.h - before.h) > 3) bad(name, `message ${i}: its first frame is ${a.w.toFixed(0)}×${a.h.toFixed(0)}, the dots bubble was ${before.w.toFixed(0)}×${before.h.toFixed(0)}`);
      const dots = after.filter(x => x.g > .05).length; if (dots < 2) bad(name, `message ${i}: the dots are gone in one frame (seen fading in ${dots} frame(s))`);
      /* (strict R2 again, typefix 2, 2026-12-26: the dots stay until the words come and cross-fade with them — no frame
         where the bubble shows neither dots nor words, not even while the frame is still smaller than the words) */
      const empty = after.slice(0, 18).filter(x => x.g < .05 && x.wo < .05).length;
      if (empty) bad(name, `message ${i}: the bubble shows neither dots nor words for ${empty} frame(s)`); });
    /* a long message in a full chat: the words do not ride up with the growing top edge */
    await toMsg(t, 'clear-mile', 5); await sleep(3000); await t.p.evaluate(lastBubble); await t.tap(t.W / 2, t.H * .45); await sleep(1300);
    const g = turns(await t.p.evaluate(() => __stop()))[0];
    if (!g) bad(name, 'clear-mile: no "typing…" → message change');
    else { const ys = g.after.filter(x => x.wy != null && x.wo > .05).map(x => x.wy), run = ys.length ? Math.max(...ys) - Math.min(...ys) : 0;
      if (g.after.at(-1).h < 150) bad(name, `clear-mile: the message is only ${g.after.at(-1).h.toFixed(0)} px tall`);
      if (run > 2) bad(name, `clear-mile: the words travel ${run.toFixed(0)} px while the bubble grows (should stand still)`); }
    /* a voice message grows out of the recording bubble */
    const vk = await t.p.evaluate(() => { const e = STORIES.find(x => x.id === 'two-knocks').episodes[0]; return (e.nodes ? e.nodes[e.start].messages : e.messages).findIndex(m => m.voice); });
    await toMsg(t, 'two-knocks', vk); await sleep(3000); await t.p.evaluate(lastBubble); await t.tap(t.W / 2, t.H * .45); await sleep(12500);
    const v = turns(await t.p.evaluate(() => __stop())).find(x => x.after.at(-1).voice);
    if (!v) bad(name, 'two-knocks: no recording → voice message change');
    else { const a = v.after[0], ratio = a.w * a.h / (v.before.w * v.before.h), nothing = v.after.slice(0, 10).filter(x => x.o < .3 && x.g < .05).length;
      if (ratio > 1.3) bad(name, `voice: the new bubble's first frame is ${ratio.toFixed(1)}× the recording bubble (it popped in anew)`);
      if (nothing) bad(name, `voice: for ${nothing} frame(s) there is no bubble at all`);
      if (v.after.filter(x => x.g > .05).length < 2) bad(name, 'voice: the microphone and timer vanish in one frame'); }
    await done(t, name); };

  /* typing whole (2026-12-26, critic): while the frame grows the words are either not there at all or wholly inside it —
     never "send secur|": no frame shows cut letters (text, a long text, voice; 393 and 320) */
  tests['typing whole: while "typing…" grows into the message, no frame shows cut letters'] = async () => { const name = 'typing whole';
    const look = (f, where) => { const tt = turns(f); if (!tt.length) return bad(name, `${where}: no "typing…" → message change`);
      tt.forEach(({ after }, i) => { const c = after.filter(x => x.cut > .5); if (c.length) bad(name, `${where} message ${i} ("${c[0].wch}…"): the words show cut by the growing frame in ${c.length} frame(s), up to ${Math.max(...c.map(x => x.cut)).toFixed(0)} px`);
        const on = after.findIndex(x => x.wo > .05), full = after.findIndex(x => x.wo > .98);
        if (on >= 0 && full >= 0 && full - on < 4) bad(name, `${where} message ${i}: the words pop in (${full - on} frame(s) from first seen to full)`); }); return tt.length; };
    for (const size of [PHONES.iphone16, SMALL]) { const t = await open({ size }); await toMsg(t, 'nobodys-home', 8); await sleep(3000);
      await t.p.evaluate(lastBubble); for (let k = 0; k < 9; k++) { await t.tap(t.W / 2, t.H * .45); await sleep(1100); }
      look(await t.p.evaluate(() => __stop()), `${size.width} nobodys-home`);
      await toMsg(t, 'clear-mile', 5); await sleep(3000); await t.p.evaluate(lastBubble); await t.tap(t.W / 2, t.H * .45); await sleep(1300);
      look(await t.p.evaluate(() => __stop()), `${size.width} clear-mile`);
      const vk = await t.p.evaluate(() => { const e = STORIES.find(x => x.id === 'two-knocks').episodes[0]; return (e.nodes ? e.nodes[e.start].messages : e.messages).findIndex(m => m.voice); });
      await toMsg(t, 'two-knocks', vk); await sleep(3000); await t.p.evaluate(lastBubble); await t.tap(t.W / 2, t.H * .45); await sleep(12500);
      look((await t.p.evaluate(() => __stop())), `${size.width} two-knocks voice`);
      await done(t, name); } };

  tests['sent guard: the reader\'s message never covers the one above; the picked answer never fades (A, B, C)'] = async () => { const name = 'sent guard';
    const ov = () => __watch(() => { const l = [...document.querySelectorAll('#layer .screen .log:not(.log-ghost)')].pop(); if (!l) return 0; const ms = [...l.children].filter(e => e.matches('.msg, .typing, .sys') && !e.matches('.draft, .ask-l'));
      let worst = 0; for (let k = 1; k < ms.length; k++) { const e = ms[k]; if (!e.classList.contains('me') || +getComputedStyle(e).opacity < .3) continue; const a = ms[k - 1].getBoundingClientRect(), r = e.getBoundingClientRect();
        if (Math.min(a.right, r.right) - Math.max(a.left, r.left) > 4) worst = Math.max(worst, a.bottom - r.top); } return worst; });
    for (const size of [PHONES.iphone16, SMALL]) { const t = await open({ size }); await toMsg(t, 'nobodys-home', 8); await sleep(3000);
      await t.p.evaluate(ov); for (let k = 0; k < 12; k++) { await t.tap(t.W / 2, t.H * .45); await sleep(k % 3 ? 400 : 1000); }
      const w = Math.max(...await t.p.evaluate(() => __stop())); if (w > .5) bad(name, `${size.width}: a sent message covers the one above by ${w.toFixed(1)} px`);
      await done(t, name); }
    for (const V of ['A', 'B', 'C']) { const t = await open({ ls: { ui: { choice: V, v: 2 } } });
      for (const id of ['two-knocks', 'stand-in']) for (const k of [0, 1]) {
        await t.p.evaluate(id => { document.querySelectorAll('#layer > *').forEach(n => n.remove()); const s = STORIES.find(x => x.id === id), e = s.episodes[0];
          localStorage.setItem('squeal:p:' + id, JSON.stringify({ ep: 0, pos: [e.nodes[e.start].messages.length], path: [e.start], v: s.v })); openStory(id, 0); }, id); await sleep(3400);
        const o = await t.p.evaluate(k => { const x = [...document.querySelectorAll('#layer .screen .opt')][k]; if (!x) return null; const r = x.getBoundingClientRect(); return { xy: [r.left + r.width / 2, r.top + r.height / 2], key: x.textContent.trim().slice(0, 14) }; }, k);
        if (!o) { bad(name, `${V} ${id}: no answer ${k}`); continue; }
        await t.p.evaluate(key => __watch(() => { let v = 0; document.querySelectorAll('#layer .screen .log > *, #layer .screen > .fly, #layer .screen .foot .opt').forEach(e => { if (!(e.textContent || '').trim().startsWith(key)) return;
          let op = 1; for (let n = e; n && !n.classList.contains('screen'); n = n.parentElement) op *= +getComputedStyle(n).opacity; v = Math.max(v, op); }); return v; }), o.key);
        await t.tap(...o.xy); await sleep(1400);
        const f = (await t.p.evaluate(() => __stop())).slice(2), low = Math.min(...f);
        if (low < .9) bad(name, `${V} ${id} #${k}: the picked answer fades to ${low.toFixed(2)} (${f.filter(x => x < .9).length} frame(s))`); }
      await done(t, name); } };

  tests['receipts: "Delivered" then "Read" under the reader\'s latest message only; it goes when they type; "–" none'] = async () => { const name = 'receipts';
    const st = () => t.p.evaluate(() => { const l = document.querySelector('#layer .screen .log'); const rc = [...l.querySelectorAll('.msg.rc')];
      const shown = rc.filter(e => +getComputedStyle(e, '::after').opacity > .05 && e.dataset.rc); const e = shown[0];
      let last = l.lastElementChild; while (last && last.classList.contains('strut')) last = last.previousElementSibling;
      return { n: shown.length, word: e?.dataset.rc || '', size: e ? getComputedStyle(e, '::after').fontSize : '', op: e ? +getComputedStyle(e, '::after').opacity : 0, isLast: !!e && e === last, lastMe: !!last && last.classList.contains('me') }; });
    let t = await open(); await toMsg(t, 'nobodys-home', 8); await sleep(3000);
    let me = false; for (let k = 0; k < 12 && !me; k++) { await t.tap(t.W / 2, t.H * .45); await sleep(120); me = (await st()).lastMe; if (!me) await sleep(1000); }
    if (!me) bad(name, 'no message of the reader reached');
    else { const a = await st(); if (a.n) bad(name, `the words show at once (${a.word})`);
      await sleep(700); const b = await st();
      if (b.word !== 'Delivered' || b.n !== 1 || !b.isLast) bad(name, `0.8 s after sending: ${JSON.stringify(b)} (want one "Delivered" under the last message)`);
      if (b.size !== '11px') bad(name, `the words are ${b.size}, not 11 px`);
      await sleep(1700); const c = await st(); if (c.word !== 'Read' || c.n !== 1) bad(name, `2.5 s after sending: ${JSON.stringify(c)} (want "Read")`);
      /* they type: the words go, nothing written moves down */
      await t.p.evaluate(() => __watch(() => { const l = document.querySelector('#layer .screen .log'); let n = window.__k || 0; const ys = {}; [...l.querySelectorAll('.msg')].slice(-6).forEach(e => { if (!e.__k) e.__k = window.__k = ++n; ys[e.__k] = e.getBoundingClientRect().top; }); return { ys, rc: [...l.querySelectorAll('.msg.rc')].map(e => +getComputedStyle(e, '::after').opacity) }; }));
      await t.tap(t.W / 2, t.H * .45); await sleep(900);
      const f = await t.p.evaluate(() => __stop()); let down = 0; for (let k = 1; k < f.length; k++) Object.entries(f[k].ys).forEach(([i, y]) => { if (f[k - 1].ys[i] != null) down = Math.max(down, y - f[k - 1].ys[i]); });
      if (down > 1) bad(name, `when they start typing the conversation moves down by ${down.toFixed(1)} px in a frame`);
      const d = await st(); if (d.n) bad(name, `the words stay once they type (${d.word})`);
      const fade = f.filter(x => x.rc.some(o => o > .05 && o < .95)).length; if (fade < 2) bad(name, `the words leave in one frame`); }
    await done(t, name);
    /* opened where the reader wrote last: "Read" is there; Russian words */
    t = await open({ ls: { lang: '"ru"' } }); await t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'nobodys-home'), e = s.episodes[0], ms = e.nodes ? e.nodes[e.start].messages : e.messages;
      const k = ms.findIndex((m, i) => i > 3 && m.from === e.right); localStorage.setItem('squeal:p:nobodys-home', JSON.stringify(e.nodes ? { ep: 0, pos: [k + 1], path: [e.start], v: s.v } : { ep: 0, pos: [k + 1, 0, 0], v: s.v })); openStory('nobodys-home', 0); }); await sleep(2500);
    const r = await st(); if (r.word !== 'Прочитано' || r.n !== 1) bad(name, `reopened where the reader wrote last (ru): ${JSON.stringify(r)} (want "Прочитано")`);
    await done(t, name);
    /* Design test "Message status" –: nothing */
    t = await open({ ls: { ui: { rcpt: '0', v: 2 } } }); await toMsg(t, 'nobodys-home', 8); await sleep(3000);
    for (let k = 0; k < 8; k++) { await t.tap(t.W / 2, t.H * .45); await sleep(1000); }
    const z = await t.p.evaluate(() => document.querySelectorAll('#layer .screen .msg.rc').length); if (z) bad(name, `"–": ${z} message(s) still carry the words`);
    await done(t, name); };

  /* Library pass (2026-12-26): the story page names the endings found and keeps the rest "???" (no spoiler); a story in
     parts has a line per part; one found since the page last showed it melts from "???" into its name (only opacity, the
     pill keeps its width); "Read" stays on screen; the heading on one line in 5 languages at 320; "–": no list */
  tests['endings list: found endings by name, the rest "???", no spoiler'] = async () => { const name = 'endings list';
    let t = await open({ size: SMALL });
    await t.p.evaluate(() => preview('two-knocks')); await sleep(1300);
    if (await t.p.$('#layer .sheet .ends-l')) bad(name, 'a list before any ending is found');
    await done(t, name);
    for (const lang of ['en', 'de', 'fr', 'es', 'ru']) {
      t = await open({ size: SMALL, ls: { lang: JSON.stringify(lang), ends: { 'two-knocks': ['0:run'] }, endsSeen: { 'two-knocks': lang === 'en' ? 0 : 1 } } });
      if (lang === 'en') await t.p.evaluate(() => __watch(() => { const p = document.querySelector('#layer .sheet .el-p.fresh'); if (!p) return null; const n = p.querySelector('.el-n'), q = p.querySelector('.el-q');
        return { w: p.offsetWidth, n: +getComputedStyle(n).opacity, q: +getComputedStyle(q).opacity,
          props: [p, n, q].flatMap(e => e.getAnimations()).flatMap(a => a.effect.getKeyframes().flatMap(k => Object.keys(k))).filter(k => !['offset', 'easing', 'composite', 'computedOffset'].includes(k)).join() }; }));
      await t.p.evaluate(() => preview('two-knocks')); await sleep(1500);
      const r = await t.p.evaluate(() => { const sh = document.querySelector('#layer .sheet'), l = sh.querySelector('.ends-l'); if (!l) return null;
        const s = STORIES.find(x => x.id === 'two-knocks'), names = allEnds(s).map(k => s.episodes[0].nodes[k.split(':')[1]].ending), h = l.querySelector('.el-h'), g = document.createRange(); g.selectNodeContents(h);
        const vis = [...l.querySelectorAll('.el-p')].map(p => [...p.childNodes].filter(n => n.nodeType === 3 || +getComputedStyle(n).opacity > .5).map(n => n.textContent).join('').trim());
        return { vis, names, lines: new Set([...g.getClientRects()].map(x => Math.round(x.bottom / 6))).size, read: sh.querySelector('#pv-read').getBoundingClientRect().bottom <= innerHeight + .5, run: s.episodes[0].nodes.run.ending }; });
      if (!r) { bad(name, `${lang}: no endings list with an ending found`); await done(t, name); continue; }
      const leak = r.names.filter(n => n !== r.run && r.vis.some(v => v.includes(n)));
      if (leak.length) bad(name, `${lang}: endings not found are named: ${leak.join(', ')}`);
      if (r.vis.filter(v => v === '???').length !== r.names.length - 1 || !r.vis.includes(r.run)) bad(name, `${lang}: pills ${JSON.stringify(r.vis)} (want "${r.run}" and ${r.names.length - 1} × ???)`);
      if (r.lines !== 1) bad(name, `${lang}: the heading takes ${r.lines} lines at 320`);
      if (!r.read) bad(name, `${lang}: Read is below the screen`);
      if (lang === 'en') { const f = (await t.p.evaluate(() => __stop())).filter(Boolean);
        if (!f.length) bad(name, 'the ending found since the page last showed it does not melt in');
        else { const ws = f.map(x => x.w), mid = f.filter(x => x.n > .05 && x.n < .95).length, props = [...new Set(f.flatMap(x => x.props ? x.props.split(',') : []))];
          if (Math.max(...ws) - Math.min(...ws) > .5) bad(name, `the pill changes width while its name comes (${Math.min(...ws).toFixed(1)}–${Math.max(...ws).toFixed(1)})`);
          if (mid < 4) bad(name, `the name comes in ${mid} frame(s) of fading`);
          if (props.some(k => k !== 'opacity')) bad(name, `the melt moves ${props.join()}`);
          if (f.at(-1).n < .99 || f.at(-1).q > .01) bad(name, `after the melt: name ${f.at(-1).n}, ??? ${f.at(-1).q}`); } }
      await done(t, name); }
    /* a story in parts: a line per part, the part's name first */
    t = await open({ size: SMALL, ls: { ends: { 'quiet-car': ['0:car_two', '1:five_seconds'] }, endsSeen: { 'quiet-car': 2 } } });
    await t.p.evaluate(() => preview('quiet-car')); await sleep(1300);
    const parts = await t.p.evaluate(() => [...document.querySelectorAll('#layer .sheet .ends-l .el-w')].map(w => (w.querySelector('.el-pt')?.textContent || '') + ':' + [...w.querySelectorAll('.el-p')].map(p => p.textContent).join('|')));
    if (parts.length !== 2 || !parts[0].startsWith('Part 1:') || !parts[1].startsWith('Part 2:') || parts.join().split('???').length - 1 !== 6) bad(name, `a story in parts: ${JSON.stringify(parts)}`);
    await done(t, name);
    t = await open({ ls: { ends: { 'two-knocks': ['0:run'] }, ui: { ends: '0', v: 2 } } });
    await t.p.evaluate(() => preview('two-knocks')); await sleep(1300);
    if (await t.p.$('#layer .sheet .ends-l')) bad(name, 'Design test "–": the list is still there');
    await done(t, name); };

  /* Library pass: Favourites in three parts — "Reading" (the last opened first), the saved ones by genre, "Finished";
     a row with endings found shows its dots; the last row of "Reading" swiped away takes its heading; "–": by genre only */
  tests['library: Favourites as Reading, saved by genre, Finished'] = async () => { const name = 'library';
    const ls = { favs: ['grave', 'clown', 'two-knocks', 'birdie', 'quiet-car', 'blue-hour'], 'p:grave': { ep: 0, pos: [30] }, 'p:birdie': { ep: 0, pos: [20] }, 'p:clown': { ep: 0, pos: [999] }, recent: ['birdie', 'grave'],
      ends: { 'quiet-car': ['0:car_two'] }, hints: { swipe: 1 } };
    let t = await open({ ls });
    await t.tapEl('#tab-fav'); await sleep(900);
    const r = await t.p.evaluate(() => [...document.querySelectorAll('#view > .label, #view > .row-card')].map(e => e.classList.contains('label') ? '#' + e.textContent : e.dataset.id));
    const want = ['#Reading', 'birdie', 'grave'], heads = r.filter(x => x[0] === '#');
    if (r.slice(0, 3).join() !== want.join()) bad(name, `the top is ${r.slice(0, 3).join()} (want ${want.join()})`);
    if (r.slice(-2).join() !== '#Finished,clown') bad(name, `the bottom is ${r.slice(-2).join()} (want #Finished,clown)`);
    if (heads.length < 3 || heads[0] !== '#Reading' || heads.at(-1) !== '#Finished') bad(name, `headings ${heads.join()} (Reading, genres, Finished)`);
    const dots = await t.p.evaluate(() => { const q = document.querySelector('#r-quiet-car small .edots'); return q ? [q.querySelectorAll('i').length, q.querySelectorAll('i.on').length] : null; });
    if (!dots || dots.join() !== '8,1') bad(name, `Quiet Car's row: dots ${dots} (want 8, 1 found)`);
    if (!(await t.p.$('#r-birdie small')) || (await t.p.evaluate(() => document.querySelector('#r-birdie small').textContent)).indexOf('endings') < 0) bad(name, 'a row with no ending found lost its "· 4 endings"');
    /* the last two of "Reading" swiped away: the heading goes with the second */
    for (const id of ['birdie', 'grave']) { const q = await t.xy(`#r-${id}`); await t.drag(q[0] + 150, q[1], q[0] - 300, q[1] + 4); await sleep(1000); }
    const after = await t.p.evaluate(() => [...document.querySelectorAll('#view > .label')].map(e => e.textContent));
    if (after.includes('Reading')) bad(name, `"Reading" stays with nothing under it (${after.join()})`);
    await done(t, name);
    t = await open({ ls: { ...ls, ui: { lib: '0', v: 2 } } });
    await t.tapEl('#tab-fav'); await sleep(900);
    const off = await t.p.evaluate(() => [...document.querySelectorAll('#view > .label')].map(e => e.textContent));
    if (off.includes('Reading') || off.includes('Finished') || await t.p.$('#view .row-card .edots')) bad(name, `Design test "–": not as before (${off.join()})`);
    await done(t, name); };

  /* Library pass: Design test "Shelves" A — two sideways shelves in the grid ("All" only), after the 6th and 12th rows,
     never put in while in sight, not repeating the tiles right under them, whole titles; a card opens its story; a genre
     takes them away, "All" brings them back; off by default */
  tests['shelves: Design test "Shelves" A — sideways shelves in the home grid'] = async () => { const name = 'shelves';
    let t = await open();
    if (await t.p.$('#grid .shelf')) bad(name, 'shelves with "Shelves" off (the default)');
    await done(t, name);
    for (const size of [SMALL, PHONES.iphone16]) { t = await open({ size, ls: { ui: { shelf: 'A', v: 2 } } });
      const r = await t.p.evaluate(() => { const g = document.getElementById('grid'), kids = [...g.children], sh = [...g.querySelectorAll(':scope > .shelf')];
        return sh.map(e => { const tilesBefore = kids.slice(0, kids.indexOf(e)).filter(k => k.classList.contains('tile')).length, next = kids.slice(kids.indexOf(e) + 1).filter(k => k.classList.contains('tile')).slice(0, 12).map(k => k.dataset.id), ids = [...e.querySelectorAll('.tile.sh')].map(k => k.dataset.id);
          const row = e.querySelector('.sh-row');
          return { at: tilesBefore, n: ids.length, dup: ids.filter(i => next.includes(i)), top: e.getBoundingClientRect().top, vh: innerHeight, scrolls: row.scrollWidth > row.clientWidth + 10,
            over: [...e.querySelectorAll('.tile.sh b')].filter(b => b.scrollWidth > b.clientWidth + .5).length, head: e.querySelector('.label').textContent }; }); });
      if (r.length !== 2) { bad(name, `${size.width}: ${r.length} shelves (2)`); await done(t, name); continue; }
      if (r[0].at !== 12 || r[1].at !== 24) bad(name, `${size.width}: shelves after ${r.map(x => x.at)} tiles (12, 24)`);
      r.forEach(x => { if (x.n < 3) bad(name, `${size.width} "${x.head}": ${x.n} cards`); if (x.dup.length) bad(name, `${size.width} "${x.head}" repeats the tiles under it: ${x.dup}`);
        if (x.top < x.vh) bad(name, `${size.width} "${x.head}" was put in within sight (top ${x.top.toFixed(0)})`); if (!x.scrolls) bad(name, `${size.width} "${x.head}" does not scroll sideways`);
        if (x.over) bad(name, `${size.width} "${x.head}": ${x.over} title(s) wider than the card`); });
      await t.p.evaluate(() => { const v = document.getElementById('view'), sh = v.querySelector('.shelf'); v.scrollTop = sh.offsetTop - 120; }); await sleep(500);
      const id = await t.p.evaluate(() => document.querySelector('.shelf .tile.sh').dataset.id);
      await t.tapEl('.shelf .tile.sh'); await sleep(1000);
      const open_ = await t.p.evaluate(() => liveSheet()?._story?.id); if (open_ !== id) bad(name, `${size.width}: a shelf card opened ${open_} (want ${id})`);
      await t.p.evaluate(() => { const sh = liveSheet(); sh && closeSheet(sh, true); }); await sleep(800);
      await t.p.evaluate(() => { document.getElementById('view').scrollTop = 0; }); await sleep(300);
      await t.tapEl('#g-horror'); await sleep(1200);
      if (await t.p.$('#grid .shelf')) bad(name, `${size.width}: shelves with a genre chosen`);
      await t.tapEl('#g-all'); await sleep(1500);
      const back = await t.p.evaluate(() => document.querySelectorAll('#grid > .shelf').length); if (back !== 2) bad(name, `${size.width}: back on "All": ${back} shelves`);
      await done(t, name); } };

  tests['time skip: "20 MINUTES LATER" is a calm line across the chat, in 5 languages; the build refuses broken ones'] = async () => { const name = 'time skip';
    const { execFileSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
    const FIX = path.join(__dirname, 'fixtures', 'time-skip.json'), BUILD = path.join(__dirname, '..', 'build.py');
    const check = f => { try { return { ok: true, out: execFileSync('python3', [BUILD, '--check', f], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) }; } catch (e) { return { ok: false, out: String(e.stdout || '') + String(e.stderr || '') }; } };
    const good = check(FIX); if (!good.ok) { bad(name, 'the fixture is refused: ' + good.out.trim().slice(0, 200)); return; }
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'squeal-later-')), base = JSON.parse(fs.readFileSync(FIX, 'utf8'));
    for (const [what, fn] of Object.entries({ 'a wrong unit': m => { m[2].later = '20x'; }, 'zero': m => { m[2].later = '0m'; }, 'a number': m => { m[2].later = 20; },
      'with text': m => { m[2].text = '20 minutes later'; }, 'with a knock': m => { m[2].knock = 1; }, 'with a voice': m => { m[2].voice = 'voice/x.mp3'; m[2].dur = 3; } })) {
      const d = JSON.parse(JSON.stringify(base)); fn(d.parts[0].messages); const f = path.join(dir, 'fx-time-skip.json'); fs.writeFileSync(f, JSON.stringify(d));
      if (check(f).ok) bad(name, `the build lets a broken time skip through (${what})`); }
    fs.rmSync(dir, { recursive: true, force: true });
    const story = JSON.parse(good.out);
    const WANT = { en: ['20 minutes later', '3 hours later', '2 days later'], de: ['20 Minuten später', '3 Stunden später', '2 Tage später'], fr: ['20 minutes plus tard', '3 heures plus tard', '2 jours plus tard'],
      es: ['20 minutos después', '3 horas después', '2 días después'], ru: ['20 минут спустя', '3 часа спустя', '2 дня спустя'] };
    for (const [size, lang, reduce] of [[PHONES.iphone16, 'en', false], [SMALL, 'de', false], [SMALL, 'ru', false], [SMALL, 'fr', false], [PHONES.iphone16, 'es', true]]) {
      const tag = `${size.width} ${lang}${reduce ? ' reduced' : ''}`, t = await open({ size, ls: { lang: JSON.stringify(lang) }, reduce });
      await t.p.evaluate(story => { const like = STORIES.find(s => s.id === 'two-knocks'); STORIES.push({ ...story, v: 'fx', cover: like.cover, tint: like.tint }); openStory('fx-time-skip', 0); }, story); await sleep(1300);
      await t.p.evaluate(() => __watch(() => [...document.querySelectorAll('.screen .log .later')].map(e => { const r = e.getBoundingClientRect(), a = e.previousElementSibling?.getBoundingClientRect();
        return { k: e.textContent, o: +getComputedStyle(e).opacity, tf: getComputedStyle(e).transform, top: r.top, above: a ? a.bottom : -1e9 }; })));
      for (let k = 0; k < 13; k++) { await t.tap(t.W / 2, t.H * .3); await sleep(reduce ? 700 : 900); }
      const f = await t.p.evaluate(() => __stop());
      const lines = await t.p.evaluate(() => { const L = document.querySelector('.screen .log'), lr = L.getBoundingClientRect();
        return [...L.querySelectorAll('.later')].map(e => { const r = e.getBoundingClientRect(), sp = e.firstElementChild.getBoundingClientRect(), cs = getComputedStyle(e);
          return { t: e.textContent, h: r.height, mid: r.left + r.width / 2 - (lr.left + lr.width / 2), lw: sp.left - r.left, rw: r.right - sp.right, up: cs.textTransform, who: e.dataset.who || '', cls: e.className }; }); });
      if (lines.length !== 3) { bad(name, `${tag}: ${lines.length} time-skip lines (3)`); await done(t, name); continue; }
      lines.forEach((x, i) => { if (x.t !== WANT[lang][i]) bad(name, `${tag}: "${x.t}" (want "${WANT[lang][i]}")`);
        if (x.h > 22) bad(name, `${tag}: "${x.t}" takes ${x.h.toFixed(0)} px (one line)`); if (Math.abs(x.mid) > 2) bad(name, `${tag}: "${x.t}" not centred (${x.mid.toFixed(1)} px)`);
        if (x.lw < 20 || x.rw < 20) bad(name, `${tag}: "${x.t}" lines at its sides too short (${x.lw.toFixed(0)} / ${x.rw.toFixed(0)} px)`); if (x.up !== 'uppercase') bad(name, `${tag}: not in capitals`);
        if (x.who || /msg|sys/.test(x.cls)) bad(name, `${tag}: the line is made as a message (${x.cls})`); });
      const by = {}; f.forEach(fr => fr.forEach(x => (by[x.k] = by[x.k] || []).push(x)));
      for (const [k, fs_] of Object.entries(by)) { const seen = fs_.filter(x => x.o > .02);
        if (fs_.some(x => x.tf !== 'none' && x.tf !== 'matrix(1, 0, 0, 1, 0, 0)')) bad(name, `${tag} "${k}": scaled or moved (${fs_.find(x => x.tf !== 'none').tf})`);
        for (let i = 1; i < fs_.length; i++) if (fs_[i].o < fs_[i - 1].o - .01) { bad(name, `${tag} "${k}": its opacity goes back (${fs_[i - 1].o} → ${fs_[i].o})`); break; }
        const over = seen.filter(x => x.above - x.top > .5); if (over.length) bad(name, `${tag} "${k}": over the message above in ${over.length} frame(s) (${(over[0].above - over[0].top).toFixed(1)} px)`);
        if (reduce) { if (seen[0] && seen[0].o < .99) bad(name, `${tag} "${k}": fades with reduced motion (${seen[0].o})`); }
        else { const mid = seen.filter(x => x.o < .95).length; if (mid < 4) bad(name, `${tag} "${k}": no fade (${mid} frames below 95 %)`); } }
      await done(t, name); } };

  tests['search filters: chips narrow the list, "How scary?" for 3 visits, brighter side words, endings dots in rows'] = async () => { const name = 'search filters';
    const t = await open({ size: SMALL });
    const ends = await t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'two-knocks'); const k = allEnds(s)[0]; store.set('ends', { 'two-knocks': [k] }); return k; });
    const tabTo = async k => { await t.tapEl('#tab-' + k); await sleep(700); };
    await tabTo('search');
    const st = () => t.p.evaluate(() => ({ cap: !!document.querySelector('#view .fear-cap'), chips: [...document.querySelectorAll('#view .sf')].map(b => { const r = b.getBoundingClientRect(), hit = document.elementFromPoint(r.left + r.width / 2, r.top - 5)?.closest('.sf') === b && document.elementFromPoint(r.left + r.width / 2, r.bottom + 5)?.closest('.sf') === b; return { k: b.dataset.f, on: b.getAttribute('aria-pressed'), h: r.height, hit, right: r.right }; }),
      ids: [...document.querySelectorAll('#results [data-id]')].map(e => e.dataset.id), hint: document.querySelector('#results .hint')?.textContent || '',
      o: Math.min(...[...document.querySelectorAll('#fear .lv button')].filter(b => { const r = b.getBoundingClientRect(); return r.right > 40 && r.left < innerWidth - 40; }).map(b => +getComputedStyle(b).opacity)) }));
    let a = await st();
    if (!a.cap) bad(name, 'no "How scary?" on the first visit');
    if (a.chips.length !== 3) bad(name, `${a.chips.length} chips (3)`);
    a.chips.forEach(c => { if (c.h < 30) bad(name, `chip ${c.k} ${c.h} px high`); if (!c.hit) bad(name, `chip ${c.k}: less than 44 px to the finger`); });
    if (a.o < .69) bad(name, `the side words are at ${a.o.toFixed(2)} (≥ 0.7)`);
    const levelAll = a.ids;
    const check = async (want, fn) => { const ok = await t.p.evaluate(([ids, fn]) => ids.every(id => (new Function('s', 'return ' + fn))(STORIES.find(x => x.id === id))), [(await st()).ids, fn]); if (!ok) bad(name, `"${want}" on: a story in the list that is not ${want}`); };
    await t.p.evaluate(() => __watch(() => { const b = document.querySelector('#view .sf[data-f="ix"]'); return b ? +getComputedStyle(b, '::before').opacity : -1; }));
    await t.tapEl('#view .sf[data-f="ix"]'); await sleep(600);
    const fo = await t.p.evaluate(() => __stop()); if (fo.filter(o => o > .05 && o < .95).length < 3) bad(name, 'the chip\'s purple does not fade in');
    a = await st(); if (a.chips.find(c => c.k === 'ix').on !== 'true') bad(name, 'Interactive not marked on'); await check('interactive', 's.interactive');
    await t.tapEl('#view .sf[data-f="short"]'); await sleep(500); await check('short', 'Math.round(shelfSec(s) / 60) < 5 && s.interactive');
    await t.tapEl('#view .sf[data-f="voice"]'); await sleep(500); a = await st();
    if (a.ids.length) await check('with voice', '(mediaOf(s).voice || mediaOf(s).video) && s.interactive && Math.round(shelfSec(s) / 60) < 5'); else if (!/None like that/.test(a.hint)) bad(name, `an empty list says "${a.hint}"`);
    for (const k of ['ix', 'short', 'voice']) { await t.tapEl(`#view .sf[data-f="${k}"]`); await sleep(400); }
    a = await st(); if (a.ids.join() !== levelAll.join()) bad(name, 'all chips off: not the level\'s whole list again');
    /* typed: the chips narrow what was found */
    await t.p.evaluate(() => { const q = document.getElementById('q'); q.focus(); q.value = 'the'; q.dispatchEvent(new Event('input')); }); await sleep(300);
    const typed = (await st()).ids; await t.tapEl('#view .sf[data-f="ix"]'); await sleep(400); await check('interactive (typed)', 's.interactive');
    const typedIx = (await st()).ids; if (typedIx.some(id => !typed.includes(id))) bad(name, 'typed + chip: a story that was not found');
    await t.tapEl('#view .sf[data-f="ix"]'); await t.tapEl('#s-cancel'); await sleep(500);
    /* R30: a row with an ending found shows dots */
    await t.p.evaluate(() => { const q = document.getElementById('q'); q.focus(); q.value = 'two knocks'; q.dispatchEvent(new Event('input')); }); await sleep(300);
    if (!(await t.p.$('#results #i-two-knocks small .edots i.on'))) bad(name, 'Search: no endings dots on a row with an ending found');
    await t.tapEl('#s-cancel'); await sleep(400);
    for (let v = 2; v <= 4; v++) { await tabTo('home'); await tabTo('search'); a = await st(); if (v <= 3 && !a.cap) bad(name, `visit ${v}: no caption`); if (v === 4 && a.cap) bad(name, 'visit 4: the caption is still there'); }
    await done(t, name);
    /* 5 languages at 320: every chip one line, the row scrolls when it is too wide; "–": none */
    for (const lang of ['de', 'fr', 'es', 'ru']) { const u = await open({ size: SMALL, ls: { lang: JSON.stringify(lang) } }); await u.tapEl('#tab-search'); await sleep(800);
      const r = await u.p.evaluate(() => { const row = document.querySelector('#view .sfilt'); return { n: row.children.length, hs: [...row.children].map(b => b.getBoundingClientRect().height), ox: getComputedStyle(row).overflowX, cap: document.querySelector('.fear-cap')?.getBoundingClientRect().height }; });
      if (r.hs.some(h => h > 33)) bad(name, `${lang}: a chip wraps (${r.hs})`); if (r.ox !== 'auto') bad(name, `${lang}: the row cannot scroll`); if (!(r.cap < 20)) bad(name, `${lang}: the caption is ${r.cap} px (one line)`);
      await done(u, name); }
    const u = await open({ size: SMALL, ls: { ui: { sfilt: '0', v: 2 } } }); await u.tapEl('#tab-search'); await sleep(800);
    if (await u.p.$('#view .sfilt')) bad(name, '"–": chips still there'); await done(u, name); };

  tests['slider line: genre · time · endings under the lettering, inside the card; a progress line once started; "–" none'] = async () => { const name = 'slider line';
    for (const [size, lang] of [[SMALL, 'en'], [SMALL, 'de'], [PHONES.iphone16, 'ru'], [SMALL, 'fr'], [PHONES.iphone16, 'es']]) {
      const t = await open({ size, ls: { lang: JSON.stringify(lang) } });
      await t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'sublet'); const q = prog(s); q.ep = 0; q.pos[0] = 6; setProg(s, q); render(); }); await sleep(900);
      const r = await t.p.evaluate(() => [...document.querySelectorAll('#slider .hero:not(.loop)')].map(h => { const c = h.getBoundingClientRect(), m = h.querySelector('.hmeta'), a = h.querySelector('.art, b'); if (!m) return { id: h.dataset.id, none: true };
        const mr = m.getBoundingClientRect(), ar = a.getBoundingClientRect(), rg = document.createRange(); rg.selectNodeContents(m); const tr = rg.getBoundingClientRect();
        return { id: h.dataset.id, t: m.textContent, inL: tr.left - c.left, inR: c.right - tr.right, below: mr.top - ar.bottom, h: mr.height, bot: c.bottom - mr.bottom, bar: !!h.querySelector('.bar') }; }));
      r.forEach(x => { const tag = `${size.width} ${lang} ${x.id}`; if (x.none) return bad(name, `${tag}: no line`);
        if (x.inL < 12 || x.inR < 12) bad(name, `${tag}: "${x.t}" ${x.inL.toFixed(0)} / ${x.inR.toFixed(0)} px from the card's sides (≥ 12)`);
        if (x.below < -2) bad(name, `${tag}: the line is over the lettering (${x.below.toFixed(0)})`); if (x.h > 16) bad(name, `${tag}: two lines`); if (x.bot < 6) bad(name, `${tag}: at the card's foot (${x.bot.toFixed(0)})`);
        if (x.bar !== (x.id === 'sublet')) bad(name, `${tag}: progress line ${x.bar ? 'on a story not started' : 'missing'}`); });
      await done(t, name); }
    const t = await open({ size: SMALL, ls: { ui: { hmeta: '0', v: 2 } } });
    if (await t.p.$('#slider .hmeta')) bad(name, '"–": the line is still there'); await done(t, name); };

  /* voice loading (round 4, BUGS 331): a voice message on a slow network — from the tap a thin ring turns round the play
     button until the sound plays; it fades in only after 0.15 s (a quick start never shows it); a second tap while it
     loads stops it and the ring goes; reduced motion: the ring stands still */
  tests['voice loading: a ring while the sound is on its way, never on a quick start, still with reduced motion'] = async () => { const name = 'voice loading';
    const http = require('http'), fs = require('fs'), path = require('path'); let DELAY = 0;
    const srv = http.createServer((q, r) => { const f = path.join(__dirname, '..', decodeURIComponent(q.url.split('?')[0]));
      fs.readFile(f, (e, d) => setTimeout(() => { if (e) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 'audio/mpeg'); r.setHeader('cache-control', 'no-store'); r.end(d); }, DELAY)); }).listen(0);
    const base = `http://127.0.0.1:${srv.address().port}/`;
    const vk = async t => t.p.evaluate(() => { const e = STORIES.find(x => x.id === 'two-knocks').episodes[0]; return (e.nodes ? e.nodes[e.start].messages : e.messages).findIndex(m => m.voice); });
    const ring = () => __watch(() => { const r = document.querySelector('#layer .screen .vload'); if (!r) return null; const s = r.querySelector('svg');
      return { o: +getComputedStyle(r).opacity, rot: getComputedStyle(s).transform, loading: r.closest('.msg').classList.contains('loading'), playing: r.closest('.msg').classList.contains('playing'), t: performance.now() }; });
    const run = async (reduce, delay) => { const t = await open({ size: SMALL, reduce }); DELAY = delay;
      await toMsg(t, 'two-knocks', (await vk(t)) + 1); await sleep(2500);
      await t.p.evaluate(base => { const A = window.Audio; window.Audio = function (src) { return new A(base + String(src).replace(/^.*?(voice\/)/, '$1') + '?' + Math.random()); }; }, base);
      const at = await t.xy('#layer .screen .vplay'); if (!at) { bad(name, 'no voice message on screen'); await done(t, name); return null; }
      await t.p.evaluate(ring); const t0 = Date.now(); await t.tap(at[0], at[1]); return { t, at, t0 }; };
    const tag = (d, r) => `${d} ms${r ? ' reduce' : ''}`;
    /* slow: 2.5 s before the sound arrives */
    for (const reduce of [false, true]) { const x = await run(reduce, 2500); if (!x) continue; await sleep(4000);
      const f = (await x.t.p.evaluate(() => __stop())).filter(Boolean), t1 = f[0]?.t;
      const early = f.filter(v => v.t - t1 < 120 && v.o > .05), seen = f.filter(v => v.o > .5), rots = new Set(seen.map(v => v.rot));
      if (early.length) bad(name, `${tag(2500, reduce)}: the ring shows in the first 0.12 s (${early.length} frame(s))`);
      if (seen.length < 20) bad(name, `${tag(2500, reduce)}: the ring is seen in only ${seen.length} frame(s) of the 2.5-s wait`);
      if (!reduce && rots.size < 5) bad(name, `${tag(2500, reduce)}: the ring does not turn (${rots.size} positions)`);
      if (reduce && rots.size > 1) bad(name, `${tag(2500, reduce)}: the ring turns with reduced motion`);
      const last = f.at(-1); if (!last || last.loading || last.o > .05) bad(name, `${tag(2500, reduce)}: the ring is still there once the sound plays (${JSON.stringify(last)})`);
      if (last && !last.playing) bad(name, `${tag(2500, reduce)}: the sound never started`);
      await done(x.t, name); }
    /* a second tap while it still loads: stopped, no ring */
    { const x = await run(false, 3000); if (x) { await sleep(700); await x.t.tap(x.at[0], x.at[1]); await sleep(600); const f = (await x.t.p.evaluate(() => __stop())).filter(Boolean), last = f.at(-1);
      if (!last || last.loading || last.playing || last.o > .05) bad(name, `tapped again while loading: ${JSON.stringify(last)} (stopped, no ring expected)`); await done(x.t, name); } }
    /* quick: the sound is there at once — the ring never shows */
    { const x = await run(false, 0); if (x) { await sleep(1200); const f = (await x.t.p.evaluate(() => __stop())).filter(Boolean), m = Math.max(0, ...f.map(v => v.o));
      if (m > .05) bad(name, `a quick start shows the ring (opacity up to ${m.toFixed(2)})`); if (!f.at(-1)?.playing) bad(name, 'quick: the sound never started'); await done(x.t, name); } }
    srv.close(); };

  /* BUGS 332: the "↓" is up and the room gets taller so that the end is 1 px below (as after a turn of the phone): the
     scroll does not move, so no "scroll" event comes — the button must still go */
  tests['pill after a resize: at the end, the "↓" goes'] = async () => { const name = 'pill resize';
    const t = await open(), { p } = t; await toChoice(p); await sleep(2600);
    await t.tapEl('#layer .log > .draft'); await sleep(120); await t.drag(t.W / 2, t.H * .3, t.W / 2, t.H * .72, 10); await sleep(3500);
    const st = () => p.evaluate(gap => ({ g: new Function('return (' + gap + ')()')(), pill: !!document.querySelector('#layer .newpill.on'), top: document.querySelector('#layer .log').scrollTop }), gapOf.toString());
    const s0 = await st(); if (!s0.pill || !(s0.g > 96)) { bad(name, `no "↓" to start from (${JSON.stringify(s0)})`); return done(t, name); }
    let h = t.H + Math.floor(s0.g) - 1, s1;
    for (let k = 0; k < 4; k++) { await p.setViewportSize({ width: t.W, height: h }); await sleep(800); s1 = await st(); if (s1.g >= 0.5 && s1.g < 8) break; h += Math.round(s1.g) - 1; }
    if (!(s1.g < 8)) bad(name, `the end was not brought under the reader (${JSON.stringify(s1)}, height ${h})`);
    else if (s1.pill) bad(name, `the "↓" stays although the chat is ${s1.g.toFixed(1)} px from its end`);
    await done(t, name); };

  /* BUGS 333: the voice button's name says what a tap does — "Pause" while it loads and plays, "Play" again on a pause,
     at its end and on an error; 5 languages */
  tests['voice label: "Pause voice message" while it loads and plays, "Play" after'] = async () => { const name = 'voice label';
    const words = { en: ['Play voice message', 'Pause voice message'], de: ['Sprachnachricht abspielen', 'Sprachnachricht pausieren'], fr: ['Lire le message vocal', 'Mettre en pause le message vocal'],
      es: ['Reproducir mensaje de voz', 'Pausar mensaje de voz'], ru: ['Воспроизвести голосовое сообщение', 'Приостановить голосовое сообщение'] };
    for (const [lang, [play, pause]] of Object.entries(words)) { const t = await open({ size: SMALL, ls: { lang: JSON.stringify(lang) } });
      await t.p.evaluate(() => { const s = STORIES.find(x => x.id === 'two-knocks'), e = s.episodes[0], k = (e.nodes ? e.nodes[e.start].messages : e.messages).findIndex(m => m.voice) + 1;
        localStorage.setItem('squeal:p:two-knocks', JSON.stringify({ ep: 0, pos: [k], path: [e.start], v: s.v }));
        /* a sound that the test drives by hand: it "plays" until told otherwise */
        window.Audio = function () { const a = { paused: true, ended: false, currentTime: 0, duration: 5, play() { this.paused = false; window.__a = this; return Promise.resolve(); }, pause() { this.paused = true; this.onpause?.(); } }; return a; };
        openStory('two-knocks', 0); }); await sleep(2000);
      const label = () => t.p.evaluate(() => document.querySelector('#layer .screen .vplay')?.getAttribute('aria-label'));
      const expect = async (want, when) => { const got = await label(); if (got !== want) bad(name, `${lang}, ${when}: "${got}" (not "${want}")`); };
      const tapPlay = async () => { await t.tapEl('#layer .screen .vplay'); await sleep(250); };
      await expect(play, 'before a tap');
      await tapPlay(); await expect(pause, 'loading');
      await t.p.evaluate(() => __a.onplaying()); await expect(pause, 'playing');
      await tapPlay(); await expect(play, 'paused');
      await tapPlay(); await t.p.evaluate(() => { __a.paused = true; __a.ended = true; __a.onended(); }); await expect(play, 'ended');
      await t.p.evaluate(() => { __a.ended = false; }); await tapPlay(); await t.p.evaluate(() => { __a.paused = true; __a.onerror(); }); await expect(play, 'error');
      await done(t, name); } };

  /* round 4 (BUGS 328–330): the liked card's heart — A a small white ♥ with a soft shadow and no circle, B the purple
     circle as before; the fear dial's edges fade out over their last 24 px (320 px: no word cut hard at the edge); while
     a story page or a chat covers the app, the app is inert as well as hidden from VoiceOver, and it comes back as soon
     as the page or chat goes — a card tapped while the chat slides away still opens */
  tests['round 4: card heart A/B, dial edge fade, inert under a page or chat'] = async () => { const name = 'round 4';
    for (const v of ['A', 'B']) { const t = await open({ size: SMALL, ls: { favs: ['two-knocks', 'grave', 'sublet', 'birdie', 'do-not-disturb', 'blue-sky'], ...(v === 'B' ? { ui: { heart: 'B', v: 2 } } : {}) } });
      const r = await t.p.evaluate(() => { const h = [...document.querySelectorAll('#grid .tile .fav')].find(e => { const q = e.getBoundingClientRect(); return q.top > 0 && q.bottom < innerHeight; }); if (!h) return null;
        const cs = getComputedStyle(h), s = h.querySelector('svg'), q = s.getBoundingClientRect(), tq = h.closest('.tile').getBoundingClientRect();
        return { bg: cs.backgroundColor, color: cs.color, w: q.width, filter: getComputedStyle(s).filter, fromTop: q.top - tq.top, fromRight: tq.right - q.right, hit: h.getBoundingClientRect().width + 20 }; });
      if (!r) { bad(name, `${v}: no heart on a liked card in sight`); await done(t, name); continue; }
      if (v === 'A' && (!/rgba\(0, 0, 0, 0\)|transparent/.test(r.bg) || r.color !== 'rgb(255, 255, 255)' || r.w > 19 || !/drop-shadow/.test(r.filter))) bad(name, `A: ${JSON.stringify(r)} (no circle, white, ≤ 18 px, a shadow expected)`);
      if (v === 'A' && r.hit < 44) bad(name, `A: the heart's finger area is ${r.hit} px (44 at least)`);
      if (v === 'B' && (r.bg !== 'rgb(123, 87, 201)' || r.w < 20)) bad(name, `B: ${JSON.stringify(r)} (the purple circle expected)`);
      await done(t, name); }
    /* the dial's edges */
    for (const lang of ['en', 'ru', 'de']) { const t = await open({ size: SMALL, ls: { lang: JSON.stringify(lang) } }); await t.tapEl('#tab-search'); await sleep(900);
      const m = await t.p.evaluate(() => { const l = document.querySelector('#fear .lv'), cs = getComputedStyle(l); return [cs.maskImage || cs.webkitMaskImage, l.getBoundingClientRect().left, l.getBoundingClientRect().right]; });
      if (!/24px/.test(m[0]) || !/calc\(100% - 24px\)/.test(m[0])) bad(name, `${lang}: the dial's mask is "${m[0]}" (a 24-px fade at both sides expected)`);
      if (m[1] > 0.5 || m[2] < 319.5) bad(name, `${lang}: the dial does not reach both screen edges (${m[1]}…${m[2]}), so its fade is not at the edge`);
      await done(t, name); }
    /* inert */
    const t = await open({ size: PHONES.iphone16 }); const st = () => t.p.evaluate(() => ({ inert: app.inert, hidden: app.getAttribute('aria-hidden'), under: [...document.querySelectorAll('#layer > .sheet, #layer > .screen')].map(e => (e.inert ? 'i' : '-') + (e.style.visibility === 'hidden' ? 'h' : '')).join() }));
    const s0 = await st(); if (s0.inert || s0.hidden) bad(name, `home at rest: inert ${s0.inert}, aria-hidden ${s0.hidden}`);
    await t.tapEl('#grid .tile'); await sleep(1200); const s1 = await st(); if (!s1.inert || s1.hidden !== 'true') bad(name, `story page open: the app inert ${s1.inert}, aria-hidden ${s1.hidden}`);
    const focusIn = await t.p.evaluate(() => { const b = document.querySelector('#grid .tile'); b.focus(); return document.activeElement === b; }); if (focusIn) bad(name, 'a card under the story page can take the focus');
    await t.tapEl('#layer .sheet #pv-read'); await sleep(1500); const s2 = await st(); if (!s2.inert || !/^i/.test(s2.under) && !/h/.test(s2.under.split(',')[0])) bad(name, `chat over the page: ${JSON.stringify(s2)} (the page under: inert or hidden)`);
    await t.tapEl('#layer .screen #back'); await sleep(120); const s3 = await st(); if (s3.inert) bad(name, `the chat is on its way out but the app is still inert (${JSON.stringify(s3)})`);
    await sleep(1500); const s4 = await st(); if (s4.inert || s4.hidden) bad(name, `all closed: ${JSON.stringify(s4)}`);
    await done(t, name); };

  for (const [name, fn] of Object.entries(tests)) { if (only && !name.includes(only)) continue;
    const n0 = fails.length; try { await fn(); } catch (e) { bad(name, 'test crashed: ' + e.message.split('\n')[0]); }
    console.log((fails.length > n0 ? 'FAIL ' : 'ok   ') + name); }
  await b.close();
  if (notes.length) console.log('\n' + notes.join('\n'));
  console.log(fails.length ? '\nmotion PROBLEMS\n  ' + fails.join('\n  ') : '\nmotion ok');
  process.exit(fails.length ? 1 : 0);
})();
