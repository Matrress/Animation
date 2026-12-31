#!/usr/bin/env node
/* The English master of one product, read from the finished files that are live: node i18n/tools/extract.mjs <model> <input folder> [private folder]
   Input folder: product.json (the shop's own record, description included) and the program files its pointer names.
   Writes i18n/en/<model>.json: every piece a customer can read, once, with a fingerprint, the places it stands in and its context.
   With a private folder, it also reports per language what is current, stale or missing. */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
import { segments, literals, jsonStrings } from './segments.mjs'; import { ignored, suspicious } from './rules.mjs'; import { patched } from './patches.mjs';
export const id = (t) => crypto.createHash('sha256').update(t.replace(/\s+/g, ' ')).digest('hex').slice(0, 12);
export const pointerFiles = (html) => [...new Set([...html.matchAll(/data-ddtv-(?:tv|phone)="([^"]*)"/g)].flatMap((m) => m[1].split(' ')).filter(Boolean))];
export const part = (f) => (/-(tv|phone|assist-custom|assist)-/.exec(f) || [])[1] || f;

export function extract(dir) {
  const P = JSON.parse(fs.readFileSync(path.join(dir, 'product.json'), 'utf8')), M = new Map();
  const add = (t, where, ctx, drawn, sure) => { const v = t.replace(/\s+/g, ' ').trim(); if (ignored(v, where, drawn, sure)) { if (suspicious(v)) console.log('left out, please look: ' + v); return; } const k = id(v); if (!M.has(k)) M.set(k, { en: v, where: [], ctx }); const e = M.get(k); if (!e.where.includes(where)) e.where.push(where); };
  add(P.name, 'shop.name'); add(P.seoTitle, 'shop.seoTitle'); add(P.seoDescription, 'shop.seoDescription'); if (P.subtitle) add(P.subtitle, 'shop.subtitle'); if (P.ribbon && P.ribbon.text) add(P.ribbon.text, 'shop.ribbon');
  for (const o of P.options) { add(o.name, 'shop.option'); for (const c of o.choices || []) add(c.text, 'shop.choice', o.name); }
  for (const g of segments(P.description)) add(g.t, 'classic', '', g.drawn);
  for (const f of pointerFiles(P.description)) { const w = part(f), src = patched(fs.readFileSync(path.join(dir, f), 'utf8'), w);
    for (const o of literals(src).out) { if (o.json) for (const x of jsonStrings(JSON.parse(o.v))) for (const g of segments(x.v)) add(g.t, w, x.path.join('.'), g.drawn || x.path.includes('words')); else for (const g of segments(o.v, { fragment: true, word: o.word, spoken: o.spoken, at: o.at })) add(g.t, w, o.near.replace(/\s+/g, ' '), g.drawn, g.sure); } }
  return { P, M };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [, , model, dir, priv] = process.argv, ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), { P, M } = extract(dir), out = path.join(ROOT, 'en', model + '.json');
  let old = {}; try { old = JSON.parse(fs.readFileSync(out, 'utf8')).strings; } catch (e) { /* the first time */ }
  const strings = Object.fromEntries(M), added = Object.keys(strings).filter((k) => !old[k]), gone = Object.keys(old).filter((k) => !strings[k]);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify({ model, product: P.id, description: crypto.createHash('sha256').update(P.description).digest('hex'), files: pointerFiles(P.description), strings: Object.fromEntries(Object.entries(strings).map(([k, v]) => [k, { en: v.en, where: v.where }])) }, null, 1) + '\n');
  console.log(`${model}: ${M.size} pieces, ${[...M.values()].reduce((a, x) => a + x.en.split(/\s+/).length, 0)} words; new or changed ${added.length}, no longer used ${gone.length}`);
  if (priv) for (const l of fs.readdirSync(priv).filter((f) => /^[a-z]{2}\.json$/.test(f))) { const T = JSON.parse(fs.readFileSync(path.join(priv, l), 'utf8')), miss = Object.keys(strings).filter((k) => !T[k]); console.log(`  ${l.slice(0, 2)}: ${M.size - miss.length} of ${M.size}${miss.length ? ', to translate: ' + miss.slice(0, 5).map((k) => JSON.stringify(strings[k].en.slice(0, 50))).join(', ') : ', complete'}`); }
}
