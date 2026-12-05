/* BOTANIC DUAL PLUSH — the content of the Experience TV.
   Derived from the Botanic Original DATA (the shared natural-latex chapters) plus the Dual Plush project package
   (00 Core Strategy, 01 Legacy Content, 03 Media Catalogue, 04 Cover Finish, 06 Dynamic Experience, Explore / Custom Made v4).
   British English, concise. Nothing here sets a price: Ecwid's own options and price are the commercial source of truth.
   Revision 01 (owner decisions C1-C10, docs/REGISTER.md): the three mixes carry recommended weight ranges (under 60 / 60-95 / 95+ kg),
   23 cm = 18 + 5 and 28 cm = 20 + 8, the Botanic certificates, warranty (15 years, 50-day trial, 20-25 years lifespan) and 7-zone ideology
   apply. The legacy 16 + 7 split is dropped everywhere. */

const EC = 'https://d2j6dbq0eux0bg.cloudfront.net/images/100333285/products/775209252/';
const MD = 'https://media.divinedunlop.com/';

/* ---------- media (hosted URLs from 03 Media Catalogue, each checked: HTTP 200, inspected) ---------- */
export const MEDIA = {
  /* new adapted resource (WP06): a cut-out of the Dual Plush front picture (owner gallery IMG_6544), published through the DDTV media publisher */
  CUT: { id: 'CUT1', url: MD + 'ddtv/dual-plush-front-cutout-193c61c3d8e4c28a4def.webp', w: 1100, h: 381, local: 'assets/dual-plush-front-cutout.webp' },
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
  quality: MD + 'videos/natural-latex-durability-pressure-test.mp4'         // A008 shared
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
  g('quality', 'A033', 'Standards', 'Certification and management-system logos shown on the product page', ['quality/bodies']),
  g('delivery', 'A003', 'Made to order', 'Botanic Dual Plush in a bedroom, side view')
];

/* ---------- selection data (from the native Ecwid options; keys must match the host binding) ---------- */
export const MIXES = [   // order = native FIRMNESS option order. C1: composition first; the ranges are recommendations, not limits
  { i: 0, key: 'Medium + Soft', mix: 'Light Mix', mattress: 'Medium', topper: 'Soft', mod: 0, native: 'medium-soft', range: 'Recommended under 60 kg', rangeSt: 'under 9.4 st',
    desc: 'A Medium support mattress under a Soft comfort topper: the most adaptive surface of the three, for lighter bodies.' },
  { i: 1, key: 'Firm + Medium', mix: 'Safe Mix', mattress: 'Firm', topper: 'Medium', mod: 0, native: 'firm-medium', range: 'Recommended 60–95 kg', rangeSt: '9.4–15 st',
    desc: 'A Firm support mattress under a Medium comfort topper: stable bearing with a controlled, adaptive surface.' },
  { i: 2, key: 'Extra Firm + Firm', mix: 'Power Mix', mattress: 'Extra Firm', topper: 'Firm', mod: 88, native: 'xfirm-firm', range: 'Recommended 95 kg and over', rangeSt: '15 st and over',
    desc: 'An Extra Firm support mattress under a Firm comfort topper: the strongest load-bearing base with a firm, responsive surface.' }
];
export const RANGE_NOTE = 'Recommended ranges, not limits. Your body weight sets the starting point; your proportions and your comfort preference refine it.';
/* C3: the two depths as approved; the build checks them against the shop's own Depth option text */
export const DEPTHS = [{ cm: 23, mat: 18, top: 5 }, { cm: 28, mat: 20, top: 8 }];
export const FINISHES = [   // order = native COVER FINISH option order; drawn as on-palette schemes (C5: no legacy 'two mattresses' panels)
  { i: 0, key: 'separate', name: 'Separate Covers', short: 'Separate Covers', tag: 'Recommended construction', mod: 0, img: '',   // A035 not shown: legacy wording (C5); the view draws the scheme
    body: 'The mattress and the topper each have their own cover. The topper sits on the mattress and is held in place with elastic straps. Each component stays breathable and easy to handle, and the two keep their separate functions.' },
  { i: 1, key: 'shared', name: 'One Shared Cover', short: 'One Shared Cover', tag: 'Alternative preference', mod: 0, img: '',   // A034 not shown: legacy wording (C5)
    body: 'The mattress and the topper are placed together inside one cover. You see and handle one unified piece. Choose it if you prefer a single, uniform finish.' }
];
export const FINISH_NOTE = 'Both finishes keep the two firmnesses and cost the same in the shop. Changing the finish keeps every other choice.';

