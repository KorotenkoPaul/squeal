// The trial looks (TEST-VARIANTS, Menu → "Design test"): both halves, one after the other (≈ 6 min) —
// variants-answers.js (the answers A, B, C, side by side) and variants-opening.js (the story page's opening, the Menu's strip).
// Each can be run alone; this file only keeps the old command working. Exits 1 if either has problems. (BUGS 251)
// Run: node web/tests/variants.js
const { spawnSync } = require('child_process'), path = require('path');
let bad = 0;
for (const f of ['variants-answers.js', 'variants-opening.js']) if (spawnSync(process.execPath, [path.join(__dirname, f)], { stdio: 'inherit' }).status) bad = 1;
process.exit(bad);
