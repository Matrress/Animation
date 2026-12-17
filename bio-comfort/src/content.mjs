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
/* Bio Comfort: the Synchroniser belongs to the product description (owner, 14 Dec): one more section in the first Discover question */
export const SYNCHRONISER_NOTE = { at: [0, 0], sec: { h: 'A Seven-Zone Synchroniser', b: 'It has the **same firmness** as the mattress and is **part of the Bio Comfort concept**, not an accessory.' } };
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

/* ---------- delivery: Botanic's information, in the BC06 layout, the same for every mattress and topper ---------- */
export const DELIVERY = [
  { at: [T.delivery, 0], label: 'Made To Order', title: 'Production And Delivery In 20 Days',
    lead: 'Every {name} is prepared to order on the basis of your **confirmed configuration**. **20 Days Delivery** from your confirmed order. This is not generic warehouse stock.',
    facts: [{ k: '20 Days', v: 'Production and delivery' }, { k: 'Custom made', v: 'To your confirmed configuration' }, { k: 'Delivery included', v: 'No extra transport fees' }, { k: 'Direct', v: 'You buy from the manufacturer' }],
    parts: ['Made To Your Specification', 'Custom Made To Order'],
    secs: [
      { h: 'Individually Made To Your Specification', b: 'Every {name} is prepared to order on the basis of your **confirmed configuration**.' },
      { h: 'Prepared To Your Specification', b: 'Size, depth, firmness and cover are confirmed before production begins. This is not generic warehouse stock.' },
      { h: 'Custom Made To Order', b: 'Your {name} is **custom made** to your confirmed configuration, including size, depth, firmness level and cover material.' },
      { h: 'Engineered For Deep, Natural Sleep', b: 'A custom-made **100% natural latex** mattress built around your body, your firmness and your natural sleep comfort.' }
    ] },
  { at: [T.delivery, 1], label: 'What To Expect', title: 'What To Expect Before Your Mattress Arrives',
    lead: 'You **buy directly from the manufacturer**. This is what to expect before your mattress arrives.',
    facts: [{ k: 'Direct', v: 'From the manufacturer to you' }, { k: 'Never rolled', v: '100% natural latex cannot be compressed' }, { k: 'Two people', v: 'A two-person delivery team' }],
    parts: ['Packaging', 'Get Your Home Ready', 'Why It Is Never Rolled'],
    secs: [
      { h: 'Packaging', b: 'Your mattress travels in a strong **technical-textile transport bag** with a zip, with extra protective wrapping inside. The bag is only for the journey: never test the mattress in it. Always unpack it first, then try it.' },
      { h: 'Get Your Home Ready', b: 'A mattress is one of the largest single items you will ever have delivered. A kitchen comes in modules; your mattress comes in **one piece**. Before delivery day, measure the doors, stairs and corners on the way to the bedroom and clear the path.' },
      { h: 'Why It Is Never Rolled', b: '**100% natural latex** cannot be rolled, compressed or vacuum-packed. It is about twice as dense as standard foam, and roll-pack machines are not built for that. The same density and elasticity give it its high **support**.' },
      { h: 'A Two-Person Team', b: 'Large and heavy mattresses are delivered by a **two-person team**. You are not on your own with it.' }
    ] },
  { at: [T.delivery, 2], label: 'Delivery Journey', title: 'Your Delivery, Step By Step',
    lead: 'A **message at every stage**. **Delivery is included** in the price. Made to order: **20 Days Delivery** from your confirmed order.',
    facts: [{ k: '7 steps', v: 'From order to your door' }, { k: 'A message', v: 'From us and from the courier at every stage' }, { k: 'Delivery included', v: 'No extra transport fees' }, { k: '20 Days', v: 'Delivery from your confirmed order' }],
    parts: ['Seven Steps', 'A Notification At Every Step'],
    secs: [
      { h: '1 · Order Confirmed', b: 'Your order is confirmed and goes into production.' },
      { h: '2 · In Production', b: 'Made to your size, depth, firmness and cover.' },
      { h: '3 · Quality Tested', b: 'Checked before it leaves production.' },
      { h: '4 · Prepared For Dispatch', b: 'Packed and handed to our specialist courier.' },
      { h: '5 · In Transit', b: 'On its way to your local depot.' },
      { h: '6 · At The Depot', b: 'At your local depot, ready for delivery.' },
      { h: '7 · Out For Delivery', b: 'Your two-person delivery team is on the way.' },
      { h: 'A Notification At Every Step', b: 'You get a message at every stage, from us and from the courier, from production to your door.' },
      { h: 'Delivery Included', b: 'The price includes delivery. No extra transport fees.' },
      { h: 'Made To Order', b: '**20 Days Delivery** from your confirmed order.' }
    ] },
  { at: [T.delivery, 4], add: true, label: 'Installation', title: 'Installation',
    lead: 'Prepare the home, plan the route and carry the mattress in its bag to the prepared bed. **Two people, always.** The whole set-up takes about 15 to 20 minutes of care and some organisation.',
    facts: [{ k: 'Two people', v: 'Lift, turn and speak together' }, { k: '15 to 20 minutes', v: 'Of care and organisation' }],
    parts: ['Prepare The Home', 'Remove The Packaging', 'Position On The Bed'],
    secs: [
      { h: 'Prepare The Home', b: 'Make the flat safe before the delivery. Move the bedside tables and anything fragile or valuable that stands near the route. Clear the floor, the hallway and the bedroom door, so the way from the door to the bed is free and safe. Then comes the rest, and the pleasure of your new natural mattress.' },
      { h: 'Plan The Route', b: 'Stairs, landings and tight corners need the most room and the most care. Measure the doors, the stairs and the corners before the day. Carry the mattress slowly, turning it at each corner, and never rush a turn.' },
      { h: 'How To Remove The Packaging Easily', b: 'Do not unpack in the hallway. Carry the mattress in its bag to the prepared bed, lay it down, then open the bag and take the mattress out there. Keep the bag: it is strong and zipped, and it is good for storage, for moving house, or for transport later.' },
      { h: 'Two People, Always', b: 'For a king, a double or anything larger, plan two people. Help each other at every step: lift together, turn together, and speak before each move. Never handle it alone, and never leave anyone alone with it. This is a heavy product.' },
      { h: 'The Correct Position On The Bed', b: 'Look for the small label on the lower short edge, the side that gives the width. It names the material and shows which end goes to the feet. Decide where the head goes before you unpack, and check the label once it is on the bed.' },
      { h: 'Turn It Every Month, For The First Six Months', b: 'Turn the mattress about once a month during the first six months, and then regularly. Turning keeps the surface even over the years, and it is what helps a well-made mattress keep its shape for a long time.' }
    ] }
];

