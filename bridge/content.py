"""How each product helps the body, in the owner's five aspects, and how the products are linked. One place for every word of the bridge.
Every fact comes from that product's own published page (densities, ILD, weights, zones, layers, heights). Nothing here is a new claim about a measurement.
The rule of the wording: the product HELPS and SUPPORTS what the body does by itself. It never treats, cures, prevents, or promises a result for a condition."""
ASPECTS = [('o', 'Orthopaedic', 'Support'), ('a', 'Anatomical', 'Your shape'), ('s', 'Spinal', 'A level line'), ('c', 'Circulation', 'Even pressure'), ('k', 'Climate Comfort', 'Air and warmth')]
GOAL = 'Deep, Restorative Sleep'
CHAIN = 'Support lets muscles rest. Even pressure leaves the blood free to flow. Moving air keeps you comfortable. Together they give your body the calm it needs for **deep, restorative sleep**.'
CHAIN_BABY = 'Steady support, a gentle surface and moving air give a growing body a calm, natural place for **deep, restorative sleep**.'
NOTE = ('A Healthy Product, Not a Medical Device', 'It does not treat a condition. It really helps: a natural environment in which your body’s own systems can do their work. If you have a medical condition, ask your doctor what suits you.')
W4 = 'Soft up to 48 kg · Medium 49–83 kg · Firm 84–114 kg · Extra Firm 115 kg and over'
# key: (name, group, url slug, one line for the links)
P = 'https://divinedunlop.com/products/'
LINKS = [
 ('831592302', 'Botanic Original', 'm', 'botanic-original-100-organic-latex-mattress-dunlop', 'One clear firmness, by your weight'),
 ('775209252', 'Botanic Dual Plush', 'm', 'botanic-dual-plush-100-organic-latex-mattress-organic-latex-topper', 'Support below, a softer topper above'),
 ('644897086', 'Bio Comfort', 'm', 'bio-comfort-100-organic-latex-mattress-innovation-cloud-comfort', 'The capsule core, our airiest'),
 ('775209253', 'Bio Comfort Dual Plush', 'm', 'bio-comfort-dual-plush-100-organic-latex-mattress-innovation', 'Capsule core with a latex topper'),
 ('644846882', 'Orthopaedic', 'm', 'orthopaedic-coconut-coirs-100-organic-latex', 'Extra Firm, with coconut coir'),
 ('644710849', 'Ambient', 'm', 'ambient-best-price-100-natural-dunlop-latex-mattress', 'Natural latex, more accessible'),
 ('830495507', 'Partners', 'm', 'latex-mattress-for-partners-organic-latex', 'A firmness for each of you'),
 ('876311857', 'Baby & Junior', 'm', 'dunlop-100-natural-baby--junior-mattress', 'From the cot to the first bed'),
 ('647618428', 'Bio Support', 't', 'bio-support-100-organic-latex-topper-dunlop-technology', 'A new feel for your own bed'),
 ('644988233', 'Bio Support Dual', 't', 'bio-support-plus-100-organic-latex-topper', 'Two layers you can swap'),
 ('830537767', 'Partners Topper', 't', 'topper-for-partners-firm-medium-from-100-organic-latex', 'Medium for one, Firm for the other'),
 ('645573429', 'Ambient Topper', 't', 'latex-topper-ambient-100-natural-latex-best-value', 'Medium, 5 or 7 cm'),
 ('645868022', 'Classic', 'p', 'pillow-classic-100-latex-60x40x14-cm-23-6-x-15-7-x-5-5', '60 × 40 × 14 cm'),
 ('670336274', 'BIO Anatomic', 'p', 'pillow-bio-anatomic-60x40x12-10-cm-23-6-x-15-7-x-4-7-3-9', '60 × 40 × 12–10 cm, with the wave'),
 ('670249293', 'Classic Thin', 'p', 'pillow-classic-100-latex-thin-60x40x7-cm-23-6-x-15-7-x-2-8', '60 × 40 × 7 cm'),
 ('670336950', 'Classic 90 cm', 'p', 'pillow-classic-100-latex-90x40x14-cm-35-4-x-15-7-x-5-5', '90 × 40 × 14 cm'),
 ('670344884', 'Classic 150 cm', 'p', 'pillow-classic-100-latex-150x40x14-cm-59-1-x-15-7-x-5-5-super-king-size', '150 × 40 × 14 cm'),
 ('670346291', 'Baby', 'p', '100-latex-baby-pillow-30x50x6-cm', '30 × 50 × 6 cm, from 12 months')]
