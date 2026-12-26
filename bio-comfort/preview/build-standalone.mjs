#!/usr/bin/env node
/* PREVIEW ONLY: one self-contained HTML file per model (the preview of build-preview.mjs with the bundle, the simulator and every
   picture inside the file), for the owner to open without a server. The bundle is the real one from dist/, byte for byte except
   that its picture addresses point into the file. Simulated shop: no order, no payment, nothing sent anywhere.
   Usage: node bio-comfort/preview/build-standalone.mjs <out-dir> [model ...] */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(process.argv[2]);
const models = process.argv.slice(3).length ? process.argv.slice(3) : ['bio-comfort', 'bio-comfort-dual-plush'];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bio-standalone-'));
execFileSync('node', [path.join(HERE, 'build-preview.mjs'), tmp, ...models], { stdio: 'inherit' });
fs.mkdirSync(OUT, { recursive: true });
for (const key of models) {
  const dir = path.join(tmp, key);
  const uri = (f) => 'data:image/webp;base64,' + fs.readFileSync(path.join(dir, f)).toString('base64');
  let tv = fs.readFileSync(path.join(dir, 'tv.js'), 'utf8');
  tv = tv.replace(/__BASE__([a-z0-9-]+\.webp)/g, (m, f) => uri(f));
  let html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  html = html.replace(/(["'(])([a-z0-9-]+-[0-9a-f]{16}\.webp)/g, (m, q, f) => fs.existsSync(path.join(dir, f)) ? q + uri(f) : m);
  const sim = fs.readFileSync(path.join(dir, 'sim.js'), 'utf8');
  const boot = '<script>(function(){var b=atob(' + JSON.stringify(Buffer.from(tv, 'utf8').toString('base64')) + '),u=new Uint8Array(b.length);' +
    'for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);window.__SIM.tv=URL.createObjectURL(new Blob([u],{type:"text/javascript"}));})();</script>\n';
  html = html.replace('<script src="sim.js"></script>', () => boot + '<script>' + sim.replace(/<\/script/gi, '<\\/script') + '</script>');
  const out = path.join(OUT, key + '-preview.html');
  fs.writeFileSync(out, html);
  console.log('standalone ' + key + ': ' + out + ' (' + Math.round(fs.statSync(out).size / 1024) + ' KB)');
}
fs.rmSync(tmp, { recursive: true, force: true });
