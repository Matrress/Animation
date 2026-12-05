/* BOTANIC DUAL PLUSH — the content of the Experience TV.
   Derived from the Botanic Original DATA (the shared natural-latex chapters) plus the Dual Plush project package
   (00 Core Strategy, 01 Legacy Content, 03 Media Catalogue, 04 Cover Finish, 06 Dynamic Experience, Explore / Custom Made v4).
   British English, concise. Nothing here sets a price: Ecwid's own options and price are the commercial source of truth.
   Values that the package marks as conflicting (legacy weight ranges, the 16 + 7 cm split) are NOT published here;
   see docs/CONFLICTS.md. Depth compositions are quoted from the live native option text only. */

const EC = 'https://d2j6dbq0eux0bg.cloudfront.net/images/100333285/products/775209252/';
const MD = 'https://media.divinedunlop.com/';

/* ---------- media (hosted URLs from 03 Media Catalogue, each checked: HTTP 200, inspected) ---------- */
export const MEDIA = {
  main: { id: 'A094', url: 'https://d2j6dbq0eux0bg.cloudfront.net/images/100333285/products/881185369/6491425919.webp', w: 2732, h: 2048 },
  A003: { url: MD + 'latex-mattresses/botanic-dual-plush/botanic-dual-plush-main-horizontal-side-view.webp.WEBP', w: 1443, h: 465 },
  A013: { url: EC + '5235627483.webp', w: 2732, h: 2048 },
  A014: { url: EC + '5493930631.webp', w: 2732, h: 2048 },
  A015: { url: EC + '5235748424.webp', w: 2732, h: 2048 },
  A017: { url: EC + '5738697278.webp', w: 2732, h: 2048 },
  A018: { url: EC + '5495187132.webp', w: 2732, h: 2048 },
  A019: { url: EC + '5782714742.webp', w: 2732, h: 2048 },
  A020: { url: EC + '5235729158.webp', w: 2732, h: 2048 },
  A021: { url: EC + '5493929365.webp', w: 3225, h: 2009 },
  A022: { url: EC + '5509645957.webp', w: 2732, h: 2048 },
  A023: { url: EC + '5509700186.webp', w: 2732, h: 2048 },
  A024: { url: EC + '4989829654.webp', w: 2732, h: 2048 },
  A027: { url: EC + '5492308066.webp', w: 1600, h: 1200 },
  A028: { url: EC + '5509630665.webp', w: 1536, h: 1024 },
  A029: { url: EC + '5235633954.webp', w: 2732, h: 2048 },
  A031: { url: EC + '5726401600.webp', w: 2732, h: 2048 },
  A032: { url: EC + '5493924408.webp', w: 2732, h: 2048 },
  A033: { url: EC + '4915853603.webp', w: 2732, h: 2048 },
  A034: { url: EC + '5704942100.webp', w: 2732, h: 2048 },
  A035: { url: EC + '5704921970.webp', w: 2732, h: 2048 },
  A043: { url: EC + '5235870680.webp', w: 2732, h: 2048 },
  A044: { url: EC + '5646247471.webp', w: 2732, h: 2048 }
};
export const VIDEOS = {
  discover: MD + 'videos/botanic-dual-plush-main-loop.mp4',                 // A001, Dual Plush
  discoverFull: MD + 'videos/botanic-dual-plush-main-loop.mp4',            // A001: the hosted Dual Plush film (A002 exists only as a YouTube video; not embedded, no third-party player)
  benefits: MD + 'videos/natural-latex-milk-to-foam-origin.mp4',            // A007 shared
  adaptation: MD + 'videos/natural-latex-elasticity-adjustable-bed.mp4',    // A004 shared
  zones: MD + 'videos/natural-latex-7-zone-spinal-alignment.mp4',           // A005 shared
  ventilation: MD + 'videos/natural-latex-airflow-ventilation-channels.mp4',// A006 shared
  certs: MD + 'videos/natural-latex-durability-pressure-test.mp4'           // A008 shared
};

