// Shared helpers for the browser tests in web/tests (Playwright + Chromium, no network needed but fonts).
// The built page has no viewport tag of its own (the artifact host adds one), so the tests serve a copy with the
// same tag an iPhone gets, from a temp folder that links the covers, voices and videos next to it.
const fs = require('fs'), os = require('os'), path = require('path');
const WEB = path.resolve(__dirname, '..');
const VIEWPORT = '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">';
/* BUGS 313: the artifact host puts its own `img { max-width: 100% }` ahead of the page; the tests see the page as the
   phone gets it (HOST=0 leaves it out) */
const HOST_CSS = '<style>img{max-width:100%}</style>';

const CLEAN = new Set();
/* fast: typing pauses shortened to 350 ms (walks through whole stories in reasonable time) */
function pageUrl({ fast = false } = {}) {
  /* each run has its own copy, so two test files can run at once; SQUEAL_HTML=/path/to/another.html tests another build */
  const dir = path.join(os.tmpdir(), 'squeal-test-' + (fast ? 'fast' : 'real') + '-' + process.pid);
  if (!CLEAN.has(dir)) { CLEAN.add(dir); process.on('exit', () => { try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} }); }
  fs.mkdirSync(dir, { recursive: true });
  for (const d of ['covers', 'brand', 'voice', 'video']) {
    const l = path.join(dir, d); try { fs.unlinkSync(l); } catch {} fs.symlinkSync(path.join(WEB, d), l);
  }
  let src = fs.readFileSync(process.env.SQUEAL_HTML || path.join(WEB, 'squeal-preview.html'), 'utf8');
  src = src.replace('<meta charset="utf-8">', '<meta charset="utf-8">' + VIEWPORT + (process.env.HOST === '0' ? '' : HOST_CSS));
  if (fast) { const old = 'Math.min(1800, 450 + m.text.length * 22)'; if (!src.includes(old)) throw new Error('typing delay not found'); src = src.replace(old, '350'); }
  fs.writeFileSync(path.join(dir, 'index.html'), src);
  return 'file://' + path.join(dir, 'index.html');
}
const PHONES = { iphone16: { width: 393, height: 852 }, iphoneSE: { width: 375, height: 667 } };
const SMALL = { width: 320, height: 568 };
function phone(browser, size = PHONES.iphone16, extra = {}) {
  return browser.newContext({ viewport: size, hasTouch: true, isMobile: true, deviceScaleFactor: 2, ...extra });
}
/* collects page errors and console errors */
function watch(page) { const errs = []; page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)|net::ERR/.test(m.text())) errs.push('console: ' + m.text()); }); return errs; }
const sleep = ms => new Promise(r => setTimeout(r, ms));
/* #257: the page at rest. For about three seconds after it starts the page still does its own start-up work in idle
   moments: the fonts arrive (about a second in), the Russian letters are asked for, the first story page and the first
   chat are prepared ahead, unseen. A frame measured in the middle of that measures the start-up, not the tap — and where
   in it a fixed "1.5 s after loading" falls changes from run to run. A test that times frames waits here first: the fonts
   are in, both preparations were made with these fonts, and the page has had two idle moments in a row. (A build that
   prepares nothing passes at once; nothing is waited for longer than 8 s.) */
async function settled(page, ms = 8000) {
  await page.waitForFunction(() => { if (document.fonts && document.fonts.status !== 'loaded') return false;
    if (typeof PREP !== 'object' || typeof LANG !== 'string') return true;
    let n = 0; document.fonts?.forEach(f => { if (f.status === 'loaded') n++; }); const key = LANG + ':' + n;
    if (typeof cyrFaces === 'function' && typeof menu === 'function' && !menu._ru) return false;
    return (PREP.warm === key || PREP.warm === LANG) && (PREP.chat === key || PREP.chat === LANG); }, null, { timeout: ms, polling: 100 }).catch(() => {});
  await page.evaluate(() => new Promise(r => { const idle = f => window.requestIdleCallback ? requestIdleCallback(f, { timeout: 1000 }) : setTimeout(f, 100); idle(() => idle(() => r())); }));
  await sleep(250);
}
module.exports = { pageUrl, PHONES, SMALL, phone, watch, sleep, settled, WEB };