GROUPS = {'m': 'Custom Made Latex Mattresses', 't': 'Custom Made Latex Toppers', 'p': 'Latex Pillows'}
# The section drawn under the sleeper: (height in cm, kind). l latex, L firmer latex, c coconut coir, k capsules, y your own mattress, p pillow only. True to scale with the sleeper.
# Each text: title, sentences, the fact it stands on.
B = {}
B['831592302'] = dict(name='Botanic Original', stack=[(18, 'l')], cap='The 20 cm mattress, drawn to scale', t=dict(
 o=('One Firmness, Set by Your Weight', 'Your skeleton rests when something steady carries it. Dense Dunlop latex holds you **above the surface** instead of letting you sink, in the one firmness that belongs to your body weight.', W4),
 a=('Seven Zones Follow Your Shape', 'Shoulders are broad, the waist curves in, the pelvis is heavy. The **seven-zone core** gives more under the shoulder and holds more under the pelvis, so each part finds its place.', 'Seven zones moulded into one solid core'),
 s=('The Spine Keeps Its Natural Line', 'When the pelvis sinks, the lower back bends with it. The right density keeps pelvis and shoulders level, so your **spine can rest in its own line** and the muscles beside it can let go.', '65 / 75 / 85 / 91 kg per m³, from Soft to Extra Firm'),
 c=('Your Weight Is Shared Out', 'Natural latex spreads your weight along the whole body. With less pressure on any one point, muscles relax and **your circulation is free to do its work** while you sleep.', 'Quick elastic recovery each time you turn'),
 k=('Air Moves Through the Core', 'Open cells and vertical channels let **warmth and moisture leave** as you move. The core does not heat or cool by itself: it helps your body stay near its own comfortable temperature.', 'Channels through the whole core, covers in four natural blends')))
B['775209252'] = dict(name='Botanic Dual Plush', stack=[(5, 'l'), (18, 'L')], cap='The 23 cm depth, 18 + 5 cm, drawn to scale', t=dict(
 o=('The Mattress Carries You', 'Support has its own component here. The **firmer latex mattress** follows your body weight and carries the skeleton, so the comfort above it never has to be paid for with sinking.', 'Medium, Firm or Extra Firm mattress, by your weight'),
 a=('The Topper Follows You', 'A separate, softer latex topper meets the shoulder and the hip first and **yields to their curves** more closely than one block can. Two layers, each with seven zones.', 'Latex topper of 5 or 8 cm, one level softer'),
 s=('A Steady Base, a Gentle Surface', 'The mattress keeps shoulders and pelvis level while the topper takes up the hollows. Your **spine rests in its natural line** without a hard surface pressing back.', 'Two neighbouring firmness levels, never far apart'),
 c=('Less Pressure at Shoulder and Hip', 'The topper spreads the contact over a larger area. Where pressure eases, muscles relax and **your blood can flow freely**, especially if you sleep on your side.', 'Light Mix under 60 kg · Safe Mix 60–95 kg · Power Mix from 95 kg'),
 k=('Two Layers That Breathe', 'Air travels through the channels of both cores and between them. Lift the topper now and then and **both layers air out**, so the bed stays fresh and close to your own temperature.', 'Two independent cores, with separate covers if you wish')))
B['644897086'] = dict(name='Bio Comfort', stack=[(3, 'l'), (18, 'k')], cap='The capsule core under its latex Synchroniser', t=dict(
 o=('One Continuous Base Holds You', 'Under the capsules lies **solid natural latex**. It carries your skeleton steadily, in Soft, Medium or Firm by your body weight, while the surface above stays light.', 'Soft up to 48 kg · Medium 49–83 kg · Firm 84–114 kg'),
 a=('Each Capsule Flexes on Its Own', 'Small gaps let every capsule head yield by a different amount. The surface answers **your own contours**, point by point: this is what we call Cloud Comfort.', 'Seven-zone capsule core, 18 cm'),
 s=('Local Give, Level Support', 'The shoulder settles, the waist is met, the pelvis is held. Because the base stays whole, your **spine keeps its natural line** while each zone does something different.', 'Seven zones in the core and seven in the Synchroniser'),
 c=('Support Without Pressure Points', 'The latex Synchroniser lies across the capsule heads and shares your weight between them. Gentler contact lets muscles relax and leaves **your circulation free to work**.', '100% natural latex Synchroniser above the capsules'),
 k=('Our Most Breathable Mattress', 'Air has two ways through: the **channel inside each capsule** and the space between capsules. Warmth and moisture leave more easily, so your sleep climate stays even.', 'Central channels and open gaps between the capsules')))
