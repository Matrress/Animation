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
/* the short texts of the television's topic previews: one source (src/views.dp.js), so the two views say the same */
const BRIEF = (() => { try { const t = fs.readFileSync(new URL('./src/views.dp.js', import.meta.url), 'utf8'); const m = /var BRIEF = (\{[\s\S]*?\n  \});/.exec(t); return m ? new Function('return ' + m[1])() : {}; } catch (e) { return {}; } })();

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

const header = `<header class="dd-hd" id="bdp-top-head"><div class="dd-hd__t dd-dk"><p class="dd-eyebrow">${esc(C.HERO.eyebrow)}</p><h2 class="dd-title"><span class="dd-title__b">${BO} <span class="dd-bo dd-cm">Custom Made</span></span> <em>Dual Plush</em> Latex Mattress + Topper</h2><p class="dd-intro">${b(C.HERO.intro, C.HERO_BOLD)}</p><p class="dd-rule">${esc(landing.reasons[4][1])} <a href="#bdp-why">Why Dual Plush?</a></p></div>` +
  `<figure class="dd-ph dd-gal" aria-roledescription="carousel" aria-label="Pictures of Botanic Dual Plush" data-label="Botanic Dual Plush"><div class="dd-gal__v">${C.GALLERY.map((g, gi) => `<div class="dd-gal__s${g.cut ? ' dd-cut' : ''}"><details class="dd-lbx"><summary aria-label="Enlarge: ${esc(g.alt)}"><img src="${g.url}" alt="${esc(g.alt)}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async" draggable="false">${gi ? '' : `<span class="dd-gal__cam" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" focusable="false"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.7l1-1.6h5.6l1 1.6h1.7A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="12.6" r="3.3" fill="none" stroke="currentColor" stroke-width="1.7"/></svg><b>${C.GALLERY.length}</b> pictures <i>Tap to enlarge</i></span>`}<span class="dd-lbx__x" aria-hidden="true">Close &times;</span></summary></details></div>`).join('')}</div><div class="dd-gal__d" aria-hidden="true">${C.GALLERY.map((g, i) => `<span class="dd-gal__dot${i ? '' : ' on'}"></span>`).join('')}</div><figcaption class="dd-gal__h">${C.GALLERY.length} pictures · tap a picture to enlarge it, swipe to browse</figcaption></figure>` +
  `<ul class="dd-key dd-n6">${C.FEATURES.filter((f) => !/50-Day/.test(f)).slice(0, 6).map((f) => `<li>${esc(f)}</li>`).join('')}</ul><p class="dd-how">Choose your size, depth, firmness mix, cover and cover finish in the selector. Every Dual Plush is made to your confirmed choices.</p>` +
  `<h3 class="dd-glance__t">Your Configuration at a Glance</h3><dl class="dd-glance dd-n6">${C.FACTS.slice(0, 6).map((f) => `<div class="dd-dk"><dt>${esc(f.l)}</dt><dd>${esc(f.v || f.pills.join(' · '))}</dd></div>`).join('')}</dl>` +
  `<div class="bdp-hf"><figure class="dd-v dd-film bdp-hv"><div class="dd-v__f"><video autoplay muted loop playsinline controls preload="auto" aria-label="Botanic Dual Plush: a short preview"><source src="${C.VIDEOS.discoverFull}" type="video/mp4"></video></div><figcaption><span class="k-mode">Preview</span> ${BO} Dual Plush in a few seconds</figcaption></figure>` +
  `<a class="bdp-yt" href="${C.YOUTUBE_URL}" target="_blank" rel="noopener" data-dd-yt="${C.YOUTUBE_ID}"><span class="bdp-yt__p" aria-hidden="true">&#9654;</span><span class="bdp-yt__t"><small>The full film &middot; YouTube</small><strong>Watch the whole Dual Plush film</strong><em>It opens only when you tap it. Nothing is loaded from YouTube before that.</em></span></a></div></header>`;

/* ===== Revision 04: the standard module carries everything the television carries, in the Botanic Original order: text on the left,
   the shop's selector on the right (sticky, from Botanic's own stylesheet), the gallery between the two. A bar of every topic stays at the
   top while reading. Firmness and Comfort stand open as on Botanic; every other topic and every "learn more" is closed until asked for.
   Drawings and pickers are empty placeholders here: the television, already on the page, fills them live ([data-dd-art], [data-dd-pick]),
   so the drawings are always the approved ones and a picker sets the shop's own dropdown. Without the television (no script, phones) the
   static text and the fallback cards below each picker remain. ===== */
const TVC = JSON.parse(fs.readFileSync(path.join(ROOT, 'ecwid/tv-content.json'), 'utf8'));
const chap = (id) => TVC.chapters.find((c) => c.id === id);
const CUR = (k) => TVC.curated[k] || {};
/* Revision 08: key words are bold (Bold 700) wherever they stand; a short list, so that bold keeps its meaning */
const KWS = ['Separate Covers', 'pressure relief', 'body weight', 'made to order', '15-year warranty', '50-day trial', '20 days', 'open-cell', 'ventilation channels', 'Safe Mix', 'Light Mix', 'Power Mix', 'seven zones'].sort((a, b) => b.length - a.length);
const KWRE = new RegExp('(^|[^A-Za-z0-9_-])(' + KWS.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')).join('|') + ')(?![A-Za-z0-9_-])', 'gi');
const kw = (s) => s.split(/(\[[^\]]+\]|\{[^}]+\})/).map((seg, i) => (i % 2 ? seg : seg.replace(KWRE, '$1[$2]'))).join('');
const tx = (t) => kw(bo(t == null ? '' : t)).replace(/\{([^}]+)\}/g, '<span class="dd-acc">$1</span>').replace(/\[([^\]]+)\]/g, '<strong>$1</strong>');
const pid = (cid, id) => `bdp-p-${cid}-${id}`;
const STEPS = ['bdp-size', 'bdp-depth', 'bdp-firmness', 'bdp-covers'];
const jumpTo = (t) => /^go:/.test(t) ? STEPS[+t.slice(3)] || 'bdp-size' : pid(...t.split('/'));
const jl = (label, to) => `<a class="bdp-go" href="#${to}" data-dd-jump="${to}">${esc(label)} <span aria-hidden="true">&rarr;</span></a>`;
const ARTS = new Set();   // one drawing once on the page (Revision 04, point 1)
const art = (k, cls) => { if (!k || /(^|:)(none|photo|undefined)$/.test(k) || ARTS.has(k)) return ''; ARTS.add(k); return `<div class="bdp-art${cls ? ' ' + cls : ''}" data-dd-art="${esc(k)}"></div>`; };
const USED = new Set();   // one photograph once in the topics below the gallery (Revision 04, point 1)
const pic = (k) => { const g = gal(k); if (!g || USED.has(k)) return ''; USED.add(k); return `<figure class="bdp-ph${g.cut ? ' cut' : ''}"><img src="${g.url}" alt="${esc(g.alt)}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async"><figcaption>${esc(g.label || g.alt)}</figcaption></figure>`; };
const FILMUSED = new Set();   // one film once on the page
const film = (key, title, lab) => C.VIDEOS[key] && !FILMUSED.has(key) && FILMUSED.add(key) ? `<figure class="dd-v bdp-film"><div class="dd-v__f"><video controls playsinline preload="metadata" aria-label="${esc(title)}"><source src="${C.VIDEOS[key]}#t=0.4" type="video/mp4"></video></div><figcaption>${lab ? `<span class="k-mode">${esc(lab)}</span> ` : ''}<strong>${esc(title)}</strong></figcaption></figure>` : '';
const FILMT = { benefits: 'Natural Latex Origin: from latex milk to foam', adaptation: 'Elasticity: latex movement and instant response', zones: '7-Zone Spinal Alignment', ventilation: 'Airflow through the channels', quality: 'Durability pressure test' };
/* the television's texts: paragraphs, lists and two-column rows; a paragraph repeated in the source is shown once */
const blocks = (bl) => { const out = []; let li = [], prev = ''; const flush = () => { if (li.length) { out.push('<ul>' + li.join('') + '</ul>'); li = []; } };
  (bl || []).forEach((x) => { const k = JSON.stringify(x); if (k === prev) return; prev = k;
    if (x.k === 'li') { li.push('<li>' + tx(x.t) + '</li>'); return; } flush();
    out.push(x.k === 'row' ? `<p><strong>${tx(x.a)}</strong> ${tx(x.b)}</p>` : `<p>${tx(x.t)}</p>`); });
  flush(); return out.join(''); };
