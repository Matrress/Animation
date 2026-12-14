/* Words written for Bio Comfort and Bio Comfort Dual Plush that the BC06 book does not carry, or carries in a form the owner replaced
   on 14 Dec. Nothing here invents a product fact: every line is either the owner's own description (the Synchroniser, 14 Dec) or the
   approved Botanic wording for the same topic (certificates, European production, delivery), with only the product name changed.
   Applied by build-bio.mjs after the book is compiled. A question is replaced in place (the book's links to it stay valid); new
   questions are only ever added at the end of a topic. British English. */

const T = { quality: 10, delivery: 11, syn: 5 };

/* ---------- the Synchroniser: Bio Comfort only (owner, 14 Dec) ---------- */
export const SYNCHRONISER = [
  { at: [T.syn, 0], label: 'The Synchroniser', title: 'What Is The Synchroniser?',
    lead: 'The **Synchroniser** is a **seven-zone** layer of **100% natural latex**. It has the **same firmness** as the mattress and is **part of the Bio Comfort concept**. Its most important job is to be the **balancer** and **synchroniser** of the whole.',
    facts: [{ k: 'Same firmness', v: 'It never changes the firmness you chose' }, { k: 'Balancer', v: 'Brings the whole mattress into step' }, { k: 'Optional touch', v: 'A little more adaptivity and softness' }],
    parts: ['Balancer And Synchroniser', 'Comfort In The Comfort'],
    secs: [
      { h: 'Balancer And Synchroniser', b: 'Its first role is to **balance** and **synchronise** the layers beneath it, so the mattress works as **one system**. It does this **inside the same firmness**. It never makes the mattress softer or firmer than the firmness you chose.' },
      { h: 'Part Of The Concept', b: 'The Synchroniser is not an accessory. It is **part of the mattress** as a concept: **seven zones** of **100% natural latex**, designed to sit above the **capsule core**.' }
    ] },
  { at: [T.syn, 1], label: 'Comfort In The Comfort', title: 'What Does It Add To The Feel?',
    lead: 'Without losing firmness, it gives you an **optional** touch of **extra adaptivity and softness**. Think of it as **fine tuning**: **comfort in the comfort**, tuned in the middle of the range that suits you.',
    facts: [{ k: 'Fine tuning', v: 'A nuance inside your firmness' }, { k: 'Optional', v: 'Use it, or turn the mattress over' }],
    parts: ['Fine Tuning', 'Within Your Range'],
    secs: [
      { h: 'Fine Tuning', b: 'The Synchroniser lets you tune the feel **within the same firmness**, without changing it. It is a **nuance**: a little more **adaptivity** and **softness** where you want it.' },
      { h: 'Within Your Range', b: 'The tuning stays **inside the range** of the firmness you chose. You get **comfort in the comfort**, a setting in the middle that suits you, and you can still change your mind (see the next question).' }
    ] },
  { at: [T.syn, 2], label: 'Need More Support?', title: 'What If I Want A Firmer Feel?',
    lead: 'Simply **turn the mattress over** and use its **firmer side**. There is **no zip to open** and nothing to take apart. This is why the Synchroniser is **optional**: more support is always one turn away.',
    facts: [{ k: 'Turn it over', v: 'Base up, firmer side on top' }, { k: 'No unzipping', v: 'Nothing to open or take apart' }],
    parts: ['Turn It Over', 'No Complication'],
    secs: [
      { h: 'Turn It Over', b: 'If you need **more support**, turn the mattress **upside down**, with the base on top, and sleep on its **firmer side**. The extra adaptivity is simply on the other side.' },
      { h: 'No Complication', b: 'You do **not** need to **unzip** the cover or rearrange any layers. You turn the mattress over, and that is all.' }
    ] },
  { at: [T.syn, 3], add: true, label: 'A Breathing Layer', title: 'Does It Help The Air Move?',
    lead: 'Yes. Because the Synchroniser is **separate from the core**, it gives you **one more highly ventilating layer** to work with the **capsules**. The separation makes the **breathing** and **ventilation** stronger still.',
    facts: [{ k: 'Separate layer', v: 'Apart from the capsule core' }, { k: 'More air', v: 'Added to the capsule channels' }],
    parts: ['One More Breathing Layer'],
    secs: [
      { h: 'One More Breathing Layer', b: 'The capsule core already has **open channels** from top to bottom. The Synchroniser sits **apart** from the core, so it adds **another breathing layer** and **more ventilation power** on top of them.' }
    ] }
];

/* ---------- Dual Plush: no Synchroniser; the topper does it at a higher level (owner, 14 Dec) ---------- */
export const DUAL_NOTE = { at: [5, 0], sec: { h: 'No Synchroniser Here', b: 'Bio Comfort Dual Plush does **not** have a Synchroniser. Here that work is done at a **higher level** by the **topper**.' } };

