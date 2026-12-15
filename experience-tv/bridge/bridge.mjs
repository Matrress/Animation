#!/usr/bin/env node
// MODEL BRIDGE: one change, any chosen models. For each chosen model the bridge works in its own throw-away git worktree (the model's own branch is never touched),
// applies the change's operations (exact-count: an anchor that is not found exactly as often as stated stops THAT model, the others go on), builds it, runs its checks,
// takes preview pictures, and hands back: the new version number, the code (a patch + the changed files + the built files with SHA-256) and the preview.
//
//   node bridge/bridge.mjs list                                   the models and their versions
//   node bridge/bridge.mjs new <id> "<title>"                      a blank change file in bridge/changes/
//   node bridge/bridge.mjs run <change.json> [--models=a,b|all] [--tests=none|quick|full] [--commit] [--no-record] [--keep]
//
// SAFE BY DESIGN: it never publishes, never pushes, never touches Ecwid, the media host, the site loader or a product. `--commit` only makes a LOCAL commit on a new branch
// `bridge/<change>/<model>` in the worktree's repository. Pasting, publishing and pushing stay separate steps that need the owner's word.
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, readdirSync, statSync, copyFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import os from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const REG = process.env.BRIDGE_REGISTRY || join(HERE, 'models.json'), VERS = process.env.BRIDGE_VERSIONS || join(HERE, 'versions.json');   // (the two variables are for the bridge's own test)
const git = (cwd, ...a) => execFileSync('git', a, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 }).trim();
const sha = (b) => createHash('sha256').update(b).digest('hex');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const readJson = (p, d) => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch (e) { return d; } };

/* ---------- registry and versions ---------- */
export const loadRegistry = () => readJson(REG, { models: [] });
const loadVersions = () => readJson(VERS, {});
export function bumpVersion(v, kind) {
  const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(v); if (!m) throw new Error('bad version ' + v);
  let [a, b, c] = [+m[1], +m[2], +m[3]]; if (kind === 'major') { a++; b = 0; c = 0; } else if (kind === 'minor') { b++; c = 0; } else c++;
  return a + '.' + b + '.' + c;
}

/* ---------- operations (exact count; no operation can silently do nothing) ---------- */
export function applyOp(text, op, label) {
  const need = (n, what) => { if (n !== (op.count == null ? 1 : op.count)) throw new Error(label + ': "' + String(what).slice(0, 70) + '" found ' + n + ' times, expected ' + (op.count == null ? 1 : op.count)); };
  const count = (s, f) => s.split(f).length - 1;
  switch (op.op) {
    case 'replace': need(count(text, op.find), op.find); return text.split(op.find).join(op.with);
    case 'insert-after': need(count(text, op.find), op.find); return text.split(op.find).join(op.find + op.text);
    case 'insert-before': need(count(text, op.find), op.find); return text.split(op.find).join(op.text + op.find);
    case 'regex-replace': { const re = new RegExp(op.find, op.flags || 'g'); const n = (text.match(re) || []).length; need(n, '/' + op.find + '/'); return text.replace(re, op.with); }
    case 'append': return text + op.text;
    case 'prepend': return op.text + text;
    case 'write': return op.text;
    default: throw new Error(label + ': unknown operation "' + op.op + '"');
  }
}
const forModel = (list, id) => (list || []).filter((o) => !o.models || o.models === '*' || [].concat(o.models).some((m) => m === '*' || m === id));