const groups = (gs) => (gs || []).map((g) => (g.h ? `<h4>${tx(g.h)}</h4>` : '') + blocks(g.blocks)).join('');
const cards = (n, list) => `<div class="dd-g dd-n${n}">${list.map(([h, s, t]) => `<div class="dd-c"><p class="k-n">${tx(h)}</p>${s ? `<p class="k-st">${tx(s)}</p>` : ''}${t ? `<p class="k-d">${tx(t)}</p>` : ''}</div>`).join('')}</div>`;
/* the special screens of the television, whose words live in its views (prep, journey, cover care, cover warranty) */
const PREP = [['Packaging', 'Your mattress travels in a strong technical-textile transport bag with a zip, with extra protective wrapping inside. The bag is only for the journey: never test the mattress in it. Always unpack it first, then try it.'], ['Get your home ready', 'A mattress is one of the largest single items you will ever have delivered. A kitchen comes in modules; your mattress comes in one piece. Before delivery day, measure the doors, stairs and corners on the way to the bedroom and clear the path.'], ['Why it is never rolled', '100% natural latex cannot be rolled, compressed or vacuum-packed. It is about twice as dense as standard foam, and roll-pack machines are not built for that. The same density and elasticity give Botanic its high Support.'], ['A two-person team', 'Large and heavy mattresses are delivered by a two-person team. You are not on your own with it.']];
const JOURNEY = [['Order confirmed', 'Your order is confirmed and goes into production.'], ['In production', 'Made to your size, depth, firmness and cover.'], ['Quality tested', 'Checked before it leaves production.'], ['Prepared for dispatch', 'Packed and handed to our specialist courier.'], ['In transit', 'On its way to your local depot.'], ['At the depot', 'At your local depot, ready for delivery.'], ['Out for delivery', 'Your two-person delivery team is on the way.']];
const JCARDS = [['A notification at every step', 'You get a message at every stage, from us and from the courier, from production to your door.'], ['Delivery included', 'The price includes delivery. No extra transport fees.'], ['Made to order', '20 Days Delivery from your confirmed order.']];
const CARE = [['A zip on every cover', 'Every cover is zip-off. It opens and comes off the core, so you can wash it.'], ['100% washable', 'All four cover materials can go in the wash. Keeping a cover clean is how you keep the mattress hygienic for years.'], ['40°C at most', 'Wash at no more than 40°C. That is the confirmed limit for every cover.']];
const CWARR = [['The latex core is covered', 'The warranty and any claim are for the natural latex core.'], ['Covers are not covered', 'Covers are not part of the warranty. Only the latex core is.'], ['If the core has a problem', 'Then, and only then, we handle a claim for the core. You take your cover off and fit it again afterwards. It is a zip-off cover, so that is easy.'], ['A second cover', 'Need a spare, or want a different material later? You can order an extra cover with your mattress, or at any time afterwards.']];
/* one panel of the television as a block of the standard module (closed "learn more", as on Botanic) */
function panelBody(cid, p) {
  const c = CUR(cid + '/' + p.id);
  switch (p.kind) {
    case 'read': case 'article': return groups(p.groups);
    case 'points': return (p.title ? `<p class="dd-lead">${tx(p.title)}</p>` : '') + cards(2, p.items.map((x) => [x.t, '', x.d])) + (p.video ? film(p.video, 'Natural Latex Origin: from latex milk to foam') : '');
    case 'numerals': return cards(3, p.items.map((x) => [x.v + ' ' + x.u, x.k, x.b]).concat(c.third ? [[c.third.v, c.third.k, c.third.b]] : [[TVC.quality.lifespan.v, TVC.quality.lifespan.k, TVC.quality.lifespan.b]]));
    case 'certs': return art('dp:certs') + cards(2, p.items.map((x) => [x.m, x.s, x.d]));
    case 'zones': return `<ol class="bdp-ol">${p.items.map((x) => `<li><strong>${tx(x.n)}</strong>${x.note ? ' · ' + tx(x.note) : ''}</li>`).join('')}</ol>`;
    case 'zonesdp': return `<div class="bdp-row"><div class="bdp-tx"><ul>${p.lines.map((l) => `<li>${tx(l)}</li>`).join('')}</ul><p>${tx(p.topper)}</p></div><div class="bdp-vis">${art('zonesdp')}</div></div>`;
    case 'density': { const d = CUR('density'); return `<p class="dd-lead">${tx(d.sub)}</p>${cards(4, d.cards)}<p class="bdp-band">${tx(d.band)}</p><p>${tx(d.note)}</p>`; }
    case 'adjust': { const a = CUR('adaptation/adjustable'); return `<div class="bdp-row"><div class="bdp-tx"><p class="dd-lead">${tx(a.sub)}</p><p><strong>Positions it suits:</strong> ${a.positions.map(esc).join(' · ')}</p></div><div class="bdp-vis">${art('adjust')}${pic('adaptation/adjustable')}</div></div>${cards(2, a.points.map(([h, t]) => [h, '', t]))}`; }
    case 'covercare': return art('zip', 'wide') + cards(3, CARE.map(([h, t]) => [h, '', t]));
    case 'coverwarranty': return cards(2, CWARR.map(([h, t]) => [h, '', t]));
    case 'prep': return cards(2, PREP.map(([h, t]) => [h, '', t]));
    case 'journey': return `<ol class="bdp-ol bdp-jny">${JOURNEY.map(([h, t]) => `<li><strong>${esc(h)}</strong> · ${esc(t)}</li>`).join('')}</ol>${cards(3, JCARDS.map(([h, t]) => [h, '', t]))}`;
    case 'quality': return `<p class="dd-lead">${tx(p.sub)}</p>` + cards(3, TVC.quality.overview.map((o) => [o.k, '', o.nums ? o.nums.map((n) => n[0] + ' ' + n[1]).join(' · ') : o.line]));
    case 'pillars': return cards(2, C.PILLARS.map((x) => [x.t, x.k, x.d]));
    case 'step': return p.step === 'review' ? `<ol class="bdp-flow">${CUR('delivery/yours').flow.map((f) => `<li>${esc(f)}</li>`).join('')}</ol><p>Your choices sit in the selector beside this text, the same five as in the shop's bag. ${jl('Check your selection', 'bdp-size')}</p>` : '';
    default: return '';
  }
}
const mtitle = (cid, p) => p.kind === 'density' ? CUR('density').title : p.kind === 'adjust' ? CUR('adaptation/adjustable').title : (p.title || p.label);
const learn = (cid, p) => { const body = panelBody(cid, p); return body ? `<details class="dd-m" id="${pid(cid, p.id)}"><summary>${tx(mtitle(cid, p))}</summary><section><div class="dd-m__b">${body}</div></section></details>` : ''; };
/* a Dual Plush part: the explanation on the left, its approved drawing on the right (and a photograph only where the topic has no film) */
const dpRow = (cid, p, photo) => `<div class="bdp-row" id="${pid(cid, p.id)}"><div class="bdp-tx"><h3>${tx(p.title)}</h3>${p.slogan ? `<p class="bdp-sl">${tx(p.slogan)}</p>` : ''}${(p.chain || []).map(([h, t]) => `<h4>${tx(h)}</h4><p>${tx(t)}</p>`).join('')}${p.more ? `<p>${jl(p.more[0], jumpTo(p.more[1]))}</p>` : ''}</div><div class="bdp-vis">${art('dp:' + p.art)}${photo ? pic(photo) : ''}</div></div>`;
const PHOTO = { comfort: 'why/combined', support: 'why/confidence', delivery: 'delivery' };
/* Revision 08: every topic ends with where to go next: the next topic, or straight to the choices */
const NAVORD = [['why', 'Why Dual Plush?'], ['discover', 'Discover'], ['comfort', 'Comfort'], ['benefits', 'Benefits'], ['support', 'Support'], ['adaptation', 'Adaptation'], ['zones', '7-Zone'], ['ventilation', 'Ventilation'], ['hygiene', 'Hypoallergenic'], ['quality', 'Quality'], ['delivery', 'Delivery']];
const navNext = (cid) => { const i = NAVORD.findIndex((x) => x[0] === cid); if (i < 0) return ''; const n = NAVORD[i + 1];
  return `<p class="bdp-next"><span>What next?</span>${n ? `<a href="#bdp-${n[0]}" data-dd-jump="bdp-${n[0]}">Next topic: ${esc(n[1])} <span aria-hidden="true">&darr;</span></a>` : ''}<a class="bdp-next__buy" href="#bdp-size" data-dd-jump="bdp-size">Ready? Choose your size <span aria-hidden="true">&rarr;</span></a></p>`; };