const P = (t) => ({ k: 'p', t });
/* ---------- the WHY DUAL PLUSH? chapter (Revision 01): seven views, each its own composition.
   Every view follows the chain Need → Principle → Solution → Benefit → Selection, and carries its own visual (art):
   a firmness scale, a cross-section, the approved pairs, the regulation flow, a precision comparison, a photograph, a two-concept comparison. ---------- */
const W = (id, label, title, sub, art, need, principle, solution, benefit, sel) => ({ id, kind: 'why', label, title, sub, art, need, principle, solution, benefit, sel: { t: sel[0], go: sel[1], label: sel[2] } });
export const WHY = {
  id: 'why', label: 'WHY DUAL PLUSH?', sig: true,
  head: { title: 'Why Dual Plush?', sub: 'Two firmnesses. One intelligent system.' },
  panels: [
    W('between', 'Between Firmnesses', 'When You Sit Between Two Firmness Levels', 'Why choose between two when you can combine both?', 'scale',
      'Your body sits close to the boundary between two firmness levels, and both feel almost right.',
      'Your body weight and proportions set the regulation. Near a boundary, the neighbouring level is the natural partner, not a compromise.',
      'Dual Plush pairs the two neighbouring levels: the firmer one becomes the support mattress, the softer one the comfort topper.',
      'You stop rejecting one of two good answers. You sleep on a regulated combination of both.',
      ['Compare the three approved mixes.', 2, 'Choose your firmness mix']),
    W('combined', 'Combined Comfort', 'Structural Support Meets Surface Comfort', 'Two firmnesses. Two functions. One sleep system.', 'layers',
      'You want a body that is carried correctly underneath, and a surface that feels soft and responsive on top.',
      'Support and comfort are two different jobs. A stable base keeps the spine aligned; an elastic surface relieves pressure at the contact points.',
      'A natural Dunlop latex support mattress for anatomical Support, and a separate natural latex topper for adaptive comfort, engineered as one system.',
      'Support and softness arrive together, without the deep sinking and heat of memory foam.',
      ['Your depth decides how much comfort latex sits above the support.', 1, 'Choose your depth']),
    W('confidence', 'Confidence', 'More Confidence. Less Uncertainty.', 'Approved combinations give you more room to adapt.', 'pairs',
      'Online, it is hard to know which single firmness will feel right on the first night.',
      'Two neighbouring levels working together cover a wider comfort window than one level alone, while the support stays regulated.',
      'Only three approved pairs are offered, each built from levels that sit next to each other. No random mixing, no guesswork.',
      'A narrower, clearer decision with more room to adapt. We do not promise a perfect feel for everyone, and we tell you so.',
      ['Start with your size; every other choice follows in order.', 0, 'Start your configuration']),
    W('freedom', 'Regulated Freedom', 'Your Body Defines The Regulation. Your Preference Refines The Comfort.', 'Freedom of choice, within engineering.', 'flow',
      'You want freedom to choose, but you do not want a guess.',
      'At least one of the two firmnesses must follow your applicable regulation. The other is the approved neighbouring level.',
      'Each mix carries a recommended weight range as its starting point; your proportions and your preference refine it within the approved pairs.',
      'Personal preference becomes a precise engineering regulation, not a replacement for one.',
      ['Choose within the three approved pairs.', 2, 'Choose your firmness mix']),
    W('precision', 'Precision', 'Precision Before Layer Count', 'Quality or quantity? For body regulation, precision wins.', 'precision',
      'It is easy to assume that more layers and more firmnesses make a better mattress.',
      'Correct regulation depends on how well the components work together, not on how many there are. Every layer must have a function.',
      'Dual Plush uses exactly two functional components with two closely related firmnesses, and nothing added only to lengthen a list.',
      'A concentrated, precise system: every centimetre of latex works for your body.',
      ['See how the two components are built at each depth.', 1, 'Choose your depth']),
    W('adapt', 'Adapt Your Comfort', 'More Freedom Beyond The First Choice', 'Two components, two covers, one system.', 'photo',
      'Your comfort needs may change over the years.',
      'A mattress and a separate topper are two components, not one fused block.',
      'With Separate Covers, each component keeps its own cover: the topper lifts off for airing, turning and care, and the two keep their separate functions.',
      'More ventilation, easier handling and more freedom after you buy. Any change of use is agreed with us first, so the regulation stays correct.',
      ['Separate Covers is the recommended construction.', 3, 'Choose your covers']),
    W('compare', 'Botanic or Dual Plush?', 'Two Concepts. Find Yours.', 'Two complementary concepts. Neither is ranked above the other.', 'compare',
      'You are deciding between Botanic Original and Botanic Dual Plush.',
      'Botanic Original regulates one firmness for your body. Dual Plush regulates the support and adds a closely related comfort level above it.',
      'Choose Original if one regulated level suits you. Choose Dual Plush if you sit between two levels or want more surface comfort.',
      'The same natural Dunlop latex, the same certificates and warranty: the difference is the comfort architecture.',
      ['Configure your Dual Plush.', 0, 'Start your configuration'])
  ]
};

