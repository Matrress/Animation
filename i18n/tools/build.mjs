#!/usr/bin/env node
/* One product in one language, from the same finished English files: node i18n/tools/build.mjs <input folder> <translations.json | --pseudo> <lang> <output folder>
   Nothing is programmed twice. The program is the English one; only its words are replaced, piece by piece, by their fingerprint. A piece without
   a current translation stays English and is counted (a release needs zero). Out come: the program files under names of their own, the description
   with its pointer, the shop's fields (name, SEO, options) and product.json as the shop would show it in that language, for the preview.
   The shop's option names and choices arrive translated on the page. Every test the program makes on them reads the English word again, through
   one small dictionary (__ddEn) made from the very texts that go to the shop, so size, depth, firmness and cover are recognised in every language. */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { parse } from 'acorn'; import { fullAncestor } from 'acorn-walk';
import { segments, literals, jsonStrings } from './segments.mjs'; import { ignored, KEYFN, SHOPTEST, NOTSHOP } from './rules.mjs'; import { extract, id, pointerFiles, part } from './extract.mjs'; import { fault } from './check.mjs'; import { patched, unmark } from './patches.mjs';
import { localLinks } from './links.mjs';

const [, , dir, from, lang, out] = process.argv, sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
if (!/^(sv|it|de|da|no|fi|fr|es|nl|pl|el|pt|cs|xx)$/.test(lang || '')) throw new Error('language?');
const { P, M } = extract(dir), pseudo = from === '--pseudo', T = pseudo ? null : JSON.parse(fs.readFileSync(from, 'utf8'));
const A = { a: 'å', e: 'é', i: 'ï', o: 'ö', u: 'ü', c: 'ç', n: 'ñ', y: 'ý', A: 'Å', E: 'É', I: 'Ï', O: 'Ö', U: 'Ü', C: 'Ç' };
const fake = (t) => t.replace(/(<[^>]*>|&[a-z0-9#]+;)|([A-Za-z]+)/gi, (m, tag, w) => tag || (/^(cm|kg|mm|st|ILD|OEKO|TEX|ISO)$/.test(w) ? w : w.replace(/[aeioucnyAEIOUC]/g, (c) => A[c]) + (w.length > 3 ? 'ëx'.slice(0, Math.round(w.length * 0.3)) : '')));
const miss = new Map(), used = new Map(), seen = new Set(), bad = new Map();
const norm = (t) => t.replace(/\s+/g, ' ').trim();
function tr(t, where, drawn, sure) { const v = norm(t); if (ignored(v, where, drawn, sure)) return t; const k = id(v); seen.add(k); if (pseudo) { const r = fake(v); used.set(r, v); return r; }
  if (T[k] == null) { if (!M.has(k)) throw new Error('not in the master: ' + v); miss.set(k, v); return t; }
  const f = fault(v, T[k]); if (f) bad.set(k, f + ' | ' + v.slice(0, 70)); used.set(T[k], v); return T[k]; }
function put(x, where, opt, drawn) { const S = segments(x, opt); let r = '', at = 0; for (const g of S) { r += x.slice(at, g.s) + tr(g.t, where, g.drawn || drawn, g.sure); at = g.e; } return r + x.slice(at); }

/* a longer word on a photograph keeps its letter spacing and ends where the English word ended, so it stays on the mattress */
const wider = (a, b, d) => { if (b.length <= a.length) return {}; const n = Math.round(d.len * b.length / a.length * 0.9), g = d.mid ? 0 : n - d.len, r = (d.a || 0) * Math.PI / 180, k = d.end ? 0 : 1; return { len: n, x: Math.round(d.x - k * g * Math.cos(r)), y: Math.round(d.y - k * g * Math.sin(r)) }; };
const photo = (h) => h.replace(/(<text style="transform:translate\()([\d.]+)px,([\d.]+)(px\) rotate\()([-\d.]+)(deg\)[^>]*?text-anchor=")(\w+)("[^>]*?textLength=")(\d+)("[^>]*>)([A-Z ]+)(<\/text>)/g, (m, p1, x, y, p2, a, p3, an, p4, len, p5, w, p6) => { const t = tr(w, 'classic', true), d = { x: +x, y: +y, a: +a, len: +len, mid: an === 'middle', end: an === 'end' }, q = { ...d, ...wider(w, t, d) }; return p1 + q.x + 'px,' + q.y + p2 + a + p3 + an + p4 + q.len + p5 + w + p6; });

/* ---------- the shop's own fields ---------- */
const options = P.options.map((o) => ({ ...o, nameTranslated: { ...o.nameTranslated, [lang]: tr(o.name, 'shop.option') }, choices: (o.choices || []).map((c) => ({ ...c, textTranslated: { ...c.textTranslated, [lang]: tr(c.text, 'shop.choice') } })) }));
const back = {}; const key = (t) => norm(t).toUpperCase();
options.forEach((o) => { const all = [[o.nameTranslated[lang], o.name], ...o.choices.map((c) => [c.textTranslated[lang], c.text])]; for (const [l, e] of all) { if (back[key(l)] && back[key(l)] !== e) throw new Error('two texts of the shop read the same in ' + lang + ': ' + l); back[key(l)] = e; } });

/* ---------- the program ---------- */
const shim = (map) => `(function(w,d){if(w.__ddEn)return;var M=${JSON.stringify(map)};function n(t){return String(t).replace(/\\s+/g,' ').replace(/^ | $/g,'')}
function up(t){return n(t).toUpperCase()}
/* the shop's own words (its button, its "please choose") are known by their place on the page, so no word of Ecwid is guessed here */
/* the English word comes back in the case it was asked in: some tests lower or raise the text first */
function c(t,e){return t===String(t).toLowerCase()?e.toLowerCase():t===String(t).toUpperCase()?e.toUpperCase():e}
w.__ddEn=function(t){if(t==null||t==='')return t;var k=up(t),e=M[k]||M[k.replace(/\\s*\\(\\s*[+\\-\\u2212][^()]*\\)$/,'')],i,q,b;if(e)return c(t,e);
/* a program may cut a choice short ("Junior Size: 70 x 160" to "Junior"): the choice that begins with these very words answers for it */
if(k.length>3)for(i in M)if(i.length>k.length&&i.indexOf(k)===0&&/[\\s:,.(-]/.test(i.charAt(k.length))&&/\\d/.test(i))return c(t,M[i]);
q=d.querySelectorAll('.details-product-option select');for(i=0;i<q.length;i++)if((b=q[i].options[0])&&!M[up(b.textContent).replace(/\\s*\\(\\s*[+\\-\\u2212][^()]*\\)$/,'')]&&up(b.textContent)===k)return c(t,'Please choose');
q=d.querySelectorAll('.details-product-purchase__add-to-bag button,button.details-product-purchase__add-to-bag');for(i=0;i<q.length;i++)if(up(q[i].textContent)===k)return c(t,'Add to Bag');return t}})(window,document);\n`;
function program(f) {
  const where = part(f); let src = patched(fs.readFileSync(path.join(dir, f), 'utf8'), where, lang);
  const edits = [], tests = [];
  const { ast, out: L } = literals(src);
  const fn = new Map(); fullAncestor(ast, (n, _s, anc) => { if (n.type === 'Literal') { const F = [...anc].reverse().find((x) => /Function/.test(x.type)); fn.set(n.start, F && F.id ? F.id.name : ''); }
    if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && /^(test|exec)$/.test(n.callee.property.name || '') && n.arguments.length === 1) { const o = n.callee.object, re = o.regex && o.regex.pattern;
      if (re ? SHOPTEST.test(re) && !NOTSHOP.test(re) : true) { if (re) tests.push(new RegExp(re, o.regex.flags)); edits.push([n.arguments[0].start, n.arguments[0].start, '__ddEn('], [n.arguments[0].end, n.arguments[0].end, ')']); } } });
  for (const o of L) { if (KEYFN.test(fn.get(o.n.start) || '')) continue; let v;
    if (o.json) { const J = JSON.parse(o.v); for (const x of jsonStrings(J)) { let c = J; for (const p of x.path.slice(0, -1)) c = c[p]; const w = put(x.v, where, undefined, x.path.includes('words')); c[x.path.at(-1)] = w;
      if (c.len && x.path.at(-1) === 't') Object.assign(c, wider(x.v, w, c)); } v = JSON.stringify(J); } else v = put(o.v, where, { fragment: true, word: o.word, spoken: o.spoken, at: o.at });
    if (v !== o.v) edits.push([o.n.start, o.n.end, JSON.stringify(v).replace(/\u2028|\u2029/g, '')]); }
  edits.sort((a, b) => b[0] - a[0] || b[1] - a[1]); for (const [s, e, t] of edits) src = src.slice(0, s) + t + src.slice(e);
  return { f, src: unmark(src), tests };
}
const files = pointerFiles(P.description).map(program), map = { ...back };
/* our own short words that the program looks for on its own buttons */
const T_ = files.flatMap((x) => x.tests); for (const [l, e] of used) if (!map[key(l)] && T_.some((r) => { r.lastIndex = 0; return (e.length < 60 || r.source === 'Synchroniser') && r.test(e); })) map[key(l)] = e;
if (bad.size) { console.error(`${lang}: ${bad.size} pieces refused\n` + [...bad].map(([k, f]) => k + ' ' + f).join('\n')); process.exit(1); }
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
let desc = put(photo(P.description), 'classic'); const names = {};
for (const x of files) { const body = localLinks(shim(map) + x.src, lang); parse(body, { ecmaVersion: 2022 }); const stem = x.f.replace(/(-[0-9a-f]{20})+\.js$/, ''), n = `${stem}-${lang}-${sha(body).slice(0, 20)}.js`; fs.writeFileSync(path.join(out, n), body); names[x.f] = n; desc = desc.split(x.f).join(n); }
const f = { name: tr(P.name, 'shop.name'), seoTitle: tr(P.seoTitle, 'shop.seoTitle'), seoDescription: tr(P.seoDescription, 'shop.seoDescription') };
/* the ribbon has no language field in the bridge: it is translated for the preview and reported, and is set by hand in Ecwid */
const ribbon = P.ribbon && P.ribbon.text ? { ribbon: { ...P.ribbon, text: tr(P.ribbon.text, 'shop.ribbon') } } : {};
const merge = (n, v) => ({ [n + 'Translated']: { ...(P[n + 'Translated'] || { en: P[n] }), [lang]: v } });
fs.writeFileSync(path.join(out, 'fields.json'), JSON.stringify({ ...merge('name', f.name), ...merge('seoTitle', f.seoTitle), ...merge('seoDescription', f.seoDescription), options }, null, 1));
fs.writeFileSync(path.join(out, 'description.html'), localLinks(desc, lang));
fs.writeFileSync(path.join(out, 'product.json'), JSON.stringify({ ...P, ...f, ...ribbon, description: desc, options: options.map((o) => ({ ...o, name: o.nameTranslated[lang], choices: o.choices.map((c) => ({ ...c, text: c.textTranslated[lang] })) })) }));
const idle = [...M.keys()].filter((k) => !seen.has(k)); if (idle.length) console.log('never shown: ' + idle.map((k) => k + ' ' + M.get(k).en.slice(0, 60)).join(' | '));
const report = { product: P.id, lang, from: sha(P.description), pieces: M.size, english: miss.size, ribbonByHand: ribbon.ribbon ? ribbon.ribbon.text : null, files: names, description: { sha256: sha(desc), characters: desc.length }, dictionary: Object.keys(map).length };
fs.writeFileSync(path.join(out, 'pieces.json'), JSON.stringify(Object.fromEntries([...seen].map((k) => [k, (M.get(k) || {}).en ?? miss.get(k) ?? ''])), null, 1));   // every piece this model shows
fs.writeFileSync(path.join(out, 'missing.json'), JSON.stringify(Object.fromEntries(miss), null, 1));   // what the language lacks: { fingerprint: English }
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 1)); console.log(`${lang}: ${seen.size - miss.size} of ${seen.size} pieces translated, ${miss.size} still English; description ${desc.length} characters; ${Object.keys(names).length} files`);
