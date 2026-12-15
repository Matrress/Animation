// Generates, and checks, the inventory block of docs/REFERENCE-STANDARD.md.
//
// The standard describes the shared architecture that every product model follows. Botanic is the reference model.
// This tool reads the facts from the code (model index, schema enums, engine files, rule labels, test files) so the
// document cannot drift from what the code actually does.
//
//   node tools/reference-inventory.mjs           print the inventory block
//   node tools/reference-inventory.mjs --write   replace the block in docs/REFERENCE-STANDARD.md
//   node tools/reference-inventory.mjs --check   exit 1 when the block in the document is out of date
//
// It counts and lists only. It does not judge. Judgement is in the document and in the tests.
import { createRequire } from 'node:module';
import { readFileSync, readdirSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const schema = require(join(root, 'schema', 'ddtv-schema.js'));
const E = schema.ENUM;
const docPath = join(root, 'docs', 'REFERENCE-STANDARD.md');
const BEGIN = '<!-- inventory:begin -->', END = '<!-- inventory:end -->';
const args = process.argv.slice(2);

const rel = (p) => relative(root, p).split('\\').join('/');
const lines = (p) => readFileSync(p, 'utf8').split('\n').length;
const files = (dir, re) => (existsSync(dir) ? readdirSync(dir).filter((f) => re.test(f)).sort() : []);

function inventory() {
  const out = [];
  const add = (s = '') => out.push(s);

  // 1. Models
  const models = JSON.parse(readFileSync(join(root, 'products', 'models.json'), 'utf8'));
  add('### Models (from `products/models.json`)');
  add('');
  add('| Model | Status | Deployment | Production | Test product ids |');
  add('|---|---|---|---|---|');
  for (const m of models) {
    const test = (m.ecwid && m.ecwid.test) || [];
    add(`| \`${m.id}\` | ${m.status} | ${m.deployment} | ${m.production ? 'yes' : 'no'} | ${test.length ? test.join(', ') : '—'} |`);
  }
  add('');

  // 2. The type catalogue (every closed vocabulary the schema enforces)
  add('### Types (from `schema/ddtv-schema.js`)');
  add('');
  add('| Vocabulary | Values |');
  add('|---|---|');
  const vocab = [
    ['Model status', E.status],
    ['Option kind (built-in)', E.optionKind],
    ['Feature flag', E.feature],
    ['Asset type', E.assetType],
    ['Asset role', E.assetRole],
    ['Asset scope', E.assetScope],
    ['Asset status', E.assetStatus],
    ['Presentation (contextual visual)', E.presentation],
    ['Relation (contextual visual)', E.relation],
    ['Structural asset role (shared across models only as a whole)', E.structural],
  ];
  for (const [name, list] of vocab) add(`| ${name} | ${list.map((v) => '`' + v + '`').join(', ')} |`);
  add(`| Content dialect role (${E.dialectKey.length}) | ${E.dialectKey.map((v) => '`' + v + '`').join(', ')} |`);
  add('');

  // 3. Engine
  const engineDir = join(root, 'engine');
  add('### Shared engine (from `engine/`)');
  add('');
  add('| File | Lines | Role |');
  add('|---|---|---|');
  const engineRole = {
    'ddtv-engine.js': 'lifecycle, navigation, Ecwid connector, media, views, mode switching',
    'ddtv-scenes.js': 'scene library: turns the description into screens (uses the content dialect)',
    'ddtv-gallery.js': 'gallery integration: image adapter, View Model Gallery',
    'ddtv-assets.js': 'Visual Asset Registry: access and validation',
    'ddtv-model.js': 'model descriptor: features, options, contextual visuals',
    'selection-rules.js': 'selection rules shared by the selection screens',
    'experience-host.js': 'host page for the experience',
    'phone-host.js': 'host page for the phone experience',
  };
  for (const f of files(engineDir, /\.(js|css)$/)) {
    add(`| \`engine/${f}\` | ${lines(join(engineDir, f))} | ${engineRole[f] || '—'} |`);
  }
  add('');

  // 4. Model files (per model)
  add('### Model files (from `products/`)');
  add('');
  add('| File | Lines | Owned by |');
  add('|---|---|---|');
  const prodDir = join(root, 'products');
  for (const f of files(prodDir, /\.(js|json)$/)) {
    const owner = /^models\.json$/.test(f) ? 'index (all models)'
      : /^botanic\./.test(f) ? 'Botanic (reference model)'
      : /^(profiles|examples)/.test(f) ? 'store profile / example'
      : 'model';
    add(`| \`products/${f}\` | ${lines(join(prodDir, f))} | ${owner} |`);
  }
  add('');

  // 5. Rules and tests
  const rules = new Set();
  const rulesSrc = join(root, 'tests', 'design-rules.mjs');
  if (existsSync(rulesSrc)) for (const m of readFileSync(rulesSrc, 'utf8').matchAll(/'R(\d+) /g)) rules.add(Number(m[1]));
  const testDirFiles = files(join(root, 'tests'), /\.(mjs|cjs)$/);
  const liveFiles = files(join(root, 'tests', 'live'), /\.(mjs|cjs)$/);
  add('### Rules and tests (from `tests/`)');
  add('');
  add(`- Design rules: **${rules.size}** labelled rules (R${Math.min(...rules)} to R${Math.max(...rules)}) in \`tests/design-rules.mjs\`. A rule may hold several checks; the run prints the total.`);
  add(`- Offline test files: **${testDirFiles.length}** in \`tests/\` (fixtures and helpers included).`);
  add(`- Live test files: **${liveFiles.length}** in \`tests/live/\` (browser scripts and probes; how to run them is in \`tests/live/README.md\`).`);
  add(`- Validator: \`tools/validate-model.mjs\` (structure, semantics, cross-model integrity, assets).`);
  add('');
  return out.join('\n');
}

const block = inventory();

if (args.includes('--write')) {
  const doc = readFileSync(docPath, 'utf8');
  const i = doc.indexOf(BEGIN), j = doc.indexOf(END);
  if (i < 0 || j < i) { console.error('reference-inventory: markers not found in ' + rel(docPath)); process.exit(2); }
  writeFileSync(docPath, doc.slice(0, i + BEGIN.length) + '\n' + block + '\n' + doc.slice(j));
  console.log('written: ' + rel(docPath));
} else if (args.includes('--check')) {
  const doc = existsSync(docPath) ? readFileSync(docPath, 'utf8') : '';
  const i = doc.indexOf(BEGIN), j = doc.indexOf(END);
  const current = i >= 0 && j > i ? doc.slice(i + BEGIN.length, j).trim() : null;
  if (current === null) { console.error('FAIL: no inventory block in ' + rel(docPath)); process.exit(1); }
  if (current !== block.trim()) {
    console.error('FAIL: the inventory in ' + rel(docPath) + ' is out of date. Run: node tools/reference-inventory.mjs --write');
    process.exit(1);
  }
  console.log('ok: the inventory in ' + rel(docPath) + ' matches the code');
} else {
  console.log(block);
}
