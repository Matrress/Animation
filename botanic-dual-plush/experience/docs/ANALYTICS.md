# Analytics proposal

Implemented in `src/analytics.js` and appended to the bundle. It is **off by default**: no new script, no new vendor and no consent change.

## When something is sent

An event goes to `window.dataLayer` only when **both** of these are true:

1. The owner switches it on with `window.__ddtvAnalytics = true` in the approved site code. This is a separate approval; the bundle never sets it.
2. The visitor has accepted analytics in Ecwid's own consent banner (`Ecwid.getTrackingConsent()`).

Otherwise each event is kept in memory only (`window.__ddtvEvents`, the last 200), so it can be tested. Validated: after a full five-choice flow plus Add to Bag, `dataLayer` held no `ddtv_*` event.

## What is never sent

- Body measurements, health information, names, e-mail addresses or free text. No Dual Plush view asks for a measurement.
- **The value of a choice.** `ddtv_selection_change` carries the option group (size, depth, firmness, cover, finish: Covers has two stages, fabric and Cover Finish) and the action (pick or confirm), not the size, mix or fabric chosen. This follows the package's analytics direction (08 §03).
- Bag, checkout or purchase events. Ecwid's own `add_to_cart`, `begin_checkout` and `purchase` stay the only conversion events, so nothing is counted twice.

Every event carries `ddtv_model` (`botanic-dual-plush`) and `ddtv_version` (the build version). Values are cut to 80 characters, and one tap makes one event (repeats within 800 ms are dropped). The listener is wrapped, so an analytics fault never blocks browsing or buying.

## Event dictionary (the package's proposed map)

| Event | Trigger | Allowed parameters | Consent |
|---|---|---|---|
| `ddtv_open` | The TV was built on the page | `ddtv_surface` = `tv` | analytics |
| `ddtv_topic_view` | An Explore topic (WHY DUAL PLUSH? = `why`), a part of one, a cross-link, or a Select & Buy step opened from the navigation | `ddtv_topic`, `ddtv_subtopic` (e.g. `why/compare`, `step`/`finish`) | analytics |
| `ddtv_context_link` | A "Your selection" button inside an Explore part that leads to a step | `ddtv_topic`, `ddtv_option_group` | analytics |
| `ddtv_guidance_use` | A guidance part opened while choosing (e.g. How the mix works) | `ddtv_guidance` (part key) | analytics |
| `ddtv_media_engagement` | Mini-gallery opened, or full-screen film started | `ddtv_media` (gallery or film), `ddtv_milestone` (`start`), `ddtv_topic` | analytics |
| `ddtv_selection_change` | A choice picked or confirmed | `ddtv_option_group`, `ddtv_action` | analytics |
| `ddtv_configuration_complete` | All five options chosen; once for each distinct configuration | `ddtv_status` = `complete` | analytics |
| `ddtv_path_switch` | TV ↔ traditional view | `ddtv_path` | analytics |
| `ddtv_review_view` | The Review opened (Revision 01) | `ddtv_surface` | analytics |
| `ddtv_purchase_handoff` | Add to Bag or Go to Checkout tapped on the TV or the phone (Revision 01). A hand-off to Ecwid's own button, **not** a conversion: Ecwid's `add_to_cart` stays the only bag event | `ddtv_action` (`bag_tap`, `checkout_tap`), `ddtv_surface` | analytics |

**Phone layer (Revision 01).** The phone sends the same names with `ddtv_surface` = `phone`: `ddtv_open`, `ddtv_selection_change`, `ddtv_topic_view` (step), `ddtv_path_switch`, `ddtv_purchase_handoff`. It has the same switch and consent gate, and no body data: the phone asks for no weight or height.

Mapping to existing tracking: none of these names exists in the site's current `dataLayer`. The commerce funnel continues on Ecwid's own events, unchanged.

## Test report (live test page, 5 December 2026; re-run for Revision 01)

| Case | Result |
|---|---|
| Analytics off (default), full flow + Add to Bag | 0 `ddtv_*` in `dataLayer`; 19 events buffered locally |
| Switched on, consent not given (`DECLINED`, banner pending) | 0 sent |
| Consent changed to `ACCEPTED` | Sent (`ddtv_topic_view` why/combined) |
| Consent changed back to `DECLINED` | No further event sent |
| Configuration complete | One `ddtv_configuration_complete` after the fifth confirm |
| Native add-to-cart | Ecwid's own; the TV sends no bag event |

Scripts: `test/bag.cjs`, `test/consent.cjs`. Gap: GA4 or GTM access was not available, so the downstream mapping of `dataLayer` to GA4 is the owner's step once switched on.

## Suggested reports, once switched on

- WHY DUAL PLUSH? reach: TV sessions with `ddtv_topic_view` topic `why`, and which subtopics are read.
- Guidance to configuration: `ddtv_guidance_use` / `ddtv_context_link` → `ddtv_configuration_complete` → Ecwid `add_to_cart`, in consented aggregate data only (an association, not a cause).
