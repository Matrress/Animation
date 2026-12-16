/* Revision 19.4: Owner Review V3 for Botanic Dual Plush (16 December 2026), targeted amendments to the internal Explore TV.
   Source of record: the owner's PDF "Botanic Dual Plush Owner Review V3" (13 pages). Rules taken from it, followed literally:
   - start from the current implementation (Revision 19.3, applied by content-r192.mjs before this file runs);
   - only the routes the review names are touched; every other route, card, picture, film, link and route key stays as it is;
   - the number of detail cards of a route never changes (proposed subparagraphs are mapped into the existing cards);
   - RESTORE and MERGE are additive: the facts of the current text are kept, the restored or added idea is woven in;
   - TARGETED EDIT changes only the named idea (each removal the review authorises is listed in `removed`);
   - no numeric weight thresholds, no new reversal instructions, no universal-comfort or no-error promises;
   - route 29 (Support / How Support Feels) is HELD: the review calls its wording a proposal to be verified against the owner's
     own words before production, so the live text stays and the proposal is reported (PROPOSED below).
   Every amendment names the exact current text it expects (`before`); if the active text differs, the build stops, so an edit can
   never land on text the owner did not review. The What to Expect section shows the shared answers (Revision 19.2): a route that
   has a twin there is mirrored to it (`mirror`). Botanic Original is not touched (its English content is locked). */

const DP = 'botanic-dual-plush';