/* ---------- Dual Plush: "Why Dual Plush?" (owner, 14 Dec) ----------
   The first topic of Botanic Dual Plush is "Why Dual Plush?" (the concept, between two firmnesses, combined comfort, confidence, your weight
   decides, precision, adapt your comfort, Original or Dual Plush). Bio Comfort Dual Plush gets the same story in the same order, in Bio words:
   a latex mattress and a latex topper, the Bio Support topper (Botanic's classic in topper form) in the place of the Synchroniser, 20 cm + 8 cm = 28 cm,
   Light Mix and Safe Mix only. Every figure and weight band is the one already in the book or in models.mjs. `inherit` = [topic, question] of the
   BC06 book whose picture, closer look and gallery link the new question keeps. The five old "Why Bio Comfort?" questions move to
   Nature & Design (Same Latex, The Design Choice), Cloud Comfort (Support And Feel) and Who Is It For? (Inside Other Beds); "Made To Order" is Delivery's. */
export const DUAL_WHY = [
  { at: [1, 0], add: true, inherit: [5, 0], label: 'The Idea', title: 'Why Dual Plush?',
    lead: 'Dual Plush puts a **100% natural latex topper** on a **100% natural latex mattress** and makes them together as **one concept**. The **mattress carries** your weight. The **topper follows** your shape.',
    facts: [{ k: 'The mattress', v: 'Carries your weight' }, { k: 'The topper', v: 'Follows your shape' }, { k: 'Together', v: '20 cm + 8 cm = 28 cm' }],
    parts: ['Support And Softness', 'Innovation Meets The Classic'],
    secs: [
      { h: 'Support And Softness In One System', b: 'The **mattress** carries you and the **topper** meets you, so you do not trade one for the other. A **separate, softer layer** follows your **shoulders** and **hips** while the **support** stays put.' },
      { h: 'Innovation Meets The Classic', b: 'The **Bio Support topper** is the established **Botanic seven-zone** design as a topper, above the **Bio Comfort capsule core**. **Innovation** and **proven classic**, both **100% natural Dunlop latex**: no hybrid, no third layer.' }
    ] },
  { at: [1, 1], add: true, inherit: [5, 1], label: 'How It Works', title: 'How Does Dual Plush Work?',
    lead: 'Your weight meets the **topper** first. It **yields** at the shoulders and hips, while the **capsule mattress** beneath takes the deeper load through its **seven zones** and **continuous base**.',
    facts: [{ k: 'First touch', v: 'The topper yields softly' }, { k: 'Deeper load', v: 'The capsule core carries it' }, { k: 'When you turn', v: 'Latex springs back' }],
    parts: ['The Topper Meets You', 'The Core Carries You', 'When You Turn'],
    secs: [
      { h: 'The Topper Meets You', b: 'The **Bio Support topper** spans many capsule heads, so the first contact is **softer**.' },
      { h: 'The Core Carries You', b: 'The **18 cm capsule core** flexes zone by zone over one **continuous base**.' },
      { h: 'When You Turn', b: 'Some latex **springs back**, some **yields**; the **support** stays steady.' }
    ] },
  { at: [1, 2], add: true, label: 'Who It Helps', title: 'Who Is Dual Plush For?',
    lead: 'Dual Plush is for you if you **hesitate between two firmnesses**, sit on the **edge of two levels**, or simply want **more comfort** on the **same support**.',
    facts: [{ k: 'Between two levels', v: 'Both feel almost right' }, { k: 'A softer first touch', v: 'Without losing support' }, { k: 'More freedom', v: 'Lift the topper after you buy' }],
    parts: ['Between Two Levels', 'A Softer First Touch', 'The Buyer It Suits'],
    secs: [
      { h: 'You Sit Between Two Levels', b: 'Your body weight sits close to the **boundary** between two firmness levels and **both feel almost right**. Dual Plush pairs the **two neighbouring levels**: the firmer one becomes the **mattress**, the softer one the **topper**.' },
      { h: 'You Want A Softer First Touch', b: 'You like a **lighter, more cushioned** first contact than a single latex mattress gives, but you still want **real support** beneath your shoulder, waist and hips.' },
      { h: 'You Like To Keep Your Options', b: 'With **separate covers** you can lift the **topper** to air, turn or care for it. With **one shared cover** you handle both pieces together. Any change of use is agreed with us first, so the support stays right for your body.' },
      { h: 'The Buyer It Suits', b: 'You want to understand **what is engineered** and to **choose for yourself**: a **custom-made**, **100% natural latex** mattress and topper, produced in **Europe** and bought **directly from the manufacturer**.' },
      { h: 'When Bio Comfort May Suit You Better', b: 'If **one firmness** already feels exactly right and you prefer the **surface built into one mattress**, look at **Bio Comfort**.' }
    ] },
  { at: [1, 3], add: true, inherit: [5, 2], label: 'Between Two Firmnesses', title: 'What If I Am Between Two Firmness Levels?',
    lead: 'Dual Plush pairs **two neighbouring firmness levels**. The **firmer** one goes underneath for **support** and the **softer** one sits on top for **comfort**. You stop rejecting one of two good answers.',
    facts: [{ k: 'Light Mix', v: 'Medium mattress + Soft topper' }, { k: 'Safe Mix', v: 'Firm mattress + Medium topper' }, { k: 'No guesswork', v: 'Only approved pairs' }],
    parts: ['Two Neighbours', 'Two Approved Pairs'],
    secs: [
      { h: 'Two Neighbours', b: 'Near the edge of a level, the **neighbouring level** is the natural partner.' },
      { h: 'Two Approved Pairs', b: '**Light Mix** (Medium mattress, Soft topper) and **Safe Mix** (Firm mattress, Medium topper). No random mixing and no guesswork: two neighbouring levels cover a **wider range of comfort** than one.' }
    ] },
  { at: [1, 4], add: true, inherit: [0, 0], label: 'Where Softness Comes From', title: 'Where Does The Softness Come From?',
    lead: 'You meet the **topper** first. It **yields** at the shoulders and hips while the **mattress** underneath carries your weight. They do **two different jobs**.',
    facts: [{ k: 'The topper', v: 'Softer contact' }, { k: 'The mattress', v: 'Firmer base' }],
    parts: ['Two Different Jobs', 'Support And Softness Together'],
    secs: [
      { h: 'Two Different Jobs', b: 'A **stable base** supports you; an **elastic surface** relieves pressure.' },
      { h: 'Support And Softness Together', b: 'The **mattress carries the weight**, so the topper can be **softer**.' },
      { h: 'Still Latex', b: 'The surface **springs back** as you turn instead of holding a deep impression.' }
    ] },
  { at: [1, 5], add: true, inherit: [5, 2], label: 'Your Weight Decides', title: 'What Sets The Firmness?',
    lead: 'Start with **your own body weight**. The **mattress** follows the firmness your weight calls for and the **topper** is the **softer neighbouring** level on top of it.',
    facts: [{ k: 'Light Mix', v: 'Under 60 kg' }, { k: 'Safe Mix', v: '60 to under 95 kg' }, { k: 'Build and feel', v: 'Fine-tune the choice' }],
    parts: ['Weight First', 'Proportions Second', 'Preference Third'],
    secs: [
      { h: 'Weight First', b: '**Light Mix** under **60 kg**, **Safe Mix** from **60 to under 95 kg**: recommended ranges, not limits. Use your own weight, not the weight of two people.' },
      { h: 'Proportions Second', b: 'Your **build and sleeping position** change how your weight loads the latex.' },
      { h: 'Preference Third', b: 'Your **preferred feel** adds to a sound starting point. At **95 kg and over**, or if unsure, **ask us**.' }
    ] },
  { at: [1, 6], add: true, inherit: [5, 0], label: 'Only Two Parts', title: 'Why Just Two Components?',
    lead: 'More layers do not make a better mattress. A good fit depends on how well the parts **work together**, so every part has **one job**: the **mattress supports** you and the **topper adapts** to you.',
    facts: [{ k: 'Mattress', v: '20 cm, capsule core' }, { k: 'Topper', v: '8 cm, Bio Support' }, { k: 'Total', v: '28 cm of natural latex' }],
    parts: ['Every Layer Has A Job', 'Every Centimetre Works'],
    secs: [
      { h: 'Every Layer Has A Job', b: 'Exactly **two functional components**, nothing added only to lengthen a list.' },
      { h: 'Every Centimetre Works', b: '**20 cm** mattress and **8 cm** topper make **28 cm** of working latex.' },
      { h: 'Nothing Hidden', b: 'No springs, no third component. The **Bio Support topper** takes the place of the Synchroniser in Bio Comfort.' }
    ] },
  { at: [1, 7], add: true, inherit: [0, 3], label: 'Dual Plush Or Bio Comfort?', title: 'Which One Is Right For Me?',
    lead: 'Choose **Bio Comfort** if **one firmness** suits you and you like the surface built into **one mattress**. Choose **Dual Plush** if you sit **between two levels** or want **more surface comfort**.',
    facts: [{ k: 'Bio Comfort', v: 'One mattress, Synchroniser inside' }, { k: 'Dual Plush', v: 'Mattress + Bio Support topper' }, { k: 'Depth', v: '28 cm in Dual Plush' }],
    parts: ['Bio Comfort', 'Dual Plush', 'The Same Latex'],
    secs: [
      { h: 'Bio Comfort', b: 'A **Synchroniser** inside the mattress: **one firmness**, one depth.' },
      { h: 'Dual Plush', b: 'The **Bio Support topper** replaces it: **two neighbouring firmnesses**, **28 cm**.' },
      { h: 'The Same Latex, The Same Promise', b: 'Both are **100% natural Dunlop latex**, custom made in Europe. The difference is the **comfort architecture**.' }
    ] }
];

