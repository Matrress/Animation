// Botanic Dual Plush: static TV screens for the design proposal.
import { THEMES, IC, header, band, left, right, page, esc } from './kit.mjs';
import { indexHtml, galleryHtml, qcol } from './screens-bo.mjs';
const t = THEMES.dp;
const D = 'img/dp/';
const IMG = {
  product: D + 'dual-plush-front-cutout.webp',
  covered: D + 'dual-plush-g-covered.webp', cutaway: D + 'dual-plush-g-cutaway.webp', layers: D + 'dual-plush-g-layers.webp',
  bare: D + 'dual-plush-g-bare-cores.webp', hands: D + 'dual-plush-g-hands.webp', lake: D + 'dual-plush-g-lake.webp',
  bedframe: D + 'dual-plush-g-bedframe.webp', sheet: D + 'dual-plush-g-latex-sheet.webp', roll: D + 'dual-plush-g-latex-roll.webp',
  adjustable: D + 'dual-plush-g-adjustable.webp', zones: D + 'dual-plush-g-zones.webp', cores: D + 'dual-plush-g-cores.webp',
  interior: D + 'dual-plush-g-interior.webp',
  film: 'img/film/natural-latex-airflow-ventilation-channels-0.5.jpg',
  sep: 'svg/Separate_Covers_-crop.svg', one: 'svg/Under_one_cover-crop.svg',
};
export const DP_GALLERY = [
  ['The complete system', IMG.covered, 'Discover / Botanic Dual Plush'],
  ['Under the covers', IMG.cutaway, 'Why Dual Plush? / The concept'],
  ['Comfort and support', IMG.layers, 'Why Dual Plush? / Combined comfort'],
  ['Two natural latex cores', IMG.bare, 'Discover / Two pillars'],
  ['Lifting the topper', IMG.hands, 'Selection guide / One cover or two?'],
  ['Dual Plush by the lake', IMG.lake, 'Discover / At a glance'],
  ['The fitted covers', IMG.bedframe, 'Selection guide / Cover system'],
  ['Perforated latex', IMG.sheet, 'Benefits / Origin'],
  ['The elastic topper', IMG.roll, 'Adaptation / Elasticity'],
  ['On an adjustable base', IMG.adjustable, 'Adaptation / Adjustable beds'],
  ['Seven zones', IMG.zones, '7-Zone / Zone by zone'],
  ['Channels in both cores', IMG.cores, 'Ventilation / Dual Plush airflow'],
  ['The complete profile', IMG.interior, 'Quality / Warranty conditions'],
];
const VENT = [['A', 'Dual Plush airflow'], ['B', 'Airflow'], ['C', 'Why it matters']];
const GUIDE = [['1', 'Why depth matters'], ['2', 'How the mix works'], ['3', 'Two related firmnesses'], ['4', 'What firmness means'], ['5', 'One cover or two?'], ['6', 'Covers and depth'], ['7', 'Zip and washing'], ['8', 'Cover system']];

const NOPRICE = `<span style="display:block;font-size:15px;font-weight:600;line-height:1.35;color:${t.ink2}">Choose a size to see the price.</span>`;
const S0 = [
  { n: 1, label: 'Size', val: 'Choose your size', state: 'todo' },
  { n: 2, label: 'Depth', val: '23 cm or 28 cm', state: 'todo' },
  { n: 3, label: 'Firmness mix', val: 'Compare three mixes', state: 'todo' },
  { n: 4, label: 'Covers', val: 'Fabric and finish', state: 'todo' }];
const R = o => right(t, Object.assign({ photo: IMG.product, numbered: true, opts: S0, price: NOPRICE, priceLabel: 'Your price', stepsLabel: d => `${d} of 4 steps complete`, review: 'Selection guide', buyNote: 'Complete the four steps to add it to your bag' }, o));

const frame = (inner, vw = 1440, vh = 1120, extra = '') => page(t, vw, vh, inner, extra);
const tv = (o, body, vw = 1440, vh = 1120, extra = '') => frame(header(t, o) + band(t, o.topic, o.all) + body, vw, vh, extra);

