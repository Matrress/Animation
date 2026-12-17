/* The two Bio models: what differs between them, in one place. Everything else comes from the BC06 book (source/<model>/book.json)
   and, at run time, from the shop's own options. No price, no option text and no product fact is decided here that the shop or the
   book does not already state; where the sources disagree, the decision is written down (PROJECT_STATUS.md, K-numbers). */

export const MODELS = {
  'bio-comfort': {
    key: 'bio-comfort',
    name: 'Bio Comfort',
    full: 'Bio Comfort',
    sub: 'Latest-Generation Dunlop / **100% Natural Latex Mattress**',
    live: 644897086, test: 881153238,
    host: { src: 'botanic-dual-plush/experience/dist/tv2/botanic-tv-98b1fc000afb7b52177f.js', sha256: '98b1fc000afb7b52177f' },
    /* the steps in the order the book (and the shop) asks them; role = the shop option it sets (host ROLE) */
    steps: [
      { role: 'size', kind: 'size', title: 'Choose Size', done: 'Edit Size', hint: 'Width and length', page: 'Experience TV / Size' },
      { role: 'depth', kind: 'depth', title: 'Choose Depth', done: 'Edit Depth', hint: '23 cm or 26 cm', page: 'Experience TV / Depth' },
      { role: 'firmness', kind: 'firmness', title: 'Choose Firmness', done: 'Edit Firmness', hint: 'Soft, Medium or Firm', page: 'Experience TV / Firmness' },
      { role: 'cover', kind: 'cover', title: 'Choose Cover', done: 'Edit Cover', hint: 'Compare fabrics', page: 'Experience TV / Cover' }
    ],
    /* owner, 13 Dec (K3): the same firmness regulation as Botanic Original. The engine asks DDFirmnessCore of the approved Botanic start
       (weight and height); where Botanic would say Extra Firm, Bio offers individual guidance. The card ranges are the ones Botanic
       Original shows (owner, 12 Dec: Medium 49–83 kg on the cards; the calculator keeps its own bands). */
    firmness: { rule: 'botanic-original', bands: [{ name: 'Soft', label: 'Up to 48 kg' }, { name: 'Medium', label: '49 to 83 kg' }, { name: 'Firm', label: '84 to 114 kg' }],
      source: 'Botanic Original DDFirmnessCore (Rev18 start), Extra Firm -> individual guidance' },
    depthNames: { 23: 'Deep Adaptive Comfort', 26: 'Premium Deep Comfort' },
    selLine: '100% Natural Latex Mattress',
    reviewLine: '{depth} / 100% natural latex with a seven-zone Synchroniser',   // {depth} = the chosen depth, e.g. 23 cm
    reviewTitle: 'Your Bio Comfort',
    contactUrl: 'https://divinedunlop.com/contacts',   // owner, 13 Dec (K7)
    /* Welcome / Overview (BC08 layout, BC07 points and answers, owner 14 Dec): the first screen of the television.
       Points sit in % of their photo box; to = the question the In Depth button opens (topic t, question q of the book). */
    home: {
      kicker: '100% Natural Dunlop Latex Mattress', title: ['Bio Comfort'], tag: ['Room for your shoulder.', 'Support for your waist.'],
      hero: { file: 'home-bio-sleeper.webp', pos: '58% 62%', alt: 'A woman lies on her side on a Bio Comfort 100% natural latex mattress with a contoured latex pillow' },
      points: [
        { id: 'waist', label: 'Waist', x: 22, y: 81, lx: 23, ly: 92, to: { t: 8, q: 5 }, title: 'What Happens At My Waist?',
          body: 'As your shoulder settles, the latex beneath your waist can stay in contact with your body. The two areas respond to different loads.' },
        { id: 'shoulder', label: 'Shoulder', x: 61, y: 82, lx: 69, ly: 92, to: { t: 8, q: 4 },
          body: 'The latex beneath your shoulder can give a little more than the latex beside it. Both share one continuous base.' }
      ],
      link: { id: 'how', label: 'See Inside The Mattress', to: { t: 8, q: 1 } },
      nat: { head: '100% Natural Latex', no: 'One solid latex core. No springs or hybrid layers.', img: { file: 'home-latex-tapping.webp', alt: 'Natural latex milk collected from the rubber tree' }, eu: '**EU – UK** manufacturing process', direct: 'Directly from the **manufacturer**', custom: '**Custom** made to order' },
      tabPatch: { Comfort: { kicker: 'Our Most Breathable Latex Mattress' }, Adaptation: { body: 'When you roll onto your side, more pressure falls on the **capsules** beneath your shoulder. They yield a little further while the latex you have just moved away from **springs back**. Above them, the natural latex **Synchroniser** brings the whole mattress into step.',
        link: { label: 'Meet The Synchroniser', to: { t: 2, q: 6 } }, depth: { t: 4, q: 2 } } },
      selLine: 'Custom made to order', selImg: { file: 'home-bio-inside.webp', alt: 'Bio Comfort 100% natural latex mattress opened: the natural latex seven-zone Synchroniser above the capsule core' },
      tabBody: 'Air flows through the **vertical channels** in the 18 cm core and between the capsules. Above them, the **seven-zone latex Synchroniser** spreads your weight while each capsule responds to your movements.'
    }
  },
  'bio-comfort-dual-plush': {
    key: 'bio-comfort-dual-plush',
    name: 'Bio Comfort Dual',
    full: 'Bio Comfort Dual Plush',
    sub: 'Latest-Generation Dunlop / **100% Natural Latex Mattress & Topper** In One System',
    live: 775209253, test: null,
    host: { src: 'botanic-dual-plush/experience/dist/tv2/botanic-dual-plush-tv-f3c9dc7b2d171318b5aa.js', sha256: 'f3c9dc7b2d171318b5aa' },
    steps: [
      { role: 'size', kind: 'size', title: 'Choose Size', done: 'Edit Size', hint: 'Width and length', page: 'Experience TV / Size' },
      { role: 'firmness', kind: 'mix', title: 'Choose Firmness Mix', done: 'Edit Firmness Mix', hint: 'Light or Safe', page: 'Experience TV / Firmness Mix' },
      { role: 'cover', kind: 'cover', title: 'Choose Cover Fabric', done: 'Edit Cover Fabric', hint: 'Compare fabrics', page: 'Experience TV / Cover Fabric' },
      { role: 'finish', kind: 'finish', title: 'Choose Cover Finish', done: 'Edit Cover Finish', hint: 'Separate or one cover', page: 'Experience TV / Cover Finish' }
    ],
    /* key = the Dual host's own key for the shop's label (firmOf: 'soft' -> Medium + Soft, 'firm' -> Firm + Medium); show = the BC06 value text */
    firmness: { bands: [
      { name: 'Light', key: 'Medium + Soft', show: 'Medium + Soft', title: 'Light Mix', topper: 'Soft Topper', mattress: 'Medium Mattress', label: 'Under 60 kg' },
      { name: 'Safe', key: 'Firm + Medium', show: 'Firm + Medium', title: 'Safe Mix', topper: 'Medium Topper', mattress: 'Firm Mattress', label: '60 to under 95 kg' }],
      /* owner, 13 Dec: the system of Botanic Dual Plush (weight: under 60 kg, under 95 kg, then the third mix) without its Extra Firm mix:
         95 kg and over is individual guidance; weight limits 30–250 kg as in the parent */
      rule: 'botanic-dual', source: 'Botanic Dual Plush firmRec (Rev18), Extra Firm + Firm -> individual guidance' },
    selLine: '100% Natural Latex / 28 cm',
    reviewLine: '28 cm / Natural latex mattress 20 cm + natural latex topper 8 cm',
    reviewTitle: 'Your Bio Comfort Dual Plush',
    contactUrl: 'https://divinedunlop.com/contacts',   // owner, 13 Dec (K7)
    home: {
      kicker: '100% Natural Dunlop Latex Mattress + Topper', title: ['Bio Comfort', 'Dual Plush'], tag: ['A softer first touch.', 'Support beneath it.'],
      hero: { file: 'home-dual-hand.webp', pos: '62% 40%', alt: 'A hand presses into the natural latex Bio Support topper on a Bio Comfort 100% natural latex mattress' },
      points: [
        { id: 'topper', label: 'Topper', x: 58, y: 73, lx: 77, ly: 64, to: { t: 5, q: 1 }, title: 'How Does The Topper Feel?',
          body: 'The separate Bio Support topper gives you a softer first touch. The capsule mattress below provides the underlying support.' },
        { id: 'mattress', label: 'Mattress', x: 57, y: 91, lx: 78, ly: 86, to: { t: 8, q: 0 }, title: 'What Supports Me Beneath The Topper?',
          body: 'Beneath the topper, the seven-zone natural latex core responds locally to your weight while its continuous base supports you.' }
      ],
      link: { id: 'both', label: 'Explore Both Layers', to: { t: 1, q: 0 }, img: { file: 'home-dual-layers.webp', alt: 'The Bio Support topper lifted above the Bio Comfort capsule mattress' },
        body: 'A latex topper and a latex mattress, made together as one concept. The mattress carries your weight, the topper follows your shape. An 8 cm Bio Support topper on a 20 cm mattress: 28 cm.' },
      nat: { head: '100% Natural Latex', no: 'Pure Dunlop latex in both cores. No springs.', img: { file: 'home-latex-tapping.webp', alt: 'Natural latex milk collected from the rubber tree' }, eu: '**EU – UK** manufacturing process', direct: 'Directly from the **manufacturer**', custom: '**Custom** made to order' },
      selHead: 'Mattress and topper included', selLine: 'Custom made to order', tabPatch: { Comfort: { kicker: 'Our Most Breathable Latex Mattress' } }, selImg: { file: 'home-dual-layers.webp', alt: 'The natural latex Bio Support topper above the 100% natural latex Bio Comfort capsule mattress' },
      tabBody: 'The 18 cm capsule core provides **steady support**. Air circulates through vertical channels and the gaps between capsules. With the topper, you get the light, lifted feel of **Cloud Support**.'
    }
  }
};

