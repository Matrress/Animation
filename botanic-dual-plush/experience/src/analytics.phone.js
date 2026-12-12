/* Botanic Dual Plush phone: the same ANALYTICS PROPOSAL as the television (docs/ANALYTICS.md), OFF by default.
   Sent only with window.__ddtvAnalytics === true AND the visitor's analytics consent in Ecwid's own banner; never body data,
   never the value of a choice, never a bag, checkout or purchase event (Ecwid's own stay the only conversions). */
(function (w, d) {
  'use strict';
  if (w.__ddtvAP) return; w.__ddtvAP = 1;
  var Q = w.__ddtvEvents = w.__ddtvEvents || [];
  function consent() { try { var c = w.Ecwid && w.Ecwid.getTrackingConsent && w.Ecwid.getTrackingConsent(); return !!(c && /ACCEPTED|ANALYTICS/i.test(String(c.userResponse || ''))); } catch (e) { return false; } }
  function send(name, p) { try { var o = { event: name, ddtv_model: 'botanic-dual-plush', ddtv_version: '__DPVER__', ddtv_surface: 'phone' }; for (var k in p) if (p[k] != null) o[k] = String(p[k]).slice(0, 80);
    Q.push(o); if (Q.length > 200) Q.shift(); if (w.__ddtvAnalytics === true && consent()) (w.dataLayer = w.dataLayer || []).push(o); } catch (e) {} }
  d.addEventListener('click', function (e) { try {
    var t = e.target.closest && e.target.closest('[data-act]'); if (!t || !t.closest('#cfg, #cfg-cta')) return; var a = t.getAttribute('data-act');
    if (a === 'open') send('ddtv_open', {});
    else if (a === 'pick') send('ddtv_selection_change', { ddtv_option_group: t.getAttribute('data-role'), ddtv_action: 'pick' });
    else if (a === 'go') send('ddtv_topic_view', { ddtv_topic: 'step', ddtv_subtopic: t.getAttribute('data-step') });
    else if (a === 'native') send('ddtv_path_switch', { ddtv_path: 'std' });
    else if (a === 'next' && /Add to|Checkout/.test(t.textContent)) send('ddtv_purchase_handoff', { ddtv_action: /Checkout/.test(t.textContent) ? 'checkout_tap' : 'bag_tap' });
  } catch (x) {} }, true);
})(window, document);