// layer stack: topper always above mattress
export function stack(o) {
  const k = o.k || 7, tw = o.topper * k, mw = o.mattress * k;
  const pips = n => n ? `<span class="pp2">${[1, 2, 3, 4].map(i => `<i class="${i <= n ? 'f' : ''}"></i>`).join('')}</span>` : '';
  return `<div class="stk" style="width:${o.w || '100%'}"><div class="ly tp2" style="height:${tw}px"><b>${esc(o.tl || 'Topper')}</b>${o.tv ? `<span>${esc(o.tv)}</span>` : ''}${pips(o.tn)}</div><div class="ly mt2" style="height:${mw}px"><b>${esc(o.ml || 'Mattress')}</b>${o.mv ? `<span>${esc(o.mv)}</span>` : ''}${pips(o.mn)}</div></div>`;
}
const stackCss = `
.stk{display:flex;flex-direction:column;gap:3px}
.ly{border-radius:9px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:13.5px;padding:0 10px;white-space:nowrap}
.ly b{font-weight:700}.ly span{opacity:.85;font-weight:600}
.pp2{display:inline-flex;gap:3px;margin-left:4px}.pp2 i{width:9px;height:9px;border-radius:2px;border:1.5px solid currentColor;opacity:.9}.pp2 i.f{background:currentColor}
.tp2{background:#E6E6B4;color:${t.ink};border:1.5px solid #C9C98A}
.mt2{background:${t.sub2};color:#fff}
.dk{background:${t.sub2};border-radius:14px;display:flex;align-items:center;justify-content:center;padding:10px}
.dk img{width:100%;height:100%;object-fit:contain}
.dl{position:relative;padding:40px 22px 14px 22px}
.dl .tl{position:absolute;left:12px;top:10px;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#fff;background:rgba(0,0,0,.28);border-radius:5px;padding:2px 7px}
.cmp2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.cmp2 .col{border:1.5px solid ${t.line};border-radius:14px;background:#fff;padding:12px;display:flex;flex-direction:column;gap:8px}
.cmp2 .col h4{font-size:16.5px;font-weight:700;display:flex;align-items:center;gap:8px}
.cmp2 .col p{font-size:14px}
.pill{font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;border-radius:6px;padding:2px 7px;background:${t.soft};color:${t.accentText}}
.pill.dk2{background:${t.tint};color:${t.ink3}}
`;
const vCss = `
.qv{position:relative;height:420px;margin:14px 0 4px}
.cond{display:flex;gap:10px;align-items:center;background:${t.soft};border-radius:12px;padding:11px 14px;margin-top:12px;font-size:14px;color:${t.ink2}}
.cond b{color:${t.ink}}
.cond svg{width:20px;height:20px}
.film{position:relative;border-radius:14px;overflow:hidden;height:100%}
.film img{width:100%;height:100%;object-fit:cover;display:block}
.film .pl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.film .pl svg{width:64px;height:64px}
.film .fl{position:absolute;left:12px;top:12px;background:rgba(255,255,255,.92);border-radius:8px;padding:4px 10px;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.film .fd{position:absolute;left:12px;bottom:12px;background:${t.band};color:#fff;border-radius:8px;padding:6px 11px;font-size:12.5px;font-weight:600}
.sect{border:1.5px solid ${t.line};border-radius:14px;background:#fff;padding:14px;display:flex;flex-direction:column;gap:10px}
.sect .cap{color:${t.ink3}}
.chan{position:relative}
.chan .ln{position:absolute;top:8px;bottom:8px;width:0;border-left:2px dashed ${t.ink3}}
.chan .ln.t{border-color:${t.ink3}}
`;

export function drawing(kind, h) {
  const sep = kind === 'sep';
  return `<div class="dk dl" style="height:${h}px"><img src="${sep ? IMG.sep : IMG.one}" alt="${sep ? 'Drawing: the topper above the mattress, each in its own cover' : 'Drawing: the topper and the mattress inside one shared cover'}">
   ${sep ? '<span class="tl">Two covers</span>' : '<span class="tl">One cover</span>'}</div>`;
}
// ---------- All topics with selection help ----------
const DPINDEX = [
  ['Why Dual Plush?', ['The concept', 'Between firmnesses', 'Combined comfort', 'Confidence', 'Your weight decides', 'Precision', 'Adapt your comfort', 'Original or Dual Plush?']],
  ['Discover', ['Botanic Dual Plush', 'Two pillars', 'At a glance', 'Our promise', 'Custom made']],
  ['Comfort', ['What to expect', 'Latex comfort', 'Your first ten days', 'Keeps you on the surface', 'Latex behaviour', 'How density works']],
  ['Benefits', ['Two close firmnesses', 'Why two, not three?', 'Origin', 'Proven benefits', 'Why latex']],
  ['Support', ['Dual Plush support', 'Sitting and lying', 'Dunlop latex', 'Bearing force', 'How support feels', 'Keeps you on the surface', 'Support + adaptation', 'How density works']],
  ['Adaptation', ['Dual Plush adaptation', 'Elasticity', 'Why it matters', 'Support + adaptation', 'How it feels', 'Adjustable beds']],
  ['7-Zone', ['Two 7-zone cores', 'Zone by zone', 'Zone map', 'How 7 zones work']],
  ['Ventilation', ['Dual Plush airflow', 'Airflow', 'Why it matters']],
  ['Hypoallergenic', ['Dual Plush care', 'What we claim', 'Why it works', 'Hygiene and allergies', 'Cleaner sleep', 'Zip and washing', 'Realistic picture']],
  ['Quality', ['Dual Plush quality', 'Overview', 'Warranty & durability', 'Warranty conditions', 'Certificates & standards', 'Origin & manufacturing', 'Covers and warranty']],
  ['Delivery · 20 days', ['Made to order', 'What to expect', 'Delivery journey', 'Installation']],
  ['Selection guide', ['Why depth matters', 'How the mix works', 'Two related firmnesses', 'What firmness means', 'One cover or two?', 'Covers and depth', 'Zip and washing', 'Cover system']],
];
const idxCss = th => `
.ix{padding:18px 22px;display:flex;flex-direction:column;min-height:0}
.ixh{display:flex;align-items:baseline;gap:14px;margin-bottom:12px}
.ixh h1{margin:0}
.ixh p{color:${th.ink3};font-size:14.5px}
.ixh .fb{margin-left:auto;align-self:center}
.cols{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;flex:1;min-height:0}
.ic{display:flex;flex-direction:column;gap:9px}
.ih{display:flex;align-items:center;gap:8px;background:${th.sub2};color:#fff;border-radius:9px;padding:5px 10px;font-weight:700;font-size:13.5px;margin-bottom:2px}
.ih span{color:${th.active};font-size:11.5px}
.ih small{margin-left:auto;font-size:11.5px;opacity:.75}
.ii{display:flex;align-items:center;gap:8px;padding:3.5px 8px;border-bottom:1px solid ${th.line};font-size:13px;font-weight:600;color:${th.ink2}}
.ii span{color:${th.accentText};font-size:11px;font-weight:700;width:12px}
.ii .ch{width:13px;height:13px;margin-left:auto;opacity:.55}
.ig.help .ih{background:${th.active};color:${th.activeInk}}
.ig.help .ih span{color:${th.activeInk}}`;
export function dpAllTopics() {
  let html = indexHtml(t, DPINDEX, [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 11]], {});
  html = html.replace('<div class="ig"><div class="ih"><span>12</span>Selection guide', '<div class="ig help"><div class="ih"><span>+8</span>Selection guide');
  const body = `<div class="body wide"><div class="ix"><div class="ixh"><h1>All topics</h1><p>63 questions in 11 topics, plus 8 help topics for your selection. Open any part directly.</p><span class="fb">${IC.help(t.ink)}Help with your selection</span></div>
  <div class="cols">${html}</div></div>${R()}</div>`;
  return tv({ all: true }, body, 1440, 1120, idxCss(t));
}

