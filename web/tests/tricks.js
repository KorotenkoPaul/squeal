// Phone tricks (2026-12-19; content/STORY_FORMAT.md → «Приёмы телефона»): a deleted message, a missed call, a silence,
// a knock. The story is a fixture (web/tests/fixtures/phone-tricks.json — the opening of Two Knocks with every trick in
// it); it is not in the catalogue. Checked: the build's guard takes the fixture and refuses 12 broken ones; in the app
// each trick plays as described, in 5 languages, on a big and the smallest iPhone, and — every frame — nothing written
// before moves down or jumps, nothing shows behind the bottom panel, and while a message is deleted, the dots of a
// silence go, or a knock shakes the wallpaper, no bubble moves at all.
// Run: node web/tests/tricks.js   (SQUEAL_HTML=/path/to/other.html for another build)
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const { pageUrl, PHONES, SMALL, phone, watch, sleep, WEB } = require('./lib');
const FIX = path.join(__dirname, 'fixtures', 'phone-tricks.json'), BUILD = path.join(WEB, 'build.py');
const fails = [], notes = [], bad = (n, m) => fails.push(`${n}: ${m}`);
const check = file => { try { return { ok: true, out: execFileSync('python3', [BUILD, '--check', file], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) }; } catch (e) { return { ok: false, out: String(e.stderr || '') + String(e.stdout || '') }; } };
const WORDS = {
  en: { missed: 'Missed call from Lily', none: 'No answer from Lily', del: 'This message was deleted', delMe: 'You deleted this message', calling: 'calling…' },
  de: { missed: 'Verpasster Anruf von Lily', none: 'Keine Antwort von Lily', del: 'Diese Nachricht wurde gelöscht', delMe: 'Du hast diese Nachricht gelöscht', calling: 'ruft an…' },
  fr: { missed: 'Appel manqué de Lily', none: 'Pas de réponse de Lily', del: 'Ce message a été supprimé', delMe: 'Vous avez supprimé ce message', calling: 'appelle…' },
  es: { missed: 'Llamada perdida de Lily', none: 'Lily no contesta', del: 'Se eliminó este mensaje', delMe: 'Eliminaste este mensaje', calling: 'llamando…' },
  ru: { missed: 'Пропущенный звонок: Lily', none: 'Нет ответа: Lily', del: 'Сообщение удалено', delMe: 'Вы удалили это сообщение', calling: 'звонит…' } };