export const AMEND = {
  [DP]: [
    { route: '01', review: 'q5', kind: 'TARGETED EDIT', section: 'Why Dual Plush?', label: 'The Concept',
      note: 'neighbouring-firmness wording replaced by engineered, closely matched firmness regulations; Mattress Firmness detail kept',
      before: { lead: 'Two neighbouring firmness levels work together.' },
      lead: 'Two closely matched, engineered **firmness** levels, selected for your body weight and proportions. The organic **latex mattress** provides support. The organic **latex topper** provides more adaptation.',
      dd: [
        { h: 'Two Functional Roles', b: 'The organic latex mattress provides the primary support regulation and carries your **weight**. The separate latex topper refines the anatomical response at the surface, giving more readily where your shoulders and hips meet it. Both are selected as one system, not as unrelated layers.' },
        { h: 'Mattress Firmness', b: 'We choose the mattress **firmness** first, in relation to your body weight and proportions. The latex topper then adds a closely matched comfort regulation, so the two firmnesses stay within a purposeful engineered mix and the support remains close.' }
      ] },

    { route: '02', review: 'q6', kind: 'TARGETED EDIT', section: 'Why Dual Plush?', label: 'Between Firmnesses',
      note: 'no longer restricted to people caught between firmnesses: more adaptation, uncertainty and proportions close to two regulations',
      before: { lead: 'If you are torn between two firmness levels' },
      title: 'Who Is Dual Plush For?',
      lead: 'Dual Plush is for people who want more adaptation, who are deciding between two **firmness** levels, or whose body proportions place them close to two firmness regulations.',
      dd: [
        { h: 'Who It Is For', b: 'You need not be exactly between two levels. You may know the support you need but prefer a more adaptive first contact, or two close **firmness** levels may both suit your build: keep how one holds your hips and gain the other\'s response at your shoulder.' },
        { h: 'How They Pair', b: 'Start with the support that suits your weight and proportions, then add a closely related **firmness** to refine comfort. In the Safe Mix, a Firm **latex mattress** under a Medium latex topper gives strong underlying resistance and a more adaptive surface, one step apart so the support stays close.' }
      ] },

    { route: '03', review: 'q7', kind: 'TARGETED EDIT', section: 'Why Dual Plush?', label: 'Combined Comfort', mirror: ['What to Expect', 'Combined Comfort'],
      note: 'precise mixing and protection of choice; topper-under-mattress described only as the approved arrangement; handling and cover limits kept',
      before: { lead: 'As you settle, the latex topper follows the curve of your body.' },
      lead: 'Combined comfort is a precise mix of two **firmness** levels. With the **latex topper** on top, the surface follows your curves over the **latex mattress**; in the approved alternative arrangement, you feel the mattress firmness directly.',
      dd: [
        { h: 'Precision in the Mix', b: 'Both levels are chosen within your body\'s support and adaptation needs: a regulated combination, not softness added to a mattress. On your side, the first movement you feel is the **latex topper** giving beneath your **shoulder**, changing shape as you shift your arm.' },
        { h: 'Two Ways to Experience Comfort', b: 'With the topper above, the **latex mattress** carries your pelvis while the **latex topper** follows the curves at your waist. With it below, the mattress is the direct sleeping surface. Keep both pieces together and follow the approved **cover**, base and handling instructions when changing the order.' }
      ] },

    { route: '04', review: 'q8', kind: 'TARGETED EDIT', section: 'Why Dual Plush?', label: 'Confidence',
      note: 'confidence through two usable comfort directions and easy management; no no-error or universal-comfort guarantee; Approved Pairs and Mix Guide kept verbatim',
      before: { lead: 'If the first surface gives more than you prefer' },
      lead: 'Choose with greater confidence. Two closely matched firmnesses give you a practical way to explore and manage your comfort, without committing to only one surface feel.',
      dd: [
        { h: 'Confidence in Your Choice', b: 'The support regulation comes first. The second **firmness** adds a further comfort direction within the engineered mix, reducing the uncertainty of choosing a mattress online. If you like one level\'s steadiness but the next level\'s first touch, compare the pair in **Firmness** Mix.' },
        { keep: true },
        { keep: true },
        { h: 'Manage Your Comfort', b: 'Use the **latex topper** on top for more adaptation, or the approved alternative with the **latex mattress** uppermost for more direct support. Compare both in your usual position and check your **cover** fitting instructions. The flexibility is designed in; no arrangement is promised to suit every body.' }
      ] },

    { route: '05', review: 'q9', kind: 'RESTORE', section: 'Why Dual Plush?', label: 'Your Weight Decides',
      note: 'firmness-regulation philosophy restored: body weight first, proportions second, preference third; not marketing labels',
      before: { lead: 'Your weight gives us a starting point for support.' },
      lead: '**Firmness** is not a marketing label for soft or hard. It is an engineering regulation based on your **weight**, your body proportions and the way your body distributes pressure.',
      dd: [
        { h: 'Your Build', b: 'Your weight establishes the starting regulation. Height, body geometry and pressure distribution refine it: two people can weigh the same and have different proportions, and a taller person may spread that **weight** over a larger area, changing how far the latex gives.' },
        { h: 'Your Preference', b: 'Comfort preference helps decide the final mix within those boundaries, rather than replacing them. Once the support suits your build, think about where you would like more give. For many sleepers the difference is easiest to feel at the shoulder.' },
        { h: 'The Pair', b: 'Support and anatomical adaptation must work together. Too little resistance can allow excessive settling; too much may feel uncomfortable at the shoulder or hip. The latex mattress provides the underlying resistance, matched with a latex topper one **firmness** level away for more room at the shoulder.' }
      ] },

    { route: '07', review: 'q11', kind: 'TARGETED EDIT', section: 'Why Dual Plush?', label: 'Adapt Your Comfort',
      note: 'airing removed as the message of the button; body adaptation, the four firmness groups and the three engineered pairs; no numbers',
      removed: 'the opening message "lift, turn and air the latex topper on its own" (the owner: remove air/airing as the message of this button)',
      before: { lead: 'With separate covers you can lift, turn and air the latex topper on its own.' },
      title: 'How Do I Adapt My Comfort?',
      lead: 'Adapt your comfort by choosing a **firmness** regulation that matches your body proportions, then using the closely matched second firmness to refine the surface response.',
      dd: [
        { h: 'Four Firmness Regulations', b: 'Soft offers lower resistance for lighter bodies. Medium balances support and adaptation. Firm provides stronger resistance for bodies that need more support. Extra Firm is the strongest support direction in the Botanic range. These are engineering groups, not subjective marketing labels.' },
        { h: 'Choose Your Mix', b: 'Light Mix: Medium **latex mattress**, Soft latex topper. Safe Mix: Firm with Medium. Power Mix: Extra Firm with Firm. Choose by weight and proportions, not softness alone. To compare surfaces, keep your usual bedding; separate **covers** let you lift each piece, a shared cover holds both.' }
      ] },

    { route: '09', review: 'q0', kind: 'RESTORE', section: 'Discover', label: 'Botanic Dual Plush',
      note: 'restored product identity: both components organic latex, selected together as one engineered system',
      before: { lead: 'Botanic Dual Plush combines an organic latex mattress for support' },
      lead: 'Botanic Dual Plush combines an organic latex mattress and a separate organic **latex topper** into one engineered sleep system: support from the mattress, more adaptation from the topper. Both use 100% natural Dunlop latex.',
      dd: [
        { h: 'One Regulated System', b: 'You sleep on two separate pieces made to work together in a closely matched **firmness** mix, not on a mattress with an unrelated accessory. The design combines anatomical adaptation with orthopaedic support, without excessive sinking.' },
        { h: 'The Construction', b: 'Each piece has seven zones, so the shoulder and pelvic areas line up through both. Your organic **latex mattress** and organic **latex topper** come as a pair, with separate covers or together inside a single shared **cover**. Choose the supported depth and mix for your body proportions.' }
      ] },

    { route: '10', review: 'q1', kind: 'MERGE', section: 'Discover', label: 'Adaptation and Support',
      note: 'current adaptation/support explanations kept; regulated-comfort principle added',
      before: { lead: 'You feel two things at once.' },
      lead: 'You feel two things at once, working together. The organic **latex mattress** provides the main bearing resistance and keeps you supported close to the surface; the organic **latex topper** adds closer anatomical adaptation.',
      dd: [
        { h: 'Adaptation', b: 'The **latex topper** yields first around the points that stand out, such as your shoulder and hip, giving closer contact along the curve between them. Its elasticity lets the surface respond promptly as you move.' },
        { h: 'Support', b: 'The latex mattress beneath carries the wider load and controls excessive settling, leaving the surface free to follow your shape. The supporting **firmness** is chosen first and the topper refines comfort within a closely matched regulation: controlled anatomical comfort, not softness at the expense of support.' }
      ] },

    { route: '14', review: 'q13', kind: 'RESTORE', section: 'Comfort', label: 'What to Expect', mirror: ['What to Expect', 'What to Expect'],
      note: 'restored What to Expect: lightness in support, closer adaptation, stable support and the appropriate mix; no universal-comfort promise',
      before: { lead: 'Expect a surface that follows your shape closely' },
      lead: 'Expect more adaptive contact at the surface, with a supportive **latex mattress** beneath. Dual Plush gives you a softer comfort direction without excessive sinking, and you should still feel free to move.',
      dd: [
        { h: 'At the Shoulder', b: 'On your side, let your **shoulder** settle into the **latex topper**. The surface gives around the shoulder and follows the curve towards your waist, and natural latex recovers promptly when you change position.' },
        { h: 'At the Pelvis', b: 'The **latex mattress** supports your pelvis and trunk, so your hips feel held while your shoulder has more give. Each mix pairs two related firmnesses: the supporting regulation first, then the topper refines the first contact. The right mix matters more than the softest surface.' }
      ] },

    { route: '16', review: 'q15', kind: 'UPDATE', section: 'Comfort', label: 'Your First Ten Days',
      note: 'ten days becomes 15 days in the button and the text (familiarisation, not a delivery or trial condition)',
      before: { lead: 'Give yourself at least ten nights' },
      newLabel: 'Your First 15 Days',
      lead: 'Give yourself at least 15 days to become familiar with the combined feel, particularly if this is your first **natural latex** mattress.',
      dd: [
        { h: 'Settling In', b: 'Use your usual pillow and bedding. Notice how your shoulders feel when you first settle, how easily you turn and how supported your hips feel in the morning. Allow time to judge your preferred comfort direction.' }
      ] },

    { route: '20', review: 'q19', kind: 'MERGE', section: 'Benefits', label: 'Two Close Firmnesses',
      note: 'current and restored close-firmness ideas kept together; Why Latex is a separate route',
      before: { lead: 'Each pairing keeps the two firmness levels one step apart.' },
      lead: 'Two closely matched **firmness** regulations make the mix precise. One step apart, the mattress keeps the **support** chosen for your build and the topper adds a related, more adaptive response at your shoulder.',
      dd: [
        { h: 'Why Two Close Firmnesses?', b: 'Firmness follows body weight, proportions and pressure distribution, so the supporting **firmness** must suit your build. If Firm is your support direction, Medium is a closely related comfort regulation; Soft may be too far from it. The next level adds give where you want closer contact.' },
        { keep: true },
        { h: 'A Choice at Home', b: 'The two pieces give you a choice of surface feel in the approved arrangement. Compare your shoulder with the latex topper above and then below the latex mattress; the pieces stay together either way. Compare without introducing an unrelated third firmness.' }
      ] },

    { route: '24', review: 'q23', kind: 'TARGETED EDIT', section: 'Benefits', label: 'Why Latex?',
      note: 'the owner\'s Why Latex message: natural origin and production, density and support, elasticity and adaptation, porous structure and ventilation',
      removed: 'the price-comparison card "Comparing Value" (the owner: no generic price-comparison diversion in this route)',
      before: { lead: 'We use natural Dunlop latex in both pieces' },
      lead: 'Natural Dunlop latex brings three qualities together in one material: high density for support, high elasticity for adaptation and an open, ventilated structure for a breathable sleep surface. Both pieces use it.',
      dd: [
        { h: 'Natural Origin', b: 'Natural latex comes from the milky sap of the rubber tree. Dunlop processing forms it into a resilient, porous latex foam. The **latex** mattress and latex topper share this plant origin; their two firmness levels give them distinct roles in the way the bed feels.' },
        { h: 'Density and Support', b: 'The dense latex structure provides a strong bearing base. Its resistance is regulated through the selected **firmness** and construction, helping your body stay supported rather than settle excessively.' },
        { h: 'Elasticity and Adaptation', b: 'The same material has a highly responsive elastic structure. It deforms around your body and recovers promptly when pressure changes. Some memory foams hold an impression after you turn; natural **latex** springs back, so you can move across the surface freely.' },
        { h: 'Ventilation', b: 'Fine connected cells and larger moulded channels let air move within both latex cores, through the supporting and the adaptive parts of the bed, helping disperse warmth and moisture. This is breathability, not artificial cooling.' }
      ] },

    { route: '28', review: 'q27', kind: 'MERGE', section: 'Support', label: 'Bearing Force',
      note: 'current Bearing Force kept; high-density support and the distinction between density, firmness and elasticity added',
      before: { lead: 'Bearing force is the resistance you feel as the latex mattress takes your weight.' },
      lead: 'Bearing force is the resistance you feel as the **latex mattress** carries your body. Its dense, resilient structure keeps you supported even where the surface adapts.',
      dd: [
        { h: 'Holding Your Body', b: 'Your pelvis and trunk place a wider load on the bed. The supporting **firmness** of the latex mattress, beneath the adaptive surface, limits how far that load settles and helps keep a stable sleeping position.' },
        { h: 'Density and Elasticity', b: 'Density is the amount of material in a given volume; it is not firmness. The chosen **firmness** regulation and geometry set how strongly the dense latex resists pressure, while its elasticity allows local adaptation and recovery as you move. The topper adds a related comfort response above.' }
      ] },

    { route: '30', review: 'q29', kind: 'MERGE', section: 'Support', label: 'Keeps You on the Surface',
      note: 'current explanation kept; density/support and adaptation without excessive sinking added',
      before: { lead: 'The latex topper follows your contours.' },
      lead: 'The **latex topper** follows your contours while the supporting **latex mattress** limits deeper settling, so you stay supported close to the surface and can turn freely.',
      dd: [
        { h: 'How You Settle', b: 'The upper surface responds first to your shoulders and hips. The dense latex underneath carries the wider body load, so you feel the support as your **weight** settles over a wider area and keep a stable position.' },
        { h: 'How You Move', b: 'Try rolling slowly from your back onto your side. The latex recovers behind you and adapts beneath the shoulder taking the load. The engineered mix adds comfort without giving up the underlying support.' }
      ] },

    { route: '31', review: 'q30', kind: 'MERGE', section: 'Support', label: 'Support + Adaptation',
      note: 'Support + Adaptation kept; the engineering relationship (density, regulation, elasticity) added without repeating route 30',
      before: { lead: 'Support makes closer adaptation possible.' },
      lead: 'Support makes closer adaptation possible. The same natural **latex** gives both bearing resistance and elastic adaptation, and the two selected firmnesses refine them into one coordinated comfort system.',
      dd: [
        { h: 'Density and Elasticity', b: 'Dense latex provides the supporting structure in both pieces. Density contributes to bearing capacity, the **firmness** regulation controls resistance, and **elasticity** lets each area deform and recover as the **pressure** changes.' },
        { h: 'How They Work Together', b: 'The latex mattress is chosen for your proportions and carries your trunk and pelvis. On your side, the latex topper yields around your **shoulder** and hip within the closely matched mix. This is why the right pairing matters more than adding more layers.' }
      ] },

    { route: '33', review: 'q36', kind: 'MERGE', section: 'Adaptation', label: 'Dual Plush Adaptation',
      note: 'current Dual Plush Adaptation with the local movement example kept; regulated adaptation added',
      before: { lead: 'Adaptation is the way the latex topper fits around you' },
      lead: 'Dual Plush adaptation is a more responsive contact with your own proportions. The **latex topper** fits first at your **shoulders** and **hips**, then along the curves between, while the mattress keeps the support regulation beneath.',
      dd: [
        { h: 'First Contact', b: 'Move one **shoulder** slightly forwards. The latex topper responds at that point, even when the rest of your body stays still. Its elastic recovery lets the surface follow changing pressure.' },
        { h: 'How Far You Settle', b: 'The supporting **latex mattress** regulates how deep that movement goes, so contact stays close without losing support. The topper refines contact; the mattress keeps the bearing role. Two closely matched regulations are more precise than an arbitrary mix of soft and firm.' }
      ] },

    { route: '36', review: 'q39', kind: 'MERGE', section: 'Adaptation', label: 'Support + Adaptation',
      note: 'movement detail kept; how both parts work as a system restored',
      before: { lead: 'Every time you turn, the latex topper reshapes the surface' },
      lead: 'Support and adaptation keep working together every time you move. The **latex topper** reshapes the surface to the changing contact while the **latex mattress** continues to carry the broader load.',
      dd: [
        { h: 'The Area You Leave', b: 'As your shoulder lifts, the latex beneath it recovers promptly. The impression you made begins to disappear straight away.' },
        { h: 'The Area You Move Onto', b: 'The opposite **shoulder** now needs room. Both pieces respond to the new pressure: more adaptation at the surface, regulated resistance beneath. The two firmnesses are selected together for your body, not as unrelated layers, for responsive comfort and stable support as you move.' }
      ] }
  ]
};