// ---------- Ventilation Quick answer (p128) ----------
export function dpVentQuick() {
  const body = `<div class="body">${left(t, 'Ventilation', VENT, 'A')}
  <div class="cc"><div class="tabs"><span class="tab on"><i class="dot"></i>Quick answer</span><span class="tab"><i class="dot"></i>Full explanation · 2 parts</span><span class="tsp"></span><span class="pos">Ventilation · <b>Dual Plush airflow</b></span></div>
  <h1 class="q">How does air move through Dual Plush?</h1>
  <p class="lead">Both pieces have ventilation channels and open cells. Separate covers also let you lift the topper to air each part on its own.</p>
  <div class="qv vis"><img src="${IMG.cores}" alt="Natural latex cut open: open cells and ventilation channels" style="object-position:center 45%"><span class="lbl">Channels in both cores</span><span class="ph">${IC.cam('#fff')}Photo 12 / 13</span></div>
  <div class="facts" style="grid-template-columns:repeat(3,1fr)">
   <div class="fact"><b>Open cells</b><span>In the latex of the topper and the mattress.</span></div>
   <div class="fact"><b>Channels</b><span>Through both cores.</span></div>
   <div class="fact"><b>Airing</b><span>Lift a separately covered topper.</span></div></div>
  <div class="cond">${IC.help(t.ink)}<span><b>Depends on your cover finish.</b> With one shared cover, the latex is the same; you air the whole piece.</span></div>
  <div class="csp"></div>
  <div class="foot"><span class="fb ghost">${IC.back(t.ink)}All topics</span><span style="flex:1"></span><span class="fb q"><small>Next question</small>&nbsp;Airflow</span><span class="fb p">Full explanation ${IC.next('#fff')}</span></div></div>
  ${R()}</div>`;
  return tv({ topic: 'Ventilation' }, body, 1440, 1120, vCss);
}

