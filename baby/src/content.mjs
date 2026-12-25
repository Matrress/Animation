/* Baby & Junior: every word of the television and of the Classic View (British English). The only source is the live product description of Ecwid product 876311857
   (read 25 Dec 2026) and its shop options (fixtures/options-876311857.json). Nothing is added: no medical, cooling or allergy-relief claim, no weight guide, no price
   (the shop gives it), no promise about safety. The safer sleep wording is the live page's own. */
const Q = (t, q, tab) => ({ k: 'q', t, q, tab: tab || 'qa' });
const ST = (i) => ({ k: 'study', i }), STEP = (role) => ({ k: 'step', role });
const pic = (src, o) => Object.assign({ src, w: 524, h: 232, labels: [], links: [], wide: true }, o || {});
const live = (t, o) => Object.assign({ live: t, w: 524, h: 232 }, o);
const draws = (list, o) => Object.assign({ draws: list, w: 524, h: 232 }, o || {});
const clip = (id) => ({ clip: id, w: 524, h: 232 });
const b = (text, to) => ({ text, to });
const IN = { 10: '3.9', 12: '4.7', 14: '5.5', 16: '6.3' };
const D4 = (long) => [10, 12, 14, 16].map((c) => ({ o: { kind: 'depth', cm: c, label: `A mattress ${c} cm deep, drawn to the same scale as the others` }, t: `${c} cm`, s: long ? `${IN[c]} in, ${c < 13 ? 'Baby Cot' : 'Junior'}` : c < 13 ? 'Baby Cot' : 'Junior' }));
const FIT_OK = { o: { kind: 'fit', label: 'A cot frame from above: length and width are measured inside the frame, and the mattress fills it' }, t: 'Fits snugly', s: 'No gaps at the sides or ends' };
const FIT_NO = { o: { kind: 'fit', gap: 1, label: 'A cot frame from above with a smaller mattress: gaps are left at the sides and ends' }, t: 'Does not fit', s: 'Choose the size that matches the frame' };
const MAX = { o: { kind: 'max', label: 'A cot from the side: the top of the mattress stays below the maximum depth its maker allows' }, t: 'Within the maker’s maximum', s: 'Read it in your cot’s instructions' };

