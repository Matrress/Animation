/* Orthopaedic Coconut Coir, Revision 09 (20 Dec 2026): the content revision of the owner's brief
   (Orthopaedic_Coconut_TV_Master_Content_Architecture.pdf, Extra_Firm_Deck_Effect.pdf, orthopaedic-coconut-firmness.html,
   Orthopaedic-Explore-Affinity.svg). Applied by build-ortho.mjs after the Revision 08 corrections, on top of the owner's Revision 08
   content, so every change of Revision 09 is listed here and in the log the build prints (the before/after map of the review package).
   Rules of the brief kept here:
     * the two faces are named "Coconut Deck Side" and "Extra Firm Safe Side", everywhere the customer reads;
     * one direct answer, then a short explanation, then optional depth;
     * the 25% of the Deck Side and the ILD / density figures are development values: never shown as measured. The scale is
       qualitative (C.firmness.values stays null until Martin confirms supplier values: see source/r09/firmness-reference.json);
     * no pain, spinal-alignment, cooling or durability claims; "Safe" names the gentler face and is not a safety rating;
     * the latex is named "100% Organic Dunlop Latex" / "organic Dunlop latex", the one term of every Divine DunlopDreams model
       (Martin, 19 Dec 2026); it names the latex component, not the whole mattress. The seven zones are shown without saying
       they work on both faces (to be confirmed);
     * What to Expect is sensory only: weight and the softer alternatives move to Is It for Me? and Guidance. */

const Q = (t, q, tab = 'qa') => ({ k: 'q', t, q, tab });
const FIRM = { k: 'firm' };

/* the two names, in every string the customer reads (titles, leads, answers, alt texts, labels) */
const TERMS = [
  [/\bOriginal Firm Side\b/g, 'Coconut Deck Side'], [/\bFlipped Safe Side\b/g, 'Extra Firm Safe Side'],
  [/\bthe original Firm Side\b/g, 'the Coconut Deck Side'], [/\bFirm Side face\b/g, 'Coconut Deck Side'], [/\bSafe Side face\b/g, 'Safe Side'],
  [/\boriginal Firm Side\b/g, 'Coconut Deck Side'], [/\bflipped Safe Side\b/g, 'Extra Firm Safe Side'],
  [/\bFirm Side\b/g, 'Coconut Deck Side'], [/(?<!Extra Firm )\bSafe Side\b/g, 'Extra Firm Safe Side'],
];
/* the latex, named as on every model (Martin, 19 Dec 2026) */
const LATEX = [
  [/100% Natural Latex/g, '100% Organic Dunlop Latex'], [/\bNatural Dunlop latex\b/g, 'Organic Dunlop latex'], [/\bnatural Dunlop latex\b/g, 'organic Dunlop latex'],
  [/\bNatural latex\b/g, 'Organic Dunlop latex'], [/\bnatural latex\b/g, 'organic Dunlop latex'],
];
const SKIP = new Set(['src', 'img', 'thumb', 'poster', 'file', 'url', 'id', 'clip', 'k', 'role', 'tab', 'bandPhoto', 'selPhoto']);