B['775209253'] = dict(name='Bio Comfort Dual Plush', stack=[(8, 'l'), (18, 'k')], cap='The 8 cm topper over the capsule core', t=dict(
 o=('The Capsule Mattress Carries You', 'The mattress has one job: to **hold your skeleton steadily**. Its 18 cm core stands on one continuous latex base, in the firmness your body weight calls for.', 'Light Mix under 60 kg · Safe Mix from 60 to under 95 kg'),
 a=('The Topper Learns Your Shape', 'You meet 8 cm of softer Bio Support latex first. It yields at the shoulder and hip, and the **capsules beneath flex with it**, zone by zone.', '8 cm topper over an 18 cm capsule core'),
 s=('Two Seven-Zone Layers, One Line', 'The topper fills the curve of the waist while the core holds the pelvis. Working together they let your **spine rest in its natural line**, on your side or on your back.', 'Seven zones in the topper, seven in the mattress'),
 c=('A Gentle First Contact', 'A deep, elastic surface shares your weight over a wide area before the firmer core takes it. Less pressure on one spot means relaxed muscles and **blood that flows freely**.', 'Topper one level softer than the mattress'),
 k=('Open Space Between Capsules', 'Air moves through the topper, between the capsule heads and through their channels. **Warmth and moisture have several ways out**, so the bed stays dry and even in temperature.', 'Two separate latex parts that can be aired apart')))
B['644846882'] = dict(name='Orthopaedic', stack=[(4, 'l'), (5, 'c'), (9, 'l')], cap='The 20 cm mattress: latex, coconut coir, latex', t=dict(
 o=('Our Strongest Support', 'Five sheets of coconut coir lie close beneath the latex and **limit how far your body can sink**. A strong frame is carried firmly, from the first minute to the morning.', 'Extra Firm on both sides, a guide for 115 kg and over'),
 a=('Firm, and Still Latex', 'You first meet 4 cm of elastic latex, which gives a little to your shape. Prefer more adaptation? **Turn the mattress over** for 6, 9 or 8 cm of latex above the coir.', 'Coconut Deck Side · Extra Firm Safe Side'),
 s=('The Pelvis Stays Level', 'In a heavier body the pelvis is what sinks first and bends the lower back. The coir stops it early, the central zones hold it, and the **spine keeps its natural line**.', 'Seven zones, steadier under waist and pelvis'),
 c=('Firm Without Being Hard', 'Wood pushes back; latex shares. The latex layer spreads your weight before the coir takes over, so a very firm bed still **leaves your circulation room to work**.', '4 cm of natural latex above the first coir sheet'),
 k=('Coir Lets the Air Through', 'Coconut fibre is an open, springy web, and latex has its channels. Air passes through both, so **warmth and moisture can leave** even under a heavier body.', 'Two naturally open materials, latex and coconut coir')))
B['644710849'] = dict(name='Ambient', stack=[(18, 'l')], cap='The 20 cm mattress, drawn to scale', t=dict(
 o=('Full Latex Support, Lighter Core', 'There are no springs and no filler: a **full core of natural latex** carries your skeleton. It is made about 15% lighter, and the firmness is still chosen by your weight.', W4),
 a=('A Little More Give', 'The lighter core yields slightly more than Botanic Original at the same level. Its **seven zones** make room for the shoulder and hold the waist and the pelvis.', 'Seven zones moulded into one core'),
 s=('Level From Head to Feet', 'The zone under the pelvis resists more, the one under the shoulder less. On your side your **spine can rest in its natural line**; on your back the small of the back is met.', '55 / 64 / 72 kg per m³, Soft to Firm'),
 c=('Gentle on Shoulder and Hip', 'Lie down and your weight spreads over shoulders, back and hips. The surface yields softly and springs back, so muscles relax and **your blood is free to flow**.', 'ILD 17 / 24 / 31, gentler than the denser cores'),
 k=('An Airy Core for Every Season', 'Channels run through the latex and every movement pushes a little air along them. **Moisture and warmth can escape**; your cover and your room do the rest.', 'Cotton for summer, wool on the other side for winter')))