/* ---------- "Who Is It For?" (owner, 14 Dec): the buyer each model is made for ----------
   Botanic states it in the same terms: Original "for people who want one clear firmness and stable support"; Dual Plush "for you if you hesitate
   between two firmnesses, sit on the edge of two levels, or simply want more comfort on the same support". The buyer line is the owner's own
   brief for the television (a demanding customer who wants to understand what is engineered and choose for themselves). The first question of
   the topic is replaced in place (its old text stays below as two sections); nothing here makes a medical claim. */
export const WHO = {
  bio: { at: [6, 0], prepend: true, label: 'Who It Is For', title: 'Who Is Bio Comfort For?',
    lead: 'Bio Comfort is for sleepers who want a **light, responsive natural latex surface** with **steady support** beneath: room for the **shoulder** and contact for the **waist**.',
    facts: [{ k: 'The sleeper', v: 'Room at the shoulder, contact at the waist' }, { k: 'The buyer', v: 'Wants to understand and to choose' }, { k: 'The firmness', v: 'One that feels right' }],
    parts: ['The Sleeper', 'The Buyer', 'One Firmness'],
    secs: [
      { h: 'The Sleeper', b: 'You like to feel **held up**, yet want **room for your shoulder** to settle. You may sleep on your **side**, **turn often**, or prefer a surface that **springs back** rather than one that holds an impression.' },
      { h: 'The Buyer', b: 'You want to understand **what is engineered** and to **choose for yourself**. Bio Comfort is **100% natural Dunlop latex**, produced in **Europe**, **custom made to order** and bought **directly from the manufacturer**.' },
      { h: 'One Firmness You Can Name', b: 'It suits you if **one firmness** feels right. Your **body weight and proportions** guide the choice, and you can ask us if you are close to the boundary between two levels.' },
      { h: 'If You Are Between Two Levels', b: 'If you hesitate between two firmnesses, look at **Bio Comfort Dual Plush**: a **softer topper** over a **firmer mattress**.' }
    ] },
  dual: { at: [6, 0], prepend: true, label: 'Who It Is For', title: 'Who Is Dual Plush For?',
    lead: 'Dual Plush is for sleepers who want a **soft first touch** with **steady support** underneath, and for anyone who **hesitates between two firmnesses**.',
    facts: [{ k: 'The sleeper', v: 'A soft first touch, steady support' }, { k: 'Between two levels', v: 'Both feel almost right' }, { k: 'The buyer', v: 'Wants to understand and to choose' }],
    parts: ['The Sleeper', 'Between Two Levels', 'The Buyer'],
    secs: [
      { h: 'The Sleeper', b: 'You like a **soft first touch** but want your **shoulder**, **waist** and **hips** carried by **steady support**. You may sleep on your **side**, **turn often**, or prefer a surface that **springs back**.' },
      { h: 'Between Two Levels', b: 'Your body sits close to the **boundary** between two firmness levels, or you simply want **more comfort** on the **same support**. The **topper** and the **mattress** let you have both neighbouring levels.' },
      { h: 'The Buyer', b: 'You want to understand **what is engineered** and to **choose for yourself**: **100% natural latex**, produced in **Europe**, **custom made to order** and bought **directly from the manufacturer**.' },
      { h: 'If One Firmness Is Enough', b: 'If **one firmness** already feels exactly right and you prefer the surface **built into one mattress**, look at **Bio Comfort**.' }
    ] }
};