/* Shared by both models: the lower half of the Welcome screen (BC08 p. 1–6) and the core photo with its two points */
/* The micro films (owner, 14 Dec): the three short films the Botanic television already shows, shared files on media.divinedunlop.com/videos/
   (no sound, 910 x 512, index first). Nothing is uploaded: the television only points at them. They sit in the left column of the questions
   they belong to, small and muted, never over a picture or a text. Question numbers are the same in both books. */
export const MICRO = {
  films: {
    zones: { file: 'natural-latex-7-zone-spinal-alignment.mp4', cap: 'Watch: the seven zones', alt: 'Short film, no sound: a woman lies on her side while seven natural latex support zones, from head to ankle, follow her spine' },
    origin: { file: 'natural-latex-milk-to-foam-origin.mp4', cap: 'Watch: the natural origin', alt: 'Short film, no sound: from the trees and the milky latex to natural Dunlop latex foam' },
    ventilation: { file: 'natural-latex-airflow-ventilation-channels.mp4', cap: 'Watch: air through latex', alt: 'Short film, no sound: a fine cloth lifts above open-cell natural latex to show how air moves' }
  },
  rules: [
    { film: 'zones', t: 5 }, { film: 'zones', t: 8, from: 3, to: 6 },     // Synchroniser / Dual Plush; Natural Support: Seven Zones group
    { film: 'ventilation', t: 7 },                                       // Ventilation
    { film: 'origin', t: 3, from: 4, to: 4 }, { film: 'origin', t: 10, from: 0, to: 0 }, { film: 'origin', t: 10, from: 4, to: 4 }   // Where natural latex begins; From sap to foam
  ]
};

