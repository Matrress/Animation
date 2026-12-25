/* Quality & Certificates in the Interactive View: one button in the model's own menu, one panel under it. Shared by every model; the texts and the
   colours are filled in by certificates/apply.py. It only reads: no option, price or choice is touched. */
window.__DDCERT = function (R) {
  'use strict';
  var HTML = "<div class=\"ddq-h\"><div><h2>Quality &amp; Certificates</h2><p>One quality standard. Individual product identity.</p></div><button type=\"button\" data-ddq=\"q\" aria-pressed=\"true\">Quick View</button><button type=\"button\" data-ddq=\"e\" aria-pressed=\"false\">Explore Quality</button><button type=\"button\" class=\"ddq-x\" aria-label=\"Close certificates\">Close</button></div><div class=\"ddq-s\"><div><h3>Made in Europe, for Europe</h3><p>A <b>chain of European manufacturers</b>, certified for the European market, with European laboratories, European standards and European customers.</p><p>Every process serves one thing: a <b>100% Natural Latex Mattress</b>.</p><small>The latex milk comes from Indonesia.</small></div><img src=\"https://media.divinedunlop.com/ddtv/partners-9202ac0db525a8dadebb.webp\" alt=\"Natural latex milk running from the bark of a rubber tree into a collecting bowl\"></div><div class=\"ddq-b\"><b>Baby-Safe Certified Materials</b><br>Tested to the strictest OEKO-TEX STANDARD 100 Product Class I requirements for materials intended for babies and young children.<small>Part of OEKO-TEX Product Class I, not a separate certificate.</small></div><div class=\"ddq-c\"><section><h4>Material Purity &amp; Safety</h4><ul><li><b>OEKO-TEX STANDARD 100</b><span>Tested for harmful substances.</span></li><li><b>OEKO-TEX Product Class I</b><span>The strictest requirements for materials intended for babies and young children.</span></li><li><b>ECO-Institut</b><span>German laboratory verification for purity and low emissions.</span></li></ul></section><section><h4>Independent Laboratory Verification</h4><ul><li><b>Hohenstein</b><span>Independent European textile testing and quality assurance.</span></li><li><b>Intertek</b><span>Independent material testing and quality verification.</span></li><li><b>Control Union</b><span>Latex foam composition verification and analytical documentation.</span></li><li><b>Tun Foam Quality Research Centre, UK</b><span>Specialist foam material testing and research documentation.</span></li></ul></section><section><h4>Manufacturing &amp; Environmental Standards</h4><ul><li><b>ISO 9001</b><span>Quality management across production.</span></li><li><b>ISO 14001</b><span>Environmental management standards.</span></li><li><b>OHSAS / ISO 45001</b><span>Occupational health and safety management.</span></li><li><b>Global Recycled Standard</b><span>Recycled material verification, supply-chain sustainability and traceability.</span></li></ul></section><section><h4>Production Technology &amp; Monitoring</h4><ul><li><b>Siemens Monitoring</b><span>Automated production monitoring and process consistency.</span></li></ul></section></div>", CSS = ".v3:not(.pt) .nav{gap:calc(var(--u)*4)}.pt .nav{gap:calc(var(--u)*8)}[data-cert][aria-expanded=true]{background:#DCECF7!important;border-radius:calc(var(--u)*10)}.dcb{position:absolute;left:calc(var(--u)*742);top:calc(var(--u)*14);height:calc(var(--u)*36);padding:0 calc(var(--u)*14)!important;display:flex!important;align-items:center;color:#134A70;font-weight:600;font-size:calc(var(--u)*17)}.ddq{position:absolute;left:0;right:0;bottom:0;z-index:30;overflow:auto;background:#F4F9FD;color:#134A70;padding:calc(var(--u)*26) calc(var(--u)*34) calc(var(--u)*30);font-family:Chillax,\"Chillax-Variable\",\"Helvetica Neue\",Arial,sans-serif;line-height:1.4;animation:ddqin .3s ease-out}@keyframes ddqin{from{opacity:0;transform:translateY(8px)}}@media(prefers-reduced-motion:reduce){.ddq,.ddq *{animation:none!important}}.ddq *{box-sizing:border-box}.ddq :is(h2,h3,h4,p,ul){margin:0;padding:0}.ddq ul{list-style:none}.ddq b{font-weight:600}.ddq button{all:unset;box-sizing:border-box;cursor:pointer}.ddq button:focus-visible{outline:calc(var(--u)*3) solid #134A70;outline-offset:calc(var(--u)*2)}.ddq-h{display:flex;align-items:center;gap:calc(var(--u)*10)}.ddq-h>div{flex:1}.ddq-h h2{font-size:calc(var(--u)*36);font-weight:600;line-height:1.15}.ddq-h p{font-size:calc(var(--u)*18);color:#34617F}.ddq-h button{padding:calc(var(--u)*12) calc(var(--u)*20);border-radius:calc(var(--u)*10);background:#DCECF7;color:#134A70;font-weight:600;font-size:calc(var(--u)*17);min-height:calc(var(--u)*46)}.ddq-h [aria-pressed=true]{background:#134A70;color:#FFFFFF}.ddq-s{display:grid;grid-template-columns:1fr 34%;margin-top:calc(var(--u)*22);border-radius:calc(var(--u)*20);overflow:hidden;background:#DDEFFA;color:#134A70}.ddq-s>div{padding:calc(var(--u)*36) calc(var(--u)*38)}.ddq-s h3{font-size:calc(var(--u)*30);font-weight:600}.ddq-s p{font-size:calc(var(--u)*21);margin-top:calc(var(--u)*10);max-width:42em}.ddq-s small{display:block;font-size:calc(var(--u)*16);margin-top:calc(var(--u)*14)}.ddq-s img{width:100%;height:100%;min-height:calc(var(--u)*270);max-height:calc(var(--u)*330);object-fit:cover;display:block}.ddq-c{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*16);margin-top:calc(var(--u)*16)}.ddq-c>section{background:#FFFFFF;border-radius:calc(var(--u)*18);padding:calc(var(--u)*22)}.ddq-c h4{font-size:calc(var(--u)*19);font-weight:600;line-height:1.25;min-height:2.5em}.ddq-c li{padding:calc(var(--u)*9) 0;border-top:1px solid #C5DCEB;font-size:calc(var(--u)*17)}.ddq-c ul{margin-top:calc(var(--u)*12)}.ddq-c span{display:block;font-size:calc(var(--u)*16);color:#34617F;line-height:1.35}.ddq-b{margin-top:calc(var(--u)*16);padding:calc(var(--u)*18) calc(var(--u)*24);border-radius:calc(var(--u)*18);background:#DDEFFA;color:#134A70;font-size:calc(var(--u)*18)}.ddq-b b{font-size:calc(var(--u)*20)}.ddq-b small{display:block;font-size:calc(var(--u)*15)}.ddq[data-v=q] .ddq-c span,.ddq[data-v=q] .ddq-b,.ddq[data-v=e] .ddq-s{display:none}.ddq[data-v=e] .ddq-c{grid-template-columns:1fr 1fr}.ddq[data-v=e] .ddq-c h4{min-height:0;font-size:calc(var(--u)*21)}.ddq[data-v=e] .ddq-c li b{font-size:calc(var(--u)*18)}.ddq[data-v=e] .ddq-c>section{padding:calc(var(--u)*16) calc(var(--u)*22)}.ddq[data-v=e] .ddq-c li{padding:calc(var(--u)*5) 0}.ddq[data-v=e] .ddq-c{gap:calc(var(--u)*12);margin-top:calc(var(--u)*12)}.ddq[data-v=e] .ddq-b{padding:calc(var(--u)*14) calc(var(--u)*22)}.ddq[data-v=e]{padding-bottom:calc(var(--u)*14)}.pt .ddq-c{grid-template-columns:1fr 1fr}.pt .ddq-c h4{min-height:0;font-size:calc(var(--u)*22)}.pt .ddq-c li{font-size:calc(var(--u)*20)}.pt .ddq-c span{font-size:calc(var(--u)*18.5)}.pt .ddq-s p{font-size:calc(var(--u)*23)}.pt .ddq-h p{display:none}", busy = 0, opener = null;
  function q(s) { return R.querySelector(s); }
  function place() {   /* the engine draws its menu again on every screen, so the button is put back when it is missing */
    if (busy) return; busy = 1;
    if (!q('#ddq-css')) { var st = document.createElement('style'); st.id = 'ddq-css'; st.textContent = CSS; R.appendChild(st); }
    [].forEach.call(R.querySelectorAll('.nav,.onav,#hd .vw'), function (n) {
      var vw = n.classList.contains('vw'), nav = n.classList.contains('nav') || n.classList.contains('onav');
      if (vw && n.parentNode.querySelector('.nav,.onav')) return;
      if ((vw ? n.parentNode : n).querySelector('[data-cert]')) return;
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-cert', ''); b.setAttribute('aria-expanded', 'false'); b.textContent = 'Certificates';
      b.className = n.classList.contains('onav') ? 'on1' : nav ? 'nv' : 'dcb'; if (nav) n.appendChild(b); else n.parentNode.insertBefore(b, n);
    });
    busy = 0;
  }
  function close(back) { var p = q('.ddq'); if (!p) return; p.remove(); [].forEach.call(R.querySelectorAll('[data-cert]'), function (b) { b.setAttribute('aria-expanded', 'false'); }); if (back) { var b = q('[data-cert]'); [].forEach.call(R.querySelectorAll('[data-cert]'), function (x) { if (x.offsetParent) b = x; }); if (b) b.focus(); } }
  function open(b) {
    var st = q('.st'), hd = b.closest('header') || b.parentNode, p = document.createElement('section'), top = hd.getBoundingClientRect().bottom - st.getBoundingClientRect().top;
    p.className = 'ddq'; p.dataset.v = 'q'; p.setAttribute('aria-label', 'Quality and certificates'); p.style.top = Math.round(top) + 'px'; p.innerHTML = HTML; st.appendChild(p); b.setAttribute('aria-expanded', 'true'); p.querySelector('.ddq-x').focus({ preventScroll: true });
  }
  R.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('button,a') : null; if (!t) return;
    if (t.hasAttribute('data-cert')) { e.stopImmediatePropagation(); e.preventDefault(); if (q('.ddq')) close(1); else open(t); return; }
    var p = t.closest('.ddq');
    if (p) { e.stopImmediatePropagation(); e.preventDefault(); if (t.classList.contains('ddq-x')) close(1); else if (t.dataset.ddq) { p.dataset.v = t.dataset.ddq; [].forEach.call(p.querySelectorAll('[data-ddq]'), function (x) { x.setAttribute('aria-pressed', x.dataset.ddq === t.dataset.ddq); }); p.scrollTop = 0; } return; }
    close();
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && q('.ddq')) { e.stopPropagation(); close(1); } }, true);
  if (window.MutationObserver) new MutationObserver(place).observe(R, { childList: true, subtree: true });
  setTimeout(place, 0);
};
/* Partners Mattress Experience TV. Built by partners/build-partners.mjs from the approved Botanic Original Revision 18 start and host
   (botanic-tv-98b1fc000afb7b52177f.js, sha256 98b1fc000afb7b52) and the shared V3 engine. Ecwid stays the executor: options, price, bag and
   checkout are the shop's own. Starts only on the listed product, never on phones. ?ddtv=off switches it off. */
(function () {
  if (/[?&]ddtv=off\b/.test(location.search) || window.__DDTVX_TV) return;
  var me = document.currentScript && document.currentScript.src || '';
  var base = me ? me.replace(/[^/]*$/, '') : "https://media.divinedunlop.com/ddtv/";
  window.__DDTVX_CONFIG = window.__DDTVX_CONFIG || { version: "97a20812d7", products: [830495507], phoneMaxShortSide: 600,
    base: base, fontCss: "https://api.fontshare.com/v2/css?f[]=chillax@400,500,600&display=swap" };
/* Firmness rule, EXTRACTED unchanged from the published Divine Firmness Navigator (divine-firmness front release 0.7.0, git 0ea446ec5df0).
   Only the pure decision (weight kg, height cm -> firmness) is taken; none of the 130 KB of scene, sketches or fonts. Generated by tools/build-premium-preview.mjs. */
(function (w) {
  var c={base:{softMax:48,mediumMax:87,firmMax:114,extraFirmMin:115},limits:{weight:[30,250],height:[120,230]},extraWindowsEnabled:true,windows:[{id:'xf_absolute',w:[115,999],h:[0,300],first:'X',second:null,display:'EXTRA FIRM',priority:100},{id:'xf_under_178',w:[107,114],h:[0,177],first:'X',second:null,display:'EXTRA FIRM',priority:95},{id:'firm_xf_tall_107_114',w:[107,114],h:[178,300],first:'F',second:'XF',display:'FIRM',priority:94},{id:'w106_short',w:[106,106],h:[0,169],first:'F',second:'XF',display:'FIRM',priority:93},{id:'w106_mid',w:[106,106],h:[170,187],first:'F',second:null,display:'FIRM',priority:92},{id:'w106_tall',w:[106,106],h:[188,300],first:'F',second:'FM',display:'FIRM',priority:91},{id:'firm_xf_short_88_105',w:[88,105],h:[0,166],first:'F',second:'XF',display:'FIRM',priority:90},{id:'firm_only_mid_88_105',w:[88,105],h:[167,177],first:'F',second:null,display:'FIRM',priority:89},{id:'firm_xf_tall_88_105',w:[88,105],h:[178,300],first:'F',second:'XF',display:'FIRM',priority:88},{id:'dual_first_170_175_72_88',w:[72,88],h:[170,175],first:'FM',second:'M',display:'MEDIUM',priority:87},{id:'dual_first_165_169_75_88',w:[75,88],h:[165,169],first:'FM',second:'M',display:'MEDIUM',priority:86},{id:'medium_first_exact_167_67',w:[67,67],h:[167,167],first:'M',second:'FM',display:'MEDIUM',priority:85},{id:'medium_first_exact_165_61',w:[61,63],h:[165,165],first:'M',second:'FM',display:'MEDIUM',priority:84},{id:'dual_first_61_73_158_165',w:[61,73],h:[158,165],first:'FM',second:'M',display:'MEDIUM',priority:83},{id:'dual_first_73_78_150_169',w:[73,78],h:[150,169],first:'FM',second:'M',display:'MEDIUM',priority:82},{id:'medium_first_170_175_49_60',w:[49,60],h:[170,175],first:'M',second:'FM',display:'MEDIUM',priority:81},{id:'medium_first_81_87_tall',w:[81,87],h:[180,300],first:'M',second:'FM',display:'MEDIUM',priority:80},{id:'medium_first_51_78_h160',w:[51,78],h:[160,300],first:'M',second:'FM',display:'MEDIUM',priority:79},{id:'x_dual_73_80',w:[73,80],h:[150,190],first:'M',second:'FM',display:'MEDIUM',priority:78,extra:true},{id:'x_dual_62_73_shorter',w:[62,73],h:[150,164],first:'M',second:'FM',display:'MEDIUM',priority:75,extra:true},{id:'x_dual_58_63_compact',w:[58,63],h:[158,163],first:'M',second:'FM',display:'MEDIUM',priority:74,extra:true},{id:'x_medium_soft_49_62',w:[49,62],h:[150,164],first:'M',second:'MS',display:'MEDIUM',priority:73,extra:true}]};
  var e={'SOFT':'S','MEDIUM':'M','FIRM':'F','EXTRA FIRM':'X'};
  function Q(bH,aU,aS){return bH>=aU&&bH<=aS;}
  function Y(bG){return Math.round(bG);}
  function D(bJ){if(bJ<=c.base.softMax)return'SOFT';if(bJ<=c.base.mediumMax)return'MEDIUM';if(bJ<=c.base.firmMax)return'FIRM';return'EXTRA FIRM';}
  function L(bJ,aD){const m=c.windows.filter(function(bK){return c.extraWindowsEnabled||!bK.extra;}).sort(function(i,o){return o.priority-i.priority;});for(let aG=0;aG<m.length;aG++){if(Q(bJ,m[aG].w[0],m[aG].w[1])&&Q(aD,m[aG].h[0],m[aG].h[1]))return m[aG];}return null;}
  function ai(bJ,aD){const bI=Y(bJ),aC=Y(aD);if(bI>=100&&bI<=114)return{first:'X',second:'XF',display:'EXTRA FIRM',source:'v5_xf_coir_dual_100_114',locked:true};if(aC>=150&&aC<=210&&bI>=80&&bI<=87)return{first:'F',second:'FM',display:'FIRM',source:'v4_firm_80_87',locked:true};if(bI>=72&&bI<=79&&aC>=170&&aC<=175)return{first:'F',second:'FM',display:'FIRM',source:'v4_firm_72_79_170_175',locked:true};if(bI>=75&&bI<=79&&aC>=165&&aC<=169)return{first:'F',second:'FM',display:'FIRM',source:'v4_firm_75_79_165_169',locked:true};if(aC>=150&&aC<=210&&bI>=115)return{first:'X',second:null,display:'EXTRA FIRM',source:'v4_xf_from_115',locked:true};let bt;const aE=L(bI,aC);if(aE)bt={first:aE.first,second:aE.second,display:aE.display,source:aE.id};else{const p=D(bI);bt={first:e[p],second:null,display:p,source:'base'};}if(bI>=67&&bI<=78&&aC>=150&&aC<=175&&bt.first!=='FM'&&bt.second!=='FM')bt.second='FM';return bt;}
  w.DDFirmnessCore = { limits: c.limits, bands: { softMax: c.base.softMax, mediumMax: c.base.mediumMax, firmMax: c.base.firmMax, extraFirmMin: c.base.extraFirmMin }, recommend: function (weight, height) { var r = ai(weight, height); return { display: r.display, first: r.first, second: r.second, source: r.source }; } };
}(window));
/* SELECTION RULES of the Botanic configuration: one place for the laws the owner set (12 November 2026), shared by the large
   television and the mobile configuration. Pure functions, no page, no store: they decide what the single Add to Bag button
   shows and what the checkout is made of. Formatting of money is left to the screen; nothing here calculates a store price.

   The four choices, in the order the customer makes them: size, firmness, depth, cover.
   The five factors of a price: size, firmness, depth, cover and the promotion Ecwid applies (never its name).

   LAWS
   1. The button is READY only when all four choices are covered. READY lights it (larger, crisp ring); clicking it adds the mattress.
   2. Once the four are covered, changing any one of them keeps the button active: it is READY again for the new configuration.
   3. When the bag holds exactly the four choices, the same button is Go to Checkout (a second click opens the shopping cart).
   4. Whatever is missing is named, so the customer always knows where they are: "Still to choose: Size · Cover".
   5. Go to Checkout opens the SHOPPING CART (Ecwid's own protocol). The order there is built by Ecwid and Equity from the four
      choices and the promotion; the five factors are its lines. The customer enters the e-mail in the cart, then continues to
      checkout. A coupon or an e-mail code is entered there, never here.

   Each choice is an object with a key that identifies the choice (a value, an index or a label); a missing choice is null/undefined. */
(function (g) {
  'use strict';
  var ORDER = [['size', 'Size'], ['firmness', 'Firmness'], ['depth', 'Depth'], ['cover', 'Cover']];
  var ORDER_SHOP = [ORDER[0], ORDER[2], ORDER[1], ORDER[3]];   // Size, Depth, Firmness, Cover

  /* the names of the choices that are still missing, in the customer's order */
  function missing(sel, order) {
    return (order || ORDER).filter(function (o) { return !(sel && sel[o[0]] && sel[o[0]].key != null && sel[o[0]].key !== ''); }).map(function (o) { return o[1]; });
  }
  function complete(sel) { return missing(sel).length === 0; }

  /* identifies one whole configuration; '' while anything is missing */
  function signature(sel) {
    if (!complete(sel)) return '';
    return ORDER.map(function (o) { return o[0] + '=' + sel[o[0]].key; }).join('|');
  }

  /* the face of the one bag button.
     bagSig: the signature Ecwid confirmed as being in the bag (or '' when nothing is in the bag). */
  function bagFace(sel, bagSig, order) {   // order (optional): the order the screen asks in; the large television asks Size, Depth, Firmness, Cover like the shop's own options
    if (!complete(sel)) return { face: 'add', enabled: false, ready: false, text: 'Add to Bag', guide: 'Still to choose: ' + missing(sel, order).join(' · ') };
    if (bagSig && bagSig === signature(sel)) return { face: 'checkout', enabled: true, ready: false, text: 'Go to Checkout', guide: 'Added to your bag' };
    return { face: 'add', enabled: true, ready: true, text: 'Add to Bag', guide: bagSig ? 'Your new choice is not in the bag yet: Add to Bag again' : 'Ready to order: all four choices are made' };
  }

  /* the lines the shopping cart is built from: the five factors, in order, and the promotion as the store shows it */
  function checkoutLines(sel, promoPct) {
    var lines = ORDER.map(function (o) { return { factor: o[1], value: sel && sel[o[0]] ? sel[o[0]].label : null }; });
    lines.push({ factor: 'Promotion', value: promoPct ? 'Save ' + promoPct + '%' : null });
    return lines;
  }

  var api = { ORDER: ORDER, ORDER_SHOP: ORDER_SHOP, missing: missing, complete: complete, signature: signature, bagFace: bagFace, checkoutLines: checkoutLines };
  g.DDRules = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
}(typeof window !== 'undefined' ? window : globalThis));

  /* PARTNERS on the shared V3 engine: every Partners change is a counted patch of partners/build-partners.mjs.
     BOTANIC EXPERIENCE, VERSION 3 (the owner's V3 books, 15 Dec 2026). One engine for Botanic Dual Plush and Botanic Original.
     Overview (the first screen: the model's preview film, the band, Comfort / Adaptation / Support, Your Selection) · the reading
     (two rows of topics, the questions, Quick Answer / Deep Dive) · A Closer Look · Gallery · the full film · Select & Buy · Review.
     Inherited from the Bio Comfort engine (BC06): one stage in frame units, one state object that keeps the reading place, the entry
     point of the gallery and A Closer Look, and every choice, while the customer moves between screens and the two views.
     Ecwid stays the executor: the host (below) sets the shop's own dropdowns, reads the shop's own price and presses the shop's own
     Add to Bag, only when the customer presses ours. Sizes, depths and fabrics are read from the shop's own options, never typed here;
     no price is calculated here. Reading never selects; a suggestion never selects.
     Placeholders (__X__) are filled in by v3/build-v3.mjs. */
  window.__DDTVX_TV = function (R, H) {
    'use strict';
    var CSS = ".v3{--w:#fff;font-family:Chillax,'Chillax',system-ui,-apple-system,'Segoe UI',sans-serif;color:var(--text);-webkit-font-smoothing:antialiased;width:100%;display:flex;justify-content:center;line-height:1.35}:where(.v3) *{box-sizing:border-box;margin:0;padding:0}:where(.v3) :where(button,a,input){font:inherit;color:inherit}:where(.v3) button{background:none;border:0;cursor:pointer;text-align:left}:where(.v3) button:disabled{cursor:default}.v3 b{font-weight:600}.v3 svg{width:calc(var(--u)*16);height:calc(var(--u)*16);flex:none}.v3 :focus-visible{outline:calc(var(--u)*3) solid var(--dark);outline-offset:calc(var(--u)*2);border-radius:calc(var(--u)*8)}.st{position:relative;background:var(--bg);overflow:hidden}.st>*{position:absolute}.v3 [hidden]{display:none!important}.v3 h1[tabindex=\"-1\"]:focus{outline:none}.hd{left:0;top:0;width:calc(var(--u)*1560);height:calc(var(--u)*82);background:var(--w);display:block}.sig{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*6);padding:calc(var(--u)*4) calc(var(--u)*6);display:flex;flex-direction:column;gap:calc(var(--u)*2);border-radius:calc(var(--u)*10)}.sig .n1{font-size:calc(var(--u)*32);font-weight:600;line-height:1.1;letter-spacing:calc(var(--u)*-.2)}.sig .n1 em{font-style:normal;color:var(--acc2,var(--dark))}.sig .n2{font-size:calc(var(--u)*15);font-weight:400;color:var(--text)}.nav{position:absolute;left:calc(var(--u)*468);top:calc(var(--u)*9);display:flex;gap:calc(var(--u)*16)}.nv{width:calc(var(--u)*134);height:calc(var(--u)*65);display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*18);font-weight:600;position:relative;color:var(--text)}.nv.on::after{content:'';position:absolute;left:calc(var(--u)*18);right:calc(var(--u)*18);bottom:calc(var(--u)*8);height:calc(var(--u)*4);border-radius:calc(var(--u)*2);background:var(--uline,var(--line))}.nv:hover{color:var(--dark)}.vw{position:absolute;left:calc(var(--u)*1178);top:calc(var(--u)*19);display:flex}.vt{width:calc(var(--u)*166);height:calc(var(--u)*45);border-radius:calc(var(--u)*10);font-size:calc(var(--u)*16);font-weight:600;display:flex;align-items:center;justify-content:center;background:var(--mute)}.vt.on{background:var(--text);color:#fff}.vt:not(.on):hover{background:var(--sel)}.fb{height:calc(var(--u)*51);padding:0 calc(var(--u)*22);border-radius:calc(var(--u)*12);background:var(--sel);border:calc(var(--u)*1.5) solid var(--fbl,transparent);font-size:calc(var(--u)*18);font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:calc(var(--u)*10);white-space:nowrap}.fb:hover{background:var(--line)}.fb.dk{background:var(--text);color:#fff;border-color:var(--text)}.fb.dk:hover{background:var(--dark)}.fb.sm{height:calc(var(--u)*43);font-size:calc(var(--u)*16);padding:0 calc(var(--u)*18)}.fb i,.nv i,.ygl i,.ott i,.sth p i{font-style:normal;color:var(--line);padding:0 calc(var(--u)*4)}.fb.dk svg{width:calc(var(--u)*18);height:calc(var(--u)*18)}.lk{font-size:calc(var(--u)*18);font-weight:600;color:var(--dark);display:inline-flex;align-items:center;gap:calc(var(--u)*8);padding:calc(var(--u)*6) calc(var(--u)*4);text-decoration:none}.lk:hover{text-decoration:underline;text-underline-offset:calc(var(--u)*5)}.rt{left:calc(var(--u)*1163);top:calc(var(--u)*104);width:calc(var(--u)*371);height:calc(var(--u)*831);background:var(--w);border-radius:calc(var(--u)*24);overflow:hidden;display:flex;flex-direction:column}.k-q .rt{left:calc(var(--u)*1145);top:calc(var(--u)*205);width:calc(var(--u)*389);height:calc(var(--u)*730);border-radius:calc(var(--u)*18)}.ysh{background:var(--text);color:#fff;padding:calc(var(--u)*20) calc(var(--u)*24) calc(var(--u)*18);height:calc(var(--u)*97)}.ysh h2{font-size:calc(var(--u)*28);font-weight:600}.ysh p{font-size:calc(var(--u)*17);font-weight:600;margin-top:calc(var(--u)*4);color:#E9DFD6}.ysh.lt{background:none;color:var(--text);height:auto;padding:calc(var(--u)*30) calc(var(--u)*22) calc(var(--u)*6)}.ysh.lt h2{font-size:calc(var(--u)*27)}.yph{display:block;margin:calc(var(--u)*20) auto 0;width:calc(var(--u)*333);height:calc(var(--u)*107);border-radius:calc(var(--u)*6);overflow:hidden}.k-q .yph{width:calc(var(--u)*346);height:calc(var(--u)*111);margin-top:calc(var(--u)*14)}.yph img{width:100%;height:100%;object-fit:cover;display:block}.ygl{display:block;margin:calc(var(--u)*12) auto 0;font-size:calc(var(--u)*16);font-weight:600;color:var(--dark);text-align:center;padding:calc(var(--u)*4) calc(var(--u)*8)}.ys{list-style:none;margin:calc(var(--u)*10) calc(var(--u)*19) 0;border-top:calc(var(--u)*1.5) solid var(--sel)}.k-q .ys{margin-top:calc(var(--u)*24)}.yr{width:100%;height:calc(var(--u)*75);display:flex;align-items:center;gap:calc(var(--u)*14);padding:0 calc(var(--u)*4);border-bottom:calc(var(--u)*1.5) solid var(--sel)}.k-q .yr{height:calc(var(--u)*66)}.yr .nu{width:calc(var(--u)*34);font-size:calc(var(--u)*19);font-weight:600}.yr .tx{flex:1;display:flex;flex-direction:column;min-width:0}.yr .tx b{font-size:calc(var(--u)*20)}.k-q .yr .tx b{font-size:calc(var(--u)*19)}.yr .tx span{font-size:calc(var(--u)*16);color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.yr.done .tx span{color:var(--dark);font-weight:600;font-size:calc(var(--u)*15)}.yr svg{width:calc(var(--u)*22);height:calc(var(--u)*22)}.yr em{font-style:normal;font-size:calc(var(--u)*15);font-weight:600;color:var(--dark);border-bottom:calc(var(--u)*2) solid var(--line)}.yr:hover,.yr.cur{background:var(--sel)}.yp{margin:calc(var(--u)*14) calc(var(--u)*23) 0;min-height:calc(var(--u)*58)}.yp .p1{font-size:calc(var(--u)*21);font-weight:600}.yp .p0{font-size:calc(var(--u)*24);font-weight:600;color:var(--dark)}.yp .p0 s{font-size:calc(var(--u)*17);color:var(--ink2);font-weight:400;margin-left:calc(var(--u)*6)}.yp .pb{font-size:calc(var(--u)*14);font-weight:600;color:var(--dark)}.yp .p2{font-size:calc(var(--u)*14);color:var(--ink2);line-height:1.3}.yrv{margin:auto calc(var(--u)*22) 0;height:calc(var(--u)*46);border-radius:calc(var(--u)*10);background:var(--sel);border:calc(var(--u)*1.5) solid var(--fbl,transparent);font-size:calc(var(--u)*18);font-weight:600;display:flex;align-items:center;justify-content:center}.yrv:hover{background:var(--line)}.bag{margin:calc(var(--u)*12) calc(var(--u)*22) calc(var(--u)*22);height:calc(var(--u)*46);border-radius:calc(var(--u)*10);background:var(--mute);color:#8F8580;font-size:calc(var(--u)*18);font-weight:600;display:flex;align-items:center;justify-content:center}.bag.ok{background:var(--acc,var(--dark));color:var(--acct,#fff)}.bag.ok:hover{background:var(--acch,var(--text));color:var(--acct,#fff)}.mn{left:0;top:0;width:calc(var(--u)*1560);height:calc(var(--u)*960);pointer-events:none}.mn>*{pointer-events:auto;position:absolute}.kk{font-size:calc(var(--u)*16);font-weight:600;letter-spacing:calc(var(--u)*.6);text-transform:uppercase;color:var(--acc2,var(--dark))}.ovm{left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*416);background:var(--w);border-radius:calc(var(--u)*20)}.ovt{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*28);width:calc(var(--u)*560)}.ott{margin-top:calc(var(--u)*16);display:flex;flex-direction:column}.ott span{line-height:1.15;letter-spacing:calc(var(--u)*-.2)}.otx{margin-top:calc(var(--u)*22);font-size:calc(var(--u)*22)}.oac{margin-top:calc(var(--u)*24);display:flex;gap:calc(var(--u)*10)}.oac .fb{height:calc(var(--u)*54)}.oac .fb.dk{border-radius:calc(var(--u)*27);padding:0 calc(var(--u)*26) 0 calc(var(--u)*22)}.olk{margin-top:calc(var(--u)*12);font-size:calc(var(--u)*17);font-weight:600;color:var(--dark);display:inline-flex;align-items:center;gap:calc(var(--u)*10);padding:calc(var(--u)*6) calc(var(--u)*2)}.pvw{position:absolute}.pv{position:relative;background:#211b18;overflow:hidden}.pv video{width:100%;height:100%;object-fit:cover;display:block;background:#211b18}.pve{position:absolute;left:0;right:0;bottom:0;padding:calc(var(--u)*10) calc(var(--u)*14);background:rgba(33,27,24,.82);color:#fff;font-size:calc(var(--u)*15)}.pvb{display:flex;justify-content:space-between;align-items:center;margin-top:calc(var(--u)*4);font-size:calc(var(--u)*16);color:var(--ink2)}.pvc{font-size:calc(var(--u)*16);font-weight:600;color:var(--dark);padding:calc(var(--u)*4) 0;border-bottom:calc(var(--u)*3) solid var(--uline,var(--line))}.pvb i{font-style:normal;padding:0 calc(var(--u)*8)}.pvw.in{position:relative;display:flex;flex-direction:column;align-items:center}.oband{left:calc(var(--u)*26);top:calc(var(--u)*522);width:calc(var(--u)*1114);height:calc(var(--u)*80);background:var(--text);border-radius:calc(var(--u)*14);display:flex;align-items:stretch;overflow:hidden}.ob{color:#fff;display:flex;align-items:center;padding:0 calc(var(--u)*12);border-left:calc(var(--u)*1.5) solid rgba(255,255,255,.35);margin:calc(var(--u)*16) 0;font-size:calc(var(--u)*18);white-space:nowrap}.ob:hover{background:rgba(255,255,255,.08)}.ob.o0{border:0;margin:0;padding:0 calc(var(--u)*22) 0 0;gap:calc(var(--u)*18);width:calc(var(--u)*312)}.ob.o0 img{width:calc(var(--u)*78);height:calc(var(--u)*76);object-fit:cover;margin:calc(var(--u)*2) 0 0 calc(var(--u)*12);border-radius:calc(var(--u)*4)}.ob.o0 span{display:flex;flex-direction:column}.ob.o0 b{font-size:calc(var(--u)*20)}.ob.o0 small{font-size:calc(var(--u)*14);color:var(--accl,#E9DFD6);display:flex;align-items:center;gap:calc(var(--u)*6)}.ob.o0 svg{width:calc(var(--u)*12);height:calc(var(--u)*12)}.ob:nth-child(2){width:calc(var(--u)*222);justify-content:center}.ob:nth-child(3){width:calc(var(--u)*246);justify-content:center}.ob:nth-child(4){flex:1;justify-content:center}.olow{left:calc(var(--u)*26);top:calc(var(--u)*605);width:calc(var(--u)*1114);height:calc(var(--u)*330);background:var(--w);border-radius:calc(var(--u)*20)}.otabs{position:absolute;left:calc(var(--u)*25);top:calc(var(--u)*12);width:calc(var(--u)*540);display:flex;border-bottom:calc(var(--u)*1.5) solid var(--sel)}.otab,.om{height:calc(var(--u)*51);flex:1;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*20);font-weight:600;color:var(--dark);position:relative}.otab.on,.om.on{color:var(--text)}.otab.on::after,.om.on::after{content:'';position:absolute;left:0;right:0;bottom:calc(var(--u)*-2);height:calc(var(--u)*4);background:var(--uline,var(--line))}.omode{position:absolute;left:calc(var(--u)*697);top:calc(var(--u)*12);width:calc(var(--u)*380);display:flex;border-bottom:calc(var(--u)*1.5) solid var(--sel)}.olim{position:absolute;left:calc(var(--u)*17);top:calc(var(--u)*77);width:calc(var(--u)*403);height:calc(var(--u)*240);display:flex;flex-direction:column;align-items:center}.oim{width:calc(var(--u)*403);height:calc(var(--u)*190);display:flex;align-items:center;justify-content:center}.oim img{max-width:100%;max-height:100%;object-fit:contain}.olk2,.olk3{font-size:calc(var(--u)*16);font-weight:600;color:var(--dark);display:inline-flex;align-items:center;gap:calc(var(--u)*10);margin-top:calc(var(--u)*10);padding:calc(var(--u)*4)}.olk2 svg,.olk3 svg,.olk svg{width:calc(var(--u)*14);height:calc(var(--u)*14)}.ocard{position:absolute;left:calc(var(--u)*438);top:calc(var(--u)*80);width:calc(var(--u)*640);height:calc(var(--u)*240)}.ocard h2{font-size:calc(var(--u)*30);font-weight:600}.ocard p{font-size:calc(var(--u)*22);margin-top:calc(var(--u)*14)}.olk3{position:absolute;left:0;bottom:0;font-size:calc(var(--u)*18)}.band{left:calc(var(--u)*26);top:calc(var(--u)*98);width:calc(var(--u)*1508);display:grid;grid-template-columns:repeat(6,calc(var(--u)*246));column-gap:calc(var(--u)*5.4);row-gap:calc(var(--u)*5)}.tb{height:calc(var(--u)*45);background:var(--w);border-radius:calc(var(--u)*8);font-size:calc(var(--u)*17);font-weight:600;display:flex;align-items:center;justify-content:center;border-bottom:calc(var(--u)*2) solid var(--sel)}.tb:hover{background:var(--sel)}.tb.on{background:var(--sel);border-bottom:calc(var(--u)*4) solid var(--dark)}.tb.gv{background:var(--sel)}.lc{left:calc(var(--u)*26);top:calc(var(--u)*205);width:calc(var(--u)*329);height:calc(var(--u)*730);background:var(--w);border-radius:calc(var(--u)*18);padding:calc(var(--u)*22) calc(var(--u)*9) 0}.lh{font-size:calc(var(--u)*28);font-weight:600;padding:calc(var(--u)*8) calc(var(--u)*11) calc(var(--u)*22)}.ql{list-style:none}.qb{width:calc(var(--u)*312);height:calc(var(--u)*64);display:flex;align-items:center;justify-content:space-between;padding:0 calc(var(--u)*18) 0 calc(var(--u)*16);font-size:calc(var(--u)*18);font-weight:600;border-bottom:calc(var(--u)*1.5) solid var(--sel);border-left:calc(var(--u)*5) solid transparent}.ql.dn .qb{height:calc(var(--u)*58);font-size:calc(var(--u)*17)}.qb:hover{background:var(--sel)}.qb.on{background:var(--sel);border-left-color:var(--dark)}.qb svg{width:calc(var(--u)*18);height:calc(var(--u)*18)}.lc .all{position:absolute;left:calc(var(--u)*19);bottom:calc(var(--u)*16);width:calc(var(--u)*268);height:calc(var(--u)*40)}.cc{left:calc(var(--u)*370);top:calc(var(--u)*205);width:calc(var(--u)*760);height:calc(var(--u)*730);background:var(--w);border-radius:calc(var(--u)*18)}.tabs{position:absolute;left:calc(var(--u)*27);top:calc(var(--u)*18);width:calc(var(--u)*702);display:flex;border-bottom:calc(var(--u)*1.5) solid var(--sel)}.tab{flex:1;height:calc(var(--u)*51);display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*20);font-weight:600;color:var(--dark);position:relative}.tab.on{color:var(--text)}.tab.on::after{content:'';position:absolute;left:0;right:0;bottom:calc(var(--u)*-2);height:calc(var(--u)*4);background:var(--uline,var(--line))}.tab:disabled{opacity:.4}.qt{position:absolute;left:calc(var(--u)*29);top:calc(var(--u)*84);width:calc(var(--u)*700);font-size:calc(var(--u)*32);font-weight:600;line-height:1.2}.qf{position:absolute;left:calc(var(--u)*10);top:calc(var(--u)*139);width:calc(var(--u)*740);height:calc(var(--u)*241);display:flex;align-items:center;justify-content:center}.row{position:absolute;left:calc(var(--u)*35);top:calc(var(--u)*387);width:calc(var(--u)*690);display:flex;gap:calc(var(--u)*16);justify-content:space-between}.row .fb{flex:1}.row .fb.dk{flex:0 0 calc(var(--u)*243);border-radius:calc(var(--u)*26)}.row.one .fb{flex:1}.lead{position:absolute;left:calc(var(--u)*35);top:calc(var(--u)*458);width:calc(var(--u)*690);font-size:calc(var(--u)*24)}.part{position:absolute;left:calc(var(--u)*34);top:calc(var(--u)*446);width:calc(var(--u)*690);display:flex;justify-content:space-between;align-items:baseline}.part h2{font-size:calc(var(--u)*22);font-weight:600;color:var(--dark)}.part .pn{font-size:calc(var(--u)*19);font-weight:600}.body{position:absolute;left:calc(var(--u)*34);top:calc(var(--u)*492);width:calc(var(--u)*690);font-size:calc(var(--u)*22)}.cc .ft{position:absolute;left:calc(var(--u)*34);top:calc(var(--u)*650);width:calc(var(--u)*690);display:flex;gap:calc(var(--u)*28)}.cc .ft .fb{flex:1}.cc .ft .fb:first-child{flex:0 0 calc(var(--u)*302)}.fig{position:relative;flex:none}.fig>img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:block;user-select:none}.fig .lb{position:absolute;white-space:nowrap;line-height:1.1;font-weight:400}.fig .lb b{font-weight:600}.fig .lb.w{color:#fff}.fig .lb.hi{color:var(--dark)}.fig .lb.hi b{color:var(--dark)}.fig .lb[data-lg]{padding:calc(var(--u)*2) calc(var(--u)*6);margin:calc(var(--u)*-2) calc(var(--u)*-6);border-radius:calc(var(--u)*6)}.fig .lb[data-lg].hi{background:var(--sel)}.fig .mk{position:absolute;width:calc(var(--u)*44);height:calc(var(--u)*34);border-radius:calc(var(--u)*7);background:transparent;color:#fff;font-size:calc(var(--u)*16);font-weight:600;display:flex;align-items:center;justify-content:center;z-index:3}.fig .mk.hi,.fig .mk:hover{box-shadow:0 0 0 calc(var(--u)*3) var(--w),0 0 0 calc(var(--u)*6) var(--line)}.fig .hot{position:absolute;z-index:3}.m-all .ah{left:calc(var(--u)*26);top:calc(var(--u)*96);width:calc(var(--u)*1508);height:calc(var(--u)*64);display:flex;align-items:center;gap:calc(var(--u)*20)}.ah h1{font-size:calc(var(--u)*29);font-weight:600;margin-right:auto;padding-left:calc(var(--u)*14)}.ah h1 i{font-style:normal;color:var(--line)}.m-all .cols{left:calc(var(--u)*26);top:calc(var(--u)*172);width:calc(var(--u)*1508);height:calc(var(--u)*763);background:var(--w);border-radius:calc(var(--u)*18);padding:calc(var(--u)*16) calc(var(--u)*3)}.arow{display:grid;grid-template-columns:repeat(4,1fr);gap:0 calc(var(--u)*20);margin-bottom:calc(var(--u)*18)}.tg h2{font-size:calc(var(--u)*22);font-weight:600;padding:calc(var(--u)*6) calc(var(--u)*20) calc(var(--u)*10)}.tg ol{list-style:none}.ab{width:100%;height:calc(var(--u)*37);display:flex;align-items:center;justify-content:space-between;padding:0 calc(var(--u)*20);font-size:calc(var(--u)*17)}.ab:hover{background:var(--sel)}.ab svg{width:calc(var(--u)*15);height:calc(var(--u)*15);color:var(--dark)}.m-gal .gh,.m-big .gh{left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*80);display:flex;align-items:center;gap:calc(var(--u)*14);padding:0 calc(var(--u)*22);background:var(--w);border-radius:calc(var(--u)*20) calc(var(--u)*20) 0 0}.gh h1{font-size:calc(var(--u)*30);font-weight:600;margin-right:auto}.m-gal .gg,.m-big .gg{left:calc(var(--u)*26);top:calc(var(--u)*184);width:calc(var(--u)*1114);height:calc(var(--u)*751);background:var(--w);border-radius:0 0 calc(var(--u)*20) calc(var(--u)*20);list-style:none;display:grid;grid-template-columns:repeat(3,calc(var(--u)*354));grid-auto-rows:calc(var(--u)*168);gap:calc(var(--u)*12) calc(var(--u)*14);padding:calc(var(--u)*14) calc(var(--u)*8)}.m-gal .gg.dg{grid-auto-rows:calc(var(--u)*132);gap:calc(var(--u)*12) calc(var(--u)*14)}.gg.dg .gt{height:calc(var(--u)*132);padding:calc(var(--u)*6) calc(var(--u)*8)}.gg.dg .gt .im{height:calc(var(--u)*86)}.gg.dg .gt .cp{margin-top:calc(var(--u)*4);font-size:calc(var(--u)*15)}.gt{width:calc(var(--u)*354);height:calc(var(--u)*168);display:flex;flex-direction:column;align-items:center;border-radius:calc(var(--u)*12);padding:calc(var(--u)*8)}.gt:hover{background:var(--sel)}.gt .im{height:calc(var(--u)*106);width:100%;display:flex;align-items:center;justify-content:center}.gt img{max-width:100%;max-height:100%;object-fit:contain}.gt .cp{font-size:calc(var(--u)*16);font-weight:600;margin-top:calc(var(--u)*7);text-align:center;line-height:1.15}.m-gal .gm,.m-big .gm{left:calc(var(--u)*110);top:calc(var(--u)*184);width:calc(var(--u)*946);height:calc(var(--u)*560);background:var(--w);display:flex;align-items:center;justify-content:center;padding:calc(var(--u)*8) calc(var(--u)*6);cursor:zoom-in}.m-gal .gx,.m-big .gx{top:calc(var(--u)*184);width:calc(var(--u)*84);height:calc(var(--u)*560);background:var(--w);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*8);font-size:calc(var(--u)*17);font-weight:600;color:var(--dark)}.gx.pr{left:calc(var(--u)*26)}.gx.nx{left:calc(var(--u)*1056);flex-direction:column-reverse}.gx svg{width:calc(var(--u)*34);height:calc(var(--u)*34);padding:calc(var(--u)*7);border-radius:50%;background:var(--sel);box-sizing:border-box;transition:background .15s}.gx:hover svg,.gx:focus-visible svg{background:var(--text);color:#fff}.m-gal .gs,.m-big .gs{left:calc(var(--u)*26);top:calc(var(--u)*744);width:calc(var(--u)*1114);height:calc(var(--u)*91);background:var(--w);list-style:none;display:flex;gap:calc(var(--u)*7);align-items:center;padding:0 calc(var(--u)*20);border-top:calc(var(--u)*1.5) solid var(--sel)}.gs li{flex:1 1 0;min-width:0;max-width:calc(var(--u)*92)}.gsb{width:100%;height:calc(var(--u)*66);border-radius:calc(var(--u)*9);padding:calc(var(--u)*3);display:flex;align-items:center;justify-content:center;border:calc(var(--u)*2.5) solid transparent;background:var(--bg);opacity:.78}.gsb:hover{opacity:1;border-color:var(--line)}.gsb.on{opacity:1;border-color:var(--dark);background:var(--w)}.gsb img{max-width:100%;max-height:100%;object-fit:contain}.gm img{max-width:100%;max-height:100%;object-fit:contain}.m-gal .gn,.m-big .gn{left:calc(var(--u)*26);top:calc(var(--u)*835);width:calc(var(--u)*1114);height:calc(var(--u)*100);background:var(--w);border-radius:0 0 calc(var(--u)*20) calc(var(--u)*20);display:flex;align-items:center;gap:calc(var(--u)*14);padding:0 calc(var(--u)*20)}.gn p{font-size:calc(var(--u)*20);font-weight:600;margin:0 auto 0 calc(var(--u)*6)}.ov{left:0;top:0;width:calc(var(--u)*1560);height:calc(var(--u)*960);background:rgba(33,27,24,.94);z-index:20}.bgh{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*20);width:calc(var(--u)*1500);display:flex;align-items:center;gap:calc(var(--u)*14);color:#fff}.bgh h1{font-size:calc(var(--u)*26);font-weight:600;margin-right:auto}.xc{width:calc(var(--u)*51);height:calc(var(--u)*51);border-radius:calc(var(--u)*12);background:var(--sel);color:var(--text);display:flex;align-items:center;justify-content:center}.xc svg{width:calc(var(--u)*22);height:calc(var(--u)*22)}.bgi{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*92);width:calc(var(--u)*1500);height:calc(var(--u)*846);display:flex;align-items:center;justify-content:center}.bgi img{max-width:100%;max-height:100%;object-fit:contain}.m-study .sh{left:calc(var(--u)*26);top:calc(var(--u)*96);width:calc(var(--u)*1508);height:calc(var(--u)*130)}.sh .kk{position:absolute;left:calc(var(--u)*22);top:calc(var(--u)*24);font-size:calc(var(--u)*16)}.sh h1{position:absolute;left:calc(var(--u)*20);top:calc(var(--u)*50);font-size:calc(var(--u)*42);font-weight:600}.sh .fb{position:absolute;right:calc(var(--u)*29);top:calc(var(--u)*34);width:calc(var(--u)*262)}.m-study .sfig{left:calc(var(--u)*34);top:calc(var(--u)*240);width:calc(var(--u)*888);height:calc(var(--u)*642);background:var(--w);border-radius:calc(var(--u)*18);display:flex;align-items:center;justify-content:center}.m-study .sic{left:calc(var(--u)*946);top:calc(var(--u)*240);width:calc(var(--u)*581);height:calc(var(--u)*642);background:var(--w);border-radius:calc(var(--u)*18);padding:calc(var(--u)*16) calc(var(--u)*30) 0}.sh.hs h1{top:calc(var(--u)*42)}.sh .sb{position:absolute;left:calc(var(--u)*20);top:calc(var(--u)*97);width:calc(var(--u)*1000);font-size:calc(var(--u)*18);color:var(--ink2,var(--text))}.m-study .sfig.lay{overflow:hidden}.lyb{position:relative}.lyb .lyp{position:absolute;display:block;max-width:none;user-select:none}.lyb .bd{position:absolute;z-index:1;background:transparent;border:0;border-radius:calc(var(--u)*14);cursor:pointer;transition:background .15s,box-shadow .15s}.lyb .bd.hi{background:rgba(120,78,61,.10);box-shadow:inset 0 0 0 calc(var(--u)*3) var(--dark)}.lyb .gb{position:absolute;left:calc(var(--u)*44);width:calc(var(--u)*6);border-radius:calc(var(--u)*3);background:var(--line)}.lyb .gl{position:absolute;left:calc(var(--u)*8);width:calc(var(--u)*30);display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;transform:rotate(180deg);font-size:calc(var(--u)*13);font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--ink2,var(--text));white-space:nowrap;overflow:hidden}.lyb .ld{position:absolute;height:0;border-top:calc(var(--u)*2) dotted var(--line);transform:translateY(calc(var(--u)*-1))}.lyb .mk{position:absolute;z-index:3;width:calc(var(--u)*30);height:calc(var(--u)*30);border-radius:50%;background:var(--text);color:#fff;font-size:calc(var(--u)*13);font-weight:600;display:flex;align-items:center;justify-content:center;padding:0;border:0}.lyb .mk:hover,.lyb .mk.hi{background:var(--dark);box-shadow:0 0 0 calc(var(--u)*3) var(--w),0 0 0 calc(var(--u)*6) var(--dark)}.lyb .chs{position:absolute;left:calc(var(--u)*24);right:calc(var(--u)*24);list-style:none;display:flex;gap:calc(var(--u)*8);height:calc(var(--u)*46)}.lyb .chs li{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 calc(var(--u)*8);border-radius:calc(var(--u)*10);background:var(--sel);color:var(--text);font-size:calc(var(--u)*13);font-weight:600;letter-spacing:.06em;text-transform:uppercase;line-height:1.2}.si.six{display:grid;grid-template-rows:repeat(4,1fr);height:calc(100% - calc(var(--u)*4))}.si.six li{margin:0;padding:calc(var(--u)*12) calc(var(--u)*8) calc(var(--u)*8) calc(var(--u)*54);min-height:0;overflow:hidden}.si.six .no{top:calc(var(--u)*14);font-size:calc(var(--u)*20);left:calc(var(--u)*6)}.si.six h2{font-size:calc(var(--u)*23);line-height:1.2}.si.six p{font-size:calc(var(--u)*17);margin-top:calc(var(--u)*4);line-height:1.3}.si.six .no{margin-top:0}.m-study .sic:has(.si.six){padding:calc(var(--u)*14) calc(var(--u)*26) 0}.m-study .sic:has(.si.six) .cta{height:calc(var(--u)*54);bottom:calc(var(--u)*22)}.m-study .sic:has(.si.six) .si.six{height:calc(100% - calc(var(--u)*82))}.si.six li.hi{background:var(--sel)}.pt .m-study .sic:has(.si.six) .si.six{grid-template-columns:1fr 1fr;grid-template-rows:repeat(2,1fr);grid-auto-flow:column;column-gap:calc(var(--u)*30);height:calc(100% - calc(var(--u)*92))}.pt .si.six p{font-size:calc(var(--u)*19)}.si{list-style:none}.si li{position:relative;padding:calc(var(--u)*12) calc(var(--u)*8) calc(var(--u)*26) calc(var(--u)*58);border-bottom:calc(var(--u)*1.5) solid var(--sel);margin-bottom:calc(var(--u)*12);border-radius:calc(var(--u)*10)}.si li:last-child{border-bottom:0}.si li.hi{background:var(--sel)}.si .no{position:absolute;left:calc(var(--u)*4);top:calc(var(--u)*14);font-size:calc(var(--u)*19);font-weight:600;color:var(--dark)}.si h2{font-size:calc(var(--u)*23);font-weight:600}.si p{font-size:calc(var(--u)*19);margin-top:calc(var(--u)*8)}.sic .cta{position:absolute;left:calc(var(--u)*33);right:calc(var(--u)*33);bottom:calc(var(--u)*33);height:calc(var(--u)*60)}.m-study .sn{left:calc(var(--u)*26);top:calc(var(--u)*893);width:calc(var(--u)*1508);height:calc(var(--u)*56);display:flex;align-items:center;justify-content:space-between;padding:0 calc(var(--u)*14) 0 calc(var(--u)*20)}.sn nav{display:flex;gap:calc(var(--u)*13)}.sno{width:calc(var(--u)*80);height:calc(var(--u)*46);border-radius:calc(var(--u)*10);background:var(--w);font-size:calc(var(--u)*18);font-weight:600;display:flex;align-items:center;justify-content:center}.sno.on{background:var(--text);color:#fff}.sno:hover:not(.on){background:var(--sel)}.m-fit::before{content:'';position:absolute;left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*831);background:var(--w);border-radius:calc(var(--u)*20)}.m-fit .kk2{left:calc(var(--u)*61);top:calc(var(--u)*135);font-size:calc(var(--u)*18);font-weight:600;color:var(--dark)}.m-fit .ft1{left:calc(var(--u)*60);top:calc(var(--u)*168);font-size:calc(var(--u)*41);font-weight:600}.m-fit .fitf{position:absolute;left:calc(var(--u)*62);top:calc(var(--u)*258)}.m-fit .fi{left:calc(var(--u)*600);top:calc(var(--u)*250);width:calc(var(--u)*510);height:calc(var(--u)*560);display:flex;flex-direction:column;gap:calc(var(--u)*30)}.fi section{font-size:calc(var(--u)*20)}.fi h2{font-size:calc(var(--u)*24);font-weight:600;margin-bottom:calc(var(--u)*8)}.fi section.alt{position:absolute;left:calc(var(--u)*-517);top:calc(var(--u)*392);width:calc(var(--u)*1000);background:var(--sel);border-radius:calc(var(--u)*16);padding:calc(var(--u)*20) calc(var(--u)*24)}.fi section.alt h2{font-size:calc(var(--u)*25)}.fi section.alt p{font-size:calc(var(--u)*22)}.m-fit .ft{left:calc(var(--u)*59);top:calc(var(--u)*835);width:calc(var(--u)*1047);display:flex;gap:calc(var(--u)*23)}.m-fit .ft .fb{flex:1;height:calc(var(--u)*57)}.m-film::before{content:'';position:absolute;left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*831);background:var(--w);border-radius:calc(var(--u)*20)}.m-film .fmh{left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*96);display:flex;align-items:center;padding:0 calc(var(--u)*29) 0 calc(var(--u)*27)}.fmh h1{font-size:calc(var(--u)*29);font-weight:600;margin-right:auto}.fmh h1 i{font-style:normal;color:var(--line);padding:0 calc(var(--u)*8)}.m-film .fmp{left:calc(var(--u)*45);top:calc(var(--u)*201);width:calc(var(--u)*1076);height:calc(var(--u)*610);background:#211b18;border-radius:calc(var(--u)*8);overflow:hidden}.fmp iframe{width:100%;height:100%;border:0;display:block}.fmpo{width:100%;height:100%;position:relative;display:block}.fmpo img{width:100%;height:100%;object-fit:contain;display:block}.fmpo span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;gap:calc(var(--u)*12);align-items:center;background:rgba(33,27,24,.8);color:#fff;border-radius:calc(var(--u)*30);padding:calc(var(--u)*14) calc(var(--u)*26);font-size:calc(var(--u)*20);font-weight:600}.fmpo span svg{width:calc(var(--u)*22);height:calc(var(--u)*22)}.m-film .fmf{left:calc(var(--u)*45);top:calc(var(--u)*826);width:calc(var(--u)*1076);height:calc(var(--u)*90);display:flex;align-items:center;justify-content:space-between}.fmf p{font-size:calc(var(--u)*23);font-weight:600;display:flex;flex-direction:column}.fmf small{font-size:calc(var(--u)*15);font-weight:400;color:var(--ink2)}.fmf .fb{width:calc(var(--u)*341);height:calc(var(--u)*54)}.m-step::before,.m-review::before{content:'';position:absolute;left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*831);background:var(--w);border-radius:calc(var(--u)*20)}.m-step .sth,.m-review .sth{left:calc(var(--u)*62);top:calc(var(--u)*126);width:calc(var(--u)*1040);display:flex;justify-content:space-between;align-items:baseline}.sth h1{font-size:calc(var(--u)*39);font-weight:600}.sth p{font-size:calc(var(--u)*19);font-weight:600;color:var(--ink2)}.m-step .sbody{left:calc(var(--u)*62);top:calc(var(--u)*220);width:calc(var(--u)*1040);height:calc(var(--u)*560)}.s2{font-size:calc(var(--u)*23);font-weight:600;margin:calc(var(--u)*4) 0 calc(var(--u)*16)}.s3{font-size:calc(var(--u)*21);font-weight:600;margin:calc(var(--u)*30) 0 calc(var(--u)*14)}.s3 i{font-style:normal;color:var(--line);padding:0 calc(var(--u)*6)}.sz{display:grid;grid-template-columns:repeat(3,calc(var(--u)*332));grid-auto-rows:calc(var(--u)*56);gap:calc(var(--u)*9) calc(var(--u)*18);margin-top:calc(var(--u)*4)}.zt{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--u)*10);padding:0 calc(var(--u)*16);border:calc(var(--u)*1.5) solid var(--sel);border-radius:calc(var(--u)*10);font-size:calc(var(--u)*16);text-decoration:none;background:var(--w)}.zt b{font-weight:600}.zt:hover{background:var(--sel)}.zt.on{background:var(--sel);border:calc(var(--u)*2.5) solid var(--dark)}.zt.on svg{color:var(--dark)}.zt.cu{background:var(--bg);font-weight:600}.dl{display:flex;gap:calc(var(--u)*40);align-items:flex-start;margin-top:calc(var(--u)*40)}.dl .dfig{border-radius:calc(var(--u)*10);overflow:hidden}.dr{display:flex;flex-direction:column;gap:calc(var(--u)*24);width:calc(var(--u)*491)}.dn{margin-top:calc(var(--u)*46);position:relative}.dn h2{font-size:calc(var(--u)*25);font-weight:600}.dn .fb{position:absolute;right:calc(var(--u)*15);top:calc(var(--u)*-4);width:calc(var(--u)*315);height:calc(var(--u)*49)}.dn p{font-size:calc(var(--u)*22);margin-top:calc(var(--u)*16);width:calc(var(--u)*960)}.k-depth .lk{margin-top:calc(var(--u)*-6)}.inp{display:flex;gap:calc(var(--u)*30);align-items:flex-end}.inp label{display:flex;flex-direction:column;gap:calc(var(--u)*8);font-size:calc(var(--u)*19);font-weight:600}.inp input{width:calc(var(--u)*300);height:calc(var(--u)*54);border:calc(var(--u)*1.5) solid var(--line);border-radius:calc(var(--u)*10);padding:0 calc(var(--u)*16);font-size:calc(var(--u)*22);background:var(--w)}.inp input:focus{outline:calc(var(--u)*3) solid var(--dark);outline-offset:calc(var(--u)*1)}.sgl{font-size:calc(var(--u)*18);color:var(--ink2);max-width:calc(var(--u)*420);padding-bottom:calc(var(--u)*4)}.sgl b{color:var(--dark)}.fc{display:grid;gap:calc(var(--u)*14)}.fc.n3{grid-template-columns:repeat(3,calc(var(--u)*330))}.fc.n4{grid-template-columns:repeat(4,calc(var(--u)*244))}.gd{font-size:calc(var(--u)*23);margin-top:calc(var(--u)*26);width:calc(var(--u)*1000)}.gl2{display:flex;gap:calc(var(--u)*40);margin-top:calc(var(--u)*10)}.cv{display:grid;grid-template-columns:repeat(2,calc(var(--u)*504));gap:calc(var(--u)*16) calc(var(--u)*18);margin-bottom:calc(var(--u)*26)}.cv{grid-auto-rows:calc(var(--u)*83)}.cv .cc{grid-auto-rows:auto;grid-template-rows:auto auto}.cv .cc{height:calc(var(--u)*83);border:calc(var(--u)*1.5) solid var(--sel);border-radius:calc(var(--u)*12);padding:0 calc(var(--u)*22);display:grid;grid-template-columns:1fr calc(var(--u)*24);align-content:center;column-gap:calc(var(--u)*10);position:static;width:auto;background:var(--w)}.cv .cc b{font-size:calc(var(--u)*21)}.cv .cc span{font-size:calc(var(--u)*16);grid-column:1}.cv .cc svg{grid-row:1/3;grid-column:2;align-self:center;width:calc(var(--u)*22);height:calc(var(--u)*22)}.cv .cc:hover{background:var(--sel)}.cv .cc.on{background:var(--sel);border:calc(var(--u)*2.5) solid var(--dark)}.cv .cc.on svg{color:var(--dark)}.note{font-size:calc(var(--u)*18);color:var(--ink2);margin-top:calc(var(--u)*16)}.m-step .slk{left:calc(var(--u)*62);top:calc(var(--u)*793);width:calc(var(--u)*1040);display:flex;gap:calc(var(--u)*21)}.m-step .slk .fb{width:calc(var(--u)*327);font-weight:600;background:var(--bg)}.m-step .slk .fb:hover{background:var(--sel)}.m-step .ft,.m-review .ft{left:calc(var(--u)*63);top:calc(var(--u)*862);width:calc(var(--u)*1024);display:flex;justify-content:space-between}.m-step .ft .fb:first-child,.m-review .ft .fb:first-child{width:calc(var(--u)*210);height:calc(var(--u)*49)}.m-step .ft .fb.dk,.m-review .ft .fb.dk{width:calc(var(--u)*367);height:calc(var(--u)*49)}.m-review .rv{left:calc(var(--u)*65);top:calc(var(--u)*240);width:calc(var(--u)*1020);display:flex;flex-direction:column;gap:calc(var(--u)*20)}.rr{height:calc(var(--u)*90);border:calc(var(--u)*1.5) solid var(--sel);border-radius:calc(var(--u)*12);display:grid;grid-template-columns:calc(var(--u)*320) 1fr calc(var(--u)*120);align-items:center;padding:0 calc(var(--u)*22)}.rr b{font-size:calc(var(--u)*21)}.rr span{font-size:calc(var(--u)*18);color:var(--ink2)}.rr.done span{color:var(--text);font-weight:600;font-size:calc(var(--u)*20)}.rr.need{border:calc(var(--u)*2.5) solid var(--dark);background:var(--sel)}.rr .fb{width:calc(var(--u)*117);height:calc(var(--u)*50);padding:0}.m-review .rs{left:calc(var(--u)*65);top:calc(var(--u)*705);width:calc(var(--u)*1020)}.rs h2{font-size:calc(var(--u)*26);font-weight:600}.rs p{font-size:calc(var(--u)*19);margin-top:calc(var(--u)*6)}.rs .rp{font-size:calc(var(--u)*24);font-weight:600;color:var(--dark)}.rs .rp s{font-size:calc(var(--u)*17);color:var(--ink2);font-weight:400}.toast{left:50%;top:calc(var(--u)*92);transform:translateX(-50%) translateY(calc(var(--u)*-12));background:var(--text);color:#fff;font-size:calc(var(--u)*17);font-weight:600;padding:calc(var(--u)*12) calc(var(--u)*22);border-radius:calc(var(--u)*12);opacity:0;transition:.25s;pointer-events:none;z-index:30;max-width:calc(var(--u)*700);text-align:center}.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}.full .mn{height:calc(var(--u)*960)}@media (prefers-reduced-motion:reduce){.v3 *{transition:none!important;animation:none!important}}.dl0{color:var(--ink2);font-weight:600}.dl1{color:var(--dark);font-weight:600}.dl1 small,.pr small{font-weight:400;color:var(--ink2);font-size:.86em}.cv .cc span .dl0,.cv .cc span .dl1{font-size:calc(var(--u)*15)}.s2.szh{display:flex;justify-content:space-between;align-items:baseline;width:calc(var(--u)*1032)}.s2.szh span{font-size:calc(var(--u)*15);font-weight:600;letter-spacing:.02em;padding:calc(var(--u)*5) calc(var(--u)*12);border-radius:calc(var(--u)*8);background:var(--sel)}.s2.szh span i{font-style:normal;opacity:.5}.m-research::before{content:'';position:absolute;left:calc(var(--u)*26);top:calc(var(--u)*96);width:calc(var(--u)*1508);height:calc(var(--u)*851);background:var(--w);border-radius:calc(var(--u)*20)}.m-research .rsh{left:calc(var(--u)*60);top:calc(var(--u)*118);width:calc(var(--u)*1400)}.m-research .rsh .kk2{position:static;font-size:calc(var(--u)*18);font-weight:600;color:var(--dark);margin-bottom:calc(var(--u)*6)}.m-research .rsh h1{font-size:calc(var(--u)*39);font-weight:600}.m-research .rsl{left:calc(var(--u)*60);top:calc(var(--u)*222);width:calc(var(--u)*1440);list-style:none;display:flex;flex-direction:column;gap:calc(var(--u)*22)}.rsl li{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--u)*40);min-height:calc(var(--u)*150);padding:calc(var(--u)*20) calc(var(--u)*24);border-radius:calc(var(--u)*16);background:var(--bg)}.rsl h2{font-size:calc(var(--u)*24);font-weight:600;margin-bottom:calc(var(--u)*10)}.rsl p{font-size:calc(var(--u)*20);max-width:calc(var(--u)*1000)}.rsl .rsa{flex:none;width:calc(var(--u)*277);height:calc(var(--u)*56);display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*8);text-decoration:none}.m-research .rsn{left:calc(var(--u)*60);top:calc(var(--u)*768);width:calc(var(--u)*1440);font-size:calc(var(--u)*21);font-weight:600;padding:calc(var(--u)*14) calc(var(--u)*20);border-left:calc(var(--u)*4) solid var(--dark);background:var(--sel);border-radius:0 calc(var(--u)*12) calc(var(--u)*12) 0}.m-research .ft{left:calc(var(--u)*58);top:calc(var(--u)*862);display:flex;gap:calc(var(--u)*20)}.m-research .ft .fb{height:calc(var(--u)*57);min-width:calc(var(--u)*324)}.pt .hd{width:calc(var(--u)*1166);height:calc(var(--u)*150)}.pt .nav{left:calc(var(--u)*26);top:calc(var(--u)*86);width:calc(var(--u)*1114);gap:calc(var(--u)*10)}.pt .nv{flex:1;height:calc(var(--u)*56);font-size:calc(var(--u)*21);background:var(--bg);border-radius:calc(var(--u)*10)}.pt .nv.on{background:var(--sel)}.pt .nv.on::after{bottom:calc(var(--u)*6)}.pt .vw{left:calc(var(--u)*808)}.pt .mn{top:calc(var(--u)*68);width:calc(var(--u)*1166)}.pt .ov{width:calc(var(--u)*1166);height:100%}.pt .toast{top:calc(var(--u)*160);font-size:calc(var(--u)*19);max-width:calc(var(--u)*900)}.pt .band{width:calc(var(--u)*1114);grid-template-columns:repeat(6,1fr);column-gap:calc(var(--u)*6)}.pt .tb{font-size:calc(var(--u)*17)}.pt .rt{left:calc(var(--u)*26);top:calc(var(--u)*1018);width:calc(var(--u)*1114);height:calc(var(--u)*302);border-radius:calc(var(--u)*20);display:grid;grid-template-columns:calc(var(--u)*292) minmax(0,1fr) calc(var(--u)*300);grid-template-rows:calc(var(--u)*62) 1fr calc(var(--u)*58) calc(var(--u)*62);grid-template-areas:\"h h h\" \"ph st pr\" \"gl st rv\" \"gl st bg\"}.pt .ysh{grid-area:h;height:calc(var(--u)*62);display:flex;align-items:baseline;gap:calc(var(--u)*18);padding:calc(var(--u)*14) calc(var(--u)*24)}.pt .ysh.lt{padding:calc(var(--u)*14) calc(var(--u)*24);background:var(--sel)}.pt .ysh h2{font-size:calc(var(--u)*27)}.pt .ysh p{margin:0;font-size:calc(var(--u)*18)}.pt .yph{grid-area:ph;margin:calc(var(--u)*14) 0 0 calc(var(--u)*20);width:calc(var(--u)*262);height:auto;min-height:calc(var(--u)*90)}.pt .ygl{grid-area:gl;margin:calc(var(--u)*8) 0 0 calc(var(--u)*20);width:calc(var(--u)*262);font-size:calc(var(--u)*17)}.pt .ys{grid-area:st;min-width:0;margin:calc(var(--u)*8) calc(var(--u)*12) calc(var(--u)*8) calc(var(--u)*18);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:calc(var(--u)*18);border-top:0;align-content:start}.pt .yr{height:calc(var(--u)*84);border-bottom:calc(var(--u)*1.5) solid var(--sel)}.pt .yr .tx b{font-size:calc(var(--u)*20)}.pt .yr .tx span{font-size:calc(var(--u)*17)}.pt .yr.done .tx span{font-size:calc(var(--u)*16)}.pt .yp{grid-area:pr;margin:calc(var(--u)*12) calc(var(--u)*20) 0 calc(var(--u)*4);min-height:0}.pt .yp .p2,.pt .yp .pb{font-size:calc(var(--u)*15)}.pt .yrv{grid-area:rv;margin:calc(var(--u)*6) calc(var(--u)*20) 0 calc(var(--u)*4);height:calc(var(--u)*48)}.pt .bag{grid-area:bg;margin:calc(var(--u)*8) calc(var(--u)*20) calc(var(--u)*14) calc(var(--u)*4);height:calc(var(--u)*48)}.pt .m-all .ah,.pt .m-all .cols{width:calc(var(--u)*1114)}.pt .m-all .cols{height:auto;min-height:calc(var(--u)*763)}.pt .m-all .ah .fb{font-size:calc(var(--u)*17)}.pt .ab{font-size:calc(var(--u)*17.5);height:auto;min-height:calc(var(--u)*37);padding:calc(var(--u)*4) calc(var(--u)*18)}.pt .m-study .sh{width:calc(var(--u)*1114)}.pt .m-study .sfig{left:calc(var(--u)*26);width:calc(var(--u)*1114)}.pt .m-study .sic{left:calc(var(--u)*26);top:calc(var(--u)*896);width:calc(var(--u)*1114);height:calc(var(--u)*470);padding:calc(var(--u)*18) calc(var(--u)*34) 0}.pt .si p{font-size:calc(var(--u)*20)}.pt .m-study .sn{top:calc(var(--u)*1380);width:calc(var(--u)*1114)}.pt.k-research .mn::before,.pt .m-research::before{width:calc(var(--u)*1114)}.pt .m-research .rsh,.pt .m-research .rsl,.pt .m-research .rsn{width:calc(var(--u)*1060)}.pt .rsl p{max-width:calc(var(--u)*700);font-size:calc(var(--u)*21)}.pt .rsl .rsa{width:calc(var(--u)*236)}.pt .m-research .ft .fb{min-width:calc(var(--u)*300)}.pt .sgl{font-size:calc(var(--u)*17.5)}.pt .zt{font-size:calc(var(--u)*17)}.lc .cmo{margin:calc(var(--u)*-16) calc(var(--u)*7) calc(var(--u)*12);font-size:calc(var(--u)*16)}.how{display:flex;align-items:center;gap:calc(var(--u)*10);font-size:calc(var(--u)*17);line-height:1.3;color:var(--text);background:var(--sel);border-radius:calc(var(--u)*10);padding:calc(var(--u)*8) calc(var(--u)*16) calc(var(--u)*8) calc(var(--u)*12);margin:0 0 calc(var(--u)*14);width:max-content;max-width:calc(var(--u)*1032)}.how svg{width:calc(var(--u)*26);height:calc(var(--u)*26);color:var(--dark)}.how b{font-weight:600}.dr .how{width:auto;margin:0}.sz{grid-auto-rows:calc(var(--u)*52);gap:calc(var(--u)*8) calc(var(--u)*18)}.zt{justify-content:flex-start;gap:calc(var(--u)*12);border:calc(var(--u)*1.5) solid var(--line);box-shadow:0 calc(var(--u)*3) 0 var(--sel);transition:transform .12s ease,box-shadow .12s ease,background .12s ease;cursor:pointer}.zt span{flex:1;min-width:0}.zt .rd{width:calc(var(--u)*20);height:calc(var(--u)*20);border-radius:50%;border:calc(var(--u)*2) solid var(--line);flex:none;display:flex;align-items:center;justify-content:center;background:var(--w)}.zt .rd svg{width:calc(var(--u)*22);height:calc(var(--u)*22);color:var(--dark)}.zt:hover{transform:translateY(calc(var(--u)*-2));border-color:var(--dark);background:var(--w);box-shadow:0 calc(var(--u)*8) calc(var(--u)*14) calc(var(--u)*-8) rgba(0,0,0,.35),0 calc(var(--u)*3) 0 var(--line)}.zt:hover .rd{border-color:var(--dark)}.zt.on,.zt.on:hover{background:var(--sel);border:calc(var(--u)*2.5) solid var(--dark);box-shadow:0 calc(var(--u)*3) 0 var(--dark)}.zt.on .rd{border:0;background:none}.zt.cu .rd{display:none}.zt.cu{box-shadow:none;border-style:dashed}.cv{grid-auto-rows:auto}.cv .cc.fab{height:calc(var(--u)*96);grid-template-columns:calc(var(--u)*76) 1fr calc(var(--u)*24);grid-template-rows:auto auto;column-gap:calc(var(--u)*18);padding:0 calc(var(--u)*22) 0 calc(var(--u)*10);border:calc(var(--u)*1.5) solid var(--line);box-shadow:0 calc(var(--u)*3) 0 var(--sel);transition:transform .12s ease,box-shadow .12s ease}.cv .cc.fab .sw{grid-row:1/3;grid-column:1;width:calc(var(--u)*76);height:calc(var(--u)*76);border-radius:calc(var(--u)*10);background:var(--sel) center/cover no-repeat;box-shadow:inset 0 0 0 calc(var(--u)*1.5) rgba(0,0,0,.08)}.cv .cc.fab b{grid-column:2;align-self:end}.cv .cc.fab span{grid-column:2;align-self:start}.cv .cc.fab svg{grid-column:3}.cv .cc.fab:hover,.cv .cc.fdr:hover{transform:translateY(calc(var(--u)*-2));border-color:var(--dark);box-shadow:0 calc(var(--u)*8) calc(var(--u)*14) calc(var(--u)*-8) rgba(0,0,0,.35),0 calc(var(--u)*3) 0 var(--line)}.cv .cc.fab.on,.cv .cc.fdr.on{border:calc(var(--u)*2.5) solid var(--dark);box-shadow:0 calc(var(--u)*3) 0 var(--dark)}.cv .cc.fdr{height:calc(var(--u)*132);grid-template-columns:calc(var(--u)*210) 1fr calc(var(--u)*24);grid-template-rows:auto auto;column-gap:calc(var(--u)*18);padding:0 calc(var(--u)*22) 0 calc(var(--u)*10);border:calc(var(--u)*1.5) solid var(--line);box-shadow:0 calc(var(--u)*3) 0 var(--sel);transition:transform .12s ease,box-shadow .12s ease}.cv .cc.fdr .fd{grid-row:1/3;grid-column:1;height:calc(var(--u)*112);border-radius:calc(var(--u)*10);background:var(--bg);display:flex;align-items:center;justify-content:center;position:relative;padding:calc(var(--u)*22) calc(var(--u)*10) calc(var(--u)*8)}.cv .cc.fdr .fd svg{width:100%;height:100%;color:var(--text)}.cv .cc.fdr .fd em{position:absolute;left:calc(var(--u)*8);top:calc(var(--u)*6);font-style:normal;font-size:calc(var(--u)*12.5);font-weight:600;background:var(--w);border-radius:calc(var(--u)*6);padding:calc(var(--u)*1) calc(var(--u)*8)}.cv .cc.fdr b{grid-column:2;align-self:end}.cv .cc.fdr span{grid-column:2;align-self:start}.cv .cc.fdr>svg{grid-column:3;grid-row:1/3}.yph.cut{height:calc(var(--u)*128);background:var(--bg);padding:calc(var(--u)*8) calc(var(--u)*14)}.yph.cut img{object-fit:contain}.pt .yph.cut{height:calc(var(--u)*112);min-height:0;padding:calc(var(--u)*6) calc(var(--u)*10)}.pt .how{font-size:calc(var(--u)*19.5)}.pt .how svg{width:calc(var(--u)*28);height:calc(var(--u)*28)}.pt .yph:not(.cut){min-height:0;align-self:start}.pt .yph:not(.cut) img{height:auto}.pbr{display:block;height:.5em}.ocard.l1 p{font-size:calc(var(--u)*19.5);margin-top:calc(var(--u)*12)}.ocard.l2{top:calc(var(--u)*64);height:calc(var(--u)*256)}.ocard.l2 p{font-size:calc(var(--u)*17);margin-top:calc(var(--u)*8)}.ocard.l2 h2{font-size:calc(var(--u)*27)}.ocard .pbr{height:.35em}.body.two{font-size:calc(var(--u)*19.5)}.body.two .pbr{height:.3em}.ovt .kk.kl{font-size:calc(var(--u)*13.5);letter-spacing:calc(var(--u)*.4)}.otx.l1{font-size:calc(var(--u)*19);margin-top:calc(var(--u)*18)}.otx .pbr{height:.35em}.ovt.tight .ott{margin-top:calc(var(--u)*10)}.ovt.tight .otx{margin-top:calc(var(--u)*12)}.ovt.tight .oac{margin-top:calc(var(--u)*16)}.ovt.tight .olk{margin-top:calc(var(--u)*4)}.fig.clip{position:relative;flex:none;overflow:hidden;border-radius:calc(var(--u)*14);background:#34342d}.fig.clip.ct{background:#0b0b0a}.fig.clip>img.fp{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;max-height:none;object-fit:cover}.fig.clip.ct>img.fp{object-fit:contain}.fig.clip video{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;background:transparent;z-index:2}.fig.clip.ct video{object-fit:contain}.fig.clip .fcap{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:calc(var(--u)*26) calc(var(--u)*14) calc(var(--u)*9);font-size:calc(var(--u)*12.5);font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#FBFBEF;background:linear-gradient(to top,rgba(30,30,25,.6),rgba(30,30,25,0));pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fig.clip .cpl{position:absolute;left:0;top:0;right:0;bottom:0;z-index:4;display:flex;align-items:center;justify-content:center;background:transparent;border-radius:inherit;padding:0;cursor:pointer}.fig.clip .cpl i{display:none;width:calc(var(--u)*56);height:calc(var(--u)*56);border-radius:50%;background:rgba(251,251,239,.94);color:var(--text);align-items:center;justify-content:center;box-shadow:0 calc(var(--u)*6) calc(var(--u)*18) rgba(0,0,0,.32)}.fig.clip .cpl i svg{width:calc(var(--u)*22);height:calc(var(--u)*22);margin-left:calc(var(--u)*3)}.fig.clip.hold .cpl i{display:flex}.fig.clip .cpl:focus-visible{outline:calc(var(--u)*3) solid var(--text);outline-offset:calc(var(--u)*-3)}.oim.fig.clip{width:calc(var(--u)*403);height:calc(var(--u)*190)}.lv{position:relative;background:#fbfaf7;color:var(--text);border:calc(var(--u)*1.5) solid var(--sel);border-radius:calc(var(--u)*18);box-shadow:0 calc(var(--u)*8) calc(var(--u)*16) calc(var(--u)*-12) rgba(0,0,0,.28);cursor:pointer;text-decoration:none;transition:transform .14s ease,border-color .14s ease,background .14s ease;text-align:center}.lv:hover{transform:translateY(calc(var(--u)*-2));border-color:var(--text)}.lv b{font-weight:600;color:inherit}.lv .dots{display:flex;gap:calc(var(--u)*7);justify-content:center}.lv .dots s,.lv .lvb s{text-decoration:none;display:block}.lv .dots s{width:calc(var(--u)*11);height:calc(var(--u)*11);border-radius:50%;background:var(--text)}.lv .lvb{display:flex;gap:calc(var(--u)*5)}.lv .lvb s{flex:1;height:calc(var(--u)*8);border-radius:calc(var(--u)*4);background:#d9d6cf}.lv .lvb s.f{background:var(--text)}.lv .rg{color:var(--text);font-size:calc(var(--u)*16)}.lv .pr{font-style:normal;font-size:calc(var(--u)*15);color:var(--ink2)}.lv .pr .dl0,.lv .pr .dl1{color:inherit}.lv .tag{position:absolute;top:calc(var(--u)*8);right:calc(var(--u)*8);font-style:normal;font-size:calc(var(--u)*12.5);font-weight:600;background:transparent;color:var(--text);border:calc(var(--u)*1.5) solid var(--text);border-radius:calc(var(--u)*8);padding:calc(var(--u)*1) calc(var(--u)*8);display:inline-flex;align-items:center;gap:calc(var(--u)*4)}.lv .tag svg{width:calc(var(--u)*12);height:calc(var(--u)*12)}.lv.sug:not(.on){border-color:var(--text)}.lv.on,.lv.on:hover{background:var(--text);color:#fff;border-color:var(--text);transform:none}.lv.on .dots s{background:#fff}.lv.on .lvb s{background:rgba(255,255,255,.34)}.lv.on .lvb s.f{background:#fff}.lv.on .rg,.lv.on .pr,.lv.on .pr .dl0,.lv.on .pr small,.lv.on .sh2{color:#fff}.lv.on .tag{color:#fff;border-color:rgba(255,255,255,.7)}.lv.on svg{color:#fff}.lv.lf{min-height:calc(var(--u)*218);padding:calc(var(--u)*44) calc(var(--u)*14) calc(var(--u)*14);display:flex;flex-direction:column;align-items:stretch;gap:calc(var(--u)*9)}.lv.lf b{font-size:calc(var(--u)*25);line-height:1.1}.lv.lf .sh2{font-size:calc(var(--u)*15);color:var(--ink2);font-weight:400}.lv.lf .lvb{margin:calc(var(--u)*2) calc(var(--u)*4) 0}.lv.lf .rg{border-top:calc(var(--u)*1.5) solid var(--sel);padding-top:calc(var(--u)*9);margin:0 calc(var(--u)*4)}.lv.lf.on .rg{border-top-color:rgba(255,255,255,.3)}.lv.lf .pr{margin-top:auto}.lv.lf.spec .sp{font-size:calc(var(--u)*14);font-weight:600;color:var(--text);margin-top:calc(var(--u)*2)}.lv.lf.spec.on .sp{color:#fff}.lv.ld{min-height:calc(var(--u)*80);padding:calc(var(--u)*10) calc(var(--u)*16);display:grid;grid-template-columns:calc(var(--u)*78) 1fr auto;align-items:center;column-gap:calc(var(--u)*16);text-align:left}.dr{gap:calc(var(--u)*12)}.lv.ld .lvg{display:flex;flex-direction:column;gap:calc(var(--u)*9)}.lv.ld .dots{justify-content:flex-start}.lv.ld .lvx{min-width:0;display:flex;flex-direction:column;gap:calc(var(--u)*2)}.lv.ld .lvx b{font-size:calc(var(--u)*23);line-height:1.15}.lv.ld .rg{font-size:calc(var(--u)*15);line-height:1.2}.lv.ld .lvr{display:flex;align-items:center;gap:calc(var(--u)*8)}.lv.ld .lvr svg{width:calc(var(--u)*22);height:calc(var(--u)*22)}.pt .lv .rg,.pt .lv .pr{font-size:calc(var(--u)*16.5)}.lv.lf.on .sh2{color:rgba(255,255,255,.86)}.dsel .ysh p{color:var(--acc)}.dsel .oband svg{color:var(--acc)}.dsel .ob.o0 small{color:var(--w)}.dsel .tb.on{background:var(--text);color:var(--w);border-bottom:calc(var(--u)*4) solid var(--acc)}.dsel .tb.on:hover{background:var(--text)}.dsel .qb.on,.dsel .qb.on:hover{background:var(--text);color:var(--w);border-left-color:var(--acc)}.dsel .zt.on,.dsel .zt.on:hover,.dsel .cv .cc.on,.dsel .cv .cc.on:hover{background:var(--text);color:var(--w);border-color:var(--text);box-shadow:0 calc(var(--u)*3) 0 var(--dark)}.dsel .zt.on .rd{background:var(--w);border-color:var(--w)}.dsel .zt.on .rd svg{color:var(--w)}.dsel .zt.on .rd svg path{stroke:var(--text)}.dsel .lv.sug .tag,.dsel .lv .tag{background:var(--acc);border-color:var(--acc);color:var(--acct)}.dsel .lv.on .tag{background:var(--acc);border-color:var(--acc);color:var(--acct)}.fig[data-gi]>img{cursor:zoom-in}.fig .gz{position:absolute;right:calc(var(--u)*8);bottom:calc(var(--u)*8);height:calc(var(--u)*34);padding:0 calc(var(--u)*14) 0 calc(var(--u)*11);border-radius:calc(var(--u)*9);background:rgba(255,255,255,.93);color:var(--dark);font-size:calc(var(--u)*14.5);font-weight:600;display:flex;align-items:center;gap:calc(var(--u)*7);z-index:4;box-shadow:0 calc(var(--u)*1) calc(var(--u)*6) rgba(0,0,0,.18)}.fig .gz svg{width:calc(var(--u)*17);height:calc(var(--u)*17)}.fig .gz:hover,.fig .gz:focus-visible{background:var(--text);color:#fff}.oac .fb.ed{height:calc(var(--u)*56);padding:0 calc(var(--u)*8) 0 calc(var(--u)*26);gap:calc(var(--u)*16);border-radius:calc(var(--u)*28);background:var(--w);color:var(--text);border:calc(var(--u)*2.5) solid var(--text);font-size:calc(var(--u)*19);font-weight:700;box-shadow:0 calc(var(--u)*3) calc(var(--u)*10) rgba(56,54,38,.16)}.oac .fb.ed .ec{width:calc(var(--u)*38);height:calc(var(--u)*38);border-radius:50%;background:var(--text);color:#fff;display:flex;align-items:center;justify-content:center;transition:transform .18s}.oac .fb.ed .ec svg{width:calc(var(--u)*19);height:calc(var(--u)*19)}.oac .fb.ed:hover,.oac .fb.ed:focus-visible{background:var(--text);color:#fff;box-shadow:0 calc(var(--u)*5) calc(var(--u)*14) rgba(56,54,38,.28)}.oac .fb.ed:hover .ec,.oac .fb.ed:focus-visible .ec{background:#fff;color:var(--text);transform:translateX(calc(var(--u)*3))}.lyb .mk.ek{cursor:default;opacity:.92}.lyb .mk.ek.hi{background:var(--dark);box-shadow:0 0 0 calc(var(--u)*3) var(--w),0 0 0 calc(var(--u)*6) var(--dark)}.qf.lq{left:calc(var(--u)*30);width:calc(var(--u)*700);align-items:flex-start;justify-content:flex-start}.lyc .mk{width:calc(var(--u)*20);height:calc(var(--u)*20);font-size:calc(var(--u)*10)}.lyc .ld{border-top-width:calc(var(--u)*1.5)}.lyc .bd{border-radius:calc(var(--u)*8)}.lyc .lyl{position:absolute;top:0;height:100%;list-style:none;display:grid;grid-template-rows:repeat(4,1fr);gap:calc(var(--u)*8)}.lyc .lyl li{min-height:0}.lyc .lyi{width:100%;height:100%;display:flex;align-items:center;gap:calc(var(--u)*12);padding:0 calc(var(--u)*14);border-radius:calc(var(--u)*11);background:var(--sel);color:var(--text);font-size:calc(var(--u)*18);font-weight:600;text-align:left;line-height:1.2;border:calc(var(--u)*2) solid transparent;transition:background .15s,border-color .15s}.lyc .lyi b{flex:none;width:calc(var(--u)*30);height:calc(var(--u)*30);border-radius:50%;background:var(--text);color:#fff;font-size:calc(var(--u)*13);display:flex;align-items:center;justify-content:center}.lyc .lyi:hover,.lyc .lyi:focus-visible,.lyc .lyi.hi{background:var(--w);border-color:var(--dark)}.lyc .lyi:hover b,.lyc .lyi.hi b,.lyc .lyi:focus-visible b{background:var(--dark)}.band.b7{grid-template-columns:repeat(7,1fr)}.pt .band.b7{grid-template-columns:repeat(7,1fr)}.band.b7 .tb{font-size:calc(var(--u)*15.5);padding:0 calc(var(--u)*4)}.tb.ex{color:var(--dark);border-bottom:calc(var(--u)*2) solid var(--line)}.hmb{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*21);width:calc(var(--u)*40);height:calc(var(--u)*40);border-radius:calc(var(--u)*12);background:var(--w);border:calc(var(--u)*1.5) solid var(--line);color:var(--dark);display:grid;place-items:center;z-index:3}.hmb svg{width:calc(var(--u)*23);height:calc(var(--u)*23)}.hmb:hover,.hmb:focus-visible{background:var(--dark);border-color:var(--dark);color:#fff}.hmb.on{background:var(--sel)}.sig.hh{left:calc(var(--u)*80)}.sig.hh .n2{font-size:calc(var(--u)*14)}.pt .hmb{left:calc(var(--u)*752);top:calc(var(--u)*19)}.pt .sig.hh{left:calc(var(--u)*30)}.oac.nr{gap:calc(var(--u)*8)}.oac.nr .fb.dk{font-size:calc(var(--u)*16);padding:0 calc(var(--u)*18) 0 calc(var(--u)*16);gap:calc(var(--u)*7)}.oac.nr .fb.ed{font-size:calc(var(--u)*16);padding:0 calc(var(--u)*7) 0 calc(var(--u)*18);gap:calc(var(--u)*10)}.oac.nr .fb.ed .ec{width:calc(var(--u)*34);height:calc(var(--u)*34)}.v3 .sig .n1{font-size:calc(var(--u)*26)}.v3 .sig .n1 em{font-weight:400}.v3 .hd{background:#FFFFFF}.v3 .ovm{background:#DCECF7;overflow:hidden}.heroPhoto{display:block;width:calc(var(--u)*635);height:calc(var(--u)*416)}.heroPhoto img{width:100%;height:100%;object-fit:cover}.v3 .ovm .pvw{top:0!important;right:0;left:auto!important}.v3 .ovt .ott{margin-top:calc(var(--u)*8)}.v3 .ovt .otx{font-size:calc(var(--u)*20);margin-top:calc(var(--u)*14)}.v3 .ovt .oac{margin-top:calc(var(--u)*15)}.v3 .oac .fb.ed,.v3 .oband,.v3 .fb.dk,.v3 .qb.on,.v3 .tb.on,.v3 .bag:not(:disabled){background:#134A70;color:#FFFFFF}.v3 .oac .fb.ed .ec{background:#076DA6;color:#134A70}.v3 .oband .ob,.v3 .oband .ob.o0 small{color:#FFFFFF}.v3 .rt{background:#DCECF7}.v3 .ysh{background:#134A70;color:#FFFFFF}.v3 .ysh h2{color:#DCECF7}.v3 .ysh p{color:#FFFFFF}.v3 .qt{font-size:calc(var(--u)*26);line-height:1.08;top:calc(var(--u)*78)}.v3 .body{font-size:calc(var(--u)*21)}.v3 .lead{font-size:calc(var(--u)*23)}.v3 .lh,.v3 .tg h2{text-transform:uppercase}.v3 .otx b,.v3 .lead b,.v3 .body b{color:#34617F}.v3 .oim img{width:100%;height:100%;object-fit:cover;border-radius:calc(var(--u)*10)}.v3 .fig.qa>img{border-radius:calc(var(--u)*10)}.v3 .yph img{object-position:center 55%}.v3 .gv{color:#34617F}.v3 .sno.on,.v3 .sno.on:hover{color:#FFFFFF;background:#134A70}.v3 .bag:disabled{background:#C5DCEB;color:#34617F;opacity:1}.v3 .toast{background:#134A70;color:#FFFFFF}.v3 .rt .yph{background:#DCECF7}.v3 .rt .yph img{object-fit:contain;mix-blend-mode:multiply}.v3 .pt .rt .yph img,.v3.pt .rt .yph img{height:100%}.v3 .qt{top:calc(var(--u)*77)}.v3 .fig.qa.wide>img{object-fit:cover}.v3 .ob.o0 img{background:#DCECF7}.v3 .ovm .oac .fb.dk{background:transparent;color:#34617F;border:1px solid #134A70}.v3 .ovm .oac .ed{box-shadow:none}.v3 .otx{line-height:1.32}.v3 .oband,.v3 .ovm,.v3 .rt,.v3 .olow{border-radius:calc(var(--u)*12)}.v3.pt .ysh.lt{background:#134A70}.v3 .m-step .ld .rg{font-size:calc(var(--u)*17)}.v3 .gsb img{width:100%;height:100%}.v3 .gt img{width:100%;height:100%}.v3 .oim img{width:100%}.v3 .m-q .cc .body{line-height:1.3}.v3 .fig .gz{background:#FFFFFF;color:#34617F}.v3 .arow{grid-template-columns:repeat(3,1fr);margin:calc(var(--u)*15) calc(var(--u)*22) calc(var(--u)*22)}.v3 .arow .ab{height:calc(var(--u)*46);border-bottom:1px solid var(--line);font-size:calc(var(--u)*19)}.v3 .arow .tg h2{color:#34617F;background:#DCECF7;border-top:calc(var(--u)*3) solid #C5DCEB}.v3 .arow:first-child{min-height:calc(var(--u)*305)}.v3 .ld .lvx .rg{white-space:normal}.v3 .k-q .qt{line-height:1.04}.v3 .oac .fb.ed{font-weight:600}.v3 .nav .nv,.v3 .om,.v3 .otab{font-weight:500}.v3 .nav .on,.v3 .om.on,.v3 .otab.on{font-weight:600}.v3 .sig .n1{font-size:calc(var(--u)*27)}.v3 .rt .yph{background:#DCECF7}.v3 .rt .yph img{object-fit:cover;object-position:50% 62%;mix-blend-mode:normal}.v3 .ygl{color:#34617F}.v3 .selcut{display:none}.v3 .sig .n1 em{color:#34617F}.v3 .hd{background:#FFFFFF}.v3 .ysh,.v3.pt .ysh.lt{background:#134A70;color:#FFFFFF}.v3 .ysh h2,.v3 .ysh p{color:#FFFFFF}.v3 .qb.on,.v3 .tb.on,.v3 .fb.dk,.v3 .bag:not(:disabled),.v3 .sno.on,.v3 .sno.on:hover,.v3 .vt.on{background:#134A70;color:#FFFFFF}.v3 .oac .fb.ed,.v3 .oband{background:#134A70;color:#FFFFFF}.v3 .oband .ob,.v3 .oband .ob.o0 small{color:#FFFFFF}.v3 .otx b,.v3 .lead b,.v3 .body b{color:#134A70}.v3 .ovt .kk,.v3 .lh,.v3 .tg h2{color:#34617F}.v3 .st{background:#DCECF7}.v3 .hd{background:#FFFFFF;box-shadow:inset 0 calc(var(--u)*-1) 0 #C5DCEB}.v3 .oband,.v3 .oband .ob,.v3 .oband .ob.o0 small,.v3 .oband .ob b,.v3 .ysh,.v3 .ysh h2,.v3 .ysh p,.v3 .toast{color:#FFFFFF}.v3 .qb.on,.v3 .tb.on,.v3 .fb.dk,.v3 .vt.on,.v3 .oac .fb.ed,.v3 .bag:not(:disabled),.v3 .sno.on,.v3 .sno.on:hover,.v3 .lv.on,.v3 .zt.on,.v3 .cv .cc.on{color:#FFFFFF!important;background:#134A70}.v3 .lv.on :is(b,span,em,small),.v3 .zt.on :is(b,span,em,small),.v3 .cv .cc.on :is(b,span,em,small){color:#FFFFFF!important}.v3 .qb.on,.v3 .tb.on{border-left-color:#134A70}.v3 .oac .fb.ed .ec{background:#076DA6;color:#134A70}.v3 .ovm .oac .fb.dk{background:transparent;color:#34617F!important}.v3 .m-all .ah,.v3 .m-study .sh,.v3 .m-study .sn{background:#FFFFFF;border-radius:calc(var(--u)*10);padding:calc(var(--u)*10)}.v3 .m-all .ah{padding-left:calc(var(--u)*15)}.v3 .m-study .sh{padding-left:calc(var(--u)*20)}.v3 .m-study .sn{padding:0 calc(var(--u)*20)}.v3 .ov{background:#134A70}.v3 .ov .bgh{color:white}.v3 .ov>*{z-index:1}.v3 .dsel .oband svg{color:#076DA6}.v3 .dsel .lv .tag,.v3 .dsel .lv.sug .tag,.v3 .dsel .lv.on .tag{background:#DCECF7;border-color:#C5DCEB;color:#134A70!important}.v3 .st{background:#F4F9FD}.v3 .ovm{background:#DCECF7}.v3 .vt:not(.on){background:#DCECF7;color:#134A70;border:calc(var(--u)*1.5) solid #134A70}.v3:not(.pt) .vw{gap:calc(var(--u)*21.4)}.v3 .oac .fb.ed .ec{background:#076DA6;color:#FFFFFF}.v3 .oband .ob svg{color:#C5DCEB}.v3 .ob.o0 small{margin-top:calc(var(--u)*3)}.v3 .ob.o0 img{width:calc(var(--u)*75);height:calc(var(--u)*71);margin-left:calc(var(--u)*5)}.v3 .ob.o0{gap:calc(var(--u)*28)}.v3 .ysh{position:relative}.v3 .ysh::after{content:\"\";position:absolute;right:calc(var(--u)*30);top:50%;transform:translateY(-50%);width:calc(var(--u)*56);height:calc(var(--u)*52);background:#C5DCEB;-webkit-mask:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAABoCAQAAACDbLw2AAAK+UlEQVR42u2caXAUxxXHf9qV0EoYkECABAYJxVDcEHMoHAYJhZhQxIlxbJxUbI5KYle4YlJxOcHGLhwKzBEIkAAhZYejDAmHAw7GBgzhNKKMDBanEKCbS/e1l3aVD+jY6ZmdmV3N6qB4/Wl3p9/0v9/rd3X3wmNq3RQEQBJHA/aGGlw4sVHCXTK5xlccbkqAwR4wAzWFwQQTRiS9GFX7XQW5XOI4e7jTNDCTqGmm5uQ2q+gaaIATmg1gXbvHZgY9ihKUtmK2M/pRBviwlbGFpEcZ4MNWwCK6PDpr0FvbTn8j/GAyR1Sk6x/fsPpmoS296EMfIv3g5OZfLCIjcCpqJEUwmuks47TPkvwbHQKlooGicSzkIOW6Id7npUBI0BZgD2xmCntw6AR5gG7+vSa5GSToSVHMI00XxBJmtuQ1qE4j2K0L5H7aGydBG01Lg9iLWxNiBvGtZQ0qg/xEE2Qpk1qnBOtoPNkaEF283lol+JDasklTVZe3XgnWjStPA+Ka1uEmvFMHvtSA+F5rVdGGosoeDYi/bkywbcdi8IBNRNCDWLoQQQcsmAkiiBqc2CiniGyyyKdC0mcdc1Q4OnmGFPWik3cKNRBaKPEMZSixdCaK9rQljBDMtb+6cGKlgkIKuMd1zpJGQe1vc7nH+175hrCfgTxoXhXtxBTW8T8yKMeloxT1gG/Yx0KG1U/xYtUeJ5vTyHRkGrtJ1wWtobmp5gHn2UAy7QDYq/r8280jwVAmsJtcbDoCMGV3XsFNtpJEGBaNgHxkU/vBIGJ4rxHgGmRpJY/19KUnhSrPpTatippJ4nyjwTWAtJPOK/xA9alXmk5Fg/mN7jRWf6tmFRtVfs/35tSMlmB71qhKw4WDSorIJ5MMMsgkjwLKsFGNW0Pmx8lR+XWOr7tL/jj6zqzkVa81MjvF3OUCR0jhLlW131uIojfjGUkPoogkBJNX/neJ9vpbNrGBVtFoNmL3YhGLSWUDI1T7tyGJbaSQi92rLO2+rkPjVLQra6hQVMsqUllMT518wniRPaRRpQhSzZ+e8a1saPNx7b1NgeKAstlGgoraKctyLJu5qChJtXXaN1BFJzOvkqnwajtfMZPOfpkrC+PZRIZPzmZpoFR0IEdwyvpXcIBkL0F9G3oxhok8SyL96OTlqS5M55TqupO2K/Jswu110HYfSgwvMlQ2xCoOsZSvZRMVwXiGEUkMXQkjCAcFFFBKGac5hkPy7H12kMl8JvKErpH0ozt5xodqSZyVKZKVT3la9uSTLGUnl6jCJenhxkUVqXzI64TJ3NlgtlCqU4azjFfRdiyjTBZ3nGWYcMAhhNkcpEzVDlaTw795uT5TrKM+bFW00PL2D+ONzBhOCPJzk8MkwW52ZgW5VOs6nHCTv9JDeEtvDusKAFOMziZCWECR0LOKN2kjeao7mynWbQ/dlHOQZEFRh3NDBwe70dtnsWyRKd1JYQehA2sp88ncu7FzlimCK5pHlY6+3zFWRSeSKjMvCUKpaS55PqdObqo5RaIQ4xzR0TNR6iZMjXITZuLFGeOgsA76MUnY23Nzh20cIhc7FqIYxBTG0U5ilIIwM4o55HCz/jsrv+WczMrKLbWBVrQzKwXZ2ITyQSiLJIrlJodZsh37IHown1syl25lSW1Vpo4+1NSFt4xcg0PZL/Q5JziHfnwigZdBP5W53ygzRZf4scRp9FOMeBV3LUweWaG/KhpNL8nnGo5IJsZEguT8UjkzuOqVWy6zeYcHEg79eU6idJkc1pj6tlKAjaNIIQF1cUgwC7FEeay9fZxS5ediPcsolSjvZMYQUv/ZwS6cvgB0NwqgpYEdADYyhSSqq8dEOvhAB8+NfCyBEM0oj0lycV7jIGaYFGDj5Gj2mNuHECqFMK6TROlzdPC0sprrkm/GEe+xlCq5rNq/2kgVla/gGiEpskiinickk9OR7opZQj5bGoYJ9CHOI1dxqKxioEHBgw0A6BZUPFgoVDklpiqUMeyqXynj+CHtyOEzUoUkycpRSj1kb+FJwurVtlpMiPwFqGd3yUW1JOpsI0iknEKJzH7JHtyAiQEs5mlMVDKaRUI1pYYSbkmUuzvhlNW/s0R1TGVGqqhTCMnbCOWJUvIlyjaWGQQBETzPMExAWxL5PhECXxu3hcze4rHGMsnVI0GTwprx1Q9WSkw6mBgoZPVXyfL4HM47vMlghvBC/fo1M1aWHLmEbdBwD2fvIpUdKmMq1Ovo9VAJ94VvRgjKlsIpySTG8ju2sk4SIATLtClUiCircCnJSJGuGqmi98kWvhkrZON5fOERLkMQnRnCAIkFOCtTuXChAHhfWAoDVMxeml6AeozMPTIFJY8XZOhmP3sF7ygWp65QJDifSOFIc7bAYZhXbpcbxmOEBIu5RrHg+t+SrdMV7Pa6omtYzwFhktrzC4m7cXFPIsEhKrctvvU0COqkx8i4ucYlYXiThTQVCpjHP2vzBCk4J/9lhzBFEMULks83yZIEb8+rjOhbo2sykaySZXEZPCV7zsTLfEM57vrm5AE7FZTNwjKhpLhRMDkXVJKlBOPLhj/hspDDVXNUcaulHUtIIY3rXOY8B5mhuEE3RjjsXMFrEnsQpzLiO76U7vUWfruwCZus7256e3k+hr70EIJ0z4T2llCbOcR3JU+sUD3AHpD9wakyGdZg5T8M8dmQDeeY7JLIXEkVxiIrMnu25EBIEDqxmhJZfyuH+JEPN1hMJHNG4OFgp+AR31C9GGQK1PbZMI4o1J2rSWclk3Vtn3VlOmlChdXNBZ4TAocs3xTUqHMyZl7iisKugxs7l1jLLPp7XXUQxU9Zzx2ZmueyQMhO3lAt+ffwDaBvW9jh/IocxZKeGwd5fMpy5jCWKI/o10wU41nAZq7hkPUtYq1gi6NVL5N8JA4p2ABH7xlw7SSYhXSThe9BhNCNGCZSTCY5FGDHCQQTRkfiiCcCs6yXlS/ZKJQ4/qKyS+jmT8o/GHlOph3TSNc8geagigoqqMIu7BJKdxfF7bdnVfl+7G1Qxp5VCyVR8yCydrOyi4GCReymWvC1K5+RMR7gw92Kd3VuVnqDt4I4QXpmvlbt80fvAwrEacP2TOKYTydEG1oh0xSu061W7ZMu2xEOMEAw04WZXPRx08zOGkmBsI5ma/QbqTaUCQEBWJe7z+SkzkMgxfydwYqhnRa8terDCPTts3CeYTnnKKASGw5c9a0aJzYqKeAk8+npJW79vQa8M1pV6aa5VmAhlgE8RU96EoIJEzVYKeQ2V7lIllD4baClsvqAWBPSOHPfcq/2gIntmodkE7TZtNSbL2Ec1ly3r+lh1DJugIr0Pa5pwpuvj1XLU9FQ/qzpQ9367/O2tNtnU4SShXI8+3P9DFuSig7kC10+c6ovTFuKBOPYogtcDoN9Y9z8a9DMVD7XGdSdoKOv7JtXgkNZwn3dsepKtaC6pUlwOMu44UMgftvfP9Jp6j/riGYW28j3MYl6359XBf5vxzwpgeEMJ0HlIJc3OsFMbvkPUE1OiY0MsLsTQwwxxCqc3tZHV/kD+xo3s8kt9i+PbvCzxumX1rWC5qQc3pXXOf0D2PLoAOv53AhGLQ9gCWvZwF2j2KkBrPGaY2slqSaC/Nj9t/MZazhh7HypndkOMvRvAtTIwSmWczgQtqB5VdRFJsfZysnAmTltP2g8uSkli/N8xOnAvyy4iSBVUkQu6ZzhQFP9aapn2TCOGbWf+/j7z2UeYJy1O0cVlHCHq1zAymN6TH7S/wHzvC6ytGL5ggAAAABJRU5ErkJggg==) center/contain no-repeat;mask:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAABoCAQAAACDbLw2AAAK+UlEQVR42u2caXAUxxXHf9qV0EoYkECABAYJxVDcEHMoHAYJhZhQxIlxbJxUbI5KYle4YlJxOcHGLhwKzBEIkAAhZYejDAmHAw7GBgzhNKKMDBanEKCbS/e1l3aVD+jY6ZmdmV3N6qB4/Wl3p9/0v9/rd3X3wmNq3RQEQBJHA/aGGlw4sVHCXTK5xlccbkqAwR4wAzWFwQQTRiS9GFX7XQW5XOI4e7jTNDCTqGmm5uQ2q+gaaIATmg1gXbvHZgY9ihKUtmK2M/pRBviwlbGFpEcZ4MNWwCK6PDpr0FvbTn8j/GAyR1Sk6x/fsPpmoS296EMfIv3g5OZfLCIjcCpqJEUwmuks47TPkvwbHQKlooGicSzkIOW6Id7npUBI0BZgD2xmCntw6AR5gG7+vSa5GSToSVHMI00XxBJmtuQ1qE4j2K0L5H7aGydBG01Lg9iLWxNiBvGtZQ0qg/xEE2Qpk1qnBOtoPNkaEF283lol+JDasklTVZe3XgnWjStPA+Ka1uEmvFMHvtSA+F5rVdGGosoeDYi/bkywbcdi8IBNRNCDWLoQQQcsmAkiiBqc2CiniGyyyKdC0mcdc1Q4OnmGFPWik3cKNRBaKPEMZSixdCaK9rQljBDMtb+6cGKlgkIKuMd1zpJGQe1vc7nH+175hrCfgTxoXhXtxBTW8T8yKMeloxT1gG/Yx0KG1U/xYtUeJ5vTyHRkGrtJ1wWtobmp5gHn2UAy7QDYq/r8280jwVAmsJtcbDoCMGV3XsFNtpJEGBaNgHxkU/vBIGJ4rxHgGmRpJY/19KUnhSrPpTatippJ4nyjwTWAtJPOK/xA9alXmk5Fg/mN7jRWf6tmFRtVfs/35tSMlmB71qhKw4WDSorIJ5MMMsgkjwLKsFGNW0Pmx8lR+XWOr7tL/jj6zqzkVa81MjvF3OUCR0jhLlW131uIojfjGUkPoogkBJNX/neJ9vpbNrGBVtFoNmL3YhGLSWUDI1T7tyGJbaSQi92rLO2+rkPjVLQra6hQVMsqUllMT518wniRPaRRpQhSzZ+e8a1saPNx7b1NgeKAstlGgoraKctyLJu5qChJtXXaN1BFJzOvkqnwajtfMZPOfpkrC+PZRIZPzmZpoFR0IEdwyvpXcIBkL0F9G3oxhok8SyL96OTlqS5M55TqupO2K/Jswu110HYfSgwvMlQ2xCoOsZSvZRMVwXiGEUkMXQkjCAcFFFBKGac5hkPy7H12kMl8JvKErpH0ozt5xodqSZyVKZKVT3la9uSTLGUnl6jCJenhxkUVqXzI64TJ3NlgtlCqU4azjFfRdiyjTBZ3nGWYcMAhhNkcpEzVDlaTw795uT5TrKM+bFW00PL2D+ONzBhOCPJzk8MkwW52ZgW5VOs6nHCTv9JDeEtvDusKAFOMziZCWECR0LOKN2kjeao7mynWbQ/dlHOQZEFRh3NDBwe70dtnsWyRKd1JYQehA2sp88ncu7FzlimCK5pHlY6+3zFWRSeSKjMvCUKpaS55PqdObqo5RaIQ4xzR0TNR6iZMjXITZuLFGeOgsA76MUnY23Nzh20cIhc7FqIYxBTG0U5ilIIwM4o55HCz/jsrv+WczMrKLbWBVrQzKwXZ2ITyQSiLJIrlJodZsh37IHown1syl25lSW1Vpo4+1NSFt4xcg0PZL/Q5JziHfnwigZdBP5W53ygzRZf4scRp9FOMeBV3LUweWaG/KhpNL8nnGo5IJsZEguT8UjkzuOqVWy6zeYcHEg79eU6idJkc1pj6tlKAjaNIIQF1cUgwC7FEeay9fZxS5ediPcsolSjvZMYQUv/ZwS6cvgB0NwqgpYEdADYyhSSqq8dEOvhAB8+NfCyBEM0oj0lycV7jIGaYFGDj5Gj2mNuHECqFMK6TROlzdPC0sprrkm/GEe+xlCq5rNq/2kgVla/gGiEpskiinickk9OR7opZQj5bGoYJ9CHOI1dxqKxioEHBgw0A6BZUPFgoVDklpiqUMeyqXynj+CHtyOEzUoUkycpRSj1kb+FJwurVtlpMiPwFqGd3yUW1JOpsI0iknEKJzH7JHtyAiQEs5mlMVDKaRUI1pYYSbkmUuzvhlNW/s0R1TGVGqqhTCMnbCOWJUvIlyjaWGQQBETzPMExAWxL5PhECXxu3hcze4rHGMsnVI0GTwprx1Q9WSkw6mBgoZPVXyfL4HM47vMlghvBC/fo1M1aWHLmEbdBwD2fvIpUdKmMq1Ovo9VAJ94VvRgjKlsIpySTG8ju2sk4SIATLtClUiCircCnJSJGuGqmi98kWvhkrZON5fOERLkMQnRnCAIkFOCtTuXChAHhfWAoDVMxeml6AeozMPTIFJY8XZOhmP3sF7ygWp65QJDifSOFIc7bAYZhXbpcbxmOEBIu5RrHg+t+SrdMV7Pa6omtYzwFhktrzC4m7cXFPIsEhKrctvvU0COqkx8i4ucYlYXiThTQVCpjHP2vzBCk4J/9lhzBFEMULks83yZIEb8+rjOhbo2sykaySZXEZPCV7zsTLfEM57vrm5AE7FZTNwjKhpLhRMDkXVJKlBOPLhj/hspDDVXNUcaulHUtIIY3rXOY8B5mhuEE3RjjsXMFrEnsQpzLiO76U7vUWfruwCZus7256e3k+hr70EIJ0z4T2llCbOcR3JU+sUD3AHpD9wakyGdZg5T8M8dmQDeeY7JLIXEkVxiIrMnu25EBIEDqxmhJZfyuH+JEPN1hMJHNG4OFgp+AR31C9GGQK1PbZMI4o1J2rSWclk3Vtn3VlOmlChdXNBZ4TAocs3xTUqHMyZl7iisKugxs7l1jLLPp7XXUQxU9Zzx2ZmueyQMhO3lAt+ffwDaBvW9jh/IocxZKeGwd5fMpy5jCWKI/o10wU41nAZq7hkPUtYq1gi6NVL5N8JA4p2ABH7xlw7SSYhXSThe9BhNCNGCZSTCY5FGDHCQQTRkfiiCcCs6yXlS/ZKJQ4/qKyS+jmT8o/GHlOph3TSNc8geagigoqqMIu7BJKdxfF7bdnVfl+7G1Qxp5VCyVR8yCydrOyi4GCReymWvC1K5+RMR7gw92Kd3VuVnqDt4I4QXpmvlbt80fvAwrEacP2TOKYTydEG1oh0xSu061W7ZMu2xEOMEAw04WZXPRx08zOGkmBsI5ma/QbqTaUCQEBWJe7z+SkzkMgxfydwYqhnRa8terDCPTts3CeYTnnKKASGw5c9a0aJzYqKeAk8+npJW79vQa8M1pV6aa5VmAhlgE8RU96EoIJEzVYKeQ2V7lIllD4baClsvqAWBPSOHPfcq/2gIntmodkE7TZtNSbL2Ec1ly3r+lh1DJugIr0Pa5pwpuvj1XLU9FQ/qzpQ9367/O2tNtnU4SShXI8+3P9DFuSig7kC10+c6ovTFuKBOPYogtcDoN9Y9z8a9DMVD7XGdSdoKOv7JtXgkNZwn3dsepKtaC6pUlwOMu44UMgftvfP9Jp6j/riGYW28j3MYl6359XBf5vxzwpgeEMJ0HlIJc3OsFMbvkPUE1OiY0MsLsTQwwxxCqc3tZHV/kD+xo3s8kt9i+PbvCzxumX1rWC5qQc3pXXOf0D2PLoAOv53AhGLQ9gCWvZwF2j2KkBrPGaY2slqSaC/Nj9t/MZazhh7HypndkOMvRvAtTIwSmWczgQtqB5VdRFJsfZysnAmTltP2g8uSkli/N8xOnAvyy4iSBVUkQu6ZzhQFP9aapn2TCOGbWf+/j7z2UeYJy1O0cVlHCHq1zAymN6TH7S/wHzvC6ytGL5ggAAAABJRU5ErkJggg==) center/contain no-repeat;opacity:.9;pointer-events:none}.v3 .yrv,.v3 .bag,.v3 .bag:disabled{background:#134A70;color:#FFFFFF!important;position:relative;opacity:1}.v3 .yrv{border:calc(var(--u)*1.5) solid #C5DCEB}.v3 .yrv:hover,.v3 .bag.ok:hover{background:#134A70;color:white}.v3:not(.pt) .m-home .ovm{left:calc(var(--u)*18.7);top:calc(var(--u)*96.8);height:calc(var(--u)*421.4)}.v3:not(.pt) .m-home .ovt{left:calc(var(--u)*37.3);top:calc(var(--u)*35.2)}.v3:not(.pt) .m-home .heroPhoto{width:calc(var(--u)*633);height:calc(var(--u)*421.4)}.v3:not(.pt) .m-home .rt{top:calc(var(--u)*96);height:calc(var(--u)*839)}.v3:not(.pt) .m-home .ysh{height:calc(var(--u)*104)}.v3:not(.pt) .m-home .ysh h2{margin-top:calc(var(--u)*0)}.v3.pt .ysh::after{width:calc(var(--u)*45);height:calc(var(--u)*42);right:calc(var(--u)*17)}.v3:not(.pt) .st:has(.m-home) .rt{top:calc(var(--u)*96);height:calc(var(--u)*839)}.v3:not(.pt) .st:has(.m-home) .ysh{height:calc(var(--u)*104)}.v3 .yrv{box-shadow:0 0 0 calc(var(--u)*.12) #C5DCEB}.lvf .lfh{margin:0;font-size:calc(var(--u)*14.5);font-weight:600;color:#34617F}.lvf .lff{margin:0;font-size:calc(var(--u)*12.5);color:#34617F}.lvf .lfc{list-style:none;margin:0;padding:0;display:grid;gap:calc(var(--u)*10);flex:1;min-height:0;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column}.lvf .lfc li{margin:0;background:#FFFFFF;border:calc(var(--u)*1) solid #C5DCEB;border-radius:calc(var(--u)*12);padding:calc(var(--u)*10) calc(var(--u)*12);display:flex;flex-direction:column;justify-content:center;gap:calc(var(--u)*4);color:#134A70;text-align:left;min-width:0}.lvf .lfc li.on{background:#134A70;border-color:#134A70;color:#FFFFFF}.lvf .lfc b{font-size:calc(var(--u)*16);font-weight:600;line-height:1.2;color:inherit}.lvf .lfc strong{font-size:calc(var(--u)*27);font-weight:600;line-height:1.1;color:inherit}.lvf .lfc small{font-size:calc(var(--u)*13.5);line-height:1.3;color:inherit}.lvf .lfn{font-style:normal;font-size:calc(var(--u)*14);font-weight:600;color:#34617F}.lvf .lfd{display:flex;gap:calc(var(--u)*5)}.lvf .lfd s{display:block;width:calc(var(--u)*9);height:calc(var(--u)*9);border-radius:50%;background:#076DA6}.lvf .lfc.im li{padding:0 0 calc(var(--u)*9);overflow:hidden;justify-content:flex-start;gap:calc(var(--u)*7)}.lvf .lfc.im img{display:block;width:100%;flex:1;min-height:0;object-fit:cover}.lvf .lfc.im b{font-size:calc(var(--u)*13);padding:0 calc(var(--u)*9)}.lvf .lfb{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;justify-content:center;gap:calc(var(--u)*11);flex:1}.lvf .lfb li{margin:0;padding:0;display:grid;grid-template-columns:calc(var(--u)*118) minmax(0,1fr) calc(var(--u)*118);align-items:center;gap:calc(var(--u)*12);color:#134A70}.lvf .lfb b{font-size:calc(var(--u)*15);font-weight:600}.lvf .lfb em{font-style:normal;font-size:calc(var(--u)*16);font-weight:600}.lvf .lfb .tr{display:flex;height:calc(var(--u)*22);border-radius:calc(var(--u)*7);background:#FFFFFF;overflow:hidden;box-shadow:inset 0 0 0 calc(var(--u)*1) #C5DCEB}.lvf .lfb .tr i{display:block;height:100%;background:#076DA6}.lvf .lfb li.on .tr i{background:#134A70}.lvf .lfb .tr i.co{width:8%;background:repeating-linear-gradient(135deg,#134A70 0 calc(var(--u)*3),#076DA6 calc(var(--u)*3) calc(var(--u)*6))}.lvf .lft{border-collapse:separate;border-spacing:0;width:100%;margin:0;flex:1;font-size:calc(var(--u)*14.5);color:#134A70;background:#FFFFFF;border:calc(var(--u)*1) solid #C5DCEB;border-radius:calc(var(--u)*12);overflow:hidden}.lvf .lft th,.lvf .lft td{text-align:left;padding:calc(var(--u)*5) calc(var(--u)*11);border:0;border-top:calc(var(--u)*1) solid #C5DCEB;vertical-align:middle;line-height:1.2;font-weight:400;background:transparent;color:#134A70}.lvf .lft tbody th{font-weight:600}.lvf .lft thead th{border-top:0;background:#134A70;color:#FFFFFF;font-weight:600}.lvf .lft.c3 td:nth-child(2){background:#F4F9FD;font-weight:600}.v3 .ovm{background:#DCECF7}.v3 .ott span:first-child{color:#134A70;letter-spacing:.005em}.v3 .ott span+span{color:#34617F;margin-top:calc(var(--u)*2)}.v3 .ovt .otx{margin-top:calc(var(--u)*16)}.v3 .ovm .oac{margin-top:calc(var(--u)*20);gap:calc(var(--u)*12)}.v3 .oac.nr .fb.dk{padding:0 calc(var(--u)*18);font-size:calc(var(--u)*16)}.v3 .oac .fb.ed .ec{background:#34617F;color:#fff}.v3 .oband{background:#134A70}.v3 .ob.o0 b{font-size:calc(var(--u)*20)}.v3 .ob.o0 small{font-size:calc(var(--u)*14)}.v3 .heroPhoto{position:relative;overflow:hidden;border-radius:0 calc(var(--u)*12) calc(var(--u)*12) 0}.v3 .heroPhoto img{object-position:52% 60%}.v3 .ysh,.v3.pt .ysh.lt{background:#134A70}.v3 .rt{background:#FFFFFF}.v3 .rt .yph{background:#FFFFFF}.v3 .rt .yph img{object-position:50% 50%}.v3 .rt .yrv:hover,.v3 .rt .bag.ok:hover,.v3 .fb.dk:hover{background:#34617F}.v3 .rt .bag:disabled{background:#4F7691;color:#FFFFFF!important}.v3 .olow{background:#FFFFFF}.v3 .nav .nv.on::after,.v3 .otab.on::after{background:#076DA6}.v3 .oim{background:#F4F9FD;border-radius:calc(var(--u)*12);overflow:hidden}.v3 .oim img{object-fit:cover;object-position:50% 72%}.v3 .oim img[src*=\"depths\"],.v3 .oim img[alt^=\"Drawing\"]{object-fit:contain;object-position:50% 50%}.v3 .oim img[alt^=\"The Ambient cover\"]{object-position:50% 38%}.v3 .lv{background:#FFFFFF}.v3 .lv .lvb s{background:#DCECF7}.v3 .fig.clip,.v3 .oim.fig.clip{background:#134A70}.fig .lb.ctr{transform:translateX(-50%);text-align:center}.fig .lb{color:#134A70}.fig .lb.w{color:#FFFFFF}.v3 .fig .mk{width:calc(var(--u)*34);border-radius:50%;background:#134A70;color:#FFFFFF;border:calc(var(--u)*2) solid #FFFFFF}.v3 .fig .mk.hi,.v3 .fig .mk:hover{background:#076DA6}.v3 .fig.lvf{display:flex;flex-direction:column;justify-content:center;gap:calc(var(--u)*9);padding:calc(var(--u)*14) calc(var(--u)*16);box-sizing:border-box;background:#F4F9FD;border-radius:calc(var(--u)*14)}.v3 .fig.lvf .lft{height:0;min-height:calc(var(--u)*100)}.v3 .fig.lvf.big{padding:calc(var(--u)*34) calc(var(--u)*40);gap:calc(var(--u)*22)}.v3 .fig.lvf.big .lft{font-size:calc(var(--u)*24);border-radius:calc(var(--u)*16)}.v3 .fig.lvf.big .lft th,.v3 .fig.lvf.big .lft td{padding:calc(var(--u)*16) calc(var(--u)*24);line-height:1.25}.v3 .fig.lvf.big .lff{font-size:calc(var(--u)*18)}.v3 .m-study .sfig{overflow:hidden}.v3 .m-study .sf.wide{border-radius:calc(var(--u)*14);overflow:hidden}.m-step .dpx{display:block;margin-top:calc(var(--u)*6)}.m-step .sth .how{margin:0;align-self:center}.dpg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:calc(var(--u)*14);align-items:stretch}.lv.dpc{display:flex;flex-direction:column;align-items:stretch;gap:calc(var(--u)*5);padding:calc(var(--u)*10) calc(var(--u)*11) calc(var(--u)*14);text-align:left;border-radius:calc(var(--u)*16);font-size:calc(var(--u)*15)}.dpc .dpa{display:block;border-radius:calc(var(--u)*10);overflow:hidden;background:#F4F9FD;margin-bottom:calc(var(--u)*6);aspect-ratio:1100/745}.dpc .dpa img{display:block;width:100%;height:100%;object-fit:cover}.dpc .dph{display:grid;grid-template-columns:minmax(0,1fr) calc(var(--u)*22);align-items:center;column-gap:calc(var(--u)*8)}.dpc .dph b{font-size:calc(var(--u)*26);line-height:1.1;font-weight:600}.dpc .dph .rd{width:calc(var(--u)*20);height:calc(var(--u)*20);border-radius:50%;border:calc(var(--u)*2) solid #C5DCEB;display:flex;align-items:center;justify-content:center;background:#fff;box-sizing:border-box}.dpc .dph .rd svg{width:calc(var(--u)*18);height:calc(var(--u)*18);color:#134A70}.dpc .dpk{font-size:calc(var(--u)*16.5);line-height:1.25;font-weight:600}.dpc .dpy{font-size:calc(var(--u)*14.5);line-height:1.3;color:#34617F}.dpc .dpn{font-size:calc(var(--u)*14.5);line-height:1.3;color:#34617F}.dpc .dpp{margin-top:auto;padding-top:calc(var(--u)*8);font-size:calc(var(--u)*16);font-weight:600}.lv.dpc.on,.lv.dpc.on:hover{background:#134A70;color:#fff;border-color:#134A70;transform:none}.lv.dpc.on :is(b,span){color:#fff!important}.lv.dpc.on .dph .rd{background:#fff;border-color:#fff}.lv.dpc.on .dph .rd svg{color:#134A70}.k-depth .dn{margin-top:calc(var(--u)*22)}.k-firmness .fc.n4{grid-template-columns:repeat(4,minmax(0,1fr))}.k-firmness .lv.lf{min-height:calc(var(--u)*250);padding:calc(var(--u)*48) calc(var(--u)*18) calc(var(--u)*18);gap:calc(var(--u)*11)}.k-firmness .lv.lf .sh2{font-size:calc(var(--u)*18);color:#34617F}.k-firmness .lv.lf .rg{font-size:calc(var(--u)*15.5)}.k-firmness .lv.lf.on .sh2{color:#fff}.hold{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:calc(var(--u)*30);align-items:center;margin-top:calc(var(--u)*26);padding:calc(var(--u)*20) calc(var(--u)*26);border-radius:calc(var(--u)*16);background:#F4F9FD;border:calc(var(--u)*1) solid #C5DCEB}.hold h2{font-size:calc(var(--u)*21);font-weight:600}.hold p{font-size:calc(var(--u)*18);line-height:1.35;margin-top:calc(var(--u)*6)}.hold .hb{display:flex;flex-direction:column;gap:calc(var(--u)*10)}.hold .hb .fb{min-width:calc(var(--u)*230)}.fi .fml{display:flex;gap:calc(var(--u)*18);margin-top:calc(var(--u)*8);flex-wrap:wrap}.fi .fml .lk{font-size:calc(var(--u)*17);font-weight:600;color:#34617F;display:inline-flex;align-items:center;gap:calc(var(--u)*6)}.fi .fml .lk svg{width:calc(var(--u)*13);height:calc(var(--u)*13)}.v3 .m-fit .fitf{border-radius:calc(var(--u)*14);overflow:hidden}.pt .dpg{grid-template-columns:repeat(4,minmax(0,1fr));gap:calc(var(--u)*10)}.pt .lv.dpc{padding:calc(var(--u)*8) calc(var(--u)*9) calc(var(--u)*12)}.pt .dpc .dph b{font-size:calc(var(--u)*23)}.pt .k-firmness .fc.n4{grid-template-columns:repeat(4,minmax(0,1fr));gap:calc(var(--u)*10)}.pt .k-firmness .lv.lf{min-height:calc(var(--u)*230);padding:calc(var(--u)*36) calc(var(--u)*12) calc(var(--u)*14);gap:calc(var(--u)*9)}.pt .hold{margin-top:calc(var(--u)*16);padding:calc(var(--u)*14) calc(var(--u)*22)}.pt .m-study .six li{padding-top:calc(var(--u)*10);padding-bottom:calc(var(--u)*10)}.v3 .fig.wide>img{object-fit:cover}.fi .fml{margin-top:calc(var(--u)*4)}.v3 .m-fit .fi section:not(.alt){padding-bottom:0}.v3 .lvf .lfc.n3 b{font-size:calc(var(--u)*19)}.v3 .lvf .lfc.n3 small{font-size:calc(var(--u)*15.5)}.v3 .lvf .lfc.n4 b{font-size:calc(var(--u)*17)}.v3 .lvf .lfc.n4.im b{font-size:calc(var(--u)*14)}.v3 .lvf .lfc small{font-size:calc(var(--u)*14.5)}.v3.pt .vw{gap:calc(var(--u)*10)}.v3 .sthd .kk,.v3 .m-study .kk,.v3 .kk{color:#34617F}.v3 .lvf .lfc.n4 strong{font-size:calc(var(--u)*16.5)}.k-firmness .inp{margin-bottom:calc(var(--u)*12)}.k-firmness .hold{margin-top:calc(var(--u)*16);padding:calc(var(--u)*14) calc(var(--u)*26)}.k-firmness .lv.lf{min-height:calc(var(--u)*222);padding-top:calc(var(--u)*42)}.k-firmness .lv.lf .rg{font-size:calc(var(--u)*18);font-weight:600}.pt .k-firmness .lv.lf{min-height:calc(var(--u)*205)}.v3 .k-firmness .lv.lf.on .tag.on,.v3 .k-firmness .lv.lf.on .tag.on *{background:#FFFFFF;color:#134A70!important}.v3 .k-firmness .lv.lf.on .tag.on svg{background:none}.v3 .otabs{width:calc(var(--u)*690)}.v3 .otab{flex:1 1 auto;font-size:calc(var(--u)*17.5);padding:0 calc(var(--u)*6)}.v3 .omode{left:calc(var(--u)*790);width:calc(var(--u)*300)}.v3 .om{font-size:calc(var(--u)*17.5)}.v3 .fig.clip[data-clip=\"zones\"]>img.fp,.v3 .fig.clip[data-clip=\"zones\"] video{object-position:50% 100%}.v3 .fig.clip[data-clip=\"zones\"] .fcap{display:none}.v3 .fig.clip.ct{background:#000}.v3 .fig.clip[data-clip=\"durability\"] .fcap{display:none}.v3 .fig.clip[data-clip=\"durability\"]>img.fp,.v3 .fig.clip[data-clip=\"durability\"] video{object-position:50% 0}.v3 svg.duo{display:block;width:100%;height:100%;flex:none;font-family:inherit}.duo text{font-family:inherit}.duo.sw .bd0{animation:dxa .55s cubic-bezier(.3,.7,.2,1)}.duo.sw .bd1{animation:dxb .55s cubic-bezier(.3,.7,.2,1)}@keyframes dxa{from{transform:translateX(var(--hw))}}@keyframes dxb{from{transform:translateX(calc(var(--hw)*-1))}}@media (prefers-reduced-motion:reduce){.duo.sw .bd0,.duo.sw .bd1{animation:none}}.v3 .fig.dbx{display:grid;grid-auto-flow:column;grid-template-rows:minmax(0,1fr);grid-auto-columns:minmax(0,1fr);gap:calc(var(--u)*18);padding:calc(var(--u)*12) calc(var(--u)*18);box-sizing:border-box;background:#F4F9FD;border-radius:calc(var(--u)*14);align-items:center;overflow:hidden}.v3 .fig.dbx figure{margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*10);min-width:0;height:100%}.v3 .fig.dbx svg.duo{height:auto;max-height:100%;min-height:0;flex:0 1 auto}.v3 .fig.dbx figcaption{text-align:center;color:#134A70;line-height:1.25}.v3 .fig.dbx figcaption b{display:block;font-size:calc(var(--u)*16);font-weight:600}.v3 .fig.dbx figcaption small{display:block;font-size:calc(var(--u)*14);color:#34617F}.v3 .fig.dbx .dft{grid-row:2;margin:0;display:grid;grid-template-columns:1fr 1fr;text-align:center;font-size:calc(var(--u)*15);color:#34617F}.v3 .fig.dbx.one svg.duo{height:100%}.v3 .fig.dbx.big{padding:calc(var(--u)*26) calc(var(--u)*34);gap:calc(var(--u)*34)}.v3 .fig.dbx.big figcaption b{font-size:calc(var(--u)*26)}.v3 .fig.dbx.big figcaption small{font-size:calc(var(--u)*19)}.v3 .fig.dbx.col{grid-auto-flow:row;grid-template-rows:none;grid-auto-columns:auto;grid-auto-rows:minmax(0,1fr);gap:calc(var(--u)*10)}.v3 .fig.dbx.col figure{flex-direction:row;gap:calc(var(--u)*34);justify-content:flex-start}.v3 .fig.dbx.col svg.duo{width:calc(var(--u)*540);flex:none}.v3 .fig.dbx.col figcaption{text-align:left}.v3 .oim.dbx{background:#EAF4FB;padding:calc(var(--u)*12) calc(var(--u)*10)}.k-pair .pp{display:grid;grid-template-columns:minmax(0,1fr) calc(var(--u)*330) minmax(0,1fr);gap:calc(var(--u)*22);height:calc(var(--u)*478)}.ps{display:flex;flex-direction:column;gap:calc(var(--u)*12);padding:calc(var(--u)*16) calc(var(--u)*18);border-radius:calc(var(--u)*16);background:#F4F9FD;border:calc(var(--u)*1) solid #C5DCEB;min-width:0}.psh{display:flex;justify-content:space-between;align-items:baseline}.psh h2{font-size:calc(var(--u)*22);font-weight:600;margin:0}.psh span{font-size:calc(var(--u)*15);color:#34617F}.pfg{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*8)}.pfb{display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*9);height:calc(var(--u)*62);border-radius:calc(var(--u)*12);border:calc(var(--u)*1.5) solid #C5DCEB;background:#fff;font-size:calc(var(--u)*17);font-weight:600;color:#34617F}.v3 .pfb svg.mb{height:calc(var(--u)*50);width:auto}.pfb.on{border-color:#134A70;color:#134A70;box-shadow:inset 0 0 0 calc(var(--u)*1) #134A70}.pis{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*10)}.pis.st{grid-template-columns:1fr 1fr 1.15fr}.pin{display:block;min-width:0}.pin>span{display:block;font-size:calc(var(--u)*15);font-weight:600;margin-bottom:calc(var(--u)*4);color:#134A70}.pin i{display:flex;align-items:center;font-style:normal;height:calc(var(--u)*48);border:calc(var(--u)*1.5) solid #076DA6;border-radius:calc(var(--u)*10);background:#fff;padding:0 calc(var(--u)*10)}.pin input{flex:1;width:100%;min-width:0;border:0;outline:0;background:none;font:inherit;font-size:calc(var(--u)*21);font-weight:600;color:#134A70;padding:0;height:100%}.pin em{font-style:normal;font-size:calc(var(--u)*15);color:#34617F;margin-left:calc(var(--u)*4)}.pin i:focus-within{border-color:#134A70;box-shadow:0 0 0 calc(var(--u)*2) #134A70}.pgs{display:grid;gap:calc(var(--u)*8);margin-top:auto}.pg{display:grid;grid-template-columns:calc(var(--u)*22) auto minmax(0,1fr);align-items:center;gap:calc(var(--u)*10);height:calc(var(--u)*58);padding:0 calc(var(--u)*14);border-radius:calc(var(--u)*12);border:calc(var(--u)*1.5) solid #C5DCEB;background:#fff;text-align:left;color:#134A70}.pg b{font-size:calc(var(--u)*18);font-weight:600;white-space:nowrap}.pg span{font-size:calc(var(--u)*15);text-align:right;color:#34617F;white-space:nowrap}.pg.rc{border-color:#076DA6;border-style:dashed}.pg.rc span{font-weight:600;color:#134A70}.pg.on{border:calc(var(--u)*1.5) solid #134A70;box-shadow:inset 0 0 0 calc(var(--u)*1.5) #134A70;background:#DCECF7}.pfb:hover,.pg:hover,.psw:hover,.pu:hover{border-color:#134A70}.gsw,.g2 s{display:block;border-radius:calc(var(--u)*5);width:calc(var(--u)*20);height:calc(var(--u)*20);border:calc(var(--u)*1) solid #076DA6;box-sizing:border-box}.g0{background:#DDEFFA}.g1{background:#A3D2EF}.gsw.g2,.g2 s.g2{background:#5BA5D6}.pbd{display:flex;flex-direction:column;gap:calc(var(--u)*10);min-width:0;min-height:0}.v3 .pbd>svg.duo{flex:1;min-height:0;height:0}.pbt{display:flex;justify-content:space-between;gap:calc(var(--u)*8)}.psw,.pu{height:calc(var(--u)*40);border-radius:calc(var(--u)*10);border:calc(var(--u)*1.5) solid #C5DCEB;background:#fff;font-size:calc(var(--u)*16);font-weight:600;color:#134A70;padding:0 calc(var(--u)*14);display:flex;align-items:center;gap:calc(var(--u)*8)}.v3 .psw svg{width:calc(var(--u)*20);height:calc(var(--u)*20)}.punit{display:flex}.pu{border-radius:calc(var(--u)*10) 0 0 calc(var(--u)*10);padding:0 calc(var(--u)*13)}.pu+.pu{border-radius:0 calc(var(--u)*10) calc(var(--u)*10) 0;border-left:0}.pu.on{background:#134A70;color:#fff;border-color:#134A70}.pm{display:flex;justify-content:space-between;align-items:center;gap:calc(var(--u)*24);margin-top:calc(var(--u)*14);min-height:calc(var(--u)*62)}.pm h2{font-size:calc(var(--u)*22);font-weight:600;margin:0}.pm p{font-size:calc(var(--u)*17);line-height:1.35;margin:calc(var(--u)*3) 0 0;color:#34617F}.pmb{display:flex;gap:calc(var(--u)*10);flex:none}.p3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(var(--u)*12);margin-top:calc(var(--u)*12)}.lv.p1c{display:grid;grid-template-columns:calc(var(--u)*44) minmax(0,1fr) auto;align-items:center;gap:calc(var(--u)*12);height:calc(var(--u)*76);min-height:0;padding:0 calc(var(--u)*14);border-radius:calc(var(--u)*14);text-align:left;position:relative}.p1c .g2{display:flex;background:none;border:0;width:auto;height:auto}.p1c .g2 s{width:calc(var(--u)*22);height:calc(var(--u)*34);border-radius:calc(var(--u)*5) 0 0 calc(var(--u)*5)}.p1c .g2 s+s{border-radius:0 calc(var(--u)*5) calc(var(--u)*5) 0;border-left:0}.p1c b{display:block;font-size:calc(var(--u)*18);font-weight:600;line-height:1.2}.p1c small{display:block;font-size:calc(var(--u)*13.5);color:#34617F;line-height:1.25;margin-top:calc(var(--u)*2)}.p1c .pr{font-size:calc(var(--u)*15);font-weight:600;white-space:nowrap}.p1c.rc{border:calc(var(--u)*1.5) dashed #076DA6}.lv.p1c.on,.lv.p1c.on:hover{background:#DCECF7;color:#134A70;border:calc(var(--u)*1.5) solid #134A70;box-shadow:inset 0 0 0 calc(var(--u)*1.5) #134A70;transform:none}.lv.p1c.on :is(b,small,span){color:#134A70!important}.v3 .p1c>svg{position:absolute;right:calc(var(--u)*-7);top:calc(var(--u)*-7);width:calc(var(--u)*24);height:calc(var(--u)*24);color:#134A70}.szw{display:grid;grid-template-columns:minmax(0,1fr) calc(var(--u)*330);gap:calc(var(--u)*26)}.szl .sz{grid-template-columns:repeat(3,minmax(0,1fr))}.szl .zt small{display:block;font-size:calc(var(--u)*14.5);font-weight:400;color:inherit}.szf{display:flex;flex-direction:column;gap:calc(var(--u)*12);background:#F4F9FD;border-radius:calc(var(--u)*16);padding:calc(var(--u)*18)}.v3 .szf svg.duo{height:calc(var(--u)*430)}.szf p{font-size:calc(var(--u)*17);line-height:1.4;margin:0;color:#134A70}.dpg.n2{grid-template-columns:repeat(2,minmax(0,1fr))}.dpg.n3{grid-template-columns:repeat(3,minmax(0,1fr))}.dpg .dpa{aspect-ratio:auto;padding:calc(var(--u)*16) calc(var(--u)*12);background:#F4F9FD}.v3 .dpg.n2 .dpa svg.duo{height:calc(var(--u)*235)}.v3 .dpg.n3 .dpa svg.duo{height:calc(var(--u)*165)}.lv.dpc.on,.lv.dpc.on:hover{background:#DCECF7;color:#134A70;border:calc(var(--u)*1.5) solid #134A70;box-shadow:inset 0 0 0 calc(var(--u)*1.5) #134A70}.lv.dpc.on :is(b,span){color:#134A70!important}.dpc .dph .rd{border-color:#076DA6}.k-finish .dn{margin-top:calc(var(--u)*22)}.v3 .yp .lk{display:inline;font-size:inherit;text-decoration:underline;color:inherit}.v3:not(.pt) .yr{height:calc(var(--u)*65)}.v3:not(.pt) .yph{height:calc(var(--u)*148);margin-top:calc(var(--u)*14)}.v3:not(.pt).k-q .yr{height:calc(var(--u)*58)}.v3:not(.pt).k-q .yph{height:calc(var(--u)*150)}.v3:not(.pt) .ys{margin-top:calc(var(--u)*6)}.v3:not(.pt).k-q .ys{margin-top:calc(var(--u)*16)}.v3:not(.pt) .ygl{margin-top:calc(var(--u)*8)}.v3 .rt .yph{background:#DDEBF5}.v3 .rt .yph img{object-position:50% 50%}.v3:not(.pt) .yp{margin-top:calc(var(--u)*10)}.v3 .szl .sz{grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:calc(var(--u)*84);gap:calc(var(--u)*11) calc(var(--u)*12)}.v3 .szl .zt{display:grid;grid-template-columns:calc(var(--u)*22) minmax(0,1fr);column-gap:calc(var(--u)*11);align-content:center;padding:0 calc(var(--u)*12);text-align:left}.v3 .szl .zt>*{grid-column:2}.v3 .szl .zt .rd{grid-column:1;grid-row:1/4;align-self:center;border-color:#076DA6}.v3 .szl .zt.cu{grid-template-columns:minmax(0,1fr)}.v3 .szl .zt.cu>*{grid-column:1}.szl .zt span{font-size:calc(var(--u)*15.5);line-height:1.2;color:#34617F}.szl .zt b{font-size:calc(var(--u)*19);line-height:1.25}.szl .zt small{font-size:calc(var(--u)*14);line-height:1.2;color:#34617F}.v3 .zt.on,.v3 .zt.on:hover,.v3 .cv .cc.on,.v3 .cv .cc.on:hover{background:#DCECF7;border:calc(var(--u)*1.5) solid #134A70;box-shadow:inset 0 0 0 calc(var(--u)*1.5) #134A70}.v3 .zt.on :is(b,span,small),.v3 .cv .cc.on :is(b,span,em,small){color:#134A70!important}.v3.dsel .zt.on .rd{background:none;border:0}.v3.dsel .zt.on .rd svg{color:#134A70}.v3.dsel .zt.on .rd svg path{stroke:#fff}.v3 .cv .cc.on>svg{color:#134A70}.v3 .szl .how{margin:calc(var(--u)*6) 0 calc(var(--u)*10)}.v3 .szl .s2 span{font-weight:400}.v3 .m-step .sbody.k-pair{top:calc(var(--u)*184);height:calc(var(--u)*660)}.k-pair .pp{height:calc(var(--u)*470)}.p1c small{font-size:calc(var(--u)*15)}.v3 .pin input:focus-visible,.v3 .pin input:focus{outline:0;box-shadow:none}.v3 .szl .zt{row-gap:0}.v3 .m-review .rv{top:calc(var(--u)*200);gap:calc(var(--u)*13)}.v3 .m-review .rs{top:calc(var(--u)*722)}.v3 .rv .rr{height:calc(var(--u)*84);box-sizing:border-box}.v3:not(.pt) .yp .p2{line-height:1.2}.v3:not(.pt) .yp{min-height:calc(var(--u)*74);margin-top:calc(var(--u)*8)}.v3:not(.pt) .yp+*{margin-top:calc(var(--u)*6)}.v3:not(.pt) .yph{height:calc(var(--u)*136)}.dpg .dpn{font-size:calc(var(--u)*17)}.dpg .dpk{font-size:calc(var(--u)*17)}.v3 .fig.dbx:has(.dft){grid-template-rows:minmax(0,1fr) auto}.v3 .fig.dbx.big.n1:not(.one) svg.duo{height:100%}.v3 .m-fit .fi{gap:calc(var(--u)*18);top:calc(var(--u)*246)}.v3 .m-fit .fi section{font-size:calc(var(--u)*19)}.v3 .m-fit .fi h2{margin-bottom:calc(var(--u)*4)}.fml{margin-top:calc(var(--u)*4)}.fml .lk{padding-left:0;margin-right:calc(var(--u)*18)}.v3 .m-fit .fi section.alt{top:calc(var(--u)*410);padding:calc(var(--u)*16) calc(var(--u)*24)}.v3.pt .yr,.pt .yr{height:calc(var(--u)*66)}.v3.pt .yr .tx b{font-size:calc(var(--u)*17.5);white-space:nowrap}.v3.pt .yr .tx span{font-size:calc(var(--u)*15)}.v3.pt .yr{gap:calc(var(--u)*8)}.v3.pt .yr .nu{width:calc(var(--u)*26);font-size:calc(var(--u)*17)}.v3.pt .yr:last-child{border-bottom:0}.v3 .gg:not(.dg) .gt{height:calc(var(--u)*226)}.v3 .gg:not(.dg) .gt .im{height:calc(var(--u)*176)}.v3 .gg:not(.dg) .gt img{border-radius:calc(var(--u)*8)}.v3 .m-gal .gg:not(.dg){grid-auto-rows:calc(var(--u)*226);gap:calc(var(--u)*8) calc(var(--u)*14)}.v3 .ovm{background:#EAF4FB}.v3 .ovm .kk{color:#076DA6;letter-spacing:.09em}.v3 .ovm .otx b{color:#076DA6}.v3 .ovm .oac .fb.ed{background:#076DA6;color:#FFFFFF;border-color:#076DA6;box-shadow:none}.v3 .ovm .oac .fb.ed .ec{background:#FFFFFF;color:#076DA6}.v3 .oband{background:#076DA6}.v3 .oband .ob svg{color:#FFFFFF}.v3 .rt .yr .nu{color:#076DA6}.v3 .oim.dbx,.v3 .fig.dbx{background:#EAF4FB}.v3 .bag:not(:disabled){background:#076DA6}.v3 .rt .bag.ok:hover{background:#065E90}.ntl{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.v3 svg.ntl{width:100%;height:100%}.ntl path{fill:none;stroke:#076DA6;stroke-width:1.6;vector-effect:non-scaling-stroke}.ntl circle{fill:#076DA6;stroke:#FFFFFF;stroke-width:1.2}.v3 .nt{position:absolute;z-index:1;max-width:44%;width:max-content;text-align:left;color:#134A70;line-height:1.18;padding:calc(var(--u)*4) calc(var(--u)*9);border-radius:calc(var(--u)*7);background:rgba(255,255,255,.93);pointer-events:none;font-size:calc(var(--u)*15);font-weight:400}.v3 .nt b{display:block;font-weight:600;font-size:calc(var(--u)*15.5);color:#134A70}.v3 .nt small{display:block;font-size:calc(var(--u)*13.5);color:#34617F}.v3 .nt.c{transform:translateX(-50%);text-align:center}.v3 .nt.r{text-align:right}.v3 .nt.up{transform:translateY(-100%)}.v3 .nt.c.up{transform:translate(-50%,-100%)}.v3 .heroPhoto .nt b{font-size:calc(var(--u)*18)}.v3 .heroPhoto .nt small{font-size:calc(var(--u)*15)}.v3 .fig{position:relative}.v3 .cc:has(.lead) .qf{top:calc(var(--u)*133);height:calc(var(--u)*312)}.v3 .cc:has(.lead) .fig{width:calc(var(--u)*690)!important;height:calc(var(--u)*305)!important}.v3 .cc:has(.lead) .row{top:calc(var(--u)*458)}.v3 .cc:has(.lead) .lead{top:calc(var(--u)*526)}.v3 .cc:has(.lead) .nt b{font-size:calc(var(--u)*18)}.v3 .cc:has(.lead) .nt small{font-size:calc(var(--u)*15.5)}.v3 .cc:has(.lead) .lvf .lfc b{font-size:calc(var(--u)*21)}.v3 .cc:has(.lead) .lvf .lfc small{font-size:calc(var(--u)*17)}.v3 .cc:has(.lead) .lvf .lfc strong{font-size:calc(var(--u)*22)}.v3 .cc:has(.lead) .lvf .lfc.n4 b{font-size:calc(var(--u)*18.5)}.v3 .cc:has(.lead) .lvf .lfc.n5 b{font-size:calc(var(--u)*18)}.v3 .cc:has(.lead) .lvf .lft{font-size:calc(var(--u)*18)}.v3 .cc:has(.lead) .lvf .lff{font-size:calc(var(--u)*15.5)}.v3 .cc:has(.lead) .fig.dbx figcaption b{font-size:calc(var(--u)*19)}.v3 .cc:has(.lead) .fig.dbx figcaption small{font-size:calc(var(--u)*16.5)}.heroPhoto .hch{position:absolute;right:calc(var(--u)*14);top:calc(var(--u)*14);padding:calc(var(--u)*8) calc(var(--u)*16);border-radius:calc(var(--u)*8);background:#076DA6;color:#fff;font-size:calc(var(--u)*16);font-weight:600}.v3 .sfig:has(.tbs){background:#DDEBF5;overflow:hidden}.v3 .tbs{position:relative;width:100%;height:100%;display:flex;align-items:center;overflow:hidden;font-family:inherit}.tbw{position:relative;width:100%;flex:none}.v3 .tbs svg{width:100%;height:auto}.tbh{position:absolute;inset:0;width:100%;height:100%;background:none;border:0;cursor:pointer;transition:transform .6s cubic-bezier(.3,.8,.3,1)}.tbh.hJ{z-index:2}.v3 .tbw:has(.hL:focus-visible) .sL .ol,.v3 .tbw:has(.hR:focus-visible) .sR .ol,.v3 .tbw:has(.hT:focus-visible) .sT .ol,.v3 .tbw:has(.hJ:focus-visible) .sJ .ol,.v3 .tbw:has(.hL:hover) .sL .ol,.v3 .tbw:has(.hR:hover) .sR .ol,.v3 .tbw:has(.hT:hover) .sT .ol,.v3 .tbw:has(.hJ:hover) .sJ .ol{opacity:1}.tbc{position:absolute;left:calc(var(--u)*22);right:calc(var(--u)*22);bottom:calc(var(--u)*14);margin:0;color:#34617F;font-size:calc(var(--u)*15);text-align:center}.v3 .sic.tch{padding:calc(var(--u)*18) calc(var(--u)*24);box-sizing:border-box;display:flex;flex-direction:column;gap:calc(var(--u)*16)}.tbt{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*8)}.tbb{height:calc(var(--u)*54);border-radius:calc(var(--u)*10);border:calc(var(--u)*1.5) solid #C5DCEB;background:#fff;color:#134A70;font-size:calc(var(--u)*15.5);font-weight:600;line-height:1.1;text-align:center;display:flex;align-items:center;justify-content:center;padding:0 calc(var(--u)*5)}.tbb:hover{border-color:#076DA6}.tbb.on{background:#076DA6;color:#fff;border-color:#076DA6}.tbi{flex:1;min-height:0}.tbi h2{font-size:calc(var(--u)*26);font-weight:600;line-height:1.15;margin:0}.tbi p{font-size:calc(var(--u)*19);line-height:1.36;margin:calc(var(--u)*9) 0 0}.tbi .fb{margin-top:calc(var(--u)*18);width:100%}.tbl{margin:calc(var(--u)*14) 0 0;padding:0;list-style:none;display:grid;gap:calc(var(--u)*10)}.tbl li{font-size:calc(var(--u)*19);line-height:1.32;padding-left:calc(var(--u)*26);position:relative}.tbl li::before{content:'';position:absolute;left:calc(var(--u)*4);top:calc(var(--u)*9);width:calc(var(--u)*9);height:calc(var(--u)*9);border-radius:50%;background:#076DA6}.tbg{display:grid;gap:calc(var(--u)*9);margin-top:calc(var(--u)*15)}.tbi .tbn{margin-top:calc(var(--u)*14);font-size:calc(var(--u)*18)}.tbe{border-top:calc(var(--u)*1) solid #C5DCEB;padding-top:calc(var(--u)*12)}.tbe p{font-size:calc(var(--u)*17.5);line-height:1.3;margin:0 0 calc(var(--u)*10)}.tbe i{font-style:normal;color:#076DA6}.tbe .fb{width:100%;height:calc(var(--u)*54)}.pt .tbg{grid-template-columns:repeat(3,1fr)}.pt .tbg .pg{grid-template-columns:calc(var(--u)*20) 1fr;height:calc(var(--u)*62);row-gap:0;align-content:center}.pt .tbg .pg span{grid-column:2;text-align:left}.pt .tbl{gap:calc(var(--u)*6)}.v3 .ysh,.v3.pt .ysh.lt{background:#076DA6}.v3 .ysh p{color:#FFFFFF}.tba{position:absolute;left:calc(var(--u)*18);top:calc(var(--u)*18);z-index:4;height:calc(var(--u)*46);padding:0 calc(var(--u)*20);border-radius:calc(var(--u)*23);border:0;background:#076DA6;color:#fff;font-size:calc(var(--u)*17);font-weight:600;cursor:pointer}.tba:hover{background:#134A70}.tba span+span,.tbs.ap .tba span:first-child{display:none}.tbs.ap .tba span+span{display:inline}.tbd{position:absolute;right:calc(var(--u)*20);top:calc(var(--u)*24);margin:0;font-size:calc(var(--u)*18);font-weight:600;color:#076DA6;opacity:0}.v3 .tbs.ap .tbh{pointer-events:auto}.tbs.ap .hL{transform:translateX(-5%)}.tbs.ap .hR{transform:translateX(5%)}.tbs.ap .hT{transform:translateY(-19.6%)}.tbs.ap .hJ{display:none}@keyframes tbL{0%{transform:translateX(-230px);opacity:0}70%{transform:translateX(5px);opacity:1}100%{transform:none;opacity:1}}@keyframes tbR{0%{transform:translateX(230px);opacity:0}70%{transform:translateX(-5px);opacity:1}100%{transform:none;opacity:1}}@keyframes tbT{0%{transform:translateY(-300px);opacity:0}62%{transform:translateY(6px);opacity:1}82%{transform:translateY(-3px)}100%{transform:none;opacity:1}}@keyframes tbO{0%,100%{opacity:0}35%{opacity:1}}@keyframes tbC{0%{opacity:0;transform:translateY(calc(var(--u)*6))}20%,70%{opacity:1;transform:none}100%{opacity:0}}@keyframes tbl{0%{transform:translateX(-92px)}75%{transform:translateX(4px)}100%{transform:none}}@keyframes tbr{0%{transform:translateX(92px)}75%{transform:translateX(-4px)}100%{transform:none}}@keyframes tbt{0%{transform:translateY(-262px)}68%{transform:translateY(6px)}84%{transform:translateY(-3px)}100%{transform:none}}@media(prefers-reduced-motion:no-preference){.tbs.go .mvL{animation:tbL .6s .15s both cubic-bezier(.3,.8,.4,1)}.tbs.go .mvR{animation:tbR .6s .55s both cubic-bezier(.3,.8,.4,1)}.tbs.go .tt{animation:tbT .75s 1.05s both cubic-bezier(.35,.7,.4,1)}.tbs.go .ol{animation:tbO .8s 1.7s both}.tbs.go .tbd{animation:tbC 1.7s 1.7s both}.tbs.tg .mvL{animation:tbl .45s both cubic-bezier(.4,.1,.4,1)}.tbs.tg .mvR{animation:tbr .45s .3s both cubic-bezier(.4,.1,.4,1)}.tbs.tg .tt{animation:tbt .65s .68s both cubic-bezier(.4,.2,.4,1)}.tbs.tg .ol{animation:tbO .8s 1.22s both}.tbs.tg .tbd{animation:tbC 1.7s 1.22s both}}.tbs svg{display:block;width:100%;height:auto}.tbs .sx{opacity:0}.tbs .ol{opacity:0}.tbs .sx,.tbs .ol,.tbs .ht{transition:opacity .35s}.tbs .tt{transition:transform .6s cubic-bezier(.3,.8,.3,1)}.tbs .tx{font-family:inherit;font-size:46px;font-weight:600;fill:#134A70}.tbs.pL .tt{transform:translateY(-190px)}.tbs.pR .tt{transform:translateY(-190px)}.tbs.pJ .tt{transform:translateY(-190px)}.tbs.pL .sR .sx{opacity:.74}.tbs.pL .sT .sx{opacity:.74}.tbs.pL .sL .ol{opacity:1}.tbs.pR .sL .sx{opacity:.74}.tbs.pR .sT .sx{opacity:.74}.tbs.pR .sR .ol{opacity:1}.tbs.pT .sL .sx{opacity:.74}.tbs.pT .sR .sx{opacity:.74}.tbs.pT .sT .ol{opacity:1}.tbs.pJ .sJ .ol{opacity:1}.tbs :is(.mvL,.mvR){transition:transform .7s cubic-bezier(.3,.9,.3,1)}.tbs.pA .mvL{transform:translateX(-92px)}.tbs.pA .mvR{transform:translateX(92px)}.tbs.pA .tt{transform:translateY(-262px)}@media(prefers-reduced-motion:reduce){.tbs :is(.tt,.sx,.ol,.mvL,.mvR){transition:none}}.tbh.hL{clip-path:polygon(17.1% 38.2%,47.9% 38.2%,47.9% 73.4%,6.4% 73.4%,6.4% 63%)}.tbh.hR{clip-path:polygon(48.1% 38.2%,78.9% 38.2%,89.6% 63%,89.6% 73.4%,48.1% 73.4%)}.tbh.hT{clip-path:polygon(18% 34.4%,78% 34.4%,88.9% 56.5%,88.9% 60.6%,7.1% 60.6%,7.1% 56.5%)}.tbh.hJ{clip-path:polygon(46.1% 60.8%,49.9% 60.8%,49.9% 74%,46.1% 74%)}.tbs:is(.pL,.pR,.pJ) .hT{transform:translateY(-14.24%)}";
    var C = JSON.parse("{\"model\":{\"key\":\"partners\",\"name\":[\"Partners\",\"Mattress\"],\"sub\":\"Two 100% Natural Latex Mattresses, One Topper\",\"palette\":{\"bg\":\"#F4F9FD\",\"w\":\"#FFFFFF\",\"text\":\"#134A70\",\"dark\":\"#134A70\",\"line\":\"#C5DCEB\",\"sel\":\"#DCECF7\",\"ink2\":\"#34617F\",\"mute\":\"#DCECF7\",\"acc\":\"#C5DCEB\",\"acc2\":\"#076DA6\",\"acct\":\"#134A70\",\"uline\":\"#076DA6\",\"fbl\":\"#C5DCEB\",\"dsel\":1},\"steps\":[{\"role\":\"firmness\",\"kind\":\"pair\",\"title\":\"Choose Firmness\",\"hint\":\"One for each of you\"},{\"role\":\"size\",\"kind\":\"size\",\"title\":\"Choose Size\",\"hint\":\"Width × length\"},{\"role\":\"depth\",\"kind\":\"depth\",\"title\":\"Choose Depth\",\"hint\":\"21 or 25 cm\"},{\"role\":\"cover\",\"kind\":\"cover\",\"title\":\"Choose Cover\",\"hint\":\"Four fabrics\"},{\"role\":\"finish\",\"kind\":\"finish\",\"title\":\"Choose Finish\",\"hint\":\"Three arrangements\"}],\"depths\":{\"21\":{\"core\":16,\"name\":\"21 cm\",\"line\":\"Two 16 cm mattresses and a 5 cm topper\",\"note\":\"The lighter and more compact of the two. The topper is the same in both.\"},\"25\":{\"core\":20,\"name\":\"25 cm\",\"line\":\"Two 20 cm mattresses and a 5 cm topper\",\"note\":\"More latex beneath each of you. The topper is the same in both.\"}},\"firmness\":{\"rule\":\"pair\",\"max\":[48,83,114],\"grades\":[{\"title\":\"Medium\",\"range\":\"49–83 kg\",\"st\":\"7 st 10 to 13 st 1\",\"ref\":\"75 kg/m³, ILD 28\"},{\"title\":\"Firm\",\"range\":\"84–114 kg\",\"st\":\"13 st 3 to 17 st 13\",\"ref\":\"85 kg/m³, ILD 36\"},{\"title\":\"Extra Firm\",\"range\":\"115 kg and over\",\"st\":\"18 st 1 and over\",\"ref\":\"91 kg/m³, ILD 43\"}],\"bands\":[{\"key\":\"Medium + Firm\",\"title\":\"Medium + Firm\",\"g\":[0,1],\"show\":\"49–83 kg with 84–114 kg\",\"label\":\"\"},{\"key\":\"Medium + Extra Firm\",\"title\":\"Medium + Extra Firm\",\"g\":[0,2],\"show\":\"49–83 kg with 115 kg and over\",\"label\":\"\"},{\"key\":\"Firm + Extra Firm\",\"title\":\"Firm + Extra Firm\",\"g\":[1,2],\"show\":\"84–114 kg with 115 kg and over\",\"label\":\"\"}]},\"finishes\":[{\"name\":\"Two Mattresses + Topper, Each Covered\",\"short\":\"Separate\",\"line\":\"Each mattress has its own cover and so does the topper. The most open arrangement, and the easiest to handle, turn and wash.\",\"rec\":1},{\"name\":\"One Base Cover + Separate Topper\",\"short\":\"Shared base\",\"line\":\"Both mattresses share one cover. The topper keeps its own. The base looks like one piece.\"},{\"name\":\"Everything in One Cover\",\"short\":\"All in one\",\"line\":\"Both mattresses and the topper sit inside one cover. The most unified look, and the most enclosed.\"}],\"film\":{},\"contactUrl\":\"https://divinedunlop.com/contacts\"},\"home\":{\"kicker\":\"TWO BODIES. ONE SHARED SLEEP.\",\"title\":[{\"t\":\"Partners\",\"size\":58,\"bold\":true},{\"t\":\"A Mattress for Each of You\",\"size\":27,\"bold\":false}],\"text\":\"Two **100% natural latex mattresses** lie side by side, each chosen for one person. One topper brings you back together.\",\"deeper\":{\"k\":\"q\",\"t\":0,\"q\":0,\"tab\":\"qa\"},\"fitLabel\":\"Is It for Me?\",\"touch\":\"Touch the Bed\",\"filmLabel\":\"Find Our Firmness\",\"filmTo\":{\"k\":\"step\",\"role\":\"firmness\"},\"video\":{\"x\":506,\"y\":120,\"w\":608,\"h\":342},\"bandPhoto\":\"__BASE__partners-bff8d95ffaaa95fdcbd9.webp\",\"band\":[{\"text\":\"Your Own Firmness\",\"sub\":\"Weigh each person alone\",\"to\":{\"k\":\"step\",\"role\":\"firmness\"}},{\"text\":\"One Shared Topper\",\"to\":{\"k\":\"study\",\"i\":2}},{\"text\":\"Nothing Glued\",\"to\":{\"k\":\"q\",\"t\":5,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"Custom Made to Order\",\"to\":{\"k\":\"q\",\"t\":11,\"q\":2,\"tab\":\"qa\"}}],\"tabs\":[{\"name\":\"Two Sides\",\"title\":\"You each lie on your own mattress\",\"body\":\"A lighter and a heavier person need **different resistance** to rest at a similar level. Here each side has its own.\",\"duo\":{\"mode\":\"section\",\"a\":{\"f\":\"w\",\"g\":0,\"kg\":62},\"b\":{\"f\":\"m\",\"g\":1,\"kg\":95},\"words\":1,\"label\":\"The bed from its foot end: a lighter person on Medium, a heavier person on Firm, one topper across both\"},\"imgTo\":{\"k\":\"study\",\"i\":1},\"imgLabel\":\"See Both Sides\",\"explore\":{\"text\":\"Explore Firmness\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":0,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":1,\"q\":0,\"tab\":\"dd\"}},{\"name\":\"Ventilation\",\"title\":\"Air moves through and between\",\"body\":\"Air travels through the **open cells** and **channels** of the natural latex, and between the separate parts.\",\"clip\":\"air\",\"imgTo\":{\"k\":\"q\",\"t\":8,\"q\":0,\"tab\":\"qa\"},\"imgLabel\":\"How Air Moves\",\"explore\":{\"text\":\"Explore Ventilation\",\"to\":{\"k\":\"q\",\"t\":8,\"q\":1,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":8,\"q\":0,\"tab\":\"dd\"}},{\"name\":\"Shared Topper\",\"title\":\"One surface above the join\",\"body\":\"A **5 cm topper** covers the full width of the bed. It softens the change from one side to the other.\",\"img\":{\"src\":\"__BASE__partners-098f58f59403ca4d0441.webp\",\"alt\":\"The topper rolled back to show the two separate latex mattresses beneath it\"},\"imgTo\":{\"k\":\"study\",\"i\":2},\"imgLabel\":\"Lift the Topper\",\"explore\":{\"text\":\"Explore the Topper\",\"to\":{\"k\":\"q\",\"t\":4,\"q\":0,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":4,\"q\":0,\"tab\":\"dd\"}},{\"name\":\"Zones\",\"title\":\"Room for your shoulder\",\"body\":\"Your **shoulder** can settle into the surface while your **waist** stays supported.\",\"clip\":\"zones\",\"imgTo\":{\"k\":\"q\",\"t\":7,\"q\":0,\"tab\":\"qa\"},\"imgLabel\":\"Which Seven Zones\",\"explore\":{\"text\":\"Explore the Zones\",\"to\":{\"k\":\"q\",\"t\":7,\"q\":1,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":7,\"q\":0,\"tab\":\"dd\"}},{\"name\":\"Origin\",\"title\":\"It begins with a tree\",\"body\":\"The **Dunlop process** turns the milk of the **rubber tree** into your **100% natural latex mattress**.\",\"clip\":\"origin\",\"imgTo\":{\"k\":\"q\",\"t\":9,\"q\":0,\"tab\":\"qa\"},\"imgLabel\":\"Where Latex Comes From\",\"explore\":{\"text\":\"Explore Natural Latex\",\"to\":{\"k\":\"q\",\"t\":9,\"q\":1,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":9,\"q\":0,\"tab\":\"dd\"}},{\"name\":\"Durability\",\"title\":\"Pressed again and again\",\"body\":\"This quality control film shows a press working **natural latex**. Your support system has a **15-year warranty**.\",\"clip\":\"durability\",\"imgTo\":{\"k\":\"q\",\"t\":11,\"q\":1,\"tab\":\"qa\"},\"imgLabel\":\"How Long It Lasts\",\"explore\":{\"text\":\"Explore Quality\",\"to\":{\"k\":\"q\",\"t\":11,\"q\":0,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":11,\"q\":1,\"tab\":\"dd\"}}],\"heroAlt\":\"Two separate natural latex mattresses side by side under one full-width latex topper, seen from the foot of the bed\",\"heroPhoto\":\"__BASE__partners-85c562ed6da505129f0f.webp\",\"heroLabels\":[],\"heroNotes\":[{\"t\":\"One shared topper\",\"s\":\"5 cm, the full width of the bed\",\"x\":50,\"y\":21,\"up\":1,\"al\":\"c\",\"px\":50,\"py\":43},{\"t\":\"Your mattress\",\"s\":\"Your own firmness\",\"x\":25,\"y\":86,\"al\":\"c\",\"px\":25,\"py\":71},{\"t\":\"Your partner’s\",\"s\":\"Their own firmness\",\"x\":73,\"y\":86,\"al\":\"c\",\"px\":73,\"py\":71}]},\"topics\":[{\"title\":\"Why Partners?\",\"page\":0,\"qs\":[{\"title\":\"Why did we make a mattress for two?\",\"label\":\"Why we made it\",\"lead\":\"Two people rarely need the same firmness. We made a bed where **neither of you has to give way**.\",\"fig\":{\"src\":\"__BASE__partners-8535ffea940cb3c1f2c9.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 40%\"},\"figAlt\":\"A couple asleep, side by side\",\"row\":[{\"text\":\"See Both Sides\",\"to\":{\"k\":\"study\",\"i\":1}},{\"text\":\"Find Our Firmness\",\"to\":{\"k\":\"step\",\"role\":\"firmness\"}}],\"dd\":[{\"h\":\"The usual compromise\",\"b\":\"A shared mattress has one firmness. If it suits the heavier of you, the lighter one may find it hard. If it suits the lighter one, the other may sink. Most couples settle somewhere in the middle, where it is right for nobody.\"},{\"h\":\"What we did instead\",\"b\":\"We stopped treating the bed as one mattress. Each of you has a full latex mattress of your own, regulated for your weight and build. Then we laid one topper across both, so you still share a bed.\"}]},{\"title\":\"How does it work?\",\"label\":\"How it works\",\"lead\":\"**Two separate mattresses** carry each of you. **One topper**, as wide as the bed, lies over both.\",\"fig\":{\"src\":\"__BASE__partners-13125f4af961a73befad.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 50%\",\"notes\":[{\"t\":\"One topper\",\"s\":\"5 cm, across both\",\"x\":3,\"y\":14,\"px\":47,\"py\":24},{\"t\":\"Your mattress\",\"x\":3,\"y\":84,\"px\":22,\"py\":73},{\"t\":\"Your partner’s\",\"x\":97,\"y\":56,\"al\":\"r\",\"px\":74,\"py\":84}]},\"figAlt\":\"Two latex mattresses under one full-width topper, seen from the corner\",\"row\":[{\"text\":\"Touch the Bed\",\"to\":{\"k\":\"study\",\"i\":0}},{\"text\":\"What the Topper Does\",\"to\":{\"k\":\"q\",\"t\":4,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Below: support, one by one\",\"b\":\"The two mattresses do the main work. Each has the depth of a real mattress, 16 or 20 cm, and its own firmness. What your partner weighs does not change what lies beneath you.\"},{\"h\":\"Above: comfort, together\",\"b\":\"The topper is thinner on purpose. It adds comfort and evens out the surface, and it leaves the support to the mattress below.\"}]},{\"title\":\"How is it different from Dual Plush?\",\"label\":\"Partners or Dual Plush?\",\"lead\":\"In **Partners** two firmnesses lie **side by side**. In **Botanic Dual Plush** two firmnesses lie **one above the other**.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"lift\":10,\"push\":1,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"Partners: two mattresses side by side under one topper\"},\"t\":\"Partners\",\"s\":\"Side by side\"},{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"lift\":10,\"push\":1,\"one\":1,\"a\":{\"f\":\"w\",\"g\":1},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"Botanic Dual Plush: one mattress under one topper\"},\"t\":\"Botanic Dual Plush\",\"s\":\"One above the other\"}],\"w\":524,\"h\":232},\"figAlt\":\"Partners has two mattresses side by side under one topper; Botanic Dual Plush has one mattress under one topper\",\"row\":[{\"text\":\"Is It for Me?\",\"to\":{\"k\":\"fit\"}},{\"text\":\"Compare Side by Side\",\"to\":{\"k\":\"study\",\"i\":5}}],\"dd\":[{\"h\":\"Two answers to two questions\",\"b\":\"Dual Plush asks how one person can have both support and a gentler surface. Partners asks how two people with different needs can share one bed. If you both suit the same firmness, Dual Plush or another single mattress is the simpler choice.\"}]}],\"bandAs\":0},{\"title\":\"Firmness for Two\",\"page\":0,\"qs\":[{\"title\":\"How do we choose the firmness?\",\"label\":\"How to choose\",\"lead\":\"Start with **each person’s own weight**. Never add the two together.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":92,\"one\":1,\"a\":{\"f\":\"m\",\"g\":0,\"kg\":68},\"label\":\"Medium for one person of 49–83 kg\"},\"t\":\"Medium\",\"s\":\"49–83 kg\"},{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":92,\"one\":1,\"a\":{\"f\":\"m\",\"g\":1,\"kg\":98},\"label\":\"Firm for one person of 84–114 kg\"},\"t\":\"Firm\",\"s\":\"84–114 kg\"},{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":92,\"one\":1,\"a\":{\"f\":\"m\",\"g\":2,\"kg\":124},\"label\":\"Extra Firm for one person of 115 kg and over\"},\"t\":\"Extra Firm\",\"s\":\"115 kg and over\"}],\"w\":524,\"h\":232},\"figAlt\":\"Firmness by one person’s body weight: Medium 49 to 83 kg, Firm 84 to 114 kg, Extra Firm 115 kg and over\",\"row\":[{\"text\":\"Find Our Firmness\",\"to\":{\"k\":\"step\",\"role\":\"firmness\"}},{\"text\":\"Why Separately?\",\"to\":{\"k\":\"q\",\"t\":2,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Firmness is a relation\",\"b\":\"The same mattress feels different to two people. A heavier person presses further into it and needs more resistance to rest at a similar level. So we begin with the body and leave the words soft and hard for later.\"},{\"h\":\"When it does not match\",\"b\":\"If a mattress is too soft for your weight, you sink and it feels unsteady. If it is too firm, the pressure stays on your shoulder and hip. The right one gives where you need room and holds where you are heavy.\"}]},{\"title\":\"Which pairs can we order?\",\"label\":\"The three pairs\",\"lead\":\"**Medium with Firm**, **Medium with Extra Firm**, or **Firm with Extra Firm**.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"push\":1,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"Medium and Firm side by side under one topper\"},\"t\":\"Medium + Firm\"},{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"push\":1,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":2},\"label\":\"Medium and Extra Firm side by side under one topper\"},\"t\":\"Medium + Extra Firm\"},{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"push\":1,\"a\":{\"f\":\"w\",\"g\":1},\"b\":{\"f\":\"m\",\"g\":2},\"label\":\"Firm and Extra Firm side by side under one topper\"},\"t\":\"Firm + Extra Firm\"}],\"w\":524,\"h\":232},\"figAlt\":\"The three pairs: Medium and Firm, Medium and Extra Firm, Firm and Extra Firm\",\"row\":[{\"text\":\"Find Our Firmness\",\"to\":{\"k\":\"step\",\"role\":\"firmness\"}},{\"text\":\"If You Both Match\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":2,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Who takes which side?\",\"b\":\"You decide. The pair is the same whichever way round it lies, and either of you can have either firmness. The two mattresses are not glued, so you lay them as you like and can change them round later, even inside one cover.\"}]},{\"title\":\"What if we both need the same?\",\"label\":\"If you both match\",\"lead\":\"Then this is probably **not your mattress**. A single mattress in that firmness is simpler. Ask us and we will tell you which.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"You both match\",\"s\":\"One firmness for the whole bed\"},{\"t\":\"One of you is under 49 kg\",\"s\":\"Softer than the pairs we offer\"},{\"t\":\"You are near a boundary\",\"s\":\"Two neighbouring levels may suit\"}]},\"figAlt\":\"When to ask us: you both match one firmness, one of you weighs under 49 kg, or you are near a boundary\",\"row\":[{\"text\":\"Contact Us\",\"to\":{\"k\":\"contact\"}},{\"text\":\"Is It for Me?\",\"to\":{\"k\":\"fit\"}}],\"dd\":[{\"h\":\"We would rather tell you\",\"b\":\"The shop lists three mixed pairs. If your two weights point to one firmness, choosing a mixed pair would give one of you the wrong mattress. Write to us with both weights and heights before you order.\"},{\"h\":\"Near a boundary\",\"b\":\"At 83 or 84 kg nothing changes overnight. Your build and the position you sleep in may point one way or the other. Tell us both, and what you like or dislike about your present mattress.\"}]},{\"title\":\"What do the figures mean?\",\"label\":\"Density and ILD\",\"lead\":\"**Density** is how much latex there is in a cubic metre. **ILD** is how firmly it pushes back.\",\"fig\":{\"live\":\"table\",\"w\":524,\"h\":232,\"head\":[\"\",\"Density\",\"ILD\"],\"rows\":[[\"Medium\",\"75 kg/m³\",\"28\"],[\"Firm\",\"85 kg/m³\",\"36\"],[\"Extra Firm\",\"91 kg/m³\",\"43\"]],\"foot\":\"Reference values for the latex. Extra Firm also holds two layers of coconut coir.\"},\"figAlt\":\"Density and ILD: Medium 75 kg/m³ and 28, Firm 85 and 36, Extra Firm 91 and 43\",\"row\":[{\"text\":\"How to Choose\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":0,\"tab\":\"qa\"}},{\"text\":\"The Three Pairs\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":1,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Two ways to read one material\",\"b\":\"More latex in the same space makes a denser, heavier and more resistant block. That is why density and ILD rise together here. They still describe two things: one is what the mattress is made of, the other is how it answers you.\"}]}],\"bandAs\":1},{\"title\":\"Body Proportions\",\"page\":0,\"qs\":[{\"title\":\"Why is each of us assessed separately?\",\"label\":\"Why separately\",\"lead\":\"You lie on **your own part** of the bed. Your partner’s weight rests on theirs.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":160,\"a\":{\"f\":\"w\",\"g\":0,\"kg\":60},\"b\":{\"f\":\"m\",\"g\":1,\"kg\":98},\"words\":1,\"label\":\"A person of about 60 kg on Medium and a person of about 98 kg on Firm\"}}],\"w\":524,\"h\":232,\"one\":1},\"figAlt\":\"Two people of different weight, each on a mattress of their own firmness\",\"row\":[{\"text\":\"See Both Sides\",\"to\":{\"k\":\"study\",\"i\":1}},{\"text\":\"How to Choose\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Why the sum misleads\",\"b\":\"A couple of 60 and 100 kg weigh 160 kg together. So do two people of 80 kg. The first couple need two firmnesses, the second need one. The total cannot tell them apart, so we never use it.\"}]},{\"title\":\"Do height and build matter?\",\"label\":\"Height and build\",\"lead\":\"Yes. The **same weight** presses harder on a **smaller area**. Weight is the start; your build refines it.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":160,\"body\":1,\"a\":{\"f\":\"w\",\"g\":0,\"kg\":80,\"cm\":160},\"b\":{\"f\":\"w\",\"g\":0,\"kg\":80,\"cm\":186},\"label\":\"The same weight on a shorter and on a taller person\"}}],\"w\":524,\"h\":232,\"one\":1,\"foot\":[\"Shorter: weight on a smaller area\",\"Taller: weight spread further\"]},\"figAlt\":\"The same weight on a shorter person and on a taller person\",\"row\":[{\"text\":\"Find Our Firmness\",\"to\":{\"k\":\"step\",\"role\":\"firmness\"}},{\"text\":\"Contact Us\",\"to\":{\"k\":\"contact\"}}],\"dd\":[{\"h\":\"Two people, one weight\",\"b\":\"Picture two people of 82 kg. One is 160 cm tall, the other 190 cm. The shorter one presses on less of the mattress, so the firmer neighbour may suit them better. The taller one spreads the load, and Medium may stay the better answer.\"},{\"h\":\"Where the weight sits\",\"b\":\"Broad shoulders need room to settle. Heavier hips need more resistance beneath them. If this sounds like one of you, tell us; it helps us more than another decimal of a kilogram.\"}]},{\"title\":\"Can we change sides?\",\"label\":\"Changing sides\",\"lead\":\"Yes. The two mattresses are **separate and the same size**, so they can change places.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"plan\",\"L\":105,\"W\":180,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"crop\":1,\"label\":\"The bed from above with a woman on the left and a man on the right\"}},{\"o\":{\"mode\":\"plan\",\"L\":105,\"W\":180,\"a\":{\"f\":\"m\",\"g\":1},\"b\":{\"f\":\"w\",\"g\":0},\"crop\":1,\"label\":\"The same bed with the two sleepers and their mattresses exchanged\"}}],\"w\":524,\"h\":232},\"figAlt\":\"The same bed from above before and after the two sleepers change sides\",\"row\":[{\"text\":\"Find Our Firmness\",\"to\":{\"k\":\"step\",\"role\":\"firmness\"}},{\"text\":\"The Three Finishes\",\"to\":{\"k\":\"study\",\"i\":4}}],\"dd\":[{\"h\":\"You decide at home\",\"b\":\"The two mattresses are not glued to each other. Lay them left or right as suits you, even when they share one cover. There is nothing to tell us when you order.\"},{\"h\":\"Later on\",\"b\":\"With separate covers you lift off the topper and exchange the two mattresses. If they share a cover, open the zip first. Two people make light work of it.\"}]}],\"bandAs\":2},{\"title\":\"Comfort & Adaptation\",\"page\":0,\"qs\":[{\"title\":\"What should we feel?\",\"label\":\"What you should feel\",\"lead\":\"A **gentle give** as you lie down, then a **steady feeling** beneath your hips. Each of you, on your own side.\",\"fig\":{\"src\":\"__BASE__partners-9b81ba62f54aeba034f0.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 78%\"},\"figAlt\":\"A sleeper on their side on natural latex\",\"row\":[{\"text\":\"See Both Sides\",\"to\":{\"k\":\"study\",\"i\":1}},{\"text\":\"How Latex Responds\",\"to\":{\"k\":\"q\",\"t\":3,\"q\":1,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Lie down together\",\"b\":\"Sitting on the edge tells you little. Lie down as you sleep, both of you, and wait a few minutes. The surface should yield at your shoulder and keep contact with your waist.\"},{\"h\":\"Support and adaptation\",\"b\":\"Support is what stops you sinking. Adaptation is what lets your shoulder and hip settle. You need both at once, and how much of each depends on your body.\"}]},{\"title\":\"How does latex respond?\",\"label\":\"How latex responds\",\"lead\":\"It **returns to shape** as soon as the pressure lifts, so it follows you when you turn.\",\"fig\":{\"clip\":\"elastic\",\"w\":524,\"h\":232},\"figAlt\":\"Short film, no sound: natural latex bends and returns to flat\",\"row\":[{\"text\":\"Compared with Memory Foam\",\"to\":{\"k\":\"q\",\"t\":9,\"q\":2,\"tab\":\"qa\"}},{\"text\":\"Which Seven Zones?\",\"to\":{\"k\":\"q\",\"t\":7,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Try it with your hand\",\"b\":\"Press your palm into latex and lift it: the surface rises with you. The same happens beneath your body. The place you leave recovers while the place you reach gives way.\"},{\"h\":\"About the film\",\"b\":\"It shows how the material flexes. If you have an adjustable bed, ask us first: the topper runs across both sides, so the whole bed has to be considered.\"}]},{\"title\":\"Would more layers be better?\",\"label\":\"Precision before layers\",\"lead\":\"Not by themselves. **Two parts that work together** are worth more than three that do not.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":116,\"one\":1,\"a\":{\"f\":\"m\",\"g\":1,\"kg\":95},\"call\":[{\"p\":\"shared\",\"t\":\"Comfort above\",\"s\":\"One shared topper\"},{\"p\":\"a\",\"t\":\"Support below\",\"s\":\"Your own firmness\"}],\"label\":\"Comfort above in the shared topper, support below in your own mattress\"}}],\"w\":524,\"h\":232,\"one\":1},\"figAlt\":\"Two functions: support below, comfort above\",\"row\":[{\"text\":\"What the Topper Does\",\"to\":{\"k\":\"q\",\"t\":4,\"q\":0,\"tab\":\"qa\"}},{\"text\":\"What Is Inside?\",\"to\":{\"k\":\"q\",\"t\":5,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Precision before layer count\",\"b\":\"Some mattresses stack a firm, a medium and a soft layer in equal parts. Then only a third of the mattress is the firmness you came for. The others add to the list of layers and may do little for your body.\"},{\"h\":\"A composition\",\"b\":\"In music, a chord is not better because it has more notes. It works when the notes belong together. We feel the same about a mattress: choose the few parts that serve you and leave the rest out.\"}]}],\"bandAs\":3},{\"title\":\"Shared Topper\",\"page\":0,\"qs\":[{\"title\":\"What does the topper do?\",\"label\":\"What it does\",\"lead\":\"It gives you **one surface to share**. It covers the join and adds a gentler first touch.\",\"fig\":{\"src\":\"__BASE__partners-098f58f59403ca4d0441.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 45%\",\"notes\":[{\"t\":\"The topper\",\"s\":\"Rolls back in one piece\",\"x\":97,\"y\":12,\"al\":\"r\",\"px\":84,\"py\":10},{\"t\":\"Two mattresses\",\"s\":\"Side by side\",\"x\":3,\"y\":14,\"px\":24,\"py\":42}]},\"figAlt\":\"The topper rolled back over the two mattresses\",\"row\":[{\"text\":\"Lift the Topper\",\"to\":{\"k\":\"study\",\"i\":2}},{\"text\":\"Will We Feel the Join?\",\"to\":{\"k\":\"q\",\"t\":4,\"q\":1,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Why it is thin\",\"b\":\"The topper is 5 cm. That is enough to comfort the surface and bridge the centre. Made much thicker, it would begin to replace the mattress below, and the two of you would drift back towards one firmness.\"},{\"h\":\"Made of the same material\",\"b\":\"The topper is natural Dunlop latex, like the two mattresses. It is cut to the full width of the bed: for a 180 cm bed, one piece of 180 cm.\"}]},{\"title\":\"Will we feel the join?\",\"label\":\"Feeling the join\",\"lead\":\"The topper **softens it a great deal**. If you lie exactly on the centre, you may still notice where the two sides meet.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"lift\":34,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"The topper lifted above the two mattresses\"},\"t\":\"Topper lifted\",\"s\":\"The join is open\"},{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"The topper resting on the two mattresses\"},\"t\":\"Topper in place\",\"s\":\"The join is covered\"}],\"w\":524,\"h\":232},\"figAlt\":\"The topper lifted above the join, and the topper in place over it\",\"row\":[{\"text\":\"What the Topper Does\",\"to\":{\"k\":\"q\",\"t\":4,\"q\":0,\"tab\":\"qa\"}},{\"text\":\"The Three Finishes\",\"to\":{\"k\":\"study\",\"i\":4}}],\"dd\":[{\"h\":\"An honest answer\",\"b\":\"There are two mattresses with two firmnesses, and that is the point of the bed. The topper makes the change gradual. We do not promise that it disappears.\"},{\"h\":\"What helps\",\"b\":\"Use a firm, level base and one fitted sheet over the topper. Push the two mattresses close together when you make the bed. A shared cover also holds them side by side.\"}]},{\"title\":\"Will I feel my partner move?\",\"label\":\"When your partner moves\",\"lead\":\"**Less than on one shared mattress**, as the two below are separate. The topper is shared, so some movement can still reach you.\",\"fig\":{\"src\":\"__BASE__partners-85c562ed6da505129f0f.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 60%\",\"notes\":[{\"t\":\"The join\",\"s\":\"Movement below ends here\",\"x\":50,\"y\":85,\"al\":\"c\",\"px\":47.8,\"py\":72},{\"t\":\"The shared topper\",\"s\":\"Carries a little across\",\"x\":50,\"y\":17,\"up\":1,\"al\":\"c\",\"px\":50,\"py\":34}]},\"figAlt\":\"The join between the two mattresses beneath the topper\",\"row\":[{\"text\":\"Will We Feel the Join?\",\"to\":{\"k\":\"q\",\"t\":4,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"How Latex Responds\",\"to\":{\"k\":\"q\",\"t\":3,\"q\":1,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Where movement travels\",\"b\":\"When your partner turns, the mattress beneath them takes most of the change, and it ends at the join. What is left passes through 5 cm of topper, the bedding and the bed frame. A steady frame helps as much as the mattress.\"}]}],\"bandAs\":4},{\"title\":\"Construction & Finish\",\"page\":0,\"qs\":[{\"title\":\"What is inside?\",\"label\":\"What is inside\",\"lead\":\"**100% natural latex**, made by the Dunlop process, in all three parts: two mattresses and one topper.\",\"fig\":{\"src\":\"__BASE__partners-f4c12b81207adf1854df.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 42%\",\"notes\":[{\"t\":\"Natural latex\",\"x\":4,\"y\":12,\"px\":30,\"py\":55},{\"t\":\"Moulded channels\",\"s\":\"Paths for air\",\"x\":96,\"y\":66,\"al\":\"r\",\"px\":62,\"py\":40}]},\"figAlt\":\"Close view of perforated natural latex\",\"row\":[{\"text\":\"Lift the Topper\",\"to\":{\"k\":\"study\",\"i\":2}},{\"text\":\"Where Latex Comes From\",\"to\":{\"k\":\"q\",\"t\":9,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Latex all the way\",\"b\":\"Some mattresses put a thin sheet of latex over springs or another foam. Here the latex is the mattress. It is what you touch and what carries you.\"},{\"h\":\"And in Extra Firm\",\"b\":\"Extra Firm adds two layers of coconut coir, a natural fibre, between layers of latex. They stiffen the core for a heavier body. Medium and Firm are latex alone.\"}]},{\"title\":\"Is anything glued?\",\"label\":\"Nothing is glued\",\"lead\":\"No. The two mattresses and the topper stay **three separate parts**, whichever cover arrangement you choose.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":136,\"body\":0,\"lift\":26,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"call\":[{\"p\":\"topper\",\"t\":\"The shared topper\",\"s\":\"Lies loose on both\"},{\"p\":\"a\",\"t\":\"Your mattress\"},{\"p\":\"b\",\"t\":\"Your partner’s mattress\"}],\"label\":\"Three loose parts: the shared topper above your mattress and your partner’s mattress\"}}],\"w\":524,\"h\":232,\"one\":1},\"figAlt\":\"Three separate parts: your mattress, your partner’s mattress and the shared topper\",\"row\":[{\"text\":\"The Three Finishes\",\"to\":{\"k\":\"study\",\"i\":4}},{\"text\":\"Changing Sides\",\"to\":{\"k\":\"q\",\"t\":2,\"q\":2,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Why that is useful\",\"b\":\"You can carry the parts upstairs one at a time, turn them one at a time and look after them one at a time. If one part ever needs attention, the others stay where they are.\"}]},{\"title\":\"Which cover finish should we choose?\",\"label\":\"The three finishes\",\"lead\":\"We recommend **separate covers**. Choose a shared cover if a **one-piece look** matters more to you. Nothing is glued in any of them.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"finish\":0,\"lift\":12,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"Three covers: one around each mattress and one around the topper\"},\"t\":\"Separate\",\"s\":\"Three covers\"},{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"finish\":1,\"lift\":12,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"Two covers: one around both mattresses and one around the topper\"},\"t\":\"Shared base\",\"s\":\"Two covers\"},{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"finish\":2,\"lift\":0,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"One cover around both mattresses and the topper\"},\"t\":\"All in one\",\"s\":\"One cover\"}],\"w\":524,\"h\":232},\"figAlt\":\"The three finishes: separate covers, a shared base cover, everything in one cover\",\"row\":[{\"text\":\"Compare Finishes\",\"to\":{\"k\":\"study\",\"i\":4}},{\"text\":\"Choose Finish\",\"to\":{\"k\":\"step\",\"role\":\"finish\"}}],\"dd\":[{\"h\":\"What changes\",\"b\":\"Only the covers. The two mattresses, their firmness and the topper are the same in all three.\"},{\"h\":\"How open is each?\",\"b\":\"Separate covers leave the most room for air between the parts and make each one easy to lift. One base cover tidies the lower half. One cover around everything gives the calmest line and is the most enclosed of the three.\"}]},{\"title\":\"What is inside Extra Firm?\",\"label\":\"Inside Extra Firm\",\"lead\":\"**Two layers of coconut coir** lie between layers of **natural latex**. The fibre stiffens the core; the latex keeps it alive.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":20,\"W\":136,\"body\":0,\"lift\":9,\"a\":{\"f\":\"m\",\"g\":1},\"b\":{\"f\":\"w\",\"g\":2},\"call\":[{\"p\":\"shared\",\"t\":\"Shared topper\",\"s\":\"Natural latex, 5 cm\"},{\"p\":\"coir1\",\"t\":\"Coconut coir\",\"s\":\"First layer\"},{\"p\":\"coir2\",\"t\":\"Coconut coir\",\"s\":\"Second layer\"},{\"p\":\"a\",\"t\":\"Firm\",\"s\":\"Natural latex alone\"}],\"label\":\"A cut through the bed: Firm is natural latex alone, Extra Firm has two layers of coconut coir between layers of latex\"}}],\"w\":524,\"h\":232,\"one\":1},\"figAlt\":\"A cut through the bed: Firm is natural latex alone, Extra Firm has two layers of coconut coir between layers of latex\",\"row\":[{\"text\":\"Touch the Bed\",\"to\":{\"k\":\"study\",\"i\":0}},{\"text\":\"Find Our Firmness\",\"to\":{\"k\":\"step\",\"role\":\"firmness\"}}],\"dd\":[{\"h\":\"Why coir?\",\"b\":\"Coir is the fibre from the husk of a coconut. It is springy and open, and it bends far less than latex. Two layers of it spread the load of a heavier body across more of the core.\"},{\"h\":\"About the drawing\",\"b\":\"It shows the order of the layers. It is not a measurement of their thickness.\"}]}],\"bandAs\":5},{\"title\":\"Sizes & Depths\",\"page\":1,\"qs\":[{\"title\":\"Which sizes can we choose?\",\"label\":\"Available sizes\",\"lead\":\"**Fourteen sizes**, from UK Double to Emperor XL. Each of you has **half the width** and the full length.\",\"fig\":{\"live\":\"table\",\"w\":524,\"h\":232,\"head\":[\"Bed\",\"Lengths\",\"Each mattress\"],\"rows\":[[\"UK Double 135\",\"190\",\"67.5 cm wide\"],[\"Euro Double 140\",\"200\",\"70 cm wide\"],[\"UK King 150\",\"200, 210, 220\",\"75 cm wide\"],[\"Euro King 160\",\"200, 210, 220\",\"80 cm wide\"],[\"Super King 180\",\"200, 210, 220\",\"90 cm wide\"],[\"Emperor 200\",\"200, 210, 220\",\"100 cm wide\"]]},\"figAlt\":\"Six bed widths, their lengths, and the width of each mattress\",\"row\":[{\"text\":\"Choose Size\",\"to\":{\"k\":\"step\",\"role\":\"size\"}},{\"text\":\"A Size Not Listed\",\"to\":{\"k\":\"q\",\"t\":6,\"q\":2,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Reading a size\",\"b\":\"A Super King of 180 × 200 cm is two mattresses of 90 × 200 cm and one topper of 180 × 200 cm. Your bed base should take the full 180 cm.\"},{\"h\":\"How much room do you need?\",\"b\":\"In a UK Double each of you has 67.5 cm, which is narrower than a single bed. If your room allows it, a King or wider gives both of you space to turn.\"}]},{\"title\":\"21 or 25 cm?\",\"label\":\"21 or 25 cm\",\"lead\":\"The topper is **5 cm in both**. The mattresses below are **16 cm** or **20 cm** each.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"dims\":1,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"21 cm: two mattresses of 16 cm under a shared topper of 5 cm\"},\"t\":\"21 cm\",\"s\":\"16 cm + 5 cm topper\"},{\"o\":{\"mode\":\"section\",\"core\":20,\"W\":112,\"body\":0,\"dims\":1,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"25 cm: two mattresses of 20 cm under a shared topper of 5 cm\"},\"t\":\"25 cm\",\"s\":\"20 cm + 5 cm topper\"}],\"w\":524,\"h\":232},\"figAlt\":\"21 cm is 16 plus 5; 25 cm is 20 plus 5\",\"row\":[{\"text\":\"Compare Depths\",\"to\":{\"k\":\"study\",\"i\":3}},{\"text\":\"Choose Depth\",\"to\":{\"k\":\"step\",\"role\":\"depth\"}}],\"dd\":[{\"h\":\"What more depth gives you\",\"b\":\"A deeper mattress has more latex beneath your shoulder and hip to work with. The firmness stays the one you chose: 25 cm is not softer than 21 cm.\"},{\"h\":\"Reading the height\",\"b\":\"21 and 25 cm are the nominal heights of the whole bed, mattress and topper together. Both sides are always the same height. Add your base to see how high you will sit.\"}]},{\"title\":\"What if our size is not listed?\",\"label\":\"A size not listed\",\"lead\":\"Send us the **width and length** of your bed. We make other sizes on request.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"Width and length\"},{\"t\":\"Your two weights\"},{\"t\":\"21 or 25 cm\"},{\"t\":\"Cover and finish\"}],\"num\":1},\"figAlt\":\"What to send us: width and length, your two weights, the depth, the cover and the finish\",\"row\":[{\"text\":\"Contact Us\",\"to\":{\"k\":\"contact\"}},{\"text\":\"Choose Size\",\"to\":{\"k\":\"step\",\"role\":\"size\"}}],\"dd\":[{\"h\":\"How a custom size is made\",\"b\":\"We divide the width in two and cut the topper to the whole. Tell us if your bed has a central rail or a footboard, and we will check that the join sits where it should.\"}]}],\"bandAs\":6},{\"title\":\"7-Zone System\",\"page\":1,\"qs\":[{\"title\":\"Which seven zones?\",\"label\":\"Which seven zones\",\"lead\":\"**Head**, **shoulders**, **upper back**, **lower back**, **pelvis**, **thighs** and **lower legs**.\",\"fig\":{\"clip\":\"zones\",\"w\":524,\"h\":232},\"figAlt\":\"Short film, no sound: seven zones appear beneath a sleeper on their side\",\"row\":[{\"text\":\"Zones for Two\",\"to\":{\"k\":\"q\",\"t\":7,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"What You Should Feel\",\"to\":{\"k\":\"q\",\"t\":3,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"What each part asks for\",\"b\":\"Your shoulder wants to settle, so its zone gives more. Your lower back and pelvis want to be held, so theirs resist more. The zones for head and legs keep the rest of you at ease.\"},{\"h\":\"What we do not promise\",\"b\":\"A mattress can support the position you sleep in. It does not treat a medical condition. If you have one, ask your doctor what suits you.\"}]},{\"title\":\"Do the zones work for both of us?\",\"label\":\"Zones for two\",\"lead\":\"Yes. Each mattress has **its own zones**, in the firmness chosen for **that person**.\",\"fig\":{\"live\":\"table\",\"w\":524,\"h\":232,\"head\":[\"\",\"Shoulders\",\"Pelvis\"],\"rows\":[[\"Medium side\",\"Gives more\",\"Holds steady\"],[\"Firmer side\",\"Gives, with more resistance\",\"Holds a heavier load\"]]},\"figAlt\":\"Zones on each side: the shoulder zone gives more and the pelvis zone holds steady, each in its own firmness\",\"row\":[{\"text\":\"See Both Sides\",\"to\":{\"k\":\"study\",\"i\":1}},{\"text\":\"How to Choose\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"If one of you is much taller\",\"b\":\"Zones follow an average body from head to foot. Lie with your head near the top of the mattress and your shoulders will fall in the right place. If you are very tall, choose a length of 210 or 220 cm.\"}]}],\"bandAs\":7},{\"title\":\"Ventilation\",\"page\":1,\"qs\":[{\"title\":\"How does air move?\",\"label\":\"How air moves\",\"lead\":\"Air travels through the **open cells** in the latex and the **channels** that run through it.\",\"fig\":{\"clip\":\"air\",\"w\":524,\"h\":232},\"figAlt\":\"Short film, no sound: a fine cloth lifts above perforated latex as air passes through\",\"row\":[{\"text\":\"Does the Finish Matter?\",\"to\":{\"k\":\"q\",\"t\":8,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"What Is Inside?\",\"to\":{\"k\":\"q\",\"t\":5,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Two kinds of path\",\"b\":\"The foam is made of small connected cells, so air passes from one to the next. Moulded channels add wider paths. When either of you moves, a little air is pushed through both.\"}]},{\"title\":\"Does the cover finish matter?\",\"label\":\"Does the finish matter?\",\"lead\":\"**Separate covers** leave the parts most open to the air. **One shared cover** encloses them more.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"finish\":0,\"lift\":12,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"Three covers: one around each mattress and one around the topper\"},\"t\":\"Separate\",\"s\":\"Most open\"},{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"finish\":1,\"lift\":12,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"Two covers: one around both mattresses and one around the topper\"},\"t\":\"Shared base\",\"s\":\"In between\"},{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"finish\":2,\"lift\":0,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"One cover around both mattresses and the topper\"},\"t\":\"All in one\",\"s\":\"Most enclosed\"}],\"w\":524,\"h\":232},\"figAlt\":\"Openness of the three finishes: separate covers are the most open, one cover is the most enclosed\",\"row\":[{\"text\":\"Compare Finishes\",\"to\":{\"k\":\"study\",\"i\":4}},{\"text\":\"Choose Finish\",\"to\":{\"k\":\"step\",\"role\":\"finish\"}}],\"dd\":[{\"h\":\"How much difference?\",\"b\":\"We describe an order here and not a measurement. The latex breathes in the same way in all three. What changes is how many layers of fabric lie between the parts.\"}]},{\"title\":\"Will we both be comfortable?\",\"label\":\"Warm and cool sleepers\",\"lead\":\"Your **bedding and room** matter as much as the mattress. Two duvets are often the simplest answer.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"Cover\",\"s\":\"Cotton feels airy; wool is warmer\"},{\"t\":\"Bedding\",\"s\":\"One duvet each, in your own weight\"},{\"t\":\"Room\",\"s\":\"Temperature and fresh air\"}]},\"figAlt\":\"What affects how warm you feel: the cover, the bedding and the room\",\"row\":[{\"text\":\"Compare the Covers\",\"to\":{\"k\":\"q\",\"t\":10,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"Choose Cover\",\"to\":{\"k\":\"step\",\"role\":\"cover\"}}],\"dd\":[{\"h\":\"When one is warm and one is cold\",\"b\":\"The mattress helps air and moisture to move. It does not set a temperature. If you argue over the duvet, borrow the Scandinavian habit: one bed, two duvets.\"}]}],\"bandAs\":8},{\"title\":\"Natural Latex\",\"page\":1,\"qs\":[{\"title\":\"Where does latex come from?\",\"label\":\"Where latex comes from\",\"lead\":\"From the **rubber tree**. The **Dunlop process** turns its white milk into a **100% natural latex mattress**.\",\"fig\":{\"src\":\"__BASE__partners-9202ac0db525a8dadebb.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 47%\",\"notes\":[{\"t\":\"Rubber tree\",\"x\":97,\"y\":12,\"al\":\"r\",\"px\":78,\"py\":30},{\"t\":\"Natural latex\",\"s\":\"White as milk\",\"x\":4,\"y\":14,\"px\":57,\"py\":60}]},\"figAlt\":\"Natural latex runs from the bark of a rubber tree into a collecting bowl\",\"row\":[{\"text\":\"The Latex Triad\",\"to\":{\"k\":\"q\",\"t\":9,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"What Is Inside?\",\"to\":{\"k\":\"q\",\"t\":5,\"q\":0,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"From the tree\",\"b\":\"Rubber trees give a milky sap when their bark is tapped. It is collected in small bowls, and it is where every one of our latex mattresses begins.\"},{\"h\":\"Into the mould\",\"b\":\"The liquid latex is whipped with air, poured into a mould and set with heat. The pins of the mould leave the channels you see in the finished foam.\"}]},{\"title\":\"What is the Latex Triad?\",\"label\":\"The Latex Triad\",\"lead\":\"**Density** carries you. **Elasticity** makes room for you. **Rapid recovery** follows you as you turn.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"Density\",\"s\":\"It carries you\"},{\"t\":\"Elasticity\",\"s\":\"It makes room\"},{\"t\":\"Rapid recovery\",\"s\":\"It follows you\"}],\"num\":1},\"figAlt\":\"The Latex Triad: density, elasticity and rapid recovery\",\"row\":[{\"text\":\"How Latex Responds\",\"to\":{\"k\":\"q\",\"t\":3,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"Density and ILD\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":3,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Why it matters for two\",\"b\":\"A Medium and a Firm mattress share the same three qualities. Only the balance changes. So the two sides feel related: one resists more, both answer at once.\"}]},{\"title\":\"How is it different from memory foam?\",\"label\":\"Compared with memory foam\",\"lead\":\"Latex **springs back quickly** after pressure lifts. Memory foam usually recovers **more slowly**.\",\"fig\":{\"live\":\"table\",\"w\":524,\"h\":232,\"head\":[\"\",\"Natural latex\",\"Memory foam\"],\"rows\":[[\"When pressure lifts\",\"Springs back quickly\",\"Usually recovers slowly\"],[\"As you turn\",\"Follows you at once\",\"Takes time to reshape\"],[\"Where you lie\",\"On the surface\",\"In the surface\"]],\"foot\":\"A general comparison. Individual products differ.\"},\"figAlt\":\"Natural latex springs back quickly; memory foam usually recovers more slowly\",\"row\":[{\"text\":\"How Latex Responds\",\"to\":{\"k\":\"q\",\"t\":3,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"How Long It Lasts\",\"to\":{\"k\":\"q\",\"t\":11,\"q\":1,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"If either of you has a latex allergy\",\"b\":\"This mattress contains natural rubber latex. If one of you is allergic to latex, ask your doctor before you choose it.\"}]}],\"bandAs\":9},{\"title\":\"Covers & Care\",\"page\":1,\"qs\":[{\"title\":\"Which covers can we choose?\",\"label\":\"Which covers\",\"lead\":\"**Organic Cotton**, **Cotton & Wool**, **Aloe Vera with Organic Cotton**, or **Cashmere with Silver Ions**.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"Organic Cotton\",\"img\":\"__BASE__partners-40cb4dd10c72436ae0e9.webp\"},{\"t\":\"Cotton & Wool\",\"img\":\"__BASE__partners-82dcaa489e7b196c538f.webp\"},{\"t\":\"Aloe Vera & Cotton\",\"img\":\"__BASE__partners-9034a5720f90b7adcf4d.webp\"},{\"t\":\"Cashmere & Silver Ions\",\"img\":\"__BASE__partners-23d20ce211b81dc582e9.webp\"}]},\"figAlt\":\"The four cover fabrics\",\"row\":[{\"text\":\"Choose Cover\",\"to\":{\"k\":\"step\",\"role\":\"cover\"}},{\"text\":\"Their Characteristics\",\"to\":{\"k\":\"q\",\"t\":10,\"q\":1,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Fabric and finish are two choices\",\"b\":\"The fabric is what you touch through the sheet. The finish is how the covers are arranged around the parts. You choose them one after the other, and any fabric goes with any finish.\"}]},{\"title\":\"How do they differ?\",\"label\":\"Their characteristics\",\"lead\":\"**Cotton** feels airy. **Wool** is warmer. The **Aloe Vera** fabric stretches gently. **Cashmere** has the softest touch.\",\"fig\":{\"live\":\"table\",\"w\":524,\"h\":232,\"head\":[\"\",\"Touch\",\"Good to know\"],\"rows\":[[\"Organic Cotton\",\"Airy, neutral\",\"All year round\"],[\"Cotton & Wool\",\"Airy or warm\",\"Two seasonal sides\"],[\"Aloe Vera & Cotton\",\"Smooth, elastic\",\"Moves with the latex\"],[\"Cashmere\",\"The softest touch\",\"With silver ions\"]]},\"figAlt\":\"The touch of the four cover fabrics compared\",\"row\":[{\"text\":\"Choose Cover\",\"to\":{\"k\":\"step\",\"role\":\"cover\"}},{\"text\":\"How to Wash Them\",\"to\":{\"k\":\"q\",\"t\":10,\"q\":2,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Two seasons in one cover\",\"b\":\"Cotton & Wool has cotton on one side and wool on the other. The cotton side is lighter for summer, the wool side is warmer for winter.\"}]},{\"title\":\"How do we wash the covers?\",\"label\":\"Washing\",\"lead\":\"Unzip the cover, wash it gently at **up to 40°C** and let it **dry completely**. Follow the care label.\",\"fig\":{\"src\":\"__BASE__partners-464b942a71a0a41983f1.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 55%\"},\"figAlt\":\"The finished bed in its quilted covers\",\"row\":[{\"text\":\"Choose Cover\",\"to\":{\"k\":\"step\",\"role\":\"cover\"}},{\"text\":\"The Three Finishes\",\"to\":{\"k\":\"study\",\"i\":4}}],\"dd\":[{\"h\":\"One at a time\",\"b\":\"With separate covers you can wash one while the others stay on the bed. A cover around everything is a larger piece: check that your machine has room for it.\"},{\"h\":\"Looking after the latex\",\"b\":\"Never wash the latex itself. Keep it dry and out of direct sunlight, and let air reach it from below.\"}]}],\"bandAs\":10},{\"title\":\"Quality & Order\",\"page\":1,\"qs\":[{\"title\":\"Which checks matter?\",\"label\":\"Which checks matter\",\"lead\":\"Ask us **which tests** cover the latex and which apply to **the fabric you choose**.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"The latex\",\"s\":\"Tests of the core material\"},{\"t\":\"The fabric\",\"s\":\"Tests of the cover you choose\"},{\"t\":\"The factory\",\"s\":\"How production is controlled\"}]},\"figAlt\":\"Three kinds of check: the latex, the fabric and the factory\",\"row\":[{\"text\":\"Contact Us\",\"to\":{\"k\":\"contact\"}},{\"text\":\"How Long It Lasts\",\"to\":{\"k\":\"q\",\"t\":11,\"q\":1,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Read the name on the document\",\"b\":\"A certificate belongs to what was tested. One may cover the latex, another a fabric, a third the way a factory works. Write to us with the cover you have in mind and we will send the current ones.\"}]},{\"title\":\"How long does it last?\",\"label\":\"How long it lasts\",\"lead\":\"The natural latex support system has a **15-year warranty**.\",\"fig\":{\"clip\":\"durability\",\"w\":524,\"h\":232},\"figAlt\":\"Short film, no sound: a press works natural latex again and again during quality control\",\"row\":[{\"text\":\"Compared with Memory Foam\",\"to\":{\"k\":\"q\",\"t\":9,\"q\":2,\"tab\":\"qa\"}},{\"text\":\"Contact Us\",\"to\":{\"k\":\"contact\"}}],\"dd\":[{\"h\":\"Made to recover\",\"b\":\"Dunlop latex is dense and resilient. It is chosen to keep its shape through years of small movements, from both of you. The film shows a press working latex during quality control.\"},{\"h\":\"What helps it last\",\"b\":\"A level base with air beneath it, a dry room and a cover washed as its label says. Ask us for the warranty terms with your order.\"}]},{\"title\":\"How is it made?\",\"label\":\"Made to order\",\"lead\":\"We make it to the **pair, size, depth, cover and finish** you confirm.\",\"fig\":{\"live\":\"cards\",\"w\":524,\"h\":232,\"cards\":[{\"t\":\"Pair\"},{\"t\":\"Size\"},{\"t\":\"Depth\"},{\"t\":\"Cover\"},{\"t\":\"Finish\"}],\"num\":1},\"figAlt\":\"Five choices make your bed: pair, size, depth, cover and finish\",\"row\":[{\"text\":\"Find Our Firmness\",\"to\":{\"k\":\"step\",\"role\":\"firmness\"}},{\"text\":\"What Is Included?\",\"to\":{\"k\":\"q\",\"t\":11,\"q\":3,\"tab\":\"qa\"}}],\"dd\":[{\"h\":\"Before we begin\",\"b\":\"Nothing waits on a shelf. Read your five choices once more on the review screen: that is the bed we make. We confirm the delivery date for your order and address.\"}]},{\"title\":\"What is included?\",\"label\":\"What is included\",\"lead\":\"Two mattresses, one topper, their covers and **two Classic latex pillows**.\",\"fig\":{\"src\":\"__BASE__partners-48cf4e230d212dece3d4.webp\",\"w\":524,\"h\":232,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"50% 45%\"},\"figAlt\":\"Classic latex pillow\",\"row\":[{\"text\":\"Our Selection\",\"to\":{\"k\":\"step\",\"role\":\"firmness\"}},{\"text\":\"The Three Finishes\",\"to\":{\"k\":\"study\",\"i\":4}}],\"dd\":[{\"h\":\"Your bed base\",\"b\":\"You need one level base for the full width. If your bed has slats, two halves or an adjustable frame, tell us before you order and we will check it against the pair and the finish you prefer.\"}]}],\"bandAs\":11}],\"band\":[0,1,2,3,4,5,6,7,8,9,10,11],\"index\":[[[0,1,2],[3,4,5]],[[6,7,8],[9,10,11]]],\"gallery\":[{\"img\":\"__BASE__partners-85c562ed6da505129f0f.webp\",\"thumb\":\"__BASE__partners-85c562ed6da505129f0f.webp\",\"title\":\"Two mattresses, one topper\",\"caption\":\"Two mattresses, one topper\",\"alt\":\"The bed from its foot end without covers: two latex mattresses under one topper\",\"about\":{\"k\":\"q\",\"t\":0,\"q\":1,\"tab\":\"qa\"}},{\"img\":\"__BASE__partners-098f58f59403ca4d0441.webp\",\"thumb\":\"__BASE__partners-098f58f59403ca4d0441.webp\",\"title\":\"The topper rolled back\",\"caption\":\"The topper rolled back\",\"alt\":\"The topper rolled back to show the two separate mattresses\",\"about\":{\"k\":\"q\",\"t\":4,\"q\":0,\"tab\":\"qa\"}},{\"img\":\"__BASE__partners-13125f4af961a73befad.webp\",\"thumb\":\"__BASE__partners-13125f4af961a73befad.webp\",\"title\":\"From the corner\",\"caption\":\"From the corner\",\"alt\":\"Two latex mattresses under one full-width topper, seen from the corner\",\"about\":{\"k\":\"q\",\"t\":5,\"q\":1,\"tab\":\"qa\"}},{\"img\":\"__BASE__partners-464b942a71a0a41983f1.webp\",\"thumb\":\"__BASE__partners-464b942a71a0a41983f1.webp\",\"title\":\"In its covers\",\"caption\":\"In its covers\",\"alt\":\"The finished bed in quilted covers, with the join between the two mattresses\",\"about\":{\"k\":\"q\",\"t\":5,\"q\":2,\"tab\":\"qa\"}},{\"img\":\"__BASE__partners-8535ffea940cb3c1f2c9.webp\",\"thumb\":\"__BASE__partners-8535ffea940cb3c1f2c9.webp\",\"title\":\"Together\",\"caption\":\"Together\",\"alt\":\"A couple asleep, side by side\",\"about\":{\"k\":\"q\",\"t\":0,\"q\":0,\"tab\":\"qa\"}},{\"img\":\"__BASE__partners-f4c12b81207adf1854df.webp\",\"thumb\":\"__BASE__partners-f4c12b81207adf1854df.webp\",\"title\":\"The latex, close\",\"caption\":\"The latex, close\",\"alt\":\"Close view of perforated natural latex\",\"about\":{\"k\":\"q\",\"t\":8,\"q\":0,\"tab\":\"qa\"}},{\"img\":\"__BASE__partners-9b81ba62f54aeba034f0.webp\",\"thumb\":\"__BASE__partners-9b81ba62f54aeba034f0.webp\",\"title\":\"Side sleeping\",\"caption\":\"Side sleeping\",\"alt\":\"A sleeper on their side on natural latex\",\"about\":{\"k\":\"q\",\"t\":3,\"q\":0,\"tab\":\"qa\"}},{\"img\":\"__BASE__partners-9202ac0db525a8dadebb.webp\",\"thumb\":\"__BASE__partners-9202ac0db525a8dadebb.webp\",\"title\":\"Where it begins\",\"caption\":\"Where it begins\",\"alt\":\"Natural latex runs from the bark of a rubber tree into a collecting bowl\",\"about\":{\"k\":\"q\",\"t\":9,\"q\":0,\"tab\":\"qa\"}}],\"selPhoto\":\"__BASE__partners-858e6f7095bade6fb450.webp\",\"touch\":{\"title\":\"Touch the Bed\",\"base\":\"__BASE__partners-a0b686581e90093fb88c.webp\",\"apart\":\"Take It Apart\",\"together\":\"Put It Together\",\"done\":\"Complete\",\"top\":\"__BASE__partners-eac75abdaa1096559e50.webp\",\"alt\":\"The bed in its three parts: two separate natural latex mattresses side by side and one shared topper above them\",\"note\":\"The glow shows how far a body settles, the arrows how firmly the latex answers. An illustration.\",\"intro\":{\"h\":\"Two mattresses, one bridge\",\"b\":\"Below, a **100% natural latex mattress** for each of you. Above, the topper that joins them. Tap a part of the picture: it lights up and tells you what it does.\"},\"parts\":{\"L\":{\"n\":\"Left side\",\"h\":\"The left side belongs to one of you\",\"b\":\"Give it the firmness its sleeper needs. **The right side does not change.**\"},\"R\":{\"n\":\"Right side\",\"h\":\"The right side belongs to the other\",\"b\":\"Give it a firmness of its own. **The left side does not change.**\"},\"T\":{\"n\":\"Shared topper\",\"h\":\"The topper is the bridge\",\"b\":\"One piece of natural latex, 5 cm thick and as wide as the bed.\",\"pts\":[\"It **covers the join**, so you share one surface\",\"It adds a **gentler first touch** for both of you\",\"It leaves the **support** to the mattress beneath each of you\"]},\"J\":{\"n\":\"The join\",\"h\":\"Separate below, and not glued\",\"b\":\"Because the two mattresses are separate, each side can be tuned alone. Lay them left or right as suits you, even inside one cover.\"}},\"grades\":[\"**Medium** gives more, so a lighter body can settle. 100% natural latex.\",\"**Firm** answers harder and holds a heavier body up. 100% natural latex.\",\"**Extra Firm** adds two layers of coconut coir between layers of natural latex, for the most resistance.\"],\"swap\":\"Swap the Two Sides\",\"left\":\"Left\",\"right\":\"Right\",\"choose\":\"Choose This Pair\",\"same\":\"Both sides are the same now. This bed comes in mixed pairs, so change one side, or look at a single mattress.\"},\"studies\":[{\"title\":\"Touch the Bed\",\"sub\":\"Tap a side, the topper or the join. The part lights up and explains itself.\",\"touch\":1,\"alt\":\"The bed in its three parts\",\"items\":[],\"fig\":null,\"kicker\":\"A CLOSER LOOK   /   01\"},{\"title\":\"See Both Sides\",\"sub\":\"The bed from above, and below it the same bed from its foot end.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"bed\",\"W\":180,\"L\":200,\"a\":{\"f\":\"w\",\"g\":0,\"kg\":62,\"cm\":167},\"b\":{\"f\":\"m\",\"g\":1,\"kg\":95,\"cm\":183},\"words\":2,\"call\":[{\"p\":\"topper\",\"t\":\"Shared topper\",\"s\":\"5 cm of natural latex\"},{\"p\":\"channel\",\"t\":\"Ventilation channels\"},{\"p\":\"b\",\"t\":\"More arrows, more resistance\",\"s\":\"Firm answers harder than Medium\"}],\"label\":\"The bed from above and from its foot end: a lighter person on Medium, a heavier person on Firm, one topper across both\"}}],\"w\":842,\"h\":616,\"one\":1},\"alt\":\"The bed from above and from its foot end: a lighter person on Medium, a heavier person on Firm, one topper across both\",\"items\":[{\"num\":\"01\",\"h\":\"Your side\",\"b\":\"A full mattress, half the width of the bed, in the firmness that suits you.\"},{\"num\":\"02\",\"h\":\"Their side\",\"b\":\"Another mattress of the same size and height, in another firmness.\"},{\"num\":\"03\",\"h\":\"A similar level\",\"b\":\"Each side gives way to its own sleeper, so you rest at a similar level. A drawing, not a measurement.\"}],\"cta\":{\"text\":\"Find Our Firmness\",\"to\":{\"k\":\"step\",\"role\":\"firmness\"}},\"kicker\":\"A CLOSER LOOK   /   02\"},{\"title\":\"Lift the Topper\",\"sub\":\"Roll it back and you find two mattresses.\",\"fig\":{\"src\":\"__BASE__partners-098f58f59403ca4d0441.webp\",\"w\":842,\"h\":616,\"labels\":[{\"text\":\"01\",\"x\":520,\"y\":108,\"size\":16},{\"text\":\"02\",\"x\":236,\"y\":372,\"size\":16},{\"text\":\"03\",\"x\":452,\"y\":430,\"size\":16}],\"links\":[],\"wide\":true,\"pos\":\"50% 50%\"},\"alt\":\"The topper rolled back to show the two separate latex mattresses\",\"items\":[{\"num\":\"01\",\"h\":\"The shared topper\",\"b\":\"One piece of latex, 5 cm thick and as wide as the bed.\"},{\"num\":\"02\",\"h\":\"One mattress\",\"b\":\"Natural Dunlop latex in the firmness of the person above it.\"},{\"num\":\"03\",\"h\":\"The other mattress\",\"b\":\"The same size and height, in its own firmness. Nothing is glued to anything.\"}],\"cta\":{\"text\":\"What the Topper Does\",\"to\":{\"k\":\"q\",\"t\":4,\"q\":0,\"tab\":\"qa\"}},\"kicker\":\"A CLOSER LOOK   /   03\"},{\"title\":\"Compare Depths\",\"sub\":\"The same topper. More or less latex beneath it.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"dims\":1,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"21 cm: two mattresses of 16 cm under a shared topper of 5 cm\"},\"t\":\"21 cm\",\"s\":\"16 cm + 5 cm topper\"},{\"o\":{\"mode\":\"section\",\"core\":20,\"W\":112,\"body\":0,\"dims\":1,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"25 cm: two mattresses of 20 cm under a shared topper of 5 cm\"},\"t\":\"25 cm\",\"s\":\"20 cm + 5 cm topper\"}],\"w\":842,\"h\":616,\"col\":1},\"alt\":\"21 cm is two 16 cm mattresses with a 5 cm topper; 25 cm is two 20 cm mattresses with a 5 cm topper\",\"items\":[{\"num\":\"01\",\"h\":\"21 cm\",\"b\":\"Two mattresses of 16 cm and the topper. Lighter to move and lower to sit on.\"},{\"num\":\"02\",\"h\":\"25 cm\",\"b\":\"Two mattresses of 20 cm and the topper. More latex beneath your shoulder and hip.\"},{\"num\":\"03\",\"h\":\"Always level\",\"b\":\"Both sides have the same height, whatever their firmness.\"}],\"cta\":{\"text\":\"Choose Depth\",\"to\":{\"k\":\"step\",\"role\":\"depth\"}},\"kicker\":\"A CLOSER LOOK   /   04\"},{\"title\":\"Three Ways to Finish\",\"sub\":\"The same three parts, dressed in three ways.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"finish\":0,\"lift\":12,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"Three covers: one around each mattress and one around the topper\"},\"t\":\"Separate\",\"s\":\"Three covers\"},{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"finish\":1,\"lift\":12,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"Two covers: one around both mattresses and one around the topper\"},\"t\":\"Shared base\",\"s\":\"Two covers\"},{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"finish\":2,\"lift\":0,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"One cover around both mattresses and the topper\"},\"t\":\"All in one\",\"s\":\"One cover\"}],\"w\":842,\"h\":616,\"col\":1},\"alt\":\"Three finishes at the same scale: separate covers, one base cover with a separate topper, everything in one cover\",\"items\":[{\"num\":\"01\",\"h\":\"Separate, our recommendation\",\"b\":\"Three covers. The most open, and the easiest to lift, turn and wash.\"},{\"num\":\"02\",\"h\":\"Shared base\",\"b\":\"Two covers. The mattresses look like one, the topper lifts off.\"},{\"num\":\"03\",\"h\":\"All in one\",\"b\":\"One cover. The calmest line, and the most enclosed.\"}],\"cta\":{\"text\":\"Choose Finish\",\"to\":{\"k\":\"step\",\"role\":\"finish\"}},\"kicker\":\"A CLOSER LOOK   /   05\"},{\"title\":\"Partners or Dual Plush?\",\"sub\":\"Two ideas that are easily confused.\",\"fig\":{\"duos\":[{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"lift\":10,\"push\":1,\"a\":{\"f\":\"w\",\"g\":0},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"Partners: two mattresses side by side under one topper\"},\"t\":\"Partners\",\"s\":\"Two firmnesses, side by side\"},{\"o\":{\"mode\":\"section\",\"core\":16,\"W\":112,\"body\":0,\"lift\":10,\"push\":1,\"one\":1,\"a\":{\"f\":\"w\",\"g\":1},\"b\":{\"f\":\"m\",\"g\":1},\"label\":\"Botanic Dual Plush: one mattress under one topper\"},\"t\":\"Botanic Dual Plush\",\"s\":\"Two firmnesses, one above the other\"}],\"w\":842,\"h\":616,\"col\":1},\"alt\":\"Partners has two mattresses side by side under one topper; Botanic Dual Plush has one mattress under one topper\",\"items\":[{\"num\":\"01\",\"h\":\"Partners\",\"b\":\"For two people who need different support. The difference runs left to right.\"},{\"num\":\"02\",\"h\":\"Botanic Dual Plush\",\"b\":\"For support below and a gentler surface above. The difference runs top to bottom.\"},{\"num\":\"03\",\"h\":\"Which one?\",\"b\":\"If your two weights point to two firmnesses, look at Partners. If they point to one, look at Dual Plush.\"}],\"cta\":{\"text\":\"Is It for Me?\",\"to\":{\"k\":\"fit\"}},\"kicker\":\"A CLOSER LOOK   /   06\"}],\"fit\":{\"kicker\":\"WHO IT IS FOR\",\"title\":\"Is It for Me?\",\"img\":{\"src\":\"__BASE__partners-8535ffea940cb3c1f2c9.webp\",\"w\":500,\"h\":374,\"labels\":[],\"links\":[],\"wide\":true,\"pos\":\"46% 50%\"},\"alt\":\"A couple asleep, side by side\",\"items\":[{\"h\":\"You need two firmnesses\",\"b\":\"Your weights fall in **different ranges**, or one of you likes a mattress the other cannot sleep on. This bed was made for you.\"},{\"h\":\"You both match\",\"b\":\"One mattress is simpler. Compare **Botanic Original**, or **Dual Plush** for a separate comfort layer.\",\"more\":[{\"text\":\"Botanic Original\",\"to\":{\"k\":\"external\",\"url\":\"https://divinedunlop.com/products/botanic-original-100-organic-latex-mattress-dunlop\"}},{\"text\":\"Botanic Dual Plush\",\"to\":{\"k\":\"external\",\"url\":\"https://divinedunlop.com/products/botanic-dual-plush-100-organic-latex-mattress-organic-latex-topper\"}}]},{\"h\":\"You want no join at all\",\"b\":\"The topper softens the join but does not remove it. If that would trouble you, choose a **single mattress**.\"},{\"h\":\"You are not sure\",\"b\":\"Send us both weights, heights and sleeping positions. We will tell you plainly what we would choose.\"}],\"how\":{\"text\":\"See Both Sides\",\"to\":{\"k\":\"study\",\"i\":1}},\"choose\":{\"text\":\"Find Our Firmness\",\"to\":{\"k\":\"step\",\"role\":\"firmness\"}}},\"stepPages\":{\"pair\":{\"how\":{\"text\":\"How Is Firmness Chosen?\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":0,\"tab\":\"qa\"}}},\"size\":{\"links\":[]},\"depth\":{\"head\":\"The same height on both sides\",\"text\":\"The topper is 5 cm in both. A deeper mattress has more latex beneath your shoulder and hip; you choose firmness separately.\",\"compare\":{\"text\":\"Compare Depths\",\"to\":{\"k\":\"study\",\"i\":3}},\"links\":[]},\"cover\":{\"links\":[{\"text\":\"Compare the Covers\",\"to\":{\"k\":\"q\",\"t\":10,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"Washing\",\"to\":{\"k\":\"q\",\"t\":10,\"q\":2,\"tab\":\"qa\"}}]},\"finish\":{\"head\":\"Only the covers change\",\"text\":\"The two mattresses, their firmness and the topper are the same in all three. Nothing is glued in any of them.\",\"compare\":{\"text\":\"Compare Finishes\",\"to\":{\"k\":\"study\",\"i\":4}},\"links\":[]}},\"fabrics\":[\"Organic Cotton\",\"Cotton & Wool\",\"Aloe Vera & Organic Cotton\",\"Cashmere & Silver Ions\"],\"clips\":{\"air\":{\"id\":\"v0\",\"cap\":\"Air through latex\",\"alt\":\"Short film, no sound: a fine cloth lifts above perforated latex as air passes through\",\"poster\":\"__BASE__partners-e15f5bba2a16679bab11.jpg\",\"file\":\"https://media.divinedunlop.com/videos/natural-latex-airflow-ventilation-channels.mp4\"},\"zones\":{\"id\":\"v1\",\"cap\":\"Seven zones\",\"alt\":\"Short film, no sound: seven zones appear beneath a sleeper on their side, with an arrow for how firmly each one answers\",\"poster\":\"__BASE__partners-b402dbbaafca13b7375d.jpg\",\"file\":\"https://media.divinedunlop.com/ddtv/ambient-seven-zones-66afa559a28a1b1cb49d.mp4\"},\"origin\":{\"id\":\"v2\",\"cap\":\"Natural origin\",\"alt\":\"Short film, no sound: latex collected from the rubber tree and made into Dunlop latex foam\",\"poster\":\"__BASE__partners-9f2d140fb1108e50a0dd.jpg\",\"file\":\"https://media.divinedunlop.com/videos/natural-latex-milk-to-foam-origin.mp4\"},\"durability\":{\"id\":\"v3\",\"cap\":\"Quality control\",\"t0\":5,\"alt\":\"Short film, no sound: a press works natural latex again and again during quality control\",\"poster\":\"__BASE__partners-fb8b0667ddbc896def30.jpg\",\"file\":\"https://media.divinedunlop.com/videos/natural-latex-durability-pressure-test.mp4\"},\"elastic\":{\"id\":\"v4\",\"cap\":\"How latex flexes and returns\",\"fit\":\"contain\",\"alt\":\"Short film, no sound: natural latex bends and returns to flat\",\"poster\":\"__BASE__partners-5bec51f8d2d69ae100d7.jpg\",\"file\":\"https://media.divinedunlop.com/videos/natural-latex-elasticity-adjustable-bed.mp4\"}},\"film\":{\"poster\":\"__BASE__partners-464b942a71a0a41983f1.webp\"},\"coverTex\":[\"__BASE__partners-40cb4dd10c72436ae0e9.webp\",\"__BASE__partners-82dcaa489e7b196c538f.webp\",\"__BASE__partners-9034a5720f90b7adcf4d.webp\",\"__BASE__partners-23d20ce211b81dc582e9.webp\"]}".split('__BASE__').join(window.__DDTVX_CONFIG.base));
    var D18 = { covers: (C.coverTex || []).map(function (s) { return { img: s }; }) };
    var FIN = null;   /* Revision 19.1: the Dual Plush finish drawings of Revision 18 (Two covers / One cover), as published there */   /* the Revision 18 product data, used only to hand the Classic View's own drawings the objects they know */
    var M = C.model, STEPS = M.steps, ROLES = STEPS.reduce(function (a, s) { a.push(s.role); if (s.also) a.push(s.also); return a; }, []);
    var KEY = 'ddtv-v3:' + M.key, DP = M.key === 'botanic-dual-plush';
    var BW = 1560, BH = 960;

    R.innerHTML = '<style>' + CSS + '</style><div class="v3" id="v3" style="' + Object.keys(M.palette).map(function (k) { return '--' + k + ':' + M.palette[k]; }).join(';') + '">' +
      '<div class="st" id="st" role="application" aria-roledescription="Interactive product guide" aria-label="' + esc(M.name.join(' ')) + ': interactive product guide">' +
      '<header class="hd" id="hd"></header><div class="mn" id="mn"></div><aside class="rt" id="rt" aria-label="Your Selection"></aside>' +
      '<div class="ov" id="ov" hidden></div><div class="toast" id="toast" role="status" aria-live="polite"></div></div></div>';
    var W = R.querySelector('#v3'), ST = R.querySelector('#st');
    function $(s) { return R.querySelector(s); }
    function $$(s) { return [].slice.call(R.querySelectorAll(s)); }
    function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    /* the book's emphasis: **word** is Chillax 600 */
    function rich(s) { return esc(s).replace(/\*\*([\s\S]+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<span class="pbr"></span>'); }   /* Revision 19.2: a line break in the copy is a paragraph break */
    function plain(s) { return String(s || '').replace(/\*\*/g, ''); }
    function pad(n) { return (n < 10 ? '0' : '') + n; }

    /* ---------- the stage: the 1560 x 960 frame of the book, scaled to the width the page gives it ---------- */
    /* Revision 19: a tablet held upright gets its own composition, 1166 units wide (the menu on a second row, Your Selection under the
       screen, A Closer Look stacked), so its text is about a third larger than the 1560 frame scaled down; the phone has its own file */
    var PW = 1166;
    function portrait(w) { return w < 1100 && (window.innerHeight || 0) > (window.innerWidth || 0) * 1.05; }
    function stageHeight(pt) {
      if (!pt) return BH;
      var k = S && S.at ? S.at.k : 'home';
      return k === 'study' ? 1520 : (k === 'all' || k === 'research') ? 1040 : 1346;
    }
    function fit() {
      var w = W.clientWidth || (R.host && R.host.clientWidth) || BW, pt = portrait(w), bw = pt ? PW : BW;
      W.classList.toggle('pt', pt);
      var u = Math.max(0.42, Math.min(1, w / bw));
      W.style.setProperty('--u', u.toFixed(4) + 'px');
      ST.style.width = Math.round(bw * u) + 'px'; ST.style.height = Math.round(stageHeight(pt) * u) + 'px';
      if (pt) {   /* upright: the stage ends under the lowest card of this screen */
        var top = ST.getBoundingClientRect().top, low = 0;
        [].slice.call(R.querySelectorAll('#mn > *, #rt')).forEach(function (e) { if (e.hidden) return; var b = e.getBoundingClientRect(); if (b.height) low = Math.max(low, b.bottom - top); });
        if (low) ST.style.height = Math.round(Math.max(low + 26 * u, (S.at.k === 'research' ? 1040 : 960) * u)) + 'px';
      }
    }
    if (window.ResizeObserver) { try { new ResizeObserver(fit).observe(W); } catch (e) { /* the resize event does it */ } }
    window.addEventListener('resize', fit);

    var IC = {
      ch: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5l5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      hm: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 11.4L12 4.2l8.4 7.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.2 10v9h4.1v-5.2h3.4V19h4.1v-9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      bk: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      ok: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor"/><path d="M5.6 10.4l2.9 2.9 5.9-6.1" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      pl: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4l10 6-10 6z" fill="currentColor"/></svg>',
      x: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
      cam: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6.5A1.5 1.5 0 014.5 5h2l1-1.5h5L13.5 5h2A1.5 1.5 0 0117 6.5v8A1.5 1.5 0 0115.5 16h-11A1.5 1.5 0 013 14.5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="10" cy="10.5" r="2.8" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
      tap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11.5V5.2a1.7 1.7 0 013.4 0v5.3m0-1.3a1.7 1.7 0 013.4 0v1.6m0-.6a1.7 1.7 0 013.2.8v4.2c0 3.6-2.5 6.3-6 6.3h-.6c-2.1 0-3.6-.9-4.8-2.6L4.6 15a1.6 1.6 0 012.5-2l1.9 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.4 4.6l-1.6-1M3.6 7.6H1.8M14.6 4.6l1.6-1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
    };

    /* ---------- the shop's options -> the television's data (D). The host maps both sides with the same keys. ---------- */
    var D = { sizes: [], depths: [], covers: [], finishes: [] };
    function readOptions() {
      if (!H.options) return false;
      D.sizes = H.options('size').map(function (o) {
        var m = /(\d{2,3})\s*[x×]\s*(\d{2,3})/.exec(o.text); if (!m) return null;
        var name = o.text.slice(0, m.index).replace(/[\s:–-]+$/, '').trim();
        return { dims: [+m[1], +m[2]], name: name, text: o.text, mod: o.mod };
      }).filter(Boolean);
      D.depths = H.options('depth').map(function (o) { var m = /(\d{2})\s*cm/i.exec(o.text); return m ? { cm: +m[1], text: o.text, mod: o.mod } : null; }).filter(Boolean);
      D.covers = [];
      H.options('cover').forEach(function (o) {
        var t = o.text, k = /cashmere|silver/i.test(t) ? 3 : /aloe/i.test(t) ? 2 : /wool/i.test(t) ? 1 : /cotton/i.test(t) ? 0 : -1;
        if (k >= 0) D.covers[k] = { i: k, name: C.fabrics[k], text: t, mod: o.mod };
      });
      D.finishes = [];
      var askable = D.sizes.some(function (z) { return z.mod > 0; }); D.sizes.forEach(function (z) { z.ask = askable && !z.mod; });
      H.options('finish').forEach(function (o) { var k0 = o.key == null ? -1 : +o.key; if (M.finishes[k0]) D.finishes[k0] = { i: k0, name: M.finishes[k0].name, text: o.text, mod: o.mod }; });
      if (DP) H.options('finish').forEach(function (o) {   /* the host keys it 0 = separate covers, 1 = one shared cover */
        var t = o.text, k = /under\s+one|one\s+cover|shared/i.test(t) ? 1 : /separate/i.test(t) ? 0 : -1;
        if (k >= 0) D.finishes[k] = { i: k, name: M.finishes[k].name, text: t, mod: o.mod };
      });
      D.firmMod = {};   /* the shop's modifier of each firmness, by the host's own key (Revision 18: the Power Mix +£88) */
      H.options('firmness').forEach(function (o) { if (o.key) D.firmMod[o.key] = o.mod; });
      return D.sizes.length > 0;
    }
    readOptions();

    /* ---------- state ---------- */
    var S = { view: 'tv', at: { k: 'home' }, ht: 0, ret: null, from: null, kg: '', cm: '', bagged: '', p: [{ f: 'w', kg: '', cm: '' }, { f: 'm', kg: '', cm: '' }], g: [null, null], u: 'kg', sw: false, hold: '', auto: false };
    ROLES.forEach(function (r) { S[r] = null; });
    try {   /* the reading place and the guide's inputs are kept for this visit (the choices themselves live in the shop's own dropdowns) */
      var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (saved && saved.at) { S.at = saved.at; S.ht = saved.ht || 0; S.kg = saved.kg || ''; S.cm = saved.cm || ''; S.ret = saved.ret || null; S.from = saved.from || null; if (saved.p && saved.p.length === 2) S.p = saved.p; S.u = saved.u === 'st' ? 'st' : 'kg'; S.sw = !!saved.sw; }
    } catch (e) { /* private mode: start at the beginning */ }
    function keep() { try { sessionStorage.setItem(KEY, JSON.stringify({ at: S.at, ht: S.ht, kg: S.kg, cm: S.cm, ret: S.ret, from: S.from, p: S.p, u: S.u, sw: S.sw })); } catch (e) { /* nothing to keep */ } }

    function qOf(at) { var t = C.topics[at.t]; return t && t.qs[at.q]; }

    /* ---------- the choices ---------- */
    function stepOf(role) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].role === role || STEPS[i].also === role) return STEPS[i]; return null; }
    function keyOf(role) {
      var v = S[role]; if (v == null) return null;
      if (role === 'size') return v.dims ? v.dims.join('x') : null;
      if (role === 'depth') return String(v.cm);
      if (role === 'firmness') return String(v);
      return v.i != null ? String(v.i) : null;
    }
    function bandOf(v) { var B = M.firmness.bands; for (var i = 0; i < B.length; i++) if (B[i].key === v) return B[i]; return null; }
    function sizeText(v) { return v ? (v.name ? v.name + ' / ' : '') + v.dims[0] + ' × ' + v.dims[1] + ' cm' : ''; }
    function valueText(role) {
      var v = S[role]; if (v == null) return '';
      if (role === 'size') return sizeText(v);
      if (role === 'depth') { var d = M.depths[v.cm]; return v.cm + ' cm' + (DP && d ? ' / ' + d.short : ''); }
      if (role === 'firmness') { var b = bandOf(v); return b ? (DP ? b.title + ' / ' + b.show : b.title) : String(v); }
      return v.name || '';
    }
    /* a step's line in Your Selection and the review: the confirmed value(s), or what is still open */
    function stepValue(s) {
      if (s.also) { var a = valueText(s.role), b = valueText(s.also); return a && b ? a + ' / ' + b : a ? a + ' / choose the finish' : b ? 'Choose the fabric / ' + b : ''; }
      if (s.role === 'firmness' && S.hold) return 'Still to match';
      if (s.role === 'size' && S.size && S.size.ask) return S.size.name + ' / price on request';
      return valueText(s.role);
    }
    function stepDone(s) { if ((s.role === 'firmness' && S.hold) || (s.role === 'size' && S.size && S.size.ask)) return false; return keyOf(s.role) != null && (!s.also || keyOf(s.also) != null); }
    function missing() { return STEPS.filter(function (s) { return !stepDone(s); }); }
    function signature() { return missing().length ? '' : ROLES.map(function (r) { return r + '=' + keyOf(r); }).join('|'); }
    function choose(role, v, opts) {
      opts = opts || {};
      S[role] = v;
      try { H.after(); } catch (e) { /* the shop catches up on its next look */ }
      draw();
      var s = stepOf(role);
      toast(opts.toast || (s.title.replace(/^Choose /, '') + ': ' + valueText(role) + (missing().length ? '' : ' / Your selection is complete')));
      if (opts.stay) return;
      /* a choice on a step leads to the next open step (or the review when all are made); the order stays free */
      if (S.at.k === 'step' && stepDone(s) && stepOf(S.at.role) === s) {
        clearTimeout(choose.t);
        choose.t = setTimeout(function () { if (S.at.k === 'step' && stepOf(S.at.role) === s) go(nextAfter(s)); }, 750);
      }
    }
    function nextAfter(s) {
      var i = STEPS.indexOf(s), open = missing();
      for (var j = 1; j <= STEPS.length; j++) { var n = STEPS[(i + j) % STEPS.length]; if (open.indexOf(n) >= 0) return { k: 'step', role: n.role }; }
      return { k: 'review' };
    }

    /* the guide: the rules already in force (Revision 18). A suggestion is shown, never chosen.
       - 'dual': by weight, under 60 kg Light Mix, under 95 kg Safe Mix, then Power Mix; limits 30–250 kg
       - 'original': DDFirmnessCore of the approved start, by weight and height; limits 30–250 kg, 120–230 cm */
    function num(v) { var n = parseFloat(String(v).replace(',', '.')); return isFinite(n) && n > 0 ? n : null; }
    function suggestion() {
      var kg = num(S.kg), cm = num(S.cm), L = (window.DDFirmnessCore && DDFirmnessCore.limits) || { weight: [30, 250], height: [120, 230] };
      if (kg == null) return null;
      kg = Math.round(kg);
      if (kg < L.weight[0] || kg > L.weight[1]) return { outside: true };
      if (M.firmness.rule === 'dual') return { i: kg < 60 ? 0 : kg < 95 ? 1 : 2 };
      if (cm == null) return null;
      cm = Math.round(cm);
      if (cm < L.height[0] || cm > L.height[1] || !window.DDFirmnessCore) return { outside: true };
      var d = DDFirmnessCore.recommend(kg, cm).display, k = { 'SOFT': 0, 'MEDIUM': 1, 'FIRM': 2, 'EXTRA FIRM': 3 }[d];
      return k == null ? { outside: true } : { i: k, specialist: k === 3 };
    }

    /* ---------- the shop's price: its own texts, nothing calculated here ---------- */
    function shopNow() { var p = null; try { p = H.shop ? H.shop(S) : null; } catch (e) { p = null; } return p && p.cur && p.cur !== '…' ? p : null; }

    /* a choice's price on its card, as in Revision 18: the shop's own modifier of that option; while the shop shows an offer (an earlier
       price struck through), the same share is taken off, as the shop does on the total. Nothing else is calculated here. */
    function moneyNum(t) { var n = parseFloat(String(t || '').replace(/[^\d.]/g, '')); return isFinite(n) ? n : 0; }
    function factor() { var p = shopNow(); if (!p || !p.old) return null; var a = moneyNum(p.old), b = moneyNum(p.cur); return a > 0 && b > 0 && b < a ? b / a : null; }
    function curSym() { var p = shopNow(), m = p && String(p.cur).match(/^[^\d]*/); return m && m[0].trim() ? m[0].trim() : '£'; }
    function money(v) { var t = Math.abs(v).toFixed(2).split('.'); return curSym() + t[0].replace(/\B(?=(\d{3})+$)/g, ',') + '.' + t[1]; }
    function delta(mod) {
      if (mod == null) return '';
      if (!mod) return '<span class="dl0">Included</span>';
      var f = factor(); return '<span class="dl1">' + (mod > 0 ? '+ ' : '− ') + money(mod * (f || 1)) + (f ? ' <small>' + Math.round((1 - f) * 100) + '% off included</small>' : '') + '</span>';
    }

    /* ---------- navigation ---------- */
    var AWAY = /^(gal|big|study|film|fit|research)$/;
    function go(at, opts) {
      opts = opts || {};
      if (at.k === 'contact') { if (M.contactUrl) window.open(M.contactUrl, '_blank', 'noopener'); return; }
      if (at.k === 'external') { if (/^https:\/\/divinedunlop\.com\//.test(at.url || '')) window.open(at.url, '_blank', 'noopener'); return; }
      if (at.k === 'film') at = { k: 'home' };   /* Partners has no full film */
      if (at.k === 'classic') { if (H.classic) H.classic(); return; }   /* the book's Classic View page is the shop page itself */
      /* the gallery, A Closer Look, the film and Is It for Me? remember where the customer came from (the real entry, not the book's sample) */
      if (opts.remember !== false && AWAY.test(at.k) && !AWAY.test(S.at.k)) S.ret = S.at;
      if (at.k === 'home' && at.ht != null) S.ht = at.ht;
      S.at = at; keep(); draw();
      if (opts.focus !== false) { var h = $('#mn h1, #ov h1'); if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) { /* older browser */ } } }
    }
    function back() { var r = S.ret; S.ret = null; go(r || { k: 'home' }, { remember: false }); }
    function firstOpenStep() { var m = missing(); return m.length ? { k: 'step', role: m[0].role } : { k: 'review' }; }

    /* ---------- drawing helpers ---------- */
    function btn(cls, attrs, html) { return '<button type="button" class="' + cls + '" ' + attrs + '>' + html + '</button>'; }
    function a(at) { return "data-go='" + esc(JSON.stringify(at)) + "'"; }
    function u(n) { return 'calc(var(--u)*' + n + ')'; }
    function link(b, cls, extra) { return b && b.to ? btn(cls, a(b.to), esc(b.text) + (extra || '')) : ''; }

    function header() {
      var k = S.at.k, nav = [['Explore', { k: 'home' }, k === 'home'], ['Gallery', { k: 'gal', i: -1 }, k === 'gal' || k === 'big'], ['All Topics', { k: 'all', p: 0 }, k === 'all' || k === 'q' || k === 'study' || k === 'fit' || k === 'research'],
        ['Select & Buy', firstOpenStep(), k === 'step' || k === 'review']];
      /* Revision 19.8 (owner, 17 Dec): the Home icon leads to the start, so it stands on every screen but the start itself */
      var hi = DP && k !== 'home';
      return (hi ? btn('hmb', a({ k: 'home' }) + ' aria-label="Home: back to the start of the Interactive View" title="Home"', IC.hm) : '') + btn('sig' + (hi ? ' hh' : ''), a({ k: 'home' }) + ' aria-label="' + esc(M.name.join(' ')) + ': back to the Overview"', '<span class="n1">' + esc(M.name[0]) + ' <em>' + esc(M.name[1]) + '</em></span><span class="n2">' + esc(M.sub) + '</span>') +
        '<nav class="nav" aria-label="Experience">' + nav.map(function (n) { return btn('nv' + (n[2] ? ' on' : ''), a(n[1]) + (n[2] ? ' aria-current="page"' : ''), esc(n[0])); }).join('') + '</nav>' +
        '<div class="vw" role="group" aria-label="View">' + btn('vt on', 'aria-pressed="true"', 'Interactive View') + btn('vt', 'data-classic aria-pressed="false"', 'Classic View') + '</div>';
    }

    /* a figure of the book: its picture (rendered without its words) with the words as live text, its markers and links */
    function liveFig(f, esc) {
      var h = '';
      if (f.head && typeof f.head === 'string') h += '<p class="lfh">' + esc(f.head) + '</p>';
      if (f.live === 'cards') h += '<ul class="lfc n' + f.cards.length + (f.cards[0].img ? ' im' : '') + '">' + f.cards.map(function (c, i) {
        var dots = ''; if (f.dots) { for (var k = 0; k <= i; k++) dots += '<s></s>'; dots = '<i class="lfd" aria-hidden="true">' + dots + '</i>'; }
        return '<li' + (c.on ? ' class="on"' : '') + '>' + (c.img ? '<img src="' + esc(c.img) + '" alt="" loading="lazy" draggable="false">' : '') + dots + (f.num ? '<i class="lfn">0' + (i + 1) + '</i>' : '') + '<b>' + esc(c.t) + '</b>' + (c.v ? '<strong>' + esc(c.v) + '</strong>' : '') + (c.s ? '<small>' + esc(c.s) + '</small>' : '') + '</li>'; }).join('') + '</ul>';
      if (f.live === 'bars') h += '<ul class="lfb">' + f.rows.map(function (r) {
        return '<li' + (r.on ? ' class="on"' : '') + '><b>' + esc(r.n) + '</b><span class="tr" aria-hidden="true"><i style="width:' + r.p.toFixed(2) + '%"></i>' + (r.coir ? '<i class="co"></i>' : '') + '</span><em>' + esc(r.v) + '</em></li>'; }).join('') + '</ul>';
      if (f.live === 'table') h += '<table class="lft c' + f.head.length + '"><thead><tr>' + f.head.map(function (x) { return '<th scope="col">' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' + f.rows.map(function (r) {
        return '<tr>' + r.map(function (x, i) { return i ? '<td>' + esc(x) + '</td>' : '<th scope="row">' + esc(x) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
      return h + (f.foot ? '<p class="lff">' + esc(f.foot) + '</p>' : '');
    }
    function notes(f, esc, num) {
      if (!f.notes) return '';
      var w = f.w, h = f.h;
      return '<svg class="ntl" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" aria-hidden="true">' + f.notes.map(function (n) {
        var X = n.x * w / 100, Y = n.y * h / 100, PX = n.px * w / 100, PY = n.py * h / 100;
        return (num ? '' : '<path d="M' + X.toFixed(1) + ' ' + Y.toFixed(1) + 'L' + PX.toFixed(1) + ' ' + PY.toFixed(1) + '"/>') + '<circle cx="' + PX.toFixed(1) + '" cy="' + PY.toFixed(1) + '" r="' + (w > 700 ? 5 : 3.6) + '"/>'; }).join('') + '</svg>' +
        f.notes.map(function (n, i) { return num ? '<b class="ntn" style="left:' + n.px + '%;top:' + n.py + '%">' + (i + 1) + '</b>' : '<span class="nt ' + (n.al || 'l') + (n.up ? ' up' : '') + '" style="' + (n.al === 'r' ? 'right:' + (100 - n.x) : 'left:' + n.x) + '%;top:' + n.y + '%"><b>' + esc(n.t) + '</b>' + (n.s ? '<small>' + esc(n.s) + '</small>' : '') + '</span>'; }).join('');
    }
    function touchLayers(g, t) {
      var h = '', X = [[316, 884, 121, 883], [889, 1456, 886, 1653]], CX = [508, 1262], TN = ['#EAF6FD', '#A5D5F2', '#62ADDF'], HT = [[250, 78, .85], [185, 58, .62], [120, 40, .42]];
      for (var i = 0; i < 2; i++) { var q = X[i], k = g[i], P = q[0] + ',509 ' + q[1] + ',509 ' + q[3] + ',841 ' + q[3] + ',962 ' + (q[3] - 12) + ',975 ' + (q[2] + 12) + ',975 ' + q[2] + ',962 ' + q[2] + ',841', n = 'LR'.charAt(i);
        h += '<g class="s' + n + ' mv' + n + '" style="isolation:isolate"><ellipse cx="' + (i ? 1290 : 480) + '" cy="962" rx="470" ry="58" fill="url(#tbs)"/><g clip-path="url(#tb' + n + ')"><image href="' + t.base + '" y="497" width="1846" height="490"/></g><polygon points="' + P + '" fill="' + TN[k] + '" style="mix-blend-mode:multiply" opacity="' + [.35, .8, .9][k] + '"/>';
        if (k === 2) for (var c = 0; c < 2; c++) { var y = c ? 924 : 872; h += '<rect x="' + (q[2] + 3) + '" y="' + y + '" width="' + (q[3] - q[2] - 6) + '" height="19" fill="#4E3119"/><path d="' + (function () { var s = '', j; for (j = q[2] + 10; j < q[3] - 16; j += 17) s += 'M' + j + ' ' + (y + 5 + (j * 7) % 9) + 'l12 ' + ((j % 3) * 4 - 4); return s; })() + '" stroke="#B07A48" stroke-width="2.4" stroke-linecap="round" fill="none"/>'; }
        h += '<ellipse class="ht" cx="' + CX[i] + '" cy="742" rx="' + HT[k][0] + '" ry="' + HT[k][1] + '" fill="url(#tbh)" opacity="' + HT[k][2] + '"/>';
        for (var a = 0; a <= k; a++) { var ax = CX[i] + (a - k / 2) * 62, d = 'M' + ax + ' 958V866m-19 21l19 -23l19 23'; h += '<path d="' + d + '" stroke="#FFFDF8" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="#076DA6" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; }
        h += '<polygon class="sx" points="' + P + '" fill="#EDF6FC"/><polygon class="ol" points="' + P + '" fill="none" stroke="#076DA6" stroke-width="7" stroke-linejoin="round"/></g>'; }
      return h + '<g class="sJ"><path class="ol" d="M886.5 509L884.500 976" stroke="#076DA6" stroke-width="13" stroke-linecap="round"/></g>';
    }
    function touchScene(t, g, esc, names) {
      var TP = '334,460 1436,460 1449,468 1639,752 1639,800 1630,808 141,808 132,800 132,752 321,468';
      return '<svg viewBox="0 0 1846 1334" role="img" aria-label="' + esc(t.alt) + '"><defs><radialGradient id="tbh"><stop offset="0" stop-color="#076DA6"/><stop offset=".55" stop-color="#2F9BD6" stop-opacity=".6"/><stop offset="1" stop-color="#9BD3F3" stop-opacity="0"/></radialGradient><radialGradient id="tbg" cx=".5" cy=".42" r=".72"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#F6FBFE"/><stop offset="1" stop-color="#CFE4F2"/></radialGradient><radialGradient id="tbs"><stop offset="0" stop-color="#5E86A2" stop-opacity=".55"/><stop offset=".7" stop-color="#7FA4BD" stop-opacity=".25"/><stop offset="1" stop-color="#9DBBD0" stop-opacity="0"/></radialGradient><clipPath id="tbL"><rect width="884.500" height="1334"/></clipPath><clipPath id="tbR"><rect x="884.500" width="962" height="1334"/></clipPath></defs><rect width="1846" height="1334" fill="url(#tbg)"/>' +
        '<g class="lay">' + touchLayers(g, t) + '</g>' +
        '<g class="tt"><image href="' + t.top + '" x="110" y="447" width="1555" height="375"/><g class="sT"><polygon class="sx" points="' + TP + '" fill="#EDF6FC"/><polygon class="ol" points="' + TP + '" fill="none" stroke="#076DA6" stroke-width="7" stroke-linejoin="round"/></g><text class="tx" x="886" y="424" text-anchor="middle">' + esc(t.parts.T.n) + '</text></g>' +
        '<text class="tx nL mvL" x="502" y="1050" text-anchor="middle">' + esc(names[0]) + '</text><text class="tx nR mvR" x="1270" y="1050" text-anchor="middle">' + esc(names[1]) + '</text></svg>';
    }
    var SIL = {"w":{"d":"M1 0Q-16 0 -30 5Q-44 11 -52 18Q-61 25 -64 32Q-67 38 -67 52Q-67 65 -72 69Q-77 72 -79 76Q-82 79 -82 93Q-82 107 -80 111Q-77 115 -77 119Q-77 122 -81 128Q-86 134 -89 140Q-91 147 -87 155Q-82 163 -82 168Q-82 173 -86 178Q-91 184 -92 189Q-93 194 -95 198Q-97 202 -97 254Q-97 306 -100 311Q-102 315 -102 319Q-103 323 -105 328Q-107 333 -107 338Q-108 343 -110 347Q-112 351 -112 355Q-112 359 -115 366Q-117 373 -117 378Q-117 382 -120 389Q-122 396 -122 400Q-122 405 -125 412Q-127 419 -127 422Q-127 425 -130 433Q-132 441 -133 446Q-133 452 -137 462Q-142 472 -143 476Q-143 479 -148 492Q-152 504 -150 508Q-148 512 -141 516Q-134 521 -130 521Q-127 521 -124 518Q-121 515 -121 513Q-122 511 -126 508Q-130 504 -130 498Q-130 492 -129 488Q-127 484 -121 476Q-115 468 -115 465Q-115 461 -116 458Q-118 455 -118 448Q-118 441 -113 432Q-108 424 -103 410Q-97 397 -88 379Q-78 361 -77 357Q-77 354 -75 349Q-72 344 -72 328Q-72 312 -72 311Q-71 309 -70 309Q-69 309 -65 312Q-62 315 -60 321Q-57 326 -57 330Q-56 333 -54 337Q-52 341 -52 345Q-51 348 -49 351Q-47 354 -47 358Q-46 361 -44 366Q-42 371 -42 386Q-42 402 -47 417Q-51 432 -52 436Q-52 439 -54 443Q-56 447 -57 455Q-57 463 -59 472Q-62 482 -62 505Q-62 528 -60 534Q-57 540 -57 545Q-56 550 -54 554Q-52 558 -52 561Q-51 565 -49 568Q-47 572 -47 576Q-46 580 -44 584Q-42 588 -42 592Q-42 596 -39 601Q-37 606 -37 609Q-36 613 -30 627Q-24 640 -24 645Q-24 649 -23 652Q-22 655 -22 691Q-22 727 -19 734Q-17 741 -16 746Q-16 751 -14 756Q-12 761 -12 764Q-12 767 -9 776Q-7 784 -7 788Q-7 793 -4 800Q-1 806 -1 812Q-1 817 1 821Q3 825 3 829Q4 833 6 840Q9 847 9 851Q9 856 6 863Q4 869 4 875Q4 881 2 884Q1 887 1 897Q1 906 2 909Q4 912 4 942Q4 971 1 981Q-1 990 1 994Q4 998 11 999Q18 1000 24 998Q31 996 33 992Q35 988 37 984Q38 979 38 954Q38 930 36 922Q33 914 33 910Q33 907 36 899Q38 891 39 887Q39 883 41 877Q43 871 44 865Q44 860 46 855Q48 851 48 845Q48 839 51 832Q54 825 54 820Q54 814 56 806Q59 798 59 788Q59 779 61 769Q64 760 64 752Q64 743 65 740Q66 737 66 729Q66 721 67 718Q69 715 69 701Q69 688 71 680Q74 672 74 666Q74 660 76 653Q79 647 79 642Q79 638 81 632Q84 626 84 621Q84 616 86 612Q88 608 89 603Q89 598 94 583Q99 568 101 564Q103 560 104 556Q104 553 106 549Q109 545 109 540Q109 534 111 529Q114 523 114 502Q114 482 112 475Q109 469 109 465Q109 460 106 456Q104 452 104 447Q103 442 96 425Q88 408 81 398Q75 387 69 376Q64 364 64 361Q64 358 62 355Q61 352 61 344Q61 335 62 332Q64 329 64 325Q64 321 66 318Q67 315 69 314Q71 312 73 312Q75 312 77 313Q78 314 81 320Q84 326 84 334Q84 342 87 349Q89 356 89 360Q89 364 92 370Q94 377 94 381Q95 386 104 409Q114 432 117 440Q119 449 120 454Q120 459 124 470Q129 480 130 492Q130 504 135 505Q139 507 142 511Q145 514 144 519Q143 524 141 526Q139 528 136 529Q132 530 131 532Q130 534 132 535Q133 536 139 535Q144 535 148 531Q151 527 152 521Q152 514 151 511Q149 508 149 504Q149 500 145 492Q141 484 138 480Q135 476 132 465Q129 453 129 417Q129 381 116 349Q104 317 104 284Q104 252 101 245Q99 238 99 232Q99 225 97 222Q94 219 94 216Q93 213 91 209Q89 206 89 203Q88 201 84 192Q79 183 79 177Q79 170 83 166Q88 161 91 154Q94 148 94 138Q94 129 89 119Q84 110 84 103Q84 96 86 92Q89 87 89 82Q88 77 84 67Q80 58 73 53Q67 48 64 35Q62 23 55 16Q48 8 44 7Q41 5 34 4Q27 4 22 2Q18 0 1 0Z","w":304},"m":{"d":"M-1 0Q-8 0 -15 4Q-23 7 -26 8Q-30 8 -33 9Q-36 11 -42 17Q-48 23 -52 32Q-56 41 -56 43Q-56 45 -54 48Q-51 51 -52 55Q-52 58 -54 62Q-56 66 -56 72Q-56 79 -52 85Q-47 91 -44 99Q-40 107 -37 112Q-34 116 -34 122Q-34 127 -36 135Q-37 143 -44 148Q-51 153 -66 158Q-81 163 -92 165Q-103 166 -115 170Q-127 175 -135 183Q-143 191 -147 201Q-151 210 -154 221Q-157 232 -157 242Q-157 253 -159 260Q-162 267 -162 271Q-162 276 -164 286Q-167 297 -167 300Q-167 303 -164 311Q-162 320 -162 340Q-162 361 -164 367Q-167 372 -167 394Q-167 416 -164 426Q-162 435 -162 439Q-162 444 -163 447Q-164 450 -163 452Q-162 455 -162 471Q-162 487 -161 490Q-159 493 -159 499Q-159 504 -161 507Q-162 510 -162 517Q-162 524 -161 527Q-159 531 -159 534Q-159 537 -161 543Q-162 548 -165 552Q-167 556 -167 559Q-167 562 -163 574Q-159 586 -154 594Q-148 602 -141 610Q-134 617 -130 619Q-126 620 -123 620Q-120 619 -118 616Q-117 614 -120 609Q-122 605 -123 596Q-125 587 -121 584Q-118 582 -119 578Q-120 575 -119 565Q-118 556 -119 550Q-120 544 -124 537Q-127 529 -127 520Q-127 510 -125 502Q-122 494 -122 490Q-122 485 -120 481Q-117 477 -117 468Q-117 460 -115 455Q-112 451 -112 445Q-112 440 -111 437Q-110 434 -110 423Q-110 412 -111 409Q-112 406 -112 392Q-112 377 -107 357Q-102 336 -102 324Q-102 312 -99 301Q-97 290 -95 287Q-93 285 -92 285Q-91 285 -90 286Q-89 288 -89 294Q-89 301 -88 304Q-86 307 -86 313Q-86 318 -85 321Q-84 325 -84 330Q-84 336 -81 343Q-79 350 -79 363Q-79 376 -80 379Q-81 382 -81 387Q-81 391 -86 413Q-91 435 -91 439Q-91 444 -93 447Q-94 450 -94 453Q-94 456 -95 460Q-97 463 -97 468Q-97 474 -98 477Q-99 480 -99 487Q-99 494 -100 497Q-102 500 -102 543Q-102 585 -99 593Q-97 601 -97 609Q-97 617 -98 620Q-99 624 -99 633Q-99 642 -98 646Q-97 649 -97 669Q-97 690 -102 708Q-107 727 -107 769Q-107 811 -98 828Q-89 845 -86 858Q-82 871 -82 878Q-81 886 -80 889Q-79 892 -79 902Q-79 911 -78 914Q-76 918 -76 921Q-76 924 -79 929Q-81 935 -82 943Q-82 951 -88 963Q-94 976 -95 982Q-97 989 -96 990Q-95 992 -93 993Q-90 994 -84 996Q-79 997 -74 997Q-70 997 -67 996Q-64 995 -56 997Q-48 1000 -44 1000Q-40 1000 -38 999Q-37 998 -35 996Q-34 994 -34 978Q-34 963 -35 960Q-37 956 -37 950Q-37 943 -35 939Q-34 936 -34 927Q-34 918 -37 913Q-40 909 -42 904Q-44 899 -44 884Q-44 870 -43 867Q-42 863 -42 850Q-42 837 -38 825Q-34 813 -34 798Q-34 782 -35 779Q-37 776 -37 767Q-37 759 -39 752Q-42 745 -42 738Q-42 732 -34 713Q-27 694 -27 689Q-27 684 -25 681Q-24 678 -24 669Q-24 661 -23 658Q-22 655 -22 640Q-22 626 -20 623Q-19 620 -19 607Q-19 593 -15 585Q-12 576 -10 569Q-9 562 -5 556Q-2 551 0 549Q3 548 5 550Q8 553 10 559Q12 564 18 571Q24 578 24 589Q24 600 23 603Q22 606 22 619Q22 632 23 635Q24 639 24 646Q24 652 25 656Q27 659 27 663Q27 668 31 685Q35 702 39 713Q44 724 44 736Q44 748 42 755Q39 762 39 772Q39 783 40 786Q42 789 42 796Q42 803 43 806Q44 809 44 818Q43 826 45 830Q47 835 47 872Q47 909 42 920Q37 930 39 938Q42 945 42 951Q42 956 40 960Q39 963 39 978Q39 994 40 995Q41 997 44 998Q47 1000 52 998Q57 997 73 997Q89 997 94 995Q99 993 100 991Q102 989 102 987Q102 985 94 967Q87 948 86 943Q86 938 84 934Q82 930 82 918Q81 905 84 896Q86 886 86 880Q86 875 88 872Q89 869 89 865Q89 861 91 855Q94 850 94 847Q94 843 102 829Q109 815 111 807Q114 800 114 792Q114 784 113 781Q112 778 112 756Q112 734 110 731Q109 728 109 721Q109 714 106 705Q102 697 102 692Q102 686 100 683Q99 680 100 669Q102 659 103 656Q104 652 104 648Q104 644 105 640Q107 637 107 633Q107 629 108 626Q109 623 108 620Q107 617 107 610Q107 603 108 600Q109 597 109 544Q109 490 107 481Q104 472 105 466Q105 461 105 456Q104 450 103 447Q102 444 100 434Q99 425 97 419Q94 413 92 401Q89 389 89 383Q89 377 88 374Q86 371 86 355Q86 340 88 336Q89 333 89 324Q89 314 90 311Q91 308 91 301Q91 294 93 290Q94 285 95 284Q97 283 99 286Q102 289 102 294Q102 298 103 301Q104 304 104 319Q104 333 110 350Q115 367 115 402Q115 436 116 439Q117 443 117 447Q117 451 119 457Q120 463 122 468Q125 473 125 477Q125 482 127 485Q129 489 129 493Q130 497 131 500Q132 503 132 512Q132 522 131 527Q129 533 128 536Q126 539 126 544Q127 549 126 553Q125 556 125 566Q125 577 127 580Q130 583 130 588Q130 592 128 595Q127 598 127 603Q127 607 126 612Q125 617 126 619Q127 621 129 621Q130 621 134 619Q139 617 145 611Q151 605 157 593Q164 581 164 577Q164 573 166 570Q167 567 166 562Q164 557 164 543Q164 528 162 521Q159 514 159 488Q159 463 162 456Q164 449 164 437Q164 425 166 422Q167 418 166 415Q164 411 164 408Q164 405 166 402Q167 399 167 387Q167 375 164 367Q162 358 162 345Q162 332 163 327Q164 322 163 319Q162 316 162 294Q162 272 161 269Q159 265 159 252Q159 239 152 218Q145 197 144 193Q144 190 142 187Q141 184 138 180Q134 177 122 173Q110 169 97 166Q83 163 63 155Q43 148 40 145Q37 143 37 133Q36 124 40 115Q43 106 44 101Q44 96 45 94Q47 91 51 89Q55 87 55 86Q56 84 56 75Q56 66 54 61Q51 57 51 53Q51 48 53 45Q54 42 54 37Q53 31 49 23Q45 15 42 12Q38 8 30 5Q21 3 16 3Q12 3 9 1Q6 0 -1 0Z","w":334}};
    function duo(o, esc) {
      var ID = 'dx' + (duo.ns || '') + (duo.n = (duo.n || 0) + 1), k = 2, v = o.v || 4, W = o.W || 160, L = o.L || 200, c = o.core || 16, m = o.call ? 150 : o.dims ? 68 : 14, bw = W * k, X = m, cx = X + bw / 2, hw = bw / 2, y = 6, h = '', i;
      var T = ['#DDEFFA', '#A3D2EF', '#5BA5D6'], P = ['#E9F5FC', '#BFE0F4', '#8FC4E6'], F = { w: '#076DA6', m: '#134A70' }, INK = '#134A70', LN = '#3E6C8B', CU = '#076DA6', COIR = '#5B3A22';
      var A = [o.a || {}, o.b || {}], G = ['Medium', 'Firm', 'Extra Firm'], R = ['75 kg/m³, ILD 28', '85 kg/m³, ILD 36', '91 kg/m³, ILD 43'], xs = [X + hw / 2, cx + hw / 2], N = o.one ? 1 : 2; if (o.one) { hw = bw * .8; xs = [cx, cx]; }
      function g(p) { return p.g == null ? -1 : p.g; }
      function t(x, yy, s, w, q, an, fl) { return '<text x="' + x.toFixed(1) + '" y="' + yy.toFixed(1) + '" font-size="' + s + '" font-weight="' + w + '" text-anchor="' + (an || 'middle') + '" fill="' + (fl || INK) + '">' + esc(q) + '</text>'; }
      function build(p) { var cm = p.cm || (p.f === 'm' ? 181 : 167), kg = p.kg || (p.f === 'm' ? 80 : 62), b = kg / (cm * cm / 10000); return { cm: Math.min(cm, (o.crop ? 200 : L) - 14), wide: Math.max(.87, Math.min(1.3, Math.sqrt(b / 23.5))) }; }
      if (o.mode !== 'section') {
        if (o.names) { for (i = 0; i < 2; i++) h += t(xs[i], y + 13, 15, 600, A[i].n || ''); y += 24; }
        var pl = L * k, r = 13;
        h += '<path d="M' + cx + ' ' + y + 'H' + (X + r) + 'Q' + X + ' ' + y + ' ' + X + ' ' + (y + r) + 'V' + (y + pl - r) + 'Q' + X + ' ' + (y + pl) + ' ' + (X + r) + ' ' + (y + pl) + 'H' + cx + 'Z" fill="' + (P[g(A[0])] || '#F1F8FD') + '"/><path d="M' + cx + ' ' + y + 'H' + (X + bw - r) + 'Q' + (X + bw) + ' ' + y + ' ' + (X + bw) + ' ' + (y + r) + 'V' + (y + pl - r) + 'Q' + (X + bw) + ' ' + (y + pl) + ' ' + (X + bw - r) + ' ' + (y + pl) + 'H' + cx + 'Z" fill="' + (P[g(A[1])] || '#F1F8FD') + '"/>';
        h += '<rect x="' + X + '" y="' + y + '" width="' + bw + '" height="' + pl + '" rx="13" fill="url(#' + ID + 'p)"/><rect x="' + X + '" y="' + y + '" width="' + bw + '" height="' + pl + '" rx="13" fill="none" stroke="' + LN + '" stroke-width="1.4"/><path d="M' + cx + ' ' + (y + 4) + 'V' + (y + pl - 4) + '" stroke="' + LN + '" stroke-width="1.6" stroke-dasharray="2 6" stroke-linecap="round"/>';
        if (o.crop) h += '<clipPath id="' + ID + 'c"><rect x="' + X + '" y="' + y + '" width="' + bw + '" height="' + pl + '" rx="13"/></clipPath><g clip-path="url(#' + ID + 'c)">';
        for (i = 0; i < 2; i++) { var pw = Math.min(118, hw - 20); h += '<rect x="' + (xs[i] - pw / 2) + '" y="' + (y + 10) + '" width="' + pw + '" height="66" rx="17" fill="#FFFDF8" stroke="#B4CFE0" stroke-width="1.2"/>'; }
        if (o.body !== 0) for (i = 0; i < 2; i++) { var p = A[i], q = build(p), sy = q.cm * k / 1000, S = SIL[p.f || (i ? 'm' : 'w')], sx = Math.min(sy * q.wide, (hw - 8) / S.w);
          h += '<g class="bd' + i + '"><path transform="translate(' + xs[i] + ' ' + (y + 17) + ') scale(' + sx.toFixed(4) + ' ' + sy.toFixed(4) + ')" d="' + S.d + '" fill="' + F[p.f || (i ? 'm' : 'w')] + '" fill-rule="evenodd"/></g>'; }
        if (o.crop) h += '</g>';
        y += pl;
        if (o.width) { y += 20; for (i = 0; i < 2; i++) h += '<path d="M' + (i ? cx + 3 : X) + ' ' + (y - 9) + 'v8m0-4H' + (i ? X + bw : cx - 3) + 'm0-4v8" stroke="' + LN + '" stroke-width="1.2" fill="none"/>' + t(xs[i], y + 14, 16, 600, String(W / 2) + ' cm'); y += 20; }
        if (o.mode === 'plan') { if (o.crop) y -= 14; return end(); }
        y += 14;
      }
      var lift = o.lift || 0, body = o.body !== 0 && !lift, th = 5 * v, ch = c * v, y0 = y + (body ? 66 : 8), d = [0, 0], fin = o.finish;
      if (body) for (i = 0; i < N; i++) { var p2 = A[i], wi = p2.kg ? (p2.kg < 84 ? 0 : p2.kg < 115 ? 1 : 2) : null, gi = g(p2); d[i] = 10 + (wi != null && gi >= 0 ? Math.max(-1, Math.min(2, wi - gi)) * 6 : 0); }
      function dip(x) { var e0 = (x - xs[0]) / (hw * .29), e1 = (x - xs[1]) / (hw * .29); return d[0] * Math.exp(-e0 * e0) + d[1] * Math.exp(-e1 * e1); }
      function line(a, b, base, f) { var s = '', n = 26, j, x; for (j = 0; j <= n; j++) { x = a + (b - a) * j / n; s += (j ? 'L' : '') + x.toFixed(1) + ' ' + (base + dip(x) * f).toFixed(1) + (j < n ? ' ' : ''); } return s; }
      var yc = y0 + th + lift, yb = yc + ch, pad = fin == null ? 0 : 5;
      function wrap(x, yy, w2, h2) { return '<rect x="' + (x - pad) + '" y="' + (yy - pad) + '" width="' + (w2 + pad * 2) + '" height="' + (h2 + pad * 2) + '" rx="11" fill="#FFFDF8" stroke="#134A70" stroke-width="2.4"/>'; }
      var gp = fin === 0 ? 7 : fin === 1 || fin === 2 ? 1.2 : 1.2;
      h += '<path d="M' + (X - 8) + ' ' + (yb + pad + 1.5) + 'H' + (X + bw + 8) + '" stroke="#B4CFE0" stroke-width="2" stroke-linecap="round"/>';
      if (fin === 0) h += wrap(X, yc, hw - gp, ch) + wrap(cx + gp, yc, hw - gp, ch) + wrap(X, y0, bw, th);
      if (fin === 1) h += wrap(X, yc, bw, ch) + wrap(X, y0, bw, th);
      if (fin === 2) h += wrap(X, y0, bw, yb - y0);
      for (i = 0; i < (o.one ? 1 : 2); i++) { var x0 = i ? cx + gp : X, x1 = i || o.one ? X + bw : cx - gp;
        h += '<path class="co' + i + '" d="M' + line(x0, x1, yc, .55) + 'V' + (yb - 6) + 'Q' + x1 + ' ' + yb + ' ' + (x1 - 6) + ' ' + yb + 'H' + (x0 + 6) + 'Q' + x0 + ' ' + yb + ' ' + x0 + ' ' + (yb - 6) + 'Z" fill="' + (T[g(A[i])] || '#E0EEF7') + '" stroke="' + LN + '" stroke-width="1.2" stroke-linejoin="round"/>';
        var ct = '', n = Math.max(6, Math.round((x1 - x0) / 15)), st = (x1 - x0) / n; for (var j = 0; j < n; j++) { var xx = x0 + st * (j + .5), yt = yc + dip(xx) * .55; ct += (j % 2 ? 'M' + xx.toFixed(1) + ' ' + (yt + 8).toFixed(1) + 'v' + (ch * .42).toFixed(1) : 'M' + xx.toFixed(1) + ' ' + (yb - 8) + 'v' + (-ch * .42).toFixed(1)); }
        h += '<path d="' + ct + '" stroke="#3A342B" stroke-opacity=".26" stroke-width="3" stroke-linecap="round" fill="none"/>'; 
        if (g(A[i]) === 2) for (var q0 = 0; q0 < 2; q0++) { var cy0 = yc + ch * (q0 ? .66 : .3), hh = Math.max(6, ch * .1), fb = ''; for (j = 0; j < Math.round((x1 - x0) / 11); j++) fb += 'M' + Math.round(x0 + 3 + j * 11) + ' ' + (cy0 + hh * (.25 + .5 * ((j * 7) % 5) / 5) + dip(x0 + 3 + j * 11) * .4).toFixed(1) + 'l7 ' + (j % 3 - 1) * 2;
          h += '<path class="cr" d="M' + line(x0 + .6, x1 - .6, cy0, .4) + 'L' + line(x1 - .6, x0 + .6, cy0 + hh, .4) + 'Z" fill="' + COIR + '"/><path d="' + fb + '" stroke="#A9764A" stroke-width="1.2" stroke-linecap="round" fill="none"/>'; }
        if ((o.push || (o.push !== 0 && body)) && g(A[i]) >= 0) { var na = g(A[i]) + 1, ax = xs[i], ab = yb - 9, at0 = yc + d[i] * .55 + 11; for (j = 0; j < na; j++) { var aq = ax + (j - (na - 1) / 2) * 19; h += '<path class="up' + i + '" d="M' + aq + ' ' + ab + 'V' + (at0 + 2).toFixed(1) + 'm-6 7l6 -8l6 8" stroke="#FFFDF8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M' + aq + ' ' + ab + 'V' + (at0 + 2).toFixed(1) + 'm-6 7l6 -8l6 8" stroke="' + CU + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; } } }
      h += '<path d="M' + line(X, X + bw, y0, 1) + 'L' + line(X + bw, X, y0 + th, .55 ) + 'Z" fill="#FFF9EC" stroke="' + LN + '" stroke-width="1.2" stroke-linejoin="round"/>';
      var tc = ''; for (i = 0; i < Math.round(bw / 13); i++) { var xt = X + 6.5 + i * (bw - 13) / (Math.round(bw / 13) - 1); tc += 'M' + xt.toFixed(1) + ' ' + (y0 + 5 + dip(xt)).toFixed(1) + 'v' + (th - 10 - dip(xt) * .3).toFixed(1); }
      h += '<path d="' + tc + '" stroke="#3A342B" stroke-opacity=".24" stroke-width="2.4" stroke-linecap="round"/>';
      if (body) for (i = 0; i < N; i++) { var q2 = build(A[i]), f = A[i].f || (i ? 'm' : 'w'), rx = Math.min((f === 'm' ? 41 : 34) * q2.wide, hw / 2 - 22), ry = (f === 'm' ? 27 : 23) * q2.wide, yy = y0 + d[i] - ry + 3;
        h += '<g class="bd' + i + '" fill="' + F[f] + '"><ellipse cx="' + xs[i] + '" cy="' + yy.toFixed(1) + '" rx="' + rx.toFixed(1) + '" ry="' + ry.toFixed(1) + '"/><circle cx="' + (xs[i] - rx - 7).toFixed(1) + '" cy="' + (yy + ry - 13 - d[i] * .4).toFixed(1) + '" r="8.5"/><circle cx="' + (xs[i] + rx + 7).toFixed(1) + '" cy="' + (yy + ry - 13 - d[i] * .4).toFixed(1) + '" r="8.5"/></g>'; }
      if (o.dims) { var dx = X + bw + 12, dl = X - 12;
        h += '<path d="M' + (dx - 4) + ' ' + y0 + 'h8m-4 0V' + (y0 + th - 1) + 'm-4 0h8M' + (dx - 4) + ' ' + (yc + 1) + 'h8m-4 0V' + yb + 'm-4 0h8M' + (dl - 4) + ' ' + y0 + 'h8m-4 0V' + yb + 'm-4 0h8" stroke="' + LN + '" stroke-width="1.2" fill="none"/>' + t(dx + 7, y0 + th / 2 + 5, 14, 600, '5 cm', 'start') + t(dx + 7, (yc + yb) / 2 + 5, 14, 600, c + ' cm', 'start') + t(dl - 7, (y0 + yb) / 2 + 5, 15, 600, (c + 5) + ' cm', 'end'); }
      if (o.call) { var sd = [[], []], TG = { topper: [0, y0 + th * .5 + dip(X + 16) * .8], a: [0, yc + ch * .5], b: [1, yc + ch * .86], coir1: [1, yc + ch * .35], coir2: [1, yc + ch * .71], channel: [0, yb - ch * .22], join: [2, yc + ch * .55], shared: [1, y0 + th * .5 + dip(X + bw - 16) * .8] };
        o.call.forEach(function (q, n) { var tg = TG[q.p]; q.n = n + 1; q.ty = tg[1]; q.tx = tg[0] === 2 ? cx : tg[0] ? X + bw - 16 : X + 16; q.sd = tg[0] === 2 ? 2 : tg[0]; if (q.sd < 2) sd[q.sd].push(q); });
        if (o.call.num) o.call.forEach(function (q) { h += '<circle cx="' + q.tx + '" cy="' + q.ty.toFixed(1) + '" r="10.5" fill="' + CU + '" stroke="#FFFDF8" stroke-width="2"/>' + t(q.tx, q.ty + 4.6, 13, 600, String(q.n), 'middle', '#FFFFFF'); });
        else { for (i = 0; i < 2; i++) { var ly = Math.max(14, y0 - 6), ls = sd[i].sort(function (p, q) { return p.ty - q.ty; }); ls.forEach(function (q) { q.L = wr(q.t, 15); q.M = q.s ? wr(q.s, 19) : []; q.hh = q.L.length * 17 + q.M.length * 14; });
            var tot = ls.reduce(function (z, q) { return z + q.hh + 10; }, -10); ly = Math.max(16, Math.min(y0 + 4, (y0 + yb) / 2 - tot / 2)); ls.forEach(function (q) { var lx = i ? X + bw + 30 : X - 30, an = i ? 'start' : 'end', my = ly + 8, k2 = 0; q.L.forEach(function (s) { h += t(lx, ly + 12 + k2, 15, 600, s, an); k2 += 17; }); q.M.forEach(function (s) { h += t(lx, ly + 10 + k2, 12.5, 400, s, an, '#34617F'); k2 += 14; });
              h += '<path d="M' + (i ? lx - 5 : lx + 5) + ' ' + my.toFixed(1) + 'H' + (i ? lx - 12 : lx + 12) + 'L' + q.tx + ' ' + q.ty.toFixed(1) + '" stroke="' + CU + '" stroke-width="1.5" fill="none"/><circle cx="' + q.tx + '" cy="' + q.ty.toFixed(1) + '" r="4" fill="' + CU + '" stroke="#FFFDF8" stroke-width="1.5"/>'; ly += q.hh + 10; }); if (ly + 4 > yb) yb = Math.max(yb, ly - 4); }
          o.call.forEach(function (q) { if (q.sd !== 2) return; h += '<path d="M' + cx + ' ' + q.ty.toFixed(1) + 'V' + (yb + 12) + '" stroke="' + CU + '" stroke-width="1.5"/><circle cx="' + cx + '" cy="' + q.ty.toFixed(1) + '" r="4" fill="' + CU + '" stroke="#FFFDF8" stroke-width="1.5"/>' + t(cx, yb + 28, 15, 600, q.t) + (q.s ? t(cx, yb + 44, 12.5, 400, q.s, 'middle', '#34617F') : ''); yb += q.s ? 40 : 26; }); } }
      function wr(s, n) { var a = [], l = ''; s.split(' ').forEach(function (w) { if (l && (l + ' ' + w).length > n) { a.push(l); l = w; } else l = l ? l + ' ' + w : w; }); if (l) a.push(l); return a; }
      y = yb + pad;
      if (o.words) { for (i = 0; i < N; i++) { h += t(xs[i], y + 25, 19, 600, g(A[i]) >= 0 ? G[A[i].g] : (A[i].word || 'Your choice')); if (o.words > 1 && g(A[i]) >= 0) h += t(xs[i], y + 43, 13, 400, R[A[i].g], 'middle', '#34617F'); } y += o.words > 1 ? 46 : 30; }
      return end();
      function end() { var vw = bw + m * 2, vh = Math.round(y + 8);
        return '<svg class="duo' + (o.anim ? ' ' + o.anim : '') + '" viewBox="0 0 ' + vw + ' ' + vh + '" role="img" aria-label="' + esc(o.label || '') + '" style="--hw:' + (hw / vw * 100).toFixed(2) + '%"><defs><pattern id="' + ID + 'p" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.15" fill="#3A342B" fill-opacity=".15"/></pattern></defs>' + h + '</svg>'; }
    }
    function figure(f, alt, cls, opts) {
      if (!f) return '';
      if (f.duos) return '<div class="fig dbx n' + f.duos.length + (f.one ? ' one' : '') + (f.col ? ' col' : '') + (f.h > 400 ? ' big' : '') + ' ' + (cls || '') + '" role="group" aria-label="' + esc(alt || '') + '" style="width:' + u(f.w) + ';height:' + u(f.h) + '">' + f.duos.map(function (d) { return '<figure>' + duo(d.o, esc) + (d.t ? '<figcaption><b>' + esc(d.t) + '</b>' + (d.s ? '<small>' + esc(d.s) + '</small>' : '') + '</figcaption>' : '') + '</figure>'; }).join('') + (f.foot ? '<p class="dft">' + f.foot.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</p>' : '') + '</div>';
      if (f.live) return '<div class="fig lvf ' + (cls || '') + (f.big ? ' big' : '') + '" role="group" aria-label="' + esc(alt || '') + '" style="width:' + u(f.w) + ';height:' + u(f.h) + '">' + liveFig(f, esc) + '</div>';
      opts = opts || {};
      var clip = f.clip ? C.clips[f.clip] : null;
      if (clip) return filmBox(f.clip, cls, 'width:' + u(f.w) + ';height:' + u(f.h));   /* Revision 19.3: the film is the figure, playing in its place */
      var gi = opts.nogal ? -1 : galleryOf(f.src);   /* Revision 19.6: a picture that is also a gallery photo opens the gallery at it */
      var h = '<div class="fig ' + (cls || '') + (f.wide ? ' wide' : '') + '"' + (gi >= 0 ? ' data-gi="' + gi + '"' : '') + ' style="width:' + u(f.w) + ';height:' + u(f.h) + '">';
      h += '<img src="' + f.src + '" alt="' + esc(alt || '') + '"' + (f.pos ? ' style="object-position:' + f.pos + '"' : '') + ' draggable="false"' + (opts.lazy ? ' loading="lazy"' : '') + '>';
      h += notes(f, esc);
      (f.labels || []).forEach(function (l, i) {
        var mk = /^0\d$/.test(plain(l.text));
        if (mk) h += btn('mk', 'data-mk="' + plain(l.text) + '" aria-label="Point ' + plain(l.text) + '" style="left:' + u(l.x - 13) + ';top:' + u(l.y - 8) + '"', esc(plain(l.text)));
        else h += '<span class="lb' + (l.light ? ' w' : '') + '"' + (/^0\d\s/.test(plain(l.text)) ? ' data-lg="' + plain(l.text).slice(0, 2) + '"' : '') + ' style="left:' + u(l.x) + ';top:' + u(l.y) + ';font-size:' + u(l.size) + '">' + rich(l.text) + '</span>';
      });
      (f.links || []).forEach(function (l) { if (l.to) h += '<button type="button" class="hot" ' + a(l.to) + ' aria-label="Open" style="left:' + u(l.x) + ';top:' + u(l.y) + ';width:' + u(l.w) + ';height:' + u(l.h) + '"></button>'; });
      if (gi >= 0 && !(f.links || []).length) h += btn('gz', a({ k: 'gal', i: gi }) + ' aria-label="Open this picture in the Gallery"', IC.cam + 'Gallery');
      return h + '</div>';
    }
    function galleryOf(src) { for (var i = 0; i < C.gallery.length; i++) { if (C.gallery[i].img === src || C.gallery[i].thumb === src) return i; } return -1; }
    /* Revision 19.3 (owner): a topic's film is shown, playing, where its picture was: no Play Clip button, no loading. The box holds the film's first frame
       (a poster of a few KB) until the player, warmed in the background, is in it; one transparent control over it pauses and resumes (and plays it
       where the browser holds back an autoplay), so the film can always be stopped */
    function filmBox(id, cls, st) {
      var c = C.clips[id];
      return '<div class="fig clip ' + (cls || '') + (c.fit === 'contain' ? ' ct' : '') + '" data-clip="' + esc(id) + '" style="' + st + '"><img class="fp" src="' + c.poster + '" alt="" draggable="false">' +
        '<span class="fcap">' + esc(c.cap) + '</span>' + btn('cpl', 'data-cliptoggle aria-label="Pause or play the short film: ' + esc(c.cap) + '"', '<i>' + IC.pl + '</i>') + '</div>';
    }

    /* ---------- the preview film (V1 / V0): one active player, muted, in place, while it is visible ---------- */
    var PV = { state: 'idle', user: false };   /* idle | playing | paused | ended | error | poster */
    var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var SAVE = !!(navigator.connection && navigator.connection.saveData);
    function preview(box) {   /* box: the place in frame units; the same player for the Overview and Discover */
      var st = PV.state === 'idle' && (REDUCED || SAVE) ? 'poster' : PV.state;
      var lab = st === 'playing' ? 'Pause Preview' : st === 'paused' ? 'Resume Preview' : st === 'ended' ? 'Replay Preview' : st === 'error' ? 'Try Again' : 'Play Preview';
      return '<div class="pv" style="width:' + u(box.w) + ';height:' + u(box.h) + '"><video id="pvv" muted playsinline' + (DP ? ' loop' : '') + ' preload="' + (REDUCED || SAVE ? 'none' : 'auto') + '"' + (REDUCED || SAVE || st === 'error' ? '' : ' src="' + C.film.preview + '"') + ' poster="' + C.film.poster + '" aria-label="' + esc(M.name.join(' ')) + ': a short preview without sound"></video>' +
        (st === 'error' ? '<p class="pve">The preview could not load. The picture and the text stay here.</p>' : '') + '</div>' +
        '<div class="pvb" style="width:' + u(box.w) + '">' + btn('pvc', 'data-pv aria-pressed="' + (st === 'playing') + '"', esc(lab)) + '<span>' + pad(C.film.secs) + ' sec <i>/</i> Sound Off</span></div>';
    }
    var IO = null;
    function wirePreview() {
      var v = $('#pvv'); if (!v) { if (IO) { IO.disconnect(); IO = null; } return; }
      v.addEventListener('playing', function () { setPV('playing'); });
      v.addEventListener('pause', function () { if (!v.ended && v.isConnected && PV.state === 'playing') setPV('paused'); });   /* a player taken off the screen by a move keeps its state */
      v.addEventListener('ended', function () { setPV('ended'); });
      if (DP) v.loop = true;   /* Revision 19.7 (owner, 17 Dec): on Dual Plush the preview film plays on in a loop, not once */
      v.addEventListener('error', function () { setPV('error'); }, true);
      if (PV.state === 'playing' || (PV.state === 'paused' && PV.t)) { v.src = C.film.preview; try { v.currentTime = PV.t || 0; } catch (e) { /* from the start */ } if (PV.state === 'playing') safePlay(v); }
      if (IO) IO.disconnect();
      if (!window.IntersectionObserver) return;
      IO = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && e.intersectionRatio > 0.5) {
            /* muted start in place, when visible; never after the customer paused it, never with reduced motion or data saving */
            /* back in view after the page paused it (not the customer): it carries on from where it stopped */
            if (((PV.state === 'idle' && !PV.user) || (PV.state === 'paused' && PV.auto)) && !REDUCED && !SAVE) uiReady(function () {
              if (!v.isConnected || !((PV.state === 'idle' && !PV.user) || (PV.state === 'paused' && PV.auto))) return;
              if (!v.getAttribute('src')) v.src = C.film.preview; PV.auto = false; safePlay(v);
            });
          } else if (PV.state === 'playing') { try { v.pause(); } catch (er) { /* stopped */ } setPV('paused'); PV.auto = true; }
        });
      }, { threshold: [0, 0.5, 1] });
      IO.observe(v);
    }
    /* Revision 19: the pictures of the first screen come first; the preview film starts after them (at most 2.5 s later) */
    function uiReady(cb) {
      var imgs = $$('#mn img, #rt img').filter(function (i) { return !i.complete; }), n = imgs.length, done = false;
      function go() { if (!done) { done = true; cb(); } }
      if (!n) return go();
      imgs.forEach(function (i) { var f = function () { if (--n <= 0) go(); }; i.addEventListener('load', f, { once: true }); i.addEventListener('error', f, { once: true }); });
      setTimeout(go, 500);   /* Revision 19.3: the preview film is not held back for long: it is on screen almost at once */
    }
    function safePlay(v) {
      v.muted = true;
      var p; try { p = v.play(); } catch (e) { p = null; }
      if (p && p.catch) p.catch(function () { if (PV.state !== 'playing' && PV.state !== 'error' && !v.error) setPV('poster'); });   /* the browser held back the start: the poster and Play Preview (a film that could not load keeps Try Again) */
    }
    function setPV(s) {
      PV.state = s; var v = $('#pvv'); if (v) PV.t = v.currentTime || 0;
      var b = $('[data-pv]'); if (!b) return;
      b.textContent = s === 'playing' ? 'Pause Preview' : s === 'paused' ? 'Resume Preview' : s === 'ended' ? 'Replay Preview' : s === 'error' ? 'Try Again' : 'Play Preview';
      b.setAttribute('aria-pressed', String(s === 'playing'));
      var box = b.closest('.pvw'); if (box) box.classList.toggle('err', s === 'error');
      var pvb = v && v.parentNode, msg = pvb && pvb.querySelector('.pve');   /* the note under a film that could not load, in place */
      if (s === 'error' && pvb && !msg) { msg = document.createElement('p'); msg.className = 'pve'; msg.textContent = 'The preview could not load. The picture and the text stay here.'; pvb.appendChild(msg); }
      if (s !== 'error' && msg) msg.remove();
    }
    function pvButton() {
      var v = $('#pvv'); if (!v) return;
      PV.user = true; PV.auto = false;
      if (PV.state === 'playing') { v.pause(); setPV('paused'); return; }
      if (PV.state === 'ended') { try { v.currentTime = 0; } catch (e) { /* reload */ } }
      if (PV.state === 'error') { v.removeAttribute('src'); v.load(); }
      if (!v.getAttribute('src')) v.src = C.film.preview;
      safePlay(v);
    }
    /* ---------- the topic films (Revision 19.3): muted, looping, in place, from the first moment ---------- */
    var CV = {}, FIO = null, WARM = false;
    function filmPlayer(id) {   /* one warm player per film, kept for the whole visit: a screen that shows it again gets it already loaded */
      var c = C.clips[id], v = CV[id];
      if (v && v.error) { delete CV[id]; v = null; }   /* a player that failed is not kept: the next screen asks the network again */
      if (v && v.isConnected) v = null;   /* already on this screen (the same film twice): a second player, not kept */
      if (!v) {
        v = document.createElement('video'); v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('loop', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', ''); v.setAttribute('aria-label', c.alt);
        v.preload = REDUCED || SAVE ? 'none' : 'auto'; v.poster = c.poster; v.src = c.file;
        if (c.t0) v.addEventListener('loadedmetadata', function () { try { if (!v.__go && v.currentTime < c.t0) v.currentTime = c.t0; } catch (e) { /* from the start */ } }, { once: true });
        v.addEventListener('playing', function () { v.__go = true; if (v.__fig) v.__fig.classList.remove('hold', 'err'); });
        v.addEventListener('error', function () { if (v.__fig) v.__fig.classList.add('hold', 'err'); }, true);
        if (!CV[id]) CV[id] = v;
      }
      return v;
    }
    function filmPlay(v) {
      v.muted = true;
      var p; try { p = v.play(); } catch (e) { p = null; }
      if (p && p.catch) p.catch(function (e) { if (e && e.name !== 'AbortError' && v.__fig) v.__fig.classList.add('hold'); });   /* the browser held the start back: the play sign, one touch */
    }
    function mountFilms() {
      var figs = $$('.fig.clip[data-clip]');
      if (FIO) { FIO.disconnect(); FIO = null; }
      figs.forEach(function (fig) {
        var id = fig.getAttribute('data-clip'); if (!C.clips[id] || fig.querySelector('video')) return;
        var v = filmPlayer(id); v.__fig = fig; v.__user = false; fig.insertBefore(v, fig.querySelector('.fcap'));
        if (REDUCED || SAVE) { fig.classList.add('hold'); return; }   /* reduced motion or data saving: the first frame, and one touch to play */
        fig.classList.remove('hold', 'err'); filmPlay(v);
      });
      if (!figs.length || !window.IntersectionObserver) return;
      FIO = new IntersectionObserver(function (es) {   /* a film out of sight rests (battery); back in sight it carries on, unless the customer stopped it */
        es.forEach(function (e) {
          var v = e.target.querySelector('video'); if (!v) return;
          if (e.isIntersecting) { if (!v.__user && !REDUCED && !SAVE && v.paused) filmPlay(v); } else if (!v.paused) { try { v.pause(); } catch (er) { /* stopped */ } }
        });
      }, { threshold: [0, 0.25] });
      figs.forEach(function (fig) { FIO.observe(fig); });
    }
    function toggleFilm(fig) {
      var v = fig && fig.querySelector('video'); if (!v) return;
      if (v.paused || v.error) { v.__user = false; fig.classList.remove('hold', 'err'); if (v.error) v.load(); filmPlay(v); }
      else { v.__user = true; try { v.pause(); } catch (e) { /* stopped */ } fig.classList.add('hold'); }
    }
    /* warm-up: after the first screen is on, the posters and then each film are fetched in the background, one at a time, so a screen's film starts at once */
    function warmFilms() {
      if (WARM || REDUCED || SAVE) return; WARM = true;
      var net = navigator.connection && navigator.connection.effectiveType; if (net && /(^|-)2g$/.test(net)) return;
      var ids = Object.keys(C.clips).sort(function (x, y) { return C.clips[x].id < C.clips[y].id ? -1 : 1; });
      ids.forEach(function (id) { var im = new Image(); im.src = C.clips[id].poster; });
      var i = 0;
      function next() {
        if (i >= ids.length) return;
        var id = ids[i++], v = filmPlayer(id);
        var go = function () { setTimeout(next, 120); }, to = setTimeout(go, 6000);
        v.addEventListener('canplaythrough', function () { clearTimeout(to); go(); }, { once: true });
        v.addEventListener('error', function () { clearTimeout(to); go(); }, { once: true });
        try { v.load(); } catch (e) { go(); }
      }
      next();
    }

    /* ----- the right column: Your Selection, on every screen but All Topics and A Closer Look ----- */
    function right() {
      var onStep = S.at.k === 'step' ? stepOf(S.at.role) : null, n = STEPS.length - missing().length, light = S.at.k === 'q';
      var h = '<div class="ysh' + (light ? ' lt' : '') + '"><h2>Your Selection</h2>' + (light ? '' : '<p>' + (n ? n + ' of ' + STEPS.length + ' Chosen' : 'Start with Any Step') + '</p>') + '</div>';
      h += btn('yph' + (C.selCut ? ' cut' : ''), a({ k: 'gal', i: -1 }) + ' aria-label="View the gallery, ' + C.gallery.length + ' photos"', '<img src="' + C.selPhoto + '" alt="" draggable="false" fetchpriority="high">') +
        (light ? '' : btn('ygl', a({ k: 'gal', i: -1 }), 'View Gallery <i>/</i> ' + C.gallery.length + ' Photos'));
      h += '<ol class="ys">';
      STEPS.forEach(function (s, i) {
        var has = stepDone(s), val = stepValue(s), cur = onStep === s;
        h += '<li>' + btn('yr' + (cur ? ' cur' : '') + (has ? ' done' : ''), a({ k: 'step', role: s.role }) + (cur ? ' aria-current="step"' : ''),
          '<span class="nu">' + pad(i + 1) + '</span><span class="tx"><b>' + esc(s.title) + '</b>' + (light && !val ? '' : '<span>' + esc(val || s.hint) + '</span>') + '</span>' + (has ? '<em>Edit</em>' : IC.ch)) + '</li>';
      });
      h += '</ol><div class="yp" id="price">' + priceHtml(light) + '</div>';
      h += btn('yrv', a({ k: 'review' }), 'Review Selection') + bagHtml();
      return h;
    }
    function priceHtml(light) {
      var p = shopNow();
      if (S.size && S.size.ask) return (light ? '' : '<p class="p1">Price on Request</p>') + '<p class="p2">We quote this size personally. ' + btn('lk', a({ k: 'contact' }), 'Contact Us') + '</p>';
      if (!S.size) return (light ? '' : '<p class="p1">Your Price</p>') + '<p class="p2">Choose a size to see the price.</p>';
      var all = !missing().length;
      if (!p) return '<p class="p1">' + (all ? 'Your Price' : 'Price So Far') + '</p><p class="p2">The shop is updating the price…</p>';
      return '<p class="p1">' + (all ? 'Your Price' : 'Price So Far') + '</p><p class="p0">' + esc(p.cur) + (p.old ? ' <s>' + esc(p.old) + '</s>' : '') + '</p>' +
        (p.old ? '<p class="pb">' + esc(p.save ? p.save.pct + '% off, applied by the shop' : p.badge || 'Offer applied by the shop') + '</p>' : '') +
        '<p class="p2">' + (all ? 'Incl. taxes. The bag shows the final price.' : 'Incl. taxes. Complete every step for your price.') + '</p>';
    }
    function bagHtml() {
      var m = missing(), sig = signature();
      if (m.length) return '<button type="button" class="bag" disabled aria-disabled="true" title="Still to choose: ' + esc(m.map(function (s) { return s.title.replace(/^Choose /, ''); }).join(', ')) + '">Add to Bag</button>';
      if (S.bagged && S.bagged === sig) return btn('bag ok', 'data-bag="checkout"', 'Go to Checkout');
      return btn('bag ok', 'data-bag="add"', 'Add to Bag');
    }

    /* ----- Overview: the first screen ----- */
    function home() {
      var O = C.home, t = O.tabs[S.ht] || O.tabs[0];
      var h = '<section class="ovm"><div class="ovt' + (plain(O.text).length > 160 ? ' tight' : '') + '" style="width:' + u(O.video.x - 26 - 56) + '"><p class="kk' + (O.kicker.length > 40 ? ' kl' : '') + '">' + esc(O.kicker) + '</p><h1 class="ott">' + O.title.map(function (l) {
        return '<span style="font-size:' + u(l.size) + ';font-weight:' + (l.bold ? 600 : 400) + '">' + esc(l.t) + '</span>'; }).join('') + '</h1>' +
        '<p class="otx' + (plain(O.text).length > 160 ? ' l1' : '') + '">' + rich(O.text) + '</p><div class="oac' + (O.video.x - 82 < 500 ? ' nr' : '') + '">' + btn('fb ed', a(O.filmTo), esc(O.filmLabel) + '<span class="ec">' + IC.ch + '</span>') + btn('fb dk', a({ k: 'fit' }), esc(O.fitLabel)) + '</div>' +
        btn('olk', a(O.deeper), 'Explore Deeper ' + IC.ch) + '</div>' +
        '<div class="pvw" style="left:' + u(O.video.x - 26) + ';top:' + u(O.video.y - 104) + '">' + btn('heroPhoto', a({ k: 'study', i: 0 }) + ' aria-label="A Closer Look: ' + esc(C.studies[0].title) + '"', '<img src="' + O.heroPhoto + '" alt="' + esc(O.heroAlt || '') + '" draggable="false" fetchpriority="high">' + notes({ w: 635, h: 421, notes: O.heroNotes }, esc) + '<span class="hch">' + esc(O.touch) + '</span>') + '</div></section>';
      h += '<nav class="oband" aria-label="About ' + esc(M.name.join(' ')) + '">' + O.band.map(function (b, i) {
        return i === 0 ? btn('ob o0', a(b.to), '<img src="' + O.bandPhoto + '" alt="" draggable="false"><span><b>' + esc(b.text) + '</b><small>' + esc(b.sub) + ' ' + IC.ch + '</small></span>') : btn('ob', a(b.to), '<b>' + esc(b.text) + '</b>');
      }).join('') + '</nav>';
      h += '<section class="olow"><div class="otabs" role="tablist" aria-label="' + esc(O.tabs.map(function (x) { return x.name; }).join(', ')) + '">' + O.tabs.map(function (x, i) {
        var on = i === S.ht; return btn('otab' + (on ? ' on' : ''), 'role="tab" aria-selected="' + on + '" data-ht="' + i + '"', esc(x.name)); }).join('') + '</div>' +
        '<div class="omode">' + btn('om on', 'aria-pressed="true"', 'Quick Answer') + btn('om', a(t.depth), 'In Depth') + '</div>' +
        '<div class="olim">' + (t.clip && C.clips[t.clip] ? filmBox(t.clip, 'oim', '') : t.duo ? btn('oim dbx', a(t.imgTo), duo(t.duo, esc)) : btn('oim', a(t.imgTo), '<img src="' + t.img.src + '" alt="' + esc(t.img.alt) + '" draggable="false" fetchpriority="high">')) + btn('olk2', a(t.imgTo), esc(t.imgLabel) + ' ' + IC.ch) + '</div>' +
        '<div class="ocard' + (plain(t.body).length > 300 ? ' l2' : plain(t.body).length > 210 ? ' l1' : '') + '" role="tabpanel" aria-live="polite"><h2>' + esc(t.title) + '</h2><p>' + rich(t.body) + '</p>' + btn('olk3', a(t.explore.to), esc(t.explore.text) + ' ' + IC.ch) + '</div></section>';
      return h;
    }

    /* ----- the reading: two rows of topics, the questions of the topic, Quick Answer / Deep Dive ----- */
    function band() {
      var cur = S.at.k === 'q' ? C.topics[S.at.t].bandAs : -1, X = C.bandExtra || [], cells = [];
      C.band.forEach(function (ti) {
        var t = C.topics[ti], on = ti === cur;
        cells.push(btn('tb' + (on ? ' on' : ''), a({ k: 'q', t: ti, q: 0, tab: 'qa' }) + (on ? ' aria-current="true"' : ''), esc(t.title)));
        X.forEach(function (x) { if (x.after === ti) cells.push(btn('tb ex', a(x.to), esc(x.text))); });   /* a section that opens its own screen (Dual Plush Concept) */
      });
      cells.push(btn('tb gv', a({ k: 'gal', i: -1 }), 'View Gallery'));
      return '<nav class="band' + (cells.length > 12 ? ' b7' : '') + '" aria-label="Topics">' + cells.join('') + '</nav>';
    }
    function reading() {
      var t = C.topics[S.at.t], q = qOf(S.at), dd = S.at.tab === 'dd', p = Math.min(S.at.p || 0, q.dd.length - 1);
      var h = band() + '<div class="lc"><h2 class="lh">' + esc(t.title) + '</h2>' + (S.at.t === 0 && !DP ? btn('lk cmo', a({ k: 'step', role: 'size' }), 'Custom Made to Order ' + IC.ch) : '') + '<ul class="ql' + (t.qs.length > 7 ? ' dn' : '') + '">';
      t.qs.forEach(function (x, i) { var on = i === S.at.q; h += '<li>' + btn('qb' + (on ? ' on' : ''), a({ k: 'q', t: S.at.t, q: i, tab: 'qa' }) + (on ? ' aria-current="true"' : ''), '<span>' + esc(x.label) + '</span>' + IC.ch) + '</li>'; });
      h += '</ul>' + btn('fb sm all', a({ k: 'all', p: C.topics[S.at.t].page || 0 }), 'All Topics') + '</div>';
      h += '<div class="cc"><div class="tabs" role="tablist" aria-label="Answer">' + btn('tab' + (!dd ? ' on' : ''), 'role="tab" aria-selected="' + !dd + '" ' + a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'qa' }), 'Quick Answer') +
        btn('tab' + (dd ? ' on' : ''), 'role="tab" aria-selected="' + dd + '" ' + a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: 0 }) + (q.dd.length ? '' : ' disabled'), 'Deep Dive') + '</div>';
      h += '<h1 class="qt">' + esc(q.title) + '</h1>';
      var fig = dd && q.dd[p].fig ? q.dd[p].fig : q.fig;
      h += '<div class="qf' + (q.lay && !dd ? ' lq' : '') + '">' + (q.lay && !dd ? layerCompact() : fig && fig.preview ? '<div class="pvw in">' + preview({ w: fig.w, h: fig.h }) + '</div>' : figure(fig, q.figAlt, 'qa')) + '</div>';
      h += '<div class="row' + (q.row.length === 1 ? ' one' : '') + '">' + q.row.map(function (b, i) {
        if (b.film) return btn('fb dk', 'data-film', IC.pl + esc(b.text));
        return b.to ? btn('fb' + (q.row.length === 1 ? ' wide' : ''), a(b.to), esc(b.text) + ' ' + IC.ch) : '';
      }).join('') + '</div>';
      if (!dd) {
        h += '<p class="lead">' + rich(q.lead) + '</p>';
        h += '<div class="ft">' + (q.dd.length ? btn('fb dk', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: 0 }), 'Read the Full Answer ' + IC.ch) : '<span></span>') + btn('fb', a({ k: 'fit' }), 'Is It for Me?') + '</div>';
      } else {
        var part = q.dd[p];
        h += '<div class="part"><h2>' + esc(part.h) + '</h2><p class="pn">' + (p + 1) + ' / ' + q.dd.length + '</p></div><p class="body' + (/\n/.test(part.b) ? ' two' : '') + '">' + rich(part.b) + '</p>';
        h += '<div class="ft">' + (p > 0 ? btn('fb', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: p - 1 }), 'Previous') : btn('fb', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'qa' }), 'Quick Answer')) +
          (p + 1 < q.dd.length ? btn('fb dk', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: p + 1 }), 'Next <i>/</i> ' + esc(q.dd[p + 1].h)) : btn('fb dk', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'qa' }), 'Back to ' + esc(q.label))) + '</div>';
      }
      return h + '</div>';
    }

    /* ----- All Topics: two pages, as the book's index ----- */
    function allTopics() {
      var p = S.at.p || 0, P = C.index[p];
      var h = '<div class="ah"><h1>All Topics <i>/</i> ' + (p + 1) + ' of ' + C.index.length + '</h1>' + btn('fb', a({ k: 'study', i: 0 }), 'A Closer Look') + btn('fb', a({ k: 'fit' }), 'Is It for Me?') +
        btn('fb', a({ k: 'all', p: (p + 1) % C.index.length }), p ? 'Previous Topics' : 'More Topics') + '</div><div class="cols">';
      P.forEach(function (row) {
        h += '<div class="arow">';
        row.forEach(function (ti) {
          var t = C.topics[ti];
          h += '<section class="tg"><h2>' + esc(t.title) + '</h2><ol>' + t.qs.map(function (q, qi) { return '<li>' + btn('ab', a({ k: 'q', t: ti, q: qi, tab: 'qa' }), '<span>' + esc(q.label) + '</span>' + IC.ch) + '</li>'; }).join('') + '</ol></section>';
        });
        h += '</div>';
      });
      return h + '</div>';
    }

    /* ----- Gallery: the grid, one photo, the enlarged photo ----- */
    function backLabel() { return S.ret ? 'Back to My Topic' : 'Back to Overview'; }
    function gallery() {
      var i = S.at.i, G = C.gallery, h;
      if (i < 0) {
        h = '<div class="gh"><h1>Gallery</h1>' + btn('fb', 'data-back', esc(backLabel())) + '</div><ul class="gg' + (G.length > 12 ? ' dg' : '') + '">';
        G.forEach(function (g, k) { h += '<li>' + btn('gt', a({ k: 'gal', i: k }), '<span class="im"><img src="' + g.thumb + '" alt="" loading="lazy" draggable="false"></span><span class="cp">' + esc(g.caption) + '</span>') + '</li>'; });
        return h + '</ul>';
      }
      var g = G[i], P = (i + G.length - 1) % G.length, N = (i + 1) % G.length;
      /* Revision 19.6: a side arrow each side of the photo, a strip of all the photos under it (the one shown is marked) and a way back to the selection */
      h = '<div class="gh"><h1>' + esc(g.title) + '</h1>' + btn('fb', 'data-back', esc(backLabel())) + btn('fb', a({ k: 'gal', i: -1 }), 'All Photos') + '</div>';
      h += btn('gx pr', a({ k: 'gal', i: P }) + ' aria-label="Previous photo: ' + esc(G[P].title) + '"', IC.bk + '<span>Prev</span>');
      h += btn('gm', a({ k: 'big', i: i }) + ' aria-label="Enlarge Photo: ' + esc(g.title) + '"', '<img src="' + g.img + '" alt="' + esc(g.alt) + '" draggable="false">');
      h += btn('gx nx', a({ k: 'gal', i: N }) + ' aria-label="Next photo: ' + esc(G[N].title) + '"', '<span>Next</span>' + IC.ch);
      h += '<ul class="gs" aria-label="All photos">' + G.map(function (x, k) {
        return '<li>' + btn('gsb' + (k === i ? ' on' : ''), a({ k: 'gal', i: k }) + ' aria-label="' + esc(x.title) + '"' + (k === i ? ' aria-current="true"' : ''), '<img src="' + x.thumb + '" alt="" loading="lazy" draggable="false">') + '</li>'; }).join('') + '</ul>';
      h += '<div class="gn"><p>' + (i + 1) + ' / ' + G.length + '</p>' + btn('fb', a({ k: 'big', i: i }), 'Enlarge Photo') +
        (g.about ? btn('fb', a(g.about), 'Read About It') : '') + btn('fb dk', a(firstOpenStep()), 'Continue Your Selection ' + IC.ch) + '</div>';
      return h;
    }
    function enlarged() {
      var g = C.gallery[S.at.i];
      return '<div class="bgh"><h1>' + esc(g.title) + '</h1>' + btn('fb', a({ k: 'gal', i: S.at.i }), 'All Photos') + btn('xc', 'data-close aria-label="Close the enlarged photo"', IC.x) + '</div>' +
        '<div class="bgi"><img src="' + g.img + '" alt="' + esc(g.alt) + '" draggable="false"></div>';
    }

    /* ----- A Closer Look 08, the exploded view (Revision 19.5): the picture has no words in it; the numbers, the two group names, the six layer bands and the
       five chips are live text. A number, a band and its point in the list light together (hover, focus, touch); the 888 x 642 card is laid out in frame units */
    function layerBoard(s) {
      var L = s.layers, f = s.fig, PX = 120, PY = 12, PW = 744, K = PW / f.w, PH = f.h * K;   /* the picture sits right of a 120-unit gutter that holds the bracket, the group names and the numbers */
      var h = '<div class="lyb" style="width:' + u(888) + ';height:' + u(642) + '"><img class="lyp" src="' + f.src + '" alt="' + esc(s.alt) + '" draggable="false" style="left:' + u(PX) + ';top:' + u(PY) + ';width:' + u(PW) + ';height:' + u(PH) + '">';
      var seen = {};
      L.bands.forEach(function (b) {   /* every band of a selection is a button of that selection: a touch or a click on either lights both */
        var y0 = PY + b.y0 * K, y1 = PY + b.y1 * K;
        h += '<button type="button" class="bd" data-mk="' + b.num + '" tabindex="-1" aria-hidden="true" style="left:' + u(PX + 10) + ';top:' + u(y0) + ';width:' + u(PW - 20) + ';height:' + u(y1 - y0) + '"></button>';
      });
      L.groups.forEach(function (g) {
        var y0 = PY + g.y0 * K + 4, y1 = PY + g.y1 * K - 4;
        h += '<div class="gb" style="top:' + u(y0) + ';height:' + u(y1 - y0) + '"></div><p class="gl" style="top:' + u(y0) + ';height:' + u(y1 - y0) + '">' + esc(g.label) + '</p>';
      });
      L.bands.forEach(function (b) {
        var mid = PY + (b.y0 + b.y1) / 2 * K, first = !seen[b.num], it = nameOf(s, b.num); seen[b.num] = 1;
        h += '<i class="ld" style="top:' + u(mid) + ';left:' + u(88) + ';width:' + u(PX + 14 - 88) + '"></i>' +
          (first ? btn('mk', 'data-mk="' + b.num + '" aria-label="' + esc(it.h) + '" style="left:' + u(58) + ';top:' + u(mid - 15) + '"', esc(b.num))
            : '<span class="mk ek" data-mk="' + b.num + '" aria-hidden="true" style="left:' + u(58) + ';top:' + u(mid - 15) + '">' + esc(b.num) + '</span>');   /* the same number again on the selection's second band: it lights with it */
      });
      h += '<ul class="chs" aria-label="' + esc(L.pill) + '" style="top:' + u(PY + PH + 14) + '">' + L.chips.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>';
      return h;
    }
    function nameOf(s, num) { for (var i = 0; i < s.items.length; i++) { if (s.items[i].num === num) return s.items[i]; } return { h: num }; }
    /* the same picture and the same four selections as a compact board, for Combined Comfort: the picture left with its numbers, the four buttons right */
    function layerCompact() {
      var s = null, i; for (i = 0; i < C.studies.length; i++) { if (C.studies[i].layers) s = C.studies[i]; }
      if (!s) return '';
      var L = s.layers, f = s.fig, PH = 233, K = PH / f.h, PW = f.w * K, PX = 40, seen = {};
      var h = '<div class="lyb lyc" style="width:' + u(700) + ';height:' + u(233) + '"><img class="lyp" src="' + f.src + '" alt="' + esc(s.alt) + '" draggable="false" style="left:' + u(PX) + ';top:0;width:' + u(PW) + ';height:' + u(PH) + '">';
      L.bands.forEach(function (b) {
        var y0 = b.y0 * K, y1 = b.y1 * K;
        h += '<button type="button" class="bd" data-mk="' + b.num + '" tabindex="-1" aria-hidden="true" style="left:' + u(PX + 4) + ';top:' + u(y0) + ';width:' + u(PW - 8) + ';height:' + u(y1 - y0) + '"></button>';
      });
      L.bands.forEach(function (b) {
        var mid = (b.y0 + b.y1) / 2 * K, first = !seen[b.num]; seen[b.num] = 1;
        h += '<i class="ld" style="top:' + u(mid) + ';left:' + u(26) + ';width:' + u(PX + 8 - 26) + '"></i>' +
          (first ? btn('mk', 'data-mk="' + b.num + '" aria-label="' + esc(nameOf(s, b.num).h) + '" style="left:' + u(4) + ';top:' + u(mid - 10) + '"', esc(b.num))
            : '<span class="mk ek" data-mk="' + b.num + '" aria-hidden="true" style="left:' + u(4) + ';top:' + u(mid - 10) + '">' + esc(b.num) + '</span>');
      });
      h += '<ol class="lyl" style="left:' + u(PX + PW + 24) + ';width:' + u(700 - PX - PW - 24) + '">' + s.items.map(function (it) {
        return '<li>' + btn('lyi', 'data-mk="' + it.num + '"', '<b>' + esc(it.num) + '</b><span>' + esc(it.h) + '</span>') + '</li>'; }).join('') + '</ol></div>';
      return h;
    }

    /* ----- A Closer Look ----- */
    function study() {
      var s = C.studies[S.at.i], n = C.studies.length;
      var L = s.layers;
      var h = '<div class="sh' + (s.sub ? ' hs' : '') + '"><p class="kk">' + esc(s.kicker) + '</p><h1>' + esc(s.title) + '</h1>' + (s.sub ? '<p class="sb">' + rich(s.sub) + '</p>' : '') + btn('fb', 'data-back', esc(backLabel())) + '</div>';
      h += '<div class="sfig' + (L ? ' lay' : '') + '">' + (s.touch ? touchBoard() : L ? layerBoard(s) : figure(s.fig, s.alt, 'sf', { nogal: true })) + '</div><div class="sic' + (s.touch ? ' tch' : '') + '">' + (s.touch ? touchPanel() + '<ol hidden' : '<ol') + ' class="si' + (L ? ' six' : '') + '">' + s.items.map(function (it) {
        return '<li data-it="' + esc(it.num) + '"><p class="no">' + esc(it.num) + '</p><h2>' + esc(it.h) + '</h2><p>' + rich(it.b) + '</p></li>'; }).join('') + '</ol>';
      if (s.cta) h += (s.cta.film ? btn('fb dk cta', 'data-film', IC.pl + esc(s.cta.text)) : btn('fb dk cta', a(s.cta.to), esc(s.cta.text) + ' ' + IC.ch));
      h += '</div><div class="sn">' + btn('lk', a({ k: 'gal', i: -1 }), 'View Gallery ' + IC.ch) + '<nav aria-label="A Closer Look">' + C.studies.map(function (x, k) {
        var on = k === S.at.i; return btn('sno' + (on ? ' on' : ''), a({ k: 'study', i: k }) + ' aria-label="' + esc(x.title) + '"' + (on ? ' aria-current="true"' : ''), pad(k + 1)); }).join('') + '</nav>' +
        btn('lk', a(firstOpenStep()), 'Your Selection ' + IC.ch) + '</div>';
      return h;
    }

    /* ----- Is It for Me? ----- */
    function fitScreen() {
      var F = C.fit;
      var h = '<p class="kk2">' + esc(F.kicker) + '</p><h1 class="ft1">' + esc(F.title) + '</h1>' + figure(F.img, F.alt, 'fitf');
      h += '<div class="fi">' + F.items.map(function (it, i) { return '<section class="' + (i === F.items.length - 1 ? 'alt' : '') + '"><h2>' + esc(it.h) + '</h2><p>' + rich(it.b) + '</p>' + (it.more ? '<p class="fml">' + [].concat(it.more).map(function (m) { return btn('lk', a(m.to), esc(m.text) + ' ' + IC.ch); }).join('') + '</p>' : '') + '</section>'; }).join('') + '</div>';
      h += '<div class="ft">' + btn('fb', 'data-back', esc(S.ret ? 'Back to My Topic' : 'Back to Overview')) + link(F.how, 'fb') + link(F.choose, 'fb dk') + '</div>';
      return h;
    }

    /* ----- Research & Sources: the book's evidence page; each source opens on its own site, the limit of the claim stays in view ----- */
    function research() {
      var E = C.research, h = '<div class="rsh"><p class="kk2">Research &amp; Sources</p><h1>' + esc(E.title) + '</h1></div><ol class="rsl">';
      E.items.forEach(function (it) {
        h += '<li><div><h2>' + esc(it.h) + '</h2><p>' + rich(it.text) + '</p></div><a class="fb rsa" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer" aria-label="Read Source: ' + esc(it.h) + ' (opens a new tab)">Read Source ' + IC.ch + '</a></li>';
      });
      h += '</ol><p class="rsn">' + rich(E.note) + '</p><div class="ft">';
      E.buttons.forEach(function (b, i) {
        var mine = i === 0 && S.ret && S.ret.k === 'q' && b.to.k === 'q' && S.ret.t === b.to.t && S.ret.q === b.to.q;   /* back to the very part the customer came from */
        h += mine ? btn('fb', 'data-back', esc(b.text)) : link(b, 'fb' + (i ? ' dk' : ''));
      });
      return h + '</div>';
    }

    /* ----- the full film: the model's own film, loaded only when asked for; Close Film returns to the place ----- */
    function film() {
      var where = S.ret && S.ret.k === 'q' ? C.topics[S.ret.t].title : S.ret && S.ret.k === 'study' ? 'A Closer Look' : 'Overview';
      var on = !!S.at.play;
      var h = '<div class="fmh"><h1>' + esc(M.name.join(' ')) + ' <i>/</i> ' + esc(where) + '</h1>' + btn('fb', 'data-back', 'Close Film') + '</div>';
      h += '<div class="fmp">' + (on ? '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(M.film.youtube) + '?autoplay=1&rel=0&playsinline=1&cc_load_policy=1" title="' + esc(M.name.join(' ')) + ': the full film" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>' :
        btn('fmpo', 'data-filmplay aria-label="Play the full film"', '<img src="' + C.film.poster + '" alt="" draggable="false"><span>' + IC.pl + 'Play the Full Film</span>')) + '</div>';
      h += '<div class="fmf"><p>Watch the Full Film <small>The film opens from YouTube with sound and captions.</small></p>' + btn('fb', 'data-back', 'Read the Answer') + '</div>';
      return h;
    }

    /* ----- Select & Buy: one step at a time, in any order; the shop's own options ----- */
    function stepScreen() {
      var s = stepOf(S.at.role), i = STEPS.indexOf(s), P = C.stepPages[s.kind] || {}, h = '';
      h += '<div class="sth"><h1>' + esc(s.title) + '</h1>' + (s.kind === 'depth' || s.kind === 'finish' ? how('<b>Tap a ' + s.kind + ' to select it.</b>') : '') + '<p>Custom Made to Order <i>/</i> Step ' + (i + 1) + ' of ' + STEPS.length + '</p></div><div class="sbody k-' + s.kind + '">';
      if (s.kind === 'pair') h += pairScreen(); else if (s.kind === 'size') h += sizeScreen(); else if (s.kind === 'depth') h += depthScreen(); else if (s.kind === 'finish') h += finishScreen(); else if (s.kind === 'size') {
        h += '<h2 class="s2 szh">Width × Length in cm<span>Custom Made to Order' + (D.sizes.length ? ' <i>/</i> ' + D.sizes.length + ' Sizes' : '') + '</span></h2>' +
          how('<b>Tap a size to select it.</b> Your size is ticked, added to Your Selection, and the shop\'s price appears.') + '<div class="sz">';
        D.sizes.forEach(function (z) { var on = S.size && S.size.dims.join('x') === z.dims.join('x');
          h += btn('zt' + (on ? ' on' : ''), 'data-pick="size" data-v="' + z.dims.join('x') + '" aria-pressed="' + on + '"', '<i class="rd">' + (on ? IC.ok : '') + '</i><span>' + esc(z.name || 'Size') + '</span><b>' + z.dims[0] + ' × ' + z.dims[1] + '</b>'); });
        h += '<a class="zt cu" href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener"><i class="rd"></i><span>Contact Us</span><b>More Sizes</b></a></div>';
        if (!D.sizes.length) h += '<p class="note">The sizes appear as soon as the shop has loaded its options.</p>';
      } else if (s.kind === 'depth') {
        h += '<div class="dl">' + (P.fig ? figure(P.fig, P.alt, 'dfig') : '') + '<div class="dr">' + how('<b>Tap a depth to select it.</b>');
        D.depths.forEach(function (d, n) { var on = S.depth && S.depth.cm === d.cm, w = M.depths[d.cm] || {};
          h += btn('lv ld' + (on ? ' on' : ''), 'data-pick="depth" data-v="' + d.cm + '" aria-pressed="' + on + '"', '<span class="lvg">' + lvDots(n) + lvBar(n, D.depths.length) + '</span><span class="lvx"><b>' + d.cm + ' cm</b><span class="rg">' + esc(w.line || '') + '</span></span><span class="lvr"><em class="pr">' + delta(d.mod) + '</em>' + (on ? IC.ok : '') + '</span>'); });
        h += (P.syn ? btn('lk', a(P.syn.to), esc(P.syn.text) + ' ' + IC.ch) : '') + '</div></div>';
        h += '<div class="dn"><h2>' + esc(P.head || '') + '</h2>' + (P.compare ? btn('fb', a(P.compare.to), esc(P.compare.text)) : '') + '<p>' + rich(P.text || '') + '</p></div>';
      } else if (s.kind === 'mix' || s.kind === 'firmness') {
        var sg = suggestion(), B = M.firmness.bands, mix = s.kind === 'mix';
        h += '<h2 class="s2">' + (mix ? 'Find Your Mix' : 'Find Your Firmness') + '</h2><div class="inp"><label><span>Body Weight (kg)</span><input type="number" inputmode="decimal" min="30" max="250" id="kg" value="' + esc(S.kg) + '"></label>' +
          (mix ? '' : '<label><span>Height (cm)</span><input type="number" inputmode="decimal" min="120" max="230" id="cm" value="' + esc(S.cm) + '"></label>') + '<p class="sgl" aria-live="polite">' + sugLine(sg) + '</p></div>';
        h += '<h3 class="s3">' + (mix ? 'Latex Mattress First <i>/</i> Latex Topper Second' : 'Compare Firmness Options') + '</h3>' +
          how('<b>Tap a ' + (mix ? 'mix' : 'firmness') + ' to select it.</b> Or type your details above: the recommended one is selected for you, and you can still choose any other.') + '<div class="fc n' + B.length + '">';
        B.forEach(function (b, k) {
          var on = S.firmness === b.key, rec = sg && !sg.outside && sg.i === k, spec = !mix && b.key === 'Extra Firm' && D18.specialist;
          var body = lvDots(k) + '<b>' + esc(b.title) + '</b>' + (mix ? '<span class="sh2">' + esc(b.show) + '</span>' : '') + lvBar(k, B.length) + '<span class="rg">' + esc(b.label) + '</span>';
          if (spec) { h += '<a class="lv lf spec' + (rec ? ' sug' : '') + '" href="' + esc(D18.specialist.url) + '" target="_blank" rel="noopener">' + body + '<span class="sp">' + esc(D18.specialist.label) + '</span><em class="tag">' + (rec ? 'Recommended for You' : 'Specialist') + '</em></a>'; return; }
          var md = mix ? D.firmMod[b.key] : null;
          h += btn('lv lf' + (on ? ' on' : '') + (rec ? ' sug' : ''), 'data-pick="firmness" data-v="' + esc(b.key) + '" aria-pressed="' + on + '"', body +
            '<span class="pr">' + (mix ? delta(md) : '<span class="dl0">Included</span> <small>same price</small>') + '</span>' +
            (on ? '<em class="tag on">' + IC.ok + (rec ? ' Recommended for You' : sg && !sg.outside ? ' Your Own Choice' : ' Selected') + '</em>' : rec ? '<em class="tag">Recommended for You</em>' : ''));
        });
        h += '</div>';   /* Revision 19.1: the instruction line above the buttons says it; the paragraph that repeated it is gone */
        h += '<div class="gl2">' + (P.order ? btn('lk', a(P.order.to), esc(P.order.text) + ' ' + IC.ch) : '') + (sg && (sg.outside || sg.specialist) ? '<a class="lk" href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener">Outside the Guide? Ask Us ' + IC.ch + '</a>' : '') + '</div>';
      } else if (s.kind === 'covers' || s.kind === 'cover') {
        h += '<h2 class="s2">Choose Your Fabric</h2>' + how('<b>Tap a fabric to select it.</b>' + (s.also ? ' Then choose the finish below.' : '')) + '<div class="cv">';
        D.covers.forEach(function (c) { if (!c) return; var on = S.cover && S.cover.i === c.i, f18 = (D18.covers || [])[c.i] || {};
          h += btn('cc fab' + (on ? ' on' : ''), 'data-pick="cover" data-v="' + c.i + '" aria-pressed="' + on + '"',
            '<i class="sw"' + (f18.img ? ' style="background-image:url(\'' + esc(f18.img) + '\')"' : '') + '></i><b>' + esc(c.name) + '</b><span>' + delta(c.mod) + '</span>' + (on ? IC.ok : IC.ch)); });
        h += '</div>';
        if (s.also) {
          h += '<h2 class="s2">Choose Your Finish</h2><div class="cv">';
          D.finishes.forEach(function (f) { if (!f) return; var on = S.finish && S.finish.i === f.i;
            var fg = FIN && FIN[f.i ? 'one' : 'sep'];
            h += btn('cc fin' + (fg ? ' fdr' : '') + (on ? ' on' : ''), 'data-pick="finish" data-v="' + f.i + '" aria-pressed="' + on + '"', (fg ? '<i class="fd"><em>' + (f.i ? 'One cover' : 'Two covers') + '</em><svg viewBox="' + fg.vb + '" role="img" aria-label="' + esc(f.name) + ' drawing">' + fg.body + '</svg></i>' : '') + '<b>' + esc(f.name) + '</b><span>' + esc(M.finishes[f.i].line) + (f.mod ? ' ' + delta(f.mod) : '') + '</span>' + (on ? IC.ok : IC.ch)); });
          h += '</div>';
        }
      }
      h += '</div>' + (P.links && P.links.length ? '<div class="slk">' + P.links.map(function (l) { return btn('fb sm', a(l.to), esc(l.text)); }).join('') + '</div>' : '');
      var nx = i + 1 < STEPS.length ? { k: 'step', role: STEPS[i + 1].role } : { k: 'review' };
      h += '<div class="ft">' + btn('fb', a({ k: 'home' }), 'Overview') + btn('fb dk', a(nx), i + 1 < STEPS.length ? 'Next <i>/</i> ' + esc(STEPS[i + 1].title) : 'Review Selection') + '</div>';
      return h;
    }
    /* Revision 19.1: every choice step says plainly that its buttons are chosen by a tap (the owner, 15 Dec: "not just a table of sizes") */
    /* Revision 19.2: the level tiles of the owner's reference (light tile, dots, the name, a segmented bar, the range; dark with white words when chosen).
   The dots and the bar count the position among the options the shop offers: nothing is typed here. */
  function lvDots(i) { var h = '<i class="dots" aria-hidden="true">'; for (var k = 0; k <= i; k++) h += '<s></s>'; return h + '</i>'; }
  function lvBar(i, n) { var h = '<i class="lvb" aria-hidden="true">'; for (var k = 0; k < n; k++) h += '<s' + (k <= i ? ' class="f"' : '') + '></s>'; return h + '</i>'; }
  function how(t) { return '<p class="how">' + IC.tap + '<span>' + t + '</span></p>'; }
    /* ---------- Partners: two people, two mattresses. Each person is considered alone; their weights are never added together. ----------
       S.p = the two people (figure, weight, height), S.g = the firmness each one lies on (0 Medium, 1 Firm, 2 Extra Firm), S.sw = the sides exchanged
       on the screen (the shop records the pair, not the sides), S.hold = the two people do not make a pair the shop offers: the step is open again. */
    var PN = ['Partner A', 'Partner B'], GN = M.firmness.grades;
    function recOf(i) {
      var kg = num(S.p[i].kg), x = M.firmness.max; if (kg == null) return null; kg = Math.round(kg);
      if (kg < 30 || kg > 250) return { out: 1 };
      if (kg <= x[0]) return { low: 1 };
      return { i: kg <= x[1] ? 0 : kg <= x[2] ? 1 : 2, edge: Math.abs(kg - x[1] - .5) <= 3 ? [0, 1] : Math.abs(kg - x[2] - .5) <= 3 ? [1, 2] : null };
    }
    function pairKey(a0, b0) { var B = M.firmness.bands, lo = Math.min(a0, b0), hi = Math.max(a0, b0); for (var i = 0; i < B.length; i++) if (B[i].g[0] === lo && B[i].g[1] === hi) return B[i].key; return null; }
    function assign(g) {   /* a pair chosen as a whole: the firmer mattress goes under the heavier person; without weights, as written */
      var k0 = num(S.p[0].kg), k1 = num(S.p[1].kg), r0 = recOf(0), r1 = recOf(1);
      if (k0 != null && k1 != null) return k0 <= k1 ? [g[0], g[1]] : [g[1], g[0]];
      if (r0 && r0.i === g[1]) return [g[1], g[0]];
      if (r1 && r1.i === g[0]) return [g[1], g[0]];
      return [g[0], g[1]];
    }
    function syncPair() {   /* the pair can also be changed in the shop's own list */
      if (S.firmness === S.fs) return;
      S.fs = S.firmness; var bd = bandOf(S.firmness); if (!bd) return;
      S.hold = ''; if (S.g[0] == null || S.g[1] == null || pairKey(S.g[0], S.g[1]) !== bd.key) S.g = assign(bd.g);
    }
    function pickGrade(i, k) {
      if (S.g[i] === k && !S.hold) return;
      S.g[i] = k; S.auto = false; var o = S.g[1 - i];
      if (o == null) { toast(PN[i] + ': ' + GN[k].title + '. Now choose for ' + PN[1 - i] + '.'); draw(); return; }
      if (o === k) { S.hold = 'same'; draw(); return; }
      S.hold = ''; var key = pairKey(o, k);
      if (S.firmness === key) draw(); else { S.fs = key; choose('firmness', key, { stay: true }); }
    }
    /* 0.9 s after typing: the recommended pair becomes the selection when it costs nothing extra (the owner's rule for Extra Firm on Ambient: recommended,
       never chosen for the customer); an earlier automatic choice that no longer fits is opened again */
    function evalPeople() {
      if (S.at.k !== 'step' || S.at.role !== 'firmness') return;
      var r0 = recOf(0), r1 = recOf(1); if (!r0 || !r1) return;
      var key = r0.i != null && r1.i != null && r0.i !== r1.i ? pairKey(r0.i, r1.i) : null;
      if (key && (S.firmness === key || D.firmMod[key] === 0)) {
        S.g = [r0.i, r1.i]; S.hold = '';
        if (S.firmness === key) draw(); else { S.auto = true; S.fs = key; choose('firmness', key, { stay: true, toast: 'Firmness: ' + key + ', recommended for your two weights. The shop\'s option is set.' }); }
      } else { if (S.auto) S.hold = key ? 'rec' : 'same'; draw(); }
    }
    function duoPeople() { return (S.sw ? [1, 0] : [0, 1]).map(function (i) { var r = recOf(i), p = S.p[i], k = num(p.kg), c = num(p.cm); return { f: p.f, kg: k && k >= 30 && k <= 250 ? k : 0, cm: c && c >= 120 && c <= 230 ? c : 0, g: S.g[i] != null ? S.g[i] : r && r.i != null ? r.i : null, n: PN[i], word: 'To choose' }; }); }
    function duoNow(o) { var P = duoPeople(), an = S.__an || ''; S.__an = ''; return duo(Object.assign({ mode: 'bed', W: S.size ? S.size.dims[0] : 160, L: S.size ? S.size.dims[1] : 200, core: S.depth && M.depths[S.depth.cm] ? M.depths[S.depth.cm].core : 16, a: P[0], b: P[1], anim: an, label: 'Your bed from above and from its foot end. ' + P.map(function (p) { return p.n + ': ' + (p.g == null ? 'firmness still to choose' : GN[p.g].title); }).join('. ') }, o || {}), esc); }
    function miniBody(f) { var s = SIL[f]; return '<svg class="mb" viewBox="' + (-s.w / 2 - 20) + ' 0 ' + (s.w + 40) + ' 1000" aria-hidden="true"><path d="' + s.d + '" fill="currentColor" fill-rule="evenodd"/></svg>'; }
    function person(i, side) {
      var p = S.p[i], r = recOf(i), st = S.u === 'st';
      var h = '<section class="ps" aria-label="' + PN[i] + '"><div class="psh"><h2>' + PN[i] + '</h2><span>' + side + '</span></div><div class="pfg" role="group" aria-label="Figure for ' + PN[i] + '">' + [['w', 'Her'], ['m', 'Him']].map(function (x) { return btn('pfb' + (p.f === x[0] ? ' on' : ''), 'data-figr="' + i + ':' + x[0] + '" aria-pressed="' + (p.f === x[0]) + '"', miniBody(x[0]) + '<span>' + x[1] + '</span>'); }).join('') + '</div>';
      function inp(id, lab, val, unit, max) { return '<label class="pin"><span>' + lab + '</span><i><input type="text" inputmode="decimal" autocomplete="off" maxlength="' + max + '" id="' + id + i + '" value="' + esc(val) + '" aria-label="' + PN[i] + ', ' + lab + ' in ' + unit + '"><em>' + unit + '</em></i></label>'; }
      h += '<div class="pis' + (st ? ' st' : '') + '">' + (st ? inp('s', 'Weight', p.st || '', 'st', 2) + inp('l', 'and', p.lb || '', 'lb', 2) : inp('w', 'Weight', p.kg, 'kg', 5)) + inp('h', 'Height', p.cm, 'cm', 3) + '</div>';
      h += '<div class="pgs" role="group" aria-label="Firmness for ' + PN[i] + '">' + GN.map(function (g, k) { var on = S.g[i] === k, rc = r && r.i === k;
        return btn('pg' + (on ? ' on' : '') + (rc ? ' rc' : ''), 'data-grade="' + i + ':' + k + '" aria-pressed="' + on + '"', '<i class="gsw g' + k + '"></i><b>' + g.title + '</b><span>' + (rc ? (on ? 'Fits your weight' : 'For your weight') : (st ? g.st : g.range)) + '</span>'); }).join('') + '</div>';
      return h + '</section>';
    }
    function pairLine() {
      var r0 = recOf(0), r1 = recOf(1), R = [r0, r1], bad = R.map(function (r, i) { return r && r.out ? 'The weight of ' + PN[i] + ' is outside our guide.' : r && r.low ? PN[i] + ' is under 49 kg, and the pairs we offer begin at Medium.' : ''; }).filter(Boolean);
      if (S.hold === 'same' && S.g[0] != null && S.g[0] === S.g[1]) return { h: 'You have both chosen ' + GN[S.g[0]].title, t: 'This bed comes in mixed pairs only. A single mattress may suit you better.', ask: 1 };
      if (bad.length) return { h: 'Let us help you with this one', t: bad.join(' ') + ' Tell us both weights and heights and we will advise you.', ask: 1 };
      if (r0 && r1) {
        if (r0.i === r1.i) return { h: 'You both match ' + GN[r0.i].title, t: 'This bed comes in mixed pairs only. A single mattress may suit you better.' + (R[0].edge || R[1].edge ? ' One of you is near a boundary, so do ask us.' : ''), ask: 1 };
        var key = pairKey(r0.i, r1.i), ed = R.map(function (r, i) { return r.edge ? PN[i] : ''; }).filter(Boolean);
        return { h: 'We recommend ' + key, t: (S.firmness === key && !S.hold ? 'It is selected. ' : 'Tap the pair below to choose it. ') + (ed.length ? ed.join(' and ') + (ed.length > 1 ? ' are' : ' is') + ' close to a boundary: ask us if you are unsure.' : 'You can change either side.'), rec: key };
      }
      if (r0 || r1) return { h: 'And ' + PN[r0 ? 1 : 0] + '?', t: 'Enter the other weight, or tap a firmness on that side.' };
      if (S.firmness && !S.hold) return { h: S.firmness, t: 'You can change either side, or enter your weights to check it.' };
      return { h: 'Tell us about each of you', t: 'Enter each weight on its own, or tap a firmness on each side.' };
    }
    function pairScreen() {
      var o = S.sw ? [1, 0] : [0, 1], L = pairLine(), P = C.stepPages.pair;
      var h = '<div class="pp">' + person(o[0], 'Left side') + '<div class="pbd"><div class="pbt">' + btn('psw', 'data-swap', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h11m-3.5-3.5L18 7l-3.5 3.5M17 17H6m3.5 3.5L6 17l3.5-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Swap Sides') +
        '<div class="punit" role="group" aria-label="Units">' + ['kg', 'st'].map(function (x) { return btn('pu' + (S.u === x ? ' on' : ''), 'data-unit="' + x + '" aria-pressed="' + (S.u === x) + '"', x); }).join('') + '</div></div>' + duoNow({ words: 1 }) + '</div>' + person(o[1], 'Right side') + '</div>';
      h += '<div class="pm"><div aria-live="polite"><h2>' + esc(L.h) + '</h2><p>' + esc(L.t) + '</p></div><div class="pmb">' + (L.ask ? btn('fb dk', a({ k: 'contact' }), 'Contact Us') + btn('fb', a({ k: 'fit' }), 'Is It for Me?') : btn('fb', a(P.how.to), esc(P.how.text))) + '</div></div>';
      h += '<div class="p3" role="group" aria-label="The three pairs">' + M.firmness.bands.map(function (b1) { if (!(b1.key in D.firmMod)) return ''; var on = S.firmness === b1.key && !S.hold, rc = L.rec === b1.key;
        return btn('lv p1c' + (on ? ' on' : '') + (rc ? ' rc' : ''), 'data-pick="firmness" data-v="' + esc(b1.key) + '" aria-pressed="' + on + '"', '<i class="g2"><s class="g' + b1.g[0] + '"></s><s class="g' + b1.g[1] + '"></s></i><span><b>' + esc(b1.title) + '</b><small>' + (rc ? 'Recommended ' + (D.firmMod[b1.key] ? delta(D.firmMod[b1.key]) : '') : delta(D.firmMod[b1.key])) + '</small></span>' + (on ? IC.ok : '')); }).join('') + '</div>';
      return h;
    }
    function redrawStep(id) {   /* the field keeps the finger */
      var f = id && $('#' + id), pos = f ? f.selectionStart : null; $('#mn').innerHTML = stepScreen(); fit();
      var n = id && $('#' + id); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(pos, pos); } catch (er) { /* older browser */ } }
    }
    function pairInput(t) {
      var i = +t.id.charAt(1), k = t.id.charAt(0), p = S.p[i], id = t.id;
      if (k === 'h') p.cm = t.value; else if (k === 'w') { p.kg = t.value; p.st = p.lb = ''; }
      else { p[k === 's' ? 'st' : 'lb'] = t.value; var s0 = num(p.st); p.kg = s0 == null ? '' : ((s0 * 14 + (num(p.lb) || 0)) * .45359237).toFixed(1); }
      keep(); clearTimeout(pairInput.t); if (k !== 'h') clearTimeout(pairInput.e);
      pairInput.t = setTimeout(function () { if (S.at.k === 'step' && S.at.role === 'firmness') redrawStep(id); }, 350);
      if (k !== 'h') pairInput.e = setTimeout(function () {
        if (S.at.k !== 'step' || S.at.role !== 'firmness') return;
        var f = R.activeElement && R.activeElement.id, el = f && $('#' + f), pos = el ? el.selectionStart : null; evalPeople();
        var n = f && $('#' + f); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(pos, pos); } catch (er) { /* older browser */ } } }, 900);
    }
    function pairClick(el) {
      var v = el.getAttribute('data-grade'), q; if (v) { q = v.split(':'); pickGrade(+q[0], +q[1]); return '[data-grade="' + v + '"]'; }
      if ((v = el.getAttribute('data-figr'))) { q = v.split(':'); S.p[+q[0]].f = q[1]; keep(); draw(); return '[data-figr="' + v + '"]'; }
      if ((v = el.getAttribute('data-unit'))) {
        if (v === 'st') S.p.forEach(function (p) { var kg = num(p.kg); if (kg == null || p.st) return; var lb = Math.round(kg / .45359237); p.st = String(Math.floor(lb / 14)); p.lb = String(lb % 14); });
        S.u = v; keep(); draw(); return '[data-unit="' + v + '"]'; }
      if (el.hasAttribute('data-swap')) { S.sw = !S.sw; S.__an = 'sw'; keep(); draw(); return '[data-swap]'; }
      return '';
    }
    /* the other steps: the drawing follows the choice */
    function sizeScreen() {
      var h = '<div class="szw"><div class="szl"><h2 class="s2 szh">Width × Length in cm<span>' + (D.sizes.length ? D.sizes.length + ' Sizes' : '') + '</span></h2>' + how('<b>Tap a size to select it.</b>') + '<div class="sz">';
      D.sizes.forEach(function (z) { var on = S.size && S.size.dims.join('x') === z.dims.join('x'), t = '<span>' + esc(z.name || 'Size') + '</span><b>' + z.dims[0] + ' × ' + z.dims[1] + '</b><small>' + (z.ask ? 'Price on request' : '2 × ' + z.dims[0] / 2 + ' cm') + '</small>';
        h += z.ask ? '<a class="zt cu" href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener"><i class="rd"></i>' + t + '</a>' : btn('zt' + (on ? ' on' : ''), 'data-pick="size" data-v="' + z.dims.join('x') + '" aria-pressed="' + on + '"', '<i class="rd">' + (on ? IC.ok : '') + '</i>' + t); });
      h += '<a class="zt cu" href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener"><i class="rd"></i><span>Contact Us</span><b>More Sizes</b><small>Made on request</small></a></div>' + (D.sizes.length ? '' : '<p class="note">The sizes appear as soon as the shop has loaded its options.</p>') + '</div>';
      var d = S.size && S.size.dims;
      return h + '<div class="szf">' + duoNow({ mode: 'plan', width: d ? 1 : 0 }) + '<p>' + (d ? '<b>Two mattresses</b> of ' + d[0] / 2 + ' × ' + d[1] + ' cm. <b>One topper</b> of ' + d[0] + ' × ' + d[1] + ' cm.' : 'Each of you has half the width and the full length.') + '</p></div></div>';
    }
    function drawnCard(role, key, on, o, name, text, mod, tag) { return btn('lv dpc' + (on ? ' on' : ''), 'data-pick="' + role + '" data-v="' + key + '" aria-pressed="' + on + '"', '<span class="dpa">' + duoNow(Object.assign({ mode: 'section', body: 0, W: 160, L: 200 }, o)) + '</span><span class="dph"><b>' + esc(name) + '</b><i class="rd">' + (on ? IC.ok : '') + '</i></span>' + (tag ? '<span class="dpk">' + esc(tag) + '</span>' : '') + '<span class="dpn">' + esc(text) + '</span><span class="dpp">' + delta(mod) + '</span>'); }
    function under(P) { return '<div class="dn"><h2>' + esc(P.head) + '</h2>' + btn('fb', a(P.compare.to), esc(P.compare.text)) + '<p>' + rich(P.text) + '</p></div>'; }
    function depthScreen() { return '<div class="dpg n2">' + D.depths.map(function (d) { var w = M.depths[d.cm] || {}; return drawnCard('depth', d.cm, !!S.depth && S.depth.cm === d.cm, { core: w.core, dims: 1, label: w.line }, d.cm + ' cm', w.note || '', d.mod, w.line); }).join('') + '</div>' + under(C.stepPages.depth); }
    function finishScreen() { return '<div class="dpg n3">' + D.finishes.map(function (f) { var w = M.finishes[f.i]; return drawnCard('finish', f.i, !!S.finish && S.finish.i === f.i, { finish: f.i, lift: f.i === 2 ? 0 : 12, label: w.name }, w.short, w.line, f.mod, w.rec ? 'Recommended' : ''); }).join('') + '</div>' + under(C.stepPages.finish); }

    /* ---------- Touch the Bed: the parts of the bed under the finger ---------- */
    function tb() { if (!S.tb) S.tb = { p: '', g: S.g[0] != null && S.g[1] != null ? S.g.slice() : [0, 1] }; return S.tb; }
    function tbNames() { return tb().g.map(function (k) { return GN[k].title; }); }
    function touchPanel() {
      var t = C.touch, s = tb(), p = s.p, P = t.parts, g = s.g, key = pairKey(g[0], g[1]), h = '<div class="tbt" role="group" aria-label="' + esc(t.title) + '">' + ['L', 'T', 'J', 'R'].map(function (x) { return btn('tbb' + (p === x ? ' on' : ''), 'data-tb="' + x + '" aria-pressed="' + (p === x) + '"', esc(P[x].n)); }).join('') + '</div><div class="tbi" aria-live="polite">';
      if (!p) h += '<h2>' + esc(t.intro.h) + '</h2><p>' + rich(t.intro.b) + '</p>';
      else { h += '<h2>' + esc(P[p].h) + '</h2><p>' + rich(P[p].b) + '</p>';
        if (P[p].pts) h += '<ul class="tbl">' + P[p].pts.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul>';
        if (p === 'L' || p === 'R') { var i = p === 'L' ? 0 : 1; h += '<div class="tbg" role="group" aria-label="' + esc(P[p].n) + '">' + GN.map(function (x, k) { return btn('pg' + (g[i] === k ? ' on' : ''), 'data-tbg="' + i + ':' + k + '" aria-pressed="' + (g[i] === k) + '"', '<i class="gsw g' + k + '"></i><b>' + esc(x.title) + '</b><span>' + esc(x.range) + '</span>'); }).join('') + '</div><p class="tbn">' + rich(t.grades[g[i]]) + '</p>'; }
        if (p === 'J') h += btn('fb', 'data-tbs', esc(t.swap)); }
      h += '</div><div class="tbe"><p>' + (key ? '<b>' + esc(t.left) + ':</b> ' + esc(GN[g[0]].title) + ' <i>/</i> <b>' + esc(t.right) + ':</b> ' + esc(GN[g[1]].title) : esc(t.same)) + '</p>' + (key && key in D.firmMod ? btn('fb dk', 'data-tbp', esc(t.choose) + ' ' + IC.ch) : btn('fb dk', a({ k: 'fit' }), 'Is It for Me? ' + IC.ch)) + '</div>';
      return h;
    }
    function touchBoard() { var s = tb(); return '<div class="tbs go' + (s.p ? ' p' + s.p : '') + '"><div class="tbw">' + touchScene(C.touch, s.g, esc, tbNames()) + ['L', 'R', 'T', 'J'].map(function (x) { return btn('tbh h' + x, 'data-tb="' + x + '" aria-label="' + esc(C.touch.parts[x].n) + '"', ''); }).join('') + '</div>' + btn('tba', 'data-tba aria-pressed="false"', '<span>' + esc(C.touch.apart) + '</span><span>' + esc(C.touch.together) + '</span>') + '<p class="tbd" aria-hidden="true">' + esc(C.touch.done) + '</p><p class="tbc">' + esc(C.touch.note) + '</p></div>'; }
    function touchClick(el) {
      var s, v = el.getAttribute('data-tb'), q, w = $('.tbs');
      if (el.hasAttribute('data-tba')) {   /* apart, and together again: side, side, topper */
        q = !w.classList.contains('ap'); s = tb(); if (s.p) { s.p = ''; $('.m-study .sic').innerHTML = touchPanel(); fit(); }
        w.className = 'tbs' + (q ? ' ap pA' : ' tg'); el.setAttribute('aria-pressed', q); return true; }
      if (v) { s = tb(); s.p = s.p === v ? '' : v; }
      else if ((v = el.getAttribute('data-tbg'))) { s = tb(); q = v.split(':'); s.g[+q[0]] = +q[1]; }
      else if (el.hasAttribute('data-tbs')) { s = tb(); s.g.reverse(); }
      else if (el.hasAttribute('data-tbp')) { s = tb(); q = pairKey(s.g[0], s.g[1]); if (!q) return true; S.sw = false; S.g = s.g.slice(); S.hold = ''; S.auto = false; S.fs = q; choose('firmness', q, { stay: true }); go({ k: 'step', role: 'firmness' }); return true; }
      else return false;
      var b = $('.tbs'), f = R.activeElement, at = f && (f.getAttribute('data-tb') || f.getAttribute('data-tbg')), n = f && f.classList.contains('tbh');   /* only what changes is drawn again, so the lights and the topper can move */
      $('.tba').setAttribute('aria-pressed', 'false'); b.className = 'tbs' + (s.p ? ' p' + s.p : ''); $('.tbs .lay').innerHTML = touchLayers(s.g, C.touch); tbNames().forEach(function (t, i) { $(i ? '.tbs .nR' : '.tbs .nL').textContent = t; }); $('.m-study .sic').innerHTML = touchPanel(); fit();
      if (!n) { f = at && $('.sic [data-tb="' + at + '"],.sic [data-tbg="' + at + '"]') || $('.sic [data-tbs]'); if (f) f.focus({ preventScroll: true }); }
      return true;
    }
    function recName(i) { var b = M.firmness.bands[i]; return b.title + (b.show ? ' / ' + b.show : ''); }
    function sugLine(sg) {
      var mix = M.firmness.rule === 'dual';
      if (!sg) return mix ? 'Type your weight: the recommended mix is selected for you.' : 'Type your weight and height: the recommended firmness is selected for you.';
      if (sg.outside) return 'Your details are outside the guide. Choose by hand, or ask us for personal guidance.';
      var who = Math.round(num(S.kg)) + ' kg' + (mix ? '' : ' / ' + Math.round(num(S.cm)) + ' cm'), b = M.firmness.bands[sg.i], mine = S.firmness === b.key;
      if (sg.specialist) return '<b>Recommended by the Dunlop regulation for ' + who + ': Extra Firm.</b> Extra Firm is our specialist model; open it from its card, or choose another firmness outside the regulation.';
      return '<b>Recommended by the Dunlop regulation for ' + who + ': ' + esc(recName(sg.i)) + '.</b> ' + (mine ? 'It is selected for you. ' : !S.firmness ? 'It is being selected for you now. ' : 'You chose ' + esc(valueText('firmness')) + ', outside the regulation for your body. ') + 'You can choose any other ' + (mix ? 'mix' : 'firmness') + '.';
    }
    /* Revision 18 autoRec: 0.9 s after typing, the recommendation becomes the selection (never the Original's Extra Firm, the specialist
       model); the field keeps its focus and the screen stays on the step. The customer can choose any other card afterwards. */
    function autoRec(fid) {
      var sg = suggestion(); if (!sg || sg.outside || sg.specialist || S.at.k !== 'step' || stepOf(S.at.role).role !== 'firmness') return;
      var b = M.firmness.bands[sg.i]; if (!b || S.firmness === b.key) return;
      var f = $('#' + fid), at = f ? f.selectionStart : null;
      choose('firmness', b.key, { stay: true, toast: (M.firmness.rule === 'dual' ? 'Firmness Mix' : 'Firmness') + ': ' + recName(sg.i) + ', recommended by the Dunlop regulation. The shop\'s option is set.' });
      var g = $('#' + fid); if (g) { try { g.focus({ preventScroll: true }); if (at != null) g.setSelectionRange(at, at); } catch (e) { /* number inputs */ } }
    }
    function reviewScreen() {
      var m = missing(), first = m[0], p = shopNow();
      var h = '<div class="sth"><h1>Review Selection</h1><p>' + esc(M.name.join(' ')) + ' <i>/</i> Custom Made to Order</p></div><div class="rv">';
      STEPS.forEach(function (s) {
        var done = stepDone(s), v = stepValue(s);
        h += '<div class="rr' + (done ? ' done' : '') + (s === first ? ' need' : '') + '"><b>' + esc(s.title) + '</b><span>' + (done ? esc(v) : esc(v || (s.also ? 'Choose both fabric and finish' : 'Choose an option'))) + '</span>' +
          btn('fb sm', a({ k: 'step', role: s.role }), done ? 'Edit' : 'Choose') + '</div>';
      });
      h += '</div>';
      if (m.length) h += '<div class="rs"><h2>Complete Your Selection to See Your Price</h2><p>Still to choose: ' + esc(m.map(function (s) { return s.title.replace(/^Choose /, ''); }).join(', ')) + '.</p></div>';
      else h += '<div class="rs ok"><h2>Your Selection Is Complete</h2><p>' + PN.map(function (n, i) { return S.g[i] == null ? '' : n + ' on ' + GN[S.g[i]].title; }).filter(Boolean).join(', ') + '. Lay them left or right as suits you: the two mattresses are not glued, even inside one cover.</p>' + (p ? '<p class="rp">' + esc(p.cur) + (p.old ? ' <s>' + esc(p.old) + '</s>' : '') + '</p>' : '') + '</div>';
      h += '<div class="ft">' + btn('fb', a({ k: 'home' }), 'Overview') + btn('fb dk', a(m.length ? { k: 'step', role: m[0].role } : { k: 'step', role: STEPS[0].role }), m.length ? 'Back to Selection' : 'Edit Selection') + '</div>';
      return h;
    }

    /* ---------- the whole screen ---------- */
    function draw() {
      if (!D.sizes.length) readOptions();
      syncPair();
      var k = S.at.k;
      if (k === 'q' && !qOf(S.at)) S.at = { k: 'q', t: 0, q: 0, tab: 'qa' };
      if ((k === 'gal' || k === 'big') && !C.gallery[S.at.i] && S.at.i !== -1) S.at = { k: 'gal', i: -1 };
      if (k === 'big' && S.at.i < 0) S.at = { k: 'gal', i: -1 };
      if (k === 'study' && !C.studies[S.at.i]) S.at = { k: 'study', i: 0 };
      if (k === 'step' && !stepOf(S.at.role)) S.at = { k: 'step', role: STEPS[0].role };
      k = S.at.k;
      if (k === 'research' && !C.research) S.at = { k: 'home' }, k = 'home';
      var full = k === 'all' || k === 'study' || k === 'research';
      W.className = 'v3 k-' + k + (full ? ' full' : '') + (M.palette.dsel ? ' dsel' : '');
      var pv0 = $('#pvv'); if (pv0 && pv0.getAttribute('src')) PV.t = pv0.currentTime || PV.t || 0;   /* where the preview was, before the screen changes */
      $('#hd').innerHTML = header();
      var html = k === 'home' ? home() : k === 'q' ? reading() : k === 'all' ? allTopics() : (k === 'gal' || k === 'big') ? gallery() : k === 'study' ? study() :
        k === 'fit' ? fitScreen() : k === 'research' ? research() : k === 'film' ? film() : k === 'step' ? stepScreen() : k === 'review' ? reviewScreen() : home();
      var mn = $('#mn'); mn.className = 'mn m-' + k; mn.innerHTML = html;
      var ov = $('#ov'); ov.hidden = k !== 'big'; ov.innerHTML = k === 'big' ? enlarged() : '';
      if (k === 'big') { ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Enlarged photo'); }
      $('#rt').innerHTML = full ? '' : right();
      $('#rt').hidden = full;
      wirePreview();
      mountFilms();
      fit();
    }
    function drawPrice() {   /* the shop's price changed (an offer arrived or ended): only what shows a price follows */
      var p = $('#price'); if (p) p.innerHTML = priceHtml(S.at.k === 'q');
      if (S.at.k === 'review') { var mn = $('#mn'); mn.innerHTML = reviewScreen(); }
    }
    function toast(m) { var t = $('#toast'); t.textContent = m; t.className = 'toast on'; clearTimeout(toast.t); toast.t = setTimeout(function () { t.className = 'toast'; }, 2600); }

    /* ---------- input ---------- */
    R.addEventListener('click', function (e) {
      var gp = e.target.closest && e.target.closest('.fig[data-gi]'); if (gp && !e.target.closest('button,a')) { go({ k: 'gal', i: +gp.getAttribute('data-gi') }); return; }   /* the picture itself, not a control on it */
      var el = e.target.closest ? e.target.closest('button,a') : null; if (!el || !R.contains(el)) return;
      var g = el.getAttribute('data-go');
      if (g) { e.preventDefault(); go(JSON.parse(g)); return; }
      if (el.hasAttribute('data-classic')) { if (H.classic) H.classic(); return; }
      if (el.hasAttribute('data-film')) { go({ k: 'film' }); return; }
      if (el.hasAttribute('data-filmplay')) { var pv = $('#pvv'); if (pv) pv.pause(); S.at.play = 1; draw(); return; }
      if (el.hasAttribute('data-pv')) { pvButton(); return; }
      if (el.hasAttribute('data-cliptoggle')) { toggleFilm(el.closest('.fig')); return; }
      if (el.hasAttribute('data-back')) { back(); return; }
      if (el.hasAttribute('data-close')) { go({ k: 'gal', i: S.at.i }, { remember: false }); return; }
      var ht = el.getAttribute('data-ht');
      if (ht != null) { S.ht = +ht; keep(); var mn = $('#mn'), lo = mn.querySelector('.olow'), tmp = document.createElement('div'); tmp.innerHTML = home(); lo.parentNode.replaceChild(tmp.querySelector('.olow'), lo); mountFilms(); var f3 = $('[data-ht="' + ht + '"]'); if (f3) f3.focus({ preventScroll: true }); return; }
      var mk = el.getAttribute('data-mk');
      if (mk) { markers(mk, true); return; }
      if (touchClick(el)) return;
      var pc = pairClick(el); if (pc) { var f5 = $(pc); if (f5) f5.focus({ preventScroll: true }); return; }
      var pk = el.getAttribute('data-pick');
      if (pk) { var v = valueOf(pk, el.getAttribute('data-v')); if (v != null) { if (pk === 'firmness') { S.hold = ''; S.auto = false; S.g = assign(bandOf(v).g); S.fs = v; } choose(pk, v, pk === 'firmness' ? { stay: true } : null); var f4 = $('[data-pick="' + pk + '"][data-v="' + el.getAttribute('data-v') + '"]'); if (f4) f4.focus({ preventScroll: true }); } return; }
      var bg = el.getAttribute('data-bag');
      if (bg === 'add') { var ok = false; try { ok = H.addToBag(signature()); } catch (er) { ok = false; } if (ok) S.bagged = signature(); toast(ok ? 'Adding to your bag…' : 'The shop is not ready yet. Please try again in a moment.'); return; }
      if (bg === 'checkout') { try { H.checkout(); } catch (er) { /* the shop's own cart link remains */ } return; }
    });
    /* A Closer Look: a marker lights its own words on the figure and its point beside it, on focus, hover or touch */
    function markers(n, on) {
      $$('[data-lg],[data-it],[data-mk]').forEach(function (x) { x.classList.remove('hi'); });
      if (!on) return;
      $$('[data-lg="' + n + '"],[data-it="' + n + '"],[data-mk="' + n + '"]').forEach(function (x) { x.classList.add('hi'); });
    }
    R.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('.six [data-it]'); if (t) markers(t.getAttribute('data-it'), true); });   /* a touch on a point lights its layer */
    R.addEventListener('focusin', function (e) { var m = e.target.getAttribute && e.target.getAttribute('data-mk'); if (m) markers(m, true); });
    R.addEventListener('mouseover', function (e) { var t = e.target.closest && e.target.closest('[data-mk],.six [data-it]'); if (t) markers(t.getAttribute('data-mk') || t.getAttribute('data-it'), true); });
    R.addEventListener('mouseout', function (e) { var t = e.target.closest && e.target.closest('.lyb [data-mk],.six [data-it]'); if (t && !(e.relatedTarget && t.contains && t.contains(e.relatedTarget))) markers('', false); });
    function valueOf(pk, val) {
      var i;
      if (pk === 'size') for (i = 0; i < D.sizes.length; i++) { if (D.sizes[i].dims.join('x') === val) return D.sizes[i]; }
      if (pk === 'depth') for (i = 0; i < D.depths.length; i++) { if (String(D.depths[i].cm) === val) return Object.assign({ i: i }, D.depths[i]); }
      if (pk === 'firmness') return bandOf(val) ? val : null;
      if (pk === 'cover') return D.covers[+val] || null;
      if (pk === 'finish') return D.finishes[+val] ? Object.assign({}, D.finishes[+val]) : null;
      return null;
    }
    R.addEventListener('input', function (e) {
      var t = e.target; if (t && /^[whsl][01]$/.test(t.id || '')) { pairInput(t); return; }
      if (!t || (t.id !== 'kg' && t.id !== 'cm')) return;
      S[t.id] = t.value; keep();
      clearTimeout(R.__t); R.__t = setTimeout(function () {   /* the recommendation and the cards follow; the field keeps the finger */
        var pos = t.selectionStart, id = t.id, mn = $('#mn'); mn.innerHTML = stepScreen();
        var n = $('#' + id); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(pos, pos); } catch (er) { /* number inputs */ } }
      }, 350);
      clearTimeout(autoRec.t); autoRec.t = setTimeout(function () { autoRec(t.id); }, 900);
    });
    /* keys on the document, only while the television is shown and never while the customer types in a field */
    document.addEventListener('keydown', function (e) {
      var t = e.composedPath ? e.composedPath()[0] : e.target, D0 = document;
      if (t && !(R.contains(t) || t === R.host || t === D0.body || t === D0.documentElement)) return;
      if (!R.host || !R.host.isConnected || !R.host.getClientRects().length) return;
      if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      if (e.key === 'Escape') {
        if (S.at.k === 'big') { e.preventDefault(); go({ k: 'gal', i: S.at.i }, { remember: false }); }
        else if (/^(gal|study|film|fit)$/.test(S.at.k)) { e.preventDefault(); back(); }
      }
      if ((S.at.k === 'gal' && S.at.i >= 0) && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); var n = C.gallery.length; go({ k: 'gal', i: (S.at.i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n }, { remember: false }); }
    });

    /* ---------- the Classic View's own drawings and pickers: from the unchanged standard file, loaded only when it is opened (Revision 17/18) ---------- */
    /* ---------- Partners: the Classic View kit ----------
       The pickers of the Classic View (pair, size, depth, cover, finish), with the markup and class names of the approved Standard View, filled with the
       shop's own options. A press goes to the host (data-pk / data-k), which sets the shop's own dropdown; nothing here sets a price. */
    var STD_CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    var STD_FAM = [{ id: 'double', name: 'Double', c: '#34617F', lo: 0, hi: 149 }, { id: 'king', name: 'King', c: '#134A70', lo: 150, hi: 179 }, { id: 'superking', name: 'Super King', c: '#34617F', lo: 180, hi: 199 }, { id: 'emperor', name: 'Emperor', c: '#134A70', lo: 200, hi: 9999 }];
    function stdFamOf(z) { for (var k = 0; k < STD_FAM.length; k++) if (z.dims[0] >= STD_FAM[k].lo && z.dims[0] <= STD_FAM[k].hi) return STD_FAM[k]; return STD_FAM[STD_FAM.length - 1]; }
    function stdFamSizes(g) { return D.sizes.filter(function (z) { return stdFamOf(z) === g; }); }
    function stdInch(cm) { return (cm / 2.54).toFixed(1); }
    function stdPlain(m) { return delta(m).replace(/<[^>]+>/g, ''); }
    function stdBtn(role, key, on, cls, inner, st) {
      return '<button type="button" class="pk-c ' + cls + '" data-pk="' + role + '" data-k="' + esc(key) + '" aria-pressed="' + on + '"' + (st ? ' style="' + st + '"' : '') + '>' + (on ? '<em class="pk-ok">' + STD_CHECK + 'Selected</em>' : '') + inner + '</button>';
    }
    function stdAsk(t) { return ' <a href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener">' + t + '</a>'; }
    function stdSec(o) { return '<span class="pk-art">' + duo(Object.assign({ mode: 'section', body: 0, a: { g: S.g[0] == null ? 0 : S.g[S.sw ? 1 : 0] }, b: { g: S.g[1] == null ? 1 : S.g[S.sw ? 0 : 1] } }, o), esc) + '</span>'; }
    function stdPick(r, ui) {
      if (!D.sizes.length) readOptions(); syncPair();
      if (r === 'firmness') {
        var B = M.firmness.bands.filter(function (b) { return b.key in D.firmMod; }); if (!B.length) return '';
        return '<div class="pk-row pk-n3">' + B.map(function (b) { return stdBtn('firmness', b.key, S.firmness === b.key, 'pk-fm pk-dpp', stdSec({ a: { g: b.g[0] }, b: { g: b.g[1] }, label: b.title }) + '<b>' + esc(b.title) + '</b><span class="pk-dk">' + esc(b.show) + '</span><small>' + stdPlain(D.firmMod[b.key]) + '</small>'); }).join('') + '</div>' +
          '<p class="pk-now">' + (S.firmness ? 'Your pair: <b>' + esc(valueText('firmness')) + '</b>.' : 'No pair chosen yet.') + ' Either of you can take either side. You both match one firmness?' + stdAsk('Ask us first.') + '</p>';
      }
      if (r === 'size') {
        var cur = S.size, fam = (ui && ui.fam) ? STD_FAM.filter(function (x) { return x.id === ui.fam; })[0] : (cur ? stdFamOf(cur) : null), fams = STD_FAM.filter(function (g) { return stdFamSizes(g).length; });
        if (!fams.length) return '';
        if (!fam || fams.indexOf(fam) < 0) fam = fams[0];
        var h = '<div class="pk-fams" role="group" aria-label="Size families">' + fams.map(function (g) { var n = stdFamSizes(g).length, on = fam === g;
          return '<button type="button" class="pk-fam" data-pk="fam" data-k="' + g.id + '" aria-pressed="' + on + '" style="--g:' + g.c + '"><b>' + esc(g.name) + '</b><small><strong>' + n + '</strong> ' + (n === 1 ? 'size' : 'sizes') + '</small>' + (cur && stdFamOf(cur) === g ? '<em class="pk-mine">' + STD_CHECK + esc(cur.name || g.name) + '</em>' : '') + '</button>'; }).join('') + '</div>';
        h += '<div class="pk-sizes" role="group" aria-label="' + esc(fam.name) + ' sizes">' + stdFamSizes(fam).map(function (z) { var k = z.dims.join('x'), on = !!cur && cur.dims.join('x') === k, t = '<b>' + esc(z.name || fam.name) + '</b><span>' + z.dims[0] + ' × ' + z.dims[1] + ' cm</span><small>' + (z.ask ? 'Price on request' : 'Two of ' + z.dims[0] / 2 + ' × ' + z.dims[1] + ' cm') + '</small>';
          return z.ask ? '<a class="pk-c pk-sz pk-ask" href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener">' + t + '</a>' : stdBtn('size', k, on, 'pk-sz', t, '--g:' + fam.c); }).join('') + '</div>';
        return h + '<p class="pk-now">' + (cur ? 'Your size: <b>' + esc(sizeText(cur)) + '</b>.' : 'No size chosen yet.') + ' The same choice as the shop\'s SIZES selector beside this text.' + stdAsk('Need a different size? Contact us.') + '</p>';
      }
      if (r === 'depth') {
        if (!D.depths.length) return '';
        return '<div class="pk-row pk-n2">' + D.depths.map(function (d) { var w = M.depths[d.cm] || {};
          return stdBtn('depth', String(d.cm), !!S.depth && S.depth.cm === d.cm, 'pk-dp pk-dpp', stdSec({ core: w.core, dims: 1, label: w.line }) + '<span class="pk-dh"><b>' + d.cm + ' cm<i>' + stdInch(d.cm) + ' in</i></b><small>' + stdPlain(d.mod) + '</small></span><span class="pk-dk">' + esc(w.line || '') + '</span><span class="pk-dn">' + esc(w.note || '') + '</span>'); }).join('') + '</div>' +
          '<p class="pk-now">' + (S.depth ? 'Your depth: <b>' + S.depth.cm + ' cm</b>.' : 'No depth chosen yet.') + ' Both sides are always the same height. The same choice as the shop\'s DEPTH selector.</p>';
      }
      if (r === 'cover') {
        if (!D.covers.filter(Boolean).length) return '';
        var c = S.cover;
        return '<div class="pk-row pk-n4">' + D.covers.filter(Boolean).map(function (x) { var on = !!c && c.i === x.i, tx = (D18.covers[x.i] || {}).img;
          return stdBtn('cover', String(x.i), on, 'pk-cv', '<span class="pk-tex"' + (tx ? ' style="background-image:url(' + esc(tx) + ')"' : '') + ' role="img" aria-label="' + esc(x.name) + '"></span><b>' + esc(x.name) + '</b>' + (x.mod != null ? '<small>' + stdPlain(x.mod) + '</small>' : '')); }).join('') + '</div>' +
          '<p class="pk-now">' + (c ? 'Your cover: <b>' + esc(c.name) + '</b>.' : 'Tap a fabric to choose it.') + ' The same choice as the shop\'s COVER selector.</p>';
      }
      if (r === 'finish') {
        if (!D.finishes.filter(Boolean).length) return '';
        return '<div class="pk-row pk-n3">' + D.finishes.filter(Boolean).map(function (f) { var w = M.finishes[f.i];
          return stdBtn('finish', String(f.i), !!S.finish && S.finish.i === f.i, 'pk-dp pk-dpp', stdSec({ finish: f.i, lift: f.i === 2 ? 0 : 12, label: w.name }) + '<span class="pk-dh"><b>' + esc(w.short) + '</b><small>' + (w.rec ? 'Recommended' : stdPlain(f.mod)) + '</small></span><span class="pk-dn">' + esc(w.line) + '</span>'); }).join('') + '</div>' +
          '<p class="pk-now">' + (S.finish ? 'Your finish: <b>' + esc(M.finishes[S.finish.i].short) + '</b>.' : 'No finish chosen yet.') + ' The same choice as the shop\'s COVER FINISH selector.</p>';
      }
      return '';
    }
    function stdArt() { return ''; }
    /* two weights, one answer: the same rule as the television (recOf), built once and only its words follow */
    function stdCalc(what, el) {
      if (what === 'html') return '<div class="dc2">' + PN.map(function (n, i) { return '<label><span>' + n + ', weight in kg</span><input type="text" inputmode="decimal" maxlength="5" autocomplete="off" data-dc="' + i + '"></label>'; }).join('') + '<div class="dc2r" aria-live="polite"></div></div>';
      if (what === 'wire') { el.addEventListener('input', function (e) { var i = e.target.getAttribute('data-dc'); if (i == null) return; S.p[+i].kg = e.target.value; S.p[+i].st = S.p[+i].lb = ''; keep(); stdCalc('sync', el); }); return ''; }
      [].slice.call(el.querySelectorAll('[data-dc]')).forEach(function (n) { var v = S.p[+n.getAttribute('data-dc')].kg; if (n !== document.activeElement && n.value !== v) n.value = v; });
      var L = pairLine(), out = el.querySelector('.dc2r'), html = '<b>' + esc(L.h) + '</b><p>' + esc(L.rec ? (S.firmness === L.rec ? 'It is selected.' : 'Choose it in the cards below.') : L.t) + (L.ask ? stdAsk('Contact Us') : '') + '</p>' + (L.rec && S.firmness !== L.rec ? '<button type="button" class="dc2b" data-pk="firmness" data-k="' + esc(L.rec) + '">Choose ' + esc(L.rec) + '</button>' : '');
      if (out && out.__h !== html) { out.__h = html; out.innerHTML = html; }
      return '';
    }

    /* ---------- start: test addresses ?ddat=<route json> ---------- */
    (function () {
      var m = location.search.match(/[?&]ddat=([^&]+)/);
      if (m) { try { S.at = JSON.parse(decodeURIComponent(m[1])); } catch (e) { /* keep */ } }
      if (/[?&]ddhome=1/.test(location.search)) S.at = { k: 'home' };
    })();
    draw();
    H.attach({ S: S, go: go, draw: draw, drawPrice: drawPrice, D: D, art: stdArt, pick: stdPick, calc: stdCalc });
    /* Revision 19.3: the preview film comes first; once it is loaded (or after 3.5 s) the topic films are fetched in the background, one by one */
    setTimeout(function () {
      var pv = $('#pvv');
      if (pv && pv.readyState < 4 && !pv.error && !REDUCED && !SAVE) { var t = setTimeout(warmFilms, 3500); pv.addEventListener('canplaythrough', function () { clearTimeout(t); setTimeout(warmFilms, 300); }, { once: true }); }
      else warmFilms();
    }, 600);
    var app = { S: S, draw: draw, go: go, C: C, PV: PV };
    window.__ddtvApp = app;   /* for the checks and for support: read the state, open a screen (no shop data is changed through it) */
    return app;
  };
})();
/* Partners Experience: the host of the television (Botanic Revision 18 host, reused; see partners/build-partners.mjs for every change) on the Ecwid product page.
 *
 * Ecwid is the executor. This file mounts the approved television (built from docs/tv-preview by tools/build-experience.mjs)
 * above Ecwid's own product block, in its own Shadow DOM, and binds it to the shop:
 *   - a choice on the television is set on Ecwid's own dropdown, exactly as a customer would (value + input + change);
 *   - a choice in Ecwid's dropdown appears on the television (OnProductSelectedOptionsChanged, change events, a slow poll);
 *   - the price texts (price, struck price, discount note) are read from what Ecwid shows; nothing is computed here;
 *   - Add to Bag on the television presses Ecwid's own Add to Bag, only when the customer presses it; Go to Checkout opens Ecwid's cart.
 * Nothing in the store is written, no text of the description is changed, Ecwid's own options and button never leave the page.
 * ?ddtv=off switches everything off. Only listed products start it. Phones get the phone layer, never this file's television.
 *
 * Exposes window.DDTVX (mount, unmount, state, version) for the tests and for support.
 */
(function (global, doc) {
  'use strict';
  if (/[?&]ddtv=off\b/.test((global.location && global.location.search) || '')) return;
  if (global.DDTVX) return;

  var CFG = global.__DDTVX_CONFIG || {};                         // set by the build (products, phone limit, assets base)
  var PRODUCTS = (global.__ddtvAllow || CFG.products || []).map(Number);
  var PHONE_MAX_SHORT_SIDE = CFG.phoneMaxShortSide || 600;
  var ROLE = { size: /^\s*sizes?\b/i, depth: /depth|height/i, firmness: /firmness/i, cover: /^\s*covers?\s*$/i, finish: /cover\s*finish/i };
  var ROLES = ['size', 'depth', 'firmness', 'cover', 'finish'];
  var host = null, app = null, mo = null, poll = null, pending = null, bagAt = 0, lastPid = null, foldBtn = null, infoBox = null;

  function txt(n) { return n ? (n.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  var ro;   /* a ResizeObserver on the shop's column and the page width: a re-laid column or a scrollbar that comes and goes re-centres the television (declared, not assigned: mount can run before this line) */
  var ignited = false;   /* the start-up has played in this page load (in memory, so a fresh load plays it again) */
  var AP = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>';
  var AN = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>';
  var AX = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var HIDE = { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', 'clip-path': 'inset(50%)', opacity: '0', 'pointer-events': 'none', margin: '0', padding: '0', border: '0' };
  function isPhone() { var s = global.screen || {}; return Math.min(s.width || 9999, s.height || 9999) < PHONE_MAX_SHORT_SIDE; }
  function fire(node, type) { var ev; try { ev = new Event(type, { bubbles: true, cancelable: true }); } catch (e) { ev = doc.createEvent('Event'); ev.initEvent(type, true, true); } node.dispatchEvent(ev); }

  /* ---------- the shop's own product block (the visible copy: Ecwid can keep two on slow phones) ---------- */
  function shopRoot() {
    var c = doc.querySelectorAll('.product-details');
    for (var i = 0; i < c.length; i++) if (c[i].offsetParent || c[i].getClientRects().length) return c[i];
    return c[0] || null;
  }
  function selectFor(role) {
    var r = shopRoot(); if (!r) return null;
    var bs = r.querySelectorAll('.details-product-option');
    for (var i = 0; i < bs.length; i++) {
      var t = txt(bs[i].querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label'));
      if (ROLE[role].test(t)) return bs[i].querySelector('select');
    }
    return null;
  }
  function chosenText(sel) {
    if (!sel || sel.selectedIndex < 0) return null;
    var o = sel.options[sel.selectedIndex], t = txt(o);
    if (!t || o.disabled || /^please\s+choose/i.test(t) || /contact\s+us/i.test(t)) return null;
    return t;
  }

  /* ---------- how a shop label maps onto the television's data (D) ---------- */
  function dimsOf(t) { var m = String(t || '').match(/(\d{2,3})\s*[x×]\s*(\d{2,3})/); return m ? [+m[1], +m[2]] : null; }
  function cmOf(t) { var m = String(t || '').match(/(\d{2})\s*cm/i); return m ? m[1] : null; }
  function finishOf(t) { t = String(t || ''); return /and\s+topper\s+inside/i.test(t) ? '2' : /inside\s+one\s+cover/i.test(t) ? '1' : /separate\s+mattresses/i.test(t) ? '0' : null; }
  function firmOf(t) { t = String(t || ''); if (t.indexOf('+') > 0) { var fp = t.replace(/\s*\([^)]*\)\s*$/, '').split('+'), f0 = firmOf(fp[0]), f1 = firmOf(fp[1]); return f0 && f1 ? f0 + ' + ' + f1 : null; } return /extra/i.test(t) ? 'Extra Firm' : /\bfirm\b/i.test(t) ? 'Firm' : /medium/i.test(t) ? 'Medium' : /soft/i.test(t) ? 'Soft' : null; }
  function coverOf(t) { t = String(t || ''); return /cashmere|silver/i.test(t) ? 3 : /aloe/i.test(t) ? 2 : /wool/i.test(t) ? 1 : /cotton/i.test(t) ? 0 : -1; }
  /* the same key for both sides, so a difference is a real difference */
  function shopKey(role, t) {
    if (t == null) return null;
    if (role === 'size') { var d = dimsOf(t); return d ? d.join('x') : null; }
    if (role === 'depth') return cmOf(t);
    if (role === 'firmness') return firmOf(t);
    if (role === 'finish') return finishOf(t);
    var c = coverOf(t); return c < 0 ? null : String(c);
  }
  function tvKey(role, S) {
    var v = S[role]; if (v == null) return null;
    if (role === 'size') return v.dims ? v.dims.join('x') : null;
    if (role === 'depth') return String(v.cm);
    if (role === 'firmness') return String(v);
    return v.i != null ? String(v.i) : null;
  }
  function tvValue(role, key, D) {
    var i;
    if (role === 'size') { for (i = 0; i < D.sizes.length; i++) if (D.sizes[i].dims.join('x') === key) return D.sizes[i]; return null; }
    if (role === 'depth') { for (i = 0; i < D.depths.length; i++) if (String(D.depths[i].cm) === key) return Object.assign({ i: i }, D.depths[i]); return null; }
    if (role === 'firmness') return key;
    if (role === 'finish') return D.finishes[+key] || null;
    var k = +key; return D.covers[k] ? Object.assign({ i: k }, D.covers[k]) : null;
  }

  /* ---------- the television's side of the binding (A = { S, draw, D } given by the television when it starts) ---------- */
  var A = null, busy = false;
  function readShop() { var o = {}; ROLES.forEach(function (r) { o[r] = shopKey(r, chosenText(selectFor(r))); }); return o; }

  /* the shop changed (or the price arrived): bring the television up to date, never the other way round in the same step */
  function pull() {
    if (!A || busy) return;
    var shop = readShop(), S = A.S, changed = false;
    ROLES.forEach(function (r) {
      if (tvKey(r, S) === shop[r]) return;
      if (shop[r] == null) { S[r] = null; changed = true; return; }
      var v = tvValue(r, shop[r], A.D); if (v == null) return;
      S[r] = v; if (S.pick) S.pick[r] = null; if (S.edit) S.edit[r] = false; changed = true;
    });
    /* a change of the choices draws the whole screen; a change of the price alone draws only what shows a price (the screen does not blink
       while the shop's price arrives a moment after a choice) */
    var ps = priceSig(), priceChanged = ps !== pull.ps; if (priceChanged) pull.ps = ps;
    if (changed || priceChanged) { busy = true; try { if (!changed && A.drawPrice) A.drawPrice(); else A.draw(); } finally { busy = false; } }
  }

  /* the television changed: set the shop's own dropdowns, the way a customer would */
  function push() {
    if (!A || busy) return;
    var shop = readShop(), S = A.S;
    ROLES.forEach(function (r) {
      var want = tvKey(r, S);
      if (want == null || want === shop[r]) return;
      var sel = selectFor(r); if (!sel) return;
      for (var i = 0; i < sel.options.length; i++) {
        if (shopKey(r, txt(sel.options[i])) === want && !sel.options[i].disabled) {
          sel.selectedIndex = i; fire(sel, 'input'); fire(sel, 'change');
          return;
        }
      }
    });
  }

  /* ---------- price: Ecwid's own texts ---------- */

  /* the number inside one of Ecwid's price texts: £1 003 · £1,003.50 · 1.003,50 € */
  function ddNum(t) {
    var s = String(t || '').replace(/[\s\u00a0\u202f]/g, '').replace(/[^\d.,]/g, ''); if (!s) return NaN;
    var c = s.lastIndexOf(','), d = s.lastIndexOf('.'), k = Math.max(c, d); if (k < 0) return +s;
    var frac = s.length - k - 1;
    if ((c >= 0 && d >= 0) || frac <= 2) return +(s.slice(0, k).replace(/[.,]/g, '') + '.' + s.slice(k + 1));
    return +s.replace(/[.,]/g, '');
  }
  /* { amount: '£100', pct: 10 } when the shop shows an earlier, higher price; otherwise null */
  function ddSave(cur, old) {
    var a = ddNum(old), b = ddNum(cur); if (!(a > b) || !(b > 0)) return null;
    var diff = a - b, c = String(cur), pre = (c.match(/^[^\d]*/) || [''])[0].replace(/[\s\u00a0]+$/, ''), post = pre ? '' : ((c.match(/[^\d]*$/) || [''])[0]);
    var sep = /\d[\s\u00a0\u202f]\d{3}/.test(c) ? ' ' : /\d,\d{3}/.test(c) ? ',' : '';
    var two = /[.,]\d{2}\s*[^\d]*$/.test(c) || Math.abs(diff - Math.round(diff)) > 0.004, n = two ? diff.toFixed(2) : String(Math.round(diff));
    var parts = n.split('.'); parts[0] = parts[0].replace(/\B(?=(\d{3})+$)/g, sep || '');
    return { amount: pre + parts.join('.') + post, pct: Math.round(diff / a * 100) };
  }
  function priceTexts() {
    var r = shopRoot(); if (!r) return null;
    var cur = txt(r.querySelector('.details-product-price__value'));
    /* the struck earlier price and the discount note exist only while the store has a promotion; whatever its kind (a percentage, an
       amount, a sale price), the television shows the shop's own texts and nothing else */
    var old = txt(r.querySelector('.details-product-price-compare__container s, .details-product-price-compare__container del, .details-product-price-compare__price, .product-details__product-price s, .product-details__product-price del'));
    var badge = txt(r.querySelector('.product-details__product-price-discount, .details-product-price-compare__discount'));
    old = old && old !== cur ? old : '';
    return { cur: cur, old: old, badge: badge, save: ddSave(cur, old) };
  }
  function priceSig() { var p = priceTexts(); return p ? p.cur + '|' + p.old + '|' + p.badge : ''; }
  /* what the television shows: nothing before a size, Ecwid's texts after it, a quiet ellipsis while Ecwid is still updating */
  function shop(S) {
    if (!S.size) return null;
    var p = priceTexts(); if (!p || !p.cur) return null;
    if (/^[^\d]*0([.,]0+)?[^\d]*$/.test(p.cur.replace(/[\s\u00a0]/g, ''))) return { cur: '…', old: '', badge: '' };   /* Ecwid is still updating (its base price is zero): never show a zero */
    return p;
  }

  /* ---------- the bag: Ecwid's own button, pressed only by the customer ---------- */
  function shopBagButton() {
    var r = shopRoot(); if (!r) return null;
    var b = r.querySelectorAll('button');
    for (var i = 0; i < b.length; i++) if (/add\s+to\s+(bag|cart)/i.test(txt(b[i]))) return b[i];
    return null;
  }
  function addToBag(sig) {
    push();
    var b = shopBagButton(); if (!b) return false;
    bagAt = Date.now(); addToBag.sig = sig;
    b.click();
    return true;
  }
  function onCart() {
    if (!A || !bagAt || Date.now() - bagAt > 15000) return;
    bagAt = 0; A.S.bagged = addToBag.sig; A.draw();
  }
  function checkout() { if (global.Ecwid && global.Ecwid.openPage) global.Ecwid.openPage('cart'); }

  /* ---------- the long description: still in the page (it is the indexed text), folded under the television ---------- */
  var PAGE_CSS = 'html.ddtv-on .product-details__gallery,html.ddtv-on .product-details__sidebar,html.ddtv-on .details-product-share{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;opacity:0!important;pointer-events:none!important;border:0!important;margin:0!important;padding:0!important}' +
    /* owner, 26 Nov: the row "Home / Store / Collection" with its two arrows and the 100 px the page leaves above it are not needed with the television
       (the site menu and the logo already lead everywhere); the row stays in the page for readers and search engines, only not shown;
       the standard view gives the page back exactly as the shop made it */
    /* owner, 26 Nov: the shop's own product title (a draft name on the test product) is not shown above the television; it stays in the page */
    'html.ddtv-on .product-details__product-title{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;opacity:0!important;pointer-events:none!important;border:0!important;padding:0!important;margin:0!important}' +
    'html.ddtv-on .product-details__top{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;opacity:0!important;pointer-events:none!important;border:0!important;padding:0!important;margin:0!important}' +
    /* owner, 4 Dec (Round LVII): the television stands directly under the site menu, no white strip between them */
    'html.ddtv-on #tile-product-details .ins-tile__wrap{margin-top:0!important}' +
    /* owner, 26 Nov: no peek and no fade ("snow"): folded, the text is simply not shown (it stays in the page); one centred button opens it */
    'html.ddtv-on:not(.ddtv-desc-open) .product-details__description{max-height:0;overflow:hidden;padding:0!important;margin:0!important}' +
    /* owner, 26 Nov: where the two views meet, a short information block says what each is for (so nobody does the choosing twice);
       rounded boxes, no pills; a button is only drawn where it does something; the colours are the television's */
    '.ddtv-info{display:block!important;clear:both!important;float:none!important;box-sizing:border-box!important;max-width:100%!important;margin:18px 0 10px!important;padding:16px 18px!important;border:1px solid #C5DCEB!important;border-left:4px solid #134A70!important;border-radius:14px!important;background:#F4F9FD!important;color:#134A70!important;font:400 15px/1.55 Chillax,"Helvetica Neue",Arial,sans-serif!important}' +
    '.ddtv-info p{margin:0 0 8px!important;color:#134A70!important;font:inherit!important}' +
    '.ddtv-info .ddtv-info__h{margin:0 0 10px!important;font:700 17px/1.3 Chillax,"Helvetica Neue",Arial,sans-serif!important}' +
    '.ddtv-info__g{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))!important;gap:10px!important;margin:0 0 10px!important}' +
    '.ddtv-info__c{margin:0!important;padding:10px 14px!important;border:1px solid #C5DCEB!important;border-radius:12px!important;background:#FFFFFF!important}' +
    '.ddtv-info__c b{display:block;margin:0 0 2px;font-weight:700}' +
    '.ddtv-info__a{display:flex!important;flex-wrap:wrap!important;gap:10px!important;margin:12px 0 0!important}' +
    '.ddtv-btn,.ddtv-fold,#ddtv-back{display:inline-block!important;float:none!important;box-sizing:border-box!important;width:auto!important;max-width:100%!important;margin:0!important;padding:11px 20px!important;border-radius:12px!important;font:700 15px/1.2 Chillax,"Helvetica Neue",Arial,sans-serif!important;text-align:center!important;cursor:pointer!important}' +
    '.ddtv-btn,#ddtv-back{border:1.5px solid #134A70!important;background:#134A70!important;color:#FFFFFF!important}' +
    '.ddtv-btn:hover,#ddtv-back:hover{background:#34617F!important;border-color:#34617F!important}' +
    '.ddtv-fold{border:1.5px solid #34617F!important;background:#FFFFFF!important;color:#134A70!important}' +
    '.ddtv-fold:hover{background:#34617F!important;color:#F4F9FD!important}' +
    'html.ddtv-classic #ddtv-info{display:none!important}' +
    '#ddtv-backbox.ddtv-info{display:flex!important;flex-wrap:wrap!important;align-items:center!important;justify-content:space-between!important;gap:10px 22px!important;margin:6px 0 18px!important;padding:14px 18px!important}#ddtv-backbox .ddtv-sw__t{flex:1 1 360px;min-width:0}#ddtv-backbox .ddtv-sw__t p{margin:0 0 4px!important;line-height:1.5!important}#ddtv-backbox .ddtv-info__a{margin:0!important;flex:0 0 auto}#ddtv-backbox .ddtv-info__h{margin:0 0 4px!important}' +
    /* owner, 26-27 Nov: the gallery of the standard module: dots that can be tapped, and its enlargement (a picture at most 70 % of the screen, no field behind it, a close X; Esc and a tap outside close it) */
    '.dd-gal__dot:focus-visible{outline:2px solid #134A70;outline-offset:2px}' +
    '#ddtv-lb{position:fixed;inset:0;z-index:2147483000;box-sizing:border-box;background:rgba(19,74,112,.96);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-family:Chillax,"Helvetica Neue",Arial,sans-serif}' +
    '#ddtv-lb .ddtv-lb__b{flex:none;position:relative;width:auto;height:auto;max-width:90vw;max-height:82vh;display:flex;align-items:center;justify-content:center;background:none}#ddtv-lb img{display:block;width:auto;height:auto;max-width:90vw;max-height:82vh;object-fit:contain;background:none;-webkit-user-drag:none;user-select:none}#ddtv-lb .ddtv-lb__b.cut img{filter:drop-shadow(0 14px 16px rgba(0,0,0,.45))}#ddtv-lb .ddtv-lb__b.whole img{border-radius:12px}' +
    '#ddtv-lb .ddtv-lb__t{flex:none;color:rgba(244,249,253,.88);font:600 12px/16px Chillax,"Helvetica Neue",Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase}#ddtv-lb .ddtv-lb__d{flex:none;display:flex;justify-content:center;height:15px}' +
    '#ddtv-lb .ddtv-lb__d i{all:unset;box-sizing:content-box;width:7px;height:7px;padding:4px;background:rgba(255,255,255,.42) content-box;border-radius:50%;cursor:pointer}#ddtv-lb .ddtv-lb__d i.on{background-color:#F4F9FD}' +
    '#ddtv-lb button{all:unset;box-sizing:border-box;position:absolute;top:-12px;right:-12px;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:rgba(19,74,112,.86);color:#F4F9FD;cursor:pointer;border:1.5px solid rgba(244,249,253,.5);z-index:2}#ddtv-lb button:hover{background:#F4F9FD;color:#134A70}#ddtv-lb button:focus-visible{outline:2px solid #F4F9FD;outline-offset:2px}' +
    '#ddtv-lb button[data-s="p"],#ddtv-lb button[data-s="n"]{top:50%;margin-top:-23px;right:auto}#ddtv-lb button[data-s="p"]{left:max(12px,env(safe-area-inset-left))}#ddtv-lb button[data-s="n"]{right:max(12px,env(safe-area-inset-right))}' +
    'html.ddtv-on,html.ddtv-on body{overflow-x:hidden}@supports (overflow:clip){html.ddtv-on,html.ddtv-on body{overflow-x:clip}}' +
    '#ddtv-experience{display:block;width:100%;margin:0 0 24px;clear:both}' +
    'html.ddtv-classic #ddtv-experience{display:none}';

  function pageStyle() {
    if (doc.getElementById('ddtv-page-css')) return;
    var st = doc.createElement('style'); st.id = 'ddtv-page-css'; st.textContent = PAGE_CSS; (doc.head || doc.documentElement).appendChild(st);
    /* owner, 26 Nov (iPad): Safari holds back the page's style updates while a stylesheet link added to the head is still loading, so the television stood
       with the shop's top row, sidebar and old description around it until the font host answered. The font is therefore fetched as a print-media link in the
       body (never render-blocking) and switched on when it has arrived; the page's own rules are inline text and do not wait for any network. */
    if (CFG.fontCss && !doc.getElementById('ddtv-font')) { var l = doc.createElement('link'); l.id = 'ddtv-font'; l.rel = 'stylesheet'; l.media = 'print'; l.onload = function () { l.media = 'all'; }; l.href = CFG.fontCss; (doc.body || doc.head || doc.documentElement).appendChild(l); }
  }
  var BOTH = 'Both show the same mattress and the same choices, so you only need one of them.';
  function infoHtml(inStd) {
    if (inStd) return '<div class="ddtv-sw__t"><p class="ddtv-info__h">You are in the Classic View</p><p>The full page: every detail, every question in a menu and the drop-down selectors beside the text. Prefer a guided screen? The Interactive View shows the same mattress and the same choices.</p></div>';
    var tv = '<div class="ddtv-info__c"><b>Interactive View</b>The guided way: explore the answers and make your choices in one screen.</div>',
        sd = '<div class="ddtv-info__c"><b>Classic View</b>The full page: drop-down selectors beside the text and all the information in menus.</div>';
    return '<p class="ddtv-info__h">You are in the Interactive View</p><div class="ddtv-info__g">' + tv + sd + '</div><p>' + BOTH + '</p>';
  }
  function ensureFold() {
    if (doc.documentElement.classList.contains('ddtv-classic')) return;   // the standard view has its own block and no fold
    var d = doc.querySelector('.product-details__description'); if (!d) return;
    if (infoBox && infoBox.parentNode && infoBox.nextSibling === d) return;
    if (!infoBox) {
      infoBox = doc.createElement('div'); infoBox.id = 'ddtv-info'; infoBox.className = 'ddtv-info'; infoBox.setAttribute('role', 'region'); infoBox.setAttribute('aria-label', 'Two ways to view this mattress');
      infoBox.innerHTML = infoHtml(false) + '<div class="ddtv-info__a"></div>';
      var to = doc.createElement('button'); to.type = 'button'; to.className = 'ddtv-btn'; to.id = 'ddtv-to-standard'; to.textContent = 'Open the Classic View'; to.onclick = classic;
      foldBtn = doc.createElement('button'); foldBtn.type = 'button'; foldBtn.className = 'ddtv-fold';
      foldBtn.onclick = function () { var on = doc.documentElement.classList.toggle('ddtv-desc-open'); foldBtn.setAttribute('aria-expanded', String(on)); foldBtn.textContent = on ? 'Fold the description' : 'Read the full description'; if (fallback) inlineApply(true); };
      var a = infoBox.querySelector('.ddtv-info__a'); a.appendChild(to); a.appendChild(foldBtn);
    }
    var open = doc.documentElement.classList.contains('ddtv-desc-open');
    foldBtn.setAttribute('aria-expanded', String(open)); foldBtn.textContent = open ? 'Fold the description' : 'Read the full description';
    d.parentNode.insertBefore(infoBox, d);
  }

  /* the classic view: the shop's own page, the television steps aside; one button brings it back */
  /* Revision 17: while the television is shown, the films of the folded description do not download; the Standard view wakes them */
  function ddHush() {
    if (doc.documentElement.classList.contains('ddtv-classic')) return;
    var v = doc.querySelectorAll('.product-details__description video'), i, j, s;
    for (i = 0; i < v.length; i++) {
      if (v[i].__ddh) continue; v[i].__ddh = 1;
      try { v[i].pause(); } catch (e) { /* not playing */ }
      if (v[i].hasAttribute('autoplay')) { v[i].setAttribute('data-ddtv-autoplay', ''); v[i].removeAttribute('autoplay'); }
      if (v[i].getAttribute('src')) { v[i].setAttribute('data-ddtv-src', v[i].getAttribute('src')); v[i].removeAttribute('src'); }
      s = v[i].querySelectorAll('source[src]'); for (j = 0; j < s.length; j++) { s[j].setAttribute('data-ddtv-src', s[j].getAttribute('src')); s[j].removeAttribute('src'); }
      v[i].setAttribute('preload', 'none'); try { v[i].load(); } catch (e) { /* nothing to stop */ }
    }
  }
  function ddWake() {
    var v = doc.querySelectorAll('.product-details__description video'), i, j, s;
    for (i = 0; i < v.length; i++) {
      if (!v[i].__ddh) continue; v[i].__ddh = 0;
      s = v[i].querySelectorAll('source[data-ddtv-src]'); for (j = 0; j < s.length; j++) s[j].setAttribute('src', s[j].getAttribute('data-ddtv-src'));
      if (v[i].getAttribute('data-ddtv-src')) v[i].setAttribute('src', v[i].getAttribute('data-ddtv-src'));
      v[i].setAttribute('preload', 'metadata');
      if (v[i].hasAttribute('data-ddtv-autoplay')) { v[i].setAttribute('autoplay', ''); v[i].muted = true; }
      try { v[i].load(); if (v[i].autoplay) { var pr = v[i].play(); if (pr && pr.catch) pr.catch(function () {}); } } catch (e) { /* the film stays still */ }
    }
  }
  function classic() {
    try { setTimeout(ddWake, 0); } catch (e) { /* the films are an extra */ }
    if (!host) return; var wasStd = doc.documentElement.classList.contains('ddtv-classic') || !classic.done; classic.done = true;   /* the page's first draw is the start, not a step: no scrolling */
    if (fallback) inlineApply(false);
    doc.documentElement.classList.remove('ddtv-on', 'ddtv-desc-open');
    doc.documentElement.classList.add('ddtv-classic');
    if (infoBox && infoBox.parentNode) infoBox.parentNode.removeChild(infoBox); infoBox = null; foldBtn = null;
    if (!doc.getElementById('ddtv-backbox')) {
      var r = shopRoot(); if (!r) return;
      var bx = doc.createElement('div'); bx.id = 'ddtv-backbox'; bx.className = 'ddtv-info'; bx.setAttribute('role', 'region'); bx.setAttribute('aria-label', 'Two ways to view this mattress');
      bx.innerHTML = infoHtml(true) + '<div class="ddtv-info__a"></div>';
      var bk = doc.createElement('button'); bk.id = 'ddtv-back'; bk.type = 'button'; bk.textContent = 'Open the Interactive View'; bk.onclick = tvOn;
      bx.querySelector('.ddtv-info__a').appendChild(bk); r.parentNode.insertBefore(bx, r);
    }
    if (!wasStd) try { global.scrollTo && global.scrollTo(0, Math.max(0, (doc.getElementById('ddtv-backbox').getBoundingClientRect().top + (global.pageYOffset || 0)) - 80)); } catch (e) { /* the page stays where it is */ }
  }
  function tvOn() {
    try { setTimeout(ddHush, 0); } catch (e) { /* the films are an extra */ }
    doc.documentElement.classList.remove('ddtv-classic');
    doc.documentElement.classList.add('ddtv-on');
    var bx = doc.getElementById('ddtv-backbox'); if (bx && bx.parentNode) bx.parentNode.removeChild(bx);
    if (A) { A.S.view = 'tv'; A.draw(); }
    ensureFold();
    try { var hy = host ? host.getBoundingClientRect().top + (global.pageYOffset || 0) : 0; global.scrollTo(0, Math.max(0, hy - 8)); } catch (e) { /* the page stays where it is */ }   /* the Compact Module opens at its own top, wherever the visitor was in the Standard Module */
    /* the television's start-up plays the first time the visitor opens the Compact Module (never in automated browsers or with ?ignite=0) */
    /* Version 3: the start-up animation is not played; the Overview is the start */
  }

  /* The approved design is drawn for the whole width of the screen (its own maximum is 1440 px, centred); the shop's column is
     narrower (1120 px). The television therefore takes the page's full width and the design centres itself, as approved. */
  /* full width (the television spans the whole screen whatever column the shop puts it in). Owner, 27 Nov (iPad): after a choice the television was
     pushed to the right by ~270 px. The old code measured the host against the VIEWPORT (getBoundingClientRect) and only on 'resize'; on an iPad the
     viewport itself moves (the toolbar, the rubber-band bounce, zoom) and the shop re-lays its columns after a choice, so a measurement taken at the
     wrong moment, or never retaken, left the television off-centre. Now the position is taken in DOCUMENT coordinates (the offset chain, which no
     scrolling, bounce or zoom can disturb), it is re-checked whenever the shop's page changes or anything resizes, and the page cannot scroll sideways. */
  function docLeft(el) { var x = 0; for (var e = el; e; e = e.offsetParent) x += e.offsetLeft || 0; return x; }
  function bleed() {
    if (!host || !host.parentNode) return;
    var cw = doc.documentElement.clientWidth || global.innerWidth;
    var cur = parseFloat(host.style.marginLeft) || 0, natural = docLeft(host) - cur;
    var vv = global.visualViewport, r = host.getBoundingClientRect(), sx = global.pageXOffset || 0;
    /* the box measurement is exact to the sub-pixel, but only to be trusted when the viewport is plain (no zoom, no offset) and agrees with the offsets */
    if ((!vv || (Math.abs(vv.scale - 1) < 0.001 && !vv.offsetLeft)) && Math.abs((r.left + sx - cur) - natural) < 2) natural = r.left + sx - cur;
    host.style.maxWidth = 'none';
    if (host.style.width !== cw + 'px') host.style.width = cw + 'px';
    if (Math.abs(-natural - cur) > 0.5) host.style.marginLeft = (-natural) + 'px';
  }
  var onResize = function () { clearTimeout(onResize.t); onResize.t = setTimeout(bleed, 60); };

  /* ---------- mount and unmount (Ecwid swaps product pages without reloading) ---------- */
  function schedule() { if (pending) return; pending = setTimeout(function () { pending = null; try { ddHush(); } catch (e) { /* the films are an extra */ } pull(); ensureFold(); galScan(); loopScan(); stdLive(); bleed(); }, 80); }
  function mount(pid) {
    if (host && doc.body.contains(host)) return host;
    if (isPhone() && !global.__ddtvForceTv) return null;
    var pd = shopRoot(); if (!pd || !pd.parentNode) return null;
    pageStyle();
    /* first of all: from this moment the shop's own top row (the path Home / Store / ..., the title, the 100 px above) is hidden, so the loader's
       hold can pass the job on without a gap and nothing shows while the television is built (on a slow tablet that takes seconds) */
    doc.documentElement.classList.add('ddtv-on');
    try {
    host = doc.createElement('div'); host.id = 'ddtv-experience'; host.setAttribute('data-ddtv', 'tv');
    pd.parentNode.insertBefore(host, pd);
    var R = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    global.__DDCERT(R); app = global.__DDTVX_TV(R, {   // the television, built from the approved design
      options: function (role) { var s = ROLE[role] ? selectFor(role) : null; if (!s) return []; var o = [], i, t; for (i = 0; i < s.options.length; i++) { t = txt(s.options[i]); if (!t || s.options[i].disabled || /^please\s+choose/i.test(t) || /contact\s+us/i.test(t)) continue; var b = t.replace(/\s*\([+−-][^)]*\)\s*$/, ''), m = /\(\s*([+−-])\s*([^)]*)\)\s*$/.exec(t), v = m && !/%/.test(m[2]) ? ddNum(m[2]) : NaN; o.push({ text: b, mod: m && v === v ? (m[1] === '+' ? v : -v) : (m ? null : 0), key: role === 'firmness' || role === 'finish' ? shopKey(role, b) : null }); } return o; },
      shop: shop, addToBag: addToBag, checkout: checkout, classic: classic, after: push, stdReady: function () { try { stdLive(true); } catch (e) { /* the drawings are an extra */ } },
      firstTime: function () { return false; },   // Version 3: no start-up animation
      attach: function (api) { A = api; pull.ps = priceSig(); pull(); }
    });
    } catch (err) { unmount(); return null; }   // if the television cannot be built, the shop's page is given back whole
    bleed(); global.addEventListener('resize', onResize); global.addEventListener('orientationchange', onResize);
    if (global.visualViewport) global.visualViewport.addEventListener('resize', onResize);
    if (global.ResizeObserver) { try { ro = new global.ResizeObserver(onResize); ro.observe(doc.documentElement); if (host.parentNode) ro.observe(host.parentNode); } catch (e) { ro = null; } }
    ensureFold();
    mo = new MutationObserver(schedule);
    mo.observe(pd, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'selected', 'disabled'] });
    doc.addEventListener('change', onNativeChange, true); doc.addEventListener('focusin', stdFocus, true); doc.addEventListener('pointerdown', stdFocus, true);
    poll = setInterval(function () { if (!doc.hidden) { keep(); pull(); } }, 1500);
    lastPid = pid;
    galScan(); loopScan();
    keep();
    return host;
  }
  /* the page's state is asserted, not assumed: if the shop's own script ever removes the style or the class while the television is on, it is put back within a moment */
  function keep() {
    var cl = doc.documentElement.classList; if (!host || !A) return;
    if (!doc.getElementById('ddtv-page-css')) pageStyle();
    galScan(); loopScan();
    if (A.S && A.S.view === 'tv' && !cl.contains('ddtv-classic')) {
      if (!cl.contains('ddtv-on')) cl.add('ddtv-on');
      if (!inForce()) { adopt(); fallback = true; }
      if (fallback) inlineApply(true);
    }
  }
  function onNativeChange(e) { if (e.target && e.target.closest && e.target.closest('.details-product-option')) schedule(); }
  function unmount() {
    if (mo) mo.disconnect(); mo = null; clearInterval(poll); poll = null;
    doc.removeEventListener('change', onNativeChange, true); doc.removeEventListener('focusin', stdFocus, true); doc.removeEventListener('pointerdown', stdFocus, true); global.removeEventListener('resize', onResize);
    global.removeEventListener('orientationchange', onResize); if (global.visualViewport) global.visualViewport.removeEventListener('resize', onResize); if (ro) ro.disconnect(); ro = null;
    if (host && host.parentNode) host.parentNode.removeChild(host);
    if (infoBox && infoBox.parentNode) infoBox.parentNode.removeChild(infoBox);
    if (fallback) inlineApply(false); fallback = false;
    host = null; app = null; A = null; foldBtn = null; infoBox = null;
    doc.documentElement.classList.remove('ddtv-on', 'ddtv-desc-open', 'ddtv-classic');
    var bx = doc.getElementById('ddtv-backbox'); if (bx && bx.parentNode) bx.parentNode.removeChild(bx);
  }

  function onPage(page) {
    var pid = page && page.type === 'PRODUCT' ? Number(page.productId) : null;
    if (pid != null && PRODUCTS.indexOf(pid) >= 0) { if (lastPid !== pid) unmount(); var tries = 0; (function go() { if (!mount(pid) && ++tries < 40 && !isPhone()) setTimeout(go, 150); })(); }
    else unmount();
  }
  /* The id of the product page on screen (the class Ecwid puts on it); used when Ecwid announced the page before this file ran. */
  function currentProductId() {
    var n = doc.querySelector('[class*="ecwid-productBrowser-ProductPage-"]');
    var m = n && /ecwid-productBrowser-ProductPage-(\d+)/.exec(String(n.className));
    return m ? Number(m[1]) : null;
  }
  var booted = false;
  function boot() {
    if (booted) return; booted = true;
    var E = global.Ecwid;
    E.OnPageLoaded.add(onPage);
    if (E.OnProductSelectedOptionsChanged) E.OnProductSelectedOptionsChanged.add(function () { schedule(); });
    if (E.OnCartChanged) E.OnCartChanged.add(onCart);
    var id = currentProductId(); if (id == null && global.__ddtvPage) id = Number(global.__ddtvPage.productId);
    if (id != null) onPage({ type: 'PRODUCT', productId: id });
  }
  (function waitEcwid(n) {
    if (global.Ecwid && global.Ecwid.OnPageLoaded) { boot(); return; }
    if (n < 300) setTimeout(function () { waitEcwid(n + 1); }, 100);
  })(0);

  /* the page's rules are checked, not assumed: if the stylesheet is in the page but not in force (a browser that holds style updates), the same rules
     are also given as a constructable sheet, which does not depend on the head */
  var adopted, fallback;   // (declared, not assigned here: boot() above has already mounted and may have set them)
  function inForce() {
    try {
      var t = doc.querySelector('.product-details__top'); if (t) return global.getComputedStyle(t).width === '1px';
      if (infoBox && infoBox.isConnected) return global.getComputedStyle(infoBox).borderLeftWidth === '4px';
    } catch (e) { /* cannot tell: leave it */ }
    return true;
  }
  function adopt() { if (adopted) return; try { var sh = new global.CSSStyleSheet(); sh.replaceSync(PAGE_CSS); doc.adoptedStyleSheets = (doc.adoptedStyleSheets || []).concat([sh]); adopted = true; } catch (e) { /* an older browser: nothing more to try */ } }
  /* insurance by effect, not by cause (owner, 26 Nov, iPad: the television stood with the shop's top row, sidebar and old description around it until
     something made Safari apply the page's rules): if the rules are not in force while the television is on, the same hiding is also written on the elements
     themselves; it is taken back with the classic view and with unmount */
  function inlineApply(on) {
    var each = function (sel, props, set) { var n = doc.querySelectorAll(sel); for (var i = 0; i < n.length; i++) for (var k in props) { if (set) n[i].style.setProperty(k, props[k], 'important'); else n[i].style.removeProperty(k); } };
    each('.product-details__top,.product-details__product-title,.product-details__sidebar,.details-product-share', HIDE, on);
    each('#tile-product-details .ins-tile__wrap', { 'margin-top': '0' }, on);
    each('.product-details__description', { 'max-height': '0', overflow: 'hidden', padding: '0', margin: '0' }, on && !doc.documentElement.classList.contains('ddtv-desc-open'));
  }

  /* ===== the gallery of the standard module (owner, 26 Nov). The module's markup (.dd-gal) is a plain slider that works without script; the engine makes the dots
     tappable, adds the arrows and a mouse drag, and opens the picture large (a lightbox) with a close button, Esc and a tap outside. ===== */
  var lb, lbKey, lbFrom;
  function lbClose() {
    if (!lb) return; if (lb.parentNode) lb.parentNode.removeChild(lb); lb = null; doc.removeEventListener('keydown', lbKey, true); doc.documentElement.style.overflow = '';
    if (lbFrom && lbFrom.focus) try { lbFrom.focus({ preventScroll: true }); } catch (e) { /* none */ } lbFrom = null;
  }
  function lbShow(items, i, from) {
    i = (i + items.length) % items.length; var it = items[i]; lbFrom = from || lbFrom;
    if (!lb) {
      lb = doc.createElement('div'); lb.id = 'ddtv-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Picture');
      lb.addEventListener('click', function (e) { var t = e.target.closest ? e.target.closest('button,i') : null; if (t) { var ds = t.getAttribute('data-s'); if (ds === 'p') lbShow(items, lb.__i - 1); else if (ds === 'n') lbShow(items, lb.__i + 1); else if (t.tagName === 'BUTTON') lbClose(); else lbShow(items, +t.getAttribute('data-i')); return; } if (e.target === lb || (e.target.classList && e.target.classList.contains('ddtv-lb__b'))) lbClose(); });
      var sx = null; lb.addEventListener('pointerdown', function (e) { sx = e.clientX; }); lb.addEventListener('pointerup', function (e) { if (sx == null) return; var dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 60) lbShow(items, lb.__i + (dx < 0 ? 1 : -1)); });
      lbKey = function (e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); lbClose(); } else if (e.key === 'ArrowRight') { e.preventDefault(); lbShow(items, lb.__i + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); lbShow(items, lb.__i - 1); } };
      doc.addEventListener('keydown', lbKey, true); doc.documentElement.style.overflow = 'hidden'; (doc.body || doc.documentElement).appendChild(lb);
    }
    lb.__i = i; var dots = ''; for (var k = 0; k < items.length; k++) dots += '<i data-i="' + k + '"' + (k === i ? ' class="on"' : '') + '></i>';
    lb.innerHTML = '<div class="ddtv-lb__b' + (it.cut ? ' cut' : ' whole') + '"><img alt=""><button type="button" data-s="x" aria-label="Close the picture">' + AX + '</button></div><div class="ddtv-lb__t"></div><div class="ddtv-lb__d">' + dots + '</div>' + (items.length > 1 ? '<button type="button" data-s="p" aria-label="Previous picture">' + AP + '</button><button type="button" data-s="n" aria-label="Next picture">' + AN + '</button>' : '');
    lb.querySelector('img').src = it.url; lb.querySelector('img').setAttribute('alt', it.alt || ''); lb.querySelector('.ddtv-lb__t').textContent = it.label || '';
    var c = lb.querySelector('button'); if (c && c.focus) try { c.focus({ preventScroll: true }); } catch (e) { /* none */ }
  }
  function galWire(g) {
    var v = g.querySelector('.dd-gal__v'); if (!v) return; g.setAttribute('data-ddg', '1');
    var sl = v.querySelectorAll('.dd-gal__s'), dots = g.querySelectorAll('.dd-gal__dot'), n = sl.length, raf = 0, drag = null, moved = false, cur = 0;
    var items = []; for (var k = 0; k < n; k++) { var im = sl[k].querySelector('img'); items.push({ url: im ? (im.currentSrc || im.src) : '', alt: im ? im.getAttribute('alt') : '', label: g.getAttribute('data-label') || '', cut: /\bdd-cut\b/.test(sl[k].className) }); }
    var show = function (i) { cur = i; for (var d = 0; d < dots.length; d++) dots[d].className = 'dd-gal__dot' + (d === i ? ' on' : ''); };
    var go = function (i, smooth) { i = Math.max(0, Math.min(n - 1, i)); v.scrollTo({ left: i * v.clientWidth, behavior: smooth ? 'smooth' : 'auto' }); show(i); };
    show(0);
    for (var d = 0; d < dots.length; d++) (function (d2) { dots[d2].setAttribute('role', 'button'); dots[d2].setAttribute('tabindex', '0'); dots[d2].setAttribute('aria-label', 'Picture ' + (d2 + 1) + ' of ' + n); dots[d2].addEventListener('click', function () { go(d2, true); }); dots[d2].addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(d2, true); } }); })(d);
    g.removeAttribute('aria-hidden'); var dw = g.querySelector('.dd-gal__d'); if (dw) dw.removeAttribute('aria-hidden');
    v.addEventListener('scroll', function () { if (raf) return; raf = global.requestAnimationFrame(function () { raf = 0; var i = Math.max(0, Math.min(n - 1, Math.round(v.scrollLeft / (v.clientWidth || 1)))); if (i !== cur) show(i); }); });
    v.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button !== 0) return; drag = { x: e.clientX, s: v.scrollLeft, i: cur }; moved = false; });
    v.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x; if (!moved && Math.abs(dx) > 5) { moved = true; v.className += ' dd-drag'; try { v.setPointerCapture(e.pointerId); } catch (x) { /* none */ } } if (moved) v.scrollLeft = drag.s - dx; });
    var end = function (e) { if (!drag) return; var dd = drag, dx = e.clientX - dd.x; drag = null; v.__moved = moved; if (!moved) return; v.className = v.className.replace(/\s*dd-drag/, ''); var t = Math.round(v.scrollLeft / (v.clientWidth || 1)); if (t === dd.i && Math.abs(dx) > 40) t = dd.i + (dx < 0 ? 1 : -1); go(t, true); };
    v.addEventListener('pointerup', end); v.addEventListener('pointercancel', end);
    v.addEventListener('click', function (e) { if (v.__moved) { v.__moved = false; return; } var s = e.target.closest ? e.target.closest('.dd-gal__s') : null; if (!s) return; if (e.target.closest('summary')) e.preventDefault(); var i = 0; while ((s = s.previousElementSibling)) i++; lbShow(items, i, e.target); });
  }
  /* ===== Revision 04: THE LIVE LAYER OF THE STANDARD MODULE. The shop's description holds the text; the television (already on the page)
     fills its drawings and pickers, keeps them in step with the shop's own dropdowns, and, when the customer opens a dropdown beside the text,
     brings the topic of that choice into view. A picker never orders anything: it sets the shop's dropdown, as the customer would. ===== */
  var stdFam = null, stdSig = '';
  var STD_SEC = { size: 'bp-size', depth: 'bp-height', firmness: 'bp-firmness', cover: 'bp-covers', finish: 'bp-finish' };

  /* ===== Revision 08: THE GUIDED SELECTION. The television guides the visitor from one choice to the next; so does the Standard Module.
     Whatever the visitor chooses first (a picker beside the text, or the shop's own dropdown), the next choice still to make opens,
     comes into view and is marked "Step n of 4". When the four choices are made, the page leads to Add to Bag. Nothing is ordered: the
     visitor presses Add to Bag. ===== */
  var STD_ORDER = ['firmness', 'size', 'depth', 'cover', 'finish'];
  var STD_ASK = { size: 'Choose your size', depth: 'Choose your depth', firmness: 'Choose your firmness', cover: 'Choose your cover', finish: 'Choose your finish' };
  function stdClearNext() { var o = doc.querySelectorAll('.dd-next'); for (var i = 0; i < o.length; i++) { o[i].classList.remove('dd-next'); o[i].removeAttribute('data-dd-step'); } }
  /* Owner, 7 Dec: selecting is a PROCESS first, automation second. While the customer chooses (focus on the shop's dropdown, or a card of the module), the module shows the place of that
     choice; when the choice is confirmed the chosen card winks once (a confirmation); only after that does the page move on to the next choice. */
  function stdRoleOf(sel) {
    var o = sel && sel.closest ? sel.closest('.details-product-option') : null; if (!o) return null;
    var t = txt(o.querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label'));
    for (var r in ROLE) if (ROLE[r].test(t)) return r; return null;
  }
  function stdFlash(role) {
    var c = role ? doc.querySelector('#bp-top [data-pk="' + role + '"][aria-pressed="true"]') : null; if (!c) return null;
    c.classList.remove('dd-flash'); void c.offsetWidth; c.classList.add('dd-flash'); clearTimeout(c.__fl); c.__fl = setTimeout(function () { c.classList.remove('dd-flash'); }, 1500); return c;
  }
  function stdAdvance(e) {
    if (!doc.documentElement.classList.contains('ddtv-classic') || !stdTop()) return;
    var o = e && e.target && e.target.closest ? e.target.closest('.details-product-option') : null; if (!o) return;
    var role = stdRoleOf(e.target);
    clearTimeout(stdAdvance.t); clearTimeout(stdAdvance.n); clearTimeout(stdAdvance.r);
    stdAdvance.t = setTimeout(function () {      // after the television has caught up with the shop's choice: first the confirmation, here, at the place of the choice
      var c = stdFlash(role), sec = role ? doc.getElementById(STD_SEC[role]) : null;
      if (c && sec) { stdOpen(sec); var rc = c.getBoundingClientRect(), vh = global.innerHeight || 800; if (rc.top < stdOff() || rc.bottom > vh - 10) stdScrollTo(sec); }
      stdAdvance.n = setTimeout(function () {    // then, once the customer has seen it, the next step
        var shop = readShop(), done = 0, next = null, r;
        for (var i = 0; i < STD_ORDER.length; i++) { r = STD_ORDER[i]; if (shop[r]) done++; else if (!next) next = r; }
        stdClearNext(); try { stdOrder(); } catch (x) { /* extra */ }
        if (next) {
          var el = doc.getElementById(STD_SEC[next]); if (!el) return;
          el.classList.add('dd-next'); el.setAttribute('data-dd-step', 'Next: ' + STD_ASK[next] + ' · ' + done + ' of ' + STD_ORDER.length + ' chosen');
          stdOpen(el); stdScrollTo(el); stdHit(el);
          // on a tablet the native picker closes after the choice and the page may be put back where it was; once the picker has gone, make sure the next topic is really in view
          try { if (e.target && e.target.blur) e.target.blur(); } catch (x) { /* extra */ }
          stdAdvance.r = setTimeout(function () { var rc2 = el.getBoundingClientRect(), vh2 = global.innerHeight || 800; if (rc2.top < stdOff() - 6 || rc2.top > vh2 * 0.45) stdScrollTo(el); }, 650);
        } else {
          var bag = doc.getElementById('ddtv-order') || doc.querySelector('.details-product-purchase__add-to-bag') || doc.querySelector('.details-product-purchase');
          if (bag) { try { bag.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (x) { bag.scrollIntoView(); } stdHit(bag); }
        }
      }, 1100);
    }, 260);
  }

  /* ===== Revision 09: YOUR ORDER. When every choice of the shop is made, the shop's own Add to Bag turns green and a short card under it says that the
     order is ready for Checkout and Place Your Order. Until then a quiet line says what is still to choose. Nothing is pressed or ordered here:
     the customer presses Add to Bag. ===== */
  var DDO_CSS = 'button.dd-ready{background:#134A70!important;color:#fff!important;border-color:#fff!important;box-shadow:0 0 0 3px #fff,0 0 0 6px #134A70!important;animation:ddoGlow 1.7s ease-out 1}' +
    'button.dd-ready:hover,button.dd-ready:focus-visible{background:#34617F!important;color:#fff!important}button.dd-ready .form-control__button-text::before{content:"\\2713\\00a0"}' +
    '@keyframes ddoGlow{0%{box-shadow:0 0 0 3px #fff,0 0 0 3px #134A70}45%{box-shadow:0 0 0 3px #fff,0 0 0 13px rgba(19,74,112,.28)}100%{box-shadow:0 0 0 3px #fff,0 0 0 6px #134A70}}' +
    '#ddtv-order{margin:12px 0 0;font-family:inherit;color:#134A70}#ddtv-order .ddo__c{background:#fff;border:1.5px solid #134A70;border-radius:12px;padding:12px 14px;box-shadow:0 6px 18px rgba(19,74,112,.10)}' +
    '#ddtv-order .ddo__h{display:flex;gap:10px;align-items:flex-start}#ddtv-order .ddo__t{flex:none;width:26px;height:26px;border-radius:8px;background:#134A70;color:#fff;display:grid;place-items:center}' +
    '#ddtv-order b{display:block;font-size:16px;font-weight:600;line-height:1.25;letter-spacing:.005em}#ddtv-order p{margin:3px 0 0;font-size:14px;font-weight:400;line-height:1.45;color:#34617F}#ddtv-order p strong{font-weight:700}' +
    '#ddtv-order .ddo__p{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:10px 0 0;padding-top:9px;border-top:1px solid #DCECF7}#ddtv-order .ddo__p span{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#34617F;margin-right:auto}#ddtv-order .ddo__p s{font-size:14px;font-weight:500;color:#34617F}#ddtv-order .ddo__p b{display:inline;font-size:22px;font-weight:700;color:#134A70}#ddtv-order .ddo__s{margin:4px 0 0;font-size:13px;color:#34617F}#ddtv-order .ddo__s strong{color:#34617F}' +
    '#ddtv-order ol{list-style:none;display:flex;gap:6px;margin:11px 0 0;padding:0}#ddtv-order li{flex:1 1 0;min-width:0;text-align:center;padding:6px 4px;border-radius:8px;border:1.5px solid #C5DCEB;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#34617F;background:#fff;line-height:1.2}' +
    '#ddtv-order li.on{background:#134A70;border-color:#134A70;color:#fff}#ddtv-order .ddo__hint{margin:0;font-size:13px;font-weight:500;color:#34617F}' +
    '@media (prefers-reduced-motion:reduce){button.dd-ready{animation:none}}';
  function ddEsc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var DDO_WORDS = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
  function stdOrder() {
    var old = doc.getElementById('ddtv-order'), btn = doc.documentElement.classList.contains('ddtv-classic') ? shopBagButton() : null;
    if (!btn) { if (old && old.parentNode) old.parentNode.removeChild(old); return; }
    if (!doc.getElementById('ddtv-order-css')) { var st = doc.createElement('style'); st.id = 'ddtv-order-css'; st.textContent = DDO_CSS; (doc.head || doc.documentElement).appendChild(st); }
    var r = shopRoot(), os = r ? r.querySelectorAll('.details-product-option') : [], n = 0, done = 0, miss = [], i, o, s, ok, t;
    for (i = 0; i < os.length; i++) {
      o = os[i]; s = o.querySelector('select');
      if (s) ok = !!chosenText(s); else if (o.querySelector('input[type=radio]')) ok = !!o.querySelector('input[type=radio]:checked'); else continue;
      n++; if (ok) done++; else { t = txt(o.querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label')); miss.push(t.charAt(0).toUpperCase() + t.slice(1).toLowerCase()); }
    }
    var ready = n > 0 && !miss.length, h = '', pt = ready ? priceTexts() : null, pr = '';
    if (pt && pt.cur) pr = '<div class="ddo__p"><span>Your price</span>' + (pt.old ? '<s>' + ddEsc(pt.old) + '</s>' : '') + '<b>' + ddEsc(pt.cur) + '</b></div>' + (pt.old ? '<p class="ddo__s">' + (pt.save ? '<strong>You save ' + ddEsc(pt.save.amount) + ' (' + pt.save.pct + '%)</strong>' : '<strong>Promotion applied</strong>') + (!pt.save && pt.badge ? ' &middot; ' + ddEsc(pt.badge) : '') + '. The discount is already in this price.</p>' : '');
    btn.classList.toggle('dd-ready', ready);
    if (ready) h = '<div class="ddo__c"><div class="ddo__h"><span class="ddo__t" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><div><b>Your order is ready</b><p>All ' + (DDO_WORDS[n] || n) + ' choices are made. Press <strong>Add to Bag</strong>, then go on to Checkout and Place Your Order.</p></div></div>' + pr + '<ol aria-label="Your order, step by step"><li class="on">Choices</li><li>Add to Bag</li><li>Checkout</li><li>Place order</li></ol></div>';
    else if (done) h = '<p class="ddo__hint">Still to choose: ' + miss.join(' &middot; ') + '</p>';
    if (!h) { if (old && old.parentNode) old.parentNode.removeChild(old); return; }
    if (!old) { old = doc.createElement('div'); old.id = 'ddtv-order'; old.setAttribute('role', 'status'); old.setAttribute('aria-live', 'polite'); }
    var anchor = btn.closest('.details-product-purchase__add-to-bag') || btn;
    if (old.previousElementSibling !== anchor) anchor.insertAdjacentElement('afterend', old);
    if (old.__h !== h) { old.__h = h; old.innerHTML = h; }
  }
  function stdTop() { return doc.getElementById('bp-top'); }
  /* Owner, 7 Dec: the shop prices each size as a whole, so its list shows every size as "(+£797)", which reads as a fee. In the Standard Module the list shows the size alone;
     the real price is in the price line above and in the order card. Display only: the option's value, and the shop's own price, are not touched. */
  var STD_FEE = /\s*\(\s*[+\-\u2212]\s*£\s*[\d.,\s\u00a0]+\)\s*$/;
  function stdTidySizes() {
    var sel = selectFor('size'); if (!sel) return;
    for (var i = 0; i < sel.options.length; i++) { var o = sel.options[i], t = o.textContent || '';
      if (STD_FEE.test(t)) { if (!o.hasAttribute('data-dd-raw')) o.setAttribute('data-dd-raw', t); o.textContent = t.replace(STD_FEE, ''); } }
  }
  function stdHome() {
    if (!doc.documentElement.classList.contains('ddtv-classic')) return;
    var top = stdTop(); if (!top) return; var bar = top.querySelector('#bdp-bar,#bp-bar') || doc.getElementById('bdp-bar') || doc.getElementById('bp-bar'); if (!bar) return;
    if (!doc.getElementById('ddhome-css')) {
      var st = doc.createElement('style'); st.id = 'ddhome-css';
      st.textContent = '#bdp-bar a.bdp-home,#bp-bar a.bdp-home{display:inline-flex;align-items:center;justify-content:center;width:32px;height:27px;padding:0;border-radius:8px;background:var(--lime);border-color:var(--lime);color:#2C2A1E!important}#bdp-bar a.bdp-home svg,#bp-bar a.bdp-home svg{width:18px;height:18px}.dd-title[data-dd-home]{cursor:pointer}.dd-title[data-dd-home]:hover{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:6px}';
      doc.head.appendChild(st);
    }
    if (!bar.querySelector('.bdp-home')) {
      var h = doc.createElement('a'); h.className = 'bdp-home'; h.href = '#' + top.id; h.setAttribute('data-dd-home', '1'); h.setAttribute('aria-label', 'Home: the start of the Interactive View'); h.title = 'Home';
      h.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 11.4L12 4.2l8.4 7.2" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.2 10v9h4.1v-5.2h3.4V19h4.1v-9" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      bar.insertBefore(h, bar.firstChild);
    }
    var t = top.querySelector('.dd-title');
    if (t && !t.hasAttribute('data-dd-home')) {
      t.setAttribute('data-dd-home', '1'); t.setAttribute('role', 'link'); t.setAttribute('tabindex', '0'); t.title = 'Open the Interactive View';
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); t.click(); } });
    }
  }
  function stdLive(force) {
    try { stdHome(); } catch (e) { /* the Home icon is an extra */ }
    try { stdOrder(); } catch (e) { /* the order card is an extra */ }
    if (!doc.documentElement.classList.contains('ddtv-classic')) return;   /* Revision 17: the Standard Module's live layer works only while it is open */
    var top = stdTop(); if (!top || !A || !A.art || !A.pick) return;
    if (!top.__ddw) { top.__ddw = 1; top.addEventListener('click', stdClick); doc.addEventListener('change', stdAdvance, true); doc.addEventListener('wheel', stdStop, { passive: true }); doc.addEventListener('touchmove', stdStop, { passive: true }); }
    top.classList.add('dd-live');
    stdTidySizes();
    var sig = JSON.stringify(readShop()) + '|' + stdFam;
    if (!force && sig === stdSig && top.__ddd) return; stdSig = sig; top.__ddd = 1;
    var a = top.querySelectorAll('[data-dd-art]'), i, h;
    for (i = 0; i < a.length; i++) { try { h = A.art(a[i].getAttribute('data-dd-art')); } catch (e) { h = ''; } if (h) { a[i].innerHTML = h; a[i].classList.add('on'); } }
    var p = top.querySelectorAll('[data-dd-pick]');
    for (i = 0; i < p.length; i++) { try { h = A.pick(p[i].getAttribute('data-dd-pick'), { fam: stdFam }); } catch (e) { h = ''; } if (h) { p[i].innerHTML = h; p[i].classList.add('on'); } }
    // the firmness calculator (Round LXIV): built and wired ONCE, so that typing and sliding are never interrupted by a redraw; afterwards it only follows the shared body
    var c = top.querySelectorAll('[data-dd-calc]');
    for (i = 0; i < c.length; i++) { try { if (!A.calc) break;
      if (!c[i].__ddc) { h = A.calc('html'); if (!h) continue; c[i].innerHTML = h; c[i].classList.add('on'); c[i].__ddc = 1; A.calc('wire', c[i]); }
      A.calc('sync', c[i]); } catch (e) { /* the calculator is an extra: the pickers below keep working without it */ } }
  }
  function setNative(r, k) {
    var sel = selectFor(r); if (!sel) return false;
    for (var i = 0; i < sel.options.length; i++) if (shopKey(r, txt(sel.options[i])) === k && !sel.options[i].disabled) { if (sel.selectedIndex !== i) { sel.selectedIndex = i; fire(sel, 'input'); fire(sel, 'change'); } return true; }
    return false;
  }
  function stdOff() { var b = doc.getElementById('bp-bar'); return (b ? b.offsetHeight : 0) + 18; }
  function stdScrollTo(el) { if (!el) return; var y = el.getBoundingClientRect().top + (global.pageYOffset || 0) - stdOff(); try { global.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); } catch (e) { global.scrollTo(0, Math.max(0, y)); } }
  function stdOpen(el) { for (var e = el; e && e !== doc.body; e = e.parentNode) if (e.tagName === 'DETAILS') e.open = true;
    if (el && el.classList && el.classList.contains('bp-tw')) { var dd = el.querySelector(':scope > details'); if (dd) dd.open = true; } }   // Revision 07: a preview card (film or photograph) sits outside its section; opening the card's id opens the section below it
  function stdStop() { clearTimeout(stdAdvance.n); clearTimeout(stdAdvance.r); }   // the customer is steering: a pending step forward must not take the page back
  function stdJump(id) { var el = doc.getElementById(id); if (!el) return; stdStop(); stdOpen(el); stdScrollTo(el); stdHit(el); }
  function stdHit(el) { el.classList.add('dd-hit'); clearTimeout(el.__hit); el.__hit = setTimeout(function () { el.classList.remove('dd-hit'); }, 1700); }
  function stdClick(e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-pk],[data-dd-jump],[data-dd-top],[data-dd-compact],[data-dd-home],[data-dd-yt]') : null; if (!t) return;
    if (t.hasAttribute('data-dd-jump')) { e.preventDefault(); stdJump(t.getAttribute('data-dd-jump')); return; }
    if (t.hasAttribute('data-dd-top')) { e.preventDefault(); stdScrollTo(doc.getElementById('bp-top-head')); return; }
    if (t.hasAttribute('data-dd-compact')) { e.preventDefault(); tvOn(); return; }
    if (t.hasAttribute('data-dd-home')) { e.preventDefault(); tvOn(); try { if (A && A.go) A.go({ k: 'home' }); } catch (er) { /* the television stays where it is */ } return; }
    if (t.hasAttribute('data-dd-yt')) {   // Revision 07: the full film loads only now, in the privacy-enhanced player; the plain YouTube link stays under it in case the shop blocks embedded players
      e.preventDefault(); var yid = t.getAttribute('data-dd-yt'), yb = doc.createElement('div'); yb.className = 'bp-ytp';
      yb.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + yid + '?autoplay=1&rel=0&playsinline=1" title="The full film" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><a href="https://www.youtube.com/watch?v=' + yid + '" target="_blank" rel="noopener">Open the film on YouTube</a>';
      t.parentNode.replaceChild(yb, t); return;
    }
    var r = t.getAttribute('data-pk'), k = t.getAttribute('data-k');
    if (r === 'fam') { stdFam = k; stdLive(true); return; }
    if (setNative(r, k)) schedule();
  }
  /* the customer opens a dropdown beside the text: the topic of that choice comes into view, open, and answers the choice being made */
  function stdFocus(e) {
    if (!doc.documentElement.classList.contains('ddtv-classic')) return;
    var o = e.target && e.target.closest ? e.target.closest('.details-product-option') : null; if (!o || !stdTop()) return;
    var t = txt(o.querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label'));
    for (var r in ROLE) if (ROLE[r].test(t)) {
      var el = doc.getElementById(STD_SEC[r]); if (!el) return;
      if (stdFocus.r === r && Date.now() - stdFocus.t < 1500) return; stdFocus.r = r; stdFocus.t = Date.now();
      stdOpen(el); var rc = el.getBoundingClientRect(), vh = global.innerHeight || 800;
      if (rc.top < stdOff() - 4 || rc.top > vh * 0.4) stdScrollTo(el);
      stdHit(el); return;
    }
  }
  function galScan() { var g = doc.querySelectorAll('.dd-gal:not([data-ddg])'); for (var i = 0; i < g.length; i++) { try { galWire(g[i]); } catch (e) { g[i].setAttribute('data-ddg', 'x'); } } }
  /* Films of the Standard Module (owner, 6 Dec): the short film of a topic and the preview at the top only play, in their own frame, while they are on screen.
     They never open: no controls, no big-screen button. Nothing is downloaded until the frame comes near the screen; with "reduce motion" on, the first picture is shown and nothing moves. */
  var loopIO = null, calmMotion = false; try { calmMotion = !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
  function loopPlay(v, on) {
    try {
      if (on) { if (!v.getAttribute('src') && v.getAttribute('data-src')) v.setAttribute('src', v.getAttribute('data-src') + (calmMotion ? '#t=0.4' : ''));
        if (!calmMotion) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
      else if (v.getAttribute('src')) v.pause();
    } catch (e) {}
  }
  function loopScan() {
    var vs = doc.querySelectorAll('video.dd-loop:not([data-ddl])'); if (!vs.length) return;
    for (var i = 0; i < vs.length; i++) { var v = vs[i]; v.setAttribute('data-ddl', '1'); v.muted = true;
      if (global.IntersectionObserver) { if (!loopIO) loopIO = new global.IntersectionObserver(function (es) { for (var j = 0; j < es.length; j++) loopPlay(es[j].target, es[j].isIntersecting); }, { rootMargin: '160px 0px' }); loopIO.observe(v); }
      else loopPlay(v, true); }
  }

  /* ?ddtv=debug (kept for the tab, ?ddtv=nodebug ends it): a small read-out in the corner with what the page is doing, for a screenshot from a device that cannot be inspected */
  (function debugPanel() {
    var q = global.location.search, on = false;
    try { if (/[?&]ddtv=debug\b/.test(q)) global.sessionStorage.setItem('ddtvDebug', '1'); if (/[?&]ddtv=nodebug\b/.test(q)) global.sessionStorage.removeItem('ddtvDebug'); on = global.sessionStorage.getItem('ddtvDebug') === '1'; } catch (e) { on = /[?&]ddtv=debug\b/.test(q); }
    if (!on) return;
    var b = doc.createElement('pre'); b.id = 'ddtv-debug';
    b.setAttribute('style', 'position:fixed;left:6px;bottom:6px;z-index:2147483647;margin:0;padding:6px 8px;max-width:94vw;background:rgba(0,0,0,.82);color:#9f9;font:11px/1.35 Menlo,monospace;white-space:pre-wrap;pointer-events:none;border-radius:6px');
    var vis = function (sel) { var e = doc.querySelector(sel); if (!e) return '-'; var r = e.getBoundingClientRect(), cs = global.getComputedStyle(e); return (r.width > 2 && r.height > 2 && cs.visibility !== 'hidden' && cs.opacity !== '0') ? 'SHOWN ' + Math.round(r.height) : 'hidden'; };
    setInterval(function () {
      if (!b.parentNode) (doc.body || doc.documentElement).appendChild(b);
      var f = doc.getElementById('ddtv-font'), pc = doc.getElementById('ddtv-page-css'), e = doc.getElementById('ddtv-early'), h = doc.getElementById('ddtv-experience');
      b.textContent = 'ddtv ' + (CFG.version || 'dev') + '  t=' + Math.round(global.performance ? global.performance.now() : 0) + ' ms  ' + global.innerWidth + 'x' + global.innerHeight + ' screen ' + (global.screen && global.screen.width) + 'x' + (global.screen && global.screen.height) + '\n' +
        'html: ' + doc.documentElement.className.replace(/\s+/g, ' ') + '\n' +
        'page css: ' + (pc ? (pc.sheet ? pc.sheet.cssRules.length + ' rules' : 'NO SHEET') : 'MISSING') + '  in force: ' + (infoBox ? inForce() : 'n/a') + '  adopted: ' + adopted + '  inline: ' + fallback + '  early: ' + (e ? 'yes' : 'no') + '\n' +
        'font link: ' + (f ? 'media=' + f.media + (f.sheet ? ' loaded' : ' loading') : 'none') + '  fonts: ' + (doc.fonts ? doc.fonts.status : '?') + '\n' +
        'top row: ' + vis('.product-details__top') + '   title: ' + vis('.product-details__product-title') + '\n' +
        'sidebar: ' + vis('.product-details__sidebar') + '   description: ' + vis('.product-details__description') + '\n' +
        'host: ' + (h ? Math.round(h.getBoundingClientRect().height) : 'none') + '  A: ' + (A ? 'set' : 'null') + '  view: ' + (A && A.S ? A.S.view : '-') + '  hidden: ' + doc.hidden;
    }, 700);
  })();

  global.DDTVX = {
    version: CFG.version || 'dev', mount: mount, unmount: unmount, pull: pull, push: push,
    state: function () { return { shop: readShop(), tv: A ? ROLES.reduce(function (o, r) { o[r] = tvKey(r, A.S); return o; }, {}) : null, price: priceTexts(), mounted: !!host } },
    _test: { shopKey: shopKey, onPage: onPage, isPhone: isPhone, currentProductId: currentProductId }
  };
})(window, document);