/* ---------- helpers ---------- */
function run(cmd, cwd, env, timeoutMs, log) {
  const t0 = Date.now(); const r = spawnSync('bash', ['-lc', cmd], { cwd, env: { ...process.env, ...env }, encoding: 'utf8', timeout: timeoutMs || 600000, maxBuffer: 1 << 28 });
  const out = (r.stdout || '') + (r.stderr || ''); log.push({ cmd, code: r.status, ms: Date.now() - t0, tail: out.split('\n').slice(-12).join('\n') });
  return r.status === 0;
}
function walk(dir, base = dir, out = []) { for (const n of readdirSync(dir)) { const p = join(dir, n), s = statSync(p); if (s.isDirectory()) walk(p, base, out); else out.push(relative(base, p)); } return out; }
const globToRe = (g) => new RegExp('^' + g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '\u0000').replace(/\*/g, '[^/]*').replace(/\u0000/g, '.*') + '$');
function copyKeep(from, to) { mkdirSync(dirname(to), { recursive: true }); copyFileSync(from, to); }

async function shoot(model, root, outDir, log) {
  let chromium; try { chromium = require('playwright').chromium; } catch (e) { log.push({ cmd: 'preview', code: 1, tail: 'playwright is not available (set NODE_PATH to the global modules): no pictures' }); return []; }
  const done = []; const b = await chromium.launch({ args: ['--no-sandbox'] });
  try {
    for (const s of model.previews || []) {
      const f = join(root, s.file); if (!existsSync(f)) { log.push({ cmd: 'preview ' + s.name, code: 1, tail: 'missing ' + s.file }); continue; }
      const vp = { width: (s.viewport || [1366, 900])[0], height: (s.viewport || [1366, 900])[1] };
      const ctx = await b.newContext({ viewport: vp, isMobile: !!s.mobile, hasTouch: !!s.mobile }); const p = await ctx.newPage();
      await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());   // local only: nothing leaves this machine
      try {
        await p.goto('file://' + f + (s.query || '')); await p.waitForTimeout(s.wait || 2000);
        if (s.scroll) await p.evaluate((q) => { const e = document.querySelector(q); if (e) e.scrollIntoView({ block: 'center' }); }, s.scroll).catch(() => {});
        if (s.scroll) await p.waitForTimeout(600);
        const file = join(outDir, 'preview', s.name + '.png'); mkdirSync(dirname(file), { recursive: true }); await p.screenshot({ path: file, fullPage: !!s.fullPage }); done.push(s.name + '.png');
      } catch (e) { log.push({ cmd: 'preview ' + s.name, code: 1, tail: String(e.message).slice(0, 300) }); }
      await ctx.close();
    }
  } finally { await b.close(); }
  return done;
}

