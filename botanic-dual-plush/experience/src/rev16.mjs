/* Revision 16 (owner, 12 Dec 2026, after the approved Experience TV design proposal), one source for both models:
   1. 7-Zone leaves the Explore row and becomes a coloured part of Support (its film and its three parts stay whole).
   2. In its place in the Explore row: "What to Expect": the comfort to expect, the first contact and the support
      (the Comfort topic's "What to expect" part) and the first ten days. They move; nothing is written twice.
   3. Covers (owner, 12 Dec, second word): the four fabrics as cubes made of the real fabric photographs ("the textures in cubism"),
      baked by tools/make-cover-cubes.py into plain pictures (every browser, Safari included, shows the same thing).
   4. Owner, 12 Dec: the presentation starts with the television (the Compact Module); the Standard Module is the second choice.
   applyRev16(js, model) works on a finished television bundle (Botanic Original or Botanic Dual Plush). Every anchor must be
   found exactly the stated number of times, or the build stops. */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

/* the four fabric cubes, named as the media host names them: <name>-<first 20 of SHA-256>.webp */
const CUBE_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'cover-cubes');
export const CUBE_FILES = { cotton: 'organic-cotton', wool: 'cotton-wool', aloe: 'aloe-vera', cashmere: 'cashmere-silver' };
export function cubeUrls() {
  const o = {};
  for (const [key, name] of Object.entries(CUBE_FILES)) {
    const f = path.join(CUBE_DIR, 'cover-cube-' + name + '.webp');
    if (!fs.existsSync(f)) throw new Error('rev16: missing ' + f + ' (run tools/make-cover-cubes.py)');
    const h = crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 20);
    o[key] = 'https://media.divinedunlop.com/ddtv/cover-cube-' + name + '-' + h + '.webp';
  }
  return o;
}

const CSS16 = `
.ch[data-ch=expect]{}
.tbr .pn.zsub{margin-top:12px;display:flex;align-items:center;gap:10px;background:var(--zc,#939846);color:#FEFEF6;border:2px solid #2E3633;box-shadow:0 0 0 3px rgba(178,204,46,.55);font-weight:700}
.tbr .pn.zsub .lt{background:#FEFEF6;color:#2E3633;border-color:#FEFEF6}
.tbr .pn.zsub .zt{display:flex;flex-direction:column;line-height:1.15;text-align:left;flex:1}
.tbr .pn.zsub .zt small{font-size:11.5px;font-weight:600;opacity:.92;letter-spacing:.02em;margin-top:2px}
.tbr .pn.zsub .za{font-size:18px;line-height:1}
.tbr .pn.zsub:hover,.tbr .pn.zsub:focus-visible{background:#2E3633;color:#FEFEF6;box-shadow:0 0 0 3px #B2CC2E}
.tbr .pn.zback{margin-top:12px;font-weight:700;border-style:dashed}
.tree .tp .zof{display:block;font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.8}
.x16film{margin:0 0 14px}
.x16film .mini.fpan{width:100%;max-width:none;margin:0}
.x16film .mini.fpan .vid{aspect-ratio:21/8;max-height:240px}
.cv:has(.cube4){grid-template-columns:minmax(0,1.7fr) minmax(0,1fr)}
.cv:has(.info .cln){grid-template-columns:minmax(0,1fr)}
.cv .info:has(.cln){display:none}
.cv .tiles.cube4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.cv .tiles.cube4 .tile{aspect-ratio:auto;display:flex;flex-direction:column;background:#FEFEF6;border:1.5px solid var(--line);border-radius:16px;overflow:hidden;padding:0}
.cv .tiles.cube4 .tile .pic.cube{position:relative;inset:auto;height:auto;flex:none;background:linear-gradient(180deg,#F3F2E2,#FBFBED);padding:8px 8px 0}
.cv .tiles.cube4 .tile .pic.cube img{display:block;width:100%;height:auto;max-width:none}
.cv .tiles.cube4 .tile .cap{position:static;background:none;color:#2E3633;padding:8px 12px 0;font-size:15.5px}
.cv .tiles.cube4 .tile[aria-pressed=true] .cap{background:none;color:#2E3633}
.cv .tiles.cube4 .tile .cbt{display:flex;justify-content:space-between;gap:8px;align-items:baseline;padding:2px 12px 10px;font-size:13px;color:#646155;line-height:1.3}
.cv .tiles.cube4 .tile .cbt b{font-weight:700;color:#566901;white-space:nowrap}
.cv .tiles.cube4 .tile[aria-pressed=true]{border-color:#566901;box-shadow:0 0 0 2px #B2CC2E}
`;

