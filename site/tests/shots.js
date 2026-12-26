// node tests/shots.js <outdir> [variants]  — serves public/ and takes screenshots of each variant
const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs'); const path = require('path');
const root = path.join(__dirname, '..', 'public'), out = process.argv[2] || '/tmp/shots', vs = (process.argv[3] || 'b').split(',');
const types = { '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.js': 'text/javascript' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(root, p);
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
(async () => {
  await new Promise(r => srv.listen(8123, r)); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const errs = [];
  for (const [name, vp] of [['phone', { width: 393, height: 852 }], ['desk', { width: 1440, height: 900 }]]) for (const v of vs) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: name === 'phone', hasTouch: name === 'phone' });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(v + ' ' + e.message)); p.on('console', m => m.type() === 'error' && errs.push(v + ' ' + m.text()));
    await p.goto(`http://localhost:8123/?d=${v}`); await p.waitForLoadState('networkidle'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(2200);
    await p.screenshot({ path: `${out}/${name}-${v}-1.png` });
    // tap the visible chat a few times
    const chat = p.locator('.chat:visible').first(); await chat.scrollIntoViewIfNeeded(); await p.waitForTimeout(1800);
    for (let i = 0; i < 9; i++) { await chat.locator('.log').click({ force: true, position: { x: 20, y: 20 } }).catch(() => {}); await p.waitForTimeout(1000); }
    await p.screenshot({ path: `${out}/${name}-${v}-2.png` });
    const sw = await p.evaluate(() => document.documentElement.scrollWidth); if (sw > vp.width) errs.push(`${v} ${name} overflow ${sw}`);
    await p.evaluate(() => document.querySelector('#stories').scrollIntoView()); await p.waitForTimeout(800);
    await p.screenshot({ path: `${out}/${name}-${v}-3.png` });
    await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(1500);
    await p.screenshot({ path: `${out}/${name}-${v}-4.png` });
    await ctx.close();
  }
  await b.close(); srv.close(); console.log(errs.length ? errs.join('\n') : 'no errors');
})();
