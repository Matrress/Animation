/* BOTANIC DUAL PLUSH — the content of the Experience TV.
   Derived from the Botanic Original DATA (the shared natural-latex chapters) plus the Dual Plush project package
   (00 Core Strategy, 01 Legacy Content, 03 Media Catalogue, 04 Cover Finish, 06 Dynamic Experience, Explore / Custom Made v4).
   British English, concise. Nothing here sets a price: Ecwid's own options and price are the commercial source of truth.
   Revision 01 (owner decisions C1-C10, docs/REGISTER.md): the three mixes carry recommended weight ranges (under 60 / 60-95 / 95+ kg),
   23 cm = 18 + 5 and 28 cm = 20 + 8, the Botanic certificates, warranty (15 years, 50-day trial, 20-25 years lifespan) and 7-zone ideology
   apply. The legacy 16 + 7 split is dropped everywhere. */

import fs from 'node:fs';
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
/* Revision 03: the owner's new gallery ("Second Galeri"), converted to webp (cut-outs keep their transparency) and published through the
   DDTV publisher under <stem>-<sha20>.webp; the originals in the owner's folder are not changed. Every old photograph left the gallery. */
const G2 = JSON.parse(fs.readFileSync(new URL('../assets/gallery-rev03.json', import.meta.url), 'utf8'));
Object.entries(G2).forEach(([stem, x]) => { MEDIA[stem] = { url: MD + 'ddtv/' + x.published, w: x.w, h: x.h, cut: x.cut, local: 'assets/' + x.file }; });
/* Revision 07: A002, the full Dual Plush film, is published on YouTube (the owner's registry). It is never loaded with the page: the TV opens it on request in the privacy-enhanced player, and the standard module links to it. */
export const YOUTUBE_ID = 'FSw83eJfTzc';
export const YOUTUBE_URL = 'https://www.youtube.com/watch?v=' + YOUTUBE_ID;
export const VIDEOS = {
  /* Revision 02, task 05: A001 has its index (moov) after the picture data, so it cannot start before the whole file has loaded
     (measured on the test page: still not playing after 6 s). The same film, remuxed with the index first (no re-encoding), is published
     under a new name through the DDTV publisher; the original under /videos/ is not changed. */
  discover: MD + 'ddtv/dual-plush-main-loop-faststart-73957f6bc0b92a0e8cda.mp4',     // A001 faststart, Dual Plush
  discoverFull: MD + 'ddtv/dual-plush-main-loop-faststart-73957f6bc0b92a0e8cda.mp4',            // A001: the hosted Dual Plush film (A002 exists only as a YouTube video; not embedded, no third-party player)
  benefits: MD + 'videos/natural-latex-milk-to-foam-origin.mp4',            // A007 shared
  adaptation: MD + 'videos/natural-latex-elasticity-adjustable-bed.mp4',    // A004 shared
  zones: MD + 'videos/natural-latex-7-zone-spinal-alignment.mp4',           // A005 shared
  ventilation: MD + 'videos/natural-latex-airflow-ventilation-channels.mp4',// A006 shared
  quality: MD + 'videos/natural-latex-durability-pressure-test.mp4'         // A008 shared
};

const g = (key, id, label, alt, also) => ({ key, also: also || [], url: MEDIA[id].url, alt, label, cut: !!MEDIA[id].cut, w: MEDIA[id].w, h: MEDIA[id].h, src: id });
/* the mini-gallery (Revision 03): only the new photographs, each once, named by its topic; a part wins over its topic (mgFor).
   Order: the system first (the concept and its layers), then the topics in the order of Explore. */