const g = (key, id, label, alt, also) => ({ key, also: also || [], url: MEDIA[id].url, alt, label, cut: false, w: MEDIA[id].w, h: MEDIA[id].h, src: id });
/* the mini-gallery: a part wins over its topic (mgFor). Dual Plush pictures first, shared engineering pictures second. */
export const GALLERY = [
  g('discover', 'A027', 'In the room', 'Botanic Dual Plush mattress and topper on a platform by a lake at sunset'),
  g('discover/custommade', 'A013', 'Custom made', 'Botanic Dual Plush: two combined firmnesses, support and comfort in one conception'),
  g('why', 'A015', 'Two firmnesses, one system', 'Exploded view: natural latex topper as the comfort layer, natural latex mattress as the support layer', ['why/freedom']),
  g('why/between', 'A013', 'Between firmnesses', 'Botanic Dual Plush: two combined firmnesses in one system'),
  g('why/combined', 'A021', 'Combined comfort', 'The comfort plush latex topper above the base support latex mattress', ['comfort/expect']),
  g('why/confidence', 'A019', 'Confidence', 'Hands lifting the topper from the mattress: the two components of one comfort system'),
  g('why/precision', 'A020', 'Precision', 'Controlled softness: the topper and mattress shown as two separate layers'),
  g('why/adapt', 'A018', 'Adapt your comfort', 'Botanic Dual Plush on a bed frame, topper on the mattress'),
  g('why/compare', 'A032', 'Botanic or Dual Plush?', 'Botanic Dual Plush mattress with topper'),
  g('comfort', 'A014', 'Surface comfort', 'A hand pressing the quilted cover of the Dual Plush topper'),
  g('benefits', 'A031', 'Natural latex', 'Natural latex foam with ventilation channels and its advantages'),
  g('support', 'A024', 'Pressure distribution', 'Seven body zones and pressure distribution on natural latex'),
  g('zones', 'A028', '7 zones', 'Spinal alignment across seven zones on natural latex'),
  g('adaptation', 'A022', 'Adaptation', 'Natural latex topper layer, perforated for airflow'),
  g('adaptation/adjustable', 'A029', 'Adjustable beds', 'Natural latex flexing for adjustable beds'),
  g('ventilation', 'A017', 'Breathable', 'Natural latex with vertical ventilation channels'),
  g('hygiene', 'A023', 'Clean sleep', 'Natural latex topper with open-cell structure'),
  g('certs', 'A033', 'Standards', 'Certification and management-system logos shown on the product page'),
  g('delivery', 'A003', 'Made to order', 'Botanic Dual Plush in a bedroom, side view'),
  g('firmness', 'A020', 'Firmness mix', 'Mattress and topper: two related firmnesses', ['firmness/choose']),
  g('height', 'A044', 'Depth 23 cm', 'Dual Plush at a total depth of 23 cm', ['height/heights']),
  g('height/sizes', 'A032', 'Your size', 'Botanic Dual Plush mattress and topper'),
  g('covers/finish', 'A035', 'Cover Finish', 'Option 1, recommended: mattress and topper each in its own cover', ['covers/finishwhy']),
  g('covers', 'A015', 'Covers', 'The topper and the mattress of Botanic Dual Plush')
];

/* ---------- selection data (from the native Ecwid options; keys must match the host binding) ---------- */
export const MIXES = [   // order = native FIRMNESS option order
  { i: 0, key: 'Medium + Soft', mix: 'Light Mix', mattress: 'Medium', topper: 'Soft', mod: 0, native: 'medium-soft',
    desc: 'A lighter comfort direction with more surface Adaptation: a Medium support mattress with a Soft comfort topper.' },
  { i: 1, key: 'Firm + Medium', mix: 'Safe Mix', mattress: 'Firm', topper: 'Medium', mod: 0, native: 'firm-medium',
    desc: 'Balanced Support with a more adaptive comfort surface: a Firm support mattress with a Medium comfort topper.' },
  { i: 2, key: 'Extra Firm + Firm', mix: 'Power Mix', mattress: 'Extra Firm', topper: 'Firm', mod: 88, native: 'xfirm-firm',
    desc: 'A stronger load-bearing base with controlled surface comfort: an Extra Firm support mattress with a Firm comfort topper.' }
];
export const FINISHES = [   // order = native COVER FINISH option order
  { i: 0, key: 'separate', name: 'Separate Covers', short: 'Separate Covers', tag: 'Recommended construction', mod: 0, img: MEDIA.A035.url,
    body: 'The mattress and the topper each have their own cover. The topper sits on the mattress and is held in place with elastic straps. Each component stays breathable and easy to handle, and the two keep their separate functions.' },
  { i: 1, key: 'shared', name: 'One Shared Cover', short: 'One Shared Cover', tag: 'Alternative preference', mod: 0, img: MEDIA.A034.url,
    body: 'The mattress and the topper are placed together inside one cover. You see and handle one unified piece. Choose it if you prefer a single, uniform finish.' }
];
export const FINISH_NOTE = 'Both finishes are the same price in the shop. Changing the finish keeps every other choice.';