/* ---------- one model ---------- */
async function runModel(model, change, o) {
  const res = { id: model.id, name: model.name, status: 'FAILED', steps: [], files: [], artifacts: [], previews: [], notes: [] };
  const repo = resolve(HERE, '..', model.repo || '..'), ref = o.refs[model.id] || model.ref;
  const work = join(o.workBase, model.id), outDir = join(o.outBase, model.id); mkdirSync(outDir, { recursive: true });
  const g = (...a) => git(work, ...a);
  try {
    if (existsSync(work)) { try { git(repo, 'worktree', 'remove', '--force', work); } catch (e) { rmSync(work, { recursive: true, force: true }); } }
    git(repo, 'worktree', 'add', '--detach', work, ref); res.base = git(work, 'rev-parse', 'HEAD'); res.ref = ref;
    const root = join(work, model.root || '.');
    // 1. the operations (all or nothing for this model: the first failure stops this model before anything is built)
    const ops = forModel(change.ops, model.id);
    if (!ops.length) { res.status = 'SKIPPED'; res.notes.push('the change has no operation for this model'); return res; }
    const cache = new Map();
    ops.forEach((op, i) => { const label = '#' + (i + 1) + ' ' + op.op + ' ' + op.file; const p = join(root, op.file);
      if (!p.startsWith(root)) throw new Error(label + ': the file is outside the model');
      const cur = cache.has(p) ? cache.get(p) : (existsSync(p) ? readFileSync(p, 'utf8') : (op.op === 'write' ? '' : (() => { throw new Error(label + ': file not found'); })()));
      cache.set(p, applyOp(cur, op, label)); });
    for (const [p, txt] of cache) { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, txt); }
    res.steps.push({ cmd: 'apply ' + ops.length + ' operation(s) to ' + cache.size + ' file(s)', code: 0, ms: 0, tail: [...cache.keys()].map((p) => relative(root, p)).join('\n') });
    // 2. the checks the change itself asks for
    for (const v of forModel(change.verify, model.id)) { const t = readFileSync(join(root, v.file), 'utf8'); if (v.contains && !t.includes(v.contains)) throw new Error('verify: ' + v.file + ' does not contain "' + v.contains.slice(0, 60) + '"'); if (v.absent && t.includes(v.absent)) throw new Error('verify: ' + v.file + ' still contains "' + v.absent.slice(0, 60) + '"'); }
    // 3. the code: a patch and the changed files, exactly as they are now
    git(work, 'add', '-A'); const patch = execFileSync('git', ['diff', '--cached', '--binary'], { cwd: work, encoding: 'utf8', maxBuffer: 1 << 28 }); writeFileSync(join(outDir, 'change.patch'), patch);
    for (const f of g('diff', '--cached', '--name-only').split('\n').filter(Boolean)) { copyKeep(join(work, f), join(outDir, 'code', f)); res.files.push(f); }
    // 4. build (when a build fails the model is FAILED and says where)
    for (const c of model.build || []) if (!run(c, root, model.env, model.timeoutMs, res.steps)) throw new Error('build step failed: ' + c);
    // 5. checks
    const level = o.tests, list = level === 'none' ? [] : level === 'full' ? [...(model.tests?.quick || []), ...(model.tests?.full || [])] : (model.tests?.quick || []);
    res.tests = { level, passed: 0, failed: 0 };
    for (const c of list) { if (run(c, root, model.env, model.timeoutMs, res.steps)) res.tests.passed++; else { res.tests.failed++; res.notes.push('check failed: ' + c); } }
    // 6. the built files, with SHA-256
    const files = walk(root).filter((f) => !f.startsWith('node_modules')); const res_ = (model.artifacts || []).map(globToRe);
    for (const f of files) if (res_.some((r) => r.test(f))) { const buf = readFileSync(join(root, f)); copyKeep(join(root, f), join(outDir, 'build', f)); res.artifacts.push({ file: f, bytes: buf.length, sha256: sha(buf) }); }
    // 7. the preview pictures
    res.previews = await shoot(model, root, outDir, res.steps);
    // 8. optional local commit on its own branch
    if (o.commit) { const br = 'bridge/' + change.id + '/' + model.id; g('checkout', '-b', br); try { g('-c', 'user.name=Model Bridge', '-c', 'user.email=bridge@localhost', 'commit', '-m', 'Bridge ' + change.id + ': ' + change.title + ' (' + model.id + ')'); res.branch = br; res.commit = g('rev-parse', 'HEAD'); res.notes.push('LOCAL commit on branch ' + br + ' in ' + repo + ' (not pushed)'); } catch (e) { res.notes.push('nothing to commit'); } }
    res.status = res.tests.failed ? 'BUILT, CHECKS FAILED' : 'OK';
  } catch (e) { res.error = String(e.message || e).split('\n')[0]; res.status = 'FAILED'; }
  finally { if (!o.keep && !res.branch) { try { git(repo, 'worktree', 'remove', '--force', work); } catch (e) {} } else res.work = work; }
  return res;
}

