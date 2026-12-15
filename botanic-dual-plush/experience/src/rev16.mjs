/* Revision 16 (owner, 12 Dec 2026, after the approved Experience TV design proposal), one source for both models:
   1. 7-Zone leaves the Explore row and becomes a coloured part of Support (its film and its three parts stay whole).
   2. In its place in the Explore row: "What to Expect": the comfort to expect, the first contact and the support
      (the Comfort topic's "What to expect" part) and the first ten days. They move; nothing is written twice.
   3. Covers (owner, 12 Dec, final word): the cover choice stays exactly as it was before Revision 16 (the four photographs);
      below it, the zip is described on its own: the approved "Zip-Off, Washable, 40°C" view and a way to the Zip And Washing part.
   4. Owner, 12 Dec: the presentation starts with the television (the Compact Module); the Standard Module is the second choice.
   applyRev16(js, model) works on a finished television bundle (Botanic Original or Botanic Dual Plush). Every anchor must be
   found exactly the stated number of times, or the build stops. */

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
.x16zip{margin:14px 0 0;background:#FEFEF6;border:1.5px solid var(--line);border-radius:16px;padding:14px 16px 16px}
.x16zip .x16zh{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;margin:0 0 10px}
.x16zip .x16zh .k{font-size:11.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#566901;width:100%}
.x16zip .x16zh h3{margin:0;font-size:19px;line-height:1.2;color:#2E3633}
.x16zip .x16zh p{margin:0;flex:1;min-width:220px;font-size:14px;color:#4E4B40}
.x16zip .x16zl{margin-left:auto;font:inherit;font-size:13.5px;font-weight:700;color:#2E3633;background:#F3F2E2;border:1.5px solid #2E3633;border-radius:10px;padding:7px 12px;cursor:pointer}
.x16zip .x16zl:hover,.x16zip .x16zl:focus-visible{background:#2E3633;color:#FEFEF6}
.x16zip .ccare .czp svg{display:block;width:100%;height:auto;max-height:120px}
.x16film .mini.fpan{width:100%;max-width:none;margin:0}
.x16film .mini.fpan .vid{aspect-ratio:21/8;max-height:240px}
`;

const HELPERS = `
  function coverZipView() {   // owner, 12 Dec: the zip is described on its own, under the cover choice (the approved Zip And Washing view)
    return coverView() + '<section class="x16zip" aria-label="The zip"><div class="x16zh"><span class="k">The zip</span><h3>Zip-off, washable, 40°C</h3><p>Every cover comes off with a zip and goes in the wash.</p>' +
      '<button class="x16zl" data-goto="covers/care">Read more: Zip And Washing &#8594;</button></div>' + coverCareView() + '</section>';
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
  /* the covers: the choice stays as it was; the zip is described on its own under it (owner, 12 Dec) */
  out = once(out, 'cover: coverView,', 'cover: coverZipView,', 'cover step view');
  if (out.includes('finish: coverView,')) out = once(out, 'finish: coverView,', 'finish: coverZipView,', 'finish step view');   // Dual Plush: the Cover Finish stage is the same screen
  /* the helpers, next to the tree function */
  out = once(out, '  function drawRail() {', HELPERS + '  function drawRail() {', 'drawRail');
  /* owner, 12 Dec: the television first, the Standard Module second (?view=std still opens the standard one) */
  out = once(out, "var S = { promo: 10, view: 'std',", "var S = { promo: 10, view: 'tv',", 'television first');
  /* the styles, inside the Shadow DOM only */
  out = out.replace(/^(\s*var CSS = "[^\n]*";)$/m, (m) => m + '\n  CSS += ' + JSON.stringify(CSS16) + ';');
  if (!out.includes('CSS += "\\n.ch[data-ch=expect]')) throw new Error('rev16: CSS line not found');
  return out;
}
