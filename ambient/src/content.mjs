/* Ambient: every word of the television and of the Classic View (British English, 24 Dec 2026).
   Quick Answers: the owner's visual brief 06, word for word. Deep Dives: written from the Deep Dive content briefs in 06, with the facts of the
   live description and briefs 04 and 05. Weight ranges: the Botanic table, confirmed by the owner on 24 Dec 2026 (source/firmness-guide.json). Not here on purpose: Extra Firm layer drawings, certificate
   claims, cooling, allergy, posture-correction, stretching and infant-sleep wording. Prices are never written: the shop gives them. */
const Q = (t, q, tab) => ({ k: 'q', t, q, tab: tab || 'qa' });
const ST = (i) => ({ k: 'study', i }), STEP = (role) => ({ k: 'step', role }), FIT = { k: 'fit' }, CONTACT = { k: 'contact' };
const pic = (src, o) => Object.assign({ src, w: 524, h: 232, labels: [], links: [], wide: true }, o || {});
const live = (t, o) => Object.assign({ live: t, w: 524, h: 232 }, o);
const L = (text, x, y, size, o) => Object.assign({ text, x, y, size, c: 1 }, o || {});
const b = (text, to) => ({ text, to });

const DEPTHS = [[16, 14], [18, 16], [20, 18], [26, 24]];
const ZONES = ['Head & neck', 'Shoulders', 'Back', 'Pelvis', 'Knees', 'Legs', 'Ankles'];
const depthsRow = () => pic('depths-row', { wide: false, labels: DEPTHS.flatMap(([d, c], i) => [L(`**${d} cm**`, 66.5 + 124 * i, 193, 17), L(`${c} cm inside`, 66.5 + 124 * i, 213, 12.5)]) });
const zonesRow = () => pic('zones-row', { wide: false, labels: ZONES.map((z, i) => L(`**${z.split(' ')[0]}**`, 42 + 72.7 * i, 205, 13, i === 1 || i === 3 ? { light: 1 } : {})) });

