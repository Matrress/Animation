/* Baby & Junior: cotton white, light air and one friendly deep blue. The softest and lightest member of the family (the owner, 25 Dec 2026: fresh, light, cotton, clean and
   strong, like the mattress laboratory of a modern spaceship; near Bio Comfort; no orange, no green, little dark).
   The sources use the pipeline's role names on the left; paint() writes the real colour into the finished files. */
export const ROLE = {
  '#2F2E2C': '#1F5A8A', '#55514B': '#3E6B8F', '#736C61': '#4A7597',   /* friendly deep blue: words and main buttons, second text, a button that waits */
  '#8C8375': '#0D70B2',                                                /* sky: the one accent */
  '#DAD4C9': '#CFE4F3', '#EBE6DC': '#E3F0F9', '#F7F5F1': '#F7FBFE', '#EFEBE3': '#EFF7FC',   /* lines and very light ice grounds */
  '#D6D0C6': '#E6F2FA'                                                 /* light air behind the photographs */
};
const RGB = { '47,46,44': '31,90,138', '247,245,241': '247,251,254', '218,212,201': '207,228,243' };
export function paint(s) {
  for (const [a, b] of Object.entries(ROLE)) s = s.split(a).join('\u0001' + b.slice(1)).split('%23' + a.slice(1)).join('\u0002' + b.slice(1));
  s = s.replace(/\u0001/g, '#').replace(/\u0002/g, '%23');
  for (const [a, b] of Object.entries(RGB)) s = s.split('rgba(' + a + ',').join('rgba(' + b + ',').split('rgb(' + a + ')').join('rgb(' + b + ')');
  return s;
}