// ---------- Ventilation Full A: Open cells (p129) ----------
export function dpVentOpen() {
  const chan = `<div class="sect"><div class="cap">Both components · labelled section</div>
   <div class="chan" style="display:flex;flex-direction:column;gap:3px">
    <div class="ly tp2" style="height:62px;position:relative;justify-content:flex-start;flex-direction:column;align-items:flex-start;padding:10px 14px"><b>Comfort topper</b><span>Open-cell natural latex</span></div>
    <div class="ly mt2" style="height:150px;position:relative;justify-content:center;flex-direction:column;align-items:flex-start;padding:10px 14px"><b>Support mattress</b><span>Open-cell natural latex</span></div>
    ${[60, 68, 76, 84, 92].map(x => `<i class="ln" style="left:${x}%"></i>`).join('')}</div>
   <div style="font-size:13px;color:${t.ink3};display:flex;gap:8px;align-items:center"><span style="display:inline-block;width:26px;border-top:2px dashed ${t.ink3}"></span>Ventilation channels run through both. Diagram, not to scale.</div></div>`;
  const body = `<div class="body">${left(t, 'Ventilation', VENT, 'A')}
  <div class="cc"><div class="tabs"><span class="tab"><i class="dot"></i>Quick answer</span><span class="tab on"><i class="dot"></i>Full explanation</span><span class="tsp"></span><span class="pos">Dual Plush airflow · Part <b>1 of 2</b></span></div>
  <h1>Two breathable components</h1>
  <div class="pc"><span class="on"><i>1</i>Open cells</span><span><i>2</i>Airing the layers</span></div>
  <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:16px;height:330px">
   <div class="film"><img src="${IMG.film}" alt="Still from the airflow film"><span class="fl">Film preview</span><span class="pl">${IC.play(t.band)}</span><span class="fd">Airflow and ventilation channels · 12 s</span></div>${chan}</div>
  <h3>The feature</h3>
  <p>Both the support mattress and the comfort topper are made of open-cell natural latex, the breathable structure described in this part.</p>
  <h3>Why it matters</h3>
  <p>A dry, comfortable sleep climate depends on air moving through the latex, not being trapped in it.</p>
  <div class="csp"></div>
  <div class="foot"><span class="fb">${IC.back(t.ink)}Quick answer</span><span style="flex:1"></span><span class="fb p">Part 2: Airing the layers ${IC.next('#fff')}</span></div></div>
  ${R()}</div>`;
  return tv({ topic: 'Ventilation' }, body, 1440, 1120, vCss + stackCss);
}

// ---------- Ventilation Full B: Airing the layers (p130) ----------
export function dpVentAiring(o = {}) {
  const vw = o.vw || 1440, vh = o.vh || 1120, tab = vw < 1300;
  const body = `<div class="body">${left(t, 'Ventilation', VENT, 'A')}
  <div class="cc"><div class="tabs"><span class="tab"><i class="dot"></i>Quick answer</span><span class="tab on"><i class="dot"></i>Full explanation</span><span class="tsp"></span><span class="pos">Dual Plush airflow · Part <b>2 of 2</b></span></div>
  <h1>Two breathable components</h1>
  <div class="pc"><span><i>1</i>Open cells</span><span class="on"><i>2</i>Airing the layers</span></div>
  <div class="cmp2"><div class="col"><h4>Separate covers <span class="pill">Air each part</span></h4>${drawing('sep', tab ? 130 : 230)}<p>Each component has its own breathable cover. The topper lifts off for airing.</p></div>
   <div class="col"><h4>One shared cover <span class="pill dk2">Air as one</span></h4>${drawing('one', tab ? 130 : 230)}<p>The latex is the same. Airing then means the whole piece.</p></div></div>
  <h3>How it works</h3>
  <p>With Separate Covers, each component has its own breathable cover, and the topper lifts off for airing.</p>
  <h3>What it means for you</h3>
  <p>Two breathable layers that are easy to air. With One Shared Cover the latex is the same; airing then means the whole piece.</p>
  <div class="csp"></div>
  <div class="foot"><span class="fb">${IC.back(t.ink)}Part 1: Open cells</span><span style="flex:1"></span><span class="fb q"><small>Next question</small>&nbsp;Airflow ${IC.jump(t.ink)}</span></div></div>
  ${R()}</div>`;
  return tv({ topic: 'Ventilation', tab }, body, vw, vh, vCss + stackCss);
}