/* ---- the fabric block (generated inside the bundle, per cover) ---- */
const CUBE_FN = (cubes) => `
  var CUBES = ${JSON.stringify(cubes)};   // Revision 16b: the four fabric cubes on the media host
  function cubeImg(x) {   // Revision 16b: the fabric itself as a cube (baked picture, see tools/make-cover-cubes.py)
    var u = CUBES[x.key]; if (!u) return '';
    return '<img src="' + u + '" alt="' + esc(x.name) + ': the fabric of the cover as a cube" width="760" height="560" loading="lazy" decoding="async">';
  }
  function subLink(cur) {   // Revision 16: a topic that lives inside another (7-Zone inside Support) is reached from its parent's tree
    var h = CH.filter(function (c) { return c.under === cur.id; }).map(function (s) { var p0 = vis(s)[0];
      return '<button class="pn zsub" style="--zc:' + (TC[s.id] || '#939846') + '" data-goto="' + s.id + '/' + p0.id + '"><span class="lt">' + esc(s.mark || '•') + '</span><span class="zt">' + esc(s.label) + '<small>' + esc(s.subline || 'Opens its own parts') + '</small></span><span class="za" aria-hidden="true">&#8594;</span></button>'; }).join('');
    if (cur.under) { var up = chap(cur.under), u0 = vis(up)[0]; h = '<button class="pn zback" data-goto="' + up.id + '/' + u0.id + '"><span class="lt">&#8592;</span>Back to ' + esc(up.label) + '</button>'; }
    return h;
  }
`;

function once(js, anchor, repl, label, n = 1) {
  const parts = js.split(anchor);
  if (parts.length - 1 !== n) throw new Error(`rev16: anchor "${label}" found ${parts.length - 1} times, expected ${n}`);
  return parts.join(repl);
}

function rewriteData(js, model) {
  const lines = js.split('\n');
  const i = lines.findIndex((l) => /^\s*var DATA = ".*";\s*$/.test(l));
  if (i < 0) throw new Error('rev16: DATA line not found');
  const ind = lines[i].match(/^\s*/)[0];
  const D = JSON.parse(JSON.parse(lines[i].replace(/^\s*var DATA = /, '').replace(/;\s*$/, '')));
  const CH = D.chapters, byId = (id) => CH.find((c) => c.id === id);
  const comfort = byId('comfort'), zones = byId('zones'), support = byId('support');
  if (!comfort || !zones || !support) throw new Error('rev16: comfort, zones or support missing');
  if (byId('expect')) throw new Error('rev16: already applied');
  const take = (id) => { const k = comfort.panels.findIndex((p) => p.id === id); if (k < 0) throw new Error('rev16: comfort/' + id + ' missing'); return comfort.panels.splice(k, 1)[0]; };
  const expectP = take('expect'), firstP = take('first');
  if (expectP.kind === 'dpf' && !expectP.film) expectP.film = 'expect';   // Dual Plush parts show their film on top
  const expect = { id: 'expect', label: 'What to Expect', head: comfort.head, media: 'First contact: the latex answers', panels: [expectP, firstP] };
  comfort.head = null;
  /* 7-Zone: same chapter, same parts, same film; it now hangs under Support and sits right after it in the reading order */
  zones.under = 'support'; zones.mark = '7'; zones.subline = 'Spinal alignment · film';
  const zi = CH.indexOf(zones); CH.splice(zi, 1, expect);
  CH.splice(CH.indexOf(support) + 1, 0, zones);
  /* the film of the new topic: the latex answering a touch (the elasticity film); the curated layouts and pictures follow their parts */
  if (!D.videos || !D.videos.adaptation) throw new Error('rev16: elasticity film missing');
  D.videos.expect = D.videos.adaptation;
  for (const k of ['expect', 'first']) if (D.curated && D.curated['comfort/' + k]) { D.curated['expect/' + k] = D.curated['comfort/' + k]; delete D.curated['comfort/' + k]; }
  (D.gallery || []).forEach((g) => {
    if (g.key === 'comfort') g.also = (g.also || []).concat(['expect', 'expect/expect', 'expect/first']);
    g.also = (g.also || []).map((a) => (a === 'comfort/expect' ? 'expect/expect' : a === 'comfort/first' ? 'expect/first' : a));
    if (g.also.includes('comfort') && !g.also.includes('expect')) g.also.push('expect');
  });
  lines[i] = ind + 'var DATA = ' + JSON.stringify(JSON.stringify(D)) + ';';
  return { js: lines.join('\n'), D };
}

