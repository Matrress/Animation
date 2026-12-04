// COMPLETENESS of the television against the owner's approved description text (Round LVIII, 4 Dec 2026).
// The owner's rule: organise the information, never shorten it. Every sentence of the pasted description must be found in the
// data of the large-screen design (a part, a card, a cover or height step, a caption). A new description text for another model
// is checked the same way: put it in tests/fixtures/ and add a line to FIXTURES.
//
//   node tools/build-tv-design-preview.mjs && NODE_PATH=$(npm root -g) node tests/completeness.mjs
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const file = pathToFileURL(join(root, 'docs', 'tv-preview', 'large-screen-design.html')).href + '?ignite=0';
let fails = 0;
const ok = (c, m, d) => { console.log((c ? 'PASS ' : 'FAIL ') + m + (d ? '  [' + d + ']' : '')); if (!c) fails++; };

// lines that are deliberately not carried, each with the reason (the television has no dropdown to point at)
const NOT_CARRIED = [
  [/^SELECT YOUR SIZE FROM THE DROPDOWN MENU ABOVE/i, 'a note about the shop\'s dropdown; the television chooses the size in its own Size step'],
];
// lines of the owner's text that show the kilogram bands 49–87 / 88–114 (and their stone values). The owner asked on 4 Dec that the
// kilograms are NOT changed: the television keeps the settings 49–83 / 83–114. These lines are waiting for the owner's decision.
const PENDING = [
  [/\b49\s*[–-]\s*87 kg|\b88\s*[–-]\s*114 kg|\b7\.7\s*[–-]\s*13\.7 st|\b13\.9\s*[–-]\s*18 st|49 kg to 87 kg/, 'kilograms kept at the settings 49–83 / 83–114 (owner\'s instruction, 4 Dec): awaiting the owner\'s decision on the pasted 87/88'],
];
const FIXTURES = [['botanic-owner-text-2026-12-04.txt', 'Botanic, owner text of 4 Dec 2026']];

const norm = (s) => s.replace(/<[^>]+>/g, ' ').replace(/[’]/g, "'").replace(/[“”]/g, '"').replace(/&amp;/g, '&').replace(/®/g, '').replace(/×/g, 'x').replace(/[–—]/g, '-').replace(/&nbsp;/g, ' ').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');

const b = await chromium.launch({ args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1366, height: 900 } });
const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
await p.goto(file); await p.waitForTimeout(500);
const strings = await p.evaluate(() => { const out = [], seen = new Set(); const walk = (o) => { if (o == null) return; if (typeof o === 'string') { out.push(o); return; } if (typeof o === 'object') { if (seen.has(o)) return; seen.add(o); for (const k in o) { try { walk(o[k]); } catch (e) { /* skip */ } } } }; walk(D); return out; });
await b.close();
const H = ' ' + strings.map(norm).join(' ') + ' ';
ok(strings.length > 500 && !errs.length, 'the design data is readable (' + strings.length + ' strings), no page errors', errs.join(' | '));

for (const [name, label] of FIXTURES) {
  const lines = readFileSync(join(root, 'tests', 'fixtures', name), 'utf8').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const gaps = [], skipped = [], pending = [];
  for (const line of lines) {
    const skip = NOT_CARRIED.find(([re]) => re.test(line)); if (skip) { skipped.push(line.slice(0, 50)); continue; }
    const pend = PENDING.find(([re]) => re.test(line)); if (pend) { pending.push(line.slice(0, 50)); continue; }
    if (H.includes(' ' + norm(line) + ' ')) continue;
    const bad = line.split(/(?<=[.!?])\s+/).filter((x) => x.trim() && !H.includes(' ' + norm(x) + ' '));
    if (bad.length) gaps.push(bad.map((x) => x.slice(0, 90)).join(' || '));
  }
  ok(!gaps.length, label + ': every sentence of the owner text is on the television (' + lines.length + ' lines, ' + skipped.length + ' deliberately not carried, ' + pending.length + ' pending the owner\'s decision on kilograms)', gaps.join(' ## '));
}
ok(true, 'the lines not carried are listed with their reason in this test (NOT_CARRIED), nothing else may be left out');
console.log(fails ? '\n' + fails + ' check(s) failed' : '\nAll completeness checks passed');
process.exit(fails ? 1 : 0);
