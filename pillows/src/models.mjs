/* The six natural latex pillows: what differs between them, in one place. Sizes, options and names are the ones the shop states (26 Dec 2026). No price is written here.
   Every pillow stands on its own: its own product, its own page, its own palette (owner, 26 Dec 2026). A pillow has no firmness system: Classic and BIO Anatomic have the shop's one
   simple choice, Medium or Firm; the other four have none. */
export const MODELS = {
  classic: { live: 645868022, cert: 'pillow-classic', name: 'Classic', dims: [60, 40, 14], h: '14 cm', shape: 'Flat', support: true,
    url: 'https://divinedunlop.com/products/pillow-classic-100-latex-60x40x14-cm-23-6-x-15-7-x-5-5', line: 'Flat, full height',
    pal: ['#003B60', '#004976', '#F8FCFE', '#C2E3F0', '#E3F4FB', '#5A8AA3', '#1797C4'], sky: ['#F1FAFE', '#B4E1F2'] },
  bio: { live: 670336274, cert: 'pillow-bio', name: 'BIO Anatomic', dims: [60, 40, 12], h: '12–10 cm', shape: 'Wave', support: true,
    url: 'https://divinedunlop.com/products/pillow-bio-anatomic-60x40x12-10-cm-23-6-x-15-7-x-4-7-3-9', line: 'Wave, two heights',
    pal: ['#165277', '#0B3B45', '#F6F8FA', '#CFE2DE', '#EAF4F1', '#5F8088', '#1892B8'], sky: ['#F3F9F8', '#D3E6E3'] },
  thin: { live: 670249293, cert: 'pillow-thin', name: 'Classic Thin', dims: [60, 40, 7], h: '7 cm', shape: 'Flat', support: false,
    url: 'https://divinedunlop.com/products/pillow-classic-100-latex-thin-60x40x7-cm-23-6-x-15-7-x-2-8', line: 'Flat, low profile',
    pal: ['#003B63', '#0A5564', '#F7FBFB', '#CFE7E6', '#EAF7F7', '#5F8A92', '#1A9CC4'], sky: ['#F4FBFB', '#CFE9E9'] },
  king: { live: 670336950, cert: 'pillow-king', name: 'Classic 90 cm', dims: [90, 40, 14], h: '14 cm', shape: 'Flat', support: false,
    url: 'https://divinedunlop.com/products/pillow-classic-100-latex-90x40x14-cm-35-4-x-15-7-x-5-5', line: 'As wide as a single bed',
    pal: ['#0F4560', '#17607F', '#F5FAFD', '#C3DEEB', '#E0EFF7', '#5F8CA3', '#0B93CC'], sky: ['#EAF6FC', '#A9D6EC'] },
  'super-king': { live: 670344884, cert: 'pillow-super-king', name: 'Classic 150 cm', dims: [150, 40, 14], h: '14 cm', shape: 'Flat', support: false,
    url: 'https://divinedunlop.com/products/pillow-classic-100-latex-150x40x14-cm-59-1-x-15-7-x-5-5-super-king-size', line: 'As wide as a king-size bed',
    pal: ['#17364A', '#1D5C7E', '#F3F8FC', '#BCD7E8', '#DAEAF5', '#5C829C', '#0A86C6'], sky: ['#E3F1FA', '#8FC6E4'] },
  baby: { live: 670346291, cert: 'pillow-baby', name: 'Baby', dims: [50, 30, 6], h: '6 cm', shape: 'Flat', support: false,
    url: 'https://divinedunlop.com/products/100-latex-baby-pillow-30x50x6-cm', line: 'Low profile, from 12 months',
    pal: ['#2F4355', '#486270', '#F7FCFC', '#D0E6E8', '#E7F4F6', '#6E98A6', '#4A9DB6'], sky: ['#F3FAFB', '#CFE6EA'] }
};
export const ORDER = ['classic', 'bio', 'thin', 'king', 'super-king', 'baby'];
export const dimText = (k) => { const d = MODELS[k].dims; return k === 'bio' ? '60 × 40 × 12–10 cm' : k === 'baby' ? '30 × 50 × 6 cm' : d.join(' × ') + ' cm'; };
export const inches = (k) => ({ classic: '23.6 × 15.7 × 5.5 in', bio: '23.6 × 15.7 × 4.7–3.9 in', thin: '23.6 × 15.7 × 2.8 in', king: '35.4 × 15.7 × 5.5 in', 'super-king': '59.1 × 15.7 × 5.5 in', baby: '11.8 × 19.7 × 2.4 in' })[k];
/* The layout and the Classic View are the shared ones, drawn in seven colours by role; those become this pillow's colours in the finished file. */
export const ROLE = ['#234C68', '#2D5E7D', '#F7FAFB', '#D2E4EA', '#DDEBED', '#6E91AA', '#008CB4'];   /* dark · second ink · paper · line · soft · quiet · accent */
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(',');
export function painter(key) {
  const to = MODELS[key].pal, map = new Map(ROLE.map((h, i) => [h.slice(1), to[i].slice(1)])), rg = new Map(ROLE.map((h, i) => [rgb(h), rgb(to[i])]));
  return (s) => s.replace(/(#|%23)([0-9A-Fa-f]{6})\b/g, (m, p, h) => (map.has(h.toUpperCase()) ? p + map.get(h.toUpperCase()) : m)).replace(/(rgba?\()(\d+), ?(\d+), ?(\d+)/g, (m, p, r, g, b) => { const k = [r, g, b].join(','); return rg.has(k) ? p + rg.get(k) : m; });
}
