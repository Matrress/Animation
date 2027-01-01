#!/usr/bin/env node
/* A collection page's description in any language, from the English one, with the same pieces and the same dictionary as the products.
     node i18n/tools/category.mjs <english.html> <translations.json> <lang> <out.html> [context.json]
   Links to pages of the shop go to the same page in that language. A piece without a translation stays English,
   is listed in <out>.missing.json (fingerprint -> English) and the command ends with code 2: a release needs none. */
import fs from 'node:fs';
import { segments } from './segments.mjs';
import { id } from './extract.mjs';

const [, , from, dict, lang, out, fix] = process.argv;
if (!/^[a-z]{2}$/.test(lang || '') || lang === 'en') throw new Error('language?');
const src = fs.readFileSync(from, 'utf8'), T = JSON.parse(fs.readFileSync(dict, 'utf8')), miss = {};
const F = fix ? JSON.parse(fs.readFileSync(fix, 'utf8')) : {}; /* {English: translation} where the same English word means something else on these pages */
const KEEP = /^(Botanic|Bio Comfort|Ambient|Dunlop|Premium|Bio Support|Divine DunlopDreams)( Dual Plush| Dual)?$/; /* model and brand names are names */
let html = '', at = 0, count = 0;
for (const g of segments(src)) {
  const t = g.t.replace(/\s+/g, ' ').trim(), k = id(t);
  let v = F[t] ?? T[k];
  if (v == null && KEEP.test(t)) v = t;
  if (v == null) { miss[k] = t; v = g.t; }
  count++; html += src.slice(at, g.s) + v; at = g.e;
}
html += src.slice(at);
html = html.replace(/(href=")(https?:\/\/(?:www\.)?divinedunlop\.com)\/(?![a-z]{2}\/)/g, `$1$2/${lang}/`);
fs.writeFileSync(out, html);
fs.writeFileSync(out + '.missing.json', JSON.stringify(miss, null, 1));
console.log(`${lang}: ${count} pieces, without translation ${Object.keys(miss).length}`);
process.exit(Object.keys(miss).length ? 2 : 0);
