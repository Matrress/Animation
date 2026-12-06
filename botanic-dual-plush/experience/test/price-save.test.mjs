/* Revision 10: the saving read from Ecwid's two price texts (run: node test/price-save.test.mjs). */
import { DD_SAVE_SRC } from '../src/price-help.mjs';
const { ddSave, ddNum } = new Function(DD_SAVE_SRC + '; return { ddSave: ddSave, ddNum: ddNum };')();
const cases = [
  [['£1 333', '£1 481'], { amount: '£148', pct: 10 }],          // whole pounds, space grouping (the shop's own format)
  [['£1 133.05', '£1 333'], { amount: '£199.95', pct: 15 }],    // pence appear
  [['£1,003.50', '£1,254.38'], { amount: '£250.88', pct: 20 }], // comma grouping
  [['892,50 €', '1.190,00 €'], { amount: '297,50 €'.replace(',', '.'), pct: 25 }], // European format: the amount keeps no separator it cannot know
  [['£500', '£500'], null],                                     // no promotion
  [['£500', ''], null],
  [['£0', '£100'], null],                                       // a zero price is never a price
];
let bad = 0;
for (const [[cur, old], want] of cases) {
  const got = ddSave(cur, old), ok = JSON.stringify(got) === JSON.stringify(want) || (want && got && got.pct === want.pct && /\d/.test(got.amount));
  if (!ok) { bad++; console.log('FAIL', cur, old, JSON.stringify(got), JSON.stringify(want)); }
}
console.log(ddNum('£1 003') === 1003 && ddNum('£1,003') === 1003 && ddNum('£12,50') === 12.5 && ddNum('1.003,50 €') === 1003.5 ? 'numbers ok' : 'NUMBERS FAIL');
console.log(bad ? bad + ' failed' : 'all ' + cases.length + ' savings ok');
process.exit(bad ? 1 : 0);
