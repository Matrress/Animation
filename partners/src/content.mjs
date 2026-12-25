/* Partners: every word of the television and of the Classic View (British English, 25 Dec 2026).
   Sources: the owner's Partner briefs of 25 Dec 2026, the live shop options (fixtures/options-830495507.json) and the substance of the live description
   (wording/release/830495507.desc.html). Current shop values win over older artwork. Extra Firm holds two layers of coconut coir between
   latex (the owner, 25 Dec 2026; their thickness is not given, so it is not stated). Not here on purpose: a firmness for the topper, certificate names, medical, cooling and allergy claims, a promise that the join cannot be felt,
   delivery times, prices (the shop gives them) and any link between a person's sex and a firmness. */
const Q = (t, q, tab) => ({ k: 'q', t, q, tab: tab || 'qa' });
const ST = (i) => ({ k: 'study', i: i + 1 }), TOUCH = { k: 'study', i: 0 }, STEP = (role) => ({ k: 'step', role }), FIT = { k: 'fit' }, CONTACT = { k: 'contact' };
const pic = (src, o) => Object.assign({ src, w: 524, h: 232, labels: [], links: [], wide: true }, o || {});
const live = (t, o) => Object.assign({ live: t, w: 524, h: 232 }, o);
const duos = (list, o) => Object.assign({ duos: list, w: 524, h: 232 }, o || {});
const clip = (id) => ({ clip: id, w: 524, h: 232 });
const b = (text, to) => ({ text, to });
const W = (g, o) => Object.assign({ f: 'w', g }, o || {}), M = (g, o) => Object.assign({ f: 'm', g }, o || {});
const sec = (o) => Object.assign({ mode: 'section', core: 16, W: o.body === 0 ? 112 : 160 }, o);

