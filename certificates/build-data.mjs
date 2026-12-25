/* The one source of the certificates, laboratory tests, production standards and technology (the owner's brief, 25 Dec 2026).
   The content only; the look belongs to each model (src/module.mjs). Run: node certificates/build-data.mjs -> data/records.json
   status: 'pending' until a document has been seen and its scope, number and validity entered; only 'verified' records may reach a customer. */
import fs from 'node:fs';
const R = (id, cat, name, kind, issuer, short, means, limits) => ({ id, category: cat, name, kind, issuer, short, means, limits, mark: null, document: null, number: null, validUntil: null,
  materials: null, manufacturers: null, models: null, status: 'pending', history: [{ date: '2026-12-25', note: 'Entered from the owner’s brief. No document seen yet.' }] });
const data = {
  version: 1,
  statement: { title: 'Made in Europe, for Europe', text: 'Our production is a **chain of European manufacturers** certified for the European market. European laboratories, European standards, European customers. Every process serves one thing: a **100% natural latex mattress**.', note: 'The latex milk itself comes from the tropics, where the rubber tree grows.' },
  highlight: { title: 'Baby-Safe Certified Materials', record: 'oeko-tex-class-1', text: 'Tested to the strictest OEKO-TEX STANDARD 100 Product Class I requirements for materials intended for babies and young children.', limit: 'Part of Product Class I, not a separate certificate, and not an approval of a finished mattress for a baby’s sleep.' },
  categories: [
    { id: 1, name: 'Material Purity & Safety', short: 'What the materials are tested for' },
    { id: 2, name: 'Independent Laboratory Verification', short: 'Who checks them, outside our production' },
    { id: 3, name: 'Manufacturing & Environmental Standards', short: 'How the factories are managed' },
    { id: 4, name: 'Production Technology & Monitoring', short: 'What watches the process' }],
  records: [
    R('oeko-tex-100', 1, 'OEKO-TEX STANDARD 100', 'Material certification', 'OEKO-TEX Association', 'Tested for harmful substances.', 'The certified material has been tested against a list of harmful substances and their limits.', 'It covers the materials named in the document, not everything in a finished mattress.'),
    R('oeko-tex-class-1', 1, 'OEKO-TEX Product Class I', 'Material certification', 'OEKO-TEX Association', 'The strictest requirements for materials intended for babies and young children.', 'STANDARD 100 has four product classes. Class I sets the strictest limits, because these materials touch the skin of babies and small children.', 'It speaks about substances in a material. It is not an approval of a finished mattress for a baby’s sleep.'),
    R('eco-institut', 1, 'ECO-Institut', 'Material testing', 'eco-INSTITUT, Germany', 'German laboratory verification for purity and low emissions.', 'The laboratory measures what a material gives off into the air of a room, and what it contains.', 'The result belongs to the sample that was tested.'),
    R('hohenstein', 2, 'Hohenstein', 'Laboratory analysis', 'Hohenstein, Germany', 'Independent European textile testing and quality assurance.', 'An independent laboratory tests the textile against a stated method, away from the people who make it.', 'A test report describes the textile that was sent.'),
    R('intertek', 2, 'Intertek', 'Laboratory analysis', 'Intertek', 'Independent material testing and quality verification.', 'A third party tests the material and records the figures.', 'A test report is not a certificate of the finished product.'),
    R('control-union', 2, 'Control Union', 'Laboratory analysis', 'Control Union', 'Latex foam composition verification and analytical documentation.', 'The analysis shows what the latex foam is made of.', 'It confirms the composition of the analysed foam.'),
    R('tun-foam', 2, 'Tun Foam Quality Research Centre, UK', 'Laboratory analysis', 'Tun Foam Quality Research Centre, United Kingdom', 'Specialist foam material testing and research documentation.', 'A specialist centre tests how the foam behaves.', 'The findings belong to the foam that was tested.'),
    R('iso-9001', 3, 'ISO 9001', 'Management standard', 'The factory’s certification body', 'Quality management across production.', 'The factory works to a written quality system, and an outside auditor checks that it does.', 'It certifies how a factory is run, not a mattress.'),
    R('iso-14001', 3, 'ISO 14001', 'Management standard', 'The factory’s certification body', 'Environmental management standards.', 'The factory measures and manages its effect on the environment.', 'It certifies the management system, not a product.'),
    R('iso-45001', 3, 'OHSAS / ISO 45001', 'Management standard', 'The factory’s certification body', 'Occupational health and safety management.', 'The factory manages the safety of the people who work there. ISO 45001 has taken the place of the older OHSAS 18001.', 'OHSAS 18001 has been withdrawn, so a current document should name ISO 45001.'),
    R('grs', 3, 'Global Recycled Standard', 'Material certification', 'Textile Exchange', 'Recycled material verification, supply-chain sustainability and traceability.', 'It verifies recycled content and follows it through the supply chain.', 'It is shown only for the recycled materials it covers, never for the natural latex.'),
    R('siemens', 4, 'Siemens Monitoring', 'Production technology', 'Siemens equipment in the factory', 'Automated production monitoring and process consistency.', 'Automated controls follow the process, so each batch is made the same way.', 'It is a technology used in production, not a certificate.')]
};
if (/GOLS/i.test(JSON.stringify(data))) throw new Error('GOLS is not ours');
fs.writeFileSync(new URL('./data/records.json', import.meta.url), JSON.stringify(data, null, 1) + '\n'); console.log('records', data.records.length);