/* ---------- the WHY DUAL PLUSH? chapter: seven views, each Need → Principle → Solution → Benefit → Selection ---------- */
const P = (t) => ({ k: 'p', t });
const five = (need, principle, solution, benefit, sel) => [
  { h: 'Your need', blocks: [P(need)] },
  { h: 'The engineering principle', blocks: [P(principle)] },
  { h: 'Our solution', blocks: [P(solution)] },
  { h: 'What you gain', blocks: [P(benefit)] },
  { h: 'Your selection', blocks: [P(sel[0])], go: sel[1], goLabel: sel[2] }
];
/* step indices of the Dual Plush order: 0 Size, 1 Depth, 2 Firmness, 3 Covers, 4 Cover Finish, 5 Review */
export const WHY = {
  id: 'why', label: 'WHY DUAL PLUSH?', sig: true,
  head: { title: 'Why Dual Plush?', sub: 'Two firmnesses. One intelligent system.' },
  panels: [
    { id: 'between', kind: 'read', label: 'Between Firmnesses', title: 'When You Are Between Two Firmness Levels', groups: five(
      'You sit on the border between two firmness levels, or two neighbouring feels both seem right.',
      'Your body weight and proportions set the regulation. Close to a boundary, the neighbouring level is often the natural partner.',
      'Dual Plush combines two related firmnesses in one system: a support mattress and a separate comfort topper.',
      'You no longer have to reject one level. You choose an approved combination of both.',
      ['Compare the three approved mixes in Firmness.', 2, 'Choose your firmness mix'])
    },
    { id: 'combined', kind: 'read', label: 'Combined Comfort', title: 'Structural Support Meets Surface Comfort', groups: five(
      'You want real Support underneath and a softer, more adaptive feel on top.',
      'Two firmnesses, two functions. The mattress bears the load and keeps you aligned; the topper refines the contact surface.',
      'A natural Dunlop latex support mattress with a separate natural latex comfort topper, selected together as one sleep system.',
      'Support and comfort arrive together, without the deep sinking of memory foam.',
      ['Your depth decides how much comfort material sits in the system.', 1, 'Choose your depth'])
    },
    { id: 'confidence', kind: 'read', label: 'Confidence in Your Choice', title: 'More Confidence. Less Uncertainty.', groups: five(
      'Online, it is hard to be sure which single firmness will feel right.',
      'A choice between two separate feels carries more risk than a regulated combination of two neighbouring levels.',
      'Each mix pairs a regulated support level with a closely related comfort level, so the choice is narrower and clearer.',
      'More room to adapt and more confidence in your decision. A mix does not guarantee comfort for everyone, and we do not claim it does.',
      ['Start with your size; every other choice follows in order.', 0, 'Start choosing'])
    },
    { id: 'freedom', kind: 'read', label: 'Regulated Personal Freedom', title: 'Your Body Defines The Regulation. Your Preference Refines The Comfort.', groups: five(
      'You want freedom of choice, but not a guess.',
      'At least one of the two firmnesses must follow your applicable firmness regulation. The other is the approved neighbouring level.',
      'Only approved pairs are offered: no free mixing of Soft, Medium, Firm and Extra Firm.',
      'Personal preference refines the regulation; it does not replace it.',
      ['Choose within the three approved pairs.', 2, 'Choose your firmness mix'])
    },
    { id: 'precision', kind: 'read', label: 'Precision Before Layer Count', title: 'Precision Before Layer Count', groups: five(
      'You may assume that more layers and more firmnesses mean a better mattress.',
      'Correct body regulation depends on how well the components work together, not on how many there are.',
      'Dual Plush uses two functional components with two closely related firmnesses, and no extra layer added only to lengthen the list.',
      'A concentrated, precise system: every layer has a function for your body. This is the design rationale of Dual Plush, not a claim about every other product.',
      ['See how the two components are built at each depth.', 1, 'Choose your depth'])
    },
    { id: 'adapt', kind: 'read', label: 'Adapt Your Comfort', title: 'More Freedom Beyond The First Choice', groups: five(
      'Your comfort needs may change over time.',
      'A mattress and a separate topper are two components, not one fused block.',
      'The separate construction lets the system be discussed and maintained component by component. Separate Covers keep each component in its own cover.',
      'More flexibility after you buy. Using the mattress on its own is offered only where the construction and the regulation allow it: ask us first.',
      ['Separate Covers is the recommended construction.', 4, 'Choose your Cover Finish'])
    },
    { id: 'compare', kind: 'read', label: 'Botanic or Dual Plush?', title: 'Two Concepts. Find Yours.', groups: [
      { h: 'Botanic Original', blocks: [P('One regulated firmness. Support and Adaptation from a single natural latex mattress, chosen by your body weight.')] },
      { h: 'Botanic Dual Plush', blocks: [P('Two complementary firmnesses. Support and personal comfort from a mattress and a separate topper; at least one firmness follows your regulation.')] },
      { h: 'How to decide', blocks: [P('Choose Original if one regulated level suits you. Choose Dual Plush if you are between two levels or want more surface comfort. Neither is ranked above the other.')], go: 0, goLabel: 'Configure your Dual Plush' }
    ] }
  ]
};

