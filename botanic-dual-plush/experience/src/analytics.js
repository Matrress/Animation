/* Botanic Dual Plush Experience: ANALYTICS PROPOSAL LAYER (docs/ANALYTICS.md).
   OFF by default. Nothing leaves the page unless BOTH are true:
     1. the owner switches it on: window.__ddtvAnalytics = true (set in the approved site code, not here), and
     2. the visitor has accepted analytics in Ecwid's own consent banner (Ecwid.getTrackingConsent()).
   Then events go to window.dataLayer only (no new script, no new vendor). Until then they are kept in memory
   (window.__ddtvEvents, last 200) for testing. Never sent: body measurements, health information, names, e-mails.
   Never duplicated: Ecwid's own add_to_cart / begin_checkout / purchase stay Ecwid's; the television sends no bag,
   checkout or purchase event of its own. Names follow the package's proposed map (08 Experience Analytics).
   A tracking failure never blocks browsing or buying: every call is wrapped, nothing here is in the selection path. */
(function (w, d) {
  'use strict';
  if (w.__ddtvA) return; w.__ddtvA = 1;
  var Q = w.__ddtvEvents = w.__ddtvEvents || [], last = '', lastT = 0;
  function consent() {
    try { var c = w.Ecwid && w.Ecwid.getTrackingConsent && w.Ecwid.getTrackingConsent(); return !!(c && /ACCEPTED|ANALYTICS/i.test(String(c.userResponse || ''))); } catch (e) { return false; }
  }
  function send(name, p) {
    var o = { event: name, ddtv_model: 'botanic-dual-plush', ddtv_version: '__DPVER__' };
    for (var k in p) if (p[k] != null && p[k] !== '') o[k] = String(p[k]).slice(0, 80);
    var sig = JSON.stringify(o), t = Date.now(); if (sig === last && t - lastT < 800) return; last = sig; lastT = t;   // one tap, one event
    Q.push(o); if (Q.length > 200) Q.shift();
    if (w.__ddtvAnalytics === true && consent()) { (w.dataLayer = w.dataLayer || []).push(o); }
  }
  w.__ddtvTrack = send;
  var STEP = ['size', 'depth', 'firmness', 'cover', 'review'];   // Revision 01: four steps (Covers holds fabric + Cover Finish) and the review
  var done = '';
  function choice(group, action) {   // the option group and the action only: never the value chosen
    send('ddtv_selection_change', { ddtv_option_group: group, ddtv_action: action });
    if (action !== 'confirm') return;
    setTimeout(function () {   // all five chosen: report completion once for each distinct configuration
      try { var t = w.DDTVX.state().tv, sig = t && JSON.stringify(t); if (!t) return;
        for (var k in t) if (t[k] == null) return;
        if (sig !== done) { done = sig; send('ddtv_configuration_complete', { ddtv_status: 'complete' }); } } catch (e) {}
    }, 1600);
  }
  (function opened(n) {   // the television was built on this page
    if (d.getElementById('ddtv-experience')) return send('ddtv_open', { ddtv_surface: 'tv' });
    if (n < 40) setTimeout(function () { opened(n + 1); }, 750);
  })(0);
  d.addEventListener('click', function (e) { try { track(e); } catch (x) { /* analytics never breaks the page */ } }, true);
  function track(e) {
    var path = e.composedPath ? e.composedPath() : [], host = null, el = null, i;
    for (i = 0; i < path.length; i++) { var n = path[i]; if (!el && n.getAttribute && n.closest) { el = n.closest('[data-ch],[data-pn],[data-goto],[data-go],[data-firm],[data-fconfirm],[data-confirm],[data-size],[data-depth],[data-cover],[data-finish],[data-view],[data-mgz],[data-playfull],[data-bag],[data-checkout]'); }
      if (n.id === 'ddtv-experience' || (n.host && n.host.id === 'ddtv-experience')) { host = n; break; } }
    if (!host) { for (i = 0; i < path.length; i++) if (path[i].nodeType === 11 && path[i].host && /ddtv/i.test(path[i].host.id || '')) host = path[i]; }
    if (!host || !el) return;
    var ds = el.dataset || {}, root = host.shadowRoot || host.host && host.host.shadowRoot || null, cur = root && root.querySelector('[data-ch][aria-current="true"]'), S = { ch: cur ? cur.getAttribute('data-ch') : '' };
    var cc = el.getAttribute('data-cc') === '1';   // the second tap on the chosen card confirms it
    var inNav = !!(el.closest && el.closest('#chbar'));
    if (ds.ch != null) send('ddtv_topic_view', { ddtv_topic: ds.ch });
    else if (ds.goto != null) send('ddtv_topic_view', { ddtv_topic: ds.goto.split('/')[0], ddtv_subtopic: ds.goto });
    else if (ds.pn != null) { if (S.ch) send('ddtv_topic_view', { ddtv_topic: S.ch, ddtv_subtopic: S.ch + '/' + ds.pn }); else send('ddtv_guidance_use', { ddtv_guidance: ds.pn }); }
    else if (ds.bag != null || ds.checkout != null) send('ddtv_purchase_handoff', { ddtv_action: ds.checkout != null ? 'checkout_tap' : 'bag_tap' });   // a hand-off to Ecwid's own button, not a conversion
    else if (ds.go != null) { if (STEP[+ds.go] === 'review') send('ddtv_review_view', { ddtv_surface: 'tv' }); if (!inNav && S.ch) send('ddtv_context_link', { ddtv_topic: S.ch, ddtv_option_group: STEP[+ds.go] || ds.go }); else send('ddtv_topic_view', { ddtv_topic: 'step', ddtv_subtopic: STEP[+ds.go] || ds.go }); }
    else if (ds.fconfirm != null || ds.confirm != null) choice(ds.confirm || 'firmness', 'confirm');
    else if (ds.firm != null) choice('firmness', cc ? 'confirm' : 'pick');
    else if (ds.finish != null) choice('finish', cc ? 'confirm' : 'pick');
    else if (ds.depth != null || ds.cover != null || ds.size != null) choice(ds.depth != null ? 'depth' : ds.cover != null ? 'cover' : 'size', cc ? 'confirm' : 'pick');
    else if (ds.view != null) send('ddtv_path_switch', { ddtv_path: ds.view });
    else if (ds.mgz != null) send('ddtv_media_engagement', { ddtv_media: 'gallery', ddtv_topic: S.ch || '' });
    else if (ds.playfull != null) send('ddtv_media_engagement', { ddtv_media: 'film', ddtv_milestone: 'start', ddtv_topic: S.ch || 'discover' });
  }
})(window, document);
