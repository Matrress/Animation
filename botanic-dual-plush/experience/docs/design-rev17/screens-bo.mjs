// Botanic Original: static TV screens for the design proposal.
import { THEMES, IC, header, band, left, right, page, esc } from './kit.mjs';
const t = THEMES.bo;
const B = 'img/bo/';
const IMG = {
  mattress: B + 'botanic-mattress-bc53798ed58e4c6ba38e.webp',
  bedroom: B + 'botanic-g4-interior-746301e2d83b6f736dfb.webp',
  settles: B + 'botanic-g3-adaptation-a60d9f6afb47c19c7690.webp',
  adjustable: B + 'botanic-g3-adjustable-5d6809f67d053f53c841.webp',
  positions: B + 'botanic-g2-comfort-ff03768f1029921bbb3c.webp',
  back: B + 'botanic-g5-surface-524acae91e412f59b336.webp',
  zones: B + 'botanic-g2-zones-475131071d45f156f00d.webp',
  side: B + 'botanic-gal-support-9fad744738f6987fb14c.webp',
  zip: B + 'botanic-g5-ventilation-ef63bb6126a57490cbd8.webp',
  latex: B + 'botanic-hands-core-482a3635808f7d9b16c9.webp',
  cover: B + 'botanic-g3-hygiene-fb84b27fb8cdf06f72eb.webp',
  channels: B + 'botanic-g6-hypoallergenic-c9a038e5c42787594518.webp',
  milk: 'img/film/natural-latex-milk-to-foam-origin-0.25.jpg',
};
export const BO_GALLERY = [
  ['Inside Botanic Original', IMG.mattress, 'Discover / Introduction'],
  ['Botanic in the bedroom', IMG.bedroom, 'Discover / At a glance'],
  ['How the body settles', IMG.settles, 'Adaptation / Elasticity'],
  ['An adjustable base', IMG.adjustable, 'Adaptation / Adjustable beds'],
  ['Three sleeping positions', IMG.positions, 'Comfort / Who it is for'],
  ['Resting on your back', IMG.back, 'Support / How support feels'],
  ['Seven zones of support', IMG.zones, '7-Zone / Zone map'],
  ['Resting on your side', IMG.side, 'Support / Keeps you on the surface'],
  ['The zip and latex core', IMG.zip, 'Hypoallergenic / Zip and washing'],
  ['Natural Dunlop latex', IMG.latex, 'Benefits / Origin'],
  ['The washable cover', IMG.cover, 'Warranty / Covers and warranty'],
  ['Ventilation channels', IMG.channels, 'Ventilation / Airflow'],
];

const COMFORT = [['A', 'What to expect'], ['B', 'Who it is for'], ['C', 'Your first ten days'], ['D', 'Keeps you on the surface'], ['E', 'Latex behaviour'], ['F', 'How density works']];
const HYPO = [['A', 'What we claim'], ['B', 'Why it works'], ['C', 'Hygiene and allergies'], ['D', 'Cleaner sleep'], ['E', 'Zip and washing'], ['F', 'Realistic picture']];
const WARR = [['A', 'Warranty + gift'], ['B', 'Covers and warranty'], ['C', 'Conditions']];

// Selection states (Ecwid option values; prices = Ecwid modifiers with the sitewide 20% off, illustrative)
const S1 = [
  { label: 'Size', val: 'UK King · 150 × 200 cm', state: 'ok' },
  { label: 'Depth', val: 'Choose', state: 'todo' },
  { label: 'Firmness', val: 'Choose', state: 'todo' },
  { label: 'Cover', val: 'Choose', state: 'todo' },
];
const R1 = (o = {}) => right(t, Object.assign({ photo: IMG.mattress, opts: S1, price: '£1,066.40', priceLabel: 'Starting price', priceNote: 'UK King · 20% off included', buyNote: 'Choose 3 more options to add it to your bag' }, o));

const frame = (inner, vw = 1440, vh = 1120, extra = '') => page(t, vw, vh, inner, extra);
const tv = (o, body, vw, vh, extra) => frame(header(t, o) + band(t, o.topic, o.all) + body, vw, vh, extra);