/* ---------- the hand-over: one page with every chosen model ---------- */
function report(change, results, outBase) {
  const rows = results.map((r) => '| ' + r.name + ' | ' + r.status + ' | ' + (r.version ? r.version.from + ' → **' + r.version.to + '**' : '-') + ' | ' + (r.files.length || 0) + ' file(s) | ' + (r.artifacts.length || 0) + ' built | ' + (r.previews.length || 0) + ' picture(s) |' + (r.tests ? ' ' + r.tests.passed + '/' + (r.tests.passed + r.tests.failed) + ' checks |' : ' - |'));
  const md = ['# Change ' + change.id + ': ' + change.title, '', change.why ? change.why + '\n' : '', '| Model | Result | Version | Code | Build | Preview | Checks |', '|---|---|---|---|---|---|---|', ...rows, '',
    ...results.map((r) => '## ' + r.name + ' (' + r.status + ')\n' + (r.error ? '\n**Stopped:** ' + r.error + '\n' : '') + (r.notes.length ? r.notes.map((n) => '- ' + n).join('\n') + '\n' : '') + (r.files.length ? '\nChanged:\n' + r.files.map((f) => '- `' + f + '`').join('\n') + '\n' : '') + (r.artifacts.length ? '\nBuilt:\n' + r.artifacts.slice(0, 30).map((a) => '- `' + a.file + '` ' + a.bytes + ' B, sha256 `' + a.sha256.slice(0, 16) + '…`').join('\n') + '\n' : '')),
    'Nothing here is published, pushed or pasted anywhere. Applying it to a store product is a separate step that needs the owner\'s word.'].join('\n');
  writeFileSync(join(outBase, 'REPORT.md'), md + '\n');
  const card = (r) => '<section class="m ' + (r.status === 'OK' ? 'ok' : r.status === 'SKIPPED' ? 'sk' : 'bad') + '"><h2>' + esc(r.name) + '</h2><p class="st">' + esc(r.status) + (r.version ? ' · version ' + esc(r.version.from) + ' → <b>' + esc(r.version.to) + '</b>' : '') + '</p>' +
    (r.error ? '<p class="er">Stopped: ' + esc(r.error) + '</p>' : '') + (r.notes.length ? '<ul>' + r.notes.map((n) => '<li>' + esc(n) + '</li>').join('') + '</ul>' : '') +
    '<p class="lk">' + (r.files.length ? '<a href="' + esc(r.id) + '/change.patch">change.patch</a> · <a href="' + esc(r.id) + '/code/">changed files</a> · ' : '') + (r.artifacts.length ? '<a href="' + esc(r.id) + '/build/">built files (' + r.artifacts.length + ')</a>' : '') + '</p>' +
    '<div class="pv">' + r.previews.map((p) => '<a href="' + esc(r.id) + '/preview/' + esc(p) + '"><img loading="lazy" src="' + esc(r.id) + '/preview/' + esc(p) + '" alt="' + esc(r.name + ' ' + p) + '"><span>' + esc(p.replace('.png', '')) + '</span></a>').join('') + '</div></section>';
  writeFileSync(join(outBase, 'index.html'), '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Change ' + esc(change.id) + '</title><style>body{font:15px/1.45 system-ui,sans-serif;margin:0;background:#FBFBED;color:#2C2A1E}main{max-width:1200px;margin:0 auto;padding:20px 16px}h1{font-size:22px}.m{background:#fff;border:1px solid #D9D2B4;border-radius:12px;padding:14px 16px;margin:16px 0}.m.ok{border-left:6px solid #6E8601}.m.bad{border-left:6px solid #9B2C2C}.m.sk{border-left:6px solid #999}h2{margin:0 0 4px;font-size:18px}.st{margin:0 0 8px;font-weight:600}.er{color:#9B2C2C;font-weight:600}.pv{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}.pv a{display:block;color:inherit;text-decoration:none}.pv img{width:100%;border:1px solid #D9D2B4;border-radius:8px;display:block}.pv span{font-size:12px;color:#555}a{color:#384442}</style><main><h1>' + esc(change.title) + '</h1><p>' + esc(change.why || '') + '</p>' + results.map(card).join('') + '<p>Nothing here is published, pushed or pasted anywhere.</p></main>');
}

