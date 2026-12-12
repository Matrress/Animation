/* Revision 17: the content of the new Experience TV, built from the owner's Explore PDFs (source/explore/*.json, read by
   tools/extract-explore.py). Every text is the approved copy of the reference screens, unchanged; only its arrangement on the
   screen is decided here. Owner's corrections of 12 Dec are applied: "What to expect" takes the place of 7-Zone in Explore,
   7-Zone opens from Support with its own button. */
const slug = (s) => s.toLowerCase().replace(/[®?]/g, '').replace(/\+/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const GROUP_IDS = {
  'Why Dual Plush?': 'why', 'Discover': 'discover', 'Comfort': 'comfort', 'Benefits': 'benefits', 'Support': 'support', 'Adaptation': 'adaptation',
  '7-Zone': 'zones', 'Ventilation': 'ventilation', 'Hypoallergenic': 'hygiene', 'Certifications': 'certs', 'Warranty': 'warranty', 'Quality': 'quality',
  'Delivery': 'delivery', 'Selection guide': 'guide',
};
/* the films of the project, by group (the same films the working TV plays) */
const FILM_GROUP = { discover: 'discover', benefits: 'benefits', adaptation: 'adaptation', zones: 'zones', ventilation: 'ventilation', quality: 'quality', certs: 'certs' };
/* film stills printed in the PDFs stand for the film itself (Dual Plush): xref -> film */
const STILL_FILM = { dp: { 113: 'adaptation', 136: 'zones', 150: 'ventilation' }, bo: {} };

/* PDF text arrives line by line: lines of one paragraph (same column, the next line down) are joined again; screen words of the
   reference PDFs ("View photo 5 / 13", "Watch the film", the film-preview caption) are not content and are left out */
const UI = /^(View photo\s+\d+\s*\/\s*\d+|Watch the film|F I L M\s+P R E V I E W|Film preview)$/i;
export function joinLines(items) {
  const out = [];
  for (const i0 of items) {
    if (UI.test(i0.t.trim())) continue;
    const i = Object.assign({}, i0);
    if (i.k === 'p' && !(i.sz < 17.4 && i.t.split(/\s+/).length <= 3)) {
      for (let j = out.length - 1; j >= 0 && j >= out.length - 6; j--) {
        const q = out[j];
        if (q.k !== 'p' || Math.abs(q.x - i.x) > 24 || Math.abs((q.sz || 0) - (i.sz || 0)) > 1.2) continue;
        const gap = i.y - (q.y2 || q.y);
        if (gap > 0 && gap < (i.sz || 17) * 1.75) { q.t = q.t.replace(/-$/, '') + (/-$/.test(q.t) ? '' : ' ') + i.t; q.y2 = i.y; i.k = 'merged'; }
        break;
      }
    }
    if (i.k !== 'merged') out.push(i);
  }
  return out.map((i) => { delete i.y2; return i; });
}
function blocks(items0, imgY) {
  const out = [];
  let it = joinLines(items0).filter((i) => i.k !== 'title').map((i) => /^0\d$/.test(i.t.trim()) && i.k !== 'num' ? Object.assign({}, i, { k: 'num' }) : i);
  /* step rows: a number, its heading, its tag and its text share a band of the page */
  const nums = it.filter((i) => i.k === 'num');
  if (nums.length >= 2 && nums.every((n) => Math.abs(n.y - nums[0].y) < 8)) {
    /* steps side by side: each number with the words under it (the nearest column) */
    const used = new Set(nums);
    const under = it.filter((i) => i.k !== 'num' && i.y > nums[0].y && i.y < nums[0].y + 150);
    const rows = nums.map((n) => ({ n: n.t, h: '', tag: '', ps: [] }));
    under.forEach((i) => { let best = 0, bd = 1e9; nums.forEach((n, j) => { const d = Math.abs(i.x + 70 - n.x); if (d < bd) { bd = d; best = j; } }); const r = rows[best]; if (!r.h) r.h = i.t; else r.ps.push(i.t); used.add(i); });
    const before = it.filter((i) => !used.has(i) && i.y < nums[0].y), after = it.filter((i) => !used.has(i) && i.y >= nums[0].y);
    return [...flow(before, imgY), { t: 'steps', rows, row: true }, ...flow(after, null)];
  }
  if (nums.length >= 2) {
    const used = new Set();
    const rows = nums.map((n, j) => {
      const lo = n.y - 28, hi = j + 1 < nums.length ? nums[j + 1].y - 28 : n.y + 70;
      const mine = it.filter((i) => i !== n && i.y >= lo && i.y < hi && i.k !== 'num' && i.x > n.x);
      mine.forEach((m) => used.add(m)); used.add(n);
      const h = mine.find((m) => m.k === 'h') || mine.find((m) => m.k === 'p');
      return { n: n.t, h: h ? h.t : '', tag: (mine.find((m) => m.k === 'tag') || {}).t || '', ps: mine.filter((m) => m !== h && m.k === 'p').map((m) => m.t) };
    });
    const before = it.filter((i) => !used.has(i) && i.y < nums[0].y - 28), after = it.filter((i) => !used.has(i) && i.y >= nums[0].y - 28);
    return [...flow(before, imgY), { t: 'steps', rows }, ...flow(after, null)];
  }
  /* a table: column captions over large values */
  const caps = it.filter((i) => i.k === 'cap'), bigs = it.filter((i) => i.k === 'big');
  if (caps.length >= 2 && bigs.length >= caps.length) {
    const cols = caps.map((c) => c.x).sort((a, b) => a - b);
    const ys = [...new Set(bigs.map((b) => b.y))].sort((a, b) => a - b);
    const rows = ys.map((y) => cols.map((x) => { const b = bigs.find((q) => q.y === y && Math.abs(q.x - x) < 60); return b ? b.t : ''; }));
    const top = Math.min(...caps.map((c) => c.y)), bottom = Math.max(...bigs.map((b) => b.y));
    const head = caps.slice().sort((a, b) => a.x - b.x).map((c) => c.t);
    const pre = it.filter((i) => i.y < top), post = it.filter((i) => i.y > bottom && i.k !== 'big');
    return [...flow(pre, imgY), { t: 'table', head, rows }, ...flow(post, null)];
  }
  return flow(it, imgY);
}
/* a word on a drawing of the reference page ("Comfort topper / Softer contact"), not a sentence of the answer */
const isLabel = (i) => i.k === 'p' && !/[.:;!?"”)]$/.test(i.t.trim()) && (i.t.split(/\s+/).filter(Boolean).length <= (i.sz < 17.4 ? 3 : 6) || /\s{2,}[\/·]\s{2,}/.test(i.t));
function flow(it, imgY) {
  const out = [];
  const last = {};   // the latest heading of each column: a paragraph under it, in its column, belongs to it
  for (const i of it) {
    if (i.k === 'num' || i.k === 'big') continue;
    const col = i.x >= 650 ? 2 : 1;
    if (isLabel(i)) { (out.labels = out.labels || []).push(i.t); continue; }
    if (i.k === 'cap' || i.k === 'tag') { out.push({ t: 'cap', text: i.t, col }); last[col] = null; continue; }
    if (i.k === 'h') { last[col] = { t: 'sec', h: i.t, ps: [], col, x: i.x }; out.push(last[col]); continue; }
    const sec = last[col];
    if (sec && Math.abs(i.x - sec.x) < 40) { sec.ps.push(i.t); continue; }
    out.push({ t: 'p', text: i.t, col });
    last[col] = null;
  }
  out.forEach((b) => delete b.x);
  return out;
}
function lead(items0, imgY) {
  /* the quick answer: the plain sentences right under the question, before the picture */
  const L = [], items = joinLines(items0);
  for (const i of items) {
    if (i.k === 'title') continue;
    if (i.k !== 'p' || isLabel(i)) break;
    if (imgY != null && i.y > imgY) break;
    L.push(i);
  }
  return L;
}

export function buildContent(model, explore, imgmap, D, extra) {
  const gal = D.gallery.map((g, i) => ({ url: g.url, alt: g.alt || '', label: g.label || '', i }));
  const photoUrl = D.photo.replace('__BASE__', 'https://media.divinedunlop.com/ddtv/');
  function vis(page, gid) {
    const im = page.imgs.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0];
    if (im) {
      const film = STILL_FILM[model][im.xref];
      if (film && D.videos && D.videos[film]) return { t: 'film', url: D.videos[film], key: film, y: im.y };
      const m = imgmap[String(im.xref)];
      if (m && m.url) {
        let gi = gal.findIndex((g) => g.url === m.url);
        if (gi < 0 && m.url === photoUrl) return { t: 'img', url: photoUrl, cut: true, w: m.w, h: m.h, y: im.y };
        return { t: 'img', g: gi, url: m.url, w: m.w, h: m.h, y: im.y };
      }
      if (extra.images && extra.images[String(im.xref)]) return Object.assign({ t: 'img', y: im.y }, extra.images[String(im.xref)]);
    }
    return null;
  }
  const groups = {}, order = [];
  for (const g of explore.groups) {
    const id = GROUP_IDS[g.label]; if (!id) throw new Error('unknown group ' + g.label);
    const subs = g.subs.map((s, si) => {
      const qv = vis(s.quick, id);
      const qi = joinLines(s.quick.items);
      const L = lead(qi, qv ? qv.y : null);
      const rest = qi.filter((i) => !L.some((l) => l.t === i.t && l.y === i.y));
      const qb = blocks(rest, qv ? qv.y : null);
      const parts = s.parts.map((p) => { const pv = vis(p, id); const b = blocks(p.items, pv ? pv.y : null); return { name: p.name, page: p.page, title: p.title, vis: pv, blocks: b, labels: b.labels || [] }; });
      return {
        id: slug(s.label), letter: s.letter || String.fromCharCode(65 + si), label: s.label,
        quick: { page: s.quick.page, title: s.quick.title, lead: L.map((i) => i.t).join(' '), vis: qv, blocks: qb, labels: qb.labels || [] },
        parts,
      };
    });
    groups[id] = { id, label: g.label, subs, film: FILM_GROUP[id] && D.videos && D.videos[FILM_GROUP[id]] ? D.videos[FILM_GROUP[id]] : null };
    order.push(id);
  }
  /* owner, 12 Dec: "What to expect" in the place of 7-Zone, with the comfort answers: what to expect, the first touch and the support */
  const pick = (gid, label) => { const s = groups[gid].subs.find((x) => x.label === label); if (!s) throw new Error('expect: ' + gid + '/' + label); return Object.assign({}, s, { from: gid }); };
  const EXPECT = model === 'dp'
    ? [pick('comfort', 'What to expect'), pick('why', 'Combined comfort'), pick('support', 'How support feels'), pick('adaptation', 'How it feels')]
    : [pick('comfort', 'What to expect'), pick('adaptation', 'How it feels'), pick('support', 'How support feels')];
  groups.expect = { id: 'expect', label: 'What to expect', subs: EXPECT.map((s, i) => Object.assign({}, s, { letter: String.fromCharCode(65 + i) })), film: D.videos && D.videos.expect || null };
  groups.zones.under = 'support';
  /* the numbered zone drawings of the reference pages are drawings, not steps: the seven zones are shown from the model's own zone list */
  const zch = (D.chapters || []).find((c) => c.id === 'zones'), zmap = zch && (zch.panels || []).find((p) => p.kind === 'zones');
  const ZL = model === 'dp' && D.zonesDp ? D.zonesDp.zones.map((z) => [z[0], z[1]]) : zmap ? zmap.items.map((z) => [z.n, z.note]) : null;
  for (const g of Object.values(groups)) for (const s of g.subs) for (const pg of [s.quick, ...s.parts]) {
    let had = false;
    pg.blocks = pg.blocks.flatMap((b) => {
      if (b.t !== 'steps') return [b];
      const junk = b.rows.some((r) => !r.h || /^\d+$/.test(r.h)) || (g.id === 'zones' && b.rows.length >= 5);
      if (!junk) return [b];
      if (g.id === 'zones' && ZL && !had) { had = true; return [{ t: 'zones', rows: ZL }]; }
      return [];
    });
  }
  const band = model === 'dp'
    ? [['discover', 'why', 'comfort', 'benefits', 'support', 'adaptation'], ['expect', 'ventilation', 'hygiene', 'quality', 'delivery']]
    : [['discover', 'comfort', 'benefits', 'support', 'adaptation', 'expect'], ['ventilation', 'hygiene', 'certs', 'warranty', 'delivery']];
  const allOrder = model === 'dp'
    ? ['discover', 'why', 'comfort', 'benefits', 'support', 'zones', 'adaptation', 'expect', 'ventilation', 'hygiene', 'quality', 'delivery', 'guide']
    : ['discover', 'comfort', 'benefits', 'support', 'zones', 'adaptation', 'expect', 'ventilation', 'hygiene', 'certs', 'warranty', 'delivery'];
  /* the gallery: every photograph and the topic it belongs to (the first answer that shows it) */
  const gtopic = gal.map(() => null);
  for (const gid of allOrder) for (const s of groups[gid].subs) for (const pg of [s.quick, ...s.parts]) {
    const v = pg.vis; if (v && v.t === 'img' && v.g >= 0 && !gtopic[v.g]) gtopic[v.g] = { g: s.from || gid, s: s.id };
  }
  return { model, band, allOrder, groups, gallery: gal.map((g, i) => Object.assign(g, { topic: gtopic[i] })), photo: photoUrl, videos: D.videos || {} };
}