// ---------- All topics ----------
const INDEX = [
  ['Discover', ['Introduction', 'Custom made', 'At a glance', 'Who it is for', 'Honest promise']],
  ['Comfort', ['What to expect', 'Who it is for', 'Your first ten days', 'Keeps you on the surface', 'Latex behaviour', 'How density works']],
  ['Benefits', ['Origin', 'Proven benefits', 'Why latex', 'Custom made']],
  ['Support', ['Bearing force', 'How support feels', 'Keeps you on the surface', 'Support + adaptation', 'How density works']],
  ['Adaptation', ['Elasticity', 'Why it matters', 'Support + adaptation', 'How it feels', 'Adjustable beds']],
  ['7-Zone', ['Zone map', 'How 7 zones work', 'Zone by zone']],
  ['Ventilation', ['Airflow', 'Why it matters']],
  ['Hypoallergenic', ['What we claim', 'Why it works', 'Hygiene and allergies', 'Cleaner sleep', 'Zip and washing', 'Realistic picture']],
  ['Certifications', ['Certifications', 'Three plants in Europe', 'Where it is made']],
  ['Warranty', ['Warranty + gift', 'Covers and warranty', 'Conditions']],
  ['Delivery · 20 days', ['Made to order', 'What to expect', 'Delivery journey', 'Installation']],
];
export function indexHtml(th, groups, cols, o = {}) {
  const tab = o.tab;
  let gi = 0;
  const colHtml = cols.map(ids => `<div class="ic">${ids.map(i => { const [g, subs] = groups[i]; return `<div class="ig"><div class="ih"><span>${String(i + 1).padStart(2, '0')}</span>${esc(g)}<small>${subs.length}</small></div>${subs.map((s, j) => `<div class="ii${o.here && o.here[0] === i && o.here[1] === j ? ' here' : ''}"><span>${String.fromCharCode(65 + j)}</span>${esc(s)}${o.here && o.here[0] === i && o.here[1] === j ? '<em>Part 3 of 4</em>' : ''}${IC.ch(th.ink)}</div>`).join('')}</div>`; }).join('')}</div>`).join('');
  return colHtml;
}
const indexCss = (th, tab) => `
.ix{padding:${tab ? '14px 16px' : '20px 26px'};display:flex;flex-direction:column;min-height:0}
.ixh{display:flex;align-items:baseline;gap:14px;margin-bottom:${tab ? 10 : 14}px}
.ixh h1{margin:0}
.ixh p{color:${th.ink3};font-size:${tab ? 13 : 14.5}px}
.cont{margin-left:auto;display:flex;align-items:center;gap:10px;border:1.5px solid ${th.sub2};border-radius:11px;padding:6px 8px 6px 12px;font-size:13px;background:#fff}
.cont b{font-weight:700}
.cont .fb{height:32px}
.cols{display:grid;grid-template-columns:repeat(${tab ? 3 : 3},1fr);gap:${tab ? 12 : 18}px;flex:1;min-height:0}
.ic{display:flex;flex-direction:column;gap:${tab ? 8 : 11}px}
.ig{display:flex;flex-direction:column}
.ih{display:flex;align-items:center;gap:8px;background:${th.sub2};color:#fff;border-radius:9px;padding:${tab ? '5px 10px' : '6px 11px'};font-weight:700;font-size:${tab ? 13 : 14}px;margin-bottom:3px}
.ih span{color:${th.active};font-size:11.5px}
.ih small{margin-left:auto;font-size:11.5px;opacity:.75}
.ii{display:flex;align-items:center;gap:9px;padding:${tab ? '3.5px 8px' : '4.5px 10px'};border-bottom:1px solid ${th.line};font-size:${tab ? 12.5 : 13.5}px;font-weight:600;color:${th.ink2}}
.ii span{color:${th.accentText};font-size:11.5px;font-weight:700;width:12px}
.ii .ch{width:14px;height:14px;margin-left:auto;opacity:.55}
.ii em{font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;background:${th.active};color:${th.activeInk};border-radius:5px;padding:1px 6px}
.ii.here{background:${th.soft};border-radius:7px;border-bottom-color:transparent}`;

export function boAllTopics(vw = 1440, vh = 1120) {
  const tab = vw < 1300;
  const body = `<div class="body wide"><div class="ix"><div class="ixh"><h1>All topics</h1><p>Choose any part to open it directly.</p>
  <div class="cont">${tab ? '' : '<span>You were reading</span>'}<b>Latex behaviour · Elasticity</b><span class="fb p">Continue ${IC.next('#fff')}</span></div></div>
  <div class="cols">${indexHtml(t, INDEX, [[0, 1, 2], [3, 4, 5, 6], [7, 8, 9, 10]], { here: [1, 4], tab })}</div></div>
  ${R1()}</div>`;
  return tv({ all: true, tab }, body, vw, vh, indexCss(t, tab));
}

// ---------- Latex behaviour, Quick answer ----------
const lbCss = `
.qv{position:relative;height:410px;margin:14px 0 4px}
.pin{position:absolute;display:flex;align-items:center;gap:8px;background:#fff;border-radius:10px;padding:7px 11px 7px 8px;box-shadow:0 4px 18px rgba(0,0,0,.16);font-size:13px;line-height:1.25;max-width:250px}
.pin i{flex:0 0 auto;width:24px;height:24px;border-radius:50%;background:${t.sub2};color:${t.active};font-style:normal;font-weight:700;font-size:12px;display:flex;align-items:center;justify-content:center}
.pin b{display:block;font-size:13.5px}
.dot2{position:absolute;width:16px;height:16px;border-radius:50%;background:${t.active};border:3px solid ${t.sub2}}
.cond{display:flex;gap:10px;align-items:flex-start;background:${t.soft};border-radius:12px;padding:11px 14px;margin-top:12px;font-size:14px;color:${t.ink2}}
.cond b{color:${t.ink}}
`;
export function boQuick() {
  const body = `<div class="body">${left(t, 'Comfort', COMFORT, 'E')}
  <div class="cc"><div class="tabs"><span class="tab on"><i class="dot"></i>Quick answer</span><span class="tab"><i class="dot"></i>Full explanation · 4 parts</span><span class="tsp"></span><span class="pos">Comfort · <b>Latex behaviour</b></span></div>
  <h1 class="q">How does the latex respond when you lie down?</h1>
  <p class="lead">The core carries your weight while the surface follows your contours. Both happen in the same Dunlop latex as you settle onto the mattress.</p>
  <div class="qv vis"><img src="${IMG.channels}" alt="Close-up of the open-cell Dunlop latex core" style="object-position:center 40%">
   <div class="dot2" style="left:44%;top:78%"></div><div class="pin" style="left:47%;top:66%"><i>1</i><span><b>Support</b>The structure beneath you bears the load.</span></div>
   <div class="dot2" style="left:30%;top:18%"></div><div class="pin" style="left:33%;top:7%"><i>2</i><span><b>Elasticity</b>As the pressure moves, the latex returns to shape.</span></div>
   <span class="ph">${IC.cam('#fff')}Photo 12 / 12</span></div>
  <div class="facts" style="grid-template-columns:1fr 1fr 1fr">
   <div class="fact"><b>One core</b><span>Support and elasticity come from the same organic Dunlop latex.</span></div>
   <div class="fact"><b>On the surface</b><span>You stay on the mattress, not sunk into it.</span></div>
   <div class="fact"><b>Instant</b><span>The response follows every change of position.</span></div></div>
  <div class="csp"></div>
  <div class="foot"><span class="fb ghost">${IC.back(t.ink)}Back</span><span class="tsp" style="flex:1"></span><span class="fb q"><small>Next question</small>&nbsp;How density works</span><span class="fb p">Full explanation ${IC.next('#fff')}</span></div></div>
  ${R1()}</div>`;
  return tv({ topic: 'Comfort' }, body, 1440, 1120, lbCss);
}

