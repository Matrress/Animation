/* Revision 10: what a promotion is worth, read from Ecwid's own price texts (never calculated from the options).
   The shop shows the price before the promotion (struck through) and the price after it; the difference is "what the customer saves".
   The same source is placed in the Compact Module, the Standard Module and the phone module, so all three say the same thing.
   Nothing here changes the shop's price, its cart or its checkout: it only reads the two texts Ecwid shows. */
export const DD_SAVE_SRC = `
  /* the number inside one of Ecwid's price texts: £1 003 · £1,003.50 · 1.003,50 € */
  function ddNum(t) {
    var s = String(t || '').replace(/[\\s\\u00a0\\u202f]/g, '').replace(/[^\\d.,]/g, ''); if (!s) return NaN;
    var c = s.lastIndexOf(','), d = s.lastIndexOf('.'), k = Math.max(c, d); if (k < 0) return +s;
    var frac = s.length - k - 1;
    if ((c >= 0 && d >= 0) || frac <= 2) return +(s.slice(0, k).replace(/[.,]/g, '') + '.' + s.slice(k + 1));
    return +s.replace(/[.,]/g, '');
  }
  /* { amount: '£100', pct: 10 } when the shop shows an earlier, higher price; otherwise null */
  function ddSave(cur, old) {
    var a = ddNum(old), b = ddNum(cur); if (!(a > b) || !(b > 0)) return null;
    var diff = a - b, c = String(cur), pre = (c.match(/^[^\\d]*/) || [''])[0].replace(/[\\s\\u00a0]+$/, ''), post = pre ? '' : ((c.match(/[^\\d]*$/) || [''])[0]);
    var sep = /\\d[\\s\\u00a0\\u202f]\\d{3}/.test(c) ? ' ' : /\\d,\\d{3}/.test(c) ? ',' : '';
    var two = /[.,]\\d{2}\\s*[^\\d]*$/.test(c) || Math.abs(diff - Math.round(diff)) > 0.004, n = two ? diff.toFixed(2) : String(Math.round(diff));
    var parts = n.split('.'); parts[0] = parts[0].replace(/\\B(?=(\\d{3})+$)/g, sep || '');
    return { amount: pre + parts.join('.') + post, pct: Math.round(diff / a * 100) };
  }
`;