/* ---------- certificates and European production, as Botanic states them (both models; {name} = the model) ---------- */
export const CERTIFICATES = [
  { at: [T.quality, 1], label: 'Certificates', title: 'Which Certificates Stand Behind It?',
    lead: 'Every {name} mattress is produced **only in Europe**, under German oversight, with **Siemens** process monitoring and full traceability. All materials are **European**. The one exception is the **latex milk**: it comes from **Indonesia**, because the tree grows only in the tropics.',
    facts: [{ k: 'OEKO-TEX® Standard 100', v: 'Foam core and textile' }, { k: 'ECO-Institut', v: 'Emissions and material testing' }, { k: 'Hohenstein', v: 'Independent quality control' },
      { k: 'Siemens monitoring', v: 'Every production stage' }, { k: 'ISO 9001 · 14001 · OHSAS', v: 'Quality, environment, safety' }, { k: 'Eurogarant', v: 'European origin and guarantees' }],
    parts: ['European Production', 'The Certificates', 'Where The Latex Comes From'],
    secs: [
      { h: 'Certified European Production', b: 'Every {name} mattress is produced in Europe under German oversight with **Siemens** process monitoring and full traceability, from raw latex sourcing through foam production to final packaging.' },
      { h: 'OEKO-TEX® Standard 100', b: 'Foam core and textile. It covers both the **natural latex foam core** and the textile cover materials, and confirms the absence of harmful substances across the complete product. A recognised European safety reference, safe for all ages including babies.' },
      { h: 'ECO-Institut', b: 'An independent **German** testing laboratory. It validates low VOC emissions and material purity with objective, third-party measurement and reporting.' },
      { h: 'Hohenstein', b: 'Independent control. An independent supply chain certifier and quality control partner, with third-party oversight of production standards and material quality across the production chain.' },
      { h: 'Siemens Monitoring', b: 'Process control. Production stages are monitored from foam processing to cutting, zone perforation, quality inspection and final packaging, with end-to-end traceability built into every stage.' },
      { h: 'ISO 9001 · 14001 · OHSAS', b: 'Quality, environment and safety. International management standards for quality control, environmental responsibility and occupational health and safety, maintained across the production facility and process.' },
      { h: 'Eurogarant', b: 'One general control. Eurogarant guarantees the **European origin**, the **European production**, the **European processes** and the **European guarantees** of the mattress.' }
    ] },
  { at: [T.quality, 6], add: true, label: 'Made Only In Europe', title: 'Where Is It Made?',
    lead: 'Our production is **only and solely in Europe**, and every material is European, except the natural **latex milk**, which comes from **Indonesia** because it grows only in the tropics.',
    facts: [{ k: 'Europe only', v: 'Production and processes' }, { k: 'Indonesia', v: 'Where the latex milk grows' }, { k: 'Germany', v: 'Where the foam is made' }],
    parts: ['Only Three Plants', 'Raw Material Origin'],
    secs: [
      { h: 'Only Three Plants In Europe', b: 'In all of Europe only **three factories** make latex foam: one in Germany, one in Italy and one in Belgium. Ours is in **Germany**, and that is where your mattress is made.' },
      { h: 'Making Foam Is Not Fitting Covers', b: 'There is a big difference between making latex foam and buying ready-made foam or cores, fitting covers in the UK and calling that manufacturing. When you read about local latex manufacturing, ask where the **foam itself** is made.' },
      { h: 'UK Depot, German Factory', b: 'We have our own logistics depot and administration in the UK. Production takes place in Germany, with inspections, certification and quality tests, using production systems that include **Siemens** technology.' },
      { h: 'Raw Material Origin', b: 'Natural latex is sourced from **Hevea brasiliensis** plantations in **Indonesia**, the primary global growing region for natural rubber. All processing, foam production, zone calibration and quality control take place in **Europe**, under German oversight, with nothing outsourced.' }
    ] }
];