export const GALLERY = [
  g('why/concept', 'dual-plush-g-cutaway', 'Topper + Mattress, One Concept', 'Botanic Dual Plush opened up: the quilted covers, the natural latex topper and the natural latex mattress', ['why', 'why/between', 'support', 'support/dual', 'support/dunlop', 'quality', 'quality/dual', 'quality/overview', 'quality/bodies']),
  g('why/combined', 'dual-plush-g-layers', 'Comfort Layer + Support Layer', 'Botanic Dual Plush: the 100% natural latex topper as the comfort layer, the 100% natural latex mattress as the support layer', ['comfort', 'comfort/expect', 'why/freedom']),
  g('why/confidence', 'dual-plush-g-bare-cores', 'Two Cores, Two Firmnesses', 'The two bare natural latex cores of Botanic Dual Plush, the topper resting on the mattress', ['why/precision', 'benefits/dual', 'benefits/twothree', 'hygiene', 'hygiene/dual']),
  g('why/adapt', 'dual-plush-g-hands', 'Lift The Topper', 'Hands lifting the quilted topper from the mattress: two components, two covers', ['adaptation/dual']),
  g('discover', 'dual-plush-g-lake', 'In Nature', 'Botanic Dual Plush on a wooden platform by a lake at sunset'),
  g('discover/custommade', 'dual-plush-g-bedframe', 'Made To Your Bed', 'Botanic Dual Plush on a wooden bed frame', ['discover/pillars', 'why/compare']),
  g('benefits', 'dual-plush-g-latex-sheet', 'Natural Latex', 'A sheet of perforated natural latex curling back', ['quality/origin']),
  g('adaptation', 'dual-plush-g-latex-roll', 'Elastic Latex', 'A rolled natural latex topper: the elasticity of the material'),
  g('adaptation/adjustable', 'dual-plush-g-adjustable', 'Adjustable Beds', 'The natural latex topper and mattress flexing together, as on an adjustable bed'),
  g('zones', 'dual-plush-g-zones', '7 Zones', 'Seven zones from head to ankle on Botanic Dual Plush: the Stretching Effect'),
  g('ventilation', 'dual-plush-g-cores', 'Open-Cell Ventilation', 'Close-up of the perforated natural latex cores of the topper and the mattress'),
  g('delivery', 'dual-plush-g-interior', 'Made to Order. Final Vision', 'Botanic Dual Plush in a bedroom, side view')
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
   a firmness scale, a cross-section, the approved pairs, the weight flow, a precision comparison, a photograph, a two-concept comparison. ---------- */
const W = (id, label, title, sub, art, need, principle, solution, benefit, sel) => ({ id, kind: 'why', label, title, sub, art, need, principle, solution, benefit, sel: { t: sel[0], go: sel[1], label: sel[2] } });
export const WHY = {
  id: 'why', label: 'WHY DUAL PLUSH?', sig: true,
  head: { title: 'Why Dual Plush?', sub: 'Two firmnesses. One intelligent system.' },
  panels: [
    /* Revision 03, point 12: the landing. The film at once, and the logic of the model in five reasons; the details follow part by part */
    { id: 'concept', kind: 'whyland', label: 'The Concept', title: 'A Latex Topper And A Latex Mattress. One Concept.', sub: 'Combined comfort, built on a firm base.',
      reasons: [
        ['Combined comfort', 'Support and softness in one system. The mattress carries you, the topper meets you, so you do not trade one for the other.'],
        ['One concept, two components', 'A 100% natural latex topper on a 100% natural latex mattress, made together to your order, so the two always fit and work as one.'],
        ['More specific, more adaptive', 'Because the topper is a separate, softer layer, the surface follows your shoulders and hips more closely than one block can, while the support stays where your body needs it.'],
        ['Two close firmnesses', 'The two levels are neighbours on the Dunlop firmness scale, chosen close to what your body weight calls for. That is why the comfort grows without the support drifting away.'],
        ['Made for the in-between', 'For you if you hesitate between two firmnesses, sit on the edge of two levels, or simply want more comfort on the same support.']
      ],
      go: [['See the concept drawn', 'why/between'], ['Start your configuration', 'go:0']] },
    W('between', 'Between Firmnesses', 'When You Sit Between Two Firmness Levels', 'Why choose between two when you can combine both?', 'concept',
      'Your body sits close to the boundary between two firmness levels, and both feel almost right.',
      'Your body weight and proportions point to a firmness level. Near the edge between two levels, the neighbouring level is the natural partner, not a compromise.',
      'Dual Plush pairs the two neighbouring levels: the firmer one becomes the support mattress, the softer one the comfort topper.',
      'You stop rejecting one of two good answers. You sleep on a combination of both.',
      ['Compare the three approved mixes.', 2, 'Choose your firmness mix']),
    W('combined', 'Combined Comfort', 'Structural Support Meets Surface Comfort', 'Two firmnesses. Two functions. One sleep system.', 'layers',
      'You want a body that is carried correctly underneath, and a surface that feels soft and responsive on top.',
      'Support and comfort are two different jobs. A stable base keeps the spine aligned; an elastic surface relieves pressure at the contact points.',
      'A natural Dunlop latex support mattress for anatomical Support, and a separate natural latex topper for adaptive comfort, made together as one system.',
      'Support and softness arrive together, without the deep sinking and heat of memory foam.',
      ['Your depth decides how much comfort latex sits above the support.', 1, 'Choose your depth']),
    W('confidence', 'Confidence', 'More Confidence. Less Uncertainty.', 'Approved combinations give you more room to adapt.', 'pairs',
      'Online, it is hard to know which single firmness will feel right on the first night.',
      'Two neighbouring levels working together cover a wider range of comfort than one level alone, while the support stays where your body needs it.',
      'Only three approved pairs are offered, each built from levels that sit next to each other. No random mixing, no guesswork.',
      'A narrower, clearer decision with more room to adapt. We do not promise a perfect feel for everyone, and we tell you so.',
      ['Start with your size; every other choice follows in order.', 0, 'Start your configuration']),
    W('freedom', 'Your Weight Decides', 'Your Body Weight Sets The Support. Your Preference Adds The Comfort.', 'Two components, chosen from your body weight.', 'flow',
      'You want freedom to choose, but you do not want a guess.',
      'The system works from your body weight. The support mattress follows the firmness your weight calls for, and the comfort topper on top of it is the neighbouring, softer level on the Dunlop firmness scale.',
      'Each of the three approved pairs shows a recommended weight range as your starting point. Your proportions and your own preference fine-tune the choice within it.',
      'Your preference sits on top of a sound starting point instead of replacing it.',
      ['Choose within the three approved pairs.', 2, 'Choose your firmness mix']),
    W('precision', 'Precision', 'Precision Before Layer Count', 'Quality or quantity? For your body, precision wins.', 'precision',
      'It is easy to assume that more layers and more firmnesses make a better mattress.',
      'A good fit depends on how well the components work together, not on how many there are. Every layer must have a job.',
      'Dual Plush uses exactly two functional components with two closely related firmnesses, and nothing added only to lengthen a list.',
      'A concentrated, precise system: every centimetre of latex works for your body.',
      ['See how the two components are built at each depth.', 1, 'Choose your depth']),
    W('adapt', 'Adapt Your Comfort', 'More Freedom Beyond The First Choice', 'Two components, two covers, one system.', 'photo',
      'Your comfort needs may change over the years.',
      'A mattress and a separate topper are two components, not one fused block.',
      'With Separate Covers, each component keeps its own cover: the topper lifts off for airing, turning and care, and the two keep their separate functions.',
      'More ventilation, easier handling and more freedom after you buy. Any change of use is agreed with us first, so the support stays right for your body.',
      ['Separate Covers is the recommended construction.', 3, 'Choose your covers']),
    W('compare', 'Botanic or Dual Plush?', 'Two Concepts. Find Yours.', 'Two complementary concepts. Neither is ranked above the other.', 'compare',
      'You are deciding between Botanic Original and Botanic Dual Plush.',
      'Botanic Original gives you one firmness chosen for your body. Dual Plush gives you that support and adds a closely related, softer comfort level above it.',
      'Choose Original if one firmness level suits you. Choose Dual Plush if you sit between two levels or want more surface comfort.',
      'The same natural Dunlop latex, the same certificates and warranty: the difference is the comfort architecture.',
      ['Configure your Dual Plush.', 0, 'Start your configuration'])
  ]
};

/* ---------- Discover: the two pillars carry equal weight ---------- */
export const PILLARS = [
  { k: 'Natural Product', t: '100% natural Dunlop latex', d: 'Both components, the support mattress and the comfort topper, are made from certified natural Dunlop latex, produced in Europe under independent control. Natural elasticity, open-cell ventilation, a clean sleep climate.', go: 'quality/origin', gl: 'Origin & manufacturing' },
  { k: 'Custom Made', t: 'Made to order, to your confirmed choices', d: 'Size, depth, firmness mix, cover fabric and cover finish are confirmed by you before production begins. Your preferences and individual needs, turned into a mattress made just for you.', go: 'discover/custommade', gl: 'Custom Made' }
];
export const DISCOVER_PANELS = [
  { id: 'intro', kind: 'hero', label: 'Botanic Dual Plush', groups: [] },
  { id: 'pillars', kind: 'pillars', label: 'Two Pillars', title: 'Natural Product. Custom Made.', groups: [] },
  { id: 'glance', kind: 'facts', label: 'At a glance', groups: [] },
  { id: 'promise', kind: 'read', label: 'Our promise', title: 'What We Promise, And What We Do Not', groups: [
    { h: 'What we promise', blocks: [P('A natural Dunlop latex mattress and topper, made to order to your confirmed size, depth, firmness mix and covers.'), P('Clear guidance: your body weight sets the starting point, your preference fine-tunes the comfort.')] },
    { h: 'What we do not promise', blocks: [P('We do not promise universal comfort or a medical outcome. "Safe Mix" is the name of a combination, not a medical guarantee.')] },
    { h: 'If you are unsure', blocks: [P('Ask us before you order. We would rather help you choose correctly than sell you a guess.')] }
  ] },
  { id: 'custommade', kind: 'custom', label: 'Custom Made: 1,056', title: 'Custom Made', groups: [] }
];
export const HERO = {
  eyebrow: '100% Natural Dunlop Latex · Mattress + Topper · 20 Days Delivery',
  headline: 'Firm Support. Personal Comfort. Freedom Of Choice.',
  intro: 'A natural Dunlop latex support mattress paired with a separate natural latex comfort topper, made together as one sleep system. The mattress holds anatomical Support; the topper adds adaptive comfort. Two firmnesses, chosen together from your body weight, your proportions and your preference.',
  note: 'Not sure between Botanic Original and Dual Plush? Open WHY DUAL PLUSH? and compare the two concepts.'
};
export const HERO_BOLD = ['natural Dunlop latex support mattress', 'separate natural latex comfort topper', 'one sleep system', 'body weight and proportions'];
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
  lead: 'Four steps, five specifications, each confirmed by you before production. The number is not complexity; it is precision you control.',
  tag3: 'Your preferences and individual needs, turned into a mattress made just for you.',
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
    { h: null, blocks: [P('The support mattress follows the firmness your body weight calls for; the comfort topper is the neighbouring, softer level. Together they behave as one combined comfort: the base keeps the spine aligned, the surface relieves pressure.'), P('A level far from your support level would add no function, which is why only neighbouring levels are paired.')] }
  ] },
  { id: 'regulation', kind: 'read', label: 'What firmness means', title: 'Firmness Is Not Hardness. It Is How Your Body Is Carried.', groups: [
    { h: null, blocks: [P('Support gives the body a stable bearing base. Adaptation gives pressure relief and body response. Real comfort needs both.'), P('Too soft for your weight, and the body deforms the structure. Too firm, and pressure builds at the shoulders, hips and joints. A topper refines comfort; it never repairs a base that is too soft.')] },
    { h: 'Not sure which mix?', blocks: [P('Our specialists confirm the right choice with you before production.')] }
  ] }
];
export const HEIGHT_PANELS = [
  { id: 'sizes', kind: 'step', step: 'size', groups: [] },
  { id: 'heights', kind: 'step', step: 'depth', groups: [] },
  { id: 'why', kind: 'read', label: 'Why depth matters', title: 'How Depth Changes The Comfort Experience', groups: [
    { h: '23 cm · Balanced Plush', blocks: [P('An 18 cm support mattress with a 5 cm comfort topper: a balanced profile, close to the body, with a clear sense of support.')] },
    { h: '28 cm · Deep Plush Comfort', blocks: [P('A 20 cm support mattress with an 8 cm comfort topper: more natural latex above and below, for a deeper, more enveloping comfort.')] },
    { h: 'Both depths', blocks: [P('The same system and the same firmness mixes. Your covers are part of the stated depth.')] }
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
  id: 'dual', kind: 'zonesdp', label: 'Zone By Zone', title: 'Seven Zones, Working Together',
  zones: [['Head & Neck', 'Neutral'], ['Shoulders', 'More adaptive'], ['Lumbar', 'Reinforced'], ['Pelvis', 'Firmer'], ['Thighs & seat', 'Reinforced'], ['Calves', 'Softer'], ['Feet & Ankles', 'Neutral']],
  lines: ['More adaptive at the shoulders, so they can sink in on your side.', 'Firmer at the pelvis, the heaviest part of the body.', 'Reinforced at the lower back and the seat, to hold the spine in line.', 'Softer at the calves, for relaxed legs and circulation.'],
  topper: 'Both cores carry the seven zones. The softer zones of the comfort topper work above the firmer zones of the support mattress as one coordinated system, the Stretching Effect: the spine is gently lengthened, not bent.'
};

export const TERMS_BOLD = ['Dual Plush', 'Natural Latex', 'natural latex', 'Support', 'Adaptation', 'support mattress', 'comfort topper', 'Separate Covers', 'firmness scale', 'pressure relief', 'ventilation', 'airflow', 'Custom Made', 'body weight', 'made to order', '15-year warranty', '50-day trial', '20 days', 'open-cell', 'ventilation channels', 'Safe Mix', 'Light Mix', 'Power Mix', 'seven zones'];
export const IGNITION = {
  name: 'DUAL PLUSH',
  facts: [['Material', '100% Natural Latex'], ['System', 'Mattress + Topper']],
  pillars: [['Explore', 'Why Dual Plush, topic by topic'], ['Select & Buy', 'Four steps, then one button'], ['Custom', 'Made to order, to your choices']],
  tagline: 'Firm Support. Personal Comfort. Freedom Of Choice.',
  sub: 'One custom presentation module: it explores, it selects and it customises.'
};
export const REVIEW_FACTS = ['Custom Made to Order', '20 Days Delivery', '15-Year Warranty', '50-Day Trial'];
export const PRODUCT = { name: 'Botanic Dual Plush – Organic Latex Mattress + Latex Topper', short: 'Botanic Dual Plush',
  intro: 'A natural Dunlop latex support mattress with a separate natural latex comfort topper, made together as one sleep system.' };
export const COVER_SUB = 'Two steps: first the fabric, then the Cover Finish. Every cover is zip-off and washable at 40°C.';
export const DEPTH_SUB = 'Two depths of the same system: 18 + 5 cm, or 20 + 8 cm for a deeper comfort profile.';
export const FIRM_SUB = 'Three approved mixes, each a support mattress with a comfort topper. Your body sets the starting point; your preference refines it.';

/* ---------- Revision 02, task 15: DUAL PLUSH FIRST. GENERAL TECHNOLOGY SECOND. ----------
   Every Explore topic opens with what is specific to Dual Plush (feature → why it matters → how it works → what it means),
   then the inherited Botanic latex principles follow unchanged. Nothing here adds a medical claim, a number or a new technical value. */
const F = (id, label, title, slogan, art, chain, more) => { const opt = more && !Array.isArray(more) ? more : {}; return Object.assign({ id, kind: 'dpf', label, title, slogan, art, chain, more: Array.isArray(more) ? more : null, groups: [] }, opt); };   // Revision 04: an options object may carry pic (the info photograph)
export const SLOGAN_SA = 'The lower layer supports. The upper layer adapts.';
export const DP_FIRST = {
  comfort: {
    head: { title: 'Dual Plush Comfort: What To Expect', sub: 'Lighter comfort. Greater adaptation. Preserved support.' },
    general: { from: 'expect', id: 'latex', label: 'Latex Comfort In General' },
    panels: [F('expect', 'What To Expect', 'Lighter Comfort. Greater Adaptation. Preserved Support.', SLOGAN_SA, 'sys-top', [
      ['What will I feel?', 'A lighter, more cushioned first contact than a single latex mattress. The comfort topper meets you first and follows your shape; the firmer mattress beneath keeps you level.'],
      ['What is different?', 'Two firmnesses instead of one. The mattress is always the firmer component; the topper above it is the approved neighbouring level, one step softer.'],
      ['Why is the surface more adaptive?', 'The topper is a separate layer of elastic natural latex, softer than the mattress. It gives way locally at the shoulders and hips and spreads the contact over a larger area.'],
      ['How is the support preserved?', 'The support mattress carries the body and holds the spine in line. The topper refines the surface; it never replaces the support.']
    ], ['The latex principles behind it', 'comfort/latex'])]
  },
  benefits: {
    head: { title: 'Dual Plush Benefits', sub: 'Two matched firmnesses. Less uncertainty. More room to adapt.' },
    panels: [
      F('dual', 'Two Close Firmnesses', 'Two Close Firmnesses, Made Together', 'Less uncertainty. More flexibility.', 'mixes', [
        ['The feature', 'Two related firmnesses in one system: a support mattress and a comfort topper one level softer.'],
        ['Why it matters', 'Choosing one firmness online is hard, above all when your body sits near the boundary between two levels.'],
        ['How it works', 'Only three approved pairs are offered, each made of neighbouring levels. Your body sets the starting point; your preference chooses within the pair.'],
        ['What it means for you', 'Less uncertainty on the first night, and more flexibility over the years: with Separate Covers, the two components stay separate in use and care.']
      ], ['Choose your firmness mix', 'go:2']),
      F('twothree', 'Why Two, Not Three?', 'Why Two Firmnesses, Not Three?', 'Precision before layer count. Complementary firmness, not unnecessary complexity.', 'twothree', [
        ['An example', 'Your body weight points to Firm, and you prefer a slightly softer feel. A Firm support mattress under a Medium comfort topper answers both: the support stays firm, the surface becomes softer.'],
        ['Why not add a third?', 'A Soft layer on top would not improve that answer. It would move the surface further from the support you need and add a component without a function.'],
        ['The principle', 'Every layer must have a function. Two complementary firmnesses bridge the gap between two levels; a third is only justified when it does a job the other two cannot.'],
        ['In fairness', 'This is our design choice for Dual Plush, not a rule for every mattress. Other constructions can be right for other goals.']
      ])
    ]
  },
  support: {
    head: { title: 'Dual Plush Support', sub: 'Lighter feel does not mean less support.' },
    panels: [
      F('dual', 'Dual Plush Support', 'Lighter Feel Does Not Mean Less Support', SLOGAN_SA, 'sys-mat', [
        ['The feature', 'The lower component, the support mattress, does the structural work: it carries the body weight and keeps the spine in its natural line.'],
        ['Why it matters', 'A softer surface is easily read as weaker support. In Dual Plush the two are separated: the softness is in the topper, the support stays in the mattress.'],
        ['How it works', 'The upper component, the comfort topper, gives the lighter adaptive feel. The mattress is always the firmer of the two, so the support follows your body weight, not the surface.'],
        ['What it means for you', 'You can choose a softer surface without giving up the firm support underneath.']
      ]),
      F('load', 'Sitting And Lying', 'Sitting And Lying: Two Different Loads', 'Judge the support lying down, not sitting on the edge.', 'load', [
        ['Sitting', 'When you sit, your weight rests on a small area. The topper gives way locally and the firmer mattress beneath takes the concentrated load.'],
        ['Lying', 'When you lie down, the same weight spreads along the whole body. The topper follows the shoulders and hips; the mattress keeps the line.'],
        ['Why it matters', 'Dual Plush is made for sleeping. Sitting on it tells you about the surface; lying on it tells you about the support.']
      ]),
      F('dunlop', 'Dunlop Latex', 'Why Natural Dunlop Latex Carries The Support', 'One material, two firmnesses, the same elastic response.', 'sys', [
        ['Both components', 'The support mattress and the comfort topper are both natural Dunlop latex, so they respond in the same elastic way at two different firmnesses.'],
        ['The support', 'The firmness of the support mattress follows your body: your weight and your proportions.'],
        ['Our limit', 'This is guidance for choosing, not a medical promise. If you are unsure, ask us before you order.']
      ], ['The latex principles behind it', 'support/bearing'])
    ]
  },
  adaptation: {
    head: { title: 'Dual Plush Adaptation', sub: SLOGAN_SA },
    panels: [F('dual', 'Dual Plush Adaptation', 'Cloud Comfort, On A Firm Base', 'Cloud Comfort is a character of the feel, not a medical claim.', 'sys-top', [
      ['The feature', 'The comfort topper is the adaptive layer: softer than the mattress, it follows the shape of the shoulders, hips and waist.'],
      ['Why it matters', 'Adaptation is what you feel first. A surface that follows you relieves the contact points; one that is too soft lets you sink.'],
      ['How it works', 'The mattress is always firmer than its topper. The topper adapts within the limits the support mattress sets, so the surface can be soft without the body sinking out of line.'],
      ['What it means for you', 'Cloud Comfort: a light, enveloping first contact on a firm base, in the mix you choose.']
    ], ['The latex principles behind it', 'adaptation/elasticity'])]
  },
  zones: {
    head: { title: 'Dual Plush 7-Zone Concept', sub: 'Two cores. One coordinated 7-zone system.' },
    panels: [F('concept', 'Dual Plush 7-Zone Concept', 'Two Cores. One Coordinated 7-Zone System.', 'Seven zones, two firmnesses, one system.', 'zonemap', [
      ['The feature', 'Both components are 7-zone cores: the support mattress and the comfort topper, each at its own firmness.'],
      ['Why it matters', 'The body is not uniform. The shoulders need room to sink in; the pelvis needs to be held.'],
      ['How it works', 'The two cores work as one coordinated system: the firmer mattress sets the support of each zone, the softer topper refines the contact above it.'],
      ['What it means for you', 'The Stretching Effect: the spine gently lengthened, not bent, with the zoning felt through a softer surface.']
    ])]
  },
  ventilation: {
    head: { title: 'Dual Plush Ventilation', sub: 'Two breathable components, each in its own cover.' },
    panels: [F('dual', 'Dual Plush Airflow', 'Two Breathable Components', 'Open-cell latex above and below.', 'none', [
      ['The feature', 'Both the support mattress and the comfort topper are made of open-cell natural latex, the breathable structure described below.'],
      ['Why it matters', 'A dry, comfortable sleep climate depends on air moving through the latex, not being trapped in it.'],
      ['How it works', 'With Separate Covers, each component has its own breathable cover, and the topper lifts off for airing.'],
      ['What it means for you', 'Two breathable layers that are easy to air. With One Shared Cover the latex is the same; airing then means the whole piece.']
    ])]
  },
  hygiene: {
    head: { title: 'Dual Plush Hygiene', sub: 'Two components you can air, cover and care for separately.' },
    panels: [F('dual', 'Dual Plush Care', 'The Layer You Touch, Cared For On Its Own', 'A cleaner sleep environment, not a medical treatment.', 'sys-sep', [
      ['The feature', 'Natural latex in both components, with zip-off covers washable at 40°C.'],
      ['Why it matters', 'A dry, ventilated sleep surface is the basis of a cleaner sleep environment.'],
      ['How it works', 'With Separate Covers, the topper and the mattress each have their own cover, so the layer nearest to you can be aired, and its cover washed, on its own.'],
      ['What it means for you', 'Simpler care for the layer you touch every night.']
    ], { pic: 'why/adapt' })]   // Revision 04: the info block shows lifting the topper; the card keeps the two bare cores (never the same picture twice)
  },
  quality: {
    panels: [F('dual', 'Dual Plush Quality', 'Two Components, One Standard', 'The same latex, certificates and warranty in both components.', 'certs', [
      ['The feature', 'The support mattress and the comfort topper are made to the same standard: natural Dunlop latex, the same certificates, the same European production.'],
      ['Why it matters', 'A sleep system is only as good as its weakest component.'],
      ['How it works', 'Both components are made to order from your confirmed choices, under the same independent control.'],
      ['What it means for you', 'The 15-year warranty and the 50-day trial cover your Dual Plush system; the expected lifespan of 20–25 years is described separately from the warranty.']
    ], ['Warranty & Durability', 'quality/warranty'])]
  }
};