// ---------- Selection guide: One cover or two? Quick (p205) and Full (p206) ----------
export function dpCoverQuick() {
  const body = `<div class="body">${left(t, 'Selection guide', GUIDE, '5', { sub: 'Help with your choices', unit: 'help topics', unitCap: 'Selection guide' })}
  <div class="cc"><div class="tabs"><span class="tab on"><i class="dot"></i>Quick answer</span><span class="tab"><i class="dot"></i>Full explanation</span><span class="tsp"></span><span class="pos">Help <b>5 of 8</b> · Covers</span></div>
  <h1 class="q">One shared cover or two?</h1>
  <p class="lead">Separate covers let you lift and air the topper. A shared cover holds the two components in one piece. The latex and the price stay the same.</p>
  <div class="qv vis" style="height:400px"><img src="${IMG.hands}" alt="Two hands lifting the separately covered topper off the mattress" style="object-position:center 55%"><span class="lbl">Lifting the topper</span><span class="ph">${IC.cam('#fff')}Photo 5 / 13</span></div>
  <div class="facts" style="grid-template-columns:1fr 1fr">
   <div class="fact"><b>Separate covers</b><span>Topper and mattress each in their own cover; the topper lifts off.</span></div>
   <div class="fact"><b>One shared cover</b><span>Both components inside one cover, as a single piece.</span></div></div>
  <div class="csp"></div>
  <div class="foot"><span class="fb ghost">${IC.back(t.ink)}Selection guide</span><span style="flex:1"></span><span class="fb p">Full explanation ${IC.next('#fff')}</span></div></div>
  ${R()}</div>`;
  return tv({}, body, 1440, 1120, vCss + stackCss);
}
export function dpCoverFull(o = {}) {
  const refine = o.refine;
  const st = refine ? [S0[0], S0[1], S0[2], Object.assign({}, S0[3], { rel: true, val: 'Fabric and finish · related' })] : S0;
  const link = (fin) => refine ? `<span class="fb" style="height:36px;align-self:flex-start">Open in Covers · ${fin} ${IC.jump(t.ink)}</span>` : '';
  const body = `<div class="body">${left(t, 'Selection guide', GUIDE, '5', { sub: 'Help with your choices', unit: 'help topics', unitCap: 'Selection guide' })}
  <div class="cc"><div class="tabs"><span class="tab"><i class="dot"></i>Quick answer</span><span class="tab on"><i class="dot"></i>Full explanation</span><span class="tsp"></span><span class="pos">Help <b>5 of 8</b> · Covers</span></div>
  <h1>One cover or two?</h1>
  <p class="lead" style="margin-bottom:12px">The same two components, finished two ways.</p>
  <div class="cmp2"><div class="col"><h4>Separate Covers <span class="pill">Recommended</span></h4>${drawing('sep', 200)}
    <p>The mattress and the topper each have their own cover. The topper sits on the mattress, held with elastic straps. Each component breathes on its own and lifts off for airing and care.</p>${link('Separate covers')}</div>
   <div class="col"><h4>One Shared Cover <span class="pill dk2">Alternative</span></h4>${drawing('one', 200)}
    <p>Both components sit inside one cover, for a single, uniform piece. Both keep their two firmnesses.</p>${link('One shared cover')}</div></div>
  <h3>Price and changes</h3>
  <p>Both finishes are the same price in the shop. Changing the finish keeps your size, depth, firmness mix and fabric.</p>
  <div class="csp"></div>
  <div class="foot"><span class="fb">${IC.back(t.ink)}Quick answer</span><span style="flex:1"></span><span class="fb q"><small>Next help</small>&nbsp;Covers and depth ${IC.jump(t.ink)}</span></div></div>
  ${R({ opts: st })}</div>`;
  return tv({}, body, 1440, 1120, vCss + stackCss);
}

// ---------- Gallery entered from a choice (Covers · finish) ----------
const galCss2 = th => `
.gal{padding:16px 24px 14px;display:flex;flex-direction:column;min-height:0}
.gh{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.gh h1{margin:0 8px 0 0;font-size:27px}
.gh .m{color:${th.ink3};font-size:14px;margin-right:auto}
.gbtn{display:inline-flex;align-items:center;gap:6px;height:38px;padding:0 13px;border-radius:10px;border:1.5px solid ${th.line2};background:#fff;font-weight:600;font-size:13.5px;white-space:nowrap}
.gbtn.dk{background:${th.sub2};border-color:${th.sub2};color:#fff}
.gbtn.back{border:2px solid ${th.sub2};background:${th.soft}}
.gbtn.back small{font-weight:600;color:${th.ink3};margin-left:2px}
.stage{position:relative;flex:1;min-height:0;border-radius:14px;background:#fff;border:1px solid ${th.line};display:flex;align-items:center;justify-content:center;overflow:hidden}
.stage img{max-width:88%;max-height:94%;object-fit:contain;border-radius:8px}
.arr{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;background:#fff;border:1.5px solid ${th.line2};display:flex;align-items:center;justify-content:center}
.arr svg{width:20px;height:20px}
.capt{display:flex;align-items:flex-start;gap:14px;margin:12px 0 10px}
.capt .no{font-weight:700;color:${th.accentText};font-size:15px;padding-top:2px}
.capt b{display:block;font-size:19px}
.capt p{font-size:14px;margin-top:2px;max-width:70ch}
.capt .gbtn{margin-left:auto}
.thumbs{display:grid;grid-template-columns:repeat(${th.photos},1fr);gap:6px}
.thumbs i{display:block;aspect-ratio:4/3;border-radius:7px;background-size:cover;background-position:center;border:2px solid transparent;opacity:.82}
.thumbs i.on{border-color:${th.sub2};opacity:1;box-shadow:0 0 0 2px ${th.active}}
.rel{display:flex;align-items:center;gap:12px;margin-top:12px;border-top:1px solid ${th.line};padding-top:12px}
.rel .cap{color:${th.ink3}}
.rel b{font-size:15px}
.rel .gbtn{margin-left:auto}`;
const S_COV = [
  { n: 1, label: 'Size', val: 'UK King · 150 × 200 cm', state: 'ok' },
  { n: 2, label: 'Depth', val: '28 cm · Deep Plush Comfort', state: 'ok' },
  { n: 3, label: 'Firmness mix', val: 'Safe Mix', state: 'ok' },
  { n: 4, label: 'Covers', val: 'Cotton · finish not chosen', state: 'cur' }];
