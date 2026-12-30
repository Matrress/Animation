/* "The cover adds 2 cm": one small drawing and one sentence, the same on every model (owner, 25 Dec 2026). Used by ambient/standard and wording/covers.mjs.
   Kept short on purpose: the Bio Comfort description stands close to the bridge's limit of 250 000 characters. */
export function coverNote(o) {
  return `<div class="dd-cvh" style="display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin:12px 0;padding:14px 16px;border-radius:12px;background:${o.paper};border:1px solid ${o.cover}">` +
    `<svg viewBox="0 0 176 82" width="150" height="70" style="flex:none" aria-hidden="true"><g stroke="${o.line}" stroke-width="1.5"><rect x="4" y="17" width="112" height="48" fill="${o.core}"></rect><path d="M4 5h112v11H4zM4 66h112v11H4z" fill="${o.cover}"></path><path d="M20 24v18M52 24v18M84 24v18M36 40v18M68 40v18M100 40v18M122 5h10M127 5v11M122 16h10M122 66h10M127 66v11M122 77h10" fill="none"></path></g><g font-size="13" fill="${o.ink}"><text x="138" y="15">1 cm</text><text x="138" y="76">1 cm</text></g></svg>` +
    `<p style="flex:1 1 200px;margin:0;color:${o.ink}"><strong>${o.head || 'Every cover adds about 2\u00a0cm to the height.'}</strong><br>1\u00a0cm above the latex and 1\u00a0cm below it.${o.example ? ' ' + o.example : ''}</p></div>`;
}