export const HOME_SHARED = {
  /* the owner's capsule photographs (14 Dec), added to the gallery after the book's own views; to = the question each one opens */
  extraGallery: [
    { file: 'capsule-core-photo.webp', w: 1700, h: 1529, title: 'The Capsule Core', to: { t: 2, q: 0 },
      alt: 'Corner of a natural latex core: rows of latex capsule heads, each with its central opening, above a solid latex base with small air holes along its edge' },
    { file: 'capsule-3d-render.webp', w: 1565, h: 876, title: 'A Capsule In 3D', to: { t: 7, q: 0 },
      alt: 'Three latex capsule bodies side by side, each with a hollow top and an opening for air' },
    { file: 'capsule-channel-photo.webp', w: 1140, h: 876, title: 'Channels Between Capsules', to: { t: 2, q: 1 },
      alt: 'Capsule heads with their central openings and the channels that run between them' }
  ],
  core: { file: 'home-capsules.webp', alt: 'Close view of the latex capsule heads with their central openings and the gaps between them',
    points: [
      { id: 'air', label: 'Air Channel', x: 69, y: 43, lx: 79, ly: 13, to: { t: 2, q: 1 } },
      { id: 'gap', label: 'Flex Gap', x: 26, y: 55, lx: 20, ly: 79, to: { t: 2, q: 4 } }
    ] },
  tabs: [
    { name: 'Comfort', kicker: 'Inside The 18 cm Capsule Core', title: 'The Capsule Design', body: null,
      link: { label: 'How Air Moves Through The Core', to: { t: 7, q: 0 } }, depth: { t: 2, q: 0 } },
    { name: 'Adaptation', kicker: 'Inside The 18 cm Capsule Core', title: 'As You Turn',
      body: 'When you roll onto your side, more pressure falls on the **capsules** beneath your shoulder. They yield a little further while the latex you have just moved away from **springs back**.',
      link: { label: 'See How The Gaps Work', to: { t: 2, q: 4 } }, depth: { t: 4, q: 2 } },
    { name: 'Support', kicker: 'Inside The 18 cm Capsule Core', title: 'One Continuous Base',
      body: 'Each **capsule** is shaped from the same piece of **natural Dunlop latex**. Its head can flex locally while the **shared base** supports you across a much wider area.',
      link: { label: 'Explore Seven Zones', to: { t: 8, q: 3 } }, depth: { t: 8, q: 2 } }
  ],
  covers: ['cover-natural-cotton.webp', 'cover-cotton-wool.webp', 'cover-aloe-vera-cotton-viscose.webp', 'cover-cashmere-silver-ions.webp']
};