/* ---------- Discover: the two pillars carry equal weight ---------- */
export const PILLARS = [
  { k: 'Natural Product', t: '100% natural Dunlop latex', d: 'Both components, the support mattress and the comfort topper, are made from certified natural Dunlop latex, produced in Europe under independent control. Natural elasticity, open-cell ventilation, a clean sleep climate.', go: 'quality/origin', gl: 'Origin & manufacturing' },
  { k: 'Custom Made', t: '1,056 possibilities, made to order', d: 'Size, depth, firmness mix, cover fabric and cover finish are confirmed by you before production begins. Personal preferences and individual demands, transformed into custom-made engineering regulations.', go: 'discover/custommade', gl: 'Custom Made' }
];
export const DISCOVER_PANELS = [
  { id: 'intro', kind: 'hero', label: 'Botanic Dual Plush', groups: [] },
  { id: 'pillars', kind: 'pillars', label: 'Two Pillars', title: 'Natural Product. Custom Made.', groups: [] },
  { id: 'custommade', kind: 'custom', label: 'Custom Made', title: 'Custom Made', groups: [] },
  { id: 'glance', kind: 'facts', label: 'At a glance', groups: [] },
  { id: 'promise', kind: 'read', label: 'Our promise', title: 'What We Promise, And What We Do Not', groups: [
    { h: 'What we promise', blocks: [P('A natural Dunlop latex mattress and topper, made to order to your confirmed size, depth, firmness mix and covers.'), P('Clear guidance: your body sets the regulation, your preference refines the comfort.')] },
    { h: 'What we do not promise', blocks: [P('We do not promise universal comfort or a medical outcome. "Safe Mix" is the name of a combination, not a medical guarantee.')] },
    { h: 'If you are unsure', blocks: [P('Ask us before you order. We would rather help you choose correctly than sell you a guess.')] }
  ] }
];
export const HERO = {
  eyebrow: '100% Natural Dunlop Latex · Mattress + Topper · 20 Days Delivery',
  headline: 'Regulated Support. Personal Comfort. Freedom of Choice.',
  intro: 'A natural Dunlop latex support mattress paired with a separate natural latex comfort topper, engineered as one regulated sleep system. The mattress holds anatomical Support; the topper adds adaptive comfort. Two firmnesses, chosen together from your body weight, your proportions and your preference.',
  note: 'Not sure between Botanic Original and Dual Plush? Open WHY DUAL PLUSH? and compare the two concepts.'
};
export const HERO_BOLD = ['natural Dunlop latex support mattress', 'separate natural latex comfort topper', 'one regulated sleep system', 'body weight and proportions'];
export const FACTS = [
  { l: 'System', v: 'Mattress + separate latex topper', pills: [] },
  { l: 'Depth', v: '23 cm (18 + 5) · 28 cm (20 + 8)', pills: [] },
  { l: 'Firmness mix', v: '', pills: ['Medium + Soft', 'Firm + Medium', 'Extra Firm + Firm'] },
  { l: 'Covers', v: '', pills: ['Cotton', 'Cotton & Wool', 'Aloe Vera', 'Cashmere'] },
  { l: 'Cover Finish', v: '', pills: ['Separate Covers', 'One Shared Cover'] },
  { l: 'Warranty', v: '15 years · 50-day trial', pills: [] },
  { l: 'Delivery', v: '20 Days · Custom Made to Order', pills: [] }
];
export const FEATURES = ['100% Natural Dunlop Latex', 'Mattress + Topper System', 'Custom Made to Order', '20 Days Delivery', '15-Year Warranty', '50-Day Trial', '2 Latex Pillows Included'];
export const CUSTOM = {
  tag1: '1,056 possibilities. Precision made simple.',
  tag2: 'For us, customisation is the definition of luxury.',
  lead: 'Every Botanic Dual Plush is made to order from your confirmed choices: four steps, five specifications. The number is not complexity; it is precision you control.',
  tag3: 'Personal preferences and individual demands, transformed into custom-made engineering regulations.',
  factors: [['Sizes', 'size'], ['Depths', 'depth'], ['Firmness mixes', 'firmness'], ['Cover fabrics', 'cover'], ['Cover finishes', 'finish']],
  note: 'Counted from the shop\'s own purchasable options. Sizes outside the list are made on request: contact us.'
};