export function content() {
  const compare = { head: ['Medium, for reference', 'Ambient', 'Botanic Original'], rows: [['Latex density', '64 kg/m³', '75 kg/m³'], ['Firmness, ILD', '24', '28'], ['UK King, approx. weight', '50 kg', '59 kg'], ['Surface feel', 'Lighter, more yielding', 'Denser, more substantial']] };
  const C = {
    model: {
      key: 'ambient', name: ['Ambient', 'Optimised Value'], sub: '100% Natural Dunlop Latex Mattress',
      palette: { bg: '#F7FAFB', w: '#FFFFFF', text: '#234C68', dark: '#234C68', line: '#D2E4EA', sel: '#DDEBED', ink2: '#2D5E7D', mute: '#DDEBED', acc: '#D2E4EA', acc2: '#008CB4', acct: '#234C68', uline: '#008CB4', fbl: '#D2E4EA', dsel: 1 },
      steps: [
        { role: 'size', kind: 'size', title: 'Choose Size', hint: 'Width × length' },
        { role: 'depth', kind: 'depth', title: 'Choose Depth', hint: 'Four heights' },
        { role: 'firmness', kind: 'firmness', title: 'Choose Firmness', hint: 'Four levels' },
        { role: 'cover', kind: 'cover', title: 'Choose Cover', hint: 'Four fabrics' }],
      depths: Object.fromEntries(DEPTHS.map(([d, c], i) => [d, { line: `${c} cm internal depth`, pic: 'depth-' + d, name: `${d} cm`, core: `${c} cm internal depth`,
        layers: ['1 cm quilted cover above and below'], note: ['The lowest profile.', 'A little more room to compress.', 'More latex beneath your shoulders and hips.', 'The deepest latex core.'][i],
        alt: `Drawing to scale of the ${d} cm mattress: ${c} cm of internal depth inside a quilted cover of about 1 cm above and below` }])),
      firmness: { rule: 'table', max: [48, 83, 114], bands: [
        { key: 'Soft', title: 'Soft', show: 'More give', label: 'Up to 48 kg' },
        { key: 'Medium', title: 'Medium', show: 'Balanced response', label: '49–83 kg' },
        { key: 'Firm', title: 'Firm', show: 'More resistance', label: '84–114 kg' },
        { key: 'Extra Firm', title: 'Extra Firm', show: 'Coir, flat base only', label: '115 kg and over' }] },
      film: { youtube: '8HRe0XjVPWc' },
      contactUrl: 'https://divinedunlop.com/contacts'
    },
    home: {
      kicker: 'OPTIMISED VALUE', title: [{ t: 'Ambient', size: 58, bold: true }, { t: '100% Natural Dunlop Latex', size: 27, bold: false }],
      text: 'A **100% natural latex mattress** with seven zones, designed to make the **responsive feel** of latex **more affordable**.',
      deeper: Q(0, 0), fitLabel: 'Is It for Me?', filmLabel: 'Watch the Film', video: { x: 506, y: 120, w: 608, h: 342 }, bandPhoto: 'band',
      band: [{ text: 'Optimised Density', sub: 'A lighter latex core', to: Q(0, 1) }, { text: '7-Zone Support', to: ST(3) }, { text: 'Custom Made to Order', to: Q(11, 0) }, { text: 'Buy Direct from the Manufacturer', to: STEP('size') }],
      tabs: [
        { name: 'Comfort', title: 'Gentle give, quick recovery', body: 'The surface **yields gently** as you settle and **springs back** as you turn.', img: { src: 'cutaway', alt: 'Ambient with its quilted cover cut back at the edge, showing the perforated 100% natural latex core' }, imgTo: ST(0), imgLabel: 'Inside the Core', explore: { text: 'Explore Comfort', to: Q(3, 0) }, depth: Q(3, 0, 'dd') },
        { name: 'Adaptation', title: 'Room for your shoulder', body: 'Your **shoulder** can settle into the surface while your **waist** stays supported.', clip: 'zones', imgTo: ST(3), imgLabel: 'Explore the Seven Zones', explore: { text: 'Explore Adaptation', to: Q(3, 2) }, depth: Q(3, 2, 'dd') },
        { name: 'Support', title: 'Steady beneath your hips', body: 'The latex beneath your hips **resists pressure**. Choose firmness for your **weight and build**.', img: { src: 'depths-row', alt: 'Drawing to scale of the four Ambient depths, 16, 18, 20 and 26 cm' }, imgTo: ST(2), imgLabel: 'Compare Depths', explore: { text: 'Explore Support', to: Q(4, 0) }, depth: Q(4, 0, 'dd') },
        /* the owner, 25 Dec 2026: the films belong on the first screen too */
        { name: 'Ventilation', title: 'Air moves as you do', body: 'Air travels through the **open cells** in the latex and the **channels** through the core.', clip: 'air', imgTo: Q(7, 0), imgLabel: 'How Air Moves', explore: { text: 'Explore Breathability', to: Q(7, 1) }, depth: Q(7, 0, 'dd') },
        { name: 'Origin', title: 'It begins with a tree', body: 'The **Dunlop process** turns liquid latex from **rubber trees** into resilient foam.', clip: 'origin', imgTo: Q(2, 1), imgLabel: 'Where Latex Comes From', explore: { text: 'Explore the Core', to: ST(0) }, depth: Q(2, 1, 'dd') },
        { name: 'Durability', title: 'Pressed again and again', body: 'This quality control film shows a press working the **latex core**. Your core has a **10-year warranty**.', clip: 'durability', imgTo: Q(10, 1), imgLabel: 'How Long It Should Last', explore: { text: 'Explore Quality', to: Q(10, 0) }, depth: Q(10, 1, 'dd') }],
      heroAlt: 'The finished Ambient mattress in its quilted cover', heroPhoto: 'finished', heroLabels: []
    },
    topics: [
      { title: 'Why Ambient?', page: 0, qs: [
        { title: 'Why was Ambient created?', label: 'Why it was created', lead: 'We wanted more people to enjoy a **full natural latex mattress** at a more accessible price.', fig: pic('finished', { pos: '50% 58%' }), figAlt: 'The finished Ambient mattress',
          row: [b('Compare Density', ST(1)), b('Inside the Core', ST(0))], dd: [
          { h: 'The latex you are looking for, made more accessible', b: 'A genuine natural latex mattress usually sits among the most expensive choices in a shop. Many people like the way latex feels and stop at the price. Ambient is our answer: the natural latex comfort you are looking for, made more accessible.' },
          { h: 'Why a full core matters', b: 'Some mattresses are described as latex because of a thin latex layer over springs or another foam. When you compare prices, compare what lies beneath the surface too. In Ambient, latex carries you through the depth of the core.' }] },
        { title: 'What does Optimised Value mean?', label: 'What Optimised Value means', lead: 'We use a **lighter grade of latex**. Each cubic metre contains about 15% less material than Botanic Original, which helps keep the price down.', fig: live('bars', { head: 'Latex in one cubic metre, Medium', rows: [{ n: 'Ambient', v: '64 kg', p: 64 / 75 * 100, on: 1 }, { n: 'Botanic Original', v: '75 kg', p: 100 }], foot: 'Approximate reference densities.' }), figAlt: 'Latex in one cubic metre at Medium: Ambient about 64 kg, Botanic Original about 75 kg',
          row: [b('Compare Density', ST(1)), b('How They Feel', Q(1, 2))], dd: [
          { h: 'Equal volume, less mass', b: 'Picture two blocks of latex cut to the same size. The Ambient block weighs less, because its foam holds less latex and more air. The mattress is as deep and as wide as you order it; only the density changes.' },
          { h: 'What stays the same', b: 'The core is still natural Dunlop latex, moulded with seven zones. A lighter density is a different regulation of the same material. It describes how the latex is made up, and it is not a grade of quality.' }] },
        { title: 'Is Ambient right for me?', label: 'Is it right for me?', lead: 'Choose Ambient for a **lighter feel**. If you prefer a denser, more substantial surface, compare **Botanic Original**.', fig: pic('quilt', { pos: '50% 60%' }), figAlt: 'Quilted side of the Ambient cover',
          row: [b('Is It for Me?', FIT), b('Compare Density', ST(1))], dd: [
          { h: 'If you are comparing', b: 'Start with the feel you want. Ambient yields a little more; Botanic Original feels denser. For a separate comfort layer on top, look at Botanic Dual Plush. For a core built from individual capsules, look at Bio Comfort.' },
          { h: 'If you would like to ask first', b: 'Tell us your height, weight and usual sleeping position, and what you like or dislike about your present mattress. We will tell you plainly which model we would choose.' }] }] },
      { title: 'Ambient vs Botanic', page: 0, qs: [
        { title: 'What is the physical difference?', label: 'The physical difference', lead: 'Both use **seven-zone Dunlop latex**. Ambient has a **lower density and a lower ILD**: Medium is ILD 24, against 28 in Botanic Original.', fig: live('cards', { cards: [{ t: 'Ambient, Medium', v: '64 kg/m³', s: 'Lighter density line', on: 1 }, { t: 'Botanic Original, Medium', v: '75 kg/m³', s: 'Denser density line' }], foot: 'Approximate reference densities.' }), figAlt: 'Medium latex density: Ambient about 64 kg/m³, Botanic Original about 75 kg/m³',
          row: [b('Compare Density', ST(1)), b('What Optimised Value Means', Q(0, 1))], dd: [
          { h: 'Density and firmness are two things', b: 'Density tells you how much latex there is in a given volume. Firmness tells you how much the surface resists when you press into it. In Ambient both are about 15% lower than in Botanic Original, so the same firmness level feels a little gentler.' },
          { h: 'What the two share', b: 'Natural Dunlop latex, seven zones moulded into one core, a removable quilted cover and manufacture to order. The density line is what sets them apart.' }] },
        { title: 'How much does each weigh?', label: 'How much each weighs', lead: 'Our indicative King Size Medium example gives about **50 kg for Ambient** and **59 kg for Botanic**. Depth and cover can affect the total.', fig: live('bars', { head: 'UK King, Medium, approximate weight', rows: [{ n: 'Ambient', v: '50 kg', p: 50 / 59 * 100, on: 1 }, { n: 'Botanic Original', v: '59 kg', p: 100 }], foot: 'An indicative example. Depth and cover can affect the total.' }), figAlt: 'Indicative UK King Medium weight: Ambient about 50 kg, Botanic Original about 59 kg',
          row: [b('Compare Density', ST(1)), b('Compare Depths', ST(2))], dd: [
          { h: 'Reading the 9 kg', b: 'The difference in this example is about 9 kg. Treat it as an indication: a deeper core or another cover changes the weight of either mattress. If the exact weight matters to you, ask us for the size and depth you have in mind.' },
          { h: 'Why weight and density are separate figures', b: 'Density belongs to the latex. Weight belongs to the whole mattress: its size, its depth and its cover as well as its core. That is why we show them one beside the other and never as the same number.' }] },
        { title: 'How do they feel?', label: 'How they feel', lead: 'Ambient feels a little **softer and more yielding**. Botanic Original feels **more substantial**.', fig: pic('rear', { pos: '50% 70%' }), figAlt: 'A sleeper seen from behind on a natural latex core',
          row: [b('Is It for Me?', FIT), b('What You Should Feel', Q(3, 0))], dd: [
          { h: 'Under your body', b: 'On Ambient the surface gives a little sooner beneath your shoulder and hip. On Botanic Original you meet more resistance at the same point. Both return to shape as you move away.' }] }] },
      { title: 'Natural Latex Core', page: 0, qs: [
        { title: 'What is inside?', label: 'What is inside', lead: '**Natural Dunlop latex** supports you through the depth of the core. **Extra Firm** also includes coconut coir.', fig: pic('cutaway', { pos: '50% 34%' }), figAlt: 'Ambient mattress with the quilted cover cut back at the edge: perforated 100% natural latex inside',
          row: [b('Inside the Core', ST(0)), b('Watch the Film', { k: 'film' })], dd: [
          { h: 'Open the zip', b: 'Beneath the quilted cover you find one thing: a perforated core of natural Dunlop latex. In Soft, Medium and Firm the latex runs from the top of the core to the bottom.' },
          { h: 'The Extra Firm exception', b: 'Extra Firm combines Firm latex with 2 cm of coconut coir, a natural fibre that adds resistance. Because of the coir it needs a stable, flat base.' }] },
        { title: 'Where does latex come from?', label: 'Where latex comes from', lead: 'The **Dunlop process** turns liquid latex from **rubber trees** into resilient foam.', fig: { clip: 'origin', w: 524, h: 232 }, figAlt: 'Short film, no sound: latex collected from the rubber tree and made into foam',
          row: [b('Why Natural Latex?', Q(8, 2)), b('Inside the Core', ST(0))], dd: [
          { h: 'From the tree', b: 'Rubber trees give a milky sap when their bark is tapped. It is collected in small bowls and becomes the raw material of the foam.' },
          { h: 'Into the mould', b: 'In the Dunlop process the liquid latex is whipped with air, poured into a mould and set with heat. The pins of the mould leave the channels you see in the finished core.' }] },
        { title: 'What makes it different?', label: 'What makes it different', lead: 'The **core itself** provides the support. There are **no springs or memory foam** beneath a thin latex surface.', fig: pic('core', { pos: '50% 55%' }), figAlt: 'The cut edge of the Ambient mattress from near: quilted cover, then perforated natural latex',
          row: [b('Inside the Core', ST(0)), b('How Zones Are Created', Q(6, 0))], dd: [
          { h: 'What carries the load', b: 'In a layered mattress the surface gives you the first touch and another material does the work below. In Ambient the latex does both. The part you feel and the part that holds you are the same piece of foam.' }] }] },
      { title: 'Comfort & Adaptation', page: 0, qs: [
        { title: 'What should I feel?', label: 'What you should feel', lead: 'A **gentle give** at the surface and a **steady feeling** beneath your hips.', fig: pic('side', { pos: '50% 78%' }), figAlt: 'A sleeper on their side on a natural latex core',
          row: [b('Explore the Seven Zones', ST(3)), b('How Firmness Is Chosen', Q(4, 0))], dd: [
          { h: 'Sitting is not lying down', b: 'Sit on the edge and your whole weight presses on one small area, so the latex compresses clearly. Lie down and the same weight spreads over your shoulders, back and hips. The surface yields much less. Judge the mattress lying down.' },
          { h: 'After you settle', b: 'The first contact is soft to the touch. A moment later the latex pushes back evenly and you rest on the surface, close to the top of the mattress.' }] },
        { title: 'How does latex respond?', label: 'How latex responds', lead: 'As you turn, the latex **returns to shape** and responds to the new pressure **straight away**.', fig: { clip: 'elastic', w: 524, h: 232 }, figAlt: 'Short film, no sound: a latex mattress without coir bends on an adjustable base and returns to flat',
          row: [b('What Is the Latex Triad?', Q(8, 0)), b('Explore the Seven Zones', ST(3))], dd: [
          { h: 'When the pressure moves', b: 'Press a hand into latex and lift it: the surface follows your palm up. The same happens under your body. The place you have left recovers while the place you have reached gives way.' }] },
        { title: 'How does it adapt to sleeping positions?', label: 'Your sleeping position', lead: 'On your side, your **shoulder** needs space to settle. On your back, the mattress supports the curve of your **waist**.', fig: pic('rear', { pos: '50% 62%' }), figAlt: 'A sleeper on their side seen from behind, the shoulder settling into the latex',
          row: [b('Explore the Seven Zones', ST(3)), b('Compare Depths', ST(2))], dd: [
          { h: 'On your side', b: 'Your weight rests on a narrow line, with the shoulder and the hip pressing deepest. The latex compresses most at those two points and keeps contact with your waist between them.' },
          { h: 'On your back', b: 'The load is spread more evenly. The pelvis is the heaviest part, so the core needs to resist there while still reaching up to the small of your back.' }] }] },
      { title: 'Firmness Regulation', page: 0, qs: [
        { title: 'How is firmness chosen?', label: 'How firmness is chosen', lead: 'Start with your **weight and proportions**. For two sleepers, consider **each person separately**.', fig: live('cards', { cards: [{ t: 'Soft', v: 'Up to 48 kg', s: 'More give' }, { t: 'Medium', v: '49–83 kg', s: 'Balanced response' }, { t: 'Firm', v: '84–114 kg', s: 'More resistance' }, { t: 'Extra Firm', v: '115 kg and over', s: 'Coir, flat base only' }], dots: 1 }), figAlt: 'Firmness by body weight: Soft up to 48 kg, Medium 49 to 83 kg, Firm 84 to 114 kg, Extra Firm 115 kg and over',
          row: [b('Choose Firmness', STEP('firmness')), b('Between Levels?', Q(4, 2))], dd: [
          { h: 'Firmness is a relation', b: 'The same mattress feels different to two people. A heavier sleeper compresses it further, so they need more resistance to rest at the same height. That is why we begin with the body and not with the words soft or hard.' },
          { h: 'Two sleepers', b: 'Do not add your weights together. Each of you rests on your own part of the mattress, so each of you should be considered alone. If the answers differ, ask us before you order.' }] },
        { title: 'What are the density references?', label: 'Density references', lead: 'The approximate latex densities are **55 kg/m³ for Soft**, **64 for Medium** and **72 for Firm**, about 15% lighter than Botanic Original. Extra Firm adds 2 cm of coir to Firm latex. The **ILD is lower by the same share: 17, 24 and 31**.', fig: live('bars', { head: 'Approximate latex density, kg/m³', rows: [{ n: 'Soft', v: '55', p: 55 / 72 * 92 }, { n: 'Medium', v: '64', p: 64 / 72 * 92 }, { n: 'Firm', v: '72', p: 92 }, { n: 'Extra Firm', v: '72 + 2 cm coir', p: 92, coir: 1 }] }), figAlt: 'Approximate latex density: Soft 55, Medium 64, Firm 72 kg/m³, Extra Firm 72 kg/m³ with 2 cm of coir',
          row: [b('Choose Firmness', STEP('firmness')), b('Compare Density', ST(1))], dd: [
          { h: 'What the figures mean', b: 'They are reference values for the latex itself. ILD measures how much the latex resists when it is pressed: a higher figure feels firmer. More latex in the same volume gives more resistance, so the density rises from Soft to Firm.' },
          { h: 'Where the coir belongs', b: 'Extra Firm uses the same latex density as Firm. Its extra resistance comes from 2 cm of coconut coir, so we show the coir as a thickness and keep it apart from the density.' }] },
        { title: 'What if I am between levels?', label: 'Between two levels', lead: 'Tell us your **height, weight, usual sleeping position** and how your current mattress feels. We can help you choose.', fig: live('cards', { cards: [{ t: 'Your height' }, { t: 'Your weight' }, { t: 'Your sleeping position' }, { t: 'Your current mattress' }], num: 1 }), figAlt: 'What to tell us: your height, your weight, your sleeping position and how your current mattress feels',
          row: [b('Contact Us', CONTACT), b('Choose Firmness', STEP('firmness'))], dd: [
          { h: 'Near a boundary', b: 'Two neighbouring levels can both be reasonable. Broad shoulders on a light frame, or a preference for sleeping on your side, may point one way; a wish for a steadier surface may point the other.' },
          { h: 'What we do with your answer', b: 'We look at the whole picture and suggest one level, with the reason. The choice stays yours.' }] }] },
      { title: 'Height & Construction', page: 0, qs: [
        { title: 'What heights are available?', label: 'Available heights', lead: 'Choose **16, 18, 20 or 26 cm**, including the quilted cover.', fig: depthsRow(), figAlt: 'Drawing to scale of the four depths: 16, 18, 20 and 26 cm',
          row: [b('Compare Depths', ST(2)), b('Choose Depth', STEP('depth'))], dd: [
          { h: 'Finished height', b: 'The height you choose is the height of the finished mattress with its cover on. Add it to the height of your bed base to see how high you will sit, and check it against your headboard and fitted sheets.' }] },
        { title: 'What is the internal depth?', label: 'The internal depth', lead: 'The internal depths are **14, 16, 18 and 24 cm** respectively. Extra Firm also contains coir.', fig: live('table', { head: ['Finished height', '16 cm', '18 cm', '20 cm', '26 cm'], rows: [['Quilted cover', '2 cm', '2 cm', '2 cm', '2 cm'], ['Internal depth', '14 cm', '16 cm', '18 cm', '24 cm']], foot: 'The cover adds about 1 cm above and 1 cm below.' }), figAlt: 'Finished height and internal depth: 16 and 14 cm, 18 and 16 cm, 20 and 18 cm, 26 and 24 cm',
          row: [b('Compare Depths', ST(2)), b('Inside the Core', ST(0))], dd: [
          { h: 'Where the 2 cm go', b: 'The quilted cover adds about 1 cm above the core and 1 cm below it. In Soft, Medium and Firm the rest is latex.' },
          { h: 'Extra Firm', b: 'Part of the internal depth is coconut coir. If you would like the layers for a particular height, ask us and we will confirm them for your order.' }] },
        { title: 'Does greater height change the feel?', label: 'Does height change the feel?', lead: 'A deeper core has **more room to compress** around your contours. You choose **firmness separately**.', fig: pic('depths-two', { wide: false, labels: [L('**16 cm**', 125, 194, 18), L('**26 cm**', 370, 194, 18)] }), figAlt: 'Drawing to scale of the 16 cm and the 26 cm mattress side by side',
          row: [b('Compare Depths', ST(2)), b('Choose Depth', STEP('depth'))], dd: [
          { h: 'Deeper does not mean softer', b: 'A Medium core is Medium at every height. In a deeper one the shoulder and the hip have more latex beneath them to work with, which side sleepers often notice first.' }] }] },
      { title: '7-Zone System', page: 1, qs: [
        { title: 'How are zones created?', label: 'How zones are created', lead: 'The **size and spacing of the perforations** change how the latex responds along your body.', fig: pic('perforation', { pos: '50% 50%' }), figAlt: 'The perforation pattern of the core seen from above, changing from zone to zone',
          row: [b('Explore the Seven Zones', ST(3)), b('Which Seven Zones?', Q(6, 1))], dd: [
          { h: 'One piece of latex', b: 'The zones are not separate parts. They are moulded into one continuous core. Where there are more openings, less latex carries you and the surface yields more. Where there are fewer, it resists more.' }] },
        { title: 'Which seven zones?', label: 'Which seven zones', lead: '**Head and neck**, **shoulders**, **back**, **pelvis and lower back**, **knees**, **legs**, then **ankles and feet**.', fig: zonesRow(), figAlt: 'The seven zones along the body: head and neck, shoulders, back, pelvis and lower back, knees, legs, ankles and feet',
          row: [b('Explore the Seven Zones', ST(3)), b('How Zones Are Created', Q(6, 0))], dd: [
          { h: 'Which way round', b: 'The pattern follows the body from the head to the feet, so the mattress needs to lie lengthways on your bed. The zones run across the full width, whichever side you sleep on.' }] },
        { title: 'What does this do for posture?', label: 'Zones and posture', lead: '**More give around your shoulders** and **steadier support beneath your pelvis** help distribute your weight.', fig: { clip: 'zones', w: 524, h: 232 }, figAlt: 'Short film, no sound: seven zones appear beneath a sleeper on their side, with an arrow for how firmly each one answers',
          row: [b('Explore the Seven Zones', ST(3)), b('Your Sleeping Position', Q(3, 2))], dd: [
          { h: 'Two needs at the same time', b: 'On your side the shoulder wants to sink a little, while the pelvis wants to be held. A surface that answers both in the same way has to compromise. Zones let the core give more in one place and resist more in the other.' },
          { h: 'What we do not promise', b: 'A mattress can support the position you sleep in. It does not treat a medical condition. If you have one, ask your doctor what suits you.' }] }] },
      { title: 'Breathability', page: 1, qs: [
        { title: 'How does air move?', label: 'How air moves', lead: 'Air travels through the **open cells** in the latex and the **channels** through the core.', fig: { clip: 'air', w: 524, h: 232 }, figAlt: 'Short film, no sound: a fine cloth lifts above perforated latex as air passes through',
          row: [b('Inside the Core', ST(0)), b('What Affects Temperature?', Q(7, 2))], dd: [
          { h: 'Two kinds of path', b: 'The foam is made of small connected cells, so air can pass from one to the next. The moulded channels add wider vertical paths, and movement during the night pushes air through both.' }] },
        { title: 'What is the sleep microclimate?', label: 'The sleep microclimate', lead: 'It is the **warmth and moisture** around you as you sleep. Airflow helps **moisture disperse**.', fig: pic('surface', { pos: '50% 40%' }), figAlt: 'Openings in the surface of the latex core',
          row: [b('Inside the Core', ST(0)), b('How Air Moves', Q(7, 0))], dd: [
          { h: 'The space between you and your bed', b: 'Everyone gives off warmth and moisture at night. They collect in the thin space around the body, held in by the bedding. When air can move, moisture has somewhere to go and the surface feels fresher in the morning.' }] },
        { title: 'What affects temperature?', label: 'What affects temperature', lead: 'Your **cover, bedding and room temperature** all affect how warm you feel.', fig: live('cards', { cards: [{ t: 'Cover', s: 'Cotton feels airy; wool is warmer' }, { t: 'Bedding', s: 'The weight of your duvet, the fabric of your sheets' }, { t: 'Room', s: 'Temperature and fresh air' }] }), figAlt: 'What affects how warm you feel: the cover, the bedding and the room',
          row: [b('Compare the Covers', Q(9, 1)), b('Choose Cover', STEP('cover'))], dd: [
          { h: 'Two examples', b: 'A heavy duvet can keep you warm on the airiest mattress. A bedroom that is a few degrees warmer in summer changes the whole night. The core helps air to move; it does not set a temperature.' }] }] },
      { title: 'Latex Benefits', page: 1, qs: [
        { title: 'What is the Latex Triad?', label: 'The Latex Triad', lead: '**Density** describes how much material occupies a given volume. **Elasticity** lets it flex. **Rapid recovery** lets it follow you as you turn.', fig: live('cards', { cards: [{ t: 'Density', s: 'Material in a given volume' }, { t: 'Elasticity', s: 'It flexes under you' }, { t: 'Rapid recovery', s: 'It follows as you turn' }], num: 1 }), figAlt: 'The Latex Triad: density, elasticity and rapid recovery',
          row: [b('How Latex Responds', Q(3, 1)), b('Inside the Core', ST(0))], dd: [
          { h: 'Something you can see for each', b: 'Density: lift a corner and you feel the weight of the material. Elasticity: press your palm in and the latex bends around it. Rapid recovery: take your hand away and the surface is level again.' },
          { h: 'Density is not firmness', b: 'Density is measured in kilograms per cubic metre. Firmness is how much the surface resists you. They are related, and they are still two different things.' }] },
        { title: 'How does it compare with other materials?', label: 'Compared with memory foam', lead: 'Latex **springs back quickly** after pressure lifts. Memory foam usually recovers **more slowly**.', fig: live('table', { head: ['', 'Natural latex', 'Memory foam'], rows: [['When pressure lifts', 'Springs back quickly', 'Usually recovers slowly'], ['As you turn', 'Follows you at once', 'Takes time to reshape'], ['Surface feel', 'On the surface', 'In the surface']], foot: 'A general comparison. Individual products differ.' }), figAlt: 'Natural latex springs back quickly; memory foam usually recovers more slowly',
          row: [b('How Latex Responds', Q(3, 1)), b('What Makes It Different?', Q(2, 2))], dd: [
          { h: 'Try it with your hand', b: 'Press into each material for a few seconds, then let go. Latex rises with your hand. A slow foam keeps the print of your palm for a while. Neither is wrong: they are different ways of being held.' }] },
        { title: 'Why natural latex?', label: 'Why natural latex', lead: 'Everything we do serves one thing: a **100% natural latex mattress**. **Rubber-tree latex** combines flexibility with resilience.', fig: pic('bucket', { pos: '50% 62%' }), figAlt: 'Natural latex, a white milky sap, running from a tapped rubber tree into a collecting bowl',
          row: [b('Where Latex Comes From', Q(2, 1)), b('How Long It Should Last', Q(10, 1))], dd: [
          { h: 'A material that keeps its shape', b: 'Latex is elastic by nature: it stretches, compresses and returns. A night brings many small movements, and the core answers each of them and comes back to level.' },
          { h: 'If you have a latex allergy', b: 'This mattress contains natural rubber latex. If you are allergic to latex, ask your doctor before you choose it.' }] }] },
      { title: 'Cover System', page: 1, qs: [
        { title: 'Which covers can I choose?', label: 'Which covers', lead: 'Choose **Natural Cotton**, **Cotton & Wool**, **Aloe Vera with Cotton & Viscose**, or **Cashmere with Silver Ions**.', fig: live('cards', { cards: [{ t: 'Natural Cotton', img: 'cv0' }, { t: 'Cotton & Wool', img: 'cv1' }, { t: 'Aloe Vera Blend', img: 'cv2' }, { t: 'Cashmere & Silver Ions', img: 'cv3' }] }), figAlt: 'The four cover fabrics: natural cotton, cotton and wool, aloe vera with cotton and viscose, cashmere with silver ions',
          row: [b('Choose Cover', STEP('cover')), b('Their Characteristics', Q(9, 1))], dd: [
          { h: 'One construction, four fabrics', b: 'Every cover is quilted, zips off and can be washed. What you choose is the fabric that touches your sheet and the way it feels.' }] },
        { title: 'What are their characteristics?', label: 'Their characteristics', lead: '**Cotton** feels airy. **Wool** offers a warmer reverse side. The **Aloe Vera** blend stretches gently. **Cashmere** adds a softer touch.', fig: live('table', { head: ['', 'Touch', 'Good to know'], rows: [['Natural Cotton', 'Airy, neutral', 'All year round'], ['Cotton & Wool', 'Airy or warm', 'Two seasonal sides'], ['Aloe Vera Blend', 'Soft, elastic', 'With cotton and viscose'], ['Cashmere', 'The softest touch', 'With silver ions']] }), figAlt: 'The touch of the four cover fabrics compared',
          row: [b('Choose Cover', STEP('cover')), b('How It Is Washed', Q(9, 2))], dd: [
          { h: 'Two seasons in one cover', b: 'Cotton & Wool has cotton on one side and wool on the other. Turn the mattress over, with help, when the season changes: the cotton side for summer, the wool side for winter.' },
          { h: 'Stretch', b: 'The Aloe Vera blend and the cashmere fabric are the more elastic ones. They move a little more freely with the latex beneath them.' }] },
        { title: 'How is the cover built and washed?', label: 'Construction and washing', lead: 'The padded cover adds **1 cm on each side**. Unzip it, wash gently at **up to 40°C** and let it **dry completely** before refitting.', fig: pic('zip', { pos: '50% 55%' }), figAlt: 'The zip of the quilted cover at the corner of the mattress',
          row: [b('Choose Cover', STEP('cover')), b('Inside the Core', ST(0))], dd: [
          { h: 'Taking it off', b: 'Open the zip all the way round and lift the top half away first. Leave the latex core lying flat, out of direct sunlight, while the cover is in the wash.' },
          { h: 'Putting it back', b: 'Follow the care label and use a gentle programme. Refit the cover only when it is dry through, quilting included. Start with the corners, then close the zip slowly.' }] }] },
      { title: 'Quality & Durability', page: 1, qs: [
        { title: 'Which checks matter?', label: 'Which checks matter', lead: 'Ask us **which material tests** cover the latex and which apply to **your chosen textile**.', fig: live('cards', { cards: [{ t: 'The latex', s: 'Tests of the core material' }, { t: 'The textile', s: 'Tests of the fabric you choose' }, { t: 'The factory', s: 'How production is controlled' }] }), figAlt: 'Three kinds of check: the latex, the textile and the factory',
          row: [b('Contact Us', CONTACT), b('How Long It Should Last', Q(10, 1))], dd: [
          { h: 'Read the name on the document', b: 'A certificate belongs to what was tested. One may cover the latex, another a fabric, a third the way a factory works. None of them speaks for the whole mattress on its own.' },
          { h: 'Ask for the current ones', b: 'Certificates have dates. Write to us with the cover you have in mind and we will send you the documents that apply to it.' }] },
        { title: 'How long should it last?', label: 'How long it should last', lead: 'Ambient has a **10-year core warranty** against abnormal deformation. Around **20 years** is an estimate of working life under normal use.', fig: live('bars', { head: 'The latex core, in years', rows: [{ n: 'Warranty', v: '10 years', p: 50, on: 1 }, { n: 'Estimate', v: 'around 20', p: 100 }], foot: 'The estimate assumes normal use on a suitable base.' }), figAlt: 'The latex core: a 10-year warranty and an estimated working life of around 20 years',
          row: [b('Safety and Maintenance', Q(10, 2)), b('Contact Us', CONTACT)], dd: [
          { h: 'The warranty', b: 'Ten years, for the latex core, against abnormal deformation. The textile cover is separate from it.' },
          { h: 'The estimate', b: 'Around twenty years is what we expect from the core with ordinary use on a suitable base. It is an expectation and not a second warranty: how you use and care for the mattress makes a difference.' }] },
        { title: 'What about safety and maintenance?', label: 'Safety and maintenance', lead: 'Check that your **base suits the construction**. Follow the cover care label and allow the fabric to **dry fully**.', fig: live('cards', { cards: [{ t: 'Base', s: 'Even and stable. Flat for Extra Firm' }, { t: 'Cover', s: 'Gentle wash, up to 40°C' }, { t: 'Core', s: 'Keep it dry and out of the sun' }] }), figAlt: 'Care: an even, stable base, a gentle wash for the cover, a dry core away from sunlight',
          row: [b('How the Cover Is Washed', Q(9, 2)), b('Base and Delivery', Q(11, 2))], dd: [
          { h: 'Looking after the core', b: 'Never wash the latex itself. Keep it dry, let air reach it from below and keep it out of direct sunlight, which ages natural rubber.' },
          { h: 'Who it is made for', b: 'Ambient is an adult mattress. The material tests we hold describe materials; they are not an approval for infant sleep.' }] }] },
      { title: 'Made to Order', page: 1, qs: [
        { title: 'How is my mattress made?', label: 'How it is made', lead: 'We make your mattress to the **size, depth, firmness and cover** you confirm. Contact us for a **custom size**.', fig: live('cards', { cards: [{ t: 'Size' }, { t: 'Depth' }, { t: 'Firmness' }, { t: 'Cover' }], num: 1 }), figAlt: 'Four choices make your mattress: size, depth, firmness and cover',
          row: [b('Choose Size', STEP('size')), b('Contact Us', CONTACT)], dd: [
          { h: 'When it begins', b: 'Production starts from your confirmed order. Read your four choices once more on the review screen: that is the mattress we make.' },
          { h: 'A size that is not in the list', b: 'Boats, campers, antique frames: send us the width and length you need, with the depth and firmness you prefer, and we will reply with a price.' }] },
        { title: 'What is included?', label: 'What is included', lead: '**Two Classic latex pillows** measuring **60 × 40 × 14 cm** each come with your mattress.', fig: pic('pillow', { pos: '50% 45%' }), figAlt: 'Classic latex pillow',
          row: [b('Choose Size', STEP('size')), b('Which Covers?', Q(9, 0))], dd: [
          { h: 'With every Ambient', b: 'The mattress in the cover you choose and two Classic latex pillows, each 60 × 40 × 14 cm. The pillows are included in the price.' }] },
        { title: 'Which base and delivery?', label: 'Base and delivery', lead: '**Extra Firm** requires a **stable, flat base**. For adjustable beds, choose a version **without coir**. We confirm delivery for your order.', fig: pic('base', { wide: false, labels: [L('**Soft, Medium and Firm only**', 262, 212, 14)] }), figAlt: 'A latex core without coir on an adjustable bed base',
          row: [b('Choose Firmness', STEP('firmness')), b('Contact Us', CONTACT)], dd: [
          { h: 'Your bed base', b: 'The mattress needs an even surface that lets air through. If your base is slatted, tell us the distance between the slats and we will confirm that it suits your choice.' },
          { h: 'Your delivery', b: 'Because the mattress is made for you, the date depends on the order. We confirm it for your configuration and address after you place it.' }] }] }
    ],
    band: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], index: [[[0, 1, 2], [3, 4, 5]], [[6, 7, 8], [9, 10, 11]]],
    gallery: [
      ['finished', 'Ambient', 'The finished Ambient mattress in its quilted cover', Q(0, 0)], ['cutaway', 'Under the cover', 'Ambient mattress with the quilted cover cut back at the edge, showing the natural latex core', Q(2, 0)],
      ['core', 'The cut edge', 'The cut edge of the Ambient mattress from near: quilted cover, then perforated natural latex', Q(2, 2)], ['rear', 'Body contact', 'A sleeper seen from behind on a natural latex core', Q(3, 2)],
      ['side', 'Side sleeping', 'A sleeper on their side on a natural latex core', Q(3, 0)], ['quilt', 'Quilting', 'Close view of the quilted side of the cover', Q(9, 2)],
      ['room', 'In the bedroom', 'Ambient on an upholstered bed beside a window', Q(0, 2)], ['bucket', 'From the tree', 'Natural latex, a white milky sap, running from a tapped rubber tree into a collecting bowl', Q(8, 2)], ['block', 'Latex detail', 'Close view of perforated natural latex', Q(3, 1)],
      ['perforation', 'Seven zones from above', 'The perforation pattern of the seven zones seen from above', Q(6, 0)]].map(([img, title, alt, about]) => ({ img, thumb: img, title, caption: title, alt, about })),
    selPhoto: 'quilted',
    studies: [
      { title: 'Inside the Core', sub: 'See how the quilted cover surrounds the natural latex.', fig: pic('cutaway', { w: 842, h: 616, wide: false, labels: [{ text: '01', x: 250, y: 215, size: 16 }, { text: '02', x: 560, y: 262, size: 16 }, { text: '03', x: 410, y: 410, size: 16 }] }), alt: 'Ambient mattress with the quilted cover cut back at the edge, showing the perforated natural latex core',
        items: [{ num: '01', h: 'The quilted cover', b: 'It unzips to reveal the latex beneath and adds about 1 cm on each side.' }, { num: '02', h: 'The perforations', b: 'They allow air to pass through the core and vary its response along your body.' }, { num: '03', h: 'The core', b: 'Soft, Medium and Firm use latex throughout. Extra Firm adds coconut coir for extra resistance.' }], cta: b('What Is Inside?', Q(2, 0)) },
      { title: 'Ambient vs Botanic Original', sub: 'Compare density and the published King Size example.', fig: live('table', Object.assign({ w: 842, h: 616, big: 1, foot: 'Indicative figures. Depth and cover can affect the total weight.' }, compare)), alt: 'Ambient and Botanic Original compared at Medium: density 64 and 75 kg/m³, firmness ILD 24 and 28, approximate UK King weight 50 and 59 kg',
        items: [{ num: '01', h: 'Density and ILD', b: 'At equal core volume, lower density means less latex by weight. The ILD, the measure of resistance, falls by the same share.' }, { num: '02', h: 'Weight', b: 'The published example differs by about 9 kg.' }, { num: '03', h: 'Price', b: 'Using less latex by weight helps us offer Ambient at a more accessible price.' }], cta: b('How Do They Feel?', Q(1, 2)) },
      { title: 'Compare Depths', sub: 'Choose how much latex depth you want beneath you.', fig: pic('depths-all', { w: 842, h: 616, wide: false, labels: DEPTHS.flatMap(([d, c], i) => [L(`**${d} cm**`, 102 + 197.5 * i, 496, 28), L(`${c} cm inside the cover`, 102 + 197.5 * i, 534, 15)]) }), alt: 'Drawing to scale of the four depths: 16, 18, 20 and 26 cm finished, 14, 16, 18 and 24 cm inside the cover',
        items: [{ num: '01', h: 'The cover', b: 'The quilted cover adds 2 cm in total to every depth.' }, { num: '02', h: 'More depth', b: 'A deeper core has more room to compress around your shoulder and hip.' }, { num: '03', h: 'Extra Firm', b: 'It includes coconut coir. We confirm its layers for the height you choose.' }], cta: b('Choose Depth', STEP('depth')) },
      { title: 'The Seven Zones', sub: 'See how the core adapts along your body.', fig: pic('zones-study', { w: 842, h: 616, wide: false, labels: ZONES.flatMap((z, i) => [L(`**${i + 1}**`, 67.6 + 116.9 * i, 522, 22, i === 1 || i === 3 ? { light: 1 } : {}), L(`**${z}**`, 67.6 + 116.9 * i, 557, 14.5, i === 1 || i === 3 ? { light: 1 } : {})]) }), alt: 'The seven zones along the body: head and neck, shoulders, back, pelvis and lower back, knees, legs, ankles and feet',
        items: [{ num: '01', h: 'Head and neck', b: 'They rest on a steady surface.' }, { num: '02', h: 'Shoulders', b: 'This section yields more, so your shoulder can settle.' }, { num: '03', h: 'Back and pelvis', b: 'Your upper back and pelvis have firmer support. The other zones follow your knees, legs and feet.' }], cta: b('How Are Zones Created?', Q(6, 0)) },
      { title: 'Is It for Me?', sub: 'Find the feel that suits you best.', fig: pic('room', { w: 842, h: 616, pos: '50% 38%' }), alt: 'Ambient on an upholstered bed beside a window',
        items: [{ num: '01', h: 'Ambient', b: 'For a responsive mattress with a little more give.' }, { num: '02', h: 'Botanic Original', b: 'For a denser, more substantial feel.' }, { num: '03', h: 'Dual Plush or Bio Comfort', b: 'For a separate comfort layer, explore Botanic Dual Plush. For a capsule core, compare Bio Comfort.' }], cta: b('Find Out More', FIT) }
    ].map((s, i) => Object.assign(s, { kicker: `A CLOSER LOOK   /   0${i + 1}` })),
    fit: { kicker: 'WHO IT IS FOR', title: 'Is It for Me?', img: pic('side', { w: 500, h: 374, pos: '30% 50%' }), alt: 'A sleeper on their side on a natural latex core', items: [
      { h: 'You like a responsive mattress', b: 'Choose Ambient if you like latex that springs back, with **a little more give**.' },
      { h: 'You prefer a denser feel', b: '**Botanic Original** feels more substantial at the same firmness.', more: { text: 'Open Botanic Original', model: 'botanic' } },
      { h: 'You want something different', b: 'A separate **comfort layer**, or a **capsule core**.', more: [{ text: 'Botanic Dual Plush', model: 'dual' }, { text: 'Bio Comfort', model: 'bio' }] },
      { h: 'You are not sure', b: 'Tell us your height, weight and usual sleeping position. We will help you choose.' }],
      how: b('Compare Density', ST(1)), choose: b('Choose Size', STEP('size')) },
    stepPages: {
      size: { links: [] },
      depth: { head: 'The same firmness at every depth', text: 'The quilted cover is included in the height. A deeper core has more room to compress around your contours; you choose firmness separately.', compare: b('Compare Depths', ST(2)), links: [] },
      firmness: { order: b('How Is Firmness Chosen?', Q(4, 0)), hold: { h: 'Between two levels?', b: 'Consider each sleeper separately. Near a boundary, tell us your height, weight and usual sleeping position and we will help you choose.' }, links: [] },
      cover: { links: [b('Compare the Covers', Q(9, 1)), b('Washing', Q(9, 2))] }
    },
    fabrics: ['Natural Cotton', 'Cotton & Wool', 'Aloe Vera Blend', 'Cashmere & Silver Ions'],
    clips: {
      origin: { id: 'v0', cap: 'Natural origin', alt: 'Short film, no sound: latex collected from the rubber tree and made into Dunlop latex foam', poster: 'postv0', file: 'https://media.divinedunlop.com/videos/natural-latex-milk-to-foam-origin.mp4' },
      air: { id: 'v1', cap: 'Air through latex', alt: 'Short film, no sound: a fine cloth lifts above perforated latex as air passes through', poster: 'postv1', file: 'https://media.divinedunlop.com/videos/natural-latex-airflow-ventilation-channels.mp4' },
      zones: { id: 'v2', cap: 'Seven zones', alt: 'Short film, no sound: seven zones appear beneath a sleeper on their side, with an arrow for how firmly each one answers', poster: 'postz', file: '__FILM__ambient-seven-zones' },
      durability: { id: 'v3', cap: 'Quality control', t0: 5, alt: 'Short film, no sound: a press works the latex core again and again during quality control', poster: 'postd', file: 'https://media.divinedunlop.com/videos/natural-latex-durability-pressure-test.mp4' },
      elastic: { id: 'v4', cap: 'Soft, Medium and Firm', fit: 'contain', alt: 'Short film, no sound: a latex mattress without coir bends on an adjustable base and returns to flat', poster: 'poste', file: 'https://media.divinedunlop.com/videos/natural-latex-elasticity-adjustable-bed.mp4' }
    },
    film: { poster: 'finished' }
  };
  C.topics.forEach((t, i) => { t.bandAs = i; });
  return C;
}

/* what the customer must never read here (briefs 04 to 07) */
export const FORBIDDEN = [/stretching/i, /blood/i, /spinal|spine/i, /orthop(a)?edic/i, /therap/i, /cure/i, /anti-?mite|dust mite/i, /antibacterial/i, /hypoallergenic/i, /biodegradable/i, /overheat/i, /\bcooling\b/i, /cools\b/i,
  /oeko|eco-?institut|hohenstein|\biso\b|siemens/i, /organic/i, /guarantee/i, /best price/i, /cheap/i, /\b(47|85|87|88|110|120)\s*kg\b/i, /contact-us/i, /£/, /\u2014/];
