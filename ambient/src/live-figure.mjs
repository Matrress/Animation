/* Ambient's figures made of words (cards, bars, a table): live text in the page, never baked into a picture, so they translate and stay readable.
   One drawing for the television (engine patch) and for the Classic View. No outside value is used: rows, numbers and widths come from content.mjs. */
export const LIVE_FN = String.raw`function liveFig(f, esc) {
      var h = '';
      if (f.head && typeof f.head === 'string') h += '<p class="lfh">' + esc(f.head) + '</p>';
      if (f.live === 'cards') h += '<ul class="lfc n' + f.cards.length + (f.cards[0].img ? ' im' : '') + '">' + f.cards.map(function (c, i) {
        var dots = ''; if (f.dots) { for (var k = 0; k <= i; k++) dots += '<s></s>'; dots = '<i class="lfd" aria-hidden="true">' + dots + '</i>'; }
        return '<li' + (c.on ? ' class="on"' : '') + '>' + (c.img ? '<img src="' + esc(c.img) + '" alt="" loading="lazy" draggable="false">' : '') + dots + (f.num ? '<i class="lfn">0' + (i + 1) + '</i>' : '') + '<b>' + esc(c.t) + '</b>' + (c.v ? '<strong>' + esc(c.v) + '</strong>' : '') + (c.s ? '<small>' + esc(c.s) + '</small>' : '') + '</li>'; }).join('') + '</ul>';
      if (f.live === 'bars') h += '<ul class="lfb">' + f.rows.map(function (r) {
        return '<li' + (r.on ? ' class="on"' : '') + '><b>' + esc(r.n) + '</b><span class="tr" aria-hidden="true"><i style="width:' + r.p.toFixed(2) + '%"></i>' + (r.coir ? '<i class="co"></i>' : '') + '</span><em>' + esc(r.v) + '</em></li>'; }).join('') + '</ul>';
      if (f.live === 'table') h += '<table class="lft c' + f.head.length + '"><thead><tr>' + f.head.map(function (x) { return '<th scope="col">' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' + f.rows.map(function (r) {
        return '<tr>' + r.map(function (x, i) { return i ? '<td>' + esc(x) + '</td>' : '<th scope="row">' + esc(x) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
      return h + (f.foot ? '<p class="lff">' + esc(f.foot) + '</p>' : '');
    }`;
/* one stylesheet for both: k = the length unit ("u" for the television, "px" for the page), at = the scope */
export function liveCss(at, k) {
  const r = (sel, css) => sel.split(',').map((x) => at + ' ' + x.trim()).join(',') + '{' + css.replace(/(\d*\.?\d+)U/g, '$1' + k) + '}\n';
  return r('.lfh', 'margin:0;font-size:14.5U;font-weight:600;color:#2D5E7D') + r('.lff', 'margin:0;font-size:12.5U;color:#2D5E7D') +
    r('.lfc', 'list-style:none;margin:0;padding:0;display:grid;gap:10U;flex:1;min-height:0;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column') +
    r('.lfc li', 'margin:0;background:#FFFFFF;border:1U solid #D2E4EA;border-radius:12U;padding:10U 12U;display:flex;flex-direction:column;justify-content:center;gap:4U;color:#234C68;text-align:left;min-width:0') +
    r('.lfc li.on', 'background:#234C68;border-color:#234C68;color:#FFFFFF') + r('.lfc b', 'font-size:16U;font-weight:600;line-height:1.2;color:inherit') + r('.lfc strong', 'font-size:27U;font-weight:600;line-height:1.1;color:inherit') +
    r('.lfc small', 'font-size:13.5U;line-height:1.3;color:inherit') + r('.lfn', 'font-style:normal;font-size:14U;font-weight:600;color:#2D5E7D') + r('.lfd', 'display:flex;gap:5U') + r('.lfd s', 'display:block;width:9U;height:9U;border-radius:50%;background:#008CB4') +
    r('.lfc.im li', 'padding:0 0 9U;overflow:hidden;justify-content:flex-start;gap:7U') + r('.lfc.im img', 'display:block;width:100%;flex:1;min-height:0;object-fit:cover') + r('.lfc.im b', 'font-size:13U;padding:0 9U') +
    r('.lfb', 'list-style:none;margin:0;padding:0;display:flex;flex-direction:column;justify-content:center;gap:11U;flex:1') + r('.lfb li', 'margin:0;padding:0;display:grid;grid-template-columns:118U minmax(0,1fr) 118U;align-items:center;gap:12U;color:#234C68') +
    r('.lfb b', 'font-size:15U;font-weight:600') + r('.lfb em', 'font-style:normal;font-size:16U;font-weight:600') + r('.lfb .tr', 'display:flex;height:22U;border-radius:7U;background:#FFFFFF;overflow:hidden;box-shadow:inset 0 0 0 1U #D2E4EA') +
    r('.lfb .tr i', 'display:block;height:100%;background:#6E91AA') + r('.lfb li.on .tr i', 'background:#234C68') + r('.lfb .tr i.co', 'width:8%;background:repeating-linear-gradient(135deg,#234C68 0 3U,#6E91AA 3U 6U)') +
    r('.lft', 'border-collapse:separate;border-spacing:0;width:100%;margin:0;flex:1;font-size:14.5U;color:#234C68;background:#FFFFFF;border:1U solid #D2E4EA;border-radius:12U;overflow:hidden') +
    r('.lft th,.lft td', 'text-align:left;padding:5U 11U;border:0;border-top:1U solid #D2E4EA;vertical-align:middle;line-height:1.2;font-weight:400;background:transparent;color:#234C68') + r('.lft tbody th', 'font-weight:600') +
    r('.lft thead th', 'border-top:0;background:#234C68;color:#FFFFFF;font-weight:600') + r('.lft.c3 td:nth-child(2)', 'background:#F7FAFB;font-weight:600');
}
