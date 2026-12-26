/* Orthopaedic Coconut Coir, Revision 09: the firmness guide as plain HTML (the owner's orthopaedic-coconut-firmness.html, developed in the
   coconut palette of the Explore design). One source (C.firmness, written by src/r09-content.mjs) for:
     * the Classic View section "Firmness & Deck Effect" (standard/build-standard.mjs, scope #bp-top.dd-std);
     * the standalone page firmness/orthopaedic-coconut-firmness-r09.html (scope #dd-coconut).
   Like the owner's file: every customer word is an HTML text node with a data-i18n key (the owner's keys kept where the words are his:
   title, intro, soft, medium, firm, safe, deck, safe_copy, deck_copy, latex_support, deck_effect, validation), brand names and numbers
   are not translated, CSS is scoped, no script, no external file. The scale is illustrative: figures (ILD, density) are written only when
   the build was given confirmed values (C.firmness.values), and the Deck extension is never given a number. */
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = (s) => esc(s).replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>');
const plain = (s) => String(s || '').replace(/\*\*/g, '');
const TONE = { 1: '#E3D5C2', 2: '#CDB9A3', 3: '#A88B70', 4: '#594030' };
const DECK = 'repeating-linear-gradient(135deg,#8F4A26 0 6px,#A65B33 6px 12px)';

export function firmnessCss(S) {
  return `${S} .oc-fg{color:#3C2313;line-height:1.5}${S} .oc-fg *{box-sizing:border-box}` +
    `${S} .oc-fg__k{margin:0;font-size:13px;font-weight:600;letter-spacing:.08em;color:#543620}` +
    `${S} .oc-fg__h{margin:4px 0 0;font-size:clamp(24px,3.6vw,34px);font-weight:600;line-height:1.15;color:#3C2313}` +
    `${S} .oc-fg__t{margin:6px 0 0;font-size:16px;font-weight:600;color:#594030}${S} .oc-fg__i{margin:10px 0 0;font-size:16px}` +
    `${S} .oc-fg__s{margin:16px 0 0;padding:16px 18px;background:#FFFFFF;border:1px solid #E7E3E2;border-radius:14px;display:grid;gap:12px}` +
    `${S} .oc-fg__r{display:grid;gap:5px}${S} .oc-fg__l{margin:0;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:15px;font-weight:600;color:#3C2313}` +
    `${S} .oc-fg__r.ref .oc-fg__l{font-weight:500;color:#8A735F}${S} .oc-fg__v{font-weight:500;color:#594030;white-space:nowrap}` +
    `${S} .oc-fg__tr{height:18px;border-radius:5px;background:#EFE6D8;display:flex;overflow:hidden}${S} .oc-fg__tr i{display:block;height:100%}` +
    `${S} .oc-fg__r small{font-size:13.5px;color:#594030}` +
    `${S} .oc-fg__lg{margin:2px 0 0;display:flex;gap:18px;flex-wrap:wrap;font-size:13px;color:#594030}${S} .oc-fg__lg span{display:inline-flex;align-items:center;gap:7px}` +
    `${S} .oc-fg__sw{display:inline-block;width:12px;height:12px;border-radius:2px}` +
    `${S} .oc-fg__n{margin:8px 0 0;font-size:12.5px;line-height:1.45;color:#594030}` +
    `${S} .oc-fg__p{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:10px}${S} .oc-fg__p li{background:#F3E8C9;border-radius:12px;padding:12px 14px}` +
    `${S} .oc-fg__p b{display:block;font-size:12px;letter-spacing:.06em;color:#6E8A2E}${S} .oc-fg__p strong{display:block;font-size:16px;color:#200D03}${S} .oc-fg__p span{font-size:14.5px}` +
    `${S} .oc-fg__f{margin:12px 0 0;display:grid;gap:10px}${S} .oc-fg__c{border-radius:12px;padding:12px 14px;background:#FFFFFF;border:1px solid #D1C3B8}` +
    `${S} .oc-fg__c.dk{background:linear-gradient(90deg,#200D03 10%,#401E0D 60%,#8F4A26 120%);border-color:#200D03;color:#FFFFFF}` +
    `${S} .oc-fg__c strong{display:block;font-size:17px}${S} .oc-fg__c em{display:block;font-style:normal;font-size:13px;font-weight:600;color:#6E8A2E}${S} .oc-fg__c.dk em{color:#D4F387}${S} .oc-fg__c.dk strong,${S} .oc-fg__c.dk span{color:#FFFFFF}` +
    `${S} .oc-fg__c span{display:block;font-size:14.5px;margin-top:2px}` +
    `${S} .oc-fg__w{margin:12px 0 0;background:#EBDECA;border-radius:12px;padding:12px 14px}${S} .oc-fg__w p{margin:0;font-size:14px;font-weight:600;color:#543620}` +
    `${S} .oc-fg__w ul{list-style:none;margin:8px 0 0;padding:0;display:flex;gap:8px;flex-wrap:wrap}${S} .oc-fg__w li{background:#FFFFFF;border-radius:999px;padding:6px 12px;font-size:14px;font-weight:600;color:#200D03}` +
    `${S} .oc-fg__x{margin:14px 0 0;font-size:19px;font-weight:600;line-height:1.3;color:#3C2313}` +
    `@media(min-width:760px){${S} .oc-fg__p{grid-template-columns:repeat(3,1fr)}${S} .oc-fg__f{grid-template-columns:1fr 1fr}}` +
    `@media print{${S} .oc-fg__tr,${S} .oc-fg__sw,${S} .oc-fg__c.dk{print-color-adjust:exact;-webkit-print-color-adjust:exact}}`;
}

