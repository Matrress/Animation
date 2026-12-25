/* The look of each model for the certificates module: only colours the model already has. A new model adds one line; a topper takes the skin of its family until it has its own. */
const s = (bg, card, soft, text, ink2, line, main, on, acc, onacc) => ({ bg, card, soft, text, ink2, line, main, on, acc, onacc });
export const SKINS = {
  'Botanic Original': s('#F1EFE2', '#FBFBEF', '#E5E3D4', '#42423A', '#5E5E50', '#CFCDBB', '#58584A', '#FFFFFF', '#AFC153', '#2B2B24'),
  'Botanic Dual Plush': s('#F8F5F1', '#FFFFFF', '#F3E9DF', '#392F2B', '#6E5E56', '#D6BCA7', '#784E3D', '#FFFFFF', '#E6D2C2', '#392F2B'),
  'Bio Comfort': s('#EEF5FC', '#FFFFFF', '#D8E9F4', '#154963', '#3F627A', '#C6DBE8', '#006591', '#FFFFFF', '#D8E9F4', '#154963'),
  'Bio Comfort Dual Plush': s('#F1F8FD', '#FFFFFF', '#E2F0FA', '#26445B', '#4A6880', '#C9DDEA', '#154963', '#FFFFFF', '#CFE6F2', '#26445B'),
  Ambient: s('#F7FAFB', '#FFFFFF', '#DDEBED', '#234C68', '#2D5E7D', '#D2E4EA', '#234C68', '#FFFFFF', '#CFE3EB', '#234C68'),
  Partners: s('#F4F9FD', '#FFFFFF', '#DCECF7', '#134A70', '#34617F', '#C5DCEB', '#076DA6', '#FFFFFF', '#076DA6', '#FFFFFF'),
  'Orthopaedic Coconut': s('#F7F7F7', '#FAF7ED', '#E7E3E2', '#3C2313', '#594030', '#D1C3B8', '#3C2313', '#FFFFFF', '#D1C3B8', '#200D03')
};
SKINS['Bio Support Original Topper'] = SKINS['Bio Support Dual Topper'] = SKINS['Bio Comfort']; SKINS['Ambient Topper'] = SKINS.Ambient; SKINS['Partner Topper'] = SKINS.Partners;
export const css = (k) => Object.entries(SKINS[k]).map(([a, b]) => `--c-${a}:${b}`).join(';');
