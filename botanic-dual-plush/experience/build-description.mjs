#!/usr/bin/env node
/* The traditional web description of Botanic Dual Plush (the Ecwid product description), generated from the same content as the
   television, so the two views never disagree. It ends with the test pointer the site loader reads (channel "test": the television
   starts only for visitors who opened the page with ?ddtv=test; everyone else sees this description and Ecwid's own options).
   Usage: node build-description.mjs [--phone <file>]   -> ecwid/description.html */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import * as C from './src/content.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const man = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist/build-manifest.json'), 'utf8'));
const NATIVE = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/native-options.json'), 'utf8'));
const pi = process.argv.indexOf('--phone'), phone = pi > 0 ? process.argv[pi + 1] : (man.phone || '');
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const b = (t, words) => { let h = esc(t); (words || []).forEach((w) => { h = h.replace(esc(w), '<strong>' + esc(w) + '</strong>'); }); return h; };
const depth = NATIVE.options.find((o) => /^depth$/i.test(o.name)).choices;
/* Revision 03, point 4: the standard module follows the Botanic Original structure one for one: its own stylesheet (source/botanic-description-
   style.css, from the published Botanic description, recoloured to the Dual Plush palette), the header with the text on the left and the
   sliding gallery on the right (the engine wires its dots, drag and enlargement), the key facts, the configuration at a glance, the film,
   then the topics in three groups. The shop's own gallery is hidden by Botanic's rule, so the main picture only serves the category list. */