// ---------- Latex behaviour, Full explanation part 3 of 4 (Elasticity) ----------
export function boElasticity(o = {}) {
  const vw = o.vw || 1440, vh = o.vh || 1120, tab = vw < 1300;
  const status = o.returned ? `<div class="ret">${IC.ok(t.action)}<span><b>Back at Elasticity, part 3 of 4.</b> Your UK King size is still selected.</span></div>` : '';
  const body = `<div class="body">${left(t, 'Comfort', COMFORT, 'E')}
  <div class="cc"><div class="tabs"><span class="tab"><i class="dot"></i>Quick answer</span><span class="tab on"><i class="dot"></i>Full explanation</span><span class="tsp"></span><span class="pos">Latex behaviour · Part <b>3 of 4</b></span></div>
  ${status}
  <h1>Support is the foundation for real adaptation</h1>
  <div class="pc"><span><i>1</i>Support</span><span><i>2</i>Weight and density</span><span class="on${o.returned ? ' focus' : ''}"><i>3</i>Elasticity</span><span><i>4</i>Dunlop process</span></div>
  <div class="vis" style="height:${tab ? 150 : 270}px"><img src="${IMG.settles}" alt="A woman lying on her side on Botanic Original; the mattress follows her shoulder and hip" style="object-position:center 30%"><span class="lbl">How the body settles</span><span class="ph">${IC.cam('#fff')}Open photo 3 / 12</span></div>
  <h3>The magic of elasticity</h3>
  <p>When you lie down, your weight becomes distributed across the surface. Your body does not sink as it would in memory foam and it does not wrap around you unnecessarily. You stay on the surface – but because of high elasticity you still receive full Adaptation. Your shoulders settle only as much as needed. Your pelvis stays lifted. Your lower back receives the Support it requires.</p>
  <h3>Instant adaptation</h3>
  <p>The adaptive response is instant. There is no waiting to sink down before some memory effect starts. Every position change, every micro-movement during sleep, is absorbed and responded to in real time.</p>
  <div class="csp"></div>
  <div class="foot"><span class="fb">${IC.back(t.ink)}Part 2: Weight and density</span><span style="flex:1"></span><span class="fb p">Part 4: Dunlop process ${IC.next('#fff')}</span></div></div>
  ${R1()}</div>`;
  const css = `.cc{position:relative}.ret{position:absolute;left:50%;transform:translateX(-50%);bottom:78px;display:flex;align-items:center;gap:10px;background:${t.sub2};color:#fff;border-radius:12px;padding:10px 16px;font-size:14px;box-shadow:0 8px 24px rgba(0,0,0,.18);white-space:nowrap}.ret b{font-weight:700}`;
  return tv({ topic: 'Comfort', tab }, body, vw, vh, css);
}