B['830495507'] = dict(name='Partners', stack=[(5, 'l'), (20, 'L')], cap='Your side of the bed, 25 cm deep', t=dict(
 o=('Each Body Has Its Own Support', 'Two people rarely need the same. Each of you has a **separate latex mattress in your own firmness**, so neither skeleton has to follow the other’s weight.', 'Medium 49–83 kg · Firm 84–114 kg · Extra Firm 115 kg and over'),
 a=('Your Shape, Not the Average', 'A broad shoulder and a slim one sink differently. Your own zones answer you, and one shared topper gives you **both a gentler first touch**.', 'One 5 cm latex topper across the whole bed'),
 s=('Two Spines, Two Level Lines', 'On one firmness, one of you often sinks and the other lies on top. Here **each spine can rest in its natural line**, because each pelvis is held by its own mattress.', 'Seven zones in each of the two mattresses'),
 c=('Shared Pressure, Quiet Nights', 'The topper spreads your weight and the separate mattresses keep your partner’s movement on their side. Relaxed muscles and undisturbed rest **leave circulation to its work**.', 'Two mattresses below, not glued'),
 k=('Air Between the Parts', 'Nothing is glued, so air passes **through the latex and between the parts**. Each of you gives off warmth differently; the bed helps both of you let it go.', 'Three separate latex parts, four fabrics')))
B['876311857'] = dict(name='Baby & Junior', stack=None, img='baby', cap=None, baby=1, t=dict(
 o=('Steady Support for Growing Bones', 'A growing body needs an even, dependable surface. One **solid core of Medium latex** supports your child in the cot and in the first bed, with no springs and nothing glued.', 'Medium in every size, one-piece core'),
 a=('It Answers a Light Body', 'A child weighs little and moves a lot. Elastic latex **gives gently and springs back**, so there is no lasting hollow and turning over stays easy.', '100% natural latex, elastic at once'),
 s=('Even From Head to Toe', 'The core is the same from end to end. It keeps your child level, so the **back can rest in its natural position** while it grows.', 'One block, 10 to 16 cm deep'),
 c=('A Gentle, Even Surface', 'Weight is shared across the surface, without hard spots or seams beneath. Little muscles can relax and **circulation is left free** through long hours of sleep.', 'Quilted cotton over one smooth core'),
 k=('Fresh Air Through the Core', 'Children need temperature comfort as much as adults do. Vertical channels and a cotton cover let **warmth and moisture move away** from your child, night after night.', '100% cotton cover, washes at 40 °C')))
B['647618428'] = dict(name='Bio Support', stack=[(8, 'l'), (20, 'y')], cap='The 10 cm topper on your own mattress', t=dict(
 o=('Better Support for Your Own Bed', 'A layer of dense natural latex adds **springy, steady support** to the mattress you already have. Choose its firmness by your body weight, just as for our mattresses.', W4),
 a=('It Smooths Out What Lies Beneath', 'Springs, seams and hard places disappear under 6 to 12 cm of latex. The **seven zones** give at the shoulder and hold at the pelvis.', '6, 8, 10 or 12 cm of latex, plus the cover'),
 s=('Filling the Gap at the Waist', 'On a hard bed the waist hangs without support. Latex rises to meet it while the shoulder settles, so your **spine can come closer to its natural line**.', 'Your mattress should be even and stable'),
 c=('Pressure Spread, Muscles at Ease', 'A hard bed presses on shoulder and hip. The topper shares that weight over more of the body, muscles relax and **your circulation is free to work**.', 'The higher the topper, the more room for the hip'),
 k=('A Layer That Airs Itself', 'Air moves through the open cells and channels between you and your mattress. **Warmth and moisture leave** instead of staying beneath you.', 'One light layer, easy to lift and air')))
B['644988233'] = dict(name='Bio Support Dual', stack=[(5, 'l'), (5, 'L'), (20, 'y')], cap='The 12 cm topper, 5 + 5 cm, on your own mattress', t=dict(
 o=('A Layer Whose Job Is Support', 'The **firmer lower layer** holds your weight and steadies the bed beneath you. It follows our weight guide, one level firmer than the layer above.', 'Light Mix under 60 kg · Safe Mix 60–95 kg'),
 a=('A Layer Whose Job Is You', 'The softer upper layer follows shoulder, waist and hip. Not quite right? The layers are not glued: **change which one lies on top**.', '4 + 4, 5 + 5 or 6 + 6 cm of latex'),
 s=('Hold Below, Yield Above', 'The lower layer keeps the pelvis level while the upper one fills the waist. Between them your **spine can rest in its natural line**, on the bed you already own.', 'Seven zones in each layer'),
 c=('Two Steps of Easing', 'Your weight is taken softly first and firmly after. No sudden hard stop means less pressure at shoulder and hip, relaxed muscles and **freely flowing blood**.', 'Soft over Medium, or Medium over Firm'),
 k=('Air Between Two Layers', 'With no glue between them, air passes **through both layers and between them**. Open the zip now and then and each one can breathe on its own.', 'Two separate, perforated layers')))
