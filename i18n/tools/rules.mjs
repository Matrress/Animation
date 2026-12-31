/* What is never translated, and which of the program's own tests read a text of the shop. Shared by every model. */
const CODES = /^(XF|FM|MS|EXTRA FIRM|FIRM|MEDIUM|SOFT|PRODUCT|ddtv|page|ms|px)$/;                       /* the firmness rule's own codes */
const DEBUG = /^(\[ddtv3\].*|SHOWN|screen|page css:|rules|NO SHEET|MISSING|in force:|adopted:|inline:|early:|font link:|media=|loaded|loading|fonts:|top row:|title:|sidebar:|description:|host:|view:|hidden:|loop|whole|disabled)$/;   /* the support line */
const WORDS = /^(of|from|by|of \d+( chosen)?|cm|kg|chosen|to them\.|you choose\.|same price|photos"?|sec <i>\/<\/i> Sound Off|mattress|topper|mattress and topper|size.*|opens? .*|choices are made.*|dimensions .*|, .*|% off.*|: .*|\/ .*|%\) .*)$/;
const BRAND = /^(Botanic|Botanic Original|Botanic Dual Plush|Bio Comfort|Bio Comfort Dual Plush|Ambient|Bio Support|Bio Support Dual|Divine DunlopDreams|OEKO-TEX STANDARD 100|ECO-Institut|Hohenstein|Intertek|Control Union|ISO 9001|ISO 14001|OHSAS \/ ISO 45001)$/;
/* pieces of a style, a drawing or the program that happen to stand between words: a translator must never meet them */
const CODE = /\b(calc|var|scale|rotate|translate|matrix)\(|!important|stroke-(width|line)|^(px|em|%|\))+[;,]?([a-z-]+:)?$|^[a-z]+([A-Z][a-z0-9]+)+$|^\{\w+\}$/;
export function ignored(t, where, drawn, sure) {
  if (CODE.test(t)) return true;
  if (sure) return CODES.test(t) || BRAND.test(t) || !/[A-Za-z]{2}/.test(t);                 /* its place on the page proves that it is read */
  if (drawn && /^(EXTRA FIRM|FIRM|MEDIUM|SOFT)$/.test(t)) return false;                      /* the same word written in a drawing is read, not a code */
  if (CODES.test(t) || BRAND.test(t)) return true;
  if (/^(shop|classic)/.test(where)) return !/[A-Za-z]{2}/.test(t);
  if (DEBUG.test(t)) return true;
  if (/^[;[#]|^calc\(|^inset\(|^button\.|\.js\?|^\d+px |^:\s/.test(t) && !/^: [A-Z a-z]/.test(t)) return true;
  if (/^[a-z][a-z0-9-]*( [a-z0-9-]+){0,3}$/.test(t) && !WORDS.test(t)) return true;               /* class names */
  return false;
}
/* literals that are keys, by the function they stand in: the words must stay English there */
export const KEYFN = /^(firmOf|fKey|cKey|roleOf|kind|D|ai)$/;
/* a test on a text the shop (or our own button) shows: the text is put back into English before the test */
export const SHOPTEST = /extra|firm|medium|soft|cashmere|silver|aloe|wool|cotton|separate|shared|one\\s\+cover|cover|size|depth|height|finish|choose|contact|add(\\s\+| )to|in stock|select|buy|Custom Made|junior|topper|checkout|touch the bed|Synchroniser/i;
export const NOTSHOP = /ddtv|dd-|dd[a-z]+=|ProductPage|details-|gal\||rgba/;
/* a left-out text that still reads like a sentence is printed by the extractor, so a new model can never lose one quietly */
export const suspicious = (t) => /\b(of|the|and|your|to|for|with|is|are|by|from|choose|chosen)\b/i.test(t) && !/^\[ddtv3\]/.test(t);
