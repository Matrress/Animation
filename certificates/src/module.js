/* The certificates module: one structure for every model, the look taken from the model (CSS variables --c-*). Plain functions, so that the television, the
   Classic View and this preview use the same code. S = { q: 'quick' | 'explore' | 'deep', id }. show(record) says which records may be seen. */
function certEsc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function certRich(s) { return certEsc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
function certModule(D, S, show, owner) {
  const E = certEsc, recs = D.records.filter(show), of = (c) => recs.filter((r) => r.category === c.id), flag = (r) => owner && r.status !== 'verified' ? '<i class="pv">Pending Verification</i>' : '';
  const chain = `<div class="chain"><h3>${E(D.statement.title)}</h3><p>${certRich(D.statement.text)}</p><small>${E(D.statement.note)}</small></div>`;
  const bar = `<div class="steps" role="tablist" aria-label="How much to read">${[['quick', 'Quick View'], ['explore', 'Explore Quality'], ['deep', 'Deep Dive']].map(([k, t]) => `<button role="tab" data-c="${k}" aria-selected="${S.q === k}">${t}</button>`).join('')}</div>`;
  let body = '';
  if (S.q === 'quick') body = `<div class="quick">${chain}<ol class="cats">${D.categories.map((c) => `<li><h4>${E(c.name)}</h4><p>${of(c).map((r) => E(r.name)).join('<br>') || E(c.short)}</p></li>`).join('')}</ol><button class="go" data-c="explore">Explore Quality</button></div>`;
  if (S.q === 'explore') { const h = recs.find((r) => r.id === D.highlight.record);
    body = `${h ? `<button class="baby" data-r="${h.id}"><b>${E(D.highlight.title)}</b><span>${E(D.highlight.text)}</span></button>` : ''}<div class="ex">${D.categories.map((c) => `<section><h4>${E(c.name)}</h4><p>${E(c.short)}</p>${of(c).map((r) => `<button class="rec" data-r="${r.id}"><b>${E(r.name)}</b><span>${E(r.short)}</span>${flag(r)}</button>`).join('')}</section>`).join('')}</div>`; }
  if (S.q === 'deep') { const r = recs.find((x) => x.id === S.id) || recs[0];
    body = !r ? chain : `<div class="deep"><nav aria-label="Documents">${D.categories.map((c) => of(c).length ? `<h5>${E(c.name)}</h5>` + of(c).map((x) => `<button data-r="${x.id}"${x === r ? ' aria-current="true"' : ''}>${E(x.name)}</button>`).join('') : '').join('')}</nav>
      <article><div class="mark" aria-hidden="true">${E(r.name)}</div><p class="kind">${E(r.kind)}</p><h3>${E(r.name)}</h3><p class="lead">${E(r.short)}</p><h5>What it means</h5><p>${E(r.means)}</p><h5>What it does not say</h5><p>${E(r.id === D.highlight.record ? D.highlight.limit : r.limits)}</p>
      <dl><dt>Issued by</dt><dd>${E(r.issuer)}</dd><dt>Covers</dt><dd>${E(r.materials || 'To be confirmed from the document')}</dd><dt>Number and validity</dt><dd>${E(r.number ? r.number + (r.validUntil ? ', valid until ' + r.validUntil : '') : 'To be confirmed from the document')}</dd></dl>${flag(r)}</article></div>`; }
  return `<header><h2>Quality & Certificates</h2><p>One quality standard. Individual product identity.</p>${bar}</header><div class="cb">${body}</div>`;
}
