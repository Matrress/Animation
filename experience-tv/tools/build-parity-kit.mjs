#!/usr/bin/env node
// Prepares (does NOT publish, does NOT apply) the install kit of the new Botanic build for the TEST product 876405767:
//   dist/parity-kit/ddtv/botanic-tv-<20 hex>.js, botanic-phone-<20 hex>.js   content-named files for the media host (the DDTV publisher takes them)
//   dist/parity-kit/description-with-pointer.html                              the live Standard Module description with the pointer line first
//   dist/parity-kit/pointer.html, MANIFEST.md                                  the pointer, sizes, hashes, the pictures the files point to
// Inputs (build first): dist/experience-next (build-phone.mjs + build-experience.mjs --out=dist/experience-next), dist/standard-next (build-standard-live.mjs).
// Nothing in dist/experience (the published set) is touched.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fail = (m) => { console.error('KIT STOPPED: ' + m); process.exit(1); };
const out = join(root, 'dist', 'parity-kit'); mkdirSync(join(out, 'ddtv'), { recursive: true });
const rd = (p) => { if (!existsSync(p)) fail('missing ' + p + ' (build it first)'); return readFileSync(p); };
const tv = rd(join(root, 'dist/experience-next/botanic-tv.js')), ph = rd(join(root, 'dist/experience-next/botanic-phone.js')), desc = rd(join(root, 'dist/standard-next/botanic-standard-live.html')).toString('utf8');
const sha = (b) => createHash('sha256').update(b).digest('hex');
const tvName = 'botanic-tv-' + sha(tv).slice(0, 20) + '.js', phName = 'botanic-phone-' + sha(ph).slice(0, 20) + '.js';
const NAME = /^[a-z][a-z0-9-]{0,45}-[0-9a-f]{20}\.js$/; if (!NAME.test(tvName) || !NAME.test(phName)) fail('a file name does not satisfy the loader rule');
writeFileSync(join(out, 'ddtv', tvName), tv); writeFileSync(join(out, 'ddtv', phName), ph);
const pointer = '<div id="ddtv-pointer" hidden data-ddtv-v="1" data-ddtv-model="botanic" data-ddtv-channel="test" data-ddtv-product="876405767" data-ddtv-tv="' + tvName + '" data-ddtv-phone="' + phName + '"></div>';
if (/<script/i.test(desc)) fail('the description contains a script');
const full = pointer + '\n' + desc; if (full.length > 100000) fail('the description is over 100 000 characters');
writeFileSync(join(out, 'pointer.html'), pointer + '\n'); writeFileSync(join(out, 'description-with-pointer.html'), full);
const pics = [...new Set((full + tv.toString() + ph.toString()).match(/https:\/\/media\.divinedunlop\.com\/[A-Za-z0-9._\/%-]+?\.(?:webp|png|jpe?g|svg|mp4|js)(?![A-Za-z0-9])/g) || [])].sort();
writeFileSync(join(out, 'pictures.txt'), pics.join('\n') + '\n');
writeFileSync(join(out, 'MANIFEST.md'), `# Botanic install kit (prepared, not published, not applied)\n\nFor the TEST product 876405767 only.\n\n| file | bytes | sha256 |\n|---|---|---|\n| ddtv/${tvName} | ${tv.length} | ${sha(tv)} |\n| ddtv/${phName} | ${ph.length} | ${sha(ph)} |\n| description-with-pointer.html | ${Buffer.byteLength(full)} (${full.length} characters) | ${sha(full)} |\n\nPointer:\n\n\`${pointer}\`\n\nMedia files these files point to (${pics.length}), listed in pictures.txt; check each answers 200 before the pointer is applied.\n`);
console.log('kit: ' + out + '\n  ' + tvName + ' ' + tv.length + ' B\n  ' + phName + ' ' + ph.length + ' B\n  description ' + full.length + ' characters\n  ' + pics.length + ' media addresses');