// ---------- Gallery single view, entered from the Elasticity photo ----------
const galCss = th => `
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
.thumbs{display:grid;grid-template-columns:repeat(${th.photos},1fr);gap:7px}
.thumbs i{display:block;aspect-ratio:4/3;border-radius:7px;background-size:cover;background-position:center;border:2px solid transparent;opacity:.82}
.thumbs i.on{border-color:${th.sub2};opacity:1;box-shadow:0 0 0 2px ${th.active}}
.rel{display:flex;align-items:center;gap:12px;margin-top:12px;border-top:1px solid ${th.line};padding-top:12px}
.rel .cap{color:${th.ink3}}
.rel b{font-size:15px}
.rel .gbtn{margin-left:auto}
`;
export function galleryHtml(th, list, idx, o) {
  const [title, src, rel] = list[idx];
  return `<div class="gal"><div class="gh"><h1>Gallery</h1><span class="m">${th.name} ${th.model}</span>
   <span class="gbtn">${IC.grid(th.ink)}All ${list.length} photos</span>${o.backBtn}</div>
   <div class="stage"><img src="${src}" alt="${esc(title)}"><span class="arr" style="left:14px">${IC.back(th.ink)}</span><span class="arr" style="right:14px">${IC.next(th.ink)}</span></div>
   <div class="capt"><span class="no">${String(idx + 1).padStart(2, '0')} / ${list.length}</span><div><b>${esc(title)}</b><p>${esc(o.caption)}</p></div><span class="gbtn">${IC.zoom(th.ink)}Enlarge photo</span></div>
   <div class="thumbs">${list.map((x, i) => `<i class="${i === idx ? 'on' : ''}" style="background-image:url('${x[1]}')"></i>`).join('')}</div>
   <div class="rel"><div><div class="cap">Related topic</div><b>${esc(o.related || rel)}</b></div><span class="gbtn dk">Explore this topic ${IC.next('#fff')}</span></div></div>`;
}
export function boGallery() {
  const back = `<span class="gbtn back">${IC.back(t.ink)}Back to my topic<small>Elasticity · part 3 of 4</small></span>`;
  const body = `<div class="body wide">${galleryHtml(t, BO_GALLERY, 2, { backBtn: back, caption: 'You stay on the surface. Your shoulders settle only as much as needed and your pelvis stays lifted.' })}
  ${R1({ galleryOpen: true })}</div>`;
  return tv({ topic: 'Comfort' }, body, 1440, 1120, galCss(t));
}
export function enlargeHtml(th, list, idx, o) {
  return `<div class="enl"><div class="eh"><b>${esc(list[idx][0])}</b><span>${idx + 1} of ${list.length}</span><span style="flex:1"></span>${o.keep ? `<span class="keep">${esc(o.keep)}</span>` : ''}<span class="eb">${IC.close('#fff')}Close enlargement</span></div>
  <div class="es"><img src="${list[idx][1]}" alt=""><span class="arr" style="left:18px">${IC.back(th.ink)}</span><span class="arr" style="right:18px">${IC.next(th.ink)}</span></div>
  <div class="ef">Closing returns to photo ${idx + 1} in the gallery · <span class="kbd">Esc</span></div></div>`;
}
const enlCss = th => `
.enl{position:absolute;inset:0;background:#262A28;color:#fff;display:flex;flex-direction:column;padding:18px 22px}
.eh{display:flex;align-items:center;gap:14px;font-size:15px}
.eh b{font-size:21px}
.eh span{opacity:.8}
.keep{opacity:1 !important;border:1px solid rgba(255,255,255,.3);border-radius:8px;padding:5px 10px;font-size:13px}
.eb{opacity:1 !important;display:inline-flex;align-items:center;gap:7px;background:#fff;color:${th.ink};border-radius:10px;height:40px;padding:0 15px;font-weight:600}
.eb svg path{stroke:${th.ink}}
.es{flex:1;display:flex;align-items:center;justify-content:center;position:relative;min-height:0;margin:14px 0}
.es img{max-width:92%;max-height:100%;object-fit:contain;border-radius:6px}
.arr{position:absolute;top:50%;transform:translateY(-50%);width:48px;height:48px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}
.arr svg{width:20px;height:20px}
.ef{text-align:center;font-size:13px;opacity:.75}
.ef .kbd{color:#fff;border-color:rgba(255,255,255,.4)}`;
export function boEnlarge() {
  return frame(enlargeHtml(t, BO_GALLERY, 2, { keep: 'Your selection is kept · UK King' }), 1440, 1120, enlCss(t));
}