export function dpGalleryFromChoice() {
  const back = `<span class="gbtn back">${IC.back(t.ink)}Back to your choice<small>Covers · finish</small></span>`;
  const body = `<div class="body wide">${galleryHtml(t, DP_GALLERY, 4, { backBtn: back, caption: 'With separate covers, the topper lifts off the mattress for airing and care.' })}
  ${R({ galleryOpen: true, opts: S_COV, price: '£1,270.40', priceLabel: 'Price so far', priceNote: 'UK King, 28 cm · 20% off included', buyNote: 'Choose a cover finish to add it to your bag' })}</div>`;
  return tv({}, body, 1440, 1120, galCss2(t));
}

// ---------- Select & Buy: compare the firmness mixes without committing ----------
const buyCss = `
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:14px}
.card{border:1.5px solid ${t.line2};border-radius:14px;background:#fff;padding:14px;display:flex;flex-direction:column;gap:9px;position:relative}
.card h4{font-size:19px;font-weight:700}
.card .sm{font-size:13.5px;color:${t.ink3};line-height:1.4}
.card .rg{font-size:14px;font-weight:700;color:${t.ink}}
.card .pr{font-size:15px;font-weight:700}
.card .pr small{font-weight:600;color:${t.ink3};font-size:12px}
.card .cb{margin-top:auto;height:42px;border-radius:10px;border:1.5px solid ${t.action};color:${t.ink};font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px;font-size:14px}
.card.cmp{border-color:${t.sub2};box-shadow:0 0 0 3px ${t.soft}}
.card .badge{display:inline-block;margin:0 0 6px;font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;background:${t.soft};color:${t.accentText};border-radius:6px;padding:3px 7px}
.card.sel{border-color:${t.action};background:${t.soft}}
.card.sel .cb{background:${t.action};color:#fff}
.rule{font-size:13px;color:${t.ink3};margin-top:12px;display:flex;gap:8px;align-items:center}
.subst{display:grid;grid-template-columns:1.7fr 1fr;gap:10px;margin:2px 0 12px}
.subst div{flex:1;white-space:nowrap;display:flex;align-items:center;gap:10px;border:1.5px solid ${t.line2};border-radius:11px;padding:8px 12px;background:#fff;font-size:14px}
.subst div b{font-weight:700}
.subst div.ok{border-color:${t.action}}
.subst div.cur{background:${t.sub2};border-color:${t.sub2};color:#fff}
.sw{display:flex;gap:8px;margin-left:auto}
.sw i{width:34px;height:34px;border-radius:8px;background-size:cover;border:2px solid #fff;box-shadow:0 0 0 1px ${t.line2}}
.sw i.on{box-shadow:0 0 0 3px ${t.action}}
.ed{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 10px;border-radius:8px;border:1.5px solid ${t.line2};font-weight:600;font-size:13px;color:${t.ink};background:#fff}
`;
export function dpBuyMix() {
  const sel = [S_COV[0], S_COV[1], { n: 3, label: 'Firmness mix', val: 'Comparing three mixes', state: 'cur' }, S0[3]];
  const lc = qcol(t, 'Questions about the mix', 'Open an answer; your choices stay', [['Selection guide', 'How the mix works'], ['Selection guide', 'Two related firmnesses'], ['Selection guide', 'What firmness means'], ['Why Dual Plush?', 'Your weight decides']]);
  const LV = { Soft: 1, Medium: 2, Firm: 3, 'Extra Firm': 4 };
  const card = (name, tp, mt, rng, st, pr, cls, badge) => `<div class="card ${cls || ''}">${badge ? `<span class="badge">${badge}</span>` : ''}<h4>${name}</h4>
   ${stack({ topper: 8, mattress: 20, k: 6.2, tl: 'Topper', tv: tp, ml: 'Mattress', mv: mt, tn: LV[tp], mn: LV[mt] })}
   <div class="sm" style="font-size:12px">Squares show the order Soft, Medium, Firm, Extra Firm. They are not a measurement.</div>
   <div class="rg">${rng}</div><div class="sm">${st}</div><div class="pr">${pr}</div><div class="cb">Choose ${name}</div></div>`;
  const body = `<div class="body">${lc}
  <div class="cc"><div class="tabs"><span class="tab on"><i class="dot"></i>Firmness mix</span><span class="tsp"></span><span class="pos">Step <b>3 of 4</b> · decision 3 of 5</span></div>
  <h1 class="q">Compare the three mixes</h1>
  <p class="lead">Each approved pair puts a softer topper above a firmer support mattress. Shown at your 28 cm depth: an 8 cm topper above a 20 cm mattress.</p>
  <div class="cards">
   ${card('Light Mix', 'Soft', 'Medium', 'Recommended under 60 kg', 'under 9.4 st', 'Included')}
   ${card('Safe Mix', 'Medium', 'Firm', 'Recommended 60–95 kg', '9.4–15 st', 'Included', 'cmp', 'Comparing')}
   ${card('Power Mix', 'Firm', 'Extra Firm', 'Recommended 95 kg and over', '15 st and over', '+ £70.40 <small>20% off included</small>')}</div>
  <div class="rule">${IC.help(t.ink3)}Recommended ranges, not limits. Your body weight sets the starting point; your proportions and your comfort preference refine it.</div>
  <div class="rule" style="margin-top:6px">${IC.help(t.ink3)}Comparing or opening help never chooses a mix. Your size and depth stay as they are.</div>
  <div class="csp"></div>
  <div class="foot"><span class="fb">${IC.back(t.ink)}Depth</span><span style="flex:1"></span><span class="fb ghost" style="color:${t.ink3}">Skip for now</span><span class="fb">Covers ${IC.next(t.ink)}</span></div></div>
  ${R({ opts: sel, price: '£1,270.40', priceLabel: 'Price so far', priceNote: 'UK King, 28 cm · 20% off included', buyNote: 'Choose a mix and your covers to add it to your bag' })}</div>`;
  return tv({}, body, 1440, 1120, stackCss + buyCss);
}

