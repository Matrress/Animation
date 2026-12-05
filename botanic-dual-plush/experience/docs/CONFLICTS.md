# Unresolved engineering conflicts

The brief says: *do not invent engineering values or silently resolve conflicting specifications.* Each item below was found during implementation. In every case the TV publishes **only** the one source that is not in dispute: the native Ecwid option text of product 881185369. Where nothing is undisputed, the TV publishes nothing. Each item needs an owner decision before the value can appear.

| # | Topic | What conflicts | What the TV does now | Decision needed |
|---|---|---|---|---|
| C1 | **Body-weight ranges for the three mixes** | Product page: < 60 / 60–95 / 95+ kg. General information: < 70 / 70–95 / > 95 kg. Native Firmness option: Power Mix "recommended for persons over 120 kg (18.9 st)". | No weight ranges anywhere. Power Mix quotes the native note, marked "As stated in the shop". Every mix screen says "Not sure? Contact us before you order". | One approved table of weight ranges per mix, if any. |
| C2 | **Phone TV** | The Original phone bundle chooses firmness from body weight and height (`DDFirmnessCore` kg bands). Moving it to Dual Plush needs C1. It would also collect body measurements, which the brief keeps out of analytics. | Phones (short side < 600 px) get the traditional web view: the full description and the five native options. The pointer's `data-ddtv-phone` is empty. | Resolve C1, then decide whether the phone may ask for weight at all. |
| C3 | **23 cm depth composition** | Legacy material: 16 cm mattress + 7 cm topper. Native Depth option: 18 cm + 5 cm. | Native text only (18 + 5, 20 + 8). | Confirm the native compositions are current. |
| C4 | **Gallery images with weight ranges in them** | A016, A040, A041 and A042 carry kg ranges in the picture (see C1). | Not used. | Re-export without figures, or confirm the ranges. |
| C5 | **Wording in the Cover Finish images A034/A035** | The side panels say "two mattresses inside one shared cover" and "individually regulated mattresses / shared topper". That is legacy wording, not one mattress plus one topper. | Used, because they are the only Cover Finish visuals; all TV text uses the native wording. | Re-export the two panels with "mattress and topper". |
| C6 | **Claims inherited from Botanic Original** | Certifications, Siemens testing, 20–25-year lifespan, hygiene claims. They were verified for the Original's latex, not confirmed for Dual Plush. | Kept in the inherited chapters (Certifications, Hypoallergenic, Benefits) as Original wording. | Confirm they apply to Dual Plush, or name what to remove. |
| C7 | **7-zone calibration by kg** | The Original's zone notes give kg calibration. | Removed; zones are described without figures. | Supply Dual Plush calibration if it differs. |
| C8 | **Warranty conditions** | The Original's conditions (2 cm compression / 12 % of height) are tied to the Original's heights. | Removed; "15-Year Warranty" stays. | Approved Dual Plush warranty conditions. |
| C9 | **Cover thickness** | The Original's "the cover adds 2 cm to the height" is not confirmed for two covers or one shared cover. | Removed. | Confirm per Cover Finish. |
| C10 | **Full film A002** | The full Dual Plush film exists only as a YouTube video. | "Watch full screen" plays the hosted A001 film, so no third-party player is embedded. | Host A002 as mp4 under `/videos/` to replace it. |

## Other observations (no decision needed for the test)

- The test product's base price is £0. Prices come only from the option modifiers (size £800–£1,939, +£200 depth, +£88 Power Mix, +£77 Cashmere), so "£0" shows until a size is chosen. The commercial product may differ.
- The site's Packlink script throws `Uncaught (in promise)` on every product page, including with `?ddtv=off`. It is not caused by the TV.
- After Add to Bag, Ecwid opens the cart page itself (a store setting), so the TV's own checkout face is not reached on this store.