// ---------- Zip and washing (dense practical care) ----------
const careCss = `
.steps{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
.st{display:flex;gap:12px;border:1.5px solid ${t.line};border-radius:12px;padding:12px 14px;background:#fff}
.st i{flex:0 0 auto;width:34px;height:34px;border-radius:10px;background:${t.sub2};color:${t.active};font-style:normal;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:16px}
.st b{display:block;font-size:16px}
.st span{font-size:14px;color:${t.ink3}}
.big{display:grid;grid-template-columns:1.25fr 1fr;gap:16px;margin-top:4px;flex:1;min-height:0}
.tiles{display:flex;flex-direction:column;gap:10px}
.tile{border-radius:12px;padding:12px 14px;background:#fff;border:1.5px solid ${t.line};display:flex;gap:14px;align-items:flex-start}
.tile .n{flex:0 0 auto;min-width:64px;font-size:26px;font-weight:700;color:${t.accentText};line-height:1}
.tile b{display:block;font-size:15.5px}
.tile p{font-size:14px}
.tile.key{background:${t.sub2};border-color:${t.sub2};color:#fff}
.tile.key .n{color:${t.active}}
.tile.key p{color:rgba(255,255,255,.85)}`;
export function boZipQuick() {
  const body = `<div class="body">${left(t, 'Hypoallergenic', HYPO, 'E')}
  <div class="cc"><div class="tabs"><span class="tab on"><i class="dot"></i>Quick answer</span><span class="tab"><i class="dot"></i>Full explanation</span><span class="tsp"></span><span class="pos">Hypoallergenic · <b>Zip and washing</b></span></div>
  <h1 class="q">Can I wash the cover?</h1>
  <p class="lead">Yes. All four Botanic covers unzip and go in the wash at 40°C or below.</p>
  <div class="vis" style="height:360px;margin-top:14px"><img src="${IMG.zip}" alt="Botanic Original cut open: the zip of the cover and the latex core" style="object-fit:contain;background:#fff"><span class="ph">${IC.cam('#fff')}Photo 9 / 12</span></div>
  <div class="steps"><div class="st"><i>1</i><div><b>Remove the cover</b><span>Unzip the cover and lift it away from the core.</span></div></div>
  <div class="st"><i>2</i><div><b>Wash at 40°C or below</b><span>Check the care label before washing.</span></div></div></div>
  <div class="csp"></div>
  <div class="foot"><span class="fb ghost">${IC.back(t.ink)}Back</span><span style="flex:1"></span><span class="fb q"><small>Next question</small>&nbsp;Realistic picture</span><span class="fb p">Full explanation ${IC.next('#fff')}</span></div></div>
  ${R1()}</div>`;
  return tv({ topic: 'Hypoallergenic' }, body, 1440, 1120, careCss);
}
export function boZipFull() {
  const body = `<div class="body">${left(t, 'Hypoallergenic', HYPO, 'E')}
  <div class="cc"><div class="tabs"><span class="tab"><i class="dot"></i>Quick answer</span><span class="tab on"><i class="dot"></i>Full explanation</span><span class="tsp"></span><span class="pos">Zip and washing · <b>one part</b></span></div>
  <h1>Zip-off, washable, 40°C</h1>
  <p class="lead" style="margin-bottom:10px">Every cover comes off with a zip and goes in the wash.</p>
  <div class="big"><div class="vis"><img src="${IMG.cover}" alt="The washable Botanic cover" style="object-fit:contain;background:#fff"><span class="lbl">The washable cover</span><span class="ph">${IC.cam('#fff')}Photo 11 / 12</span></div>
   <div class="tiles"><div class="tile"><span class="n">Zip</span><div><b>A zip on every cover</b><p>Every cover is zip-off. It opens and comes off the core, so you can wash it.</p></div></div>
   <div class="tile"><span class="n">4 / 4</span><div><b>100% washable</b><p>All four cover materials can go in the wash. Keeping a cover clean is how you keep the mattress hygienic for years.</p></div></div>
   <div class="tile key"><span class="n">40°C</span><div><b>40°C at most</b><p>Wash at no more than 40°C. That is the confirmed limit for every cover.</p></div></div></div></div>
  <div class="foot" style="margin-top:14px"><span class="fb">${IC.back(t.ink)}Quick answer</span><span style="flex:1"></span><span class="fb q"><small>Next question</small>&nbsp;Realistic picture ${IC.jump(t.ink)}</span></div></div>
  ${R1()}</div>`;
  return tv({ topic: 'Hypoallergenic' }, body, 1440, 1120, careCss);
}

// ---------- Warranty / Conditions: what is measured ----------
export function boWarranty() {
  const sel = [S1[0], { label: 'Depth', val: '24 cm · Deep Comfort', state: 'ok' }, S1[2], S1[3]];
  const mx = 560, H = 150, ind = H * 0.12;
  const diag = `<svg viewBox="0 0 ${mx} 210" style="width:100%;height:auto;display:block">
   <defs><pattern id="h" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.3" fill="#D9D1B8"/></pattern></defs>
   <rect x="20" y="30" width="420" height="${H}" rx="14" fill="#F4EFDF" stroke="${t.ink2}" stroke-width="2"/>
   <rect x="20" y="30" width="420" height="${H}" rx="14" fill="url(#h)"/>
   <path d="M150 30 Q230 ${30 + ind * 2.1} 310 30" fill="${t.read}" stroke="${t.ink2}" stroke-width="2"/>
   <path d="M120 30 H340" stroke="${t.action}" stroke-width="1.6" stroke-dasharray="6 5"/>
   <line x1="230" y1="30" x2="230" y2="${30 + ind}" stroke="#B7791F" stroke-width="3"/>
   <path d="M224 ${30 + ind - 8} L230 ${30 + ind} L236 ${30 + ind - 8}" fill="none" stroke="#B7791F" stroke-width="3"/>
   <text x="244" y="${30 + ind / 2 + 12}" font-family="Chillax" font-weight="700" font-size="15" fill="#8A5A12">12% of the height</text>
   <line x1="470" y1="30" x2="470" y2="${30 + H}" stroke="${t.ink2}" stroke-width="2"/>
   <path d="M462 30 H478 M462 ${30 + H} H478" stroke="${t.ink2}" stroke-width="2"/>
   <text x="482" y="${30 + H / 2}" font-family="Chillax" font-weight="700" font-size="15" fill="${t.ink}">Total</text>
   <text x="482" y="${30 + H / 2 + 18}" font-family="Chillax" font-weight="600" font-size="13" fill="${t.ink3}">height</text>
   <text x="20" y="18" font-family="Chillax" font-weight="700" font-size="12" letter-spacing="1.6" fill="${t.ink3}">CROSS-SECTION · DIAGRAM, NOT TO SCALE</text>
   <text x="20" y="204" font-family="Chillax" font-weight="600" font-size="13" fill="${t.ink3}">The depth is measured from the level surface around the indentation.</text></svg>`;
  const body = `<div class="body">${left(t, 'Warranty', WARR, 'C')}
  <div class="cc"><div class="tabs"><span class="tab"><i class="dot"></i>Quick answer</span><span class="tab on"><i class="dot"></i>Full explanation</span><span class="tsp"></span><span class="pos">Conditions · <b>How to measure</b></span></div>
  <h1>Warranty details</h1>
  <p class="lead">The warranty covers structural indentations of 12% or more of the total mattress height. Smaller surface impressions are normal signs of the material conforming to body load and are not covered as defects.</p>
  <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:18px;margin-top:14px;align-items:start">
   <div class="vis" style="background:#fff;border:1.5px solid ${t.line};padding:14px 10px 6px">${diag}</div>
   <table class="t"><tr><th>Mattress depth</th><th>Indentation at 12%</th></tr>
    <tr><td>20 cm</td><td>2.40 cm</td></tr>
    <tr style="background:${t.soft}"><td>24 cm <span class="tag" style="margin-left:6px">Your depth</span></td><td>2.88 cm</td></tr>
    <tr><td>26 cm</td><td>3.12 cm</td></tr></table></div>
  <h3>Rotate three times in the first six months</h3>
  <p>Rotate the mattress three times in the first six months of use for even stabilisation of the latex foam. Natural latex does not sag or soften the way memory foam or spring systems do. Its structural integrity is maintained by the density and elasticity of the material itself.</p>
  <div class="csp"></div>
  <div class="foot"><span class="fb">${IC.back(t.ink)}Quick answer</span><span style="flex:1"></span><span class="fb q"><small>Next topic</small>&nbsp;Delivery ${IC.jump(t.ink)}</span></div></div>
  ${right(t, { photo: IMG.mattress, opts: sel, price: '£1,191.20', priceLabel: 'Price so far', priceNote: 'UK King, 24 cm · 20% off included', buyNote: 'Choose 2 more options to add it to your bag' })}</div>`;
  return tv({ topic: 'Warranty' }, body, 1440, 1120);
}


