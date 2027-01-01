/* What a translation may never change. fault(english, translation) -> '' or the reason. Used by the build, which refuses a faulty piece. */
const nums = (t) => (t.replace(/<[^>]*>|&#?\w+;/g, ' ').replace(/(\d)[.,\s\u00a0\u202f](?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.').match(/\d+(\.\d+)?/g) || []).sort().join(' ');
const tags = (t) => (t.match(/<\/?[a-z][^>]*>/gi) || []).sort().join('');
const NAMES = ['Divine DunlopDreams', 'Dunlop', 'Botanic', 'Bio Comfort', 'Ambient', 'Bio Support', 'OEKO-TEX', 'ECO-Institut', 'Hohenstein', 'Intertek', 'Control Union', 'Eurogarant', 'ISO', 'Ecwid', 'YouTube'];
/* the programs read "75 x 190" and "20 cm" out of the shop's choices: the Latin x or × and the unit stay in every alphabet */
const dims = (t) => (t.replace(/&times;/g, '×').match(/\d\s*[x×]\s*(?=\d)/g) || []).length, cms = (t) => (t.replace(/<[^>]*>|\*\*/g, ' ').match(/\d\s*cm\b/gi) || []).length;
export function fault(en, t) {
  if (typeof t !== 'string' || !t.trim()) return 'empty';
  if (nums(en) !== nums(t)) return `numbers: ${nums(en)} became ${nums(t)}`;
  if (dims(en) !== dims(t)) return 'a size lost its x or × (the Latin sign, as in 75 x 190)';
  if (cms(t) < cms(en)) return 'cm must stay cm after a number';
  if (tags(en) !== tags(t)) return `marks: ${tags(en)} became ${tags(t)}`;
  if (en.split('**').length !== t.split('**').length) return 'the ** marks differ';
  if (en.split('"').length !== t.split('"').length) return 'straight quotes differ (use the typographic ones)';
  if (/<(?!\/?[a-z])|<script|javascript:/i.test(t)) return 'an unsafe sign';
  for (const n of NAMES) if (en.includes(n) && !t.includes(n)) return `the name ${n} is missing`;
  if (/^[,.:;%/)]/.test(en) && en[0] !== t[0]) return `it must begin with "${en[0]}", it continues a line`;
  return '';
}
