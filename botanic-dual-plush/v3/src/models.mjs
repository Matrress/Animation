/* The two Botanic models of Version 3: what differs between them, in one place. Every text of the reading comes from the model's own
   V3 book (source/<model>/book.json, made by tools/extract-v3.py); every option, price and stock state comes from the shop at run time.
   Nothing here decides a size, depth, firmness, cover or price: the values below are the book's own words and the rules already in force
   in the published Revision 18 (cited at each one). Where the book and Revision 18 disagree, docs/STATE.md lists the decision (K-numbers). */

const MEDIA = 'https://media.divinedunlop.com/';

export const MODELS = {
  'botanic-dual-plush': {
    key: 'botanic-dual-plush',
    live: 775209252,
    pdf: 'Botanic_Dual_Plush_v3.pdf',
    /* the published Revision 18 bundle whose start (configuration, firmness core, selection rules) and host (the Ecwid binding) are reused */
    host: { src: 'botanic-dual-plush/experience/dist/tv2/botanic-dual-plush-tv-f3c9dc7b2d171318b5aa.js', sha256: 'f3c9dc7b2d171318b5aa' },
    /* V3 p. 291: background, text, active line, dark accent, selected field; the scene is pure white */
    palette: { bg: '#F8F5F1', text: '#392F2B', line: '#D6BCA7', dark: '#784E3D', sel: '#F3E9DF', ink2: '#6E5E56', mute: '#ECE6E1' },
    name: ['Botanic', 'Dual Plush'], sub: 'Custom 100% Organic Latex Mattress & Latex Topper',
    steps: [
      { role: 'size', kind: 'size', title: 'Choose Size', hint: 'Width and length' },
      { role: 'depth', kind: 'depth', title: 'Choose Depth', hint: '23 or 28 cm' },
      { role: 'firmness', kind: 'mix', title: 'Choose Mix', hint: 'Latex mattress + latex topper' },
      { role: 'cover', kind: 'covers', title: 'Choose Covers', hint: 'Fabric and finish', also: 'finish' }
    ],
    /* V3 p. 293: 23 cm = 18 + 5, 28 cm = 20 + 8 (the book's step page words) */
    depths: { 23: { short: '18 cm + 5 cm', line: '18 cm latex mattress + 5 cm latex topper' }, 28: { short: '20 cm + 8 cm', line: '20 cm latex mattress + 8 cm latex topper' } },
    /* V3 p. 293: Light Mix = Medium + Soft, Safe Mix = Firm + Medium, Power Mix = Extra Firm + Firm; the mattress is always named first.
       key = the Revision 18 host's own key for the shop's label (firmOf). Weight bands: Revision 18 (firmRec: under 60, under 95, then
       Power; limits 30–250 kg) with its card words ("Recommended under 60 kg", "60 to 95 kg", "95 kg and over"). */
    firmness: { rule: 'dual', bands: [
      { key: 'Medium + Soft', title: 'Light Mix', show: 'Medium + Soft', label: 'Under 60 kg' },
      { key: 'Firm + Medium', title: 'Safe Mix', show: 'Firm + Medium', label: '60 to 95 kg' },
      { key: 'Extra Firm + Firm', title: 'Power Mix', show: 'Extra Firm + Firm', label: '95 kg and over' }] },
    finishes: [{ name: 'Separate Covers', line: 'Lift and handle each piece separately.' }, { name: 'One Shared Cover', line: 'Keep both pieces in one outer cover.' }],
    /* V3 p. 292: V1 plays muted in Overview and Discover; the full film is the model's own YouTube film */
    film: { preview: MEDIA + 'ddtv/dual-plush-main-loop-faststart-73957f6bc0b92a0e8cda.mp4', secs: 5, youtube: 'FSw83eJfTzc' },
    contactUrl: 'https://divinedunlop.com/contacts'
  },
  botanic: {
    key: 'botanic',
    live: 831592302,
    pdf: 'Botanic_Original_v3.pdf',
    host: { src: 'botanic-dual-plush/experience/dist/tv2/botanic-tv-98b1fc000afb7b52177f.js', sha256: '98b1fc000afb7b52177f' },
    /* V3 p. 211 (Original) */
    /* Revision 19.3 (owner, 15 Dec, after his reference image of the Botanic custom-made hero: olive-brown #42423A, cream #FBFBEF, lime #AFC153):
       the page is cream and olive-brown; the green is an accent only (the name, one button, small marks), at most a tenth of any screen; the selection is dark */
    palette: { bg: '#F1EFE2', w: '#FBFBEF', text: '#42423A', dark: '#58584A', line: '#CFCDBB', sel: '#E9E7D8', ink2: '#6D6D5E', mute: '#E5E3D4', acc: '#AFC153', acc2: '#5F7021', acct: '#2B2B24', uline: '#42423A', fbl: '#D3D1BF', dsel: 1 },
    name: ['Botanic', 'Original'], sub: 'Custom 100% Organic Latex Mattress',
    steps: [
      { role: 'size', kind: 'size', title: 'Choose Size', hint: 'Width and length' },
      { role: 'depth', kind: 'depth', title: 'Choose Depth', hint: '20, 24 or 26 cm' },
      { role: 'firmness', kind: 'firmness', title: 'Choose Firmness', hint: 'Personal guidance' },
      { role: 'cover', kind: 'cover', title: 'Choose Cover', hint: 'Compare fabrics' }
    ],
    /* the book's step page: the Synchroniser is built in at 24 and 26 cm only; at 20 cm there is none (V3 p. 193, 213) */
    depths: { 20: { short: 'Zoned core', line: 'Zoned core without Synchroniser' }, 24: { short: 'With Synchroniser', line: 'Includes the integrated Synchroniser' }, 26: { short: 'With Synchroniser', line: 'Includes the integrated Synchroniser' } },
    /* Revision 18: DDFirmnessCore of the approved start (weight and height); the card ranges are the description's own (owner, 12 Dec:
       Medium 49–83 kg); an Extra Firm suggestion is shown with the specialist note, as in Revision 18; limits 30–250 kg, 120–230 cm */
    firmness: { rule: 'original', bands: [
      { key: 'Soft', title: 'Soft', label: 'Up to 48 kg' }, { key: 'Medium', title: 'Medium', label: '49–83 kg' },
      { key: 'Firm', title: 'Firm', label: '84–114 kg' }, { key: 'Extra Firm', title: 'Extra Firm', label: '115 kg and over' }] },
    film: { preview: MEDIA + 'videos/botanic-natural-latex-mattress-premium-presentation-loop.mp4', secs: 12, youtube: 'j-cXNcRgJ-A' },
    contactUrl: 'https://divinedunlop.com/contacts'
  }
};

