/* Revision 19.2: the owner's content revision (15 December), applied to the book before it is compiled.
   Source of record: source/rev192/content.json (the owner's JSON, unchanged) and his written Preview corrections (PREVIEW below,
   which take priority over the JSON's opening copy). Rules from the JSON, followed literally:
   - match by product, section and current button; check the product id; keep the book's internal keys (pages, routes, figures);
   - the display label replaces the button label; the Quick Answer replaces the lead; each Deep Dive title and text replaces the
     existing detail title and body, in order;
   - an entry whose detail count does not match (and is not the owner's named exception) is ambiguous: left untouched and reported;
   - What to Expect reuses the shared answers (whole answer, each detail);
   - the existing emphasis is kept: a phrase that was bold in the old text is bold again where it appears in the new text.
   Nothing here touches selection, prices, product data or the selection guide. */

export const PREVIEW = {
  /* BOTANIC ORIGINAL: the headline stays verbatim; the text under it and the three Preview tabs are the owner's */
  'botanic': {
    title: ['Original Dunlop Solution', 'for Healthy Sleep'],
    text: '100% Natural Latex Mattresses for the Best **Support**, **Adaptation** and **Ventilation.**',
    tabs: [
      { title: 'Comfort Is a Balance',
        body: 'Comfort is the balance between **Support**, **Adaptation** and **Ventilation.** These are the three essential factors that make a **100% Natural Latex Mattress** a comfortable environment for **healthy**, **quality sleep.**' },
      { title: 'Instant Reflex Adaptation',
        body: 'Adaptation is also a form of support.\nThe elasticity of **100% natural latex** allows it to **respond immediately** to your body across all **seven zones**, without waiting for your body heat to activate its response.\nThe latex adapts to your contours, allowing your **muscles to relax**, while its localised response helps **reduce the transfer of movement** to your sleeping partner.' },
      { title: 'The Foundation of Healthy Sleep',
        body: '**Support** carries your body and helps maintain the **natural alignment** of your skeletal system.\nThe **high density** and **elasticity** of natural latex bring together two essential qualities. The ability to support your body and the ability to **adapt to it immediately.**\nYou remain **supported close to the surface**, without excessive sinking.' }
    ]
  },
  /* BOTANIC DUAL PLUSH: the headline and the text under it are the owner's; the three tabs keep the approved version */
  'botanic-dual-plush': {
    /* the headline verbatim, broken so both lines fit the column beside the film (one size for both lines) */
    title: [{ t: 'Adaptive Latex Topper and', size: 39.1 }, { t: 'Supportive Latex Mattress', size: 39.1 }],
    text: 'The function of the **Organic Latex Topper** is to provide **greater adaptation.** The function of the **Organic Latex Mattress** is to provide **support.**',   /* Revision 19.3 (owner, 15 Dec): the line "Together, they create a natural Cloud Comfort system for healthy, quality sleep." is taken out of the start */
    tabs: null
  }
};

