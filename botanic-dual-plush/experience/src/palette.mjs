/* The Dual Plush palette, sampled from the owner's colour mockup (00 Core Strategy): ground #D7D5C4, Explore panel #908C62,
   Explore buttons #646245, active underline #CACA4A, Select & Buy panel #666145, its buttons #4B4732, header band #383626,
   text card #FCFAF8, media panel #C3BFAA, video #8E8364, Your Selection #4B4732, CTA #A7A93B. Applied over the Botanic tokens one for one: the geometry is untouched.
   No target value is also a source value, so the mapping can safely run more than once. */
export const PALETTE = {
  '#566901': '#4B4732',   // bright / teal / selection          -> Selection
  '#5D7200': '#57523A',   // deep accent hover                    -> Selection, lighter
  '#6E8601': '#A7A93B',   // sky / accent / leaves                -> Accent
  '#7A9410': '#B4B64C',   // accent hover                         -> Accent, lighter
  '#384442': '#383626',   // ink / bands                          -> Header
  '#36423F': '#383626',
  '#2E3633': '#2C2A1E',   // graphite ink                         -> Header, deeper
  '#313A37': '#2F2D21',
  '#303936': '#2F2D21',
  '#3F4945': '#45432F',
  '#3F4440': '#45432F',
  '#434239': '#908C62',   // the Explore panel                     -> mockup Explore panel
  '#F8F7E9': '#EDEBDF',   // ground                               -> Background, light
  '#F9F9EA': '#EFEDE2',
  '#F4F3E3': '#E8E6D9',
  '#666357': '#5E5A44'    // ink3                                 -> Navigation family
};
export const RGBA = [
  ['rgba(110,134,1,', 'rgba(167,169,59,'],
  ['rgba(86,105,1,', 'rgba(75,71,50,'],
  ['rgba(49,58,55,', 'rgba(47,45,33,'],
  ['rgba(48,56,53,', 'rgba(47,45,33,'],
  ['rgba(56,68,66,', 'rgba(56,54,38,']
];
/* one colour per Explore topic, from the Accent to the Media tone; WHY DUAL PLUSH? carries the Accent itself */
const A = [0xA7, 0xA9, 0x3B], M = [0x8E, 0x83, 0x64];
const ids = ['discover', 'comfort', 'benefits', 'support', 'adaptation', 'zones', 'ventilation', 'hygiene', 'certs', 'warranty', 'delivery'];
export const TOPIC_COLOURS = Object.assign(Object.fromEntries(ids.map((id, i) => {
  const t = i / (ids.length - 1); return [id, '#' + A.map((a, k) => Math.round(a + (M[k] - a) * t).toString(16).padStart(2, '0')).join('').toUpperCase()];
})), { why: '#A7A93B', firmness: '#4B4732', height: '#4B4732', covers: '#4B4732', select: '#4B4732' });
