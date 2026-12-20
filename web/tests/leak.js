// BUGS #263 (2026-12-20): nothing of a story that was read and closed stays in memory.
//   After a warm-up of 3 stories, 6 more are read (page → Read → 40 taps, answers picked → back → back). Then, after the
//   browser's own clean-up of memory:
//   - the count of event listeners has not grown (it stood at 1117–1128 from the 3rd story to the 36th);
//   - of every screen that was ever put on the layer (story pages, chats) at most the last two still exist;
//   - the page itself holds no more than a few elements more (a read story gets a progress line on its card).
// The test never keeps a handle to an element of the page (page.$ / page.$$): a handle is the browser's own strong
// reference — the critic's edge.js kept one to "Read" and to each answer for every story, which alone held every closed
// screen and its ~30 listeners; that was the whole of #263.
//   LEAK=1 node web/tests/leak.js   proves the test: the page is made to keep every chat, and the test must fail.
// Run: node web/tests/leak.js   (≈ 1.5 min; can run together with the other suites — it times nothing)
const { chromium } = require('playwright');
const { pageUrl, phone, watch, sleep } = require('./lib');
const W = 375, H = 667, WARM = 3, MORE = 6, fails = [];
(async () => {
  const b = await chromium.launch(), ctx = await phone(b, { width: W, height: H }, { deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = watch(p), cdp = await ctx.newCDPSession(p);
  await p.goto(pageUrl({ fast: true })); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('squeal:premium', 'true'); localStorage.setItem('squeal:lang', '"en"'); }); await p.reload(); await sleep(1500);
  await p.evaluate(leak => { const seen = window.__screens = [];
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) { seen.push(new WeakRef(n)); if (leak && n.classList.contains('screen')) (window.__kept = window.__kept || []).push(n); } }))).observe(document.getElementById('layer'), { childList: true }); }, !!process.env.LEAK);
  const box = sel => p.evaluate(sel => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? [r.left, r.top, r.width, r.height] : null; }, sel);
  const tapEl = async sel => { const q = await box(sel); if (!q) return false; await p.touchscreen.tap(q[0] + q[2] / 2, q[1] + q[3] / 2); return true; };
  const read = async id => { await p.evaluate(id => preview(id), id); await sleep(800); await tapEl('#pv-read'); await sleep(800);
    for (let i = 0; i < 40; i++) { const o = await box('#layer .screen .opt'); if (o) { await p.touchscreen.tap(o[0] + 5, o[1] + 5); await sleep(500); } else { await p.touchscreen.tap(W / 2, H * .45); await sleep(60); } }
    await p.touchscreen.tap(18, 30); await sleep(700); await tapEl('#pv-back'); await sleep(700); };
  await cdp.send('Performance.enable');
  const count = async () => { for (let k = 0; k < 3; k++) { await cdp.send('HeapProfiler.collectGarbage'); await sleep(250); }
    const m = (await cdp.send('Performance.getMetrics')).metrics, g = k => m.find(x => x.name === k)?.value;
    return { listeners: g('JSEventListeners'), ...await p.evaluate(() => { const alive = window.__screens.map(r => r.deref()).filter(Boolean);
      return { made: window.__screens.length, kept: alive.filter(n => !n.isConnected).length, open: document.querySelectorAll('#layer > *').length, live: document.getElementsByTagName('*').length }; }) }; };
  const ids = await p.evaluate(() => STORIES.map(s => s.id));
  for (let k = 0; k < WARM; k++) await read(ids[k]); const a = await count();
  for (let k = WARM; k < WARM + MORE; k++) await read(ids[k]); await sleep(3000); const z = await count();
  console.log(`after ${WARM} stories ${JSON.stringify(a)}\nafter ${WARM + MORE} stories ${JSON.stringify(z)}`);
  if (z.made - a.made < MORE * 2) fails.push(`only ${z.made - a.made} screens were opened for ${MORE} stories: the reading did not happen`);
  if (z.open) fails.push(`${z.open} screens still open after the last story was closed`);
  if (z.listeners - a.listeners > 15) fails.push(`event listeners grew by ${z.listeners - a.listeners} over ${MORE} stories (${a.listeners} → ${z.listeners}): about ${Math.round((z.listeners - a.listeners) / MORE)} a story stay`);
  if (z.kept > 2) fails.push(`${z.kept} closed screens (story pages, chats) are still in memory (at most the last two may be)`);
  if (z.live - a.live > MORE * 4) fails.push(`the page grew by ${z.live - a.live} elements over ${MORE} stories`);
  errs.forEach(e => fails.push(e));
  await b.close();
  if (fails.length) { console.log('FAILED\n  ' + fails.join('\n  ')); process.exit(1); } else console.log('leak: ok');
})();