/* ---------- delivery: the same for every mattress and topper, as Botanic states it ---------- */
export const DELIVERY = [
  { at: [T.delivery, 0], label: 'Made To Order', title: 'Production And Delivery In 20 Days',
    lead: 'Every {name} is **custom made to order** from your confirmed configuration: size, depth, firmness and cover. **20 Days Delivery** from your confirmed order. This is not generic warehouse stock.',
    facts: [{ k: '20 Days', v: 'Delivery from your confirmed order' }, { k: 'Custom made', v: 'To your confirmed configuration' }, { k: 'Delivery included', v: 'No extra transport fees' }, { k: 'Direct', v: 'You buy from the manufacturer' }],
    parts: ['Made To Your Specification', 'Custom Made To Order'],
    dl: { kind: 'made', title: '{name} – Production & Delivery – **20 days**', sub: 'Every {name} is prepared to order on the basis of your confirmed configuration.',
      tile: 'Individually made to your specification', band: '20 Days Delivery',
      prep: { h: 'Prepared to your specification', b: 'Every {name} is prepared to order on the basis of your **confirmed configuration**. Size, depth, firmness and cover are confirmed before production begins. This is not generic warehouse stock.' },
      kick: 'Custom', head: 'Made to Order',
      secs: [{ h: '', b: 'Your {name} is **custom made** to your confirmed configuration, including size, depth, firmness level and cover material.' },
        { h: 'Made for deep, natural sleep', b: 'A custom-made **100% natural latex** mattress built around your body, your firmness and your natural sleep comfort.' }] },
    secs: [
      { h: 'Individually Made To Your Specification', b: 'Every {name} is prepared to order on the basis of your **confirmed configuration**. Size, height, firmness and cover selection are confirmed before production begins. This is not generic warehouse stock.' },
      { h: 'Custom Made To Order', b: 'Your {name} is **custom made** to your confirmed configuration, including size, height, firmness level and cover material.' },
      { h: 'Engineered For Deep, Natural Sleep', b: 'A custom-made **100% natural latex** mattress built around your body, your firmness regulation and your natural sleep comfort.' }
    ] },
  { at: [T.delivery, 1], label: 'What To Expect', title: 'What To Expect Before Your Mattress Arrives',
    lead: 'You **buy directly from the manufacturer**. Your mattress travels in a strong transport bag with a zip. Measure the doors, stairs and corners on the way to the bedroom and clear the path before delivery day.',
    facts: [{ k: 'Direct', v: 'From the manufacturer to you' }, { k: 'Never rolled', v: '100% natural latex cannot be compressed' }, { k: 'Two people', v: 'A two-person delivery team' }],
    parts: ['Packaging', 'Get Your Home Ready', 'Why It Is Never Rolled'],
    dl: { kind: 'expect', title: 'What To Expect Before Your Mattress Arrives', sub: 'You buy directly from the manufacturer. This is what to expect before your mattress arrives.',
      cards: [
        { i: 'pack', h: 'Packaging', b: 'Your mattress travels in a strong technical-textile transport bag with a zip, with extra protective wrapping inside. The bag is only for the journey: never test the mattress in it. Always unpack it first, then try it.' },
        { i: 'home', h: 'Get your home ready', b: 'A mattress is one of the largest single items you will ever have delivered. A kitchen comes in modules; your mattress comes in **one piece**. Before delivery day, measure the doors, stairs and corners on the way to the bedroom and clear the path.' },
        { i: 'noroll', h: 'Why it is never rolled', b: '**100% natural latex** cannot be rolled, compressed or vacuum-packed. It is about twice as dense as standard foam, and roll-pack machines are not built for that. The same density and elasticity give it its high **support**.' },
        { i: 'team', h: 'A two-person team', b: 'Large and heavy mattresses are delivered by a **two-person team**. You are not on your own with it.' }] },
    secs: [
      { h: 'Packaging', b: 'Your mattress travels in a strong **technical-textile transport bag** with a zip, with extra protective wrapping inside. The bag is only for the journey: never test the mattress in it. Always unpack it first, then try it.' },
      { h: 'Get Your Home Ready', b: 'A mattress is one of the largest single items you will ever have delivered. A kitchen comes in modules; your mattress comes in **one piece**. Before delivery day, measure the doors, stairs and corners on the way to the bedroom and clear the path.' },
      { h: 'Why It Is Never Rolled', b: '**100% natural latex** cannot be rolled, compressed or vacuum-packed. It is about twice as dense as standard foam, and roll-pack machines are not built for that. The same density and elasticity give it its high **support**.' },
      { h: 'A Two-Person Team', b: 'Large and heavy mattresses are delivered by a **two-person team**. You are not on your own with it.' }
    ] },
  { at: [T.delivery, 2], label: 'Delivery Journey', title: 'Your Delivery, Step By Step',
    lead: 'A **message at every stage**. **Delivery is included** in the price. Made to order: **20 Days Delivery** from your confirmed order.',
    facts: [{ k: '1 · Order confirmed', v: 'Goes into production' }, { k: '2 · In production', v: 'Made to your four choices' }, { k: '3 · Quality tested', v: 'Checked before it leaves' },
      { k: '4 · Prepared for dispatch', v: 'Packed and handed to our courier' }, { k: '5 · In transit', v: 'On its way to your local depot' }, { k: '6 · At the depot', v: 'Ready for delivery' }],
    parts: ['Seven Steps', 'A Notification At Every Step'],
    dl: { kind: 'journey', title: 'Your Delivery, Step By Step', sub: 'A message at every stage. **Delivery is included** in the price.',
      steps: [['Order confirmed', 'Your order is confirmed and goes into production.'], ['In production', 'Made to your size, depth, firmness and cover.'], ['Quality tested', 'Checked before it leaves production.'],
        ['Prepared for dispatch', 'Packed and handed to our specialist courier.'], ['In transit', 'On its way to your local depot.'], ['At the depot', 'At your local depot, ready for delivery.'], ['Out for delivery', 'Your two-person delivery team is on the way.']],
      notes: [{ k: 'A notification at every step', b: 'You get a message at every stage, from us and from the courier, from production to your door.' }, { k: 'Delivery included', b: 'The price includes delivery. No extra transport fees.' }, { k: 'Made to order', b: '**20 Days Delivery** from your confirmed order.' }] },
    secs: [
      { h: 'The Seven Steps', b: '**1** Order confirmed. **2** In production, made to your size, depth, firmness and cover. **3** Quality tested before it leaves production. **4** Prepared for dispatch, packed and handed to our specialist courier. **5** In transit to your local depot. **6** At the depot, ready for delivery. **7** Out for delivery: your two-person delivery team is on the way.' },
      { h: 'A Notification At Every Step', b: 'You get a message at every stage, from us and from the courier, from production to your door.' },
      { h: 'Delivery Included', b: 'The price includes delivery. No extra transport fees.' },
      { h: 'Made To Order', b: '**20 Days Delivery** from your confirmed order.' }
    ] },
  { at: [T.delivery, 4], add: true, label: 'Installation', title: 'Installation',
    lead: 'Prepare the home, plan the route and carry the mattress in its bag to the prepared bed. **Two people, always.** The whole set-up takes about 15 to 20 minutes of care.',
    facts: [{ k: 'Two people', v: 'Lift, turn and speak together' }, { k: '15 to 20 minutes', v: 'Of care and organisation' }],
    parts: ['Prepare The Home', 'Remove The Packaging', 'Position On The Bed'],
    dl: { kind: 'install', title: 'Installation', tabs: [
      { name: 'Before and during delivery', secs: [
        { h: 'Prepare the home', b: 'Make the flat safe before the delivery. Move the bedside tables and anything fragile or valuable that stands near the route. Clear the floor, the hallway and the bedroom door, so the way from the door to the bed is free and safe. The whole set-up takes about 15 to 20 minutes of care and some organisation. Then comes the rest, and the pleasure of your new natural mattress.' },
        { h: 'Plan the route', b: 'Stairs, landings and tight corners need the most room and the most care. Measure the doors, the stairs and the corners before the day. Carry the mattress slowly, turning it at each corner, and never rush a turn.' },
        { h: 'How to remove the packaging easily', b: 'Do not unpack in the hallway. Carry the mattress in its bag to the prepared bed, lay it down, then open the bag and take the mattress out there. Keep the bag: it is strong and zipped, and it is good for storage, for moving house, or for transport later.' }] },
      { name: 'In the room, and over time', secs: [
        { h: 'Two people, always', b: 'For a king, a double or anything larger, plan two people. Help each other at every step: lift together, turn together, and speak before each move. Never handle it alone, and never leave anyone alone with it. This is a heavy product.' },
        { h: 'The correct position on the bed', b: 'Look for the small label on the lower short edge, the side that gives the width. It names the material and shows which end goes to the feet. Decide where the head goes before you unpack, and check the label once it is on the bed.' },
        { h: 'Turn it every month, for the first six months', b: 'Turn the mattress about once a month during the first six months, and then regularly. Turning keeps the surface even over the years, and it is what helps a well-made mattress keep its shape for a long time.' }] }] },
    secs: [
      { h: 'Prepare The Home', b: 'Make the flat safe before the delivery. Move the bedside tables and anything fragile or valuable that stands near the route. Clear the floor, the hallway and the bedroom door, so the way from the door to the bed is free and safe.' },
      { h: 'Plan The Route', b: 'Stairs, landings and tight corners need the most room and the most care. Measure the doors, the stairs and the corners before the day. Carry the mattress slowly, turning it at each corner, and never rush a turn.' },
      { h: 'How To Remove The Packaging Easily', b: 'Do not unpack in the hallway. Carry the mattress in its bag to the prepared bed, lay it down, then open the bag and take the mattress out there. Keep the bag: it is strong and zipped, and it is good for storage, for moving house, or for transport later.' },
      { h: 'Two People, Always', b: 'For a king, a double or anything larger, plan two people. Help each other at every step: lift together, turn together, and speak before each move. Never handle it alone.' },
      { h: 'The Correct Position On The Bed', b: 'Look for the small label on the lower short edge, the side that gives the width. It names the material and shows which end goes to the feet. Decide where the head goes before you unpack, and check the label once it is on the bed.' }
    ] }
];