/* Owner, 16 Dec 2026: the opening text of each model. It is the first text under the title in every place where the model is introduced
   (the Classic View card, the television's Welcome screen and the first question of "Discover"); no frames or specifications beside it. */
export const OPENING = {
  bio: 'Latest-generation, innovative-design latex mattress with a **solid organic latex core** and a **capsule design** engineered to give a high level of **adaptation** and **support**. A high level of **Cloud Comfort**: support without pressure, with an adaptation that creates **lightness**. Top-class adaptation and top-class **ventilation** in a **100% Dunlop Organic Latex** mattress.',
  dual: 'Latest-generation **Dunlop Organic Latex** mattress with an innovative core design: a **seven-zone capsule structure** for more **adaptivity** and **ventilation**. It is combined with an **organic latex topper** of a different firmness, so you can mix firmness levels and fine-tune the feel for even more adaptivity.'
};

/* Owner, 17 Dec 2026: the Welcome screen of the television. The model's name already stands in the header (where the logo was), so the big title
   under it is no longer the name again: it is the owner's own line (the first one, "lead"), and the text under it (the second one, "body") is the
   opening text without what the line has just said and without what the band below it says. The full OPENING stays where it is (Classic View card,
   first question of Discover). */
export const HERO = {
  bio: {
    lead: 'Dunlop **Latest Technology** **Organic Latex** Mattress with **Innovative Design** for More **Adaptation** and More **Lightweight Comfort**',
    body: 'A **solid organic latex core** with a **capsule design**, engineered for a high level of **support**. **Cloud Comfort**: support without pressure, with an adaptation that creates **lightness**. Top-class **ventilation**.'
  },
  dual: {
    lead: 'Bio Comfort **Organic Innovation** + **Latex Topper** for **Fine Tuning** in One System for **Healthy Sleep**',
    body: 'A **seven-zone capsule structure** for more **adaptivity** and **ventilation**, combined with an **organic latex topper** of a different firmness: mix firmness levels and fine-tune the feel.',
    /* 17 Dec (owner: large letters, set in an orderly way that reads at a glance): the same line as three rows, the two parts and the result;
       the text under it as two labelled rows, one for each layer. Joined with spaces, the rows read exactly as lead and body. */
    lines: ['Bio Comfort **Organic Innovation**', '+ **Latex Topper** for **Fine Tuning**', 'in **One System** for **Healthy Sleep**'],
    rows: [['Mattress', 'A **seven-zone capsule structure** for more **adaptivity** and **ventilation**'],
      ['Topper', '**Organic latex** of a different firmness: **mix the levels** and **fine-tune** the feel']]
  }
};