/* route 29: held (not built), shown to the owner as the proposal the review asks to be verified against his own words */
export const PROPOSED = {
  [DP]: [
    { route: '29', review: 'q28', kind: 'MERGE (held)', section: 'Support', label: 'How Support Feels', mirror: ['What to Expect', 'How Support Feels'],
      lead: 'You should feel held close to the surface, with room for your **shoulders** and **hips** to settle comfortably.',
      dd: [
        { h: 'What You Feel', b: 'Lie on your side with your usual pillow. Your hip should be able to settle while your waist still feels supported; the right regulation balances stable support with anatomical contact.\n**How the Latex Responds**\nAs you turn, the load moves across both pieces. The area you leave recovers and the new contact points respond. Too much softness may reduce support; too much resistance may feel uncomfortable. The closely matched mix refines that balance.' }
      ] }
  ]
};

const plain = (s) => String(s || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();

/* applied after content-r192 (Revision 19.2) on the book of one model; returns the route-level record of every change */
export function applyAmendments(key, book) {
  const list = process.env.R194_OFF ? [] : (AMEND[key] || []);   /* R194_OFF=1: the baseline build, for the before/after check */
  const rep = { routes: [], held: (PROPOSED[key] || []).map((p) => p.route + ' ' + p.section + ' / ' + p.label) };
  const one = (section, label) => {
    const t = book.topics.find((x) => x.title === section);
    const hits = t ? t.questions.filter((q) => q.label === label) : [];
    if (hits.length !== 1) throw new Error('Revision 19.4: ' + section + ' / ' + label + ' matches ' + hits.length + ' screens');
    return hits[0];
  };
  const snap = (q) => ({ label: q.label, title: q.title, lead: q.lead, dd: (q.dd || []).map((d) => ({ h: d.h, b: d.b })) });
  list.forEach((A) => {
    const q = one(A.section, A.label);
    if (!plain(q.lead).startsWith(plain(A.before.lead))) throw new Error('Revision 19.4: route ' + A.route + ' (' + A.section + ' / ' + A.label + ') is not the reviewed text: ' + plain(q.lead).slice(0, 80));
    if ((q.dd || []).length !== A.dd.length) throw new Error('Revision 19.4: route ' + A.route + ' has ' + (q.dd || []).length + ' cards, the amendment ' + A.dd.length);
    const before = snap(q);
    const targets = [q];
    if (A.mirror) {
      const w = one(A.mirror[0], A.mirror[1]);
      if (plain(w.lead) !== plain(q.lead) || w.dd.length !== q.dd.length) throw new Error('Revision 19.4: the twin ' + A.mirror.join(' / ') + ' is not the shared answer of route ' + A.route);
      targets.push(w);
    }
    targets.forEach((x) => {
      if (A.newLabel) x.label = A.newLabel;
      if (A.title) x.title = A.title;
      x.lead = A.lead;
      A.dd.forEach((d, i) => { if (!d.keep) { x.dd[i].h = d.h; x.dd[i].b = d.b; } });
    });
    rep.routes.push({ route: A.route, review: A.review, kind: A.kind, screen: A.section + ' / ' + A.label, mirror: A.mirror ? A.mirror.join(' / ') : null,
      note: A.note, removed: A.removed || null, before, after: snap(q) });
  });
  return rep;
}
