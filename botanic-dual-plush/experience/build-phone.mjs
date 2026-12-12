#!/usr/bin/env node
/* BOTANIC DUAL PLUSH — the phone layer (Revision 01, C2: the phone Experience TV is mandatory).
   Derived from the published Botanic phone layer (source/botanic-phone-891b7570ade806417962.js) with asserted patches, like build.mjs:
   the host, the Ecwid binding (DDSync), the selection laws (DDRules), the dock, Add to Bag and checkout are inherited.
   Adapted: four steps (Size, Depth, Firmness mix, Covers), the three approved mixes with composition and recommended range
   (no weight or height input), Covers in two stages (fabric, then Cover Finish), the Dual Plush palette.
   Output: dist/botanic-dual-plush-phone-<20 hex>.js.  Usage: node build-phone.mjs */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import * as C from './src/content.mjs';
import { PALETTE, RGBA } from './src/palette.mjs';
import { DD_SAVE_SRC } from './src/price-help.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'source/botanic-phone-891b7570ade806417962.js');
const SRC_SHA = '891b7570ade806417962ba0ca8f334a13ee443e241671cf74c8ad4a1297b9a1c';
const NATIVE = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/native-options.json'), 'utf8'));
const VIEWS = fs.readFileSync(path.join(ROOT, 'src/phone.views.js'), 'utf8');
const THEME = fs.readFileSync(path.join(ROOT, 'src/phone.theme.css'), 'utf8');
const ANALYTICS = fs.readFileSync(path.join(ROOT, 'src/analytics.phone.js'), 'utf8');
const MODEL = 'botanic-dual-plush';
const fail = (m) => { console.error('PHONE BUILD STOPPED: ' + m); process.exit(1); };
let js = fs.readFileSync(SRC, 'utf8');
if (crypto.createHash('sha256').update(js).digest('hex') !== SRC_SHA) fail('the Botanic phone bundle is not the reviewed one');

/* the data the phone reads (window.DDDATA): the Dual Plush content, from the same source as the television */
const lines = js.split('\n');
const di = lines.findIndex((l) => l.startsWith('  window.DDDATA = {')); if (di < 0) fail('DDDATA not found');
const OLD = JSON.parse(lines[di].slice(lines[di].indexOf('{'), lines[di].lastIndexOf('}') + 1));
const depthOpt = NATIVE.options.find((o) => /^depth$/i.test(o.name)).choices;
const DATA = {
  product: { name: C.PRODUCT.name, intro: C.PRODUCT.intro }, images: [], keyFeatures: C.FEATURES,   // images: unused by the phone layer; no Original picture is carried over
  firmness: { notice: C.RANGE_NOTE, sub: C.FIRM_SUB },
  mixes: C.MIXES.map((m) => ({ k: ['light', 'safe', 'power'][m.i], mix: m.mix, mattress: m.mattress, topper: m.topper, range: m.range, desc: m.desc, mod: m.mod })),
  depths: C.DEPTHS.map((d) => { const n = depthOpt.find((c) => new RegExp('\\b' + d.cm + '\\s*cm').test(c.text)); if (!n) fail('no native depth ' + d.cm);
    return { cm: String(d.cm), mat: d.mat, top: d.top, name: /balanced/i.test(n.text) ? 'Balanced Plush' : 'Deep Plush Comfort', desc: d.mat + ' cm support mattress + ' + d.top + ' cm comfort topper.' }; }),
  covers: OLD.covers, finishes: C.FINISHES.map((f) => ({ name: f.name, tag: f.tag })), finishNote: C.FINISH_NOTE,
  mattressSvg: OLD.mattressSvg, depthSub: C.DEPTH_SUB, coverSub: C.COVER_SUB, coverFacts: { height: 'Zip-off · washable at 40°C' },
  why: { size: 'Every Dual Plush is made to your confirmed specification, not supplied from stock.', firmness: 'Each mix pairs a support mattress with a closely related comfort topper. The ranges are recommendations, not limits.', depth: C.DEPTH_SUB, cover: C.COVER_SUB, review: 'Every Botanic Dual Plush is prepared to order from your confirmed configuration: size, depth, firmness mix, covers and Cover Finish.' }, reviewFacts: C.REVIEW_FACTS, specialist: OLD.specialist, rangeNote: C.RANGE_NOTE,
  combined: 'Each mix is one system: a support mattress for anatomical support and a closely related comfort topper for adaptive comfort. Choose the mix that matches your body; the ranges are recommendations, not limits.'
};
lines[di] = '  window.DDDATA = ' + JSON.stringify(DATA) + ';';
js = lines.join('\n');

const recolour = (s) => { const P = Object.assign({}, PALETTE, { '#434239': '#4B4732', '#FBFBED': '#EFEDE2', '#646155': '#646245', '#DDD6C4': '#D7D5C4' });
  Object.entries(P).forEach(([a, b]) => { s = s.split(a).join(b).split(a.toLowerCase()).join(b); }); RGBA.forEach(([a, b]) => { s = s.split(a).join(b); }); return s; };