B['830537767'] = dict(name='Partners Topper', stack=[(2, 'l'), (8, 'L'), (20, 'y')], cap='Your side of the 12 cm topper, on your own mattress', t=dict(
 o=('The Right Support on Each Side', 'One bed, two weights. The Medium side and the Firm side each **carry the person they were made for**, so nobody has to give way.', 'Medium 49–83 kg · Firm 84–114 kg'),
 a=('One Surface, Two Answers', 'A shared 2 cm latex layer joins the sides into one surface. Below it, **your own seven zones** make room for your shoulder and hold your pelvis.', '6 to 12 cm of your own firmness, under a 2 cm layer'),
 s=('Both of You Lie Level', 'The heavier one no longer sinks and the lighter one no longer lies on top. Each **spine can rest in its natural line**, side by side.', 'Lay Medium and Firm left or right, as you like'),
 c=('Pressure Fitted to Your Weight', 'Too firm presses, too soft folds. With the resistance matched to you, weight spreads evenly, muscles let go and **circulation can do its work**.', 'Density 75 and 85 kg per m³'),
 k=('Air Passes Between the Sides', 'The parts lie next to each other without glue, so air moves **through the latex and between the sides**. Warmth and moisture leave more easily, for two.', 'Three separate latex parts in one cover')))
B['645573429'] = dict(name='Ambient Topper', stack=[(5, 'l'), (20, 'y')], cap='The 7 cm topper on your own mattress', t=dict(
 o=('A Little More Support', 'A slim layer of natural latex helps your bed **push back a little more evenly**. One balanced Medium firmness; the higher topper supports more.', 'Medium · 5 or 7 cm'),
 a=('Seven Zones in a Slim Layer', 'Channels of different widths create **seven comfort zones**, so the surface answers shoulder, waist and hip differently.', '3 or 5 cm of latex, plus a 2 cm cover'),
 s=('Closer to a Level Line', 'The latex rises under the waist and yields under the shoulder, which helps your **spine rest nearer its natural line** on a mattress that is even and stable.', 'A fine adjustment, not a new mattress'),
 c=('A Softer Meeting Point', 'Hard spots are smoothed over and your weight is shared more evenly. Muscles relax and **your circulation is left free**.', '100% natural latex, elastic at once'),
 k=('Air Channels Beneath You', 'Air moves through the channels between you and your mattress, so **warmth and moisture can leave**.', 'Cotton and aloe cover, washable')))
def pil(name, cap, crop, o, a, s, c, k, baby=0, img='own'): return dict(name=name, stack=[(18, 'y')], pillow=1, crop=crop, cap=cap, baby=baby, img=None if crop else img, t=dict(o=o, a=a, s=s, c=c, k=k))
B['645868022'] = pil('Classic', 'Head, neck and pillow. An illustration', 1,
 ('The Head Is Carried', 'Your head weighs around 4.5 to 5.5 kg. Fourteen centimetres of elastic latex **hold it up all night**, so the neck does not have to.', '14 cm high · Medium or Firm'),
 ('Your Head Makes the Shape', 'The pillow is flat and you are not. The latex gives where the head rests and **rises into the hollow of the neck**, whichever way you turn.', 'One solid piece of natural latex'),
 ('The Neck Continues the Spine', 'On your side the pillow fills the space between shoulder and head. When head and back are level, **the neck keeps its natural line**.', 'Full height for side sleepers and broader shoulders'),
 ('No Tight Spot at the Neck', 'Weight is spread over cheek, head and neck, not on one point. The shoulder and neck muscles can let go and **blood flows freely**.', 'Springs back each time you turn'),
 ('A Fresher Side Without Turning', 'Vertical channels let **warmth and moisture leave** beneath your head, and each movement sends a little air through them.', 'Open cells and moulded channels'))
