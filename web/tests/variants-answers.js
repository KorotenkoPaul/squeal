// The answers of an interactive chat — the three trial looks (TEST-VARIANTS, 2026-12-19: Menu → "Design test",
// squeal:ui): A drafts in the chat, B reply bubbles in the panel, C a poll card in the panel. + BUGS #173, #174, #209, #250.
// Every frame through a choice is recorded; the test fails if anything written before moves down (or apart) — also when
// the window changes size after the answer (#173). When the answers arrive right after a voice message the chat makes
// calm movements one after another, never one added to another: the answers wait for the voice bubble to stand, then the
// chat opens their room in one glide whose speed only falls (#174, #250). 2 and 3 answers, long answers in German and
// Russian on a 320 px screen, double taps, reduce motion, an ending, "Back to a choice", the doodles' fall.
// Run: node web/tests/variants-answers.js        — A, B and C at once, each in its own process (≈ 4 min)
//      node web/tests/variants-answers.js A      — one look (≈ 3.5 min); CHOICES=AB: those, one after another
// (was a part of variants.js: all of it in a row took 12 min, longer than a test may run here — BUGS 251)
const { suite, CH, SAMPLER, sleep } = require('./variants-lib');
const arg = (process.argv[2] || process.env.CHOICES || '').toUpperCase();
if (!arg) {                                                           // each look in its own process, side by side
  const { spawn } = require('child_process'); let left = 3, bad = 0; const out = {};
  for (const V of 'ABC') { out[V] = ''; const c = spawn(process.execPath, [__filename, V], { env: process.env });
    c.stdout.on('data', d => out[V] += d); c.stderr.on('data', d => out[V] += d);
    c.on('close', code => { if (code) bad = 1; if (--left) return; for (const V of 'ABC') process.stdout.write(out[V]); process.exit(bad); }); }
} else suite('variants-answers ' + arg, '2 and 3 answers, long ones in de/ru at 320 px, nothing written before moves after an answer (also when the window resizes), one calm glide when they arrive after a voice message, double taps, reduce motion, an ending, back to a choice, doodles fall',
async ({ fails, notes, part, open, atChoice, mark, noJumps }) => {
  const answersOk = async (p, name, want, H, V) => { const a = await p.evaluate(() => { const f = document.querySelector('.screen #foot'), log = document.querySelector('.screen #log'), last = [...log.querySelectorAll('.msg')].at(-1).getBoundingClientRect(), fr = f.getBoundingClientRect();
      const ask = [...f.querySelectorAll('.ask, .cont, .cont > span')].find(x => x.textContent === tr('ask')), askL = log.querySelector(':scope > .ask-l');   // (A: above the drafts, in the conversation — 2026-12-26)
      return { W: innerWidth, foot: [fr.top, fr.bottom], ask: ask?.getBoundingClientRect().top, askL: askL ? [askL.getBoundingClientRect().top, askL.getBoundingClientRect().bottom] : null, lastBottom: last.bottom, logTop: log.getBoundingClientRect().top, logBottom: log.getBoundingClientRect().bottom,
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
    if (V === 'A' ? !a.askL || a.askL[1] > a.o[0]?.t + .5 || a.askL[0] < a.logTop - (crowd ? 40 : 0) : a.ask == null || a.ask < a.foot[0] || a.ask > a.o[0]?.t) fails.push(`${name}: "What do you say?" is not in its place`);
    const top = V === 'A' ? a.askL?.[0] ?? a.o[0]?.t : a.foot[0];
    if (!crowd && (a.lastBottom > top + 1 || a.lastBottom < a.logTop + 20)) fails.push(`${name}: the last message is not in sight above the answers (its bottom ${a.lastBottom.toFixed(0)}, answers from ${top?.toFixed(0)}, chat from ${a.logTop.toFixed(0)})`); };

  /* ---- answers: nothing written before moves after a tap on an answer (#173); 2 answers and 3 ---- */
  for (const V of arg) {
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
    let prev = 0, top = 0, still = 0, run = []; const kicks = [], runs = [];
    for (let i = 1; i < r.length; i++) { const a = r[i - 1], c = r[i], id = Object.keys(c.o).find(id => id in a.o && c.t - born[id] > 700); if (!id) continue;
      const v1 = (a.o[id] - c.o[id]) / Math.max(1, (c.t - a.t) / 16.7);                       // px up per 1/60 s
      if (v1 > top) top = v1; if (prev >= 8 && v1 - prev > 8) kicks.push(`${prev.toFixed(0)} → ${v1.toFixed(0)}`); prev = v1;
      /* the movements, one by one (0.1 s of standing still parts them) */
      if (Math.abs(v1) < .3) { still += c.t - a.t; if (still >= 100 && run.length) { runs.push(run); run = []; } } else { still = 0; run.push(v1); } }
    if (run.length) runs.push(run);
    notes.push(`${name}: fastest ${top.toFixed(0)} px a frame`);
    if (top > 30) fails.push(`${name}: the chat moves ${top.toFixed(0)} px in one frame (30 at most)`);
    if (kicks.length) fails.push(`${name}: the chat is kicked while already moving (px a frame: ${kicks.join(', ')})`);
    /* #250, A: the drafts wait until the voice bubble stands (0.5 s), so the last movement is the room for them alone —
       one glide: once under way its speed only falls (a frame may read 4 px faster than the one before: rounding, a late
       frame); before, every draft pushed for itself (9 → 19). (B, C: the panel opens 0.05 s after the bubble's climb
       ends — two movements too close to tell apart frame by frame on a busy machine; the check above is theirs.) */
    if (V === 'A') { const g = (runs.at(-1) || []).map(v => +v.toFixed(0)), again = []; for (let i = 2; i < g.length; i++) if (g[i] - g[i - 1] > 4) again.push(`${g[i - 1]} → ${g[i]}`);
      if (!g.length) fails.push(`${name}: the chat did not move for the answers`);
      if (again.length) fails.push(`${name}: the chat speeds up again while making room for the answers (px a frame: ${again.join(', ')}; all of it: ${g.join(' ')})`); }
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
});