/* the four fabrics, in the host's order (coverOf: 0 cotton, 1 cotton / wool, 2 aloe vera, 3 cashmere); names as the V3 step pages write them */
export const FABRICS = ['Natural Cotton', 'Double-Sided Cotton / Wool', 'Aloe Vera Blend', 'Cashmere + Silver Ions'];

/* V3 p. 292: the topic clips, each only in its own topic. The book shows each clip as its poster (the picture with this content hash);
   the clip itself loads only when asked for. V6 makes no prediction of years of life. */
export const CLIPS = {
  '69628a40c697b549': { id: 'V2', t0: 0.8, file: MEDIA + 'videos/natural-latex-milk-to-foam-origin.mp4', cap: 'Natural Origin', alt: 'Short film, no sound: latex collected from the rubber tree and made into natural Dunlop latex foam' },
  '21c46a55504574f6': { id: 'V3', fit: 'contain', file: MEDIA + 'videos/natural-latex-elasticity-adjustable-bed.mp4', cap: 'On an Adjustable Base', alt: 'Short film, no sound: a natural latex mattress bending with an adjustable bed base' },
  '4a2b21677d2e8623': { id: 'V4', t0: 0.5, file: MEDIA + 'videos/natural-latex-7-zone-spinal-alignment.mp4', cap: 'The Seven Zones', alt: 'Short film, no sound: seven support zones from head to ankle beneath a sleeper' },
  '6c423922a08a738d': { id: 'V5', file: MEDIA + 'videos/natural-latex-airflow-ventilation-channels.mp4', cap: 'Air Through Latex', alt: 'Short film, no sound: a fine cloth lifts above open-cell natural latex to show how air moves' },
  '01f4660ca711fa30': { id: 'V6', file: MEDIA + 'videos/natural-latex-durability-pressure-test.mp4', cap: 'Under Load', alt: 'Short film, no sound: natural latex compressed under load and recovering' }
};
/* the model films' posters (V1 Dual Plush, V0 Original): in the reading they are the model's own preview loop */
export const PREVIEW_POSTERS = { 'c41032a74adc9619': 'botanic-dual-plush', '41d539a60c436a1d': 'botanic' };
