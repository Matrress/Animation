/* Revision 19.5 / 19.6: the exploded view of Botanic Dual Plush (owner's picture, 16 December 2026), for the Interactive View, the gallery and the Classic View.
   One source of words for both views: the TV reads LAYERS through build-v3.mjs (so tools/i18n-extract.mjs finds every string), the Classic View block is
   generated from the same object (tools/release-layers-r195.mjs). Nothing in the picture itself is text any more: the owner's PNG carried its title,
   labels and chips baked in (English only), so the layers were cleaned of them (tools/clean-layers-r195.py) and every word is live text, translatable.
   Revision 19.6 (owner, 17 December): the six physical layers are presented as FOUR selections: Topper Cover (layers 1 + 3 together), Latex Topper Core, Mattress Cover
   (layers 4 + 6 together) and Latex Mattress Core; a selection lights every band that belongs to it. Everywhere the picture is shown it is this one model.
   Botanic Dual Plush only. No price, size, firmness, cover or commercial condition is stated or changed here. */

export const DP = 'botanic-dual-plush';

/* the cleaned, text-free picture (source/botanic-dual-plush/media-r195): 994 x 740; the layers' bands are in picture pixels (y from, y to) */
export const PICTURE = { src: 'layers-86c99605ab4451d4.webp', thumb: 'layersth-901fb027d849f49b.webp', w: 994, h: 740 };

export const LAYERS = {
  kicker: 'A CLOSER LOOK / 08',
  title: 'How Is Dual Plush Built?',
  sub: 'Two independent natural latex products working together for personalised comfort.',
  pill: 'Latex Mattress + Latex Topper',
  alt: 'Botanic Dual Plush in its layers, from the topper cover at the top to the mattress cover at the base',
  /* the two groups, as a span of the picture (y from, y to, of 740) */
  groups: [
    { label: 'Latex Topper', y0: 12, y1: 348 },
    { label: 'Latex Mattress', y0: 350, y1: 722 }
  ],
  /* the four selections, top to bottom; a selection with two bands lights both together (the cover above and below its core) */
  items: [
    { num: '01', bands: [[12, 205], [285, 348]], h: 'Topper Cover', b: 'The cover of the **latex topper**, on top and underneath. It is the surface your body meets first.' },
    { num: '02', bands: [[205, 285]], h: 'Latex Topper Core', b: 'The adaptive **latex** core of the topper. It follows your curves at the shoulder and hip.' },
    { num: '03', bands: [[350, 425], [575, 722]], h: 'Mattress Cover', b: 'The cover of the **latex mattress**: on top, between the topper and the core, and around the core at the base and sides.' },
    { num: '04', bands: [[428, 575]], h: 'Latex Mattress Core (7 Zones)', b: 'The supportive **latex** core, shaped in **7 zones**. It carries your **weight**.' }
  ],
  chips: ['Dual Plush System', '100% Natural Latex', 'Two Independent Covers', 'Personalised Comfort', 'Breathable & Durable'],
  cta: { text: 'Why Just Two Components?', to: { k: 'q', t: 1, q: 5, tab: 'qa' } },
  gallery: { caption: 'Dual Plush, Layer by Layer', about: { k: 'study', i: 7 } },
  concept: { text: 'Dual Plush Concept', to: { k: 'study', i: 7 } },   /* the new section of the topic bar: it opens this screen */
  link: { text: 'See the Dual Plush Concept', to: { k: 'study', i: 7 } }   /* added to the row of "What Goes into Your Latex Mattress?" (topic 0, question 1) */
};
