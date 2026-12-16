/* Revision 19.5: the exploded view of Botanic Dual Plush (owner's picture, 16 December 2026), for the Interactive View, the gallery and the Classic View.
   One source of words for both views: the TV reads LAYERS through build-v3.mjs (so tools/i18n-extract.mjs finds every string), the Classic View block is
   generated from the same object (tools/release-layers-r195.mjs). Nothing in the picture itself is text any more: the owner's PNG carried its title,
   labels and chips baked in (English only), so the layers were cleaned of them (tools/clean-layers-r195.py) and every word is live text, translatable.
   Botanic Dual Plush only. No price, size, firmness, cover or commercial condition is stated or changed here. */

export const DP = 'botanic-dual-plush';

/* the cleaned, text-free picture (source/botanic-dual-plush/media-r195): 994 x 740; the layers' bands are in picture pixels (y from, y to) */
export const PICTURE = { src: 'layers-86c99605ab4451d4.webp', thumb: 'layersth-901fb027d849f49b.webp', w: 994, h: 740 };

export const LAYERS = {
  kicker: 'A CLOSER LOOK / 08',
  title: 'How Is Dual Plush Built?',
  sub: 'Two independent natural latex products working together for personalised comfort.',
  pill: 'Latex Mattress + Latex Topper',
  alt: 'Botanic Dual Plush in six layers, from the topper cover at the top to the mattress outer cover at the base',
  groups: [
    { label: 'Latex Topper', from: 1, to: 3 },
    { label: 'Latex Mattress', from: 4, to: 6 }
  ],
  /* the six layers, top to bottom, with their band in the picture (y0..y1 of 740) */
  items: [
    { num: '01', y0: 12, y1: 205, h: 'Topper Cover', b: 'The quilted top of the **latex topper**. It is the surface your body meets first.' },
    { num: '02', y0: 205, y1: 285, h: 'Latex Topper Core', b: 'The adaptive **latex** core of the topper. It follows your curves at the shoulder and hip.' },
    { num: '03', y0: 285, y1: 348, h: 'Topper Base Cover', b: 'The base of the topper\'s own cover. It makes the **topper** a complete piece of its own.' },
    { num: '04', y0: 350, y1: 425, h: 'Mattress Top Cover', b: 'The top cover of the **latex mattress**, between the topper and the core.' },
    { num: '05', y0: 428, y1: 575, h: 'Latex Mattress Core (7 Zones)', b: 'The supportive **latex** core, shaped in **7 zones**. It carries your **weight**.' },
    { num: '06', y0: 575, y1: 722, h: 'Mattress Outer Cover', b: 'The outer cover that encloses the **latex mattress** core, base and sides.' }
  ],
  chips: ['Dual Plush System', '100% Natural Latex', 'Two Independent Covers', 'Personalised Comfort', 'Breathable & Durable'],
  cta: { text: 'Why Just Two Components?', to: { k: 'q', t: 1, q: 5, tab: 'qa' } },
  gallery: { caption: 'Dual Plush, Layer by Layer', about: { k: 'study', i: 7 } },
  link: { text: 'See All Six Layers', to: { k: 'study', i: 7 } }   /* added to the row of "What Goes into Your Latex Mattress?" (topic 0, question 1) */
};
