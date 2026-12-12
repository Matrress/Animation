#!/usr/bin/env node
/* Revision 15: the three ready-to-paste product descriptions, each with its pointer extended by the assist file for its model.
   The bodies are the Revision 14 files unchanged; only the pointer's tv and phone lists gain the assist file.   Usage: node make-paste-rev15.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist/assist-manifest.json'), 'utf8'));
const TV = fs.readdirSync(path.join(ROOT, 'dist')).find((f) => /^botanic-dual-plush-tv-[0-9a-f]{20}\.js$/.test(f));   // the current television file (the size-tree change made a new one)
const asset = (prefix) => M.files.find((f) => f.startsWith(prefix + '-assist-')) || (() => { throw new Error('no assist file for ' + prefix); })();
const JOBS = [
  ['ecwid/PASTE-775209252-REV14-LIVE.html', 'ecwid/PASTE-775209252-REV15-LIVE.html', 'botanic-dual-plush'],
  ['ecwid/PASTE-881185369-REV14-ONE-BLOCK.html', 'ecwid/PASTE-881185369-REV15-ONE-BLOCK.html', 'botanic-dual-plush'],
  ['ecwid/BOTANIC-831592302-ORIGINAL-LIVE.html', 'ecwid/BOTANIC-831592302-REV15-ORIGINAL-LIVE.html', 'botanic'],
];
for (const [from, to, model] of JOBS) {
  let h = fs.readFileSync(path.join(ROOT, from), 'utf8');
  const a = asset(model === 'botanic' ? 'botanic' : 'botanic-dual-plush');
  const re = /(<div id="ddtv-pointer"[^>]*?)data-ddtv-tv="([^"]+)" data-ddtv-phone="([^"]+)"/;
  const m = re.exec(h); if (!m) throw new Error('pointer not found in ' + from);
  const strip = (s) => s.split(' ').filter((n) => !/-assist-[0-9a-f]{20}\.js$/.test(n)).join(' ');   // idempotent: a rerun replaces the old assist name
  h = h.replace(re, (_, pre, tv, ph) => `${pre}data-ddtv-tv="${(model === 'botanic' ? strip(tv) : strip(tv).replace(/botanic-dual-plush-tv-[0-9a-f]{20}\.js/, TV))} ${a}" data-ddtv-phone="${strip(ph)} ${a}"`);
  if ((h.match(/id="ddtv-pointer"/g) || []).length !== 1) throw new Error('exactly one pointer expected in ' + to);
  fs.writeFileSync(path.join(ROOT, to), h);
  console.log(to + ' (' + Buffer.byteLength(h) + ' bytes) -> ' + a);
}
