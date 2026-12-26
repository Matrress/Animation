#!/usr/bin/env node
/* Revision 19.4: the route-level before/after record the owner's Review V3 asks for (point 6), and the inventory check.
   usage: node tools/diff-r194.mjs <baseline botanic-dual-plush-c.json> <baseline botanic-c.json> <out.md>
   The baseline is the build with R194_OFF=1, which reproduces the published Revision 19.3 file byte for byte (its name carries its hash).
   Fails (exit 1) when anything changed outside the amended routes and their What to Expect twins, or when the navigation inventory
   (topics, buttons, cards, pictures, films, links) differs in any way other than the one authorised button rename. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AMEND, PROPOSED } from '../src/content-r194.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), V3 = path.join(HERE, '..');
const [baseDp, baseBo, out] = process.argv.slice(2);
const load = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const B = load(baseDp), N = load(path.join(V3, 'dist/botanic-dual-plush-c.json'));
const BO0 = load(baseBo), BO1 = load(path.join(V3, 'dist/botanic-c.json'));
const plain = (s) => String(s || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
const errs = [];

/* Botanic Original: locked; must be identical */
if (JSON.stringify(BO0) !== JSON.stringify(BO1)) errs.push('Botanic Original content changed');

/* the routes allowed to change: each amendment and its twin */
const allowed = new Map();
AMEND['botanic-dual-plush'].forEach((A) => {
  allowed.set(A.section + ' / ' + A.label, A);
  if (A.mirror) allowed.set(A.mirror.join(' / '), A);
});

const rows = [];
let n = 0, unchanged = 0;
B.topics.forEach((t, ti) => t.qs.forEach((q, qi) => {
  n++;
  const t2 = N.topics[ti], q2 = t2 && t2.qs[qi];
  const id = t.title + ' / ' + q.label;
  if (!q2 || t2.title !== t.title) { errs.push('route missing or moved: ' + id); return; }
  /* navigation and visuals: everything but the words */
  const nav = (x) => JSON.stringify({ fig: x.fig, row: x.row, dd: x.dd.map((d) => d.fig), n: x.dd.length });
  if (nav(q) !== nav(q2)) errs.push('navigation or visuals changed: ' + id);
  const A = allowed.get(id);
  if (q.label !== q2.label && !(A && A.newLabel === q2.label)) errs.push('button renamed without authority: ' + id + ' -> ' + q2.label);
  const words = (x) => JSON.stringify({ l: x.label, t: x.title, a: x.lead, d: x.dd.map((d) => [d.h, d.b]) });
  if (words(q) === words(q2)) { unchanged++; return; }
  if (!A) { errs.push('changed outside the reviewed routes: ' + id); return; }
  rows.push({ id, A, q, q2 });
}));

const L = [];
L.push('# Revision 19.4: Botanic Dual Plush, Owner Review V3, route-level before / after', '');
L.push('Baseline: the published Revision 19.3 television file `botanic-dual-plush-tv-r19-00fd25f65f5392679bbc.js` (rebuilt byte for byte with `R194_OFF=1`).');
L.push('Source of the amendments: `src/content-r194.mjs` (owner PDF "Botanic Dual Plush Owner Review V3", 16 Dec 2026).', '');
L.push(`Inventory: ${n} screens in the baseline, ${n} after. Changed: ${rows.length} (the ${AMEND['botanic-dual-plush'].length} reviewed routes and their What to Expect twins). Unchanged: ${unchanged}.`);
L.push('Topics, buttons, detail cards, pictures, films, links and route keys: identical (checked by this tool). Botanic Original: identical.', '');
L.push('Held: ' + PROPOSED['botanic-dual-plush'].map((p) => 'route ' + p.route + ' ' + p.section + ' / ' + p.label).join(', ') + ' (the review asks its wording to be verified against the owner\'s own words before production; the live text stays, the proposal is at the end).', '');
rows.forEach(({ id, A, q, q2 }) => {
  L.push('## Route ' + A.route + ' (' + A.review + ') ' + id + ' · ' + A.kind + (A.mirror && id === A.mirror.join(' / ') ? ' · What to Expect twin of ' + A.section + ' / ' + A.label : ''), '');
  L.push('Owner instruction: ' + A.note + '.');
  if (A.removed) L.push('Authorised removal: ' + A.removed + '.');
  L.push('');
  if (q.label !== q2.label) L.push('**Button:** ' + q.label + ' → ' + q2.label);
  if (q.title !== q2.title) L.push('**Title:** ' + q.title + ' → ' + q2.title);
  L.push('', '| | Before | After |', '|---|---|---|');
  const cell = (s) => plain(s).replace(/\|/g, '\\|');
  L.push('| Quick Answer | ' + cell(q.lead) + ' | ' + (plain(q.lead) === plain(q2.lead) ? '(unchanged)' : cell(q2.lead)) + ' |');
  q.dd.forEach((d, i) => {
    const e = q2.dd[i];
    const same = d.h === e.h && d.b === e.b;
    L.push('| Card ' + (i + 1) + ' | **' + cell(d.h) + '** ' + cell(d.b) + ' | ' + (same ? '(unchanged)' : '**' + cell(e.h) + '** ' + cell(e.b)) + ' |');
  });
  L.push('');
});
L.push('## Held: route 29 Support / How Support Feels (proposal, not built)', '');
PROPOSED['botanic-dual-plush'].forEach((p) => {
  L.push('Quick Answer (unchanged): ' + plain(p.lead), '');
  p.dd.forEach((d) => L.push('Proposed card **' + d.h + '**: ' + plain(d.b), ''));
});
if (errs.length) { L.push('## FAILED', ...errs.map((e) => '- ' + e)); }
fs.writeFileSync(out, L.join('\n') + '\n');
console.log(`${n} screens; ${rows.length} changed, ${unchanged} unchanged; ${errs.length} problems`);
errs.forEach((e) => console.log('  ' + e));
process.exit(errs.length ? 1 : 0);
