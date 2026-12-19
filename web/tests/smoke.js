// Smoke test for web/squeal-preview.html: opens every story's page and chat, with no progress, part-way
// and finished (old and new save formats), and fails on any page error. Run: node web/tests/smoke.js
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const url = 'file://' + path.resolve(__dirname, '..', 'squeal-preview.html');
  const b = await chromium.launch(); const fails = [];
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(url); await p.waitForTimeout(300);
  const stories = await p.evaluate(() => STORIES.map(s => ({ id: s.id, n: s.episodes.map(e => e.messages.length) })));
  for (const s of stories) {
    const saves = [null, JSON.stringify({ ep: 0, i: 3 }), JSON.stringify({ ep: s.n.length, i: 0 }),
      JSON.stringify({ ep: s.n.length - 1, pos: s.n.map((m, k) => k < s.n.length - 1 ? m : Math.floor(m / 2)) }), JSON.stringify({ ep: 0, pos: s.n })];
    for (const save of saves) {
      errs.length = 0;
      await p.evaluate(([id, sv]) => { localStorage.clear(); if (sv) localStorage.setItem('squeal:p:' + id, sv); document.querySelector('.screen')?.remove(); document.querySelector('.sheet')?.remove(); render(); }, [s.id, save]);
      await p.evaluate(id => preview(id), s.id); await p.waitForTimeout(60);
      const ok1 = await p.evaluate(() => !!document.querySelector('.sheet'));
      if (ok1) { await p.evaluate(() => document.getElementById('pv-read').click()); await p.waitForTimeout(80); }
      const ok2 = await p.evaluate(() => !!document.querySelector('.screen'));
      if (!ok1 || !ok2 || errs.length) fails.push(`${s.id} save=${save}: page=${ok1} chat=${ok2} ${errs.join('; ')}`);
    }
  }
  for (const t of ['home', 'fav', 'search', 'menu']) { errs.length = 0; await p.evaluate(t => { document.querySelector('.screen')?.remove(); document.querySelector('.sheet')?.remove(); tab = t; render(); }, t); await p.waitForTimeout(80); if (errs.length) fails.push(`tab ${t}: ${errs.join('; ')}`); }
  /* every story's slider title must fit inside its card, on small, normal and large iPhones */
  for (const w of [320, 390, 430]) {
    await p.setViewportSize({ width: w, height: 844 });
    await p.evaluate(() => { document.querySelector('.screen')?.remove(); document.querySelector('.sheet')?.remove(); tab = 'home'; render(); });
    /* every title's own font, also of the stories not on the slider now (else the stand-in font is measured) */
    await p.evaluate(() => Promise.all([...document.fonts].filter(f => /U\+0-FF\b/i.test(f.unicodeRange)).map(f => f.load().catch(() => {})))); await p.waitForTimeout(300);
    const bad = await p.evaluate(() => { const h = document.querySelector('#slider .hero'), tpl = h.cloneNode(true), out = [];
      Object.keys(LETTERING).forEach(id => { const s = STORIES.find(x => x.id === id), L = LETTERING[id];
        tpl.querySelector('.lt').outerHTML; tpl.querySelector('.lt').remove();
        tpl.insertAdjacentHTML('beforeend', `<span class="lt" style="${L.box}"><b class="art" style="${L.css}">${L.html ? L.html(esc(s.title)) : esc(s.title)}</b></span>`);
        tpl.style.cssText = `position:fixed;left:0;top:0;width:${h.offsetWidth}px;height:${h.offsetHeight}px`; document.body.appendChild(tpl);
        if (!fitLettering(tpl)) out.push(id); tpl.remove(); });
      return out; });
    if (bad.length) fails.push(`width ${w}: slider title sticks out for ${bad.join(', ')}`);
  }
  /* chat wallpaper doodles: a part switch makes the old part's doodles fall and the new part's fly in;
     an interactive choice drops the doodles of the endings it closes off (both broke once unnoticed) */
  {
    const p = await b.newPage({ viewport: { width: 390, height: 844 } });
    p.on('pageerror', e => fails.push('doodles: ' + e.message));
    await p.goto('file://' + path.resolve(__dirname, '..', 'squeal-preview.html')); await p.waitForTimeout(300);
    const multi = await p.evaluate(() => STORIES.find(s => s.episodes.length > 1 && s.episodes.every(e => e.wallpaper?.length))?.id);
    if (multi) {
      await p.evaluate(id => openStory(id, 0), multi); await p.waitForTimeout(4200);
      const settled = await p.evaluate(() => !WALL.items.length && document.querySelector('.screen .chat').style.backgroundImage.startsWith('url('));
      await p.evaluate(id => openStory(id, 1), multi); await p.waitForTimeout(120);
      const ph = await p.evaluate(() => WALL.items.reduce((a, d) => (a[d.phase] = (a[d.phase] || 0) + 1, a), {}));
      if (!settled) fails.push(`doodles: ${multi} part 1 never settled into the plain wallpaper`);
      if (!ph.fall) fails.push(`doodles: switching ${multi} to part 2, nothing fell (${JSON.stringify(ph)})`);
      if (!ph.in) fails.push(`doodles: switching ${multi} to part 2, nothing flew in (${JSON.stringify(ph)})`);
    }
    const inter = await p.evaluate(() => (STORIES.find(s => s.id === 'two-knocks') || STORIES.find(s => s.interactive && s.episodes[0].wallpaperEndings))?.id   /* its first choice closes off an ending (in Pull to the Right every ending stays reachable after the first choice, so nothing falls there) */);
    if (inter) {
      await p.evaluate(id => { const s = STORIES.find(x => x.id === id), e = s.episodes[0];
        localStorage.setItem('squeal:p:' + id, JSON.stringify({ ep: 0, pos: [e.nodes[e.start].messages.length], path: [e.start], v: s.v })); document.querySelector('.screen')?.remove(); WALL.chat = null; openStory(id, 0); }, inter);
      await p.waitForTimeout(4200);
      await p.locator('.screen .opt').first().click(); await p.waitForTimeout(400);
      const fell = await p.evaluate(() => [...new Set(WALL.items.filter(d => d.phase === 'fall').map(d => d.g))]);
      if (!fell.length || fell.includes('*')) fails.push(`doodles: a choice in ${inter} should drop only closed-off endings' doodles, fell: ${JSON.stringify(fell)}`);
    }
    await p.close();
  }
  /* languages: every word of the interface exists in each language, every story in each language is
     there, every screen renders in each language, and the slider titles still fit */
  {
    const p = await b.newPage({ viewport: { width: 320, height: 700 } });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(url); await p.waitForTimeout(500);
    const langs = await p.evaluate(() => LANGS.map(l => l[0]));
    for (const l of langs) {
      const r = await p.evaluate(l => {
        const out = [], keys = Object.keys(UI.en);
        keys.forEach(k => { if (!(k in UI[l])) out.push('missing word ' + k); });
        if (!STORIES_ALL[l] || STORIES_ALL[l].length !== STORIES_ALL.en.length) out.push('stories missing');
        setLang(l); ['home', 'fav', 'search', 'menu', 'home'].forEach(x => { tab = x; render(); });
        return out;
      }, l);
      await p.waitForTimeout(700);
      const nofit = await p.evaluate(() => [...document.querySelectorAll('#slider .hero:not(.loop)')].filter(h => !fitLettering(h)).map(h => h.dataset.id));
      r.forEach(x => fails.push(`language ${l}: ${x}`)); nofit.forEach(x => fails.push(`language ${l}: slider title of ${x} does not fit at 320`));
      /* the menu tiles at 320: every word whole on one line (never broken, not even at its own hyphen) and inside its tile (BUGS 171) */
      const menuBad = await p.evaluate(() => { tab = 'menu'; render(); const o = [];
        document.querySelectorAll('.m-row').forEach(r => { const t = r.querySelector('.m-t'), rr = r.getBoundingClientRect();
          if (t.scrollWidth > t.clientWidth + .5) o.push(`"${t.textContent}" wider than its tile`);
          t.querySelectorAll('.w').forEach(w => { const q = w.getClientRects(); if (q.length !== 1) o.push(`"${w.textContent}" broken`); else if (q[0].right > rr.right - 13) o.push(`"${w.textContent}" past the tile's padding`); }); });
        tab = 'home'; render(); return o; });
      menuBad.forEach(x => fails.push(`language ${l}: menu at 320: ${x}`));
    }
    errs.forEach(e => fails.push('languages: page error ' + e));
    await p.evaluate(() => setLang('en'));
    await p.close();
  }
  /* the menu owl swings both legs every 7 s, and neither with reduced motion (BUGS 172) */
  for (const rm of ['no-preference', 'reduce']) {
    const p = await b.newPage({ viewport: { width: 393, height: 852 }, reducedMotion: rm });
    await p.goto(url); await p.waitForTimeout(300);
    const legs = await p.evaluate(() => { tab = 'menu'; render(); return [...document.querySelectorAll('.m-owl .shin')].map(s => getComputedStyle(s).animationName); });
    if (legs.length !== 2 || legs.some(n => rm === 'reduce' ? n !== 'none' : n === 'none')) fails.push(`menu owl legs with ${rm}: ${legs.join(', ')}`);
    await p.close();
  }
  /* Home shows the interactivity (2026-12-19, App Store re-audit): on a fresh install all five slides and the grid's first
     stories are interactive; every interactive tile carries "Interactive · N endings" with its own number, in one line and
     inside its tile (at 320 only "N endings"); no red cover crosses; the menu ends with the AI line — in all 5 languages */
  for (const [w, h] of [[393, 852], [375, 667], [320, 568]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => fails.push(`home ${w}: ${e.message}`));
    await p.goto(url); await p.waitForTimeout(300);
    for (const l of ['en', 'de', 'fr', 'es', 'ru']) {
      const r = await p.evaluate(l => { localStorage.clear(); setLang(l); tab = 'home'; render(); const o = [], v = document.getElementById('view'); fitTileTitles(v);
        const slides = [...v.querySelectorAll('#slider .hero:not(.loop)')].map(e => STORIES.find(s => s.id === e.dataset.id));
        if (slides.length !== 5 || slides.some(s => !s.interactive)) o.push('slider: ' + slides.map(s => s.id + (s.interactive ? '' : ' (not interactive)')).join(', '));
        const tiles = [...v.querySelectorAll('#grid .tile')], st = tiles.map(t => STORIES.find(s => s.id === t.dataset.id)), n = st.filter(s => s.interactive).length;
        if (st.slice(0, n).some(s => !s.interactive)) o.push('grid: interactive stories are not all first');
        tiles.forEach((t, k) => { const s = st[k], pill = t.querySelector('.pill.ix');
          if (!!pill !== !!s.interactive) { o.push(`${s.id}: endings pill ${pill ? 'on a plain story' : 'missing'}`); return; }
          if (!pill) return; const ends = s.episodes.reduce((a, e) => a + Object.values(e.nodes || {}).filter(x => x.ending).length, 0);
          if (s.endings !== ends || !pill.textContent.includes(String(ends))) o.push(`${s.id}: pill says "${pill.textContent}", the story has ${ends} endings`);
          const pr = pill.getBoundingClientRect(), tr = t.getBoundingClientRect(), b = t.querySelector('b').getBoundingClientRect();
          if (pr.height > 24 || pr.right > tr.right - 11 || pr.left < tr.left + 11) o.push(`${s.id}: pill "${pill.textContent}" not in one line inside the tile (${pr.width.toFixed(0)}×${pr.height.toFixed(0)})`);
          if (b.top < tr.top + 8) o.push(`${s.id}: title runs out of the top of its tile`);
          /* BUGS #203/#216: no line of the title runs up into the NEW badge (a three-line title at 320 began inside it) */
          const nb = t.querySelector('.new')?.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(t.querySelector('b'));
          if (nb && [...g.getClientRects()].some(L => L.top < nb.bottom + 2 && L.left < nb.right && L.right > nb.left)) o.push(`${s.id}: title runs into the NEW badge`);
          if (innerWidth <= 320 && getComputedStyle(pill.querySelector('.ix-w')).display !== 'none') o.push(`${s.id}: the first word of the pill shows at 320`); });
        if (v.querySelector('.tile .fix')) o.push('a red cover cross is shown');
        tab = 'menu'; render(); const a = document.getElementById('m-about'), g = document.querySelector('.group').getBoundingClientRect();
        if (!a || a.textContent !== tr('ai') || !/AI|KI|IA|ИИ/.test(a.textContent)) o.push('menu: no AI line'); else if (a.getBoundingClientRect().top + parseFloat(getComputedStyle(a).paddingTop) < g.bottom + 19) o.push('menu: the AI line crowds the tiles');
        else if (innerHeight >= 667 && document.getElementById('view').scrollHeight - ((u => u ? u.offsetHeight + parseFloat(getComputedStyle(u).marginTop) : 0)(document.getElementById('ui-test'))) > document.getElementById('view').clientHeight + 1)   /* (TEST-VARIANTS: the temporary «Design test» switch is not counted) */ o.push('menu: the AI line makes the menu scroll');   // (on the 568-px-tall SE it is reached by a short scroll)
        tab = 'home'; render(); return o; }, l);
      r.forEach(x => fails.push(`home ${w} ${l}: ${x}`));
    }
    await p.close();
  }
  await b.close();
  if (fails.length) { console.error('SMOKE FAILED\n  ' + fails.join('\n  ')); process.exit(1); }
  console.log(`smoke ok: ${stories.length} stories x 5 progress states, 4 tabs, slider titles fit at 320/390/430, chat doodles fall and fly in, 5 languages, home: interactive slider/grid first, endings pills, AI line`);
})();