// Left column during Select & Buy: the questions that help with the current step (opening one never selects anything)
export function qcol(th, title, sub, items, foot) {
  return `<div class="lc"><div class="lt">${esc(title)}</div><div class="ls">${esc(sub)}</div>
  ${items.map(([g, q]) => `<div class="pb"><span class="k">?</span><span class="x"><span style="display:block;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${th.ink3}">${esc(g)}</span>${esc(q)}</span>${IC.ch(th.ink)}</div>`).join('')}
  <div class="lsp"></div><div class="prog"><div class="cap">Reading help</div><b style="font-size:13.5px;font-weight:600;color:${th.ink3}">Never changes a choice</b></div>${foot || ''}</div>`;
}

// ---------- Select & Buy: Depth in progress ----------
const buyCss = th => `
.stp{display:flex;align-items:center;gap:10px;min-height:56px;padding:8px 10px;border:1.5px solid ${th.line2};border-radius:11px;background:#fff;margin-bottom:10px;line-height:1.2}
.stp .no{width:28px;height:28px;border-radius:8px;background:${th.tint};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;flex:0 0 auto}
.stp b{display:block;font-size:14.5px}
.stp span{font-size:12.5px;color:${th.ink3}}
.stp .ic{margin-left:auto}
.stp.ok{border-color:${th.action}}
.stp.ok .no{background:${th.action};color:#fff}
.stp.cur{background:${th.sub2};border-color:${th.sub2};color:#fff}
.stp.cur .no{background:${th.active};color:${th.activeInk}}
.stp.cur span{color:rgba(255,255,255,.8)}
.stp.sub{margin:-4px 0 10px 22px;min-height:40px}
.cards{display:grid;gap:14px;margin-top:14px}
.card{border:1.5px solid ${th.line2};border-radius:14px;background:#fff;padding:14px;display:flex;flex-direction:column;gap:8px;position:relative}
.card h4{font-size:18px;font-weight:700}
.card .sm{font-size:13.5px;color:${th.ink3};line-height:1.4}
.card .pr{font-size:15px;font-weight:700}
.card .pr small{font-weight:600;color:${th.ink3};font-size:12px}
.card .cb{margin-top:auto;height:40px;border-radius:10px;border:1.5px solid ${th.action};color:${th.accentText};font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px;font-size:14px}
.card.cmp{border-color:${th.sub2};box-shadow:0 0 0 3px ${th.soft}}
.card .badge{position:absolute;top:10px;right:10px;font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;background:${th.soft};color:${th.accentText};border-radius:6px;padding:3px 7px}
.card.sel{border-color:${th.action};background:${th.soft}}
.card.sel .cb{background:${th.action};color:#fff}
.help{display:flex;align-items:center;gap:12px;border:1.5px dashed ${th.line2};border-radius:12px;padding:10px 14px;margin-top:14px;font-size:14px;background:${th.read}}
.help b{font-weight:700}
.help .fb{margin-left:auto;height:36px}
.rule{font-size:13px;color:${th.ink3};margin-top:12px;display:flex;gap:8px;align-items:center}
.bw{padding:4px 6px 8px;border-bottom:1px solid ${th.line};margin-bottom:4px}`;
export function boBuyDepth() {
  const sel = [S1[0], { label: 'Depth', val: 'Choosing now', state: 'cur' }, S1[2], S1[3]];
  const bar = (h, lab) => `<div style="display:flex;align-items:flex-end;justify-content:center;gap:10px;height:150px;padding-bottom:6px"><div style="flex:1;height:${h * 4.6}px;border-radius:12px;background:repeating-linear-gradient(90deg,#F4EFDF 0 10px,#EBE3CB 10px 12px);border:2px solid ${t.ink2}"></div><div style="position:relative;width:34px;height:${h * 4.6}px;border-left:2px solid ${t.ink2}"><span style="position:absolute;left:-7px;top:-1px;width:12px;border-top:2px solid ${t.ink2}"></span><span style="position:absolute;left:-7px;bottom:-1px;width:12px;border-top:2px solid ${t.ink2}"></span><b style="position:absolute;left:8px;top:50%;transform:translateY(-50%);font-size:14px;white-space:nowrap">${lab}</b></div></div>`;
  const leftCol = qcol(t, 'Questions about depth', 'Open an answer; your choices stay', [['Discover', 'Custom made'], ['Discover', 'At a glance'], ['Comfort', 'Who it is for'], ['Warranty', 'Conditions']]);
  const body = `<div class="body">${leftCol}
  <div class="cc"><div class="tabs"><span class="tab on"><i class="dot"></i>Choose depth</span><span class="tsp"></span><span class="pos">Step <b>2 of 4</b></span></div>
  <h1 class="q">Choose your depth</h1>
  <p class="lead">All three depths are made from the same organic Dunlop latex. Compare them here; nothing is chosen until you press Choose.</p>
  <div class="cards" style="grid-template-columns:repeat(3,1fr)">
   <div class="card"><div class="bw">${bar(20, '20 cm')}</div><h4>Balanced Comfort</h4><div class="sm">H 20 cm (8″)</div><div class="pr">Included <small>in the starting price</small></div><div class="cb">Choose 20 cm</div></div>
   <div class="card cmp"><span class="badge">Comparing</span><div class="bw">${bar(24, '24 cm')}</div><h4>Deep Comfort</h4><div class="sm">H 24 cm (9.5″)</div><div class="pr">+ £124.80 <small>20% off included</small></div><div class="cb">Choose 24 cm</div></div>
   <div class="card"><div class="bw">${bar(26, '26 cm')}</div><h4>Premium Deep Comfort</h4><div class="sm">H 26 cm (10.25″)</div><div class="pr">+ £152.00 <small>20% off included</small></div><div class="cb">Choose 26 cm</div></div></div>
  <div class="rule">${IC.help(t.ink3)}Reading an answer never selects an option. Your size stays selected while you read.</div>
  <div class="csp"></div>
  <div class="foot"><span class="fb">${IC.back(t.ink)}Size</span><span style="flex:1"></span><span class="fb ghost" style="color:${t.ink3}">Skip for now</span><span class="fb">Firmness ${IC.next(t.ink)}</span></div></div>
  ${R1({ opts: sel })}</div>`;
  return tv({}, body, 1440, 1120, buyCss(t));
}