const ci = js.split('\n').findIndex((l) => l.startsWith('  window.__DDPHONE_CSS = "'));
{ const L = js.split('\n'); const l = L[ci]; const css = JSON.parse(l.slice(l.indexOf('"'), l.lastIndexOf('"') + 1)); L[ci] = '  window.__DDPHONE_CSS = ' + JSON.stringify(recolour(css) + '\n' + THEME) + ';'; js = L.join('\n'); }

const PATCHES = [
  ['header', '/* Botanic Experience: the phone layer for the Ecwid product page (tools/build-phone.mjs, 3ebf65ff93).', '/* Botanic Dual Plush Experience: the phone layer for the Ecwid product page (botanic-dual-plush/experience/build-phone.mjs, __DPVER__; derived from Botanic 3ebf65ff93).'],
  ['config', /version: "3ebf65ff93", products: \[876405767\]/, 'version: "__DPVER__", model: "' + MODEL + '", products: [' + NATIVE.product_id + ']'],
  ['rules', "var ORDER = [['size', 'Size'], ['firmness', 'Firmness'], ['depth', 'Depth'], ['cover', 'Cover']];\n  var ORDER_SHOP = [ORDER[0], ORDER[2], ORDER[1], ORDER[3]];   // Size, Depth, Firmness, Cover",
    "var ORDER = [['size', 'Size'], ['firmness', 'Firmness'], ['depth', 'Depth'], ['cover', 'Covers'], ['finish', 'Cover Finish']];\n  var ORDER_SHOP = [ORDER[0], ORDER[2], ORDER[1], ORDER[3], ORDER[4]];   // the shop's five options"],
  ['sync roles', "    { role: 'firmness', re: /firm/i },\n    { role: 'cover', re: /cover/i }", "    { role: 'firmness', re: /firm/i },\n    { role: 'finish', re: /cover\\s*finish/i },\n    { role: 'cover', re: /cover/i }"],
  ['steps', "var STEPS = ['size', 'firmness', 'depth', 'cover'], NAMES = { size: 'Size', firmness: 'Firmness', depth: 'Depth', cover: 'Cover' };", "var STEPS = ['size', 'depth', 'firmness', 'cover'], NAMES = { size: 'Size', firmness: 'Firmness', depth: 'Depth', cover: 'Covers' };"],
  ['mix key', "function fKey(l) { l = l.toUpperCase(); return /EXTRA FIRM/.test(l) ? 'xfirm' : /FIRM/.test(l) ? 'firm' : /MEDIUM/.test(l) ? 'medium' : /SOFT/.test(l) ? 'soft' : ''; }", "function fKey(l) { l = l.toUpperCase(); return /EXTRA/.test(l) ? 'power' : /SOFT/.test(l) ? 'light' : /FIRM/.test(l) ? 'safe' : ''; }   // the three approved mixes"],
  ['chosen', "  function chosen(r) { var o = S.native && S.native.options[r]; return o && o.chosen ? o : null; }", "  function opt(r) { var o = S.native && S.native.options[r]; return o && o.chosen ? o : null; }\n  function chosen(r) { return r === 'cover' ? (opt('cover') && opt('finish') ? opt('cover') : null) : opt(r); }   // Covers counts only with the fabric AND the Cover Finish"],
  ['label firmness', "    if (r === 'firmness') { var k = fKey(c.label); return k === 'xfirm' ? 'Extra Firm' : k.charAt(0).toUpperCase() + k.slice(1); }", "    if (r === 'firmness') { var mm = mixOf(fKey(c.label)); return mm ? mm.mix + ' · ' + mm.mattress + ' + ' + mm.topper : c.label; }"],
  ['label cover', "    var cv = D.covers.filter(function (x) { return x.key === cKey(c.label); })[0]; return cv ? cv.name : c.label;", "    var cv = D.covers.filter(function (x) { return x.key === cKey(c.label); })[0], fn = opt('finish'); return (cv ? cv.name : c.label) + (fn ? ' · ' + (/separate/i.test(fn.label) ? 'Separate Covers' : 'One Shared Cover') : '');"],
  ['starting', "(!chosen('depth') || dKey(chosen('depth').label) === '20'); }", "!chosen('depth'); }"],
  ['views', /  function scaleSvg\(recK, curK\) \{[\s\S]*?\n  var BODY = \{/, VIEWS + '  var BODY = {'],
  ['patchFirm', /  function patchFirm\(\) \{\n[\s\S]*?\n  \}\n  \/\* sliders/, '  /* sliders'],
  ['titles', "firmness: 'Choose <b>Your Firmness</b>', depth: 'Choose Your Depth', cover: 'Choose Your Cover',", "firmness: 'Choose <b>Your Firmness Mix</b>', depth: 'Choose Your Depth', cover: 'Choose Your Covers',"],
  ['base depth', '20 cm base depth', '23 cm base depth', 2],
  ['no £0', "var pv = contact ? 'Contact us' : (!size && !done() ? '—' : price);", "var pv = contact ? 'Contact us' : (!size ? '—' : price);   // the shop's £0 base is never shown as a price"],
  ['next', "var nxt = { size: 'Continue to <b>Firmness</b>', firmness: 'Continue to <b>Depth</b>', depth: 'Continue to <b>Cover</b>', cover: 'Review Your <b>Order</b>',", "var nxt = { size: 'Continue to <b>Depth</b>', depth: 'Continue to <b>Firmness</b>', firmness: 'Continue to <b>Covers</b>', cover: 'Review Your <b>Order</b>',"],
  ['cta', "'Configure Your Mattress') + '</button>';", "'Configure Your Dual Plush') + '</button>';"],
  ['dialog', 'aria-label="Configure your mattress">', 'aria-label="Configure your Botanic Dual Plush">'],
  ['top', "'<b class=\"fr\">Dunlop <strong>Firmness Regulations</strong></b>' : '<b>Divine DunlopDreams</b>'", "'<b class=\"fr\">Dual Plush <strong>Firmness Mix</strong></b>' : '<b>Botanic Dual Plush</b>'"],
  ['sel now', "['size', 'firmness', 'depth', 'cover'].forEach(function (k) { out[k] = o[k] && o[k].chosen", "['size', 'firmness', 'depth', 'cover', 'finish'].forEach(function (k) { out[k] = o[k] && o[k].chosen"],
  ['missing order', "var miss = DDRules.missing(selNow());", "var miss = DDRules.missing(selNow(), DDRules.ORDER_SHOP);"],
  ['ready text', "'Ready to order: all four choices are made'", "'Ready to order: every choice is made'"],
  ['host', '/* Botanic Experience: the phone layer\'s host on the Ecwid product page.', '/* Botanic Dual Plush Experience: the phone layer\'s host on the Ecwid product page (inherited unchanged from Botanic).'],
  /* Revision 10: a promotion is said in money and per cent, from the shop's own two prices */
  ['saving helpers', "  function done() { return STEPS.filter", DD_SAVE_SRC + "  function done() { return STEPS.filter"],
  ['saving value', "dsc = n.discount, contact =", "dsc = n.discount, sv = ddSave(n.price, n.compare), contact ="],
  ['saving caption', "'Discount included · Price from the shop'", "(sv ? 'You save ' + sv.amount + ' (' + sv.pct + '%) · Discount included' : 'Discount included · Price from the shop')"],
];
PATCHES.forEach(([name, find, repl, n]) => {
  const want = n || 1, got = typeof find === 'string' ? js.split(find).length - 1 : (js.match(new RegExp(find.source, 'g')) || []).length;
  if (got !== want) fail('patch "' + name + '": anchor found ' + got + ' times, expected ' + want);
  js = typeof find === 'string' ? js.split(find).join(repl) : js.replace(find, repl);
});
js = js.replace(/\s*$/, '\n') + ANALYTICS;
/* guards: no measurement field, no Original specification, no weight figure but the three recommended ranges */
if (/id="gw"|id="gh"|type="range"/.test(js)) fail('a body-measurement field is still in the phone layer');
const KG_OK = ['60 kg', '95 kg', '60–95 kg'];
const kg = (js.match(/\b\d{2,3}(?:[–-]\d{2,3})? ?kg\b/g) || []).filter((k) => !KG_OK.includes(k));
const orig = ['Balanced Comfort"', 'Three heights', '+2 cm total', 'Botanic Original 100%'].filter((t) => js.includes(t));
if (kg.length || orig.length) fail('Original specifications left in the phone layer: ' + kg.concat(orig).join(', '));
const ver = crypto.createHash('sha256').update(js).digest('hex').slice(0, 10);
js = js.split('__DPVER__').join(ver);
const fh = crypto.createHash('sha256').update(js).digest('hex').slice(0, 20);
const out = path.join(ROOT, 'dist', MODEL + '-phone-' + fh + '.js');
fs.readdirSync(path.join(ROOT, 'dist')).filter((f) => f.startsWith(MODEL + '-phone-')).forEach((f) => fs.unlinkSync(path.join(ROOT, 'dist', f)));
fs.writeFileSync(out, js);
const mf = path.join(ROOT, 'dist/build-manifest.json'), man = JSON.parse(fs.readFileSync(mf, 'utf8'));
man.phone = path.basename(out); man.phoneBytes = Buffer.byteLength(js); man.phoneSha256 = crypto.createHash('sha256').update(js).digest('hex'); man.phoneSource = { file: path.basename(SRC), sha256: SRC_SHA };
fs.writeFileSync(mf, JSON.stringify(man, null, 2) + '\n');
console.log('built ' + path.relative(ROOT, out) + ' (' + Math.round(Buffer.byteLength(js) / 1024) + ' KB)');