B['670336274'] = pil('BIO Anatomic', 'The neck on the wave, the head in the hollow', 0,
 ('Support Where the Neck Needs It', 'The raised edge of the wave **carries the neck itself**, not only the head, so its muscles can stop holding on.', 'Wave shape · Medium or Firm'),
 ('Shaped Like You', 'The neck curves away from the bed and the head does not. The wave is higher beneath the one and lower beneath the other: **anatomy moulded into latex**.', 'A raised edge for the neck, a hollow for the head'),
 ('Two Heights for One Line', 'Turn the pillow round for 12 or 10 cm and choose the edge that keeps your head level. Then **the neck continues the line of the spine**.', '12 cm broader shoulders · 10 cm slighter build'),
 ('Neck and Shoulders Let Go', 'Contact is shared along the whole curve of the neck. With no single tight spot, muscles relax and **blood flows freely** between body and head.', 'The wave keeps its form all night'),
 ('Air Along the Wave', 'Channels run through the latex and the hollow leaves space around the head. **Warmth and moisture have a way out**.', 'Open cells and moulded channels'))
B['670249293'] = pil('Classic Thin', 'Head and neck supported at one level', 0,
 ('Low, and Still Supportive', 'Seven centimetres of latex support the head **close to the mattress**, without pushing it forward.', '7 cm high · one balanced feel'),
 ('For Smaller Hollows', 'If you sleep on your back or front, or have a slighter build, the space to fill is small. A thin pillow **fits that space** instead of overfilling it.', 'On its own, beneath another pillow, or on top'),
 ('Not Tipped Forward', 'A pillow that is too high bends the neck. This one keeps the head low, so **the neck can follow the natural line of the back**.', 'Half the height of Classic'),
 ('A Calm Neck', 'With the head neither bent nor propped, the muscles of the neck can relax and **blood flows freely**.', 'Gives gently and springs back'),
 ('Thin and Airy', 'Air has only seven centimetres to cross. **Warmth and moisture leave easily** through the channels.', 'Open cells and moulded channels'))
B['670336950'] = pil('Classic 90 cm', 'Head, neck and pillow. An illustration', 1,
 ('Support Across a Single Bed', 'Your head is carried at the **same height from edge to edge**. Wherever you turn, the support is already there.', '90 × 40 × 14 cm'),
 ('A New Place Each Time You Turn', 'Latex takes your shape and lets it go at once, so the next position **starts from a fresh surface**, not from an old hollow.', 'One solid piece, 90 cm wide'),
 ('Level in Every Position', 'You do not slide off the end of the pillow when you change sides. **The neck keeps its line** from evening to morning.', '14 cm, full height for side sleepers'),
 ('Room for the Shoulder and the Arm', 'With width to spare, there is no need to curl up around the pillow. Shoulders open, muscles relax and **blood flows freely**.', 'Fills a 90 cm bed; two fill a super king'),
 ('A Fresh Side Within Reach', 'Move over and the latex you left **airs through its channels** while you rest beside it.', 'Open cells and moulded channels'))
B['670344884'] = pil('Classic 150 cm', 'Head, neck and pillow. An illustration', 1,
 ('One Height, Side to Side', 'Two heads or one, the whole width of the bed gives the **same steady support**, with no gap in the middle.', '150 × 40 × 14 cm'),
 ('Each Head Makes Its Own Shape', 'Latex yields only where it is pressed. Two people can share the pillow and **each keeps a hollow of their own**.', 'One solid piece, 150 cm wide'),
 ('No Edge to Fall From', 'There is no join and no end beneath you as you turn. The head stays level and **the neck keeps its natural line**.', '14 cm, full height for side sleepers'),
 ('Freedom to Turn', 'Changing position is how a sleeping body eases pressure. Here nothing stops you, so muscles relax and **blood flows freely**.', 'Fills a king-size bed of 150 cm'),
 ('Air Along the Whole Width', 'Rows of channels run from side to side, and **warmth leaves** wherever you are not lying.', 'Open cells and moulded channels'))
B['670346291'] = pil('Baby', None, 0,
 ('A Low, Gentle Support', 'From 12 months a small pillow can support the head **without lifting it high**. Six centimetres of elastic latex are enough.', '6 cm high · only from 12 months'),
 ('Sized for a Child', 'A child’s shoulders are small, so the space beneath the neck is small too. The pillow **fits that space** and springs back when your child turns.', '30 × 50 cm'),
 ('Head and Back in Line', 'Because it is so low, the head is not tipped forward and **the neck stays close to its natural line** as your child grows.', 'Low profile, flat shape'),
 ('Soft Contact, No Hard Spot', 'The latex shares the weight of a small head over its surface. Little muscles relax and **circulation is left free**.', 'One solid piece, nothing glued'),
 ('Fresh Around a Warm Head', 'The head gives off warmth and moisture all night. Channels and open cells let them **move away** instead of collecting beneath it.', 'Pillow case and latex wash at 40 °C'), baby=1)