/* ---------- CLI ---------- */
async function main() {
  const [cmd, ...rest] = process.argv.slice(2); const flag = (k, d) => { const a = rest.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : (rest.includes('--' + k) ? true : d); };
  const reg = loadRegistry(), vers = loadVersions();
  if (cmd === 'list' || !cmd) { for (const m of reg.models) console.log(m.id.padEnd(14) + (vers[m.id]?.version || m.version).padEnd(9) + m.name + '   [' + m.ref + ' : ' + (m.root || '.') + ']'); return; }
  if (cmd === 'new') { const [id, ...t] = rest.filter((x) => !x.startsWith('--')); if (!id) throw new Error('usage: new <id> "<title>"'); const p = join(HERE, 'changes', id + '.json'); if (existsSync(p)) throw new Error(p + ' exists');
    writeFileSync(p, JSON.stringify({ id, title: t.join(' ') || id, why: '', bump: 'patch', models: 'all', ops: [{ models: '*', file: 'path/in/the/model', op: 'replace', find: 'exact text', with: 'new text', count: 1 }], verify: [] }, null, 2) + '\n'); console.log('wrote ' + p); return; }
  if (cmd !== 'run') throw new Error('commands: list | new | run');
  const file = rest.find((x) => !x.startsWith('--')); if (!file) throw new Error('usage: run <change.json> [--models=a,b|all]');
  const change = JSON.parse(readFileSync(resolve(file), 'utf8')); if (!change.id || !Array.isArray(change.ops)) throw new Error('a change needs an id and ops');
  const pick = String(flag('models', change.models || 'all')); const ids = pick === 'all' ? reg.models.map((m) => m.id) : pick.split(',').map((s) => s.trim());
  for (const id of ids) if (!reg.models.some((m) => m.id === id)) throw new Error('unknown model "' + id + '" (known: ' + reg.models.map((m) => m.id).join(', ') + ')');
  const tests = String(flag('tests', 'quick')); const refs = {}; for (const a of rest.filter((x) => x.startsWith('--ref-'))) { const [k, v] = a.slice(6).split('='); refs[k] = v; }
  const outBase = resolve(String(flag('out', join(HERE, 'out', change.id)))), workBase = join(os.tmpdir(), 'ddtv-bridge', change.id); mkdirSync(outBase, { recursive: true }); mkdirSync(workBase, { recursive: true });
  const results = [];
  for (const id of ids) { const m = reg.models.find((x) => x.id === id); console.log('== ' + m.name); const r = await runModel(m, change, { refs, workBase, outBase, tests, commit: !!flag('commit', false), keep: !!flag('keep', false) });
    const cur = vers[id]?.version || m.version; if (r.status === 'OK' || r.status === 'BUILT, CHECKS FAILED') r.version = { from: cur, to: bumpVersion(cur, change.bump || 'patch') };
    console.log('   ' + r.status + (r.error ? ' - ' + r.error : '') + (r.version ? '  ' + r.version.from + ' -> ' + r.version.to : '')); results.push(r);
    writeFileSync(join(outBase, id, 'result.json'), JSON.stringify(r, null, 2)); }
  report(change, results, outBase);
  // the version history is recorded only for models that built AND passed their checks, and only when not told otherwise
  if (!flag('no-record', false)) { let changed = false; for (const r of results) if (r.status === 'OK') { const v = vers[r.id] || { version: reg.models.find((m) => m.id === r.id).version, history: [] }; v.version = r.version.to; v.history.push({ change: change.id, title: change.title, version: r.version.to, date: new Date().toISOString().slice(0, 10), patchSha256: sha(readFileSync(join(outBase, r.id, 'change.patch'))) }); vers[r.id] = v; changed = true; } if (changed) writeFileSync(VERS, JSON.stringify(vers, null, 2) + '\n'); }
  console.log('\nhand-over: ' + join(outBase, 'index.html') + '\n           ' + join(outBase, 'REPORT.md'));
  process.exit(results.some((r) => r.status === 'FAILED') ? 1 : 0);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch((e) => { console.error('BRIDGE STOPPED: ' + e.message); process.exit(2); });