const BCSS_SHA = 'd9069ec860b5fd86f7e27bd18d635fa97d545b240283ce0d448801b5ab2745fe';
let bcss = fs.readFileSync(path.join(ROOT, 'source/botanic-description-style.css'), 'utf8');
if (crypto.createHash('sha256').update(bcss).digest('hex') !== BCSS_SHA) { console.error('STOP: the Botanic description style is not the reviewed one'); process.exit(1); }
const VARS = { coffee: '#383626', coffee2: '#2F2D21', slate: '#383626', deep: '#2C2A1E', olive: '#5E5A44', grey: '#6A6650', latte: '#DCD8C2', vanilla: '#F7F5E8', paper: '#FCFAF2', line: '#D6D3BF', ink: '#2C2A1E', mute: '#5E5A44', ol: '#7E8027', ol2: '#4B4732', olt: '#CACA4A', bo: '#4B4732', lt: '#F7F5E8' };
bcss = bcss.split('#bp-top').join('#bdp-top').replace(/--([a-z0-9]+):\s*#[0-9A-Fa-f]{6}/g, (m, k) => VARS[k] ? '--' + k + ': ' + VARS[k] : m);
[['#6E8601', '#7E8027'], ['#566901', '#4B4732'], ['#B9B2A0', '#B8B499'], ['#A9C23A', '#CACA4A'], ['#4D5F00', '#4B4732'], ['#2E3633', '#2C2A1E'], ['#384442', '#383626'], ['#434239', '#383626']].forEach(([x, y]) => { bcss = bcss.split(x).join(y); });
const css = '<style>' + bcss + '</style>';
const M = (id) => C.MEDIA[id];
const BO = '<span class="dd-bo">Botanic</span>';
const bo = (t) => esc(t).replace(/Botanic(?! Original)/g, BO);
const vid = (key, mode, title, sub) => C.VIDEOS[key] ? `<figure class="dd-v"><div class="dd-v__f"><video controls playsinline preload="none" aria-label="${esc(title)}"><source src="${C.VIDEOS[key]}" type="video/mp4"></video></div><figcaption><span class="k-mode">${esc(mode)}</span> <strong>${esc(title)}</strong> ${esc(sub)}</figcaption></figure>` : '';
const duo = (a, b) => `<div class="dd-duo">${[a, b].map((g) => `<figure><img src="${g.url}" alt="${esc(g.alt)}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async"></figure>`).join('')}</div>`;
const gal = (k) => C.GALLERY.find((g) => g.key === k);
const chainM = (title, chain, open) => `<div class="dd-m${open ? ' dd-mst' : ''}"><h3 class="dd-m__t">${esc(title)}</h3><div class="dd-m__b">${chain.map(([h, t]) => `<h4>${esc(h)}</h4><p>${bo(t)}</p>`).join('')}</div></div>`;
const more = (sum, inner) => `<details class="dd-m"><summary>${esc(sum)}</summary><section><div class="dd-m__b">${inner}</div></section></details>`;
const sec = (tag, grp, id, h, sub, inner) => tag === 'section'
  ? `<section class="dd-t dd-st dd-tg${grp}" id="bdp-${id}"><div class="dd-sum"><h2 class="dd-t__h">${esc(h)}</h2><span class="dd-t__s">${bo(sub)}</span></div><div class="dd-t__b">${inner}</div></section>`
  : `<details class="dd-t dd-tg${grp}" id="bdp-${id}"><summary><h2 class="dd-t__h">${esc(h)}</h2><span class="dd-t__s">${bo(sub)}</span></summary><section><div class="dd-t__b">${inner}</div></section></details>`;
const DPF = (cid, pid) => C.DP_FIRST[cid].panels.find((x) => x.id === pid);
const landing = C.WHY.panels.find((x) => x.id === 'concept');
const whyParts = C.WHY.panels.filter((x) => x.kind === 'why');

const header = `<header class="dd-hd" id="bdp-top-head"><div class="dd-hd__t dd-dk"><p class="dd-eyebrow">${esc(C.HERO.eyebrow)}</p><h2 class="dd-title"><span class="dd-title__b">${BO}</span> <em>Dual Plush</em> Latex Mattress + Topper</h2><p class="dd-intro">${b(C.HERO.intro, C.HERO_BOLD)}</p><p class="dd-rule">${esc(landing.reasons[4][1])} <a href="#bdp-why">Why Dual Plush?</a></p></div>` +
  `<figure class="dd-ph dd-gal" aria-roledescription="carousel" aria-label="Pictures of Botanic Dual Plush" data-label="Botanic Dual Plush"><div class="dd-gal__v">${C.GALLERY.map((g) => `<div class="dd-gal__s${g.cut ? ' dd-cut' : ''}"><img src="${g.url}" alt="${esc(g.alt)}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async" draggable="false"></div>`).join('')}</div><div class="dd-gal__d" aria-hidden="true">${C.GALLERY.map((g, i) => `<span class="dd-gal__dot${i ? '' : ' on'}"></span>`).join('')}</div></figure>` +
  `<ul class="dd-key dd-n6">${C.FEATURES.filter((f) => !/50-Day/.test(f)).slice(0, 6).map((f) => `<li>${esc(f)}</li>`).join('')}</ul><p class="dd-how">Choose your size, depth, firmness mix, cover and cover finish in the selector. Every Dual Plush is made to your confirmed choices.</p>` +
  `<h3 class="dd-glance__t">Your Configuration at a Glance</h3><dl class="dd-glance dd-n6">${C.FACTS.slice(0, 6).map((f) => `<div class="dd-dk"><dt>${esc(f.l)}</dt><dd>${esc(f.v || f.pills.join(' · '))}</dd></div>`).join('')}</dl>` +
  `<figure class="dd-v dd-film"><div class="dd-v__f"><video controls playsinline preload="none" aria-label="Botanic Dual Plush: the film"><source src="${C.VIDEOS.discoverFull}" type="video/mp4"></video></div><figcaption>${BO} Dual Plush: the film</figcaption></figure></header>`;

const why = sec('section', 2, 'why', 'Why Dual Plush?', landing.title, `<p class="dd-lead">${esc(landing.sub)} ${esc(C.SLOGAN_SA)}</p><div class="dd-g dd-n2">${landing.reasons.map(([h, t]) => `<div class="dd-c"><p class="k-n">${esc(h)}</p><p class="k-d">${bo(t)}</p></div>`).join('')}</div>` +
  whyParts.map((p, i) => chainM(p.label + ': ' + p.title, [['Your need', p.need], ['The principle', p.principle], ['Our solution', p.solution], ['What you gain', p.benefit]], i === 0)).join(''));
const firm = sec('section', 1, 'firmness', 'Firmness Mix', 'Choose Your Dual Plush Firmness Mix', `<p class="dd-lead">${esc(C.FIRM_SUB)}</p><div class="dd-g dd-n3">${C.MIXES.map((m) => `<div class="dd-c"><p class="k-name">${esc(m.mix)}</p><p class="k-kg">${esc(m.range.replace(/^Recommended /, ''))}</p><p class="k-st">${esc(m.rangeSt)}</p><p class="k-desc">Mattress ${esc(m.mattress)} + Topper ${esc(m.topper)}. ${bo(m.desc)}</p></div>`).join('')}</div><p class="k-notice">${esc(C.RANGE_NOTE)}</p>` +
  C.FIRMNESS_PANELS.filter((x) => x.kind === 'read').map((x, i) => `<div class="dd-m${i ? '' : ' dd-mst'}"><h3 class="dd-m__t">${esc(x.title)}</h3><div class="dd-m__b">${x.groups.map((g) => (g.h ? `<h4>${esc(g.h)}</h4>` : '') + g.blocks.map((bl) => `<p>${bo(bl.t)}</p>`).join('')).join('')}</div></div>`).join(''));
const depthS = sec('details', 1, 'depth', 'Depth', 'Choose Your Dual Plush Depth', `<p class="dd-lead">${esc(C.DEPTH_SUB)}</p><div class="dd-g dd-n2">${C.DEPTHS.map((d) => `<div class="dd-c"><p class="k-cm">${d.cm}</p><p class="k-in">cm · ${(d.cm / 2.54).toFixed(1)} inches</p><p class="k-n">${d.mat} cm mattress + ${d.top} cm topper</p><p class="k-d">${esc(C.HEIGHT_PANELS[2].groups[d.cm === 23 ? 0 : 1].blocks[0].t)}</p></div>`).join('')}</div><p>${esc(C.HEIGHT_PANELS[2].groups[2].blocks[0].t)}</p>`);
const coversS = sec('details', 1, 'covers', 'Covers', 'Cover Fabric And Cover Finish', `<p class="dd-lead">${esc(C.COVER_SUB)}</p><div class="dd-g dd-n4">${[['Organic Cotton', 'Maximum breathability: the cleanest natural airflow and a fresh, simple textile feel.'], ['Cotton / Wool', 'Double-sided: a fresher cotton side and a warmer natural wool side.'], ['Aloe Vera + Cotton + Viscose', 'A softer, more elastic textile feel above the latex system.'], ['Cashmere + Silver Ions', 'The most refined finish, with a softer touch.']].map(([n, t]) => `<div class="dd-c"><p class="k-n">${esc(n)}</p><p class="k-d">${esc(t)}</p></div>`).join('')}</div><h3>One Cover Or Two?</h3><div class="dd-g dd-n2">${C.FINISHES.map((f) => `<div class="dd-c"><p class="k-n">${esc(f.name)}</p><p class="k-t">${esc(f.tag)}</p><p class="k-d">${esc(f.body)}</p></div>`).join('')}</div><p>${esc(C.FINISH_NOTE)}</p>`);
const customS = sec('details', 1, 'custom', 'Custom Made', C.CUSTOM.tag1, `<p class="dd-lead">22 sizes × 2 depths × 3 firmness mixes × 4 cover fabrics × 2 cover finishes = <strong>1,056</strong> configurations.</p><p>${esc(C.CUSTOM.lead)}</p><p><em>${esc(C.CUSTOM.tag2)}</em></p><p>${esc(C.CUSTOM.note)}</p>`);
const T = (cid, grp, h, sub, film, extra) => { const X = C.DP_FIRST[cid]; return sec('details', grp, cid, h, sub, X.panels.map((p, i) => (i === 0 && film ? film : '') + chainM(p.title, p.chain, i === 0)).join('') + (extra || '')); };
const latexS = [
  T('comfort', 2, 'Comfort', C.DP_FIRST.comfort.head.title),
  T('benefits', 2, 'Benefits', C.DP_FIRST.benefits.head.title, vid('benefits', 'Origin', 'Natural Latex Origin', 'From latex milk to foam.')),
  T('support', 2, 'Support', C.DP_FIRST.support.head.title),
  T('adaptation', 2, 'Adaptation', C.DP_FIRST.adaptation.head.title, vid('adaptation', 'Elasticity', 'Elasticity / Adjustable Bed', 'Latex movement and instant adaptive response.')),
  T('zones', 2, '7-Zone', C.DP_FIRST.zones.head.title, vid('zones', '7 zones', '7-Zone Spinal Alignment', 'Seven zones, head to feet.'), `<div class="dd-m"><h3 class="dd-m__t">${esc(C.ZONES_DP.title)}</h3><div class="dd-m__b"><ul>${C.ZONES_DP.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul><p>${esc(C.ZONES_DP.topper)}</p></div></div>`),
  T('ventilation', 2, 'Ventilation', C.DP_FIRST.ventilation.head.title, vid('ventilation', 'Airflow', 'Airflow Through The Channels', 'Open-cell latex, above and below.')),
  T('hygiene', 2, 'Hygiene', C.DP_FIRST.hygiene.head.title)
].join('');
const qualityS = sec('details', 3, 'quality', 'Quality', C.QUALITY.head.title, vid('quality', 'Durability', 'Durability Pressure Test', 'Resilience and long-term material stability.') + `<p class="dd-lead">${esc(C.QUALITY.head.sub)}</p><div class="dd-g dd-n3">${C.QUALITY.warranty.map((w) => `<div class="dd-c"><p class="k-num">${esc(w.v)}</p><p class="k-n">${esc(w.u)}</p><p class="k-d">${esc(w.b)}</p></div>`).join('')}<div class="dd-c"><p class="k-num">${esc(C.QUALITY.lifespan.v)}</p><p class="k-n">${esc(C.QUALITY.lifespan.k)}</p><p class="k-d">${esc(C.QUALITY.lifespan.b)}</p></div></div><h3>Certificates &amp; Standards</h3><p>${esc(C.QUALITY.overview[1].line)}</p><h3>Origin &amp; Manufacturing</h3>` + vid('benefits', 'Origin', 'Natural Latex Origin', 'From latex milk to foam.') + `<ul>${C.QUALITY.origin.map((o) => `<li><strong>${esc(o.t)}.</strong> ${esc(o.d)}</li>`).join('')}</ul>` + chainM(DPF('quality', 'dual').title, DPF('quality', 'dual').chain));
const deliveryS = sec('details', 3, 'delivery', 'Delivery', 'Made To Order, Delivered In 20 Days', `<p class="dd-lead">Every ${BO} Dual Plush is prepared to order from your confirmed size, depth, firmness mix, cover and cover finish. It is not generic warehouse stock.</p><ul><li>2 Latex Pillows Included</li><li>Sizes outside the list: made on request — contact us.</li></ul>`);
const end = `<aside class="dd-end dd-dk"><figure class="dd-end__p"><img src="${gal('discover').url}" alt="${esc(gal('discover').alt)}" width="${gal('discover').w}" height="${gal('discover').h}" loading="lazy" decoding="async"></figure><div class="dd-end__t"><h3>Regulated Support. Personal Comfort.</h3><p>A natural latex topper on a natural latex mattress, made to your confirmed choices: support from below, comfort on top, one system.</p></div></aside>`;
const html = `${css}<div id="bdp-top" class="dd-std">${header}` +
  `<p class="dd-grp">Why Dual Plush</p>${duo(gal('why/concept'), gal('why/combined'))}${why}` +
  `<p class="dd-grp">Choose your system</p>${firm}${depthS}${coversS}${customS}` +
  `<p class="dd-grp">Why natural latex</p>${duo(gal('benefits'), gal('ventilation'))}${latexS}` +
  `<p class="dd-grp">Made, certified and delivered</p>${qualityS}${deliveryS}${end}` +
  `</div><div id="ddtv-pointer" hidden aria-label="ddtv-pointer-test" data-ddtv-v="1" data-ddtv-model="botanic-dual-plush" data-ddtv-channel="test" data-ddtv-product="${NATIVE.product_id}" data-ddtv-tv="${man.tv}" data-ddtv-phone="${phone}"></div>`;
fs.mkdirSync(path.join(ROOT, 'ecwid'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'ecwid/description.html'), html);
console.log('ecwid/description.html: ' + html.length + ' characters, pointer tv=' + man.tv + ' phone=' + (phone || '(none: phones keep the web view)'));