/* ---------- Discover ---------- */
export const DISCOVER_PANELS = [
  { id: 'intro', kind: 'hero', label: 'Botanic Dual Plush', groups: [] },
  { id: 'custommade', kind: 'custom', label: 'Custom Made', title: 'Custom Made', groups: [] },
  { id: 'glance', kind: 'facts', label: 'At a glance', groups: [] },
  { id: 'promise', kind: 'read', label: 'Our promise', title: 'What We Promise, And What We Do Not', groups: [
    { h: 'What we promise', blocks: [P('A natural Dunlop latex mattress and topper, made to order to your confirmed size, depth, firmness mix, cover and cover finish.'), P('Clear guidance: your body sets the regulation, your preference refines the comfort.')] },
    { h: 'What we do not promise', blocks: [P('We do not promise universal comfort, medical safety or a guaranteed feel because the construction is dual. "Safe Mix" is the name of a combination, not a medical guarantee.')] },
    { h: 'If you are unsure', blocks: [P('Ask us before you order. We would rather help you choose correctly than sell you a guess.')] }
  ] }
];
export const HERO = {
  eyebrow: '100% Natural Dunlop Latex · Mattress + Topper · 20 Days Delivery',
  headline: 'Regulated Support. Personal Comfort. Freedom of Choice.',
  intro: 'A natural Dunlop latex support mattress paired with a separate natural latex comfort topper, engineered as one regulated sleep system. The mattress holds anatomical-orthopaedic Support; the topper adds surface comfort and Adaptation. Your firmness mix starts from your body weight and proportions.',
  note: 'Not sure between Botanic Original and Dual Plush? Open WHY DUAL PLUSH? and compare the two concepts.'
};
export const HERO_BOLD = ['natural Dunlop latex support mattress', 'separate natural latex comfort topper', 'one regulated sleep system', 'body weight and proportions'];
export const FACTS = [
  { l: 'System', v: 'Mattress + separate latex topper', pills: [] },
  { l: 'Depth', v: '23 / 28 cm', pills: [] },
  { l: 'Firmness mix', v: '', pills: ['Medium + Soft', 'Firm + Medium', 'Extra Firm + Firm'] },
  { l: 'Covers', v: '', pills: ['Cotton', 'Cotton & Wool', 'Aloe Vera', 'Cashmere'] },
  { l: 'Cover Finish', v: '', pills: ['Separate Covers', 'One Shared Cover'] },
  { l: 'Delivery', v: '20 Days · Custom Made to Order', pills: [] }
];
export const FEATURES = ['100% Natural Dunlop Latex', 'Mattress + Topper System', 'Custom Made to Order', '20 Days Delivery', '15-Year Warranty', '2 Latex Pillows Included'];
export const CUSTOM = {
  tag1: '1,056 possibilities. Precision made simple.',
  tag2: 'For us, customisation is the definition of luxury.',
  lead: 'Every Botanic Dual Plush is made to order from five confirmed choices. The number of options is reassurance and precision, not complexity.',
  factors: [['Sizes', 'size'], ['Depths', 'depth'], ['Firmness mixes', 'firmness'], ['Cover fabrics', 'cover'], ['Cover finishes', 'finish']],
  note: 'Counted from the shop\'s own purchasable options. Sizes outside the list are made on request: contact us.'
};

