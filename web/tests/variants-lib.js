// What the variants tests share (variants-answers.js, variants-opening.js): the browser, one page per part with the
// trial looks set (squeal:ui), a part that cannot fail the others, the frame recorder of the chat.
// ONLY="words of a part's name" runs those parts; TIMES=1 prints how long each part took.
const { chromium } = require('playwright');
const { pageUrl, PHONES, phone, watch, sleep } = require('./lib');
const CH = '.screen .opt:not(.on):not(.going):not(.fly)';
/* every frame: where each message (and the description) stands */
const SAMPLER = () => { window.__r = []; window.__ev = []; window.__born = {}; let uid = 0; const ids = new WeakMap();
  const f = t => { const log = document.querySelector('.screen #log'); if (log) { const o = {};
      log.querySelectorAll('.msg, .intro').forEach(m => { if (!ids.has(m)) { ids.set(m, ++uid); window.__born[uid] = t; } o[ids.get(m)] = m.getBoundingClientRect().top; });
      window.__r.push({ t, o }); }
    requestAnimationFrame(f); }; requestAnimationFrame(f); };
/* frames where a message that has stood for 0.7 s moved down, or moved against the others */
function jumps({ r, ev, born }) { const out = [];
  for (let i = 1; i < r.length; i++) { const a = r[i - 1], c = r[i], old = Object.keys(c.o).filter(id => id in a.o && c.t - born[id] > 700); if (!old.length) continue;
    const ds = old.map(id => c.o[id] - a.o[id]), down = Math.max(...ds), apart = Math.max(...ds) - Math.min(...ds), e = ev.filter(e => e.t <= c.t).at(-1);
    if (down > .6 || apart > .6) out.push(`${down > .6 ? 'down ' + down.toFixed(0) : 'apart ' + apart.toFixed(0)} px, ${(c.t - (e?.t || 0)).toFixed(0)} ms after "${e?.n}"`); }
  return out; }
/* suite(title, ok, body): runs body(tools), prints the notes and "title ok: …" or "title PROBLEMS", exits 0 or 1 */
async function suite(title, ok, body) {
  const b = await chromium.launch(), fails = [], notes = [];
  const live = new Set();
  /* Motion 12: a part whose only problem is a long frame (the machine busy with other suites run beside it — a frame time
     is the one thing here that depends on load) is run again, up to twice; it fails only if every run has one. Any
     other problem fails at once. Each retry is noted. */
  const SLOW = /: a frame of \d+ ms$/;
  const part = async (name, fn) => { if (process.env.ONLY && !name.includes(process.env.ONLY)) return;
    for (let run = 0; ; run++) { const n0 = fails.length, T0 = Date.now();
      try { await fn(name); if (process.env.TIMES) console.log(((Date.now() - T0) / 1000).toFixed(1), name); } catch (e) { fails.push(`${name}: could not be done — ${String(e.message || e).split('\n')[0]}`); for (const c of live) await c.close().catch(() => {}); } live.clear();
      const mine = fails.slice(n0); if (run >= 2 || !mine.length || !mine.every(f => SLOW.test(f))) return;
      fails.splice(n0); notes.push(`${name}: ${mine.map(f => f.slice(f.lastIndexOf(': ') + 2)).join(', ')} — run again (load)`); } };
  const open = async ({ fast = false, extra = {}, size = PHONES.iphone16, lang = 'en', ls = {}, ui = { choice: 'A', open: 'A', v: 2 } } = {}) => { const ctx = await phone(b, size, extra); live.add(ctx); ctx.setDefaultTimeout(8000); const p = await ctx.newPage(), errs = watch(p), url = pageUrl({ fast });
    await p.goto(url); await p.evaluate(({ lang, ls, ui }) => { localStorage.clear(); localStorage.setItem('squeal:premium', 'true'); localStorage.setItem('squeal:lang', JSON.stringify(lang));
      localStorage.setItem('squeal:ui', JSON.stringify(ui));
      for (const [k, v] of Object.entries(ls)) localStorage.setItem('squeal:' + k, JSON.stringify(v)); }, { lang, ls, ui });
    await p.goto(url); await sleep(1500); return { ctx, p, errs }; };
  /* opens the chat of an interactive story standing `back` messages before the answers of `node` (reached by the first
     answers that lead there); `more`: that many answers added to the node (the catalogue has two everywhere) */
  const atChoice = (p, back = 1, { story = 'two-knocks', node = null, more = 0 } = {}) => p.evaluate(({ back, story, node, more }) => { const s = STORIES.find(x => x.id === story), e = s.episodes[0];
    const find = (n, path) => { if (n === (node || e.start)) return path; for (const c of e.nodes[n].choices || []) { const r = find(c.next, [...path, c.next]); if (r) return r; } return null; };
    const path = find(e.start, [e.start]); let n = 0; path.forEach((id, k) => { n += e.nodes[id].messages.length + (k ? 1 : 0); });
    const N = e.nodes[path.at(-1)]; for (let k = 0; k < more; k++) N.choices.push({ ...N.choices[k % 2], text: N.choices[(k + 1) % 2].text.split(' ').reverse().join(' ') });
    localStorage.setItem('squeal:p:' + story, JSON.stringify({ ep: 0, pos: [n - back], path, v: s.v })); openStory(story, 0); return N.choices.length; }, { back, story, node, more });
  const mark = (p, n) => p.evaluate(n => window.__ev.push({ t: performance.now(), n }), n);
  const noJumps = async (p, name) => { const j = jumps(await p.evaluate(() => ({ r: window.__r, ev: window.__ev, born: window.__born })));
    if (j.length) fails.push(`${name}: the conversation jumped — ${j.slice(0, 3).join('; ')}${j.length > 3 ? ` (+${j.length - 3} more)` : ''}`); };
  /* the answers as they stand: each whole on screen, none over another, none wider than the screen, no words cut; A: right
     side of the chat under the last message; B: right-aligned bubbles in the panel; C: full-width rows of a card */
  await body({ b, fails, notes, part, open, atChoice, mark, noJumps });
  await b.close();
  if (notes.length) console.log(notes.join('\n'));
  console.log(fails.length ? title + ' PROBLEMS\n  ' + fails.join('\n  ') : title + ' ok: ' + ok);
  process.exit(fails.length ? 1 : 0);
}
module.exports = { suite, CH, SAMPLER, PHONES, sleep };
