/* The few places where the English program makes words out of a key, or builds a sentence from single words that another grammar cannot follow.
   Only the language files get these; the English ones stay as they are. [find, replace, languages (optional)]; __P("...") marks a text to translate.
   A model without the place is told in one line; a place found twice stops the build. */
export const PATCHES = {
  tv: [
    ["'<b>Tap a ' + (mix ? 'mix' : 'firmness') + ' to select it.</b> Or type", "'<b>' + (mix ? __P('Tap a mix to select it.') : __P('Tap a firmness to select it.')) + '</b>' + ' Or type"],
    ["'You can choose any other ' + (mix ? 'mix' : 'firmness') + '.'", "(mix ? __P('You can choose any other mix.') : __P('You can choose any other firmness.'))"],
    /* the height of the person, not of the product: many languages have two words */
    ['<label for="sch">Height</label>', "<label for=\"sch\">' + __P('Body height') + '</label>"],
    ["inp('h', 'Height', ", "inp('h', __P('Body height'), "],
    /* a firmness the program made from the shop's choice, shown as a word */
    ["esc(f.value) + (f.note", "esc(({ 'Extra Firm': __P('Extra Firm'), Firm: __P('Firm'), Medium: __P('Medium'), Soft: __P('Soft') })[f.value] || f.value) + (f.note"],
    ["aria-live=\"polite\"><h2>' + esc(L.h)", "aria-live=\"polite\"><h2>' + esc(String(L.h).split(' + ').map(function (x) { return ({ 'Extra Firm': __P('Extra Firm'), Firm: __P('Firm'), Medium: __P('Medium'), Soft: __P('Soft') })[x] || x; }).join(' + '))"],
    ["'Your choice: <b>' + esc(S.firmness) + '</b>.'", "'Your choice: <b>' + esc(({ 'Extra Firm': __P('Extra Firm'), Firm: __P('Firm'), Medium: __P('Medium'), Soft: __P('Soft') })[S.firmness] || S.firmness) + '</b>.'"],
    ["html = '<b>' + esc(L.h)", "html = '<b>' + esc(String(L.h).split(' + ').map(function (x) { return ({ 'Extra Firm': __P('Extra Firm'), Firm: __P('Firm'), Medium: __P('Medium'), Soft: __P('Soft') })[x] || x; }).join(' + '))"],
  ],
  phone: [
    ['<label for="gh">Height</label>', "<label for=\"gh\">' + __P('Body height') + '</label>"],
    ["m.mix + ': ' + m.mattress + ' mattress with a ' + m.topper + ' topper, '", "m.mix + ': ' + __P('Mattress') + ' ' + m.mattress + ' + ' + __P('Topper') + ' ' + m.topper + ', '"],
    ["return k === 'xfirm' ? 'Extra Firm' : k.charAt(0).toUpperCase() + k.slice(1);", "return { xfirm: __P('Extra Firm'), firm: __P('Firm'), medium: __P('Medium'), soft: __P('Soft') }[k] || '';"],
    ['esc(rec.display.charAt(0) + rec.display.slice(1).toLowerCase())', "esc({ 'EXTRA FIRM': __P('Extra Firm'), FIRM: __P('Firm'), MEDIUM: __P('Medium'), SOFT: __P('Soft') }[rec.display] || rec.display)"],
  ],
  assist: [   /* German nouns keep their capital letter inside a sentence */
    ["put(bt, nx ? 'Choose ' + nx.name.toLowerCase()", "put(bt, nx ? 'Choose ' + nx.name", ['de']],
    ["bt.setAttribute('aria-label', (nx ? 'Choose ' + nx.name.toLowerCase()", "bt.setAttribute('aria-label', (nx ? 'Choose ' + nx.name", ['de']],
  ],
};
export function patched(src, where, lang) {
  for (const [a, b, only] of PATCHES[where] || []) { if (only && !only.includes(lang)) continue; const n = src.split(a).length - 1; if (n > 1) throw new Error(where + ': a patch fits ' + n + ' times: ' + a.slice(0, 60)); if (!n) { console.log(where + ': no place for the patch ' + a.slice(0, 60)); continue; } src = src.replace(a, () => b); }
  return src;
}
export const unmark = (src) => src.replace(/__P\(('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")\)/g, '$1');