function topic(cid, grp, open, h) {
  const ch = chap(cid), head = (C.DP_FIRST[cid] && C.DP_FIRST[cid].head) || ch.head || {};
  const dpf = ch.panels.filter((p) => p.kind === 'dpf'), rest = ch.panels.filter((p) => p.kind !== 'dpf');
  const f = dpf.find((p) => p.film);
  if (open) {   // an open section: the film (or photograph) is already outside any collapse; it carries the section's name
    return sec('section', grp, cid, h, head.title || ch.label,
      (f ? film(f.film, FILMT[f.film] || h, 'Film · ' + h) : '') + (!dpf.length && PHOTO[cid] ? `<div class="bdp-row"><div class="bdp-tx"><p class="dd-lead">${tx(head.sub || '')}</p></div><div class="bdp-vis">${pic(PHOTO[cid])}</div></div>` : head.sub ? `<p class="dd-lead">${tx(head.sub)}</p>` : '') +
      dpf.map((p, i) => dpRow(cid, p, !f && i === 0 ? PHOTO[cid] : null)).join('') + rest.map((p) => learn(cid, p)).join('') + navNext(cid));
  }
  /* Revision 07: a collapsed section keeps its film (or photograph) OUTSIDE the collapse, as a preview card that names the section it belongs to
     and opens it; the section itself (the details) follows directly below, so the two always read as one piece. */
  const kind = f ? 'Film' : 'Photo';
  const media = f ? film(f.film, FILMT[f.film] || h) : (PHOTO[cid] ? pic(PHOTO[cid]) : '');
  const body = (!dpf.length && PHOTO[cid] ? '' : '') + (head.sub ? `<p class="dd-lead">${tx(head.sub)}</p>` : '') +
    dpf.map((p) => dpRow(cid, p, null)).join('') + rest.map((p) => learn(cid, p)).join('') + navNext(cid);
  const det = sec('details', grp, cid, h, head.title || ch.label, body).replace(`id="bdp-${cid}"`, `id="bdp-${cid}-d"`);
  if (!media) return det.replace(`id="bdp-${cid}-d"`, `id="bdp-${cid}"`);
  const br = f ? BRIEF[`${cid}/${f.id}`] : null;
  const lead = br ? br[0] : (head.sub || '');
  const pts = br ? `<ul>${br[1].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  return `<div class="bdp-tw" id="bdp-${cid}"><div class="bdp-pv"><div class="bdp-pv__m">${media}</div><div class="bdp-pv__b"><small class="bdp-pv__k">${esc(h)} &middot; ${kind}</small><p class="bdp-pv__l">${tx(lead)}</p>${pts}<a class="bdp-go bdp-pv__o" href="#bdp-${cid}" data-dd-jump="bdp-${cid}">Open the &ldquo;${esc(h)}&rdquo; section below <span aria-hidden="true">&darr;</span></a></div></div>${det}</div>`;
}
/* ---- WHY DUAL PLUSH: the concept, drawn; the five reasons; the seven parts, each with its drawing ---- */
const W = chap('why'), WL = W.panels.find((p) => p.kind === 'whyland');
const why = sec('section', 2, 'why', 'Why Dual Plush?', WL.title, `<p class="dd-lead">${tx(WL.sub)} ${esc(C.SLOGAN_SA)}</p>` +
  `<div class="dd-g dd-n2">${WL.reasons.map(([h, t]) => `<div class="dd-c"><p class="k-n">${tx(h)}</p><p class="k-d">${tx(t)}</p></div>`).join('')}</div>` +
  W.panels.filter((p) => p.kind === 'why').map((p) => `<div class="bdp-row" id="${pid('why', p.id)}"><div class="bdp-tx"><p class="bdp-k">${esc(p.label)}</p><h3>${tx(p.title)}</h3>${p.sub ? `<p class="bdp-sl">${tx(p.sub)}</p>` : ''}` +
    [['Your need', p.need], ['How it works', p.principle], ['Our solution', p.solution], ['What you gain', p.benefit]].map(([k, t]) => `<h4>${k}</h4><p>${tx(t)}</p>`).join('') +
    `</div><div class="bdp-vis">${p.art === 'concept' ? art('concept') + art('scale') : p.art === 'photo' ? pic('why/adapt') : art('w:' + p.art)}</div></div>`).join(''));
const D0 = chap('discover');
const discoverS = sec('details', 2, 'discover', 'Discover', D0.head ? D0.head.title || 'Natural Product. Custom Made.' : 'Natural Product. Custom Made.',
  D0.panels.filter((p) => ['pillars', 'read'].includes(p.kind)).map((p) => `<h3 id="${pid('discover', p.id)}">${tx(p.title || p.label)}</h3>` + panelBody('discover', p)).join(''));
/* ---- CHOOSE YOUR SYSTEM: the same five choices as the selector beside the text, as pictures; a choice here sets the selector ---- */
const STAR = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="currentColor"/></svg>';
const QS = { size: ['How big is your bed?', 'Choose your size. Every size is shown in centimetres and in inches.', 'Size'], depth: ['How thick should it be?', C.DEPTH_SUB, 'Depth'], firmness: ['How firm should it be for your body?', C.FIRM_SUB, 'Firmness'], cover: ['Which cover do you prefer?', 'Tap a cover to see what it does for you.', 'Covers'], finish: ['One cover or two?', 'The cover finish: each part in its own cover, or one shared cover.', 'Cover Finish'] };
/* the selection system of the television (Cosmic Selection): the question on a dark banner, the choices on the olive panel; the same cards, the same colours */
const pick = (role, fallback) => `<div class="bdp-sel"><div class="bdp-q dd-dk"><p class="bdp-q__k">${STAR}Your ${esc(QS[role][2])} · choose here, or in the shop's menu beside this text</p><h3>${esc(QS[role][0])}</h3><p>${esc(QS[role][1])}</p></div><div class="bdp-cosmos"><p class="bdp-cosmos__h"><span>${STAR}Your choice</span><em>Same choice as the menu on the right</em></p><div class="bdp-pk" data-dd-pick="${role}">${fallback}</div></div></div>`;
const FAMS = [['Single', (s) => s.dims[0] < 120], ['Double', (s) => s.dims[0] >= 120 && s.dims[0] < 150], ['King', (s) => s.dims[0] >= 150 && s.dims[0] < 180], ['Super King and larger', (s) => s.dims[0] >= 180]];
const sizeFb = `<div class="dd-g dd-n2">${FAMS.map(([n, f]) => [n, TVC.sizes.filter(f)]).filter(([, l]) => l.length).map(([n, l]) => `<div class="dd-c"><p class="k-n">${esc(n)}</p><p class="k-d">${l.map((s) => `${esc(s.name)} · ${s.dims[0]} × ${s.dims[1]} cm`).join('<br>')}</p></div>`).join('')}</div>`;
const sizeS = sec('details', 1, 'size', 'Size', 'Choose Your Size: 22 Sizes, Made To Order',
  `${pick('size', sizeFb)}<p>Sizes outside the list are made on request: contact us.</p>`);
const H = chap('height');
const depthFb = `<div class="dd-g dd-n2">${C.DEPTHS.map((d) => `<div class="dd-c"><p class="k-cm">${d.cm} cm</p><p class="k-in">${(d.cm / 2.54).toFixed(1)} inches</p><p class="k-n">${d.mat} cm mattress + ${d.top} cm topper</p></div>`).join('')}</div>`;
const depthS = sec('details', 1, 'depth', 'Depth', 'Choose Your Dual Plush Depth', `${pick('depth', depthFb)}` +
  H.panels.filter((p) => p.kind !== 'step').map((p) => learn('height', p)).join(''));
const F = chap('firmness'), FC = CUR('firmness/choose');
const firmFb = `<div class="dd-g dd-n3">${C.MIXES.map((m) => `<div class="dd-c"><p class="k-name">${esc(m.mix)}</p><p class="k-kg">${esc(m.range.replace(/^Recommended /, ''))}</p><p class="k-st">${esc(m.rangeSt)}</p><p class="k-desc">Mattress ${esc(m.mattress)} + Topper ${esc(m.topper)}. ${bo(m.desc)}</p></div>`).join('')}</div><p class="k-notice">${esc(C.RANGE_NOTE)}</p>`;
const firm = sec('section', 1, 'firmness', 'Firmness Mix', FC.kicker || 'Choose Your Dual Plush Firmness Mix', `${pick('firmness', firmFb)}` +
  F.panels.filter((p) => p.kind !== 'step').map((p) => learn('firmness', p)).join(''));
const V = chap('covers');
const coverFb = `<div class="dd-g dd-n4">${TVC.covers.map((x) => `<div class="dd-c"><p class="k-n">${esc(x.name)}</p><p class="k-st">${esc(x.tag)}</p><p class="k-d">${esc(x.line || '')}</p></div>`).join('')}</div>`;
const finFb = `<div class="dd-g dd-n2">${C.FINISHES.map((f) => `<div class="dd-c"><p class="k-n">${esc(f.name)}</p><p class="k-t">${esc(f.tag)}</p><p class="k-d">${esc(f.body)}</p></div>`).join('')}</div>`;
const coversS = sec('details', 1, 'covers', 'Covers', 'Cover Fabric And Cover Finish', `<p class="dd-lead">${esc(C.COVER_SUB)}</p><h3>1 · The fabric</h3>${pick('cover', coverFb)}` +
  `<div id="bdp-finish" class="bdp-fin"><h3>2 · The cover finish: one cover or two?</h3>${pick('finish', finFb)}<p>${esc(C.FINISH_NOTE)}</p></div>` +
  V.panels.filter((p) => p.kind !== 'step').map((p) => p.id === 'fit2' ? learn('covers', p).replace('<div class="dd-m__b">', `<div class="dd-m__b">${art('coverfit', 'wide')}`) : p.id === 'finish' ? learn('covers', p).replace('<div class="dd-m__b">', `<div class="dd-m__b">${art('finishpair', 'wide')}`) : learn('covers', p)).join(''));
const customS = sec('details', 1, 'custom', 'Custom Made', C.CUSTOM.tag1, `<div class="bdp-row"><div class="bdp-tx"><p class="dd-lead">22 sizes × 2 depths × 3 firmness mixes × 4 cover fabrics × 2 cover finishes = <strong>1,056</strong> configurations.</p><p>${esc(C.CUSTOM.lead)}</p><p><em>${esc(C.CUSTOM.tag2)}</em></p><p>${esc(C.CUSTOM.note)}</p></div><div class="bdp-vis">${pic('discover/custommade')}</div></div>`);
/* ---- THE TOPICS (Revision 04, point 7: nothing of the television left out) ---- */
const latexS = [topic('comfort', 2, true, 'Comfort'), topic('benefits', 2, false, 'Benefits'), topic('support', 2, false, 'Support'), topic('adaptation', 2, false, 'Adaptation'),
  topic('zones', 2, false, '7-Zone'), topic('ventilation', 2, false, 'Ventilation'), topic('hygiene', 2, false, 'Hypoallergenic')].join('');
const qualityS = topic('quality', 3, false, 'Quality'), deliveryS = topic('delivery', 3, false, 'Delivery');
/* ---- THE BAR: every topic of the television, one tap away, and back to the top where the gallery is ---- */
const BAR = [['Explore', [['why', 'Why Dual Plush?'], ['discover', 'Discover'], ['comfort', 'Comfort'], ['benefits', 'Benefits'], ['support', 'Support'], ['adaptation', 'Adaptation'], ['zones', '7-Zone'], ['ventilation', 'Ventilation'], ['hygiene', 'Hypoallergenic'], ['quality', 'Quality'], ['delivery', 'Delivery']]],
  ['Select & Buy', [['size', 'Size'], ['depth', 'Depth'], ['firmness', 'Firmness'], ['covers', 'Covers'], ['custom', 'Custom Made']]]];
const bar = `<nav id="bdp-bar" aria-label="Topics of Botanic Dual Plush">${BAR.map(([k, l], i) => `<div class="bdp-bar__r${i ? ' bdp-buy' : ''}"><span class="bdp-bar__k">${esc(k)}</span>${l.map(([id, n]) => `<a href="#bdp-${id}" data-dd-jump="bdp-${id}">${esc(n)}</a>`).join('')}${i ? '<a class="bdp-cmp" href="#bdp-top-head" data-dd-compact="1">Compact Module</a><a class="bdp-up" href="#bdp-top-head" data-dd-top="1">&uarr; Top</a>' : ''}</div>`).join('')}</nav>`;
const end = `<aside class="dd-end dd-dk"><figure class="dd-end__p"><img src="${gal('discover').url}" alt="${esc(gal('discover').alt)}" width="${gal('discover').w}" height="${gal('discover').h}" loading="lazy" decoding="async"></figure><div class="dd-end__t"><h3>Firm Support. Personal Comfort.</h3><p>A natural latex topper on a natural latex mattress, made to your confirmed choices: support from below, comfort on top, one system.</p></div></aside>`;
/* the standard module's own additions to the Botanic stylesheet, in the television's colours (Revision 04, point 10) */
const EXTRA = `<style>
#bdp-top.dd-std{--f:Chillax,"Helvetica Neue",Arial,sans-serif;--tv1:#383626;--tv2:#4B4732;--lime:#CACA4A;--acc:#A7A93B;--card:#FCFAF8;--parch:#FBF8EC}
#bdp-top.dd-std .dd-acc{color:var(--acc)!important;font-weight:700}
#bdp-top.dd-std #bdp-bar{position:sticky;top:0;z-index:20;display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:12px 0 14px;padding:7px 8px;background:var(--tv1);border-radius:12px;box-shadow:0 10px 20px -16px rgba(0,0,0,.6)}
#bdp-top.dd-std .bdp-bar__r{display:contents}
#bdp-top.dd-std .bdp-bar__k{font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--lime)!important;margin:0 1px 0 3px}
#bdp-top.dd-std #bdp-bar a{font-size:12px;font-weight:600;line-height:1.2;padding:4px 8px;border-radius:7px;border:1px solid rgba(247,245,232,.2);color:#F7F5E8!important;text-decoration:none;white-space:nowrap}
#bdp-top.dd-std #bdp-bar a:hover,#bdp-top.dd-std #bdp-bar a:focus-visible{background:var(--tv2);border-color:var(--lime);outline:none}
#bdp-top.dd-std #bdp-bar .bdp-buy a{background:var(--tv2);border-color:#7E8027}
#bdp-top.dd-std #bdp-bar a.bdp-cmp{display:none;margin-left:auto}
#bdp-top.dd-std.dd-live #bdp-bar a.bdp-cmp{display:inline-block;background:#6E8601;border-color:#6E8601}
#bdp-top.dd-std.dd-live #bdp-bar a.bdp-cmp+a.bdp-up{margin-left:0}
#bdp-top.dd-std #bdp-bar a.bdp-up{margin-left:auto;background:var(--lime);border-color:var(--lime);color:#2C2A1E!important}
#bdp-top.dd-std .dd-t,#bdp-top.dd-std .dd-m,#bdp-top.dd-std .bdp-row{scroll-margin-top:96px}
#bdp-top.dd-std .dd-hit{outline:3px solid var(--lime);outline-offset:2px}
#bdp-top.dd-std .bdp-next{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;margin:18px 0 4px;padding-top:12px;border-top:1px solid rgba(58,57,50,.18)}
#bdp-top.dd-std .bdp-next>span:first-child{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6A6530}
#bdp-top.dd-std .bdp-next a{display:inline-block;padding:8px 14px;border-radius:9px;border:1.5px solid #3A3932;background:#F7F5E8;color:#2C2A1E!important;font-weight:600;font-size:14px;text-decoration:none}
#bdp-top.dd-std .bdp-next a:hover,#bdp-top.dd-std .bdp-next a:focus-visible{background:#3A3932;color:#F7F5E8!important}
#bdp-top.dd-std .bdp-next a.bdp-next__buy{background:#3A3932;color:#F7F5E8!important}
#bdp-top.dd-std .bdp-next a.bdp-next__buy:hover,#bdp-top.dd-std .bdp-next a.bdp-next__buy:focus-visible{background:#6E8601;border-color:#6E8601;color:#FFFFFF!important}
/* Revision 08: THE TYPE SCALE of the Standard Module. Light 300: the big question and the lead line. Regular 400: reading text. Medium 500: captions and small notes.
   Semi-bold 600: topic titles, buttons and small headings. Bold 700: key words, key facts and the one sentence to remember in a paragraph. */
#bdp-top.dd-std{font-weight:400}
#bdp-top.dd-std .dd-lead{font-weight:300;font-size:1.12em;line-height:1.55}
#bdp-top.dd-std summary{font-weight:600}
#bdp-top.dd-std p small,#bdp-top.dd-std figcaption,#bdp-top.dd-std .dcap{font-weight:500}
#bdp-top.dd-std strong,#bdp-top.dd-std b{font-weight:700}
#bdp-top.dd-std .dd-key{font-weight:700;font-size:1.04em}
#bdp-top.dd-std a.bdp-go,#bdp-top.dd-std .bdp-pv__l{font-weight:600}
#bdp-top.dd-std .dd-next::before{content:attr(data-dd-step);display:inline-block;margin:0 0 8px;padding:6px 12px;border-radius:8px;background:#3A3932;color:#F7F5E8;font-weight:700;font-size:13px;letter-spacing:.02em;border:1.5px solid var(--lime)}
#bdp-top.dd-std .bdp-row{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;align-items:start;margin:14px 0;padding:14px 0 0;border-top:1px solid var(--line)}
#bdp-top.dd-std .bdp-row:has(>.bdp-vis>.on,>.bdp-vis>.bdp-ph){grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)}
@container ddt (max-width:620px){#bdp-top.dd-std .bdp-row:has(>.bdp-vis>.on,>.bdp-vis>.bdp-ph){grid-template-columns:minmax(0,1fr)}}
#bdp-top.dd-std .bdp-tx>h3:first-child,#bdp-top.dd-std .bdp-tx>.bdp-k:first-child{margin-top:0}
#bdp-top.dd-std .bdp-k{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--ol2)!important;margin:0 0 2px}
#bdp-top.dd-std .bdp-sl{font-weight:600;color:var(--ol2)!important}
#bdp-top.dd-std .bdp-vis{display:flex;flex-direction:column;gap:10px}
#bdp-top.dd-std [data-dd-art]:not(.on){display:none}
#bdp-top.dd-std .bdp-art.wide{margin:10px 0}
#bdp-top.dd-std .finpair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0}
#bdp-top.dd-std .fincmp{margin:0;display:flex;flex-direction:column;border:1.5px solid #D6D3BF;border-radius:14px;background:#FBF8EC;overflow:hidden}
#bdp-top.dd-std .fincmp.rec{border-color:#6E8601}
#bdp-top.dd-std .fincmp .fsv{display:grid;place-items:center;padding:14px 12px 6px;background:linear-gradient(180deg,#EEEDE0,#E4E1CF)}
#bdp-top.dd-std .fincmp .fsv svg{width:100%;height:auto;max-height:150px}
#bdp-top.dd-std .fincmp figcaption{display:flex;flex-direction:column;gap:3px;padding:10px 14px 14px}
#bdp-top.dd-std .fincmp small{font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:#6A6530}
#bdp-top.dd-std .fincmp b{font-size:16px;color:#2C2A1E}
#bdp-top.dd-std .fincmp span{font-size:13.5px;line-height:1.4;color:#3B3727}
@media (max-width:600px){#bdp-top.dd-std .finpair{grid-template-columns:1fr}}
#bdp-top.dd-std .bdp-ph{margin:0;background:var(--parch);border:1px solid #D9D2B4;border-radius:12px;padding:8px}
#bdp-top.dd-std .bdp-ph.cut img{background:transparent;border-radius:0}
#bdp-top.dd-std .bdp-ph figcaption{font-size:12px;text-align:center;margin-top:4px;color:var(--mute)!important}
#bdp-top.dd-std .bdp-film{margin:12px 0}
#bdp-top.dd-std .bdp-hf{display:grid;gap:12px;margin:14px 0}
#bdp-top.dd-std .bdp-hv{margin:0}
#bdp-top.dd-std .bdp-hv video{width:100%;height:auto;aspect-ratio:1546/1080;object-fit:cover;background:#1c1b14;border-radius:12px;display:block}
#bdp-top.dd-std .bdp-yt{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:12px;background:var(--tv1);color:#F7F5E8!important;text-decoration:none}
#bdp-top.dd-std .bdp-yt:hover,#bdp-top.dd-std .bdp-yt:focus{background:var(--tv2)}
#bdp-top.dd-std .bdp-yt__p{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:12px;background:var(--lime);color:#2C2A1E;font-size:20px}
#bdp-top.dd-std .bdp-yt__t{display:flex;flex-direction:column;gap:2px;min-width:0}
#bdp-top.dd-std .bdp-yt small{font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:var(--lime)!important}
#bdp-top.dd-std .bdp-yt strong{font-size:17px;color:#F7F5E8!important}
#bdp-top.dd-std .bdp-yt em{font-style:normal;font-size:12.5px;color:#D9D5B8!important}
#bdp-top.dd-std .bdp-ytp{border-radius:12px;overflow:hidden;background:#000}
#bdp-top.dd-std .bdp-ytp iframe{display:block;width:100%;aspect-ratio:16/9;border:0}
#bdp-top.dd-std .bdp-ytp a{display:block;padding:10px 14px;text-align:center;background:var(--tv1);color:#F7F5E8!important;font-weight:600}
#bdp-top.dd-std .bdp-tw{margin:12px 0;border-radius:12px}
#bdp-top.dd-std .bdp-pv{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:14px;align-items:center;padding:12px;border:1px solid #D9D2B4;border-bottom:0;border-radius:12px 12px 0 0;background:var(--parch)}
#bdp-top.dd-std .bdp-pv__m .bdp-film,#bdp-top.dd-std .bdp-pv__m .bdp-ph{margin:0}
#bdp-top.dd-std .bdp-pv__m video{width:100%;height:auto;border-radius:8px;display:block}
#bdp-top.dd-std .bdp-pv__k{display:inline-block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:#F7F5E8!important;background:var(--tv1);border-radius:7px;padding:4px 9px}
#bdp-top.dd-std .bdp-pv__l{font-size:16px;line-height:1.35;font-weight:600;margin:8px 0 4px}
#bdp-top.dd-std .bdp-pv__b ul{margin:0 0 8px;padding-left:1.2em;font-size:14px}
#bdp-top.dd-std .bdp-pv__o{display:inline-block;margin-top:2px}
#bdp-top.dd-std .bdp-tw>.dd-t{margin-top:0;border-top-left-radius:0;border-top-right-radius:0}
@media (max-width:640px){#bdp-top.dd-std .bdp-pv{grid-template-columns:1fr}}
#bdp-top.dd-std .bdp-go{font-weight:700}
#bdp-top.dd-std .bdp-band{background:var(--tv1);color:#F7F5E8!important;border-radius:12px;padding:12px 14px;font-weight:600}
#bdp-top.dd-std .bdp-ol{padding-left:1.4em}
#bdp-top.dd-std .bdp-flow{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;counter-reset:f}
#bdp-top.dd-std .bdp-flow li{counter-increment:f;background:var(--tv1);color:#F7F5E8!important;border-radius:7px;padding:6px 12px;font-weight:600}
#bdp-top.dd-std .bdp-flow li::before{content:counter(f) " · ";color:var(--lime)}
#bdp-top.dd-std .bdp-fin{margin:16px 0 6px;padding:12px 0 0;border-top:1px solid var(--line)}
#bdp-top.dd-std .dsheet{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-width:0;padding:12px 14px;border-radius:12px;background:var(--parch);border:1px solid #D9D2B4;box-shadow:inset 0 0 0 4px var(--parch),inset 0 0 0 5px rgba(59,55,39,.16)}
#bdp-top.dd-std .dsheet svg{display:block;width:100%;height:auto;max-height:270px;overflow:visible}
#bdp-top.dd-std .dsheet .dcap{margin:0;font-size:12.5px;line-height:1.35;text-align:center;color:#3B3727!important}
#bdp-top.dd-std .dsheet .dcap b{color:#2C2A1E}
#bdp-top.dd-std .dcert{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 14px}
#bdp-top.dd-std .dcert span{display:flex;flex-direction:column;align-items:center;gap:4px;width:84px}
#bdp-top.dd-std .dcert img{height:38px;width:auto;max-width:84px;object-fit:contain;border-radius:0}
#bdp-top.dd-std .dcert small{font-size:10.5px;line-height:1.2;text-align:center;font-weight:600}
#bdp-top.dd-std .zsk svg{width:100%;height:auto}
#bdp-top.dd-std .wpairs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%}
#bdp-top.dd-std .wp{display:flex;flex-direction:column;align-items:center;gap:3px;background:var(--card);border-radius:10px;padding:8px 6px;text-align:center}
#bdp-top.dd-std .wp svg{max-height:64px}
#bdp-top.dd-std .wp em,#bdp-top.dd-std .wp small{font-style:normal;font-size:11.5px;color:#5E5A44!important;text-align:center}

/* Revision 07: how Dual Plush works - the topper sits ON TOP of the mattress, both chosen from the body weight */
#bdp-top.dd-std .wflow2{display:grid;grid-template-columns:minmax(0,.8fr) auto minmax(0,1.5fr);align-items:center;gap:10px;width:100%;}
#bdp-top.dd-std .wflow2 span{display:flex;flex-direction:column;align-items:center;text-align:center;padding:10px 12px;}
#bdp-top.dd-std .wflow2 small{font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#6A6530!important;}
#bdp-top.dd-std .wflow2 b{font-size:15px;color:#2C2A1E;}
#bdp-top.dd-std .wflow2 em{font-style:normal;font-size:12.5px;color:#5E5A44;}
#bdp-top.dd-std .wflow2 .wfw{border-radius:12px;background:var(--card);border:1px solid #D6D3BF;}
#bdp-top.dd-std .wflow2 .wfa{font-style:normal;font-size:22px;font-weight:700;color:var(--tv2);}
#bdp-top.dd-std .wflow2 .wfs{display:flex;flex-direction:column;gap:0;}
#bdp-top.dd-std .wflow2 .wft{background:#EDE9CF;border:1px solid #CFCAA6;border-radius:12px 12px 0 0;padding:12px;}
#bdp-top.dd-std .wflow2 .wfm{background:var(--tv2);border:1px solid var(--tv2);border-radius:0 0 12px 12px;padding:22px 12px;}
#bdp-top.dd-std .wflow2 .wfm small{color:var(--lime)!important;}
#bdp-top.dd-std .wflow2 .wfm b{color:#F3F1E0;}
#bdp-top.dd-std .wflow2 .wfm em{color:#D9D5B8;}
@media (max-width:560px){#bdp-top.dd-std .wflow2{grid-template-columns:1fr}#bdp-top.dd-std .wflow2 .wfa{transform:rotate(90deg);justify-self:center}}

#bdp-top.dd-std .wflow{display:flex;flex-direction:column;align-items:center;gap:4px;width:100%}
#bdp-top.dd-std .wflow span{display:flex;flex-direction:column;align-items:center;width:88%;padding:9px 12px;border-radius:12px;background:var(--card);border:1px solid #D6D3BF;text-align:center}
#bdp-top.dd-std .wflow span small{font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#6A6530!important}
#bdp-top.dd-std .wflow span b{font-size:15px;color:#2C2A1E}
#bdp-top.dd-std .wflow .wf2{background:var(--tv2);border-color:var(--tv2)}
#bdp-top.dd-std .wflow .wf2 small{color:var(--lime)!important}
#bdp-top.dd-std .wflow .wf2 b{color:#F3F1E0}
#bdp-top.dd-std .wflow i{font-style:normal;color:var(--tv2);font-weight:700}
#bdp-top.dd-std .wcmp{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%}
#bdp-top.dd-std .wcmp div{display:flex;flex-direction:column;align-items:center;gap:4px;background:var(--card);border-radius:12px;padding:12px 8px;text-align:center}
#bdp-top.dd-std .wcmp svg{max-height:120px}
#bdp-top.dd-std .wcmp b{font-size:14px;color:#2C2A1E}
#bdp-top.dd-std .wcmp small{font-size:12px;color:#5E5A44!important}
#bdp-top.dd-std .w23{display:grid;grid-template-columns:1fr;gap:10px;width:100%}
#bdp-top.dd-std .w23>div{display:flex;flex-direction:column;gap:2px;background:rgba(252,250,248,.7);border-radius:12px;padding:8px 10px}
#bdp-top.dd-std .w23k{font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:var(--tv2)!important}
#bdp-top.dd-std .w23x .w23k{color:#8A6A2E!important}
#bdp-top.dd-std .bdp-pk{margin:12px 0}
#bdp-top.dd-std .pk-fams{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#bdp-top.dd-std .pk-fam{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;font:inherit;cursor:pointer;padding:10px 12px 10px 16px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);box-shadow:inset 5px 0 0 var(--g)}
#bdp-top.dd-std .pk-fam b{font-size:15px}
#bdp-top.dd-std .pk-fam small{font-size:12px;color:var(--mute)!important}
#bdp-top.dd-std .pk-mine{display:inline-flex;align-items:center;gap:4px;font-style:normal;font-size:11px;font-weight:700;color:var(--tv2)!important}
#bdp-top.dd-std .pk-sizes{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px}
#bdp-top.dd-std .pk-row{display:grid;gap:10px}
#bdp-top.dd-std .pk-n2{grid-template-columns:repeat(2,minmax(0,1fr))}
#bdp-top.dd-std .pk-n3{grid-template-columns:repeat(3,minmax(0,1fr))}
#bdp-top.dd-std .pk-n4{grid-template-columns:repeat(4,minmax(0,1fr))}
@container ddt (max-width:620px){#bdp-top.dd-std .pk-n3,#bdp-top.dd-std .pk-n4,#bdp-top.dd-std .pk-fams{grid-template-columns:repeat(2,minmax(0,1fr))}}
#bdp-top.dd-std .pk-c{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:3px;text-align:left;font:inherit;cursor:pointer;padding:12px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);transition:transform .15s ease,box-shadow .15s ease}
#bdp-top.dd-std .pk-c:hover,#bdp-top.dd-std .pk-fam:hover{transform:translateY(-1px);box-shadow:0 8px 18px -14px rgba(44,42,30,.6)}
#bdp-top.dd-std .pk-fam:hover{box-shadow:inset 5px 0 0 var(--g),0 8px 18px -14px rgba(44,42,30,.6)}
#bdp-top.dd-std .pk-c:focus-visible,#bdp-top.dd-std .pk-fam:focus-visible{outline:3px solid var(--lime);outline-offset:2px}
#bdp-top.dd-std .pk-c b{font-size:15px}
#bdp-top.dd-std .pk-c span{font-size:13px}
#bdp-top.dd-std .pk-c small{font-size:12px;opacity:.85}
#bdp-top.dd-std .pk-c[aria-pressed=true],#bdp-top.dd-std .pk-fam[aria-pressed=true]{background:var(--tv1);border-color:var(--lime);color:#F7F5E8;box-shadow:0 0 0 3px rgba(202,202,74,.45)}
#bdp-top.dd-std .pk-fam[aria-pressed=true]{box-shadow:inset 5px 0 0 var(--g),0 0 0 3px rgba(202,202,74,.45)}
#bdp-top.dd-std .pk-fam[aria-pressed=true] small,#bdp-top.dd-std .pk-fam[aria-pressed=true] .pk-mine{color:#E7E4CF!important}
#bdp-top.dd-std .pk-ok{position:static;align-self:flex-start;margin:0 0 4px;display:inline-flex;align-items:center;gap:4px;font-style:normal;font-size:11px;font-weight:700;background:var(--acc);color:#fff!important;border-radius:7px;padding:2px 8px}
#bdp-top.dd-std .pk-art{display:block;width:100%;background:var(--parch);border-radius:8px;padding:6px;margin:0 0 4px}
#bdp-top.dd-std .pk-art svg{display:block;width:100%;height:auto;max-height:120px}
#bdp-top.dd-std .pk-tex{display:block;width:100%;aspect-ratio:4/3;border-radius:8px;background-size:cover;background-position:center;margin:0 0 4px}
#bdp-top.dd-std .pk-hint,#bdp-top.dd-std .pk-now{margin:10px 0 0;font-size:14px}
#bdp-top.dd-std .pk-info{margin:10px 0 0;padding:10px 14px;border-radius:12px;background:var(--latte)}
#bdp-top.dd-std .pk-info ul{margin:6px 0 0}

#bdp-top.dd-std .dd-gal__s>.dd-lbx{width:100%;height:100%}
#bdp-top.dd-std .dd-lbx>summary{list-style:none;cursor:zoom-in;display:block;width:100%;height:100%;position:relative}
#bdp-top.dd-std .dd-lbx>summary::-webkit-details-marker{display:none}
#bdp-top.dd-std .dd-lbx__x{display:none}
.product-details__description #bdp-top.dd-std .dd-lbx[open]>summary{position:fixed;inset:0;z-index:2147483000;background:rgba(28,27,18,.96);cursor:zoom-out;display:flex;align-items:center;justify-content:center;width:auto;height:auto}
.product-details__description #bdp-top.dd-std .dd-lbx[open]>summary img{width:min(94vw,1500px);height:88vh;object-fit:contain;cursor:zoom-out;border-radius:0;filter:none;padding:0}
.product-details__description #bdp-top.dd-std .dd-lbx[open]>summary .dd-lbx__x{display:block;position:absolute;top:16px;right:16px;font:700 14px var(--f);color:#FBFBED!important;background:var(--tv2);border:1.5px solid var(--lime);border-radius:7px;padding:8px 14px}
#bdp-top.dd-std .dd-gal__h{font-size:12px;text-align:center;color:var(--mute)!important;margin:2px 0 0;font-weight:600}
/* Revision 13b: the cover finish drawings are made at run time. Their colours and size are set here with the page's own rules, so a browser that does not apply the drawing's internal style still shows them. */
#bdp-top.dd-std .pk-fn .fin-art,#bdp-top.dd-std .fincmp .fin-art{display:block;width:100%;height:auto;max-width:100%;overflow:visible}
#bdp-top.dd-std .fin-art .ln{fill:none!important;stroke:#383626!important;stroke-width:2.4px;stroke-linecap:round;stroke-linejoin:round}
#bdp-top.dd-std .fin-art .cm{fill:#E2DDBA!important}
#bdp-top.dd-std .fin-art .ct{fill:#F4F1DC!important}
#bdp-top.dd-std .fin-art .co{fill:#EDE9CB!important}
/* Revision 13: "Custom Made" in the hero title is light (thin), still green */
#bdp-top.dd-std .dd-title .dd-bo.dd-cm,.dd-title .dd-cm{font-weight:300!important}
/* Revision 13: a camera and the number of pictures on the first picture, so the visitor sees there is a gallery to open */
#bdp-top.dd-std .dd-gal__cam{position:absolute;left:12px;bottom:12px;z-index:2;display:flex;align-items:center;gap:7px;padding:7px 12px 7px 10px;border-radius:10px;background:rgba(44,42,30,.92);color:#FBFBED!important;font-size:13px;font-weight:600;line-height:1.1;box-shadow:0 6px 16px -6px rgba(20,19,12,.65);pointer-events:none}
#bdp-top.dd-std .dd-gal__cam svg{flex:none;color:#DDEB8A}
#bdp-top.dd-std .dd-gal__cam b{font-size:15px;font-weight:700;color:#DDEB8A!important}
#bdp-top.dd-std .dd-gal__cam i{font-style:normal;font-weight:500;font-size:12px;color:rgba(251,251,237,.88)!important;padding-left:8px;border-left:1px solid rgba(251,251,237,.32)}
#bdp-top.dd-std .dd-lbx[open] .dd-gal__cam{display:none}
/* Revision 13: the size families, with the number of sizes in each one clear and large */
#bdp-top.dd-std .pk-fam b{font-size:19px;font-weight:700;line-height:1.15}
#bdp-top.dd-std .pk-fam small{margin-top:6px;padding:3px 10px;border-radius:8px;font-size:14px;font-weight:600;line-height:1.25;background:rgba(62,107,31,.12);border:1px solid rgba(62,107,31,.4);color:#2F4A12!important}
#bdp-top.dd-std .pk-fam small strong{font-size:17px;font-weight:800}
#bdp-top.dd-std .bdp-cosmos .pk-fam small{background:rgba(223,242,138,.16);border-color:rgba(223,242,138,.55);color:#E6F29C!important}
#bdp-top.dd-std .bdp-cosmos .pk-fam[aria-pressed=true] small{background:rgba(223,242,138,.22);color:#EEF7B4!important}
/* Revision 13: "Recommended construction" under Separate Covers in light green, readable and distinct */
#bdp-top.dd-std .fincmp.rec small{align-self:flex-start;padding:4px 10px;border-radius:7px;background:#DDEB8A;border:1px solid #9DBA2A;color:#2B4306}
#bdp-top.dd-std .bdp-cosmos .pk-c.pk-fn span.pk-tag.rec{display:inline-block;align-self:flex-start;padding:3px 10px;border-radius:7px;background:rgba(223,242,138,.16);border:1px solid rgba(223,242,138,.6);color:#E4F28F!important;font-weight:700;font-size:13.5px}
/* Revision 13: the chosen card winks once, then the page moves on */
@keyframes ddFlash{0%{transform:none;box-shadow:0 0 0 0 rgba(223,242,138,0)}26%{transform:scale(1.03);box-shadow:0 0 0 5px rgba(223,242,138,.95),0 0 26px 6px rgba(223,242,138,.5)}62%{transform:none;box-shadow:0 0 0 3px rgba(223,242,138,.65)}100%{transform:none;box-shadow:0 0 0 3px rgba(202,202,74,.55)}}
#bdp-top.dd-std .pk-c.dd-flash,#bdp-top.dd-std .pk-fam.dd-flash{animation:ddFlash .95s ease-out 1}
@media (prefers-reduced-motion:reduce){#bdp-top.dd-std .pk-c.dd-flash,#bdp-top.dd-std .pk-fam.dd-flash{animation:none;outline:4px solid #DDEB8A;outline-offset:2px}}
#bdp-top.dd-std .bdp-sel{margin:12px 0}
#bdp-top.dd-std .bdp-q{background:linear-gradient(160deg,#383626,#2C2A1E);border-radius:16px 16px 0 0;padding:14px 18px 12px}
#bdp-top.dd-std .bdp-q__k{display:flex;align-items:center;gap:7px;margin:0 0 4px;font-size:10.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--lime)!important}
#bdp-top.dd-std .bdp-q h3{margin:0 0 4px;font-size:22px;font-weight:300;color:#FBFBED!important}
#bdp-top.dd-std .bdp-q p:last-child{margin:0;font-size:14px;color:rgba(251,251,237,.85)!important}
#bdp-top.dd-std .bdp-cosmos{background:#908C62;border-radius:0 0 18px 18px;padding:14px 16px 16px;color:#FBFBED}
#bdp-top.dd-std .bdp-cosmos__h{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:#FBFBED!important}
#bdp-top.dd-std .bdp-cosmos__h span{display:inline-flex;align-items:center;gap:7px;color:#FBFBED!important}
#bdp-top.dd-std .bdp-cosmos__h em{font-style:normal;letter-spacing:.1em;font-weight:600;font-size:10.5px;color:rgba(251,251,237,.85)!important}
#bdp-top.dd-std .bdp-cosmos .bdp-pk{margin:0}
#bdp-top.dd-std .bdp-cosmos .bdp-pk>p,#bdp-top.dd-std .bdp-cosmos .pk-now,#bdp-top.dd-std .bdp-cosmos .pk-hint{color:#FBFBED!important}
#bdp-top.dd-std .bdp-cosmos .pk-now b{color:var(--lime)!important}
#bdp-top.dd-std .bdp-cosmos .dd-c{background:linear-gradient(165deg,#4B4732,#3E3B29);color:#FFFEF7}
#bdp-top.dd-std .bdp-cosmos .dd-c p,#bdp-top.dd-std .bdp-cosmos .dd-c span{color:#FFFEF7!important}
#bdp-top.dd-std .bdp-cosmos .pk-c,#bdp-top.dd-std .bdp-cosmos .pk-fam{background:linear-gradient(165deg,#4B4732,#3E3B29);border:1px solid #5C5943;color:#FFFEF7;box-shadow:0 12px 22px -18px rgba(20,19,12,.8)}
#bdp-top.dd-std .bdp-cosmos .pk-fam{box-shadow:inset 5px 0 0 var(--g),0 12px 22px -18px rgba(20,19,12,.8)}
#bdp-top.dd-std .bdp-cosmos .pk-c b,#bdp-top.dd-std .bdp-cosmos .pk-fam b{color:#FFFEF7!important}
#bdp-top.dd-std .bdp-cosmos .pk-c span:not(.pk-art):not(.pk-tex),#bdp-top.dd-std .bdp-cosmos .pk-c small,#bdp-top.dd-std .bdp-cosmos .pk-fam small{color:rgba(246,245,236,.82)!important}
#bdp-top.dd-std .bdp-cosmos .pk-sz b{font-size:20px;font-weight:300}
#bdp-top.dd-std .bdp-cosmos .pk-sz span:not(.pk-art){font-size:17px;font-weight:600}
#bdp-top.dd-std .bdp-cosmos .pk-c:hover,#bdp-top.dd-std .bdp-cosmos .pk-fam:hover{background:linear-gradient(165deg,#57523A,#47432F);border-color:#8E8A66}
#bdp-top.dd-std .bdp-cosmos .pk-c[aria-pressed=true],#bdp-top.dd-std .bdp-cosmos .pk-fam[aria-pressed=true]{background:#383626;border:1.5px solid var(--lime);box-shadow:0 0 0 3px rgba(202,202,74,.55),0 14px 26px -18px rgba(20,19,12,.9)}
#bdp-top.dd-std .bdp-cosmos .pk-fam[aria-pressed=true]{box-shadow:inset 5px 0 0 var(--g),0 0 0 3px rgba(202,202,74,.55)}
#bdp-top.dd-std .bdp-cosmos .pk-mx{background:#FCFAF8;color:#2C2A1E}
#bdp-top.dd-std .bdp-cosmos .pk-mx b,#bdp-top.dd-std .bdp-cosmos .pk-mx span:not(.pk-art):not(.pk-tex){color:#2C2A1E!important}
#bdp-top.dd-std .bdp-cosmos .pk-c.pk-mx small{color:#5E5A44!important}
#bdp-top.dd-std .bdp-cosmos .pk-mx[aria-pressed=true]{background:#FCFAF8;color:#2C2A1E}
/* Revision 08: a hovered (dark) card always carries light text; a pressed (light) card keeps dark text */
#bdp-top.dd-std .bdp-cosmos .pk-mx:hover,#bdp-top.dd-std .bdp-cosmos .pk-mx[aria-pressed=true]:hover{background:linear-gradient(165deg,#57523A,#47432F);border-color:#8E8A66}
#bdp-top.dd-std .bdp-cosmos .pk-mx:hover b,#bdp-top.dd-std .bdp-cosmos .pk-mx:hover span:not(.pk-art):not(.pk-tex){color:#FFFEF7!important}
#bdp-top.dd-std .bdp-cosmos .pk-c.pk-mx:hover small{color:rgba(246,245,236,.9)!important}
#bdp-top.dd-std .bdp-cosmos .pk-info{background:rgba(251,251,237,.92)}
#bdp-top.dd-std .bdp-cosmos .pk-info,#bdp-top.dd-std .bdp-cosmos .pk-info li,#bdp-top.dd-std .bdp-cosmos .pk-info b{color:#2C2A1E!important}
#bdp-top.dd-std .bdp-cosmos .pk-art{background:#FBF8EC}
#bdp-top.dd-std .bdp-cosmos .pk-art svg text{fill:#2C2A1E}
#bdp-top.dd-std .bdp-cosmos .k-notice{color:#FBFBED!important}
</style>`;
const html = `${css}${EXTRA}<div id="bdp-top" class="dd-std">${header}${bar}` +
  `<p class="dd-grp">Why Dual Plush</p>${why}${discoverS}` +
  `<p class="dd-grp">Choose your system</p>${sizeS}${depthS}${firm}${coversS}${customS}` +
  `<p class="dd-grp">Why natural latex</p>${latexS}` +
  `<p class="dd-grp">Made, certified and delivered</p>${qualityS}${deliveryS}${end}` +
  `</div><div id="ddtv-pointer" hidden aria-label="ddtv-pointer-test" data-ddtv-v="1" data-ddtv-model="botanic-dual-plush" data-ddtv-channel="test" data-ddtv-product="${NATIVE.product_id}" data-ddtv-tv="${man.tv}" data-ddtv-phone="${phone}"></div>`;
fs.mkdirSync(path.join(ROOT, 'ecwid'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'ecwid/description.html'), html);
/* Revision 07: the installation code. The pointer is the only line the shop's loader reads; the same line, with the main product's number, is what moves to the main model.
   Nothing is applied to the main product by this build: the file is a document to copy from, after a separate approval. */
const ptr = (id, ch) => `<div id="ddtv-pointer" hidden aria-label="ddtv-pointer-${ch}" data-ddtv-v="1" data-ddtv-model="botanic-dual-plush" data-ddtv-channel="${ch}" data-ddtv-product="${id}" data-ddtv-tv="${man.tv}" data-ddtv-phone="${phone}"></div>\n`;
fs.writeFileSync(path.join(ROOT, 'ecwid/install-pointer.test-881185369.html'), ptr(NATIVE.product_id, 'test'));
fs.writeFileSync(path.join(ROOT, 'ecwid/install-pointer.MAIN-775209252.test-channel.html'), ptr(775209252, 'test'));
console.log('ecwid/description.html: ' + html.length + ' characters, pointer tv=' + man.tv + ' phone=' + (phone || '(none: phones keep the web view)'));