const plain = (s) => String(s || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* the bold phrases of the old text, carried onto the new text (each as often as it was bold before, first occurrences first) */
export function carryBold(oldText, newText) {
  const want = new Map();
  String(oldText || '').replace(/\*\*([\s\S]+?)\*\*/g, (m, p) => { const k = p.replace(/[\s.,;:!?]+$/, '').trim(); if (k) want.set(k, (want.get(k) || 0) + 1); return m; });
  let out = newText;
  [...want.keys()].sort((a, b) => b.length - a.length).forEach((k) => {
    let n = want.get(k);
    out = out.replace(new RegExp('(^|[^\\w*])(' + esc(k) + ')(?![\\w*])', 'g'), (m, pre, w, at, all) => {
      if (n <= 0) return m;
      const before = all.slice(0, at + pre.length); if ((before.match(/\*\*/g) || []).length % 2) return m;   // already inside bold
      n--; return pre + '**' + w + '**';
    });
  });
  return out;
}

export function applyContent(key, book, live, sup) {
  const rep = { applied: [], untouched: [], notInJson: [], flags: [], whatToExpect: [] };
  const m = sup.models.find((x) => x.product_id === live);
  if (!m) throw new Error('content revision: no entry for product ' + live + ' (' + key + ')');
  const lc = (s) => String(s || '').toLowerCase().trim();
  const find = (section, label) => {
    const hits = [];
    book.topics.forEach((t) => { if (t.title === section) t.questions.forEach((q) => { if (lc(q.label) === lc(label)) hits.push(q); }); });
    return hits;
  };
  const byRef = {}, done = new Set();

  /* the details of one entry, in order; the owner's exception: two passages with the same reference share one detail screen */
  function details(e, q) {
    const g = [];
    e.deep_dive.forEach((d) => { const last = g[g.length - 1]; if (last && last.ref === d.ref) last.parts.push(d); else g.push({ ref: d.ref, parts: [d] }); });
    if (g.length !== (q.dd || []).length) return null;
    return g.map((x) => ({ h: x.parts[0].title, text: x.parts.map((d, i) => (i ? '**' + d.title + '**\n' : '') + d.text).join('\n') }));
  }

  m.topics.forEach((e) => {
    const hits = find(e.section, e.current_button);
    const id = e.section + ' / ' + e.button;
    if (hits.length !== 1) { rep.untouched.push(id + ': ' + hits.length + ' matches in the active book'); return; }
    const q = hits[0], dd = details(e, q);
    if (!dd) { rep.untouched.push(id + ': ' + e.deep_dive.length + ' Deep Dive passages supplied, ' + (q.dd || []).length + ' detail screens in the active version'); return; }
    if (plain(q.lead) === plain(e.quick_answer) && dd.every((d, i) => plain(q.dd[i].b) === plain(d.text) && plain(q.dd[i].h) === plain(d.h)) && q.label === e.button) { done.add(q); byRef[e.ref] = q; rep.applied.push(id + ' (already identical)'); return; }
    q.label = e.button;
    q.lead = carryBold(q.lead, e.quick_answer);
    dd.forEach((d, i) => { q.dd[i].b = carryBold(q.dd[i].b, d.text); q.dd[i].h = d.h; });
    done.add(q); byRef[e.ref] = q; rep.applied.push(id);
  });

  /* What to Expect: the shared answers, whole */
  const wte = book.topics.find((t) => t.title === 'What to Expect');
  Object.entries(m.what_to_expect || {}).forEach(([to, from]) => {
    const src = byRef[from];
    const e = m.topics.find((x) => x.ref === from);
    if (!src || !wte) { rep.untouched.push('What to Expect ' + to + ': shared answer ' + from + ' not applied'); return; }
    const t = wte.questions.filter((q) => lc(q.label) === lc(e.current_button));
    if (t.length !== 1 || (t[0].dd || []).length !== src.dd.length) { rep.untouched.push('What to Expect / ' + e.button + ': no single matching screen'); return; }
    const q = t[0];
    q.label = src.label; q.lead = src.lead;
    src.dd.forEach((d, i) => { q.dd[i].h = d.h; q.dd[i].b = d.b; });
    done.add(q); rep.whatToExpect.push('What to Expect / ' + q.label + ' = ' + e.section + ' / ' + e.button);
  });

  book.topics.forEach((t) => t.questions.forEach((q) => { if (!done.has(q)) rep.notInJson.push(t.title + ' / ' + q.label); }));

  /* the Preview: the opening line under the headline and (Original) the three tabs, each opening the reused topic's Deep Dive */
  const P = PREVIEW[key], o0 = book.overview[0];
  if (o0.title.length !== P.title.length) throw new Error('content revision: the headline has ' + o0.title.length + ' lines');
  P.title.forEach((t, i) => { if (typeof t === 'string') o0.title[i].t = t; else { o0.title[i].t = t.t; o0.title[i].size = t.size; } });
  o0.kicker = m.opening.material.toUpperCase();
  o0.text = P.text;
  rep.reuse = {};
  if (P.tabs) P.tabs.forEach((x, i) => {
    const o = book.overview[i];
    o.q.title = x.title; o.q.body = x.body;
    const src = byRef[m.opening.tabs[i].reuse_deep_dive];
    if (src && src.dd && src.dd[0]) rep.reuse[i] = src.dd[0].page;
  });
  return rep;
}