export function applyRev16(js, model) {
  let { js: out } = rewriteData(js, model);
  /* the topic colour of the new topic: the place it takes */
  out = out.replace(/^(\s*var TC = \{[^\n]*\};[^\n]*)$/m, (m) => m + '\n  TC.expect = TC.expect || TC.zones;');
  out = out.replace(/^(\s*var FT = \{[^\n]*\};[^\n]*)$/m, (m) => m + "\n  FT.expect = FT.expect || ['First contact: the latex answers', 'The latex meets your body and answers at once.'];");
  if (!out.includes('FT.expect = FT.expect')) throw new Error('rev16: FT line not found');
  if (!/TC\.expect = TC\.expect \|\| TC\.zones;/.test(out)) throw new Error('rev16: TC line not found');
  /* the Explore row: a topic that lives inside another is not a button of its own; its parent stays lit while it is open */
  if (out.includes("EXCH.filter(function (c) { return c.id !== 'delivery'; }).map(function (c) { return '<button class=\"ch' +"))   // Dual Plush: Delivery is a chip of its own
    out = once(out, "EXCH.filter(function (c) { return c.id !== 'delivery'; }).map(function (c) { return '<button class=\"ch' +", "EXCH.filter(function (c) { return c.id !== 'delivery' && !c.under; }).map(function (c) { return '<button class=\"ch' +", 'explore row');
  else out = once(out, "EXCH.map(function (c) { return '<button class=\"ch' +", "EXCH.filter(function (c) { return !c.under; }).map(function (c) { return '<button class=\"ch' +", 'explore row');
  out = once(out, "aria-current=\"' + (c.id === S.ch && !onStep && !S.all) + '\"", "aria-current=\"' + ((c.id === S.ch || chap(S.ch).under === c.id) && !onStep && !S.all) + '\"", 'explore current');
  /* the tree: the coloured 7-Zone button under Support's parts; inside 7-Zone, the way back */
  out = once(out, "}).join('') + '</div><p class=\"tnote\">Tap a part to move between them, forward or back.</p></div>';", "}).join('') + subLink(cur) + '</div><p class=\"tnote\">Tap a part to move between them, forward or back.</p></div>';", 'tree note');
  out = once(out, "<span><b>' + esc(cur.label) + '</b><i>' + ps.length", "<span>' + (cur.under ? '<em class=\"zof\">Part of ' + esc(chap(cur.under).label) + '</em>' : '') + '<b>' + esc(cur.label) + '</b><i>' + ps.length", 'tree head');
  /* Botanic Original: its reading parts carry no film; What to Expect opens with its film above the text */
  const ART = "article: function () { return readerView(p); }";
  if (out.includes(ART)) out = once(out, ART, "article: function () { return c.id === 'expect' && c.media ? '<div class=\"x16film\">' + miniCard(c) + '</div>' + readerView(p) : readerView(p); }", 'article view');
  /* the covers: the four fabric blocks, two by two */
  out = once(out, "'<div class=\"cv\"><div class=\"tiles\">'", "'<div class=\"cv\"><div class=\"tiles cube4\">'", 'cover tiles');
  out = once(out, "<span class=\"pic\" style=\"background-image:url(' + esc(x.img) + ')\"><span class=\"cap\">' + esc(SHORT[i]) + '</span></span>'",
    "<span class=\"pic cube\">' + cubeImg(x) + '</span><span class=\"cap\">' + esc(x.full || x.name) + '</span><span class=\"cbt\"><span>' + esc(x.line || x.tag) + '</span><b>' + (x.mod ? '+£' + x.mod + ' in the shop' : 'Included') + '</b></span>'", 'cover tile');
  /* the helpers, next to the tree function */
  out = once(out, '  function drawRail() {', CUBE_FN(cubeUrls()) + '  function drawRail() {', 'drawRail');
  /* owner, 12 Dec: the television first, the Standard Module second (?view=std still opens the standard one) */
  out = once(out, "var S = { promo: 10, view: 'std',", "var S = { promo: 10, view: 'tv',", 'television first');
  /* the styles, inside the Shadow DOM only */
  out = out.replace(/^(\s*var CSS = "[^\n]*";)$/m, (m) => m + '\n  CSS += ' + JSON.stringify(CSS16) + ';');
  if (!out.includes('CSS += "\\n.ch[data-ch=expect]')) throw new Error('rev16: CSS line not found');
  return out;
}