export function content() {
  const C = {
    model: {
      key: 'baby', name: ['Baby & Junior', 'Mattress'], sub: '100% Natural Latex Mattress',
      palette: { bg: '#F7F5F1', w: '#FFFFFF', text: '#2F2E2C', dark: '#2F2E2C', line: '#DAD4C9', sel: '#EBE6DC', ink2: '#55514B', mute: '#EBE6DC', acc: '#DAD4C9', acc2: '#8C8375', acct: '#2F2E2C', uline: '#8C8375', fbl: '#DAD4C9', dsel: 1 },
      steps: [{ role: 'size', kind: 'size', title: 'Choose Size', hint: 'Cot or Junior' }, { role: 'depth', kind: 'depth', title: 'Choose Depth', hint: '10 to 16 cm' }],
      depths: { 10: { coll: 'Baby Cot', note: 'For cots and cot beds that allow a mattress of this depth.' }, 12: { coll: 'Baby Cot', note: 'More latex, when your cot’s maximum mattress depth allows it.' },
        14: { coll: 'Junior', note: 'For your child’s own bed, and the years that follow.' }, 16: { coll: 'Junior', note: 'The most latex under a growing child.' } },
      firmness: { rule: 'none', bands: [] }, film: {}, contactUrl: 'https://divinedunlop.com/contacts'
    },
    fact: { h: 'Medium, in every size', b: 'One firmness for the whole range, **chosen for a growing child**.', to: Q(0, 2) },
    home: {
      kicker: 'A NATURAL ENVIRONMENT FOR YOUR CHILD', title: [{ t: 'Baby & Junior', size: 50, bold: true }, { t: '100% Natural Latex Mattress', size: 27, bold: false }],
      text: 'One core of **100% natural Dunlop latex** in a **100% cotton cover** that comes off. From the cot to the bed that follows.',
      deeper: Q(0, 0), fitLabel: 'Is It for Me?', touch: 'Look Inside', start: { text: 'Choose Your Size', to: STEP('size') }, video: { x: 506, y: 120, w: 608, h: 342 }, bandPhoto: 'band',
      band: [{ text: 'Look Inside', sub: 'Touch each part', to: ST(0) }, { text: 'No Glued Layers', to: Q(1, 1) }, { text: 'Washes at 40 °C', to: Q(6, 1) }, { text: 'Pillow From 12 Months', to: Q(8, 1) }],
      tabs: [
        { name: 'Ventilation', title: 'Air moves through the core', body: '**Open cells** and **ventilation channels** let air move through your child’s mattress, not only across its top.', clip: 'air', imgTo: Q(4, 0), imgLabel: 'How Air Moves', explore: { text: 'Explore Ventilation', to: Q(4, 1) }, depth: Q(4, 0, 'dd') },
        { name: 'One Piece', title: 'A single block of latex', body: 'The core is **moulded as one piece** of natural Dunlop latex. There are **no glued layers** and nothing else inside.', img: { src: 'macro', alt: 'Close view of a natural latex core with ventilation channels running through it' }, imgTo: Q(1, 1), imgLabel: 'Why One Piece', explore: { text: 'Explore the Inside', to: Q(1, 0) }, depth: Q(1, 1, 'dd') },
        { name: 'Origin', title: 'It begins with a tree', body: 'Your child sleeps on **latex from the rubber tree**, made by Dunlop Technology into one natural core.', clip: 'origin', imgTo: Q(2, 0), imgLabel: 'Where It Comes From', explore: { text: 'Explore Natural Latex', to: Q(2, 0) }, depth: Q(2, 0, 'dd') },
        { name: 'Cover', title: 'Cotton next to your child', body: 'The cover is **100% cotton**, quilted in wide waves. The zip opens it along the side and it **washes at 40 °C**.', img: { src: 'quilt', alt: 'The 100% cotton cover of the baby mattress, quilted in wide flowing waves' }, imgTo: Q(6, 0), imgLabel: 'What It Is Made Of', explore: { text: 'Explore the Cover', to: Q(6, 1) }, depth: Q(6, 0, 'dd') },
        { name: 'Fit', title: 'Snug, with no gaps', body: 'Measure **inside** the cot or bed frame. The right mattress fits snugly, with **no gaps at the sides or ends**.', draws: [FIT_OK], imgTo: ST(2), imgLabel: 'Measure Your Frame', explore: { text: 'Explore the Sizes', to: Q(5, 0) }, depth: Q(5, 1, 'dd') },
        { name: 'Depths', title: 'Four depths, two collections', body: 'Baby Cot comes in **10 and 12 cm**, Junior in **14 and 16 cm**. Choose the depth your cot or bed allows.', draws: D4(), imgTo: ST(1), imgLabel: 'See Them to Scale', explore: { text: 'Explore the Depths', to: Q(5, 2) }, depth: Q(5, 2, 'dd') }],
      heroAlt: 'The Baby & Junior mattress with its quilted cotton cover unzipped to show the one-piece natural latex core', heroPhoto: 'open', heroLabels: [],
      heroNotes: [{ t: '100% cotton cover', s: 'Quilted, comes off', x: 24, y: 15, up: 1, al: 'c', px: 31, py: 29 }, { t: 'One-piece latex core', s: '100% natural Dunlop latex', x: 21, y: 88, al: 'c', px: 27, py: 56 }, { t: 'Full-length zip', x: 74, y: 82, al: 'c', px: 62.8, py: 62 }]
    },
    topics: [
      { title: 'Why Baby & Junior?', page: 0, qs: [
        { title: 'Why did we make a mattress for children?', label: 'Why we made it', lead: 'So that your child can sleep on **two natural materials only**: a core of 100% natural latex and a cover of 100% cotton.', fig: pic('child', { pos: '60% 45%', notes: [{ t: 'A pillow', s: 'Only from 12 months', x: 86, y: 24, up: 1, al: 'c', px: 82, py: 62 }] }), figAlt: 'A young child asleep on their side, with a hand on a small white pillow',
          row: [b('Look Inside', ST(0)), b('Choose a Size', STEP('size'))], dd: [
          { h: 'A natural environment', b: 'From the first nights in the cot to the bed that follows, your child sleeps on a single core of **100% natural Dunlop latex**, in a quilted **100% cotton** cover that comes off. Nothing else is added: no other materials, and no glued layers.' },
          { h: 'A calmer night', b: 'A good sleeping environment helps your child settle, and a settled child means **more rest for you**.' }] },
        { title: 'What is the difference between Baby Cot and Junior?', label: 'Cot or Junior', lead: '**Baby Cot** is for your child’s cot or cot bed. **Junior** is for your child’s own bed, and it is made deeper.', fig: live('table', { head: ['', 'Baby Cot', 'Junior'], rows: [['Made for', 'Baby cots and cot beds', 'The move to a bed, and the years that follow'], ['Sizes', '4, from 60 × 110 to 70 × 140 cm', '6, from 70 × 160 to 90 × 200 cm'], ['Depths', '10 or 12 cm', '14 or 16 cm'], ['Firmness', 'Medium', 'Medium']] }), figAlt: 'Baby Cot and Junior compared: what each is made for, sizes, depths and firmness',
          row: [b('See the Sizes', Q(5, 0)), b('Choose a Size', STEP('size'))], dd: [
          { h: 'The same materials', b: 'The two collections are **not different levels of quality**. They are two solutions for two stages, made from the same 100% natural latex core and the same 100% cotton cover.' }] },
        { title: 'Why is there only one firmness?', label: 'Why only Medium', lead: 'The whole range is **Medium**, in every size and depth. It balances **your child’s weight** with the **support underneath**.', fig: live('cards', { cards: [{ t: 'Support', s: 'It comes from the density of the latex.' }, { t: 'Medium', s: 'One firmness for the whole range.', on: 1 }, { t: 'Adaptation', s: 'It comes from the elasticity of the latex.' }] }), figAlt: 'Support comes from density, adaptation from elasticity, and Medium holds the balance between them',
          row: [b('How Latex Supports', Q(3, 0)), b('Choose a Size', STEP('size'))], dd: [
          { h: 'For a growing body', b: 'A growing body needs **steady, even support**, from the first cot to the junior bed. Medium is chosen for that.' },
          { h: 'Our adult guide does not apply', b: 'We recommend a firmness to adults by their weight. That guide **does not apply to babies and children**, and it is not used for this range.' }] }] },
      { title: 'Inside', page: 0, qs: [
        { title: 'What is inside the mattress?', label: 'What is inside', lead: 'One block of **100% natural Dunlop latex** and one cover of **100% cotton**. There is nothing else.', fig: pic('open', { pos: '50% 52%', notes: [{ t: 'Cotton cover', x: 13, y: 24, up: 1, al: 'c', px: 27, py: 30 }, { t: 'Latex core', x: 12, y: 82, al: 'c', px: 27, py: 62 }, { t: 'Full-length zip', x: 73, y: 80, al: 'c', px: 63, py: 68 }] }), figAlt: 'The baby mattress with its cover opened: a cotton cover over one perforated block of natural latex',
          row: [b('Look Inside', ST(0)), b('The Cover', Q(6, 0))], dd: [
          { h: 'The core', b: 'Natural latex made by Dunlop Technology and **moulded as one piece**, with vertical ventilation channels through it.' },
          { h: 'The cover', b: 'Quilted cotton with wide transverse waves and a zip along the side, so the core **can be seen and checked**.' }] },
        { title: 'Why is the core made in one piece?', label: 'Why one piece', lead: 'A core moulded in one piece has **no glued layers**. Your child lies on **a single natural material**.', fig: pic('macro', { pos: '50% 30%', notes: [{ t: 'One moulded block', s: 'No glued layers', x: 16, y: 76, al: 'c', px: 30, py: 46 }, { t: 'Ventilation channels', x: 84, y: 20, up: 1, al: 'c', px: 74, py: 38 }] }), figAlt: 'A corner of a natural latex core, cut to show one solid block with vertical channels',
          row: [b('Look Inside', ST(0)), b('The Channels', Q(4, 1))], dd: [
          { h: 'One block, one job', b: 'The core supports your child and lets air through. The channels are **formed in the core during moulding**, so they are part of it.' }] },
        { title: 'Can I see the core for myself?', label: 'See the core', lead: 'Yes. A **zip along the side** opens the cover, so you can **look at the core whenever you like**.', fig: pic('zip', { pos: '50% 55%', notes: [{ t: 'The zip', s: 'Along the side', x: 72, y: 74, al: 'c', px: 48, py: 60 }] }), figAlt: 'Close view of the zip that runs along the side of the cotton cover',
          row: [b('Look Inside', ST(0)), b('Washing the Cover', Q(6, 1))], dd: [
          { h: 'What you will see', b: 'A single cream block of natural latex with rows of small openings on its surface. They are the tops of the **ventilation channels**.' }] }] },
      { title: 'Natural Latex', page: 0, qs: [
        { title: 'Where does the latex come from?', label: 'Where it comes from', lead: 'From the **rubber tree**. Its milk becomes the **100% natural latex** your child sleeps on.', fig: pic('bucket', { pos: '50% 62%', notes: [{ t: 'The milk of the rubber tree', x: 22, y: 20, up: 1, al: 'c', px: 46, py: 66 }] }), figAlt: 'Natural latex running from the bark of a rubber tree into a collecting bowl',
          row: [b('What It Is Tested For', Q(2, 1)), b('Look Inside', ST(0))], dd: [
          { h: 'Dunlop Technology', b: 'The latex is made into foam by Dunlop Technology and **moulded as one piece**, with the ventilation channels already in it.', fig: clip('origin') },
          { h: 'A latex allergy', b: 'This mattress **contains natural rubber latex**. If anyone in your household has a latex allergy, please seek medical advice before you buy.' }] },
        { title: 'What is the mattress tested for?', label: 'What it is tested for', lead: '**OEKO-TEX® Standard 100.** Tested for **harmful substances**, for baby use.', fig: live('cards', { cards: [{ t: 'OEKO-TEX® Standard 100', s: 'Tested for harmful substances, for baby use.', on: 1 }, { t: '100% natural latex', s: 'The core.' }, { t: '100% cotton', s: 'The cover.' }] }), figAlt: 'OEKO-TEX Standard 100, tested for harmful substances for baby use; the core is natural latex and the cover is cotton',
          row: [b('What Is Inside', Q(1, 0)), b('Latex Allergy', Q(7, 2))], dd: [
          { h: 'A clean sleep environment', b: 'A clean sleep environment, made **only from natural latex and cotton**, with no other elements, and tested for harmful substances.' }] }] },
      { title: 'Support & Adaptation', page: 0, qs: [
        { title: 'How does latex support a child?', label: 'How it supports', lead: '**Support comes from density** and **adaptation comes from elasticity**. Latex gives your child both together.', fig: draws([{ o: { kind: 'rest', label: 'A child’s weight rests on the latex: the surface adapts a little and the support from below is even' } }]), figAlt: 'Drawing: the latex adapts a little under your child and supports evenly from below',
          row: [b('Does My Child Sink?', Q(3, 1)), b('Why Medium?', Q(0, 2))], dd: [
          { h: 'They belong together', b: 'Your child needs support and adaptation **well balanced**. Latex gives them together, in one material.' }] },
        { title: 'Will my child sink into the mattress?', label: 'Does my child sink?', lead: 'No. Your child **rests on the mattress**, always, and is **free to turn and move**.', fig: live('cards', { cards: [{ t: 'On top', s: 'Your child does not sink in.', on: 1 }, { t: 'Free to move', s: 'Free to turn on the surface.' }, { t: 'Even support', s: 'Steady underneath.' }] }), figAlt: 'On top of the mattress, free to move, with even support underneath',
          row: [b('How Fast It Adapts', Q(3, 2)), b('Look Inside', ST(0))], dd: [
          { h: 'Keep it flat and clear', b: 'Keep the sleeping surface **flat and clear**, with a fitted sheet made for the exact mattress size.' }] },
        { title: 'How quickly does it adapt?', label: 'How fast it adapts', lead: '**At once.** The latex answers the moment your child touches it, with **no delay, as there is with memory foam**.', fig: clip('elastic'), figAlt: 'Short film: natural latex bends and returns, shown on an adult mattress',
          row: [b('How It Supports', Q(3, 0)), b('Natural Latex', Q(2, 0))], dd: [
          { h: 'Why it matters', b: 'A surface that answers at once **helps your child sleep more comfortably**.' },
          { h: 'About the film', b: 'The film shows how natural latex flexes, on **an adult mattress and an adjustable adult bed**. Your child’s mattress lies **flat** in a cot or bed.' }] }] },
      { title: 'Ventilation', page: 0, qs: [
        { title: 'How does air move through the mattress?', label: 'How air moves', lead: 'Through **open cells** and **ventilation channels**. Air moves through the core, **not only across its top**.', fig: clip('air'), figAlt: 'Short film: air passes through natural latex and lifts a fine cloth',
          row: [b('See the Channels', Q(4, 1)), b('Look Inside', ST(0))], dd: [
          { h: 'Temperature comfort', b: 'Children need **temperature comfort** as much as adults do.' },
          { h: 'Warmth and moisture', b: 'Warmth and moisture are what microbes like. The **more air moves through the core**, the less welcoming it is to them.' }] },
        { title: 'What are the ventilation channels?', label: 'The channels', lead: 'Small **vertical openings** through the core. They are **formed during moulding**, in the same block of latex.', fig: pic('core', { pos: '50% 40%', notes: [{ t: 'Vertical channel', x: 13, y: 22, up: 1, al: 'c', px: 34, py: 45 }, { t: 'Open cells', x: 11, y: 82, al: 'c', px: 28, py: 66 }] }), figAlt: 'A cut natural latex core seen from the side, with vertical ventilation channels and open cells',
          row: [b('How Air Moves', Q(4, 0)), b('The Core, Close', ST(3))], dd: [
          { h: 'Two ways through', b: 'The **open cells** are the fine structure of the latex itself. The **channels** are the larger, vertical paths through the core.' }] }] },
      { title: 'Sizes & Depths', page: 0, qs: [
        { title: 'Which sizes can I choose?', label: 'The ten sizes', lead: '**Ten sizes**: four for a cot or cot bed, and six for your child’s own bed.', fig: live('table', { head: ['Baby Cot', 'Junior', 'Junior'], rows: [['60 × 110 cm', '70 × 160 cm', '80 × 200 cm'], ['60 × 120 cm', '80 × 160 cm', '90 × 190 cm'], ['70 × 130 cm', '80 × 180 cm', '90 × 200 cm'], ['70 × 140 cm', '', '']] }), figAlt: 'The four Baby Cot sizes and the six Junior sizes in centimetres',
          row: [b('How to Measure', Q(5, 1)), b('Choose a Size', STEP('size'))], dd: [
          { h: 'Baby Cot in inches', b: '60 × 110 cm: 23.6 × 43.3 in; 60 × 120 cm: 23.6 × 47.2 in\n70 × 130 cm: 27.6 × 51.2 in; 70 × 140 cm: 27.6 × 55.1 in' },
          { h: 'Junior in inches', b: '70 × 160 cm: 27.6 × 63.0 in; 80 × 160 cm: 31.5 × 63.0 in\n80 × 180 cm: 31.5 × 70.9 in; 80 × 200 cm: 31.5 × 78.7 in\n90 × 190 cm: 35.4 × 74.8 in; 90 × 200 cm: 35.4 × 78.7 in' }] },
        { title: 'How do I know the size will fit?', label: 'How to measure', lead: 'Measure the **inside of the frame**, length and width. The mattress should **fit snugly, with no gaps** at the sides or ends.', fig: draws([FIT_OK, FIT_NO]), figAlt: 'Two cot frames from above: a mattress that fits snugly, and one that leaves gaps',
          row: [b('Measure & Fit', ST(2)), b('Choose a Size', STEP('size'))], dd: [
          { h: 'Why sizes differ', b: 'Cot and bed sizes **differ between manufacturers**. The right mattress is the one that matches the inside of your frame.' },
          { h: 'Check your cot', b: 'Follow its instructions on **mattress size** and **maximum mattress depth**. Use the mattress only in a cot or bed whose inner dimensions match the size you ordered.' }] },
        { title: 'Why are there four depths?', label: 'Why four depths', lead: '**Baby Cot** has two, 10 and 12 cm. **Junior** has two, 14 and 16 cm, with more latex under a growing child.', fig: draws(D4(), { grid: 1 }), figAlt: 'The four depths drawn to one scale: 10 and 12 cm for Baby Cot, 14 and 16 cm for Junior',
          row: [b('See Them to Scale', ST(1)), b('Which Depth?', Q(5, 3))], dd: [
          { h: 'For the cot', b: 'Baby cots are **built differently**. The right depth depends on your cot’s construction and the maximum mattress depth its maker allows.' },
          { h: 'For the bed', b: 'A child’s own bed is **used for longer**, so Junior is made deeper, with more latex over the years.' },
          { h: 'What changes', b: 'Within a size, length and width stay exactly the same. **Only the depth of the latex core changes.**' }] },
        { title: 'Which depth should I choose?', label: 'Which depth', lead: 'Start with **your cot or bed**. Read its instructions on **maximum mattress depth** and choose a depth within it.', fig: draws([MAX]), figAlt: 'A cot from the side: the mattress stays below the maximum depth its maker allows',
          row: [b('Compare Depths', ST(1)), b('Choose a Size', STEP('size'))], dd: [
          { h: 'Deeper is not better', b: '**A deeper mattress is not automatically a better one.** The right depth is the one that suits your cot or bed, so check its construction before you choose.' }] }] },
      { title: 'Cover & Care', page: 0, qs: [
        { title: 'What is the cover made of?', label: 'What it is made of', lead: '**100% cotton** fabric, quilted in **wide transverse waves**, with a zip along the side.', fig: pic('quilt', { pos: '50% 50%', notes: [{ t: '100% cotton', s: 'Quilted in wide waves', x: 17, y: 25, up: 1, al: 'c', px: 36, py: 52 }] }), figAlt: 'The quilted cotton cover of the baby mattress with its wide, flowing waves',
          row: [b('Washing the Cover', Q(6, 1)), b('Look Inside', ST(0))], dd: [
          { h: 'Closest to your child', b: 'The cover is the part of the mattress closest to your child: a **natural fibre next to the skin**.' }] },
        { title: 'Can I wash the cover?', label: 'Washing', lead: 'Yes. The cover **comes off** and can be **washed at 40 °C**. Follow the care instructions supplied with your mattress.', fig: live('cards', { num: 1, cards: [{ t: 'Open the zip', s: 'It runs along the side.' }, { t: 'Take the cover off', s: 'The core stays in one piece.' }, { t: 'Wash at 40 °C', s: 'Follow the care instructions.', on: 1 }] }), figAlt: 'Three steps: open the zip, take the cover off, wash it at 40 degrees',
          row: [b('The Zip', Q(1, 2)), b('Preparing the Cot', Q(7, 0))], dd: [
          { h: 'Bedding', b: 'Use a **fitted sheet made for the exact mattress size**, over the cover.' }] }] },
      { title: 'Safer Sleep', page: 0, qs: [
        { title: 'How should I prepare the cot?', label: 'Preparing the cot', lead: 'Keep the sleeping surface **flat and clear**, and always follow current guidance from **the NHS and The Lullaby Trust**.', fig: live('cards', { num: 1, cards: [{ t: 'Check the fit', s: 'Snug, within the cot’s maximum depth.' }, { t: 'Remove all packaging', s: 'Including any plastic wrapping.' }, { t: 'Add a fitted sheet', s: 'Made for the exact size.' }, { t: 'Keep it clear', s: 'Flat and clear.', on: 1 }] }), figAlt: 'Four steps: check the fit, remove all packaging, add a fitted sheet, keep the cot clear',
          row: [b('When to Use a Pillow', Q(7, 1)), b('Measure & Fit', ST(2))], dd: [
          { h: 'Guidance to follow', b: 'Always follow **current guidance from the NHS and The Lullaby Trust**, together with the instructions supplied with your cot.' },
          { h: 'Packaging', b: 'Remove all packaging, including any plastic wrapping, before use, and **keep it away from children**.' }] },
        { title: 'When can my child use the pillow?', label: 'When to use a pillow', lead: '**From 12 months.** A baby under 12 months sleeps **without a pillow**, on a firm, flat mattress in a clear cot.', fig: live('cards', { cards: [{ t: 'Under 12 months', v: 'No pillow', s: 'A firm, flat mattress and a clear cot.', on: 1 }, { t: 'From 12 months', v: 'Our gift pillow', s: 'In a cot bed or a bed of their own.' }] }), figAlt: 'Under 12 months no pillow, a firm flat mattress and a clear cot; from 12 months our gift pillow',
          row: [b('About the Pillow', Q(8, 1)), b('Preparing the Cot', Q(7, 0))], dd: [
          { h: 'What it is for', b: 'It is a **head pillow for sleep**, for your child in a cot bed or a bed of their own. The instructions supplied with it also state that it is for a child **from 12 months**.' },
          { h: 'Guidance to follow', b: 'Always follow current guidance from **the NHS and The Lullaby Trust**.' }] },
        { title: 'What if someone has a latex allergy?', label: 'Latex allergy', lead: 'This mattress **contains natural rubber latex**. If anyone in your household has a latex allergy, please **seek medical advice before you buy**.', fig: pic('macro', { pos: '50% 78%', notes: [{ t: 'Natural rubber latex', s: 'The whole core', x: 17, y: 24, up: 1, al: 'c', px: 34, py: 50 }] }), figAlt: 'Close view of the surface of natural rubber latex with its rows of openings',
          row: [b('Where It Comes From', Q(2, 0)), b('What It Is Tested For', Q(2, 1))], dd: [
          { h: 'Before you order', b: 'Think of **everyone in your household**, not only your child.' }] }] },
      { title: 'Delivery & Gift', page: 0, qs: [
        { title: 'How long does delivery take?', label: 'Delivery', lead: 'Please allow **up to 20 days** for your child’s mattress to be **prepared and delivered**, in the size and depth you chose.', fig: live('cards', { num: 1, cards: [{ t: 'You choose', s: 'The size and the depth.' }, { t: 'We prepare it', s: 'In a special package made for it.' }, { t: 'It arrives', s: 'Please allow up to 20 days.', on: 1 }] }), figAlt: 'You choose the size and depth, we prepare the mattress in a special package, and it arrives; please allow up to 20 days',
          row: [b('What Comes with It', Q(8, 1)), b('Choose a Size', STEP('size'))], dd: [
          { h: 'A special package', b: 'The mattress for your child arrives in **a special package made for it**. Remove all packaging, including any plastic wrapping, before use, and keep it away from children.' }] },
        { title: 'Is a pillow included?', label: 'The gift pillow', lead: 'Yes. Every mattress comes with **our natural latex baby pillow**, as a gift. It is for your child **from 12 months**.', fig: pic('pillow', { pos: '50% 50%', notes: [{ t: 'A pillow', s: 'Only from 12 months', x: 87, y: 24, up: 1, al: 'c', px: 84, py: 42 }] }), figAlt: 'A young child asleep on the mattress with a small white pillow, seen from above',
          row: [b('When to Use It', Q(7, 1)), b('Choose a Size', STEP('size'))], dd: [
          { h: 'Packed together', b: 'The pillow is specially developed and **made from natural latex**. It is packed together with your child’s mattress, **at no extra cost**.' },
          { h: 'Under 12 months', b: 'A baby under 12 months sleeps **without a pillow**. Keep the pillow for later, and keep the cot clear.' }] }] }
    ],
    band: [0, 1, 2, 3, 4, 5, 6, 7, 8], index: [[[0, 1, 2], [3, 4, 5], [6, 7, 8]]],
    gallery: [
      ['closed', 'The finished mattress', 'The Baby & Junior natural latex mattress in its quilted cotton cover', Q(0, 0)],
      ['open', 'The cover opened', 'The cotton cover unzipped to show the one-piece natural latex core', Q(1, 0)],
      ['core', 'The ventilation channels', 'A cut natural latex core with its vertical ventilation channels', Q(4, 1)],
      ['quilt', 'Cotton, quilted in waves', 'The 100% cotton cover quilted in wide transverse waves', Q(6, 0)],
      ['zip', 'The zip', 'The zip along the side of the cotton cover', Q(1, 2)],
      ['macro', 'One block of latex', 'Close view of a one-piece natural latex core and its channels', Q(1, 1)],
      ['bucket', 'Where it begins', 'Natural latex collected from the bark of a rubber tree', Q(2, 0)],
      ['child', 'A calm night, from 12 months', 'A young child asleep with a hand on a small pillow', Q(7, 1)],
      ['pillow', 'With a pillow, from 12 months', 'A young child asleep on the mattress with a small pillow, from above', Q(8, 1)]].map(([img, title, alt, about]) => ({ img, thumb: img, title, caption: title, alt, about })),
    selPhoto: 'sel',
    inside: { title: 'Look Inside', layers: { g: { src: 'ground' }, l: { src: 'lower' }, k: { src: 'latex' }, f: { src: 'sides' }, u: { src: 'upper' } }, act: ['Take It Apart', 'Put It Together', 'Show Every Part'], alt: 'The mattress in its three layers, the upper cotton cover, the latex core with its ventilation channels and the lower cotton cover, with four numbered parts', hint: ['Tap a part', 'to look closer'],
      intro: { h: 'Two materials, nothing else', b: 'Open the zip and the whole mattress is in view: **a cotton cover** over **one block of natural latex**.', pts: ['Tap the cover, the zip, the core or a channel.', 'The part lights up and shows itself close.'] },
      parts: {
        C: { n: 'Quilted cotton cover', s: 'Cover', src: 'quilt', lens: [900, 690, 600, .4545], h: '100% cotton, next to your child', b: 'The part of the mattress **closest to your child**: a natural fibre, quilted in wide, flowing waves.', pts: ['100% cotton fabric', 'Comes off and washes at 40 °C'], more: b('About the Cover', Q(6, 0)) },
        Z: { n: 'The zip', s: 'Zip', src: 'zip', lens: [640, 900, 595, .647], h: 'It opens along the side', b: 'A zip runs **along the side**, so the cover comes off and the core inside **can be seen and checked**.', pts: ['Look at the core whenever you like', 'Take the cover off to wash it'], more: b('See the Core', Q(1, 2)) },
        K: { n: 'One-piece latex core', s: 'Core', src: 'macro', lens: [620, 905, 570, .8033], h: 'One block of natural latex', b: 'A single block of **100% natural Dunlop latex**, moulded as one piece, in **Medium**.', pts: ['No glued layers', 'Nothing else inside'], more: b('Why One Piece', Q(1, 1)) },
        V: { n: 'Ventilation channels', s: 'Channels', src: 'core', lens: [760, 830, 560, .6658], h: 'Air moves through the core', b: '**Vertical channels** run through the latex. Together with its open cells they let air move **through** the mattress, not only across its top.', pts: ['Formed in the core during moulding', 'Part of the same block of latex'], more: b('How Air Moves', Q(4, 0)) } } },
    studies: [
      { title: 'Look Inside', kicker: 'A Closer Look 01', sub: 'Take the mattress apart, and put it together again', touch: 1, fig: null, alt: 'The mattress in its layers', items: [], cta: null },
      { title: 'Four Depths, One Scale', kicker: 'A Closer Look 02', sub: 'The dashed line shows 16 cm behind each one', fig: draws(D4(1), { w: 888, h: 642, grid: 1 }), alt: 'The four depths drawn to one scale: 10 cm (3.9 in) and 12 cm (4.7 in) for Baby Cot, 14 cm (5.5 in) and 16 cm (6.3 in) for Junior', items: [
        { num: '01', h: 'Baby Cot: 10 and 12 cm', b: 'The right one depends on your cot’s construction and the maximum mattress depth its maker allows.' },
        { num: '02', h: 'Junior: 14 and 16 cm', b: 'Made deeper for a bed that is used for longer, with more latex under a growing child.' },
        { num: '03', h: 'Only the depth changes', b: 'Within a size, length and width stay exactly the same. A deeper mattress is not automatically a better one.' }], cta: b('Choose Your Size', STEP('size')) },
      { title: 'Measure & Fit', kicker: 'A Closer Look 03', sub: 'Three checks before you order', fig: draws([FIT_OK, FIT_NO, MAX], { w: 888, h: 642, grid: 1 }), alt: 'Three drawings: a mattress that fits the frame snugly, one that leaves gaps, and a mattress below the maximum depth its maker allows', items: [
        { num: '01', h: 'Measure inside', b: 'Length and width of the cot or bed frame, **not the outside**.' },
        { num: '02', h: 'Match the size', b: 'It should fit snugly, with no gaps at the sides or ends.' },
        { num: '03', h: 'Check your cot', b: 'Follow its instructions on mattress size and maximum mattress depth.' }], cta: b('Choose Your Size', STEP('size')) },
      { title: 'The Core, Close', kicker: 'A Closer Look 04', sub: 'One block of natural latex, cut to show its inside', fig: pic('core', { w: 888, h: 642, pos: '45% 50%', notes: [{ t: 'Ventilation channel', s: 'Formed during moulding', x: 15, y: 14, up: 1, al: 'c', px: 33.5, py: 45 }, { t: 'Open cells', s: 'The structure of the latex', x: 15, y: 88, al: 'c', px: 30, py: 70 }] }), alt: 'A natural latex core cut open: vertical ventilation channels and a fine open-cell structure', items: [
        { num: '01', h: 'One material', b: '100% natural Dunlop latex, moulded as one piece, with no glued layers.' },
        { num: '02', h: 'Vertical channels', b: 'Air moves through the core, not only across its top.' },
        { num: '03', h: 'Open cells', b: 'The fine, open structure of the latex itself.' }], cta: b('How Air Moves', Q(4, 0)) }],
    fit: { kicker: 'Is It for Me?', title: 'Which collection is right for your child?', img: pic('closed', { w: 500, h: 320 }), alt: 'The Baby & Junior mattress in its cotton cover', items: [
      { h: 'Baby Cot, for a cot or cot bed', b: 'Your frame measures inside like one of **four sizes**, and its maker allows a mattress of **10 or 12 cm**.' },
      { h: 'Junior, for a bed of their own', b: 'Your child is moving to a bed. **Six sizes**, in **14 or 16 cm**, for the years that follow.' },
      { h: 'Before you order', b: 'It contains **natural rubber latex**. If anyone in your household has a latex allergy, please seek medical advice before you buy.' }],
      how: b('Measure & Fit', ST(2)), choose: b('Choose Your Size', STEP('size')) },
    stepPages: { size: { links: [] }, depth: { links: [] } },
    fabrics: [],
    clips: {
      air: { id: 'v0', cap: 'Air through latex', alt: 'Short film, no sound: a fine cloth lifts above perforated latex as air passes through', poster: 'postv1', file: 'https://media.divinedunlop.com/videos/natural-latex-airflow-ventilation-channels.mp4' },
      origin: { id: 'v1', cap: 'Natural origin', alt: 'Short film, no sound: latex collected from the rubber tree and made into Dunlop latex foam', poster: 'postv0', file: 'https://media.divinedunlop.com/videos/natural-latex-milk-to-foam-origin.mp4' },
      elastic: { id: 'v2', cap: 'How latex flexes, on an adult bed', fit: 'contain', alt: 'Short film, no sound: natural latex bends and returns to flat, shown on an adult mattress and an adjustable adult bed', poster: 'poste', file: 'https://media.divinedunlop.com/videos/natural-latex-elasticity-adjustable-bed.mp4' }
    },
    film: { poster: 'closed' }
  };
  C.topics.forEach((t, i) => { t.bandAs = i; });
  return C;
}

/* what a parent must never read here */
export const FORBIDDEN = [/hypo-?allerg/i, /\borganic\b/i, /\bgols\b/i, /\bcooling\b|\bcools\b/i, /anti-?bacterial|anti-?mite|dust mite/i, /orthop(a)?edic/i, /spinal|\bspine\b/i, /therap/i, /\bcures?\b/i, /\bsids\b|sudden infant|cot death/i, /safe for/i, /newborn/i, /\bsafest\b/i, /guarantee/i, /warranty/i, /cheap|best price/i, /£/, /\u2014/, /custom made|made to order/i];