export function rev09(C) {
  const log = [];
  const put = (o, k, v, where) => { const was = o[k]; if (JSON.stringify(was) === JSON.stringify(v)) return; log.push(`${where}: ${JSON.stringify(was)} -> ${JSON.stringify(v)}`); o[k] = v; };
  /* 1. terminology */
  let n = 0;
  const walk = (o) => {
    if (Array.isArray(o)) return o.forEach((v, i) => { if (typeof v === 'string') { const s = term(v); if (s !== v) { o[i] = s; n++; } } else walk(v); });
    if (!o || typeof o !== 'object') return;
    for (const [k, v] of Object.entries(o)) {
      if (typeof v === 'string') { if (!SKIP.has(k)) { const s = term(v); if (s !== v) { o[k] = s; n++; } } } else walk(v);
    }
  };
  const term = (s) => TERMS.reduce((a, [re, to]) => a.replace(re, to), s);
  walk(C);
  log.push(`terminology: ${n} strings now name the Coconut Deck Side and the Extra Firm Safe Side`);

  /* 2. the Overview (the owner's Explore design, Orthopaedic-Explore-Affinity.svg) */
  const H = C.home;
  put(H, 'text', '**Coconut coir** reinforces the latex for a very **firm**, deck-like feel. For those who want **strong orthopaedic support** and for sleepers **over 115 kg**.', 'home.text');
  put(H, 'heroPhoto', 'hero09', 'home.heroPhoto');
  put(H, 'heroAlt', 'Cutaway of the Latex Mattress: cover, organic Dunlop latex and two sections of coconut coir', 'home.heroAlt');
  /* the words on the hero photograph, live text at the places of the design (frame units, relative to the photograph at 500, 97) */
  put(H, 'heroLabels', [
    { t: 'Cover', x: 359, y: 88, s: 15 }, { t: '100% Organic Dunlop Latex', x: 358, y: 153, s: 11, c: 1 }, { t: 'Coconut Coir', x: 357, y: 190, s: 15, light: 1 },
    { t: '100% Organic Dunlop Latex', x: 358, y: 236, s: 13, c: 2 }, { t: 'Coconut Coir', x: 362, y: 271, s: 15, light: 1 },
    { t: '100% Organic Dunlop Latex', x: 362, y: 298, s: 13.5, c: 3 }, { t: 'Cover', x: 362, y: 350, s: 18 }], 'home.heroLabels');
  const band = [
    { text: 'Coconut Coir', sub: 'Natural reinforcement', html: 'Coconut Coir', to: Q(2, 0) },
    { text: 'Inside the Core', html: 'Inside the Core', to: { k: 'study', i: 0 } },
    { text: 'Custom Made to Order', html: '<span class="lime">Custom</span> Made to Order', to: { k: 'step', role: 'size' } },
    { text: 'Buy Direct from the Manufacturer', html: '<span class="lime">Buy Direct</span> from the Manufacturer', to: Q(9, 1) }];
  put(H, 'band', band, 'home.band');
  const T = H.tabs;
  Object.assign(T[0], { title: 'A firm surface with a little give', body: 'Feel the **elastic touch of latex** first. Just 4 cm below it, five layers of coconut fibre limit how far you sink.',
    imgLabel: 'Inside the Core', imgTo: { k: 'study', i: 0 }, explore: { text: 'Explore Comfort', to: Q(5, 0) }, depth: Q(5, 0, 'dd') });
  T[0].img.alt = 'Coconut Deck Side of the 17, 20 and 25 cm constructions';
  Object.assign(T[1], { title: 'Turn it over for controlled adaptation', body: 'The **Extra Firm Safe Side** places 6, 9 or 8 cm of Extra Firm latex above the nearest coir. A little more give, still **Extra Firm**.',
    imgLabel: 'Compare Both Faces', imgTo: { k: 'study', i: 1 }, explore: { text: 'Explore Adaptation', to: Q(5, 1) }, depth: Q(5, 1, 'dd') });
  T[1].img.alt = 'Extra Firm Safe Side of the 17, 20 and 25 cm constructions';
  Object.assign(T[2], { title: 'Structural support from coconut coir', body: 'Five coir sheets in 17 and 20 cm; eight, in two sections, in 25 cm. The coir **limits deeper compression**; the latex keeps the surface elastic.',
    imgLabel: 'Compare Both Faces', imgTo: { k: 'study', i: 1 }, explore: { text: 'Explore Support', to: Q(2, 0) }, depth: Q(2, 1, 'dd') });
  /* the additional menu of the start screen: the firmness guide in the Overview, a fourth tab */
  T.push({ name: 'Firmness', title: 'Two levels of Extra Firm support', scale: true,
    body: '**Extra Firm Safe Side** for controlled adaptation; **Coconut Deck Side** for the Deck Effect. One natural orthopaedic solution.',
    imgLabel: 'Open the Firmness Guide', imgTo: FIRM, explore: { text: 'Compare the Two Sides', to: Q(5, 0) }, depth: FIRM });
  log.push('home.tabs: Comfort / Adaptation / Support rewritten to the Explore design; fourth tab "Firmness" (the firmness guide on the start screen)');

  /* 3. Discover (identity) */
  const t0 = C.topics[0];
  Object.assign(t0.qs[0], { title: 'What makes this Latex Mattress Extra Firm?', label: 'What makes it Extra Firm?',
    lead: 'A **Latex Mattress engineered for high-resistance support**, made with 100% organic Dunlop latex. Coconut coir reinforces the structure; Extra Firm latex keeps **controlled adaptation**.',
    row: [{ text: 'Firmness Guide', to: FIRM }, { text: 'Compare Both Faces', to: { k: 'study', i: 1 } }],
    dd: [{ h: 'What makes it Extra Firm?', b: 'Two materials work together. **Extra Firm Dunlop latex** resists indentation and recovers as you move. **Coconut coir** sheets inside the core limit how far you sink. Both faces of the Latex Mattress are Extra Firm and can be used.' },
      { h: 'Two usable faces', b: 'The **Coconut Deck Side** has 4 cm of latex above the first coir section: the more direct feel. The **Extra Firm Safe Side** has 6, 9 or 8 cm above the nearest coir, depending on depth: controlled adaptation.' }] });
  Object.assign(t0.qs[1], { title: 'What is deck-like comfort?', label: 'Deck-like comfort',
    lead: 'The **Deck Effect**: coir close to the surface limits deeper compression sooner, so you lie **on** the mattress rather than in it.',
    row: [{ text: 'Firmness Guide', to: FIRM }, { text: 'Is It for Me?', to: { k: 'fit' } }],
    dd: [{ h: 'Deck-like comfort', b: 'On the **Coconut Deck Side** only 4 cm of Extra Firm latex lies above five coir sheets. The surface stays elastic, then meets a flat, reinforced platform. Prefer a little more give? Turn the mattress over to the **Extra Firm Safe Side**. Neither face is soft or medium.' }] });

  /* 4. Extra Firm: the firmness scale, the Deck Effect, the philosophy, who it is for (the brief: "Extra Firm owns the firmness scale") */
  const t1 = C.topics[1], fig0 = t1.qs[0].fig;
  t1.guide = 'Firmness Guide';   /* a button beside the topic's name, to the firmness guide */
  t1.qs = [
    { title: 'What does Extra Firm mean?', label: 'What Extra Firm means', fig: { scale: true, w: fig0.w, h: fig0.h }, figAlt: 'Illustrative firmness scale from Soft to the Coconut Deck Side',
      lead: '**Extra Firm describes resistance to indentation.** The latex pushes back strongly, so the body settles less deeply than on a soft, medium or firm mattress.',
      row: [{ text: 'Open the Firmness Guide', to: FIRM }, { text: 'Compare Both Faces', to: { k: 'study', i: 1 } }],
      dd: [{ h: 'Resistance, not hardness', b: 'Extra Firm latex is still elastic: it yields a little under pressure and recovers when you move. What changes is how much force it takes to press into it. Here, that resistance is the starting point of both faces.' },
        { h: 'Two levels in one mattress', b: 'The **Extra Firm Safe Side** is high-resistance latex with controlled adaptation. The **Coconut Deck Side** adds a more direct structural response, because the reinforcement sits closer to you. Both are Extra Firm.' }] },
    { title: 'What is the Deck Effect?', label: 'The Deck Effect', fig: { src: 'owner-firm', w: 550, h: 232, labels: [], links: [] }, figAlt: 'Coconut Deck Side: 4 cm of Extra Firm latex above five coir sheets in every depth',
      lead: 'On the **Coconut Deck Side**, coconut coir sits just 4 cm below the surface and **limits deeper compression sooner**: a flatter, more stable platform.',
      row: [{ text: 'Open the Firmness Guide', to: FIRM }, { text: 'Coconut Deck Side', to: Q(5, 0) }],
      dd: [{ h: 'How it works', b: 'The latex surface takes your first contact. Below it, five sheets of coconut fibre form a reinforced layer. The closer that layer is to you, the sooner its resistance is felt: that is the Deck Effect.' },
        { h: 'Shown, not measured', b: 'The firmness guide shows the additional structural resistance of the Coconut Deck Side as an illustration. It is a design aim; comparative compression tests of both faces will come before any figure is published.' }] },
    { title: 'Why Extra Firm?', label: 'The Extra Firm philosophy', fig: { scale: true, w: fig0.w, h: fig0.h }, figAlt: 'Illustrative firmness scale: two levels of Extra Firm support',
      lead: '**Structural Support. Controlled Adaptation. Deck Effect.** Two levels of Extra Firm support. One natural orthopaedic solution.',
      row: [{ text: 'Open the Firmness Guide', to: FIRM }, { text: 'Is It for Me?', to: { k: 'fit' } }],
      dd: [{ h: 'Structural Support', b: 'Coconut coir reinforces the latex core. It keeps the mattress even and limits how far heavier parts of the body sink.' },
        { h: 'Controlled Adaptation', b: 'Natural Dunlop latex follows your shape a little and recovers as you move, so very firm support never feels dead or rigid.' },
        { h: 'Deck Effect', b: 'Turn the Coconut Deck Side up for the most direct support, or the Extra Firm Safe Side for a gentler start. One mattress, two levels, both Extra Firm.' }] },
    { title: 'Who is it made for?', label: 'Who it is for', fig: { src: '10', w: fig0.w, h: fig0.h, labels: [], links: [] }, figAlt: 'Inside the latex and coir core',
      lead: 'For people who want **very strong, direct support**, for **strong and heavier builds**, and as a guide for sleepers **over 115 kg**.',
      row: [{ text: 'Is It for Me?', to: { k: 'fit' } }, { text: 'Personal Guidance', to: Q(11, 1) }],
      dd: [{ h: 'Who it is for', b: 'It suits sleepers who prefer to lie on a firm, even surface, people with a strong or heavier frame, and sleepers over 115 kg. Weight is a guide: height, body shape, sleeping position and your current mattress matter too.' }] }];
  log.push('topics[1] Extra Firm: four questions (What Extra Firm means, The Deck Effect, The Extra Firm philosophy, Who it is for), each linked to the firmness guide');

  /* 5. Two Sides (reversal and functional choice) */
  const t5 = C.topics[5];
  Object.assign(t5.qs[0], { title: 'Coconut Deck Side', label: 'Coconut Deck Side', figAlt: 'Coconut Deck Side | Deck Comfort',
    lead: '**Coconut Deck Side | Deck Comfort.** 4 cm of Extra Firm Dunlop latex above the first five coir sheets, at every height: the more direct, higher-resistance feel.' });
  t5.qs[0].dd[0] = { h: 'Coconut Deck Side | Deck Comfort', b: 'The latex surface stays responsive; the coir close beneath it limits deeper compression sooner. Choose this face if you prefer to sleep on, rather than in, the mattress.' };
  Object.assign(t5.qs[1], { title: 'Extra Firm Safe Side', label: 'Extra Firm Safe Side', figAlt: 'Extra Firm Safe Side | Controlled Adaptation',
    lead: '**Extra Firm Safe Side | Controlled Adaptation.** Turn the Latex Mattress over for 6, 9 or 8 cm of Extra Firm latex above the nearest coir section.' });
  t5.qs[1].dd[0] = { h: 'Extra Firm Safe Side | Controlled Adaptation', b: 'The gentler start when the Coconut Deck Side feels too direct. Turn the mattress over with help. The core and its coir stay the same; only the latex above the coir changes. "Safe" names this face; it is not a safety rating.' };

  /* 6. What to Expect: the sleeping experience only */
  const t7 = C.topics[7];
  Object.assign(t7.qs[0], { title: 'What will I feel first?', label: 'First contact',
    lead: 'First the **elastic touch of latex**, then a firm, even platform beneath it. You lie **on** the mattress rather than in it.',
    row: [{ text: 'Compare Both Faces', to: { k: 'study', i: 1 } }, { text: 'Firmness Guide', to: FIRM }],
    dd: [{ h: 'First contact', b: 'On the **Coconut Deck Side** the surface feels flatter and more direct. On the **Extra Firm Safe Side** the shoulders and hips settle a little more before the coir is felt. Both faces stay Extra Firm.' }] });
  Object.assign(t7.qs[1], { title: 'How do I choose a face?', label: 'Choosing a face', fig: Object.assign({}, t7.qs[1].fig, { src: 'owner-both' }), figAlt: 'Both faces of the three heights',
    lead: 'Start on the face that matches the feel you prefer. Turning the mattress over changes the **surface feel**, not the firmness category.',
    row: [{ text: 'Two Sides', to: Q(5, 0) }, { text: 'Is It for Me?', to: { k: 'fit' } }],
    dd: [{ h: 'Choosing a face', b: 'Prefer a flat, direct surface? Start on the Coconut Deck Side. Prefer a little more give at the shoulder? Start on the Extra Firm Safe Side. Give a face a few nights before you decide, and turn the mattress over with help.' }] });
  log.push('topics[7] What to Expect: sensory only; weight and softer alternatives moved to Guidance (topics[11] q2, q3) and Is It for Me?');

  /* 7. Guidance: decision and alternatives (moved from What to Expect) */
  const t11 = C.topics[11];
  t11.qs.push(
    { title: 'Is it for me if I weigh over 115 kg?', label: 'Over 115 kg', fig: { src: '10', w: 524, h: 232, labels: [], links: [] }, figAlt: 'Inside the core',
      lead: 'Yes, it was designed with sleepers **over 115 kg** in mind. Use the weight as a **guide**, not a rule.',
      row: [{ text: 'Is It for Me?', to: { k: 'fit' } }, { text: 'Firmness Guide', to: FIRM }],
      dd: [{ h: 'Over 115 kg', b: 'Consider your height, body shape, sleeping position and current mattress too. If the Coconut Deck Side feels too direct, the Extra Firm Safe Side is the alternative within the same mattress. For two sleepers, consider both profiles.' }] },
    { title: 'What if I prefer a softer feel?', label: 'A softer alternative', fig: { src: 'macro', w: 524, h: 232, labels: [], links: [] }, figAlt: 'Latex and coconut coir',
      lead: 'First try the **Extra Firm Safe Side**. For substantially softer comfort, compare **Botanic Dual Plush** or **Bio Comfort**.',
      row: [{ text: 'Botanic Dual Plush', to: { k: 'external', url: 'https://divinedunlop.com/products/botanic-dual-plush-100-organic-latex-mattress-organic-latex-topper' } },
        { text: 'Bio Comfort', to: { k: 'external', url: 'https://divinedunlop.com/products/bio-comfort-100-organic-latex-mattress-innovation-cloud-comfort' } }],
      dd: [{ h: 'A softer alternative', b: 'Neither face of this Orthopaedic Latex Mattress is a soft or medium option. If you prefer a softer, more enveloping feel, Botanic Dual Plush and Bio Comfort are made for it. Both open in a new tab.' }] });

  /* 8. Is It for Me? (personal suitability) */
  Object.assign(C.fit, { kicker: 'WHO IT IS FOR', title: 'Is It for Me?', items: [
    { h: 'You want very strong, direct support', b: 'Start on the **Coconut Deck Side**: coir close to the surface gives a flat, deck-like platform.' },
    { h: 'You have a strong or heavier build', b: 'Broad shoulders, an athletic or heavier frame: the reinforced core **resists sinking**.' },
    { h: 'You weigh over 115 kg', b: 'A **guide**, not a rule: height, body shape, sleeping position and your current mattress count too.' },
    { h: 'You prefer a softer feel', b: 'Start on the **Extra Firm Safe Side**. For substantially softer comfort, compare **Botanic Dual Plush** or **Bio Comfort**.' }],
    how: { text: 'Open the Firmness Guide', to: FIRM }, choose: { text: 'Choose Size', to: { k: 'step', role: 'size' } } });

  /* 9. smaller places */
  put(C.stepPages.depth, 'text', 'Coconut Deck Side for deck comfort, Extra Firm Safe Side for controlled adaptation. Compare 17, 20 and 25 cm before choosing.', 'depth step');
  put(C.studies[1], 'alt', 'Three mattress heights, each with its Coconut Deck Side and Extra Firm Safe Side', 'studies[1].alt');
  C.studies[1].items.forEach((it) => { it.h = it.h.replace(/Firm \/ Safe|Coconut Deck \/ Safe/, 'Deck / Safe'); });
  C.studies[0].cta = { text: 'Open the Firmness Guide', to: FIRM };

  /* 10. the firmness guide: the owner's firmness page, developed for the television, the Classic View and the standalone page */
  C.firmness = {
    kicker: 'THE EXTRA FIRM PHILOSOPHY', title: 'Firmness & Deck Effect', tagline: 'Structural Support. Controlled Adaptation. Deck Effect.',
    intro: 'Two levels of Extra Firm support within one Latex Mattress. **Natural Dunlop latex** resists indentation and adapts in a controlled way; **coconut coir** positioned close to the surface adds structural resistance on the Coconut Deck Side.',
    scale: [
      { key: 'soft', name: 'Soft', w: 35.714, tone: 1, ref: 1 }, { key: 'medium', name: 'Medium', w: 50, tone: 2, ref: 1 }, { key: 'firm', name: 'Firm', w: 64.286, tone: 3, ref: 1 },
      { key: 'safe', name: 'Extra Firm Safe Side', w: 76.786, tone: 4, note: 'High-resistance natural latex with controlled body adaptation.' },
      { key: 'deck', name: 'Coconut Deck Side', w: 76.786, deck: 19.196, tone: 4, note: 'Extra Firm latex plus additional structural resistance from coconut coir.' }],
    legend: ['Natural Dunlop latex support', 'Additional Deck Effect (illustrative)'],
    scaleNote: 'An illustrative scale. Soft, Medium and Firm are shown for comparison: this Latex Mattress is Extra Firm on both faces. The brown extension is conceptual and is not a measured value.',
    principles: [
      { h: 'Structural Support', b: 'Coconut coir reinforces the latex core and limits how far the body sinks.' },
      { h: 'Controlled Adaptation', b: 'Extra Firm Dunlop latex still yields a little and recovers as you move.' },
      { h: 'Deck Effect', b: 'Coir close to the surface meets you sooner: a flatter, more stable platform.' }],
    faces: [
      { name: 'Extra Firm Safe Side', sub: 'Controlled adaptation', b: '6, 9 or 8 cm of Extra Firm latex above the nearest coir. The gentler start, still Extra Firm.', to: Q(5, 1) },
      { name: 'Coconut Deck Side', sub: 'Deck comfort', b: '4 cm of Extra Firm latex above five coir sheets at every height. The more direct, higher-resistance feel.', to: Q(5, 0) }],
    who: { h: 'Made for', items: ['Very strong, direct support', 'Strong and heavier builds', 'Sleepers over 115 kg, as a guide'] },
    close: 'Two levels of Extra Firm support. One natural orthopaedic solution.',
    buttons: [{ text: 'Is It for Me?', to: { k: 'fit' } }, { text: 'Compare Both Faces', to: { k: 'study', i: 1 } }, { text: 'Choose Size', to: { k: 'step', role: 'size' } }],
    values: null };
  log.push('firmness: the firmness guide (scale, three principles, two faces, who it is for); reference values withheld until confirmed');
  /* last: the latex term, over every string written above too */
  let m = 0;
  const lx = (s) => LATEX.reduce((a, [re, to]) => a.replace(re, to), s);
  const walkL = (o) => {
    if (Array.isArray(o)) return o.forEach((v, i) => { if (typeof v === 'string') { const s = lx(v); if (s !== v) { o[i] = s; m++; } } else walkL(v); });
    if (!o || typeof o !== 'object') return;
    for (const [k, v] of Object.entries(o)) {
      if (typeof v === 'string') { if (!SKIP.has(k)) { const s = lx(v); if (s !== v) { o[k] = s; m++; } } } else walkL(v);
    }
  };
  walkL(C);
  log.push(`latex: ${m} strings now name 100% Organic Dunlop Latex / organic Dunlop latex`);
  return log;
}

/* Revision 09 words that must not reach the customer (added to the Revision 08 list) */
export const FORBIDDEN09 = [/\bFirm Side\b/, /(?<!Extra Firm )Safe Side/, /Original Firm|Flipped Safe/, /\bILD\b/, /\+\s?25\s?%/, /spinal|spine|alignment|pain relief|relieves? pain|cooling|guarantee/i, /\d+\s?kg\/m/, /natural (Dunlop )?latex/i];