export function content() {
  const FIN3 = [0, 1, 2].map((i) => ({ o: sec({ body: 0, finish: i, lift: i === 2 ? 0 : 12, a: W(0), b: M(1), label: ['Three covers: one around each mattress and one around the topper', 'Two covers: one around both mattresses and one around the topper', 'One cover around both mattresses and the topper'][i] }), t: ['Separate', 'Shared base', 'All in one'][i], s: ['Three covers', 'Two covers', 'One cover'][i] }));
  const DEP2 = [16, 20].map((c) => ({ o: sec({ body: 0, core: c, dims: 1, a: W(0), b: M(1), label: `${c + 5} cm: two mattresses of ${c} cm under a shared topper of 5 cm` }), t: `${c + 5} cm`, s: `${c} cm + 5 cm topper` }));
  const C = {
    model: {
      key: 'partners', name: ['Partners', 'Mattress'], sub: 'Two 100% Natural Latex Mattresses, One Topper',
      palette: { bg: '#F7F5F1', w: '#FFFFFF', text: '#2F2E2C', dark: '#2F2E2C', line: '#DAD4C9', sel: '#EBE6DC', ink2: '#55514B', mute: '#EBE6DC', acc: '#DAD4C9', acc2: '#8C8375', acct: '#2F2E2C', uline: '#8C8375', fbl: '#DAD4C9', dsel: 1 },
      steps: [
        { role: 'firmness', kind: 'pair', title: 'Choose Firmness', hint: 'One for each of you' },
        { role: 'size', kind: 'size', title: 'Choose Size', hint: 'Width × length' },
        { role: 'depth', kind: 'depth', title: 'Choose Depth', hint: '21 or 25 cm' },
        { role: 'cover', kind: 'cover', title: 'Choose Cover', hint: 'Four fabrics' },
        { role: 'finish', kind: 'finish', title: 'Choose Finish', hint: 'Three arrangements' }],
      depths: {
        21: { core: 16, name: '21 cm', line: 'Two 16 cm mattresses and a 5 cm topper', note: 'The lighter and more compact of the two. The topper is the same in both.' },
        25: { core: 20, name: '25 cm', line: 'Two 20 cm mattresses and a 5 cm topper', note: 'More latex beneath each of you. The topper is the same in both.' } },
      firmness: { rule: 'pair', max: [48, 83, 114],
        grades: [{ title: 'Medium', range: '49–83 kg', st: '7 st 10 to 13 st 1', ref: '75 kg/m³, ILD 28' }, { title: 'Firm', range: '84–114 kg', st: '13 st 3 to 17 st 13', ref: '85 kg/m³, ILD 36' }, { title: 'Extra Firm', range: '115 kg and over', st: '18 st 1 and over', ref: '91 kg/m³, ILD 43' }],
        bands: [{ key: 'Medium + Firm', title: 'Medium + Firm', g: [0, 1], show: '49–83 kg with 84–114 kg', label: '' }, { key: 'Medium + Extra Firm', title: 'Medium + Extra Firm', g: [0, 2], show: '49–83 kg with 115 kg and over', label: '' }, { key: 'Firm + Extra Firm', title: 'Firm + Extra Firm', g: [1, 2], show: '84–114 kg with 115 kg and over', label: '' }] },
      finishes: [
        { name: 'Two Mattresses + Topper, Each Covered', short: 'Separate', line: 'Each mattress has its own cover and so does the topper. The most open arrangement, and the easiest to handle, turn and wash.', rec: 1 },
        { name: 'One Base Cover + Separate Topper', short: 'Shared base', line: 'Both mattresses share one cover. The topper keeps its own. The base looks like one piece.' },
        { name: 'Everything in One Cover', short: 'All in one', line: 'Both mattresses and the topper sit inside one cover. The most unified look, and the most enclosed.' }],
      film: {}, contactUrl: 'https://divinedunlop.com/contacts'
    },
    home: {
      kicker: 'TWO BODIES. ONE SHARED SLEEP.', title: [{ t: 'Partners', size: 58, bold: true }, { t: 'A Mattress for Each of You', size: 27, bold: false }],
      text: 'Two **100% natural latex mattresses** lie side by side, each chosen for one person. One topper brings you back together.',
      deeper: Q(0, 0), fitLabel: 'Is It for Me?', touch: 'Touch the Bed', filmLabel: 'Find Our Firmness', filmTo: STEP('firmness'), video: { x: 506, y: 120, w: 608, h: 342 }, bandPhoto: 'band',
      band: [{ text: 'Your Own Firmness', sub: 'Weigh each person alone', to: STEP('firmness') }, { text: 'One Shared Topper', to: ST(1) }, { text: 'Nothing Glued', to: Q(5, 1) }, { text: 'Custom Made to Order', to: Q(11, 2) }],
      tabs: [
        { name: 'Two Sides', title: 'You each lie on your own mattress', body: 'A lighter and a heavier person need **different resistance** to rest at a similar level. Here each side has its own.', duo: { mode: 'section', a: W(0, { kg: 62 }), b: M(1, { kg: 95 }), words: 1, label: 'The bed from its foot end: a lighter person on Medium, a heavier person on Firm, one topper across both' }, imgTo: ST(0), imgLabel: 'See Both Sides', explore: { text: 'Explore Firmness', to: Q(1, 0) }, depth: Q(1, 0, 'dd') },
        { name: 'Ventilation', title: 'Air moves through and between', body: 'Air travels through the **open cells** and **channels** of the natural latex, and between the separate parts.', clip: 'air', imgTo: Q(8, 0), imgLabel: 'How Air Moves', explore: { text: 'Explore Ventilation', to: Q(8, 1) }, depth: Q(8, 0, 'dd') },
        { name: 'Shared Topper', title: 'One surface above the join', body: 'A **5 cm topper** covers the full width of the bed. It softens the change from one side to the other.', img: { src: 'reveal', alt: 'The topper rolled back to show the two separate latex mattresses beneath it' }, imgTo: ST(1), imgLabel: 'Lift the Topper', explore: { text: 'Explore the Topper', to: Q(4, 0) }, depth: Q(4, 0, 'dd') },
        { name: 'Zones', title: 'Room for your shoulder', body: 'Your **shoulder** can settle into the surface while your **waist** stays supported.', clip: 'zones', imgTo: Q(7, 0), imgLabel: 'Which Seven Zones', explore: { text: 'Explore the Zones', to: Q(7, 1) }, depth: Q(7, 0, 'dd') },
        { name: 'Origin', title: 'It begins with a tree', body: 'The **Dunlop process** turns the milk of the **rubber tree** into your **100% natural latex mattress**.', clip: 'origin', imgTo: Q(9, 0), imgLabel: 'Where Latex Comes From', explore: { text: 'Explore Natural Latex', to: Q(9, 1) }, depth: Q(9, 0, 'dd') },
        { name: 'Durability', title: 'Pressed again and again', body: 'This quality control film shows a press working **natural latex**. Your support system has a **15-year warranty**.', clip: 'durability', imgTo: Q(11, 1), imgLabel: 'How Long It Lasts', explore: { text: 'Explore Quality', to: Q(11, 0) }, depth: Q(11, 1, 'dd') }],
      heroAlt: 'Two separate natural latex mattresses side by side under one full-width latex topper, seen from the foot of the bed', heroPhoto: 'front', heroLabels: [], heroNotes: [{ t: 'One shared topper', s: '5 cm, the full width of the bed', x: 50, y: 21, up: 1, al: 'c', px: 50, py: 43 }, { t: 'Your mattress', s: 'Your own firmness', x: 25, y: 86, al: 'c', px: 25, py: 71 }, { t: 'Your partner’s', s: 'Their own firmness', x: 73, y: 86, al: 'c', px: 73, py: 71 }]
    },
    topics: [
      { title: 'Why Partners?', page: 0, qs: [
        { title: 'Why did we make a mattress for two?', label: 'Why we made it', lead: 'Two people rarely need the same firmness. We made a bed where **neither of you has to give way**.', fig: pic('couple', { pos: '50% 40%' }), figAlt: 'A couple asleep, side by side',
          row: [b('See Both Sides', ST(0)), b('Find Our Firmness', STEP('firmness'))], dd: [
          { h: 'The usual compromise', b: 'A shared mattress has one firmness. If it suits the heavier of you, the lighter one may find it hard. If it suits the lighter one, the other may sink. Most couples settle somewhere in the middle, where it is right for nobody.' },
          { h: 'What we did instead', b: 'We stopped treating the bed as one mattress. Each of you has a full latex mattress of your own, regulated for your weight and build. Then we laid one topper across both, so you still share a bed.' }] },
        { title: 'How does it work?', label: 'How it works', lead: '**Two separate mattresses** carry each of you. **One topper**, as wide as the bed, lies over both.', fig: pic('angle', { pos: '50% 50%', notes: [{ t: 'One topper', s: '5 cm, across both', x: 3, y: 14, px: 47, py: 24 }, { t: 'Your mattress', x: 3, y: 84, px: 22, py: 73 }, { t: 'Your partner’s', x: 97, y: 56, al: 'r', px: 74, py: 84 }] }), figAlt: 'Two latex mattresses under one full-width topper, seen from the corner',
          row: [b('Touch the Bed', TOUCH), b('What the Topper Does', Q(4, 0))], dd: [
          { h: 'Below: support, one by one', b: 'The two mattresses do the main work. Each has the depth of a real mattress, 16 or 20 cm, and its own firmness. What your partner weighs does not change what lies beneath you.' },
          { h: 'Above: comfort, together', b: 'The topper is thinner on purpose. It adds comfort and evens out the surface, and it leaves the support to the mattress below.' }] },
        { title: 'How is it different from Dual Plush?', label: 'Partners or Dual Plush?', lead: 'In **Partners** two firmnesses lie **side by side**. In **Botanic Dual Plush** two firmnesses lie **one above the other**.', fig: duos([{ o: sec({ body: 0, lift: 10, push: 1, a: W(0), b: M(1), label: 'Partners: two mattresses side by side under one topper' }), t: 'Partners', s: 'Side by side' }, { o: sec({ body: 0, lift: 10, push: 1, one: 1, a: W(1), b: M(1), label: 'Botanic Dual Plush: one mattress under one topper' }), t: 'Botanic Dual Plush', s: 'One above the other' }]), figAlt: 'Partners has two mattresses side by side under one topper; Botanic Dual Plush has one mattress under one topper',
          row: [b('Is It for Me?', FIT), b('Compare Side by Side', ST(4))], dd: [
          { h: 'Two answers to two questions', b: 'Dual Plush asks how one person can have both support and a gentler surface. Partners asks how two people with different needs can share one bed. If you both suit the same firmness, Dual Plush or another single mattress is the simpler choice.' }] }] },
      { title: 'Firmness for Two', page: 0, qs: [
        { title: 'How do we choose the firmness?', label: 'How to choose', lead: 'Start with **each person’s own weight**. Never add the two together.', fig: duos([['Medium', '49–83 kg', 68], ['Firm', '84–114 kg', 98], ['Extra Firm', '115 kg and over', 124]].map(([t, s, kg], i) => ({ o: sec({ one: 1, W: 92, a: M(i, { kg }), label: t + ' for one person of ' + s }), t, s }))), figAlt: 'Firmness by one person’s body weight: Medium 49 to 83 kg, Firm 84 to 114 kg, Extra Firm 115 kg and over',
          row: [b('Find Our Firmness', STEP('firmness')), b('Why Separately?', Q(2, 0))], dd: [
          { h: 'Firmness is a relation', b: 'The same mattress feels different to two people. A heavier person presses further into it and needs more resistance to rest at a similar level. So we begin with the body and leave the words soft and hard for later.' },
          { h: 'When it does not match', b: 'If a mattress is too soft for your weight, you sink and it feels unsteady. If it is too firm, the pressure stays on your shoulder and hip. The right one gives where you need room and holds where you are heavy.' }] },
        { title: 'Which pairs can we order?', label: 'The three pairs', lead: '**Medium with Firm**, **Medium with Extra Firm**, or **Firm with Extra Firm**.', fig: duos([[0, 1], [0, 2], [1, 2]].map(([x, y], i) => ({ o: sec({ body: 0, push: 1, a: W(x), b: M(y), label: ['Medium and Firm', 'Medium and Extra Firm', 'Firm and Extra Firm'][i] + ' side by side under one topper' }), t: ['Medium + Firm', 'Medium + Extra Firm', 'Firm + Extra Firm'][i] }))), figAlt: 'The three pairs: Medium and Firm, Medium and Extra Firm, Firm and Extra Firm',
          row: [b('Find Our Firmness', STEP('firmness')), b('If You Both Match', Q(1, 2))], dd: [
          { h: 'Who takes which side?', b: 'You decide. The pair is the same whichever way round it lies, and either of you can have either firmness. The two mattresses are not glued, so you lay them as you like and can change them round later, even inside one cover.' }] },
        { title: 'What if we both need the same?', label: 'If you both match', lead: 'Then this is probably **not your mattress**. A single mattress in that firmness is simpler. Ask us and we will tell you which.', fig: live('cards', { cards: [{ t: 'You both match', s: 'One firmness for the whole bed' }, { t: 'One of you is under 49 kg', s: 'Softer than the pairs we offer' }, { t: 'You are near a boundary', s: 'Two neighbouring levels may suit' }] }), figAlt: 'When to ask us: you both match one firmness, one of you weighs under 49 kg, or you are near a boundary',
          row: [b('Contact Us', CONTACT), b('Is It for Me?', FIT)], dd: [
          { h: 'We would rather tell you', b: 'The shop lists three mixed pairs. If your two weights point to one firmness, choosing a mixed pair would give one of you the wrong mattress. Write to us with both weights and heights before you order.' },
          { h: 'Near a boundary', b: 'At 83 or 84 kg nothing changes overnight. Your build and the position you sleep in may point one way or the other. Tell us both, and what you like or dislike about your present mattress.' }] },
        { title: 'What do the figures mean?', label: 'Density and ILD', lead: '**Density** is how much latex there is in a cubic metre. **ILD** is how firmly it pushes back.', fig: live('table', { head: ['', 'Density', 'ILD'], rows: [['Medium', '75 kg/m³', '28'], ['Firm', '85 kg/m³', '36'], ['Extra Firm', '91 kg/m³', '43']], foot: 'Reference values for the latex. Extra Firm also holds two layers of coconut coir.' }), figAlt: 'Density and ILD: Medium 75 kg/m³ and 28, Firm 85 and 36, Extra Firm 91 and 43',
          row: [b('How to Choose', Q(1, 0)), b('The Three Pairs', Q(1, 1))], dd: [
          { h: 'Two ways to read one material', b: 'More latex in the same space makes a denser, heavier and more resistant block. That is why density and ILD rise together here. They still describe two things: one is what the mattress is made of, the other is how it answers you.' }] }] },
      { title: 'Body Proportions', page: 0, qs: [
        { title: 'Why is each of us assessed separately?', label: 'Why separately', lead: 'You lie on **your own part** of the bed. Your partner’s weight rests on theirs.', fig: duos([{ o: sec({ a: W(0, { kg: 60 }), b: M(1, { kg: 98 }), words: 1, label: 'A person of about 60 kg on Medium and a person of about 98 kg on Firm' }) }], { one: 1 }), figAlt: 'Two people of different weight, each on a mattress of their own firmness',
          row: [b('See Both Sides', ST(0)), b('How to Choose', Q(1, 0))], dd: [
          { h: 'Why the sum misleads', b: 'A couple of 60 and 100 kg weigh 160 kg together. So do two people of 80 kg. The first couple need two firmnesses, the second need one. The total cannot tell them apart, so we never use it.' }] },
        { title: 'Do height and build matter?', label: 'Height and build', lead: 'Yes. The **same weight** presses harder on a **smaller area**. Weight is the start; your build refines it.', fig: duos([{ o: sec({ body: 1, a: W(0, { kg: 80, cm: 160 }), b: W(0, { kg: 80, cm: 186 }), label: 'The same weight on a shorter and on a taller person' }) }], { one: 1, foot: ['Shorter: weight on a smaller area', 'Taller: weight spread further'] }), figAlt: 'The same weight on a shorter person and on a taller person',
          row: [b('Find Our Firmness', STEP('firmness')), b('Contact Us', CONTACT)], dd: [
          { h: 'Two people, one weight', b: 'Picture two people of 82 kg. One is 160 cm tall, the other 190 cm. The shorter one presses on less of the mattress, so the firmer neighbour may suit them better. The taller one spreads the load, and Medium may stay the better answer.' },
          { h: 'Where the weight sits', b: 'Broad shoulders need room to settle. Heavier hips need more resistance beneath them. If this sounds like one of you, tell us; it helps us more than another decimal of a kilogram.' }] },
        { title: 'Can we change sides?', label: 'Changing sides', lead: 'Yes. The two mattresses are **separate and the same size**, so they can change places.', fig: duos([{ o: { mode: 'plan', L: 105, W: 180, a: W(0), b: M(1), crop: 1, label: 'The bed from above with a woman on the left and a man on the right' } }, { o: { mode: 'plan', L: 105, W: 180, a: M(1), b: W(0), crop: 1, label: 'The same bed with the two sleepers and their mattresses exchanged' } }]), figAlt: 'The same bed from above before and after the two sleepers change sides',
          row: [b('Find Our Firmness', STEP('firmness')), b('The Three Finishes', ST(3))], dd: [
          { h: 'You decide at home', b: 'The two mattresses are not glued to each other. Lay them left or right as suits you, even when they share one cover. There is nothing to tell us when you order.' },
          { h: 'Later on', b: 'With separate covers you lift off the topper and exchange the two mattresses. If they share a cover, open the zip first. Two people make light work of it.' }] }] },
      { title: 'Comfort & Adaptation', page: 0, qs: [
        { title: 'What should we feel?', label: 'What you should feel', lead: 'A **gentle give** as you lie down, then a **steady feeling** beneath your hips. Each of you, on your own side.', fig: pic('side', { pos: '50% 78%' }), figAlt: 'A sleeper on their side on natural latex',
          row: [b('See Both Sides', ST(0)), b('How Latex Responds', Q(3, 1))], dd: [
          { h: 'Lie down together', b: 'Sitting on the edge tells you little. Lie down as you sleep, both of you, and wait a few minutes. The surface should yield at your shoulder and keep contact with your waist.' },
          { h: 'Support and adaptation', b: 'Support is what stops you sinking. Adaptation is what lets your shoulder and hip settle. You need both at once, and how much of each depends on your body.' }] },
        { title: 'How does latex respond?', label: 'How latex responds', lead: 'It **returns to shape** as soon as the pressure lifts, so it follows you when you turn.', fig: clip('elastic'), figAlt: 'Short film, no sound: natural latex bends and returns to flat',
          row: [b('Compared with Memory Foam', Q(9, 2)), b('Which Seven Zones?', Q(7, 0))], dd: [
          { h: 'Try it with your hand', b: 'Press your palm into latex and lift it: the surface rises with you. The same happens beneath your body. The place you leave recovers while the place you reach gives way.' },
          { h: 'About the film', b: 'It shows how the material flexes. If you have an adjustable bed, ask us first: the topper runs across both sides, so the whole bed has to be considered.' }] },
        { title: 'Would more layers be better?', label: 'Precision before layers', lead: 'Not by themselves. **Two parts that work together** are worth more than three that do not.', fig: duos([{ o: sec({ one: 1, W: 116, a: M(1, { kg: 95 }), call: [{ p: 'shared', t: 'Comfort above', s: 'One shared topper' }, { p: 'a', t: 'Support below', s: 'Your own firmness' }], label: 'Comfort above in the shared topper, support below in your own mattress' }) }], { one: 1 }), figAlt: 'Two functions: support below, comfort above',
          row: [b('What the Topper Does', Q(4, 0)), b('What Is Inside?', Q(5, 0))], dd: [
          { h: 'Precision before layer count', b: 'Some mattresses stack a firm, a medium and a soft layer in equal parts. Then only a third of the mattress is the firmness you came for. The others add to the list of layers and may do little for your body.' },
          { h: 'A composition', b: 'In music, a chord is not better because it has more notes. It works when the notes belong together. We feel the same about a mattress: choose the few parts that serve you and leave the rest out.' }] }] },
      { title: 'Shared Topper', page: 0, qs: [
        { title: 'What does the topper do?', label: 'What it does', lead: 'It gives you **one surface to share**. It covers the join and adds a gentler first touch.', fig: pic('reveal', { pos: '50% 45%', notes: [{ t: 'The topper', s: 'Rolls back in one piece', x: 97, y: 12, al: 'r', px: 84, py: 10 }, { t: 'Two mattresses', s: 'Side by side', x: 3, y: 14, px: 24, py: 42 }] }), figAlt: 'The topper rolled back over the two mattresses',
          row: [b('Lift the Topper', ST(1)), b('Will We Feel the Join?', Q(4, 1))], dd: [
          { h: 'Why it is thin', b: 'The topper is 5 cm. That is enough to comfort the surface and bridge the centre. Made much thicker, it would begin to replace the mattress below, and the two of you would drift back towards one firmness.' },
          { h: 'Made of the same material', b: 'The topper is natural Dunlop latex, like the two mattresses. It is cut to the full width of the bed: for a 180 cm bed, one piece of 180 cm.' }] },
        { title: 'Will we feel the join?', label: 'Feeling the join', lead: 'The topper **softens it a great deal**. If you lie exactly on the centre, you may still notice where the two sides meet.', fig: duos([{ o: sec({ body: 0, lift: 34, a: W(0), b: M(1), label: 'The topper lifted above the two mattresses' }), t: 'Topper lifted', s: 'The join is open' }, { o: sec({ body: 0, a: W(0), b: M(1), label: 'The topper resting on the two mattresses' }), t: 'Topper in place', s: 'The join is covered' }]), figAlt: 'The topper lifted above the join, and the topper in place over it',
          row: [b('What the Topper Does', Q(4, 0)), b('The Three Finishes', ST(3))], dd: [
          { h: 'An honest answer', b: 'There are two mattresses with two firmnesses, and that is the point of the bed. The topper makes the change gradual. We do not promise that it disappears.' },
          { h: 'What helps', b: 'Use a firm, level base and one fitted sheet over the topper. Push the two mattresses close together when you make the bed. A shared cover also holds them side by side.' }] },
        { title: 'Will I feel my partner move?', label: 'When your partner moves', lead: '**Less than on one shared mattress**, as the two below are separate. The topper is shared, so some movement can still reach you.', fig: pic('front', { pos: '50% 60%', notes: [{ t: 'The join', s: 'Movement below ends here', x: 50, y: 85, al: 'c', px: 47.8, py: 72 }, { t: 'The shared topper', s: 'Carries a little across', x: 50, y: 17, up: 1, al: 'c', px: 50, py: 34 }] }), figAlt: 'The join between the two mattresses beneath the topper',
          row: [b('Will We Feel the Join?', Q(4, 1)), b('How Latex Responds', Q(3, 1))], dd: [
          { h: 'Where movement travels', b: 'When your partner turns, the mattress beneath them takes most of the change, and it ends at the join. What is left passes through 5 cm of topper, the bedding and the bed frame. A steady frame helps as much as the mattress.' }] }] },
      { title: 'Construction & Finish', page: 0, qs: [
        { title: 'What is inside?', label: 'What is inside', lead: '**100% natural latex**, made by the Dunlop process, in all three parts: two mattresses and one topper.', fig: pic('macro', { pos: '50% 42%', notes: [{ t: 'Natural latex', x: 4, y: 12, px: 30, py: 55 }, { t: 'Moulded channels', s: 'Paths for air', x: 96, y: 66, al: 'r', px: 62, py: 40 }] }), figAlt: 'Close view of perforated natural latex',
          row: [b('Lift the Topper', ST(1)), b('Where Latex Comes From', Q(9, 0))], dd: [
          { h: 'Latex all the way', b: 'Some mattresses put a thin sheet of latex over springs or another foam. Here the latex is the mattress. It is what you touch and what carries you.' },
          { h: 'And in Extra Firm', b: 'Extra Firm adds two layers of coconut coir, a natural fibre, between layers of latex. They stiffen the core for a heavier body. Medium and Firm are latex alone.' }] },
        { title: 'Is anything glued?', label: 'Nothing is glued', lead: 'No. The two mattresses and the topper stay **three separate parts**, whichever cover arrangement you choose.', fig: duos([{ o: sec({ body: 0, lift: 26, W: 136, a: W(0), b: M(1), call: [{ p: 'topper', t: 'The shared topper', s: 'Lies loose on both' }, { p: 'a', t: 'Your mattress' }, { p: 'b', t: 'Your partner’s mattress' }], label: 'Three loose parts: the shared topper above your mattress and your partner’s mattress' }) }], { one: 1 }), figAlt: 'Three separate parts: your mattress, your partner’s mattress and the shared topper',
          row: [b('The Three Finishes', ST(3)), b('Changing Sides', Q(2, 2))], dd: [
          { h: 'Why that is useful', b: 'You can carry the parts upstairs one at a time, turn them one at a time and look after them one at a time. If one part ever needs attention, the others stay where they are.' }] },
        { title: 'Which cover finish should we choose?', label: 'The three finishes', lead: 'We recommend **separate covers**. Choose a shared cover if a **one-piece look** matters more to you. Nothing is glued in any of them.', fig: duos(FIN3), figAlt: 'The three finishes: separate covers, a shared base cover, everything in one cover',
          row: [b('Compare Finishes', ST(3)), b('Choose Finish', STEP('finish'))], dd: [
          { h: 'What changes', b: 'Only the covers. The two mattresses, their firmness and the topper are the same in all three.' },
          { h: 'How open is each?', b: 'Separate covers leave the most room for air between the parts and make each one easy to lift. One base cover tidies the lower half. One cover around everything gives the calmest line and is the most enclosed of the three.' }] },
        { title: 'What is inside Extra Firm?', label: 'Inside Extra Firm', lead: '**Two layers of coconut coir** lie between layers of **natural latex**. The fibre stiffens the core; the latex keeps it alive.', fig: duos([{ o: sec({ body: 0, core: 20, lift: 9, W: 136, a: M(1), b: W(2), call: [{ p: 'shared', t: 'Shared topper', s: 'Natural latex, 5 cm' }, { p: 'coir1', t: 'Coconut coir', s: 'First layer' }, { p: 'coir2', t: 'Coconut coir', s: 'Second layer' }, { p: 'a', t: 'Firm', s: 'Natural latex alone' }], label: 'A cut through the bed: Firm is natural latex alone, Extra Firm has two layers of coconut coir between layers of latex' }) }], { one: 1 }), figAlt: 'A cut through the bed: Firm is natural latex alone, Extra Firm has two layers of coconut coir between layers of latex',
          row: [b('Touch the Bed', TOUCH), b('Find Our Firmness', STEP('firmness'))], dd: [
          { h: 'Why coir?', b: 'Coir is the fibre from the husk of a coconut. It is springy and open, and it bends far less than latex. Two layers of it spread the load of a heavier body across more of the core.' },
          { h: 'About the drawing', b: 'It shows the order of the layers. It is not a measurement of their thickness.' }] }] },
      { title: 'Sizes & Depths', page: 1, qs: [
        { title: 'Which sizes can we choose?', label: 'Available sizes', lead: '**Fourteen sizes**, from UK Double to Emperor XL. Each of you has **half the width** and the full length.', fig: live('table', { head: ['Bed', 'Lengths', 'Each mattress'], rows: [['UK Double 135', '190', '67.5 cm wide'], ['Euro Double 140', '200', '70 cm wide'], ['UK King 150', '200, 210, 220', '75 cm wide'], ['Euro King 160', '200, 210, 220', '80 cm wide'], ['Super King 180', '200, 210, 220', '90 cm wide'], ['Emperor 200', '200, 210, 220', '100 cm wide']] }), figAlt: 'Six bed widths, their lengths, and the width of each mattress',
          row: [b('Choose Size', STEP('size')), b('A Size Not Listed', Q(6, 2))], dd: [
          { h: 'Reading a size', b: 'A Super King of 180 × 200 cm is two mattresses of 90 × 200 cm and one topper of 180 × 200 cm. Your bed base should take the full 180 cm.' },
          { h: 'How much room do you need?', b: 'In a UK Double each of you has 67.5 cm, which is narrower than a single bed. If your room allows it, a King or wider gives both of you space to turn.' }] },
        { title: '21 or 25 cm?', label: '21 or 25 cm', lead: 'The topper is **5 cm in both**. The mattresses below are **16 cm** or **20 cm** each.', fig: duos(DEP2), figAlt: '21 cm is 16 plus 5; 25 cm is 20 plus 5',
          row: [b('Compare Depths', ST(2)), b('Choose Depth', STEP('depth'))], dd: [
          { h: 'What more depth gives you', b: 'A deeper mattress has more latex beneath your shoulder and hip to work with. The firmness stays the one you chose: 25 cm is not softer than 21 cm.' },
          { h: 'Reading the height', b: '21 and 25 cm are the nominal heights of the whole bed, mattress and topper together. Both sides are always the same height. Add your base to see how high you will sit.' }] },
        { title: 'What if our size is not listed?', label: 'A size not listed', lead: 'Send us the **width and length** of your bed. We make other sizes on request.', fig: live('cards', { cards: [{ t: 'Width and length' }, { t: 'Your two weights' }, { t: '21 or 25 cm' }, { t: 'Cover and finish' }], num: 1 }), figAlt: 'What to send us: width and length, your two weights, the depth, the cover and the finish',
          row: [b('Contact Us', CONTACT), b('Choose Size', STEP('size'))], dd: [
          { h: 'How a custom size is made', b: 'We divide the width in two and cut the topper to the whole. Tell us if your bed has a central rail or a footboard, and we will check that the join sits where it should.' }] }] },
      { title: '7-Zone System', page: 1, qs: [
        { title: 'Which seven zones?', label: 'Which seven zones', lead: '**Head**, **shoulders**, **upper back**, **lower back**, **pelvis**, **thighs** and **lower legs**.', fig: clip('zones'), figAlt: 'Short film, no sound: seven zones appear beneath a sleeper on their side',
          row: [b('Zones for Two', Q(7, 1)), b('What You Should Feel', Q(3, 0))], dd: [
          { h: 'What each part asks for', b: 'Your shoulder wants to settle, so its zone gives more. Your lower back and pelvis want to be held, so theirs resist more. The zones for head and legs keep the rest of you at ease.' },
          { h: 'What we do not promise', b: 'A mattress can support the position you sleep in. It does not treat a medical condition. If you have one, ask your doctor what suits you.' }] },
        { title: 'Do the zones work for both of us?', label: 'Zones for two', lead: 'Yes. Each mattress has **its own zones**, in the firmness chosen for **that person**.', fig: live('table', { head: ['', 'Shoulders', 'Pelvis'], rows: [['Medium side', 'Gives more', 'Holds steady'], ['Firmer side', 'Gives, with more resistance', 'Holds a heavier load']] }), figAlt: 'Zones on each side: the shoulder zone gives more and the pelvis zone holds steady, each in its own firmness',
          row: [b('See Both Sides', ST(0)), b('How to Choose', Q(1, 0))], dd: [
          { h: 'If one of you is much taller', b: 'Zones follow an average body from head to foot. Lie with your head near the top of the mattress and your shoulders will fall in the right place. If you are very tall, choose a length of 210 or 220 cm.' }] }] },
      { title: 'Ventilation', page: 1, qs: [
        { title: 'How does air move?', label: 'How air moves', lead: 'Air travels through the **open cells** in the latex and the **channels** that run through it.', fig: clip('air'), figAlt: 'Short film, no sound: a fine cloth lifts above perforated latex as air passes through',
          row: [b('Does the Finish Matter?', Q(8, 1)), b('What Is Inside?', Q(5, 0))], dd: [
          { h: 'Two kinds of path', b: 'The foam is made of small connected cells, so air passes from one to the next. Moulded channels add wider paths. When either of you moves, a little air is pushed through both.' }] },
        { title: 'Does the cover finish matter?', label: 'Does the finish matter?', lead: '**Separate covers** leave the parts most open to the air. **One shared cover** encloses them more.', fig: duos(FIN3.map((x, i) => Object.assign({}, x, { s: ['Most open', 'In between', 'Most enclosed'][i] }))), figAlt: 'Openness of the three finishes: separate covers are the most open, one cover is the most enclosed',
          row: [b('Compare Finishes', ST(3)), b('Choose Finish', STEP('finish'))], dd: [
          { h: 'How much difference?', b: 'We describe an order here and not a measurement. The latex breathes in the same way in all three. What changes is how many layers of fabric lie between the parts.' }] },
        { title: 'Will we both be comfortable?', label: 'Warm and cool sleepers', lead: 'Your **bedding and room** matter as much as the mattress. Two duvets are often the simplest answer.', fig: live('cards', { cards: [{ t: 'Cover', s: 'Cotton feels airy; wool is warmer' }, { t: 'Bedding', s: 'One duvet each, in your own weight' }, { t: 'Room', s: 'Temperature and fresh air' }] }), figAlt: 'What affects how warm you feel: the cover, the bedding and the room',
          row: [b('Compare the Covers', Q(10, 1)), b('Choose Cover', STEP('cover'))], dd: [
          { h: 'When one is warm and one is cold', b: 'The mattress helps air and moisture to move. It does not set a temperature. If you argue over the duvet, borrow the Scandinavian habit: one bed, two duvets.' }] }] },
      { title: 'Natural Latex', page: 1, qs: [
        { title: 'Where does latex come from?', label: 'Where latex comes from', lead: 'From the **rubber tree**. The **Dunlop process** turns its white milk into a **100% natural latex mattress**.', fig: pic('bucket', { pos: '50% 47%', notes: [{ t: 'Rubber tree', x: 97, y: 12, al: 'r', px: 78, py: 30 }, { t: 'Natural latex', s: 'White as milk', x: 4, y: 14, px: 57, py: 60 }] }), figAlt: 'Natural latex runs from the bark of a rubber tree into a collecting bowl',
          row: [b('The Latex Triad', Q(9, 1)), b('What Is Inside?', Q(5, 0))], dd: [
          { h: 'From the tree', b: 'Rubber trees give a milky sap when their bark is tapped. It is collected in small bowls, and it is where every one of our latex mattresses begins.' },
          { h: 'Into the mould', b: 'The liquid latex is whipped with air, poured into a mould and set with heat. The pins of the mould leave the channels you see in the finished foam.' }] },
        { title: 'What is the Latex Triad?', label: 'The Latex Triad', lead: '**Density** carries you. **Elasticity** makes room for you. **Rapid recovery** follows you as you turn.', fig: live('cards', { cards: [{ t: 'Density', s: 'It carries you' }, { t: 'Elasticity', s: 'It makes room' }, { t: 'Rapid recovery', s: 'It follows you' }], num: 1 }), figAlt: 'The Latex Triad: density, elasticity and rapid recovery',
          row: [b('How Latex Responds', Q(3, 1)), b('Density and ILD', Q(1, 3))], dd: [
          { h: 'Why it matters for two', b: 'A Medium and a Firm mattress share the same three qualities. Only the balance changes. So the two sides feel related: one resists more, both answer at once.' }] },
        { title: 'How is it different from memory foam?', label: 'Compared with memory foam', lead: 'Latex **springs back quickly** after pressure lifts. Memory foam usually recovers **more slowly**.', fig: live('table', { head: ['', 'Natural latex', 'Memory foam'], rows: [['When pressure lifts', 'Springs back quickly', 'Usually recovers slowly'], ['As you turn', 'Follows you at once', 'Takes time to reshape'], ['Where you lie', 'On the surface', 'In the surface']], foot: 'A general comparison. Individual products differ.' }), figAlt: 'Natural latex springs back quickly; memory foam usually recovers more slowly',
          row: [b('How Latex Responds', Q(3, 1)), b('How Long It Lasts', Q(11, 1))], dd: [
          { h: 'If either of you has a latex allergy', b: 'This mattress contains natural rubber latex. If one of you is allergic to latex, ask your doctor before you choose it.' }] }] },
      { title: 'Covers & Care', page: 1, qs: [
        { title: 'Which covers can we choose?', label: 'Which covers', lead: '**Organic Cotton**, **Cotton & Wool**, **Aloe Vera with Organic Cotton**, or **Cashmere with Silver Ions**.', fig: live('cards', { cards: [{ t: 'Organic Cotton', img: 'cv0' }, { t: 'Cotton & Wool', img: 'cv1' }, { t: 'Aloe Vera & Cotton', img: 'cv2' }, { t: 'Cashmere & Silver Ions', img: 'cv3' }] }), figAlt: 'The four cover fabrics',
          row: [b('Choose Cover', STEP('cover')), b('Their Characteristics', Q(10, 1))], dd: [
          { h: 'Fabric and finish are two choices', b: 'The fabric is what you touch through the sheet. The finish is how the covers are arranged around the parts. You choose them one after the other, and any fabric goes with any finish.' }] },
        { title: 'How do they differ?', label: 'Their characteristics', lead: '**Cotton** feels airy. **Wool** is warmer. The **Aloe Vera** fabric stretches gently. **Cashmere** has the softest touch.', fig: live('table', { head: ['', 'Touch', 'Good to know'], rows: [['Organic Cotton', 'Airy, neutral', 'All year round'], ['Cotton & Wool', 'Airy or warm', 'Two seasonal sides'], ['Aloe Vera & Cotton', 'Smooth, elastic', 'Moves with the latex'], ['Cashmere', 'The softest touch', 'With silver ions']] }), figAlt: 'The touch of the four cover fabrics compared',
          row: [b('Choose Cover', STEP('cover')), b('How to Wash Them', Q(10, 2))], dd: [
          { h: 'Two seasons in one cover', b: 'Cotton & Wool has cotton on one side and wool on the other. The cotton side is lighter for summer, the wool side is warmer for winter.' }] },
        { title: 'How do we wash the covers?', label: 'Washing', lead: 'Unzip the cover, wash it gently at **up to 40°C** and let it **dry completely**. Follow the care label.', fig: pic('finished', { pos: '50% 55%' }), figAlt: 'The finished bed in its quilted covers',
          row: [b('Choose Cover', STEP('cover')), b('The Three Finishes', ST(3))], dd: [
          { h: 'One at a time', b: 'With separate covers you can wash one while the others stay on the bed. A cover around everything is a larger piece: check that your machine has room for it.' },
          { h: 'Looking after the latex', b: 'Never wash the latex itself. Keep it dry and out of direct sunlight, and let air reach it from below.' }] }] },
      { title: 'Quality & Order', page: 1, qs: [
        { title: 'Which checks matter?', label: 'Which checks matter', lead: 'Ask us **which tests** cover the latex and which apply to **the fabric you choose**.', fig: live('cards', { cards: [{ t: 'The latex', s: 'Tests of the core material' }, { t: 'The fabric', s: 'Tests of the cover you choose' }, { t: 'The factory', s: 'How production is controlled' }] }), figAlt: 'Three kinds of check: the latex, the fabric and the factory',
          row: [b('Contact Us', CONTACT), b('How Long It Lasts', Q(11, 1))], dd: [
          { h: 'Read the name on the document', b: 'A certificate belongs to what was tested. One may cover the latex, another a fabric, a third the way a factory works. Write to us with the cover you have in mind and we will send the current ones.' }] },
        { title: 'How long does it last?', label: 'How long it lasts', lead: 'The natural latex support system has a **15-year warranty**.', fig: clip('durability'), figAlt: 'Short film, no sound: a press works natural latex again and again during quality control',
          row: [b('Compared with Memory Foam', Q(9, 2)), b('Contact Us', CONTACT)], dd: [
          { h: 'Made to recover', b: 'Dunlop latex is dense and resilient. It is chosen to keep its shape through years of small movements, from both of you. The film shows a press working latex during quality control.' },
          { h: 'What helps it last', b: 'A level base with air beneath it, a dry room and a cover washed as its label says. Ask us for the warranty terms with your order.' }] },
        { title: 'How is it made?', label: 'Made to order', lead: 'We make it to the **pair, size, depth, cover and finish** you confirm.', fig: live('cards', { cards: [{ t: 'Pair' }, { t: 'Size' }, { t: 'Depth' }, { t: 'Cover' }, { t: 'Finish' }], num: 1 }), figAlt: 'Five choices make your bed: pair, size, depth, cover and finish',
          row: [b('Find Our Firmness', STEP('firmness')), b('What Is Included?', Q(11, 3))], dd: [
          { h: 'Before we begin', b: 'Nothing waits on a shelf. Read your five choices once more on the review screen: that is the bed we make. We confirm the delivery date for your order and address.' }] },
        { title: 'What is included?', label: 'What is included', lead: 'Two mattresses, one topper, their covers and **two Classic latex pillows**.', fig: pic('pillow', { pos: '50% 45%' }), figAlt: 'Classic latex pillow',
          row: [b('Our Selection', STEP('firmness')), b('The Three Finishes', ST(3))], dd: [
          { h: 'Your bed base', b: 'You need one level base for the full width. If your bed has slats, two halves or an adjustable frame, tell us before you order and we will check it against the pair and the finish you prefer.' }] }] }
    ],
    band: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], index: [[[0, 1, 2], [3, 4, 5]], [[6, 7, 8], [9, 10, 11]]],
    gallery: [
      ['front', 'Two mattresses, one topper', 'The bed from its foot end without covers: two latex mattresses under one topper', Q(0, 1)],
      ['reveal', 'The topper rolled back', 'The topper rolled back to show the two separate mattresses', Q(4, 0)],
      ['angle', 'From the corner', 'Two latex mattresses under one full-width topper, seen from the corner', Q(5, 1)],
      ['finished', 'In its covers', 'The finished bed in quilted covers, with the join between the two mattresses', Q(5, 2)],
      ['couple', 'Together', 'A couple asleep, side by side', Q(0, 0)],
      ['macro', 'The latex, close', 'Close view of perforated natural latex', Q(8, 0)],
      ['side', 'Side sleeping', 'A sleeper on their side on natural latex', Q(3, 0)],
      ['bucket', 'Where it begins', 'Natural latex runs from the bark of a rubber tree into a collecting bowl', Q(9, 0)]].map(([img, title, alt, about]) => ({ img, thumb: img, title, caption: title, alt, about })),
    selPhoto: 'sel',
    touch: { title: 'Touch the Bed', base: 'touchmats', apart: 'Take It Apart', together: 'Put It Together', done: 'Complete', top: 'touchtop', alt: 'The bed in its three parts: two separate natural latex mattresses side by side and one shared topper above them',
      note: 'The glow shows how far a body settles, the arrows how firmly the latex answers. An illustration.',
      intro: { h: 'Two mattresses, one bridge', b: 'Below, a **100% natural latex mattress** for each of you. Above, the topper that joins them. Tap a part of the picture: it lights up and tells you what it does.' },
      parts: {
        L: { n: 'Left side', h: 'The left side belongs to one of you', b: 'Give it the firmness its sleeper needs. **The right side does not change.**' },
        R: { n: 'Right side', h: 'The right side belongs to the other', b: 'Give it a firmness of its own. **The left side does not change.**' },
        T: { n: 'Shared topper', h: 'The topper is the bridge', b: 'One piece of natural latex, 5 cm thick and as wide as the bed.', pts: ['It **covers the join**, so you share one surface', 'It adds a **gentler first touch** for both of you', 'It leaves the **support** to the mattress beneath each of you'] },
        J: { n: 'The join', h: 'Separate below, and not glued', b: 'Because the two mattresses are separate, each side can be tuned alone. Lay them left or right as suits you, even inside one cover.' } },
      grades: ['**Medium** gives more, so a lighter body can settle. 100% natural latex.', '**Firm** answers harder and holds a heavier body up. 100% natural latex.', '**Extra Firm** adds two layers of coconut coir between layers of natural latex, for the most resistance.'],
      swap: 'Swap the Two Sides', left: 'Left', right: 'Right', choose: 'Choose This Pair', same: 'Both sides are the same now. This bed comes in mixed pairs, so change one side, or look at a single mattress.' },
    studies: [
      { title: 'Touch the Bed', sub: 'Tap a side, the topper or the join. The part lights up and explains itself.', touch: 1, alt: 'The bed in its three parts', items: [], fig: null },
      { title: 'See Both Sides', sub: 'The bed from above, and below it the same bed from its foot end.', fig: duos([{ o: { mode: 'bed', W: 180, L: 200, a: W(0, { kg: 62, cm: 167 }), b: M(1, { kg: 95, cm: 183 }), words: 2, call: [{ p: 'topper', t: 'Shared topper', s: '5 cm of natural latex' }, { p: 'channel', t: 'Ventilation channels' }, { p: 'b', t: 'More arrows, more resistance', s: 'Firm answers harder than Medium' }], label: 'The bed from above and from its foot end: a lighter person on Medium, a heavier person on Firm, one topper across both' } }], { w: 842, h: 616, one: 1 }), alt: 'The bed from above and from its foot end: a lighter person on Medium, a heavier person on Firm, one topper across both',
        items: [{ num: '01', h: 'Your side', b: 'A full mattress, half the width of the bed, in the firmness that suits you.' }, { num: '02', h: 'Their side', b: 'Another mattress of the same size and height, in another firmness.' }, { num: '03', h: 'A similar level', b: 'Each side gives way to its own sleeper, so you rest at a similar level. A drawing, not a measurement.' }], cta: b('Find Our Firmness', STEP('firmness')) },
      { title: 'Lift the Topper', sub: 'Roll it back and you find two mattresses.', fig: pic('reveal', { w: 842, h: 616, wide: true, pos: '50% 50%', labels: [{ text: '01', x: 520, y: 108, size: 16 }, { text: '02', x: 236, y: 372, size: 16 }, { text: '03', x: 452, y: 430, size: 16 }] }), alt: 'The topper rolled back to show the two separate latex mattresses',
        items: [{ num: '01', h: 'The shared topper', b: 'One piece of latex, 5 cm thick and as wide as the bed.' }, { num: '02', h: 'One mattress', b: 'Natural Dunlop latex in the firmness of the person above it.' }, { num: '03', h: 'The other mattress', b: 'The same size and height, in its own firmness. Nothing is glued to anything.' }], cta: b('What the Topper Does', Q(4, 0)) },
      { title: 'Compare Depths', sub: 'The same topper. More or less latex beneath it.', fig: duos(DEP2, { w: 842, h: 616, col: 1 }), alt: '21 cm is two 16 cm mattresses with a 5 cm topper; 25 cm is two 20 cm mattresses with a 5 cm topper',
        items: [{ num: '01', h: '21 cm', b: 'Two mattresses of 16 cm and the topper. Lighter to move and lower to sit on.' }, { num: '02', h: '25 cm', b: 'Two mattresses of 20 cm and the topper. More latex beneath your shoulder and hip.' }, { num: '03', h: 'Always level', b: 'Both sides have the same height, whatever their firmness.' }], cta: b('Choose Depth', STEP('depth')) },
      { title: 'Three Ways to Finish', sub: 'The same three parts, dressed in three ways.', fig: duos(FIN3, { w: 842, h: 616, col: 1 }), alt: 'Three finishes at the same scale: separate covers, one base cover with a separate topper, everything in one cover',
        items: [{ num: '01', h: 'Separate, our recommendation', b: 'Three covers. The most open, and the easiest to lift, turn and wash.' }, { num: '02', h: 'Shared base', b: 'Two covers. The mattresses look like one, the topper lifts off.' }, { num: '03', h: 'All in one', b: 'One cover. The calmest line, and the most enclosed.' }], cta: b('Choose Finish', STEP('finish')) },
      { title: 'Partners or Dual Plush?', sub: 'Two ideas that are easily confused.', fig: duos([{ o: sec({ body: 0, lift: 10, push: 1, a: W(0), b: M(1), label: 'Partners: two mattresses side by side under one topper' }), t: 'Partners', s: 'Two firmnesses, side by side' }, { o: sec({ body: 0, lift: 10, push: 1, one: 1, a: W(1), b: M(1), label: 'Botanic Dual Plush: one mattress under one topper' }), t: 'Botanic Dual Plush', s: 'Two firmnesses, one above the other' }], { w: 842, h: 616, col: 1 }), alt: 'Partners has two mattresses side by side under one topper; Botanic Dual Plush has one mattress under one topper',
        items: [{ num: '01', h: 'Partners', b: 'For two people who need different support. The difference runs left to right.' }, { num: '02', h: 'Botanic Dual Plush', b: 'For support below and a gentler surface above. The difference runs top to bottom.' }, { num: '03', h: 'Which one?', b: 'If your two weights point to two firmnesses, look at Partners. If they point to one, look at Dual Plush.' }], cta: b('Is It for Me?', FIT) }
    ].map((s, i) => Object.assign(s, { kicker: `A CLOSER LOOK   /   0${i + 1}` })),
    fit: { kicker: 'WHO IT IS FOR', title: 'Is It for Me?', img: pic('couple', { w: 500, h: 374, pos: '46% 50%' }), alt: 'A couple asleep, side by side', items: [
      { h: 'You need two firmnesses', b: 'Your weights fall in **different ranges**, or one of you likes a mattress the other cannot sleep on. This bed was made for you.' },
      { h: 'You both match', b: 'One mattress is simpler. Compare **Botanic Original**, or **Dual Plush** for a separate comfort layer.', more: [{ text: 'Botanic Original', model: 'botanic' }, { text: 'Botanic Dual Plush', model: 'dual' }] },
      { h: 'You want no join at all', b: 'The topper softens the join but does not remove it. If that would trouble you, choose a **single mattress**.' },
      { h: 'You are not sure', b: 'Send us both weights, heights and sleeping positions. We will tell you plainly what we would choose.' }],
      how: b('See Both Sides', ST(0)), choose: b('Find Our Firmness', STEP('firmness')) },
    stepPages: {
      pair: { how: b('How Is Firmness Chosen?', Q(1, 0)) },
      size: { links: [] },
      depth: { head: 'The same height on both sides', text: 'The topper is 5 cm in both. A deeper mattress has more latex beneath your shoulder and hip; you choose firmness separately.', compare: b('Compare Depths', ST(2)), links: [] },
      cover: { links: [b('Compare the Covers', Q(10, 1)), b('Washing', Q(10, 2))] },
      finish: { head: 'Only the covers change', text: 'The two mattresses, their firmness and the topper are the same in all three. Nothing is glued in any of them.', compare: b('Compare Finishes', ST(3)), links: [] }
    },
    fabrics: ['Organic Cotton', 'Cotton & Wool', 'Aloe Vera & Organic Cotton', 'Cashmere & Silver Ions'],
    clips: {
      air: { id: 'v0', cap: 'Air through latex', alt: 'Short film, no sound: a fine cloth lifts above perforated latex as air passes through', poster: 'postv1', file: 'https://media.divinedunlop.com/videos/natural-latex-airflow-ventilation-channels.mp4' },
      zones: { id: 'v1', cap: 'Seven zones', alt: 'Short film, no sound: seven zones appear beneath a sleeper on their side, with an arrow for how firmly each one answers', poster: 'postz', file: 'https://media.divinedunlop.com/ddtv/ambient-seven-zones-66afa559a28a1b1cb49d.mp4' },
      origin: { id: 'v2', cap: 'Natural origin', alt: 'Short film, no sound: latex collected from the rubber tree and made into Dunlop latex foam', poster: 'postv0', file: 'https://media.divinedunlop.com/videos/natural-latex-milk-to-foam-origin.mp4' },
      durability: { id: 'v3', cap: 'Quality control', t0: 5, alt: 'Short film, no sound: a press works natural latex again and again during quality control', poster: 'postd', file: 'https://media.divinedunlop.com/videos/natural-latex-durability-pressure-test.mp4' },
      elastic: { id: 'v4', cap: 'How latex flexes and returns', fit: 'contain', alt: 'Short film, no sound: natural latex bends and returns to flat', poster: 'poste', file: 'https://media.divinedunlop.com/videos/natural-latex-elasticity-adjustable-bed.mp4' }
    },
    film: { poster: 'finished' }
  };
  C.topics.forEach((t, i) => { t.bandAs = i; });
  return C;
}

/* what the customer must never read here (the Partner briefs) */
export const FORBIDDEN = [/stretching/i, /blood/i, /spinal|spine/i, /orthop(a)?edic/i, /therap/i, /cure/i, /anti-?mite|dust mite/i, /antibacterial|anti-static/i, /hypoallergenic/i, /biodegradable/i, /overheat/i, /\bcooling\b/i, /cools\b/i,
  /oeko|eco-?institut|hohenstein|\biso\b|siemens|\bgols\b/i, /organic(?! cotton)/i, /guarantee/i, /best price/i, /cheap/i, /\b(47|85|87|88|110|120)\s*kg\b(?!\/)/i, /motion isolation/i, /zero[- ]gap/i, /\b28 cm\b/, /£/, /\u2014/];