const KEYS = { soft: 'soft', medium: 'medium', firm: 'firm', safe: 'safe', deck: 'deck' };
export function firmnessHtml(F, { heading = 'h3', title = true } = {}) {
  const V = {}; (F.values || []).forEach((v) => { V[v.key] = v; });
  const bar = (r) => `<div class="oc-fg__tr" aria-hidden="true"><i style="width:${r.w}%;background:${TONE[r.tone]}"></i>${r.deck ? `<i style="width:${r.deck}%;background:${DECK}"></i>` : ''}</div>`;
  const rows = F.scale.map((r) => {
    const v = V[r.key], num = v && v.ild_lbf ? `<span class="oc-fg__v" translate="no">${v.ild_lbf} ILD · ${v.density_kg_m3} kg/m³</span>` : '';
    return `<div class="oc-fg__r${r.ref ? ' ref' : ' here'}"><p class="oc-fg__l"><span data-i18n="${KEYS[r.key]}">${esc(r.name)}</span>${num}</p>${bar(r)}${r.note ? `<small data-i18n="${r.key}_copy">${esc(r.note)}</small>` : ''}</div>`;
  }).join('');
  const label = 'Illustrative firmness scale: ' + F.scale.map((r) => r.name).join(', ');
  return `<div class="oc-fg">` +
    (title ? `<p class="oc-fg__k" data-i18n="kicker">${esc(F.kicker)}</p><${heading} class="oc-fg__h" data-i18n="title">${esc(F.title)}</${heading}>` : '') +
    `<p class="oc-fg__t" data-i18n="tagline">${esc(F.tagline)}</p><p class="oc-fg__i" data-i18n="intro">${rich(F.intro)}</p>` +
    `<div class="oc-fg__s" role="img" aria-label="${esc(label)}">${rows}<p class="oc-fg__lg"><span><i class="oc-fg__sw" style="background:${TONE[4]}"></i><span data-i18n="latex_support">${esc(F.legend[0])}</span></span><span><i class="oc-fg__sw" style="background:${DECK}"></i><span data-i18n="deck_effect">${esc(F.legend[1])}</span></span></p></div>` +
    `<p class="oc-fg__n" data-i18n="validation">${esc(F.scaleNote)}</p>` +
    `<ol class="oc-fg__p">${F.principles.map((p, i) => `<li><b>0${i + 1}</b><strong data-i18n="principle_${i + 1}">${esc(p.h)}</strong><span data-i18n="principle_${i + 1}_copy">${rich(p.b)}</span></li>`).join('')}</ol>` +
    `<div class="oc-fg__f">${F.faces.map((f, i) => `<div class="oc-fg__c${i ? ' dk' : ''}"><strong data-i18n="face_${i + 1}">${esc(f.name)}</strong><em data-i18n="face_${i + 1}_sub">${esc(f.sub)}</em><span data-i18n="face_${i + 1}_copy">${rich(f.b)}</span></div>`).join('')}</div>` +
    `<div class="oc-fg__w"><p data-i18n="made_for">${esc(F.who.h)}</p><ul>${F.who.items.map((x, i) => `<li data-i18n="made_for_${i + 1}">${esc(x)}</li>`).join('')}</ul></div>` +
    `<p class="oc-fg__x" data-i18n="close">${esc(F.close)}</p></div>`;
}

/* the standalone page: the owner's file, developed (same scope id, same integration rules) */
export function firmnessPage(F) {
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Orthopaedic Coconut Coir | Firmness &amp; Deck Effect</title><style>` +
    `#dd-coconut{font-family:Chillax,Arial,sans-serif;max-width:900px;margin:32px auto;padding:28px;box-sizing:border-box;background:#FAF7ED;border-radius:20px}#dd-coconut small.oc-brand{display:block;margin-bottom:8px;font-size:12px;letter-spacing:.08em;color:#594030}` +
    firmnessCss('#dd-coconut') + `@media print{#dd-coconut{margin:0;padding:0;background:#fff}}</style></head><body style="margin:0;background:#F7F7F7">` +
    `<main id="dd-coconut"><small class="oc-brand" translate="no">DIVINE DUNLOPDREAMS · ORTHOPAEDIC COCONUT COIR</small>${firmnessHtml(F, { heading: 'h1' })}</main>` +
    `<!-- INTEGRATION (Revision 09): every translatable string is an ordinary HTML text node with a data-i18n key (the owner's keys kept). Brand names, numbers and units are not translated. British English is the source. Chillax is inherited when the host has it; no font file, no script, no external dependency. CSS is scoped to #dd-coconut. The scale is illustrative: development values (ILD, density, +25%) are not printed until confirmed (source/r09/firmness-reference.json). Same content as the Interactive View's Firmness Guide and the Classic View's Firmness & Deck Effect section (src/r09-content.mjs). -->` +
    `</body></html>\n`;
}
export { plain };