// ---------- Editable review ----------
const revCss = th => `
.rv{display:flex;flex-direction:column;gap:9px;margin-top:12px}
.ri{display:grid;grid-template-columns:34px 140px 1fr auto auto;align-items:center;gap:12px;border:1.5px solid ${th.line};border-radius:12px;padding:10px 14px;background:#fff}
.ri .no{width:28px;height:28px;border-radius:8px;background:${th.action};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px}
.ri .k{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${th.ink3}}
.ri .v{font-size:16px;font-weight:600}
.ri .v small{display:block;font-size:12.5px;color:${th.ink3};font-weight:600}
.ri .m{font-weight:700;font-size:15px;text-align:right;min-width:90px}
.ri .ed{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 12px;border-radius:9px;border:1.5px solid ${th.line2};font-weight:600;font-size:13.5px}
.ri.chg{border-color:${th.sub2};box-shadow:0 0 0 3px ${th.soft}}
.ri .kept{font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${th.accentText};background:${th.soft};border-radius:6px;padding:2px 7px;margin-left:8px}
.sum{display:grid;grid-template-columns:1fr auto;gap:6px 20px;margin-top:14px;border-top:1px solid ${th.line};padding-top:12px;font-size:15px}
.sum .tot{font-size:22px;font-weight:700}
.sum span{color:${th.ink3}}
.info{display:flex;gap:10px;align-items:center;background:${th.soft};border-radius:12px;padding:11px 14px;font-size:14px;margin-top:12px}.info svg{width:20px;height:20px}`;
export function boReview() {
  const sel = [
    { label: 'Size', val: 'UK King · 150 × 200 cm', state: 'ok' },
    { label: 'Depth', val: '24 cm · Deep Comfort', state: 'ok' },
    { label: 'Firmness', val: 'Medium · 48–85 kg', state: 'ok' },
    { label: 'Cover', val: 'Cashmere with Silver Ions', state: 'ok' }];
  const leftCol = qcol(t, 'Before you buy', 'Answers people check last', [['Delivery', 'Made to order'], ['Delivery', 'Delivery journey'], ['Warranty', 'Warranty + gift'], ['Hypoallergenic', 'Zip and washing']]);
  const ri = (n, k, v, sm, m) => `<div class="ri"><span class="no">${n}</span><span class="k">${k}</span><span class="v">${v}<small>${sm}</small></span><span class="m">${m}</span><span class="ed">${IC.edit(t.ink)}Edit</span></div>`;
  const body = `<div class="body">${leftCol}
  <div class="cc"><div class="tabs"><span class="tab on"><i class="dot"></i>Review your mattress</span><span class="tsp"></span><span class="pos">All <b>4 of 4</b> chosen</span></div>
  <h1 class="q">Your Botanic Original</h1>
  <p class="lead">Check each choice. Edit opens that choice only; the others stay as they are.</p>
  <div class="rv">
   ${ri(1, 'Size', 'UK King · 150 × 200 cm', '59.1″ × 78.7″', '£1,333.00')}
   ${ri(2, 'Depth', '24 cm · Deep Comfort', 'H 24 cm (9.5″)', '+ £156.00')}
   ${ri(3, 'Firmness', 'Medium', '48–85 kg / 7.6–13.4 st body weight', 'Included')}
   ${ri(4, 'Cover', 'Cashmere with Silver Ions', 'Zip-off, washable at 40°C', '+ £77.00')}</div>
  <div class="sum"><span>Before discount</span><b>£1,566.00</b><span>20% off, applied sitewide</span><b>− £313.20</b><b class="tot">Total</b><b class="tot">£1,252.80</b></div>
  <div class="info">${IC.ok(t.action)}<span><b>Made to order.</b> Delivery in 20 days. The bag and checkout show the final price from the shop.</span></div>
  <div class="csp"></div>
  <div class="foot"><span class="fb">${IC.back(t.ink)}Back to reading</span><span style="flex:1"></span><span class="fb ghost" style="color:${t.ink3}">Add to Bag is in Your selection ${IC.next(t.ink3)}</span></div></div>
  ${right(t, { photo: IMG.mattress, opts: sel, price: '£1,252.80', priceLabel: 'Your price', priceNote: '20% off included', canBuy: true, review: 'Review open' })}</div>`;
  return tv({}, body, 1440, 1120, buyCss(t) + revCss(t));
}