(async () => {
  /* ---------- 1. the build's guard ---------- */
  { const name = 'guard', good = check(FIX);
    if (!good.ok) bad(name, 'the fixture is refused: ' + good.out.trim().split('\n').slice(0, 3).join(' | '));
    const base = JSON.parse(fs.readFileSync(FIX, 'utf8')), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'squeal-tricks-'));
    const broken = {
      'deleted without text': m => { m[5] = { from: 'Lily', deleted: true }; },
      'deleted: 0 seconds': m => { m[5].deleted = 0; },
      'deleted: a long message': m => { m[5].text = 'x'.repeat(81); },
      'a deleted voice message': m => { m[5].voice = 'voice/none.mp3'; m[5].dur = 3; },
      'call: not "missed"': m => { m[9].call = 'video'; },
      'call with text': m => { m[9].text = 'Missed call'; },
      'haptic on a text message': m => { m[0].haptic = false; },
      'silence: 0 seconds': m => { m[7].silence = 0; },
      'silence: 11 seconds': m => { m[7].silence = 11; },
      'silence from the reader': m => { m[7].from = 'Sam'; },
      'two silences in a row': m => { m.splice(8, 0, { from: 'Lily', silence: 1 }); },
      'knock: 9': m => { m[2].knock = 9; },
      'an unknown field': m => { m[0].shake = true; } };
    let n = 0;
    for (const [what, fn] of Object.entries(broken)) { const d = JSON.parse(JSON.stringify(base)); fn(d.parts[0].messages);
      const f = path.join(dir, 'fx-phone-tricks.json'); fs.writeFileSync(f, JSON.stringify(d)); const r = check(f); n++;
      if (r.ok) bad(name, `a broken story is let through (${what})`); else if (!/Broken story text/.test(r.out)) bad(name, `${what}: the build fails without saying what is wrong: ${r.out.trim().slice(0, 120)}`); }
    fs.rmSync(dir, { recursive: true, force: true });
    console.log((fails.length ? 'FAIL ' : 'ok   ') + `guard: the fixture passes, ${n} broken ones are refused`); }

  /* ---------- 2. in the app ---------- */
  const story = JSON.parse(check(FIX).out || '{}');
  const b = await chromium.launch(), url = pageUrl({ fast: true });
  const open = async ({ size = PHONES.iphone16, lang = 'en', reduce = false, pos = 0 } = {}) => {
    const ctx = await phone(b, size, reduce ? { reducedMotion: 'reduce' } : {}), p = await ctx.newPage(), errs = watch(p);
    await p.goto(url); await p.evaluate(lang => { localStorage.clear(); localStorage.setItem('squeal:premium', 'true'); localStorage.setItem('squeal:lang', JSON.stringify(lang)); }, lang);
    await p.goto(url); await sleep(900);
    await p.evaluate(({ story, pos }) => { const like = STORIES.find(s => s.id === 'two-knocks'); STORIES.push({ ...story, v: 'fx', cover: like.cover, tint: like.tint });
      /* the watcher: every frame, every bubble and line of the conversation */
      window.V = []; window.STRICT = null; window.BUZZ = []; const hp = haptic.pattern; haptic.pattern = p => { BUZZ.push(p.join(',')); hp(p); };
      let prev = new Map();
      const g = () => { const L = document.querySelector('.screen .log:not(.log-ghost)');
        if (L) { const Lr = L.getBoundingClientRect(), now = performance.now(), cur = new Map();
          [...L.children].filter(c => c.matches('.msg, .sys, .typing')).forEach(m => { if (!m._b) m._b = now; const r = m.getBoundingClientRect(), age = now - m._b; cur.set(m, r);
            if (r.bottom - Lr.bottom > 1.5 && age < 500 && r.height > 3 && +getComputedStyle(m).opacity > .05) V.push(`a new bubble ${(r.bottom - Lr.bottom).toFixed(1)} px behind the panel (${m.className}: ${m.textContent.slice(0, 20)})`);
            const q = prev.get(m); if (q && age > 450) { const dy = r.top - q.top;
              if (dy > 1.5) V.push(`an old message moved down ${dy.toFixed(1)}`); if (dy < -60 && !matchMedia('(prefers-reduced-motion: reduce)').matches) V.push(`an old message jumped up ${(-dy).toFixed(0)}`);   /* (BUGS 324: with reduced motion the chat moves up at once by design — glideDown) */
              if (STRICT && (Math.abs(dy) > .5 || Math.abs(r.left - q.left) > .5 || Math.abs(r.width - q.width) > .5 || Math.abs(r.height - q.height) > .5)) V.push(`${STRICT}: a bubble moved or changed size (${dy.toFixed(1)} px, ${(r.width - q.width).toFixed(1)} x ${(r.height - q.height).toFixed(1)})`); } });
          prev = cur; }
        requestAnimationFrame(() => setTimeout(g, 0)); }; requestAnimationFrame(() => setTimeout(g, 0));   // (looked at after the app's own work of the frame)
      if (pos) { const st = STORIES.at(-1), q = prog(st); q.ep = 0; q.pos[0] = pos; setProg(st, q); }
      openStory('fx-phone-tricks', 0); }, { story, pos });
    await sleep(1100);
    const state = () => p.evaluate(() => { const L = document.querySelector('.screen .log'); return { n: L.querySelectorAll('.msg, .sys').length, typing: !!L.querySelector('.typing'), status: document.querySelector('.screen #status').textContent,
      last: (() => { const e = [...L.querySelectorAll('.msg, .sys')].at(-1); return e ? { cls: e.className, text: e.textContent } : null; })() }; });
    const tap = () => p.touchscreen.tap(size.width / 2, size.height * .3);
    /* tap, then wait until one more message (or line) stands in the conversation */
    const next = async (ms = 4000) => { const n0 = (await state()).n; await tap(); const t0 = Date.now(); while (Date.now() - t0 < ms) { await sleep(40); const s = await state(); if (s.n > n0 && !s.typing) return s; } return null; };
    return { ctx, p, errs, state, tap, next, size };
  };
  const done = async (t, name) => { (await t.p.evaluate(() => [...new Set(V)])).forEach(v => bad(name, v)); t.errs.forEach(e => bad(name, e)); await t.ctx.close(); };

  /* the whole fixture, read through with every trick watched */
  for (const [size, lang, reduce] of [[PHONES.iphone16, 'en', false], [SMALL, 'de', false], [SMALL, 'ru', false], [PHONES.iphone16, 'fr', false], [PHONES.iphone16, 'es', true]]) {
    const name = `${size.width} ${lang}${reduce ? ' reduce motion' : ''}`, n0 = fails.length, t = await open({ size, lang, reduce }), W = WORDS[lang];
    const strict = v => t.p.evaluate(v => { window.STRICT = v; }, v);
    await t.next(); await t.next();
    /* a knock: two buzzes, the wallpaper twitches twice; no bubble has an animation of its own because of it */
    const s3 = await t.next(); if (!s3) bad(name, 'the message with the knock never came');
    const k = await t.p.evaluate(() => { const scr = document.querySelector('.screen'), a = scr._knock; return { buzz: BUZZ.at(-1), iter: a ? a.effect.getComputedTiming().iterations : 0, state: a ? a.playState : 'none',
      wp: getComputedStyle(scr.querySelector('.chat')).backgroundImage !== 'none' || !!scr.querySelector('.wpfx') }; });
    if (k.buzz !== '45,195,45') bad(name, `the knock buzzes ${k.buzz} (45,195,45 expected)`);
    if (reduce ? k.iter !== 0 : k.iter !== 2) bad(name, reduce ? 'the wallpaper shakes under reduce motion' : `the wallpaper twitches ${k.iter} times (2 expected)`);
    await sleep(600); await t.next(); await t.next();
    /* a deleted message: read for 2 s, then the same bubble says "deleted" — same size, same place */
    const s6 = await t.next(); if (!s6 || !/del/.test(s6.last.cls)) bad(name, 'the message to be deleted never came');
    await sleep(500);
    const del = () => t.p.evaluate(() => { const d = document.querySelector('.screen .log .msg.del'), r = d.getBoundingClientRect(), g = d.querySelector('.gone'), gr = g.getBoundingClientRect(), cs = getComputedStyle(d);
      return { was: d.classList.contains('was'), t: +getComputedStyle(d.querySelector('.t')).opacity, g: +getComputedStyle(g).opacity, x: r.left, y: r.top, w: r.width, h: r.height, gone: g.textContent,
        fits: gr.left >= r.left + parseFloat(cs.paddingLeft) - .5 && gr.right <= r.right - parseFloat(cs.paddingRight) + .5, lines: Math.round(gr.height / 19.5), maxW: d.parentNode.clientWidth }; });
    const d0 = await del(); if (d0.was || d0.t < .99 || d0.g > .01) bad(name, 'the message is already "deleted" half a second after it came');
    await strict('while a message is deleted'); await sleep(2300); const d1 = await del(); await strict(null);
    if (!d1.was || d1.t > .01 || d1.g < .99) bad(name, `2.8 s on the message is not deleted (words ${d1.t}, line ${d1.g})`);
    if (Math.abs(d1.x - d0.x) + Math.abs(d1.y - d0.y) + Math.abs(d1.w - d0.w) + Math.abs(d1.h - d0.h) > .5) bad(name, 'the bubble changed size or place when its message was deleted');
    if (d1.gone !== W.del) bad(name, `the line reads "${d1.gone}"`);
    if (!d1.fits) bad(name, 'the "deleted" line does not fit its bubble');
    if (d1.h > 44) bad(name, `the bubble of a one-line deleted message is ${d1.h.toFixed(0)} px tall`);
    await t.next();
    /* a silence: dots for 1.4 s, gone, nothing for 2 s (taps do not hurry it), one buzz of a knock when the dots go */
    const n7 = (await t.state()).n, tS = Date.now(); await t.tap(); await sleep(500);
    const a = await t.state(); if (!a.typing) bad(name, 'a silence does not begin with "typing…"');
    await sleep(1050); await strict('when the dots of a silence go'); await sleep(650);
    const q = await t.state(); if (q.typing) bad(name, 'the dots are still there 2.2 s into a silence'); if (q.n !== n7) bad(name, 'a silence left something in the conversation');
    if (q.status !== (await t.p.evaluate(() => tr('online')))) bad(name, `during the quiet the header says "${q.status}"`);
    const kb = await t.p.evaluate(() => BUZZ.at(-1)); if (kb !== '45') bad(name, `the knock in the silence buzzes ${kb}`);
    await t.tap(); await sleep(250); await t.tap(); await sleep(450);
    const q2 = await t.state(); if (q2.n !== n7 || q2.typing) bad(name, 'a tap hurried the silence'); await strict(null);
    await sleep(Math.max(0, 3750 - (Date.now() - tS)));
    const s9 = await t.next(); if (!s9 || !/\bme\b/.test(s9.last.cls)) bad(name, 'after the silence the next tap does not bring the next message'); 
    /* a missed call: "calling…" in the header, two buzzes, then the phone's own line in the middle */
    const nb = await t.p.evaluate(() => BUZZ.length); await t.tap(); await sleep(600);
    const c0 = await t.state(); if (c0.status !== W.calling) bad(name, `while it rings the header says "${c0.status}"`); if (c0.typing) bad(name, 'a call shows "typing…"');
    if ((await t.p.evaluate(() => BUZZ.at(-1))) !== '280,220,280,620,280,220,280') bad(name, 'the call does not ring');
    await sleep(1700);
    const call = () => t.p.evaluate(() => { const e = [...document.querySelectorAll('.screen .log .sys.call')].at(-1); if (!e) return null; const r = e.getBoundingClientRect(), L = e.parentNode.getBoundingClientRect();
      return { text: e.textContent, off: (r.left + r.width / 2) - (L.left + L.width / 2), in: r.left >= L.left + 8 && r.right <= L.right - 8, h: r.height, out: e.classList.contains('out'), icon: !!e.querySelector('svg') }; });
    const c1 = await call(); if (!c1) bad(name, 'no "missed call" line'); else { if (c1.text !== W.missed) bad(name, `the line reads "${c1.text}"`);
      if (Math.abs(c1.off) > 1) bad(name, `the line is ${c1.off.toFixed(1)} px off the middle`); if (!c1.in || c1.h > 34) bad(name, `the line does not fit one row (${c1.h.toFixed(0)} px)`); if (!c1.icon) bad(name, 'no call icon'); }
    await t.next();
    /* the reader's own call nobody answered: at once, no ringing (haptic: false) */
    const nb2 = await t.p.evaluate(() => BUZZ.length); await t.tap(); await sleep(500);
    const c2 = await call(); if (!c2 || !c2.out || c2.text !== W.none) bad(name, `the reader's unanswered call reads "${c2 && c2.text}"`);
    if ((await t.p.evaluate(() => BUZZ.length)) !== nb2) bad(name, 'a call with haptic: false buzzes');
    /* the reader's own deleted message (2.5 s by default), then the last message and the end */
    await t.tap(); await sleep(500); await strict('while the reader\'s message is deleted'); await sleep(2500); await strict(null);
    const dm = await t.p.evaluate(() => { const d = [...document.querySelectorAll('.screen .log .msg.del')].at(-1); return { me: d.classList.contains('me'), was: d.classList.contains('was'), gone: d.querySelector('.gone').textContent }; });
    if (!dm.me || !dm.was || dm.gone !== W.delMe) bad(name, `the reader's deleted message: ${JSON.stringify(dm)}`);
    await t.next(); await sleep(900);
    const end = await t.p.evaluate(() => ({ again: !!document.querySelector('.screen #again'), pct: progress(STORIES.at(-1)) }));
    if (!end.again || end.pct !== 100) bad(name, `the fixture does not end (${JSON.stringify(end)})`);
    await done(t, name); console.log((fails.length > n0 ? 'FAIL ' : 'ok   ') + 'read through: ' + name); }

  /* opened again later: what was deleted is deleted at once, the silence left nothing, the calls are there */
  { const name = 'reopened', n0 = fails.length, t = await open({ size: SMALL, lang: 'de', pos: 14 });
    const r = await t.p.evaluate(() => { const L = document.querySelector('.screen .log'); return { n: L.querySelectorAll('.msg, .sys').length, del: [...L.querySelectorAll('.msg.del')].map(d => d.classList.contains('was') && +getComputedStyle(d.querySelector('.t')).opacity === 0), calls: L.querySelectorAll('.sys.call').length, typing: !!L.querySelector('.typing'), buzz: BUZZ.length }; });
    if (r.n !== 13) bad(name, `${r.n} messages and lines (13 expected: 14 less the silence)`); if (r.del.length !== 2 || !r.del.every(Boolean)) bad(name, 'a deleted message can be read again after reopening');
    if (r.calls !== 2) bad(name, `${r.calls} call lines`); if (r.buzz) bad(name, 'reopening buzzes');
    await done(t, name); console.log((fails.length > n0 ? 'FAIL ' : 'ok   ') + name); }

  await b.close();
  if (notes.length) console.log('\n' + notes.join('\n'));
  console.log(fails.length ? '\ntricks PROBLEMS\n  ' + [...new Set(fails)].join('\n  ') : '\ntricks ok: guard, 5 read-throughs (2 sizes, 5 languages, reduce motion), reopened');
  process.exit(fails.length ? 1 : 0);
})();
