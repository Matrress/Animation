/* The three toppers: what differs between them, in one place. Thicknesses, options and names are the ones the shop and the live pages state (26 Dec 2026). No price is written here. */
const c = { cm: 1, k: 'cover' }, L = (cm, t) => ({ cm, k: 'latex', t: t || '' });
export const MODELS = {
  'bio-support': { live: 647618428, cert: 'bio-support-topper', name: 'Bio Support', depths: [8, 10, 12, 14], mid: 10, rows: (d) => [c, L(d - 2), c], steps: ['size', 'depth', 'firmness', 'cover'], coverName: 'COVERS', firmName: 'FIRMNESS BY BODY WEIGHT' },
  'bio-support-dual': { live: 644988233, cert: 'bio-support-dual-topper', name: 'Bio Support Dual', depths: [10, 12, 14], mid: 12, rows: (d) => [c, L((d - 2) / 2), L((d - 2) / 2), c], steps: ['size', 'depth', 'firmness', 'cover'], coverName: 'COVERS', firmName: 'FIRMNESS' },
  'partners-topper': { live: 830537767, cert: 'partners-topper', name: 'Partners Topper', depths: [10, 12, 14, 16], mid: 12, rows: (d) => [c, L(2), { cm: d - 4, k: 'latex', split: ['Medium', 'Firm'] }, c], steps: ['size', 'depth', 'cover'], coverName: 'COVER' }
};
/* The layout, the figures and the Classic View are Ambient's; its colours become this model's colours, by role, in the finished file. */
const ROLE = ['#234C68', '#2D5E7D', '#F7FAFB', '#D2E4EA', '#DDEBED', '#6E91AA', '#008CB4'];   /* dark · second ink · paper · line · soft · quiet · accent */
const BIO = ['#154963', '#3F627A', '#EEF5FC', '#C6DBE8', '#D8E9F4', '#5C8299', '#006591'], PAR = ['#134A70', '#34617F', '#F4F9FD', '#C5DCEB', '#DCECF7', '#5B87A6', '#2878AE'];
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(',');
export function painter(key) {
  const to = key === 'partners-topper' ? PAR : BIO, map = new Map(ROLE.map((h, i) => [h.slice(1), to[i].slice(1)])), rg = new Map(ROLE.map((h, i) => [rgb(h), rgb(to[i])]));
  return (s) => s.replace(/(#|%23)([0-9A-Fa-f]{6})\b/g, (m, p, h) => (map.has(h.toUpperCase()) ? p + map.get(h.toUpperCase()) : m)).replace(/(rgba?\()(\d+), ?(\d+), ?(\d+)/g, (m, p, r, g, b) => { const k = [r, g, b].join(','); return rg.has(k) ? p + rg.get(k) : m; });
}
