// Round 4 (2026-12-26, BUGS 327): the launch, frame by frame. From the first frame of the page's own to the home page,
// no frame may be white (the artifact host's `body{background:#fff}`) and no frame may be an empty dark screen: the
// eyes splash is there from the first paint and cross-fades into home (opacity only, about 0.25 s).
//   node web/tests/launch.js            Chrome (CDP screencast: every frame the page paints), 320 / 393, normal and reduced motion
//   ENGINE=webkit node web/tests/launch.js   WebKit (screenshots as fast as it gives them: a coarser look)
// Each frame is sorted by its pixels: "prev" (the page before ours, painted magenta), "white", "empty" (all within a
// few levels of the app's colour), "black" (WebKitGTK only: its screenshot between two documents, nothing painted —
// not counted; a phone keeps the previous page there), "splash" (the eyes in the middle, the rest empty), "home" (anything else).
const pw = require('playwright'), fs = require('fs');
const { pageUrl, phone, sleep } = require('./lib');
const WK = process.env.ENGINE === 'webkit', WK_EXE = process.env.WK_EXE || '/home/user/pw-webkit/webkit-2359/pw_run.sh';
const HOST = '<style>body{background:#fff}</style>';   // what the artifact host's wrapper sets
(async () => {
  const url = pageUrl({ fast: true }), file = url.replace('file://', '');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('<meta charset="utf-8">', '<meta charset="utf-8">' + HOST));
  const b = WK ? await pw.webkit.launch({ executablePath: WK_EXE }) : await pw.chromium.launch();
  const judge = await (await b.newContext()).newPage();
  /* one frame's pixels → a class (decoded in a page of its own: no image library needed) */
  const kind = (data, type) => judge.evaluate(async ([d, t]) => {
    const im = new Image(); im.src = `data:image/${t};base64,${d}`; await im.decode();
    const c = document.createElement('canvas'), W = c.width = 90, H = c.height = Math.round(90 * im.height / im.width), g = c.getContext('2d');
    g.drawImage(im, 0, 0, W, H); const px = g.getImageData(0, 0, W, H).data;
    let white = 0, black = 0, prev = 0, off = 0, offMid = 0, n = 0, nMid = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, r = px[i], gg = px[i + 1], bb = px[i + 2];
      const mid = Math.abs(x - W / 2) < W * .3 && Math.abs(y - H / 2) < H * .12; n++; if (mid) nMid++;
      if (r > 225 && gg > 225 && bb > 225) white++; if (r < 8 && gg < 8 && bb < 8) black++; if (r > 200 && gg < 60 && bb > 200) prev++;
      const far = Math.abs(r - 0x26) + Math.abs(gg - 0x24) + Math.abs(bb - 0x3f) > 30; if (far) { if (mid) offMid++; else off++; } }
    if (prev > n * .5) return 'prev'; if (black > n * .95) return 'black'; if (white > n * .5) return 'white';
    if (off < (n - nMid) * .01) return offMid > nMid * .015 ? 'splash' : 'empty'; return 'home'; }, [data, type]);
  let bad = 0;
  for (const [w, h] of WK ? [[320, 568]] : [[320, 568], [393, 852]]) for (const reduce of [false, true]) {
    const ctx = await phone(b, { width: w, height: h }, reduce ? { reducedMotion: 'reduce' } : {}), p = await ctx.newPage();
    await p.setContent('<body style="margin:0;background:#f0f"></body>'); await sleep(200);
    const frames = []; let t0;
    if (!WK) {
      const cdp = await ctx.newCDPSession(p);
      cdp.on('Page.screencastFrame', f => { frames.push({ t: performance.now(), data: f.data, type: 'jpeg' }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
      await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 60, everyNthFrame: 1, maxWidth: w, maxHeight: h });
      await sleep(300); t0 = performance.now(); p.goto(url).catch(() => {}); await sleep(3000); await cdp.send('Page.stopScreencast');
    } else {
      t0 = performance.now(); const nav = p.goto(url).catch(() => {}); const end = t0 + 3000;
      while (performance.now() < end) { const s = await p.screenshot({ type: 'jpeg', quality: 60 }).catch(() => null); if (s) frames.push({ t: performance.now(), data: s.toString('base64'), type: 'jpeg' }); }
      await nav;
    }
    const seq = []; for (const f of frames) seq.push([Math.round(f.t - t0), await kind(f.data, f.type)]);
    if (process.env.DUMP) frames.forEach((f, i) => fs.writeFileSync(`${process.env.DUMP}/${WK ? 'wk' : 'cr'}${w}${reduce ? 'r' : ''}-${String(i).padStart(3, '0')}-${Math.round(f.t - t0)}-${seq[i][1]}.jpg`, Buffer.from(f.data, 'base64')));
    const own = seq.filter(([t, k]) => t >= 0 && k !== 'prev' && !(WK && k === 'black')), first = own[0], home = own.find(x => x[1] === 'home');
    const whites = own.filter(x => x[1] === 'white'), empties = own.filter(x => x[1] === 'empty' && (!home || x[0] < home[0]));
    const runs = []; for (const [t, k] of own) { if (!runs.length || runs[runs.length - 1][1] !== k) runs.push([t, k, 1]); else runs[runs.length - 1][2]++; }
    const ok = !whites.length && !empties.length && first && first[1] !== 'white' && home;
    if (!ok) bad++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${WK ? 'webkit' : 'chrome'} ${w}${reduce ? ' reduce' : ''}: ${own.length} frames, first own ${first ? first[0] + ' ms ' + first[1] : '-'}, home at ${home ? home[0] : '-'} ms, white ${whites.length}, empty ${empties.length} | ${runs.map(r => `${r[1]}@${r[0]}×${r[2]}`).join(' ')}`);
    await ctx.close();
  }
  await b.close(); console.log(bad ? `launch: ${bad} FAIL` : 'launch: all ok'); process.exit(bad ? 1 : 0);
})();