/* ---------- Select & Buy knowledge ---------- */
export const FIRMNESS_PANELS = [
  { id: 'choose', kind: 'step', step: 'firmness', groups: [] },
  { id: 'mixlogic', kind: 'read', label: 'How the mix works', title: 'Weight First, Proportions Second, Preference Third', groups: [
    { h: null, blocks: [P('Each mix starts from body weight: Light Mix is recommended under 60 kg, Safe Mix from 60 to 95 kg, Power Mix from 95 kg. These are recommended ranges, not limits.'), P('Your proportions and sleeping style come second, your comfort preference third. Close to a boundary, either neighbouring mix can be right: tell us, and we confirm it with you.')] }
  ] },
  { id: 'related', kind: 'read', label: 'Two related firmnesses', title: 'Why Two Closely Related Firmnesses Work', groups: [
    { h: null, blocks: [P('The support mattress follows your regulation; the comfort topper is the neighbouring, softer level. Together they behave as one combined comfort: the base keeps the spine aligned, the surface relieves pressure.'), P('A level far from your support requirement would add no function, which is why only neighbouring levels are paired.')] }
  ] },
  { id: 'regulation', kind: 'read', label: 'Firmness is regulation', title: 'Firmness Is Not Hardness. It Is Body Regulation.', groups: [
    { h: null, blocks: [P('Support gives the body a stable bearing base. Adaptation gives pressure relief and body response. Real comfort needs both.'), P('Too soft for your weight, and the body deforms the structure. Too firm, and pressure builds at the shoulders, hips and joints. A topper refines comfort; it never repairs a base that is too soft.')] },
    { h: 'Not sure which mix?', blocks: [P('Our specialists confirm the applicable regulation with you before production.')] }
  ] }
];
export const HEIGHT_PANELS = [
  { id: 'sizes', kind: 'step', step: 'size', groups: [] },
  { id: 'heights', kind: 'step', step: 'depth', groups: [] },
  { id: 'why', kind: 'read', label: 'Why depth matters', title: 'How Depth Changes The Comfort Experience', groups: [
    { h: '23 cm · Balanced Plush', blocks: [P('An 18 cm support mattress with a 5 cm comfort topper: a balanced profile, close to the body, with a clear sense of support.')] },
    { h: '28 cm · Deep Plush Comfort', blocks: [P('A 20 cm support mattress with an 8 cm comfort topper: more natural latex above and below, for a deeper, more enveloping comfort.')] },
    { h: 'Both depths', blocks: [P('The same regulated system and the same firmness mixes. Your covers are part of the stated depth.')] }
  ] }
];
export const COVERS_EXTRA = [
  { id: 'finish', kind: 'read', label: 'One cover or two?', title: 'One Cover Or Two?', groups: [
    { h: 'Separate Covers — recommended', blocks: [P('The mattress and the topper each have their own cover. The topper sits on the mattress, held with elastic straps. Each component breathes on its own and lifts off for airing and care.')] },
    { h: 'One Shared Cover — alternative', blocks: [P('Both components sit inside one cover, for a single, uniform piece. Both keep their two firmnesses.')] },
    { h: 'Price and changes', blocks: [P('Both finishes are the same price in the shop. Changing the finish keeps your size, depth, firmness mix and fabric.')] }
  ] },
  { id: 'fit2', kind: 'read', label: 'Covers and depth', title: 'How The Covers Fit The System', groups: [
    { h: null, blocks: [P('As in Botanic, the cover is part of the stated depth: a 23 cm or 28 cm Dual Plush is measured with its covers. Neither the fabric nor the Cover Finish changes the total depth.'), P('Every cover is zip-off and washable at 40°C, with cotton wadding inside.')] }
  ] }
];
/* ---------- QUALITY: Warranty, Certifications and Origin under one button (C6, C8) ---------- */
export const QUALITY = {
  id: 'quality', label: 'Quality',
  head: { title: 'Quality, Proven Three Ways', sub: 'A long warranty, independent certificates and a transparent European origin: the standards of every Botanic mattress.' },
  overview: [
    { k: 'Warranty & Durability', go: 'quality/warranty', nums: [['15', 'Year warranty'], ['50', 'Day trial'], ['20–25', 'Years lifespan']] },
    { k: 'Certificates & Standards', go: 'quality/bodies', logos: true, line: 'OEKO-TEX® Standard 100 · ECO-Institut · Hohenstein · ISO 9001 / 14001 · Siemens monitoring · Eurogarant' },
    { k: 'Origin & Manufacturing', go: 'quality/origin', line: 'Natural latex milk, European production in three plants, monitored from foam to final packaging.' }
  ],
  warranty: [
    { k: 'Structural Warranty', v: '15', u: 'Year Warranty', b: 'The warranty covers the latex structure of the mattress and the topper for 15 years.' },
    { k: 'Sleep Trial', v: '50', u: 'Day Trial', b: 'Fifty days to get to know your system at home.' }
  ],
  lifespan: { k: 'Expected lifespan', v: '20–25 years', b: 'Lifespan is not the warranty: it is how long natural latex typically keeps its density and elasticity in use.' },
  origin: [
    { t: 'Natural latex milk', d: 'Harvested from the rubber tree and processed with the Dunlop method into an open-cell, elastic foam.' },
    { t: 'European production', d: 'Produced in Europe under German oversight, in three certified plants.' },
    { t: 'Monitored end to end', d: 'Siemens process monitoring from foam processing to cutting, zone perforation, inspection and packaging.' },
    { t: 'Guaranteed origin', d: 'Eurogarant confirms the European origin, production, processes and guarantees.' }
  ]
};
/* ---------- 7 zones (C7): the Botanic ideology, without kg calibration ---------- */
export const ZONES_DP = {
  id: 'dual', kind: 'zonesdp', label: 'Zones in Dual Plush', title: 'Seven Zones, Working Together',
  zones: [['Head & Neck', 'Neutral'], ['Shoulders', 'More adaptive'], ['Lumbar', 'Reinforced'], ['Pelvis', 'Firmer'], ['Thighs & seat', 'Reinforced'], ['Calves', 'Softer'], ['Feet & Ankles', 'Neutral']],
  lines: ['More adaptive at the shoulders, so they can sink in on your side.', 'Firmer at the pelvis, the heaviest part of the body.', 'Reinforced at the lower back and the seat, to hold the spine in line.', 'Softer at the calves, for relaxed legs and circulation.'],
  topper: 'The zones sit in the support mattress. The comfort topper spreads the contact evenly above them, so the zoning works together as one Stretching Effect: the spine is gently lengthened, not bent.'
};

