// The model bridge, tested on two throw-away git repositories (no network, nothing of Botanic is touched):
// one change reaches the chosen models only; a bad anchor stops THAT model and the others still go on; the code comes back as a patch + files + SHA-256;
// the version moves only for models that built; an optional local commit lands on its own branch; the model's own branch is never changed.
import { mkdtempSync, writeFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { applyOp, bumpVersion } from '../bridge/bridge.mjs';
let pass = 0, bad = 0; const ok = (c, m, x) => { if (c) { pass++; console.log('PASS ' + m); } else { bad++; console.log('FAIL ' + m + (x ? ' ' + x : '')); } };
const here = dirname(fileURLToPath(import.meta.url)), BR = join(here, '..', 'bridge', 'bridge.mjs');
const sh = (cwd, ...a) => execFileSync('git', a, { cwd, encoding: 'utf8' }).trim();

// 1. operations: exact count
ok(applyOp('a b a', { op: 'replace', find: 'b', with: 'X' }, 't') === 'a X a', 'replace: one anchor');
let err = ''; try { applyOp('a b a', { op: 'replace', find: 'a', with: 'X' }, 't'); } catch (e) { err = e.message; } ok(/found 2 times, expected 1/.test(err), 'replace: two anchors where one was stated stops', err);
ok(applyOp('a b a', { op: 'replace', find: 'a', with: 'X', count: 2 }, 't') === 'X b X', 'replace: the stated count is honoured');
err = ''; try { applyOp('abc', { op: 'insert-after', find: 'zzz', text: 'Q' }, 't'); } catch (e) { err = e.message; } ok(/found 0 times/.test(err), 'insert-after: a missing anchor stops');
ok(bumpVersion('1.9.9', 'patch') === '1.9.10' && bumpVersion('1.9.9', 'minor') === '1.10.0' && bumpVersion('1.9.9', 'major') === '2.0.0', 'versions: patch, minor, major');

// 2. two fake models in two repositories
const tmp = mkdtempSync(join(tmpdir(), 'bridge-test-'));
const mk = (name, file, text, build) => { const r = join(tmp, name); mkdirSync(join(r, 'm'), { recursive: true }); writeFileSync(join(r, 'm', file), text); writeFileSync(join(r, 'm', 'build.sh'), build); sh(r, 'init', '-q', '-b', 'main'); sh(r, '-c', 'user.name=t', '-c', 'user.email=t@t', 'add', '-A'); sh(r, '-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-qm', 'base'); return r; };
const A = mk('a', 'page.html', '<h1>Alpha</h1><p class="note">old</p>', 'mkdir -p out && cp page.html out/page.html && echo built > out/ok.txt');
const B = mk('b', 'page.html', '<h1>Beta</h1><p>different text</p>', 'mkdir -p out && cp page.html out/page.html');
const reg = { models: [
  { id: 'alpha', name: 'Alpha', version: '1.0.0', repo: A, ref: 'main', root: 'm', build: ['bash build.sh'], tests: { quick: ['test -f out/ok.txt'] }, artifacts: ['out/**'], previews: [] },
  { id: 'beta', name: 'Beta', version: '2.3.0', repo: B, ref: 'main', root: 'm', build: ['bash build.sh'], tests: { quick: [] }, artifacts: ['out/**'], previews: [] }] };
const regF = join(tmp, 'models.json'), verF = join(tmp, 'versions.json'); writeFileSync(regF, JSON.stringify(reg)); writeFileSync(verF, '{}');
const change = { id: 'c1', title: 'Say it differently', bump: 'minor', ops: [
  { models: ['alpha'], file: 'page.html', op: 'replace', find: '<p class="note">old</p>', with: '<p class="note">new</p>' },
  { models: ['beta'], file: 'page.html', op: 'replace', find: '<p class="note">old</p>', with: '<p class="note">new</p>' }] };   // beta has no such anchor
const cf = join(tmp, 'c1.json'); writeFileSync(cf, JSON.stringify(change));
const env = { ...process.env, BRIDGE_REGISTRY: regF, BRIDGE_VERSIONS: verF };
const out = join(tmp, 'out1');
let r = ''; let code = 0; try { r = execFileSync('node', [BR, 'run', cf, '--models=all', '--out=' + out, '--tests=quick'], { env, encoding: 'utf8' }); } catch (e) { code = e.status; r = (e.stdout || '') + (e.stderr || ''); }
const res = (id) => JSON.parse(readFileSync(join(out, id, 'result.json'), 'utf8'));
ok(res('alpha').status === 'OK' && res('alpha').version.to === '1.1.0', 'alpha: built, checked, version 1.0.0 -> 1.1.0');
ok(res('beta').status === 'FAILED' && /found 0 times/.test(res('beta').error) && code === 1, 'beta: its own anchor is missing: it stops, and says so', res('beta').error);
ok(!existsSync(join(out, 'beta', 'build')), 'beta: nothing was built from a half-applied change');
ok(/<p class="note">new<\/p>/.test(readFileSync(join(out, 'alpha', 'build', 'out', 'page.html'), 'utf8')) && /^diff --git/m.test(readFileSync(join(out, 'alpha', 'change.patch'), 'utf8')) && /new/.test(readFileSync(join(out, 'alpha', 'code', 'm', 'page.html'), 'utf8')), 'alpha: the code comes back as a patch, the changed file and the built file');
ok(res('alpha').artifacts.every((a) => /^[0-9a-f]{64}$/.test(a.sha256)) && res('alpha').artifacts.length === 2, 'alpha: every built file has its SHA-256');
const vers = JSON.parse(readFileSync(verF, 'utf8')); ok(vers.alpha && vers.alpha.version === '1.1.0' && !vers.beta, 'the version history records alpha only');
ok(existsSync(join(out, 'index.html')) && /Alpha/.test(readFileSync(join(out, 'REPORT.md'), 'utf8')) && /FAILED/.test(readFileSync(join(out, 'REPORT.md'), 'utf8')), 'the hand-over page and the report are written');
ok(readFileSync(join(A, 'm', 'page.html'), 'utf8').includes('old') && sh(A, 'rev-list', '--count', 'main') === '1', "the model's own branch is untouched");

// 3. only the models named, and a local commit on its own branch
writeFileSync(verF, '{}'); const out2 = join(tmp, 'out2'); change.id = 'c2'; change.ops = [{ models: '*', file: 'page.html', op: 'append', text: '<!-- c2 -->' }]; writeFileSync(cf, JSON.stringify(change));
execFileSync('node', [BR, 'run', cf, '--models=beta', '--out=' + out2, '--tests=none', '--commit', '--no-record'], { env, encoding: 'utf8' });
ok(!existsSync(join(out2, 'alpha')) && res2().status === 'OK', 'only the named model runs');
function res2() { return JSON.parse(readFileSync(join(out2, 'beta', 'result.json'), 'utf8')); }
ok(res2().branch === 'bridge/c2/beta' && sh(B, 'rev-parse', '--verify', 'bridge/c2/beta').length === 40 && sh(B, 'rev-list', '--count', 'main') === '1', 'a local commit lands on bridge/c2/beta, main is unchanged, nothing is pushed');
ok(JSON.parse(readFileSync(verF, 'utf8')).beta === undefined, '--no-record leaves the version history alone');
console.log('\n' + pass + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