// ---------- Select & Buy: Covers = fabric + finish ----------
const SW = ['natural-cotton', 'cotton-wool', 'aloe-vera-cotton-viscose', 'cashmere-silver-ions'];
export function dpBuyCovers(o = {}) {
  const vw = o.vw || 1440, vh = o.vh || 1120, tab = vw < 1300, from = o.from;
  const lc = qcol(t, 'Questions about covers', 'Open an answer; your choices stay', [['Selection guide', 'One cover or two?'], ['Selection guide', 'Covers and depth'], ['Selection guide', 'Zip and washing'], ['Selection guide', 'Cover system']]);
  const fin = (name, img, txt, tag) => `<div class="card${from && name === from ? ' cmp' : ''}">${from && name === from ? '<span class="badge">From your answer</span>' : ''}<h4 style="display:flex;gap:8px;align-items:center">${name}${tag ? `<span class="pill">${tag}</span>` : ''}</h4>${drawing(img === IMG.sep ? 'sep' : 'one', tab ? 150 : 240)}<div class="sm">${txt}</div><div class="pr">Same price <small>no change</small></div><div class="cb">Choose ${name.toLowerCase()}</div></div>`;
  const body = `<div class="body">${lc}
  <div class="cc"><div class="tabs"><span class="tab on"><i class="dot"></i>Covers</span><span class="tsp"></span><span class="pos">Step <b>4 of 4</b> · two decisions</span></div>
  <h1 class="q">Choose your covers</h1>
  <div class="subst">${from ? `<div>${IC.todo(t.ink3)}<span><b>1 Fabric</b> · not chosen yet</span></div>` : `<div class="ok">${IC.ok(t.action)}<span><b>1 Fabric</b> · 100% Natural Cotton</span>${tab ? '' : `<span class="sw">${SW.map((s, i) => `<i class="${i === 0 ? 'on' : ''}" style="background-image:url('img/covers/${s}-cover-texture.webp')"></i>`).join('')}</span>`}<span class="ed">${IC.edit(t.ink)}Edit</span></div>`}
   <div class="cur">${IC.cur('#fff')}<span><b>2 Finish</b> · choosing now</span></div></div>
  <div class="cards" style="grid-template-columns:1fr 1fr;margin-top:0">
   ${fin('Separate covers', IMG.sep, 'The mattress and the topper each have their own cover. The topper lifts off for airing and care.', 'Recommended')}
   ${fin('One shared cover', IMG.one, 'Both components sit inside one cover, for a single, uniform piece.', '')}</div>
  <div class="rule">${IC.cam(t.ink3)}See it on a photograph: <b style="color:${t.ink}">&nbsp;Lifting the topper · 5 / 13</b></div>
  <div class="rule" style="margin-top:6px">${IC.help(t.ink3)}Both finishes keep your size, depth, firmness mix and fabric.</div>
  <div class="csp"></div>
  <div class="foot">${from ? `<span class="fb" style="border:2px solid ${t.sub2};background:${t.soft}">${IC.back(t.ink)}Back to One cover or two?</span>` : `<span class="fb">${IC.back(t.ink)}Firmness mix</span>`}<span style="flex:1"></span><span class="fb">Review ${IC.next(t.ink)}</span></div></div>
  ${R({ opts: from ? [S0[0], S0[1], S0[2], { n: 4, label: 'Covers', val: 'Choosing now', state: 'cur' }] : S_COV, ...(from ? { price: NOPRICE, priceLabel: 'Your price' } : {}), price: '£1,270.40', priceLabel: 'Price so far', priceNote: 'UK King, 28 cm · 20% off included', buyNote: 'Choose a cover finish to add it to your bag' })}</div>`;
  return tv({ tab }, body, vw, vh, stackCss + buyCss);
}