export const TERMS_BOLD = ['Dual Plush', 'Natural Latex', 'natural latex', 'Support', 'Adaptation', 'support mattress', 'comfort topper', 'Separate Covers', 'regulation', 'pressure relief', 'ventilation', 'airflow', 'Custom Made'];
export const IGNITION = {
  name: 'DUAL PLUSH',
  facts: [['Material', '100% Natural Latex'], ['System', 'Mattress + Topper']],
  pillars: [['Explore', 'Why Dual Plush, topic by topic'], ['Select & Buy', 'Four steps, then one button'], ['Custom', '1,056 possibilities, made to order']],
  tagline: 'Regulated Support. Personal Comfort. Freedom of Choice.',
  sub: 'One custom presentation module: it explores, it selects and it customises.'
};
export const REVIEW_FACTS = ['Custom Made to Order', '20 Days Delivery', '15-Year Warranty', '50-Day Trial'];
export const PRODUCT = { name: 'Botanic Dual Plush – Organic Latex Mattress + Latex Topper', short: 'Botanic Dual Plush',
  intro: 'A natural Dunlop latex support mattress with a separate natural latex comfort topper, engineered as one regulated sleep system.' };
export const COVER_SUB = 'Two steps: first the fabric, then the Cover Finish. Every cover is zip-off and washable at 40°C.';
export const DEPTH_SUB = 'Two depths of the same regulated system: 18 + 5 cm, or 20 + 8 cm for a deeper comfort profile.';
export const FIRM_SUB = 'Three approved mixes, each a support mattress with a comfort topper. Your body sets the starting point; your preference refines it.';
