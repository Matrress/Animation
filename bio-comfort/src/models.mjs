/* The two Bio models: what differs between them, in one place. Everything else comes from the BC06 book (source/<model>/book.json)
   and, at run time, from the shop's own options. No price, no option text and no product fact is decided here that the shop or the
   book does not already state; where the sources disagree, the decision is written down (PROJECT_STATUS.md, K-numbers). */

export const MODELS = {
  'bio-comfort': {
    key: 'bio-comfort',
    name: 'Bio Comfort',
    full: 'Bio Comfort',
    sub: 'Latest-Generation Dunlop / 100% Natural Latex Mattress',
    live: 644897086, test: 881153238,
    host: { src: 'botanic-dual-plush/experience/dist/tv2/botanic-tv-98b1fc000afb7b52177f.js', sha256: '98b1fc000afb7b52177f' },
    /* the steps in the order the book (and the shop) asks them; role = the shop option it sets (host ROLE) */
    steps: [
      { role: 'size', kind: 'size', title: 'Choose Size', done: 'Edit Size', hint: 'Width and length', page: 'Experience TV / Size' },
      { role: 'depth', kind: 'depth', title: 'Choose Depth', done: 'Edit Depth', hint: '23 cm or 26 cm', page: 'Experience TV / Depth' },
      { role: 'firmness', kind: 'firmness', title: 'Choose Firmness', done: 'Edit Firmness', hint: 'Soft, Medium or Firm', page: 'Experience TV / Firmness' },
      { role: 'cover', kind: 'cover', title: 'Choose Cover', done: 'Edit Cover', hint: 'Compare fabrics', page: 'Experience TV / Cover' }
    ],
    /* K3 (open): the bands the BC06 book prints on the firmness card. Weight decides; height only checks that the guide applies.
       Outside the bands or the limits -> Individual Guidance (no Extra Firm in Bio). */
    firmness: { bands: [{ name: 'Soft', min: 30, max: 48, label: 'Up to 48 kg' }, { name: 'Medium', min: 49, max: 83, label: '49 to 83 kg' }, { name: 'Firm', min: 84, max: 114, label: '84 to 114 kg' }],
      height: [120, 230], source: 'BC06 book p.197 (provisional, K3)' },
    depthNames: { 23: 'Deep Adaptive Comfort', 26: 'Premium Deep Comfort' },
    reviewLine: '{depth} / Integrated Seven-Zone Synchroniser',   // {depth} = the chosen depth, e.g. 23 cm
    reviewTitle: 'Your Bio Comfort'
  },
  'bio-comfort-dual-plush': {
    key: 'bio-comfort-dual-plush',
    name: 'Bio Comfort Dual',
    full: 'Bio Comfort Dual Plush',
    sub: 'Latest-Generation Dunlop / 100% Natural Latex Mattress & Topper In One System',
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
      { name: 'Light', key: 'Medium + Soft', show: 'Medium + Soft', title: 'Light Mix', topper: 'Soft Topper', mattress: 'Medium Mattress', min: 30, max: 59.99, label: 'Under 60 kg' },
      { name: 'Safe', key: 'Firm + Medium', show: 'Firm + Medium', title: 'Safe Mix', topper: 'Medium Topper', mattress: 'Firm Mattress', min: 60, max: 94.99, label: '60 to under 95 kg' }],
      height: [120, 230], source: 'BC06 START_HERE: Light <60 kg, Safe 60 to <95 kg, 95 kg and above: consultation' },
    selLine: '28 cm / Mattress + Topper',
    reviewLine: '28 cm / Mattress 20 cm + Bio Support Topper 8 cm',
    reviewTitle: 'Your Bio Comfort Dual Plush'
  }
};