// ---------- Review after a deliberate edit (Depth 23 → 28 cm) ----------
const revCss = `
.chg{display:flex;gap:12px;align-items:center;border:2px solid ${t.sub2};background:${t.soft};border-radius:12px;padding:11px 14px;margin:10px 0 4px;font-size:14.5px}
.chg b{font-weight:700}
.chg svg{width:22px;height:22px}
.rv{display:flex;flex-direction:column;gap:8px;margin-top:10px}
.ri{display:grid;grid-template-columns:30px 150px 1fr auto 90px auto;align-items:center;gap:12px;border:1.5px solid ${t.line};border-radius:12px;padding:9px 14px;background:#fff}
.ri .no{width:26px;height:26px;border-radius:8px;background:${t.action};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12.5px}
.ri .k{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${t.ink3}}
.ri .v{font-size:15.5px;font-weight:600}
.ri .v small{display:block;font-size:12.5px;color:${t.ink3};font-weight:600}
.ri .m{font-weight:700;font-size:15px;text-align:right}
.ri .tg{font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;border-radius:6px;padding:3px 8px;background:${t.tint};color:${t.ink3}}
.ri .tg.c{background:${t.sub2};color:#fff}
.ri .ed{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 11px;border-radius:9px;border:1.5px solid ${t.line2};font-weight:600;font-size:13px}
.ri.c{border-color:${t.sub2};box-shadow:0 0 0 3px ${t.soft}}
.sum{display:grid;grid-template-columns:1fr auto;gap:5px 20px;margin-top:12px;border-top:1px solid ${t.line};padding-top:10px;font-size:15px}
.sum .tot{font-size:22px;font-weight:700}
.sum span{color:${t.ink3}}`;
export function dpReview() {
  const sel = [
    { n: 1, label: 'Size', val: 'UK King · 150 × 200 cm', state: 'ok' },
    { n: 2, label: 'Depth', val: '28 cm · Deep Plush Comfort', state: 'ok' },
    { n: 3, label: 'Firmness mix', val: 'Safe Mix', state: 'ok' },
    { n: 4, label: 'Covers', val: 'Cotton · separate covers', state: 'ok' }];
  const lc = qcol(t, 'Before you buy', 'Answers people check last', [['Delivery', 'Made to order'], ['Delivery', 'Delivery journey'], ['Quality', 'Warranty & durability'], ['Selection guide', 'Covers and depth']]);
  const ri = (n, k, v, sm, m, tg, c) => `<div class="ri${c ? ' c' : ''}"><span class="no">${n}</span><span class="k">${k}</span><span class="v">${v}<small>${sm}</small></span><span class="tg${c ? ' c' : ''}">${tg}</span><span class="m">${m}</span><span class="ed">${IC.edit(t.ink)}Edit</span></div>`;
  const body = `<div class="body">${lc}
  <div class="cc"><div class="tabs"><span class="tab on"><i class="dot"></i>Review your system</span><span class="tsp"></span><span class="pos">4 of 4 steps · <b>5 decisions</b></span></div>
  <h1 class="q">Your Botanic Dual Plush</h1>
  <div class="chg">${IC.ok(t.action)}<span><b>You changed the depth from 23 cm to 28 cm.</b> Your other four choices are kept. The price rises by £160.00 after the 20% off.</span></div>
  <div class="rv">
   ${ri(1, 'Size', 'UK King · 150 × 200 cm', '60″ × 78″', '£1,388.00', 'Kept')}
   ${ri(2, 'Depth', '28 cm · Deep Plush Comfort', '8 cm topper above a 20 cm mattress', '+ £200.00', 'Changed', true)}
   ${ri(3, 'Firmness mix', 'Safe Mix', 'Topper Medium above Mattress Firm', 'Included', 'Kept')}
   ${ri('4a', 'Cover fabric', '100% Natural Cotton', 'Zip-off, washable', 'Included', 'Kept')}
   ${ri('4b', 'Cover finish', 'Separate covers', 'Mattress and topper each in their own cover', 'Included', 'Kept')}</div>
  <div class="sum"><span>Before discount</span><b>£1,588.00</b><span>20% off, applied sitewide</span><b>− £317.60</b><b class="tot">Total</b><b class="tot">£1,270.40</b></div>
  <div class="csp"></div>
  <div class="foot"><span class="fb">${IC.back(t.ink)}Back to reading</span><span style="flex:1"></span><span class="fb ghost" style="color:${t.ink3}">Add to Bag is in Your selection ${IC.next(t.ink3)}</span></div></div>
  ${R({ opts: sel, price: '£1,270.40', priceLabel: 'Your price', priceNote: '20% off included', canBuy: true, review: 'Review open' })}</div>`;
  return tv({}, body, 1440, 1120, revCss);
}

export const DP_SCREENS = {
  'D01-all-topics': dpAllTopics,
  'D02-ventilation-quick': dpVentQuick,
  'D03-ventilation-full-open-cells': dpVentOpen,
  'D04-ventilation-full-airing': () => dpVentAiring(),
  'D05-one-cover-or-two-quick': dpCoverQuick,
  'D06-one-cover-or-two-full': () => dpCoverFull(),
  'D07-gallery-from-choice': dpGalleryFromChoice,
  'D08-select-firmness-mix-compare': dpBuyMix,
  'D09-select-covers-finish': () => dpBuyCovers(),
  'D10-review-after-edit': dpReview,
  'T-D04-airing-tablet': () => dpVentAiring({ vw: 1180, vh: 820 }),
  'T-D09-covers-tablet': () => dpBuyCovers({ vw: 1180, vh: 820 }),
};