/* ---------- Select & Buy knowledge ---------- */
export const FIRMNESS_PANELS = [
  { id: 'choose', kind: 'step', step: 'firmness', groups: [] },
  { id: 'mixlogic', kind: 'read', label: 'How the mix works', title: 'Weight First, Proportions Second, Preference Third', groups: [
    { h: null, blocks: [P('The mix is not chosen by preference alone. It starts from body weight, then body proportions, then sleeping style and comfort preference.'), P('Softness helps only when the support base is correct. If the base is too soft for the body, the topper cannot repair the loss of balance. This is why Dual Plush always combines a stable support mattress with a softer comfort topper.')] }
  ] },
  { id: 'related', kind: 'read', label: 'Two related firmnesses', title: 'Why Two Closely Related Firmnesses Work', groups: [
    { h: null, blocks: [P('The most effective mix uses firmness levels close to the regulation your body needs. When Firm is your main regulation, the logical comfort mix is Firm with Medium: Firm remains the stable base, Medium adds controlled Adaptation.'), P('A level far from your support requirement adds no useful function to the system.')] }
  ] },
  { id: 'regulation', kind: 'read', label: 'Firmness is regulation', title: 'Firmness Is Not Hardness. It Is Body Regulation.', groups: [
    { h: null, blocks: [P('Support gives the body a stable bearing base. Adaptation gives pressure relief and body response. Real comfort needs both.'), P('Too soft for your weight, and the body deforms the structure. Too firm, and pressure builds on shoulders, hips and joints.')] },
    { h: 'Not sure which mix?', blocks: [P('Our specialists confirm the applicable regulation with you before production. Contact us with your body weight and height.')] }
  ] }
];
export const HEIGHT_PANELS = [
  { id: 'sizes', kind: 'step', step: 'size', groups: [] },
  { id: 'heights', kind: 'step', step: 'depth', groups: [] },
  { id: 'why', kind: 'read', label: 'Why depth matters', title: 'How Depth Changes The Comfort Experience', groups: [
    { h: null, blocks: [P('Both depths are the same regulated mattress-and-topper system. The deeper system holds more natural latex, for a deeper comfort profile.'), P('Each depth\'s composition is shown as the shop lists it in the Depth option.')] }
  ] }
];
export const COVERS_EXTRA = [
  { id: 'finish', kind: 'step', step: 'finish', groups: [] },
  { id: 'finishwhy', kind: 'read', label: 'One cover or two?', title: 'One Cover Or Two?', groups: [
    { h: 'Separate Covers — recommended', blocks: [P('The mattress and the topper each have their own cover. The topper sits on the mattress, secured with elastic straps. This keeps the two functions distinct and each component breathable.')] },
    { h: 'One Shared Cover — alternative', blocks: [P('Both components are placed inside one cover for a single, uniform piece. Choose it if you prefer that finish.')] },
    { h: 'Price', blocks: [P('Both finishes carry no extra charge in the shop. Changing the finish keeps your size, depth, firmness mix and fabric.')], go: 4, goLabel: 'Choose your Cover Finish' }
  ] }
];

export const TERMS_BOLD = ['Dual Plush', 'Natural Latex', 'natural latex', 'Support', 'Adaptation', 'support mattress', 'comfort topper', 'Separate Covers', 'regulation', 'pressure relief', 'ventilation', 'airflow', 'Custom Made'];
export const IGNITION = {
  name: 'DUAL PLUSH',
  facts: [['Material', '100% Natural Latex'], ['System', 'Mattress + Topper']],
  pillars: [['Explore', 'Why Dual Plush, topic by topic'], ['Select & Buy', 'Five choices, then one button'], ['Custom', '1,056 possibilities, made to order']],
  tagline: 'Regulated Support. Personal Comfort. Freedom of Choice.',
  sub: 'One custom presentation module: it explores, it selects and it customises.'
};
export const REVIEW_FACTS = ['Custom Made to Order', '20 Days Delivery', '15-Year Warranty', '2 Latex Pillows Included'];
export const PRODUCT = { name: 'Botanic Dual Plush – Organic Latex Mattress + Latex Topper', short: 'Botanic Dual Plush',
  intro: 'A natural Dunlop latex support mattress with a separate natural latex comfort topper, engineered as one regulated sleep system.' };
export const COVER_SUB = 'Four natural fabrics. Every cover is zip-off and washable at 40°C. Your Cover Finish is chosen in the next step.';
export const DEPTH_SUB = 'Two depths of the same regulated system. The deeper one holds more natural latex for a deeper comfort profile.';
export const FIRM_SUB = 'Three approved mixes. Your body weight and proportions set the regulation; your preference refines the comfort.';