const ADAPT = [['A', 'Elasticity'], ['B', 'Why it matters'], ['C', 'Support + adaptation'], ['D', 'How it feels'], ['E', 'Adjustable beds']];
export function boAdaptQuick(o = {}) {
  const trail = o.trail ? `<div class="trail"><div class="cap">Where you came from</div><b>Comfort › Latex behaviour</b><span>Elasticity · part 3 of 4</span><div class="tb">${IC.back('#fff')}Return there</div></div>` : '';
  const body = `<div class="body">${left(t, 'Adaptation', ADAPT, 'A', { extra: trail })}
  <div class="cc"><div class="tabs"><span class="tab on"><i class="dot"></i>Quick answer</span><span class="tab"><i class="dot"></i>Full explanation · 3 parts</span><span class="tsp"></span><span class="pos">Adaptation · <b>Elasticity</b></span></div>
  <h1 class="q">What happens when you turn over?</h1>
  <p class="lead">Turn onto your side and the points of contact change. The latex yields under the new load and recovers where you have moved away.</p>
  <div class="vis" style="height:400px;margin-top:14px"><img src="${IMG.side}" alt="A woman resting on her side on Botanic Original" style="object-position:center 60%"><span class="ph">${IC.cam('#fff')}Photo 8 / 12</span></div>
  <div class="facts" style="grid-template-columns:1fr 1fr"><div class="fact"><b>Under pressure</b><span>The surface takes the shape of your body.</span></div><div class="fact"><b>On release</b><span>The latex returns towards its original shape.</span></div></div>
  <div class="csp"></div>
  <div class="foot"><span class="fb ghost">${IC.back(t.ink)}Back</span><span style="flex:1"></span><span class="fb q"><small>Next question</small>&nbsp;Why it matters</span><span class="fb p">Full explanation ${IC.next('#fff')}</span></div></div>
  ${R1()}</div>`;
  const css = `.trail{margin-top:8px;border:2px solid ${t.sub2};border-radius:12px;padding:10px 11px;background:${t.soft};display:flex;flex-direction:column;gap:2px}.trail .cap{color:${t.ink3}}.trail b{font-size:14px}.trail span{font-size:13px;color:${t.ink3}}.trail .tb{margin-top:7px;display:flex;align-items:center;justify-content:center;gap:6px;height:36px;border-radius:9px;background:${t.sub2};color:#fff;font-weight:600;font-size:13.5px}`;
  return tv({ topic: 'Adaptation' }, body, 1440, 1120, css);
}

export const BO_SCREENS = {
  'O01-all-topics': () => boAllTopics(),
  'O02-latex-behaviour-quick': boQuick,
  'O03-elasticity-full-part3': () => boElasticity(),
  'O04-gallery-from-topic': boGallery,
  'O05-enlargement': boEnlarge,
  'O06-back-to-my-topic': () => boElasticity({ returned: true }),
  'O07-zip-washing-quick': boZipQuick,
  'O08-zip-washing-full': boZipFull,
  'O09-warranty-measuring': boWarranty,
  'O10-select-depth': boBuyDepth,
  'O11-review': boReview,
  'T-O01-all-topics-tablet': () => boAllTopics(1180, 820),
  'T-O03-elasticity-tablet': () => boElasticity({ vw: 1180, vh: 820 }),
};
