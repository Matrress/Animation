/* Partners' colours, fourth edition (the owner, 25 Dec 2026: blue, fresh and light, near Bio Comfort; cotton, clean and strong, like the mattress
   laboratory of a modern spaceship; no orange, no dark green, little dark). The sources keep the first graphite and stone names; this map gives each role
   its present colour in the finished files. Firmness reads as depth of blue: ice, sky, azure. */
export const ROLE = {
  '#2F2E2C': '#134A70', '#55514B': '#34617F', '#736C61': '#4F7691',   /* deep blue: text and main buttons, second text, a button that waits */
  '#8C8375': '#076DA6',                                                /* azure: the marks, the lines under a chosen name, the first person */
  '#DAD4C9': '#C5DCEB', '#EBE6DC': '#DCECF7', '#F7F5F1': '#F4F9FD', '#EFEBE3': '#EAF4FB',   /* ice and cotton white */
  '#D6D0C6': '#DDEBF5',                                                /* light air: behind the photographs */
  '#DDD1BC': '#DDEFFA', '#BBAF9A': '#A3D2EF', '#8B8172': '#5BA5D6',    /* Medium, Firm, Extra Firm */
  '#EAE3D5': '#E9F5FC', '#D6CDBD': '#BFE0F4', '#BBB09F': '#8FC4E6'     /* the same three from above */
};
const RGB = { '47,46,44': '19,74,112', '247,245,241': '244,249,253' };
export function paint(s) {
  for (const [a, b] of Object.entries(ROLE)) s = s.split(a).join('\u0001' + b.slice(1)).split('%23' + a.slice(1)).join('\u0002' + b.slice(1));
  s = s.replace(/\u0001/g, '#').replace(/\u0002/g, '%23');
  for (const [a, b] of Object.entries(RGB)) s = s.split('rgba(' + a + ',').join('rgba(' + b + ',').split('rgb(' + a + ')').join('rgb(' + b + ')');
  return s;
}
