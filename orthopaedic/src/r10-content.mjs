/* Orthopaedic Coconut Coir, Revision 10 (21 Dec 2026): the depth selection.
   The owner's picture "Choose Your Orthopaedic Mattress Height" (source/r10/depth-height-master.jpg) is the selection itself: its three
   cutaways (17, 20, 25 cm) become the three buttons of the DEPTH choice in the Interactive View (Select & Buy, step 2) and in the Classic View.
   The drawings are the files depth-17 / depth-20 / depth-25 (tools/r10-depth-media.py); every word of the picture is live text here, exactly as
   the owner wrote it (title, core + cover, layers, note), so the buttons read well at their size, a screen reader reads them, and the words can be
   translated. Nothing here sets a price or an option: a press goes to the same pick as before (the shop's own DEPTH select).

   Layers, top to bottom, as the owner's picture lists them. They add up to the core of the picture: 4 + 5 + 6 = 15, 4 + 5 + 9 = 18,
   4 + 5 + 3 + 3 + 8 = 23 cm, plus approximately 2 cm of cover (17, 20 and 25 cm in all). */

const DEPTH_PICK = {
  17: { pic: 'depth-17', name: '17 cm Mattress', core: '15 cm core + approx. 2 cm cover',
    layers: ['4 cm Surface Latex Foam', '5 cm Coconut Coir', '6 cm Safe Latex Foam'], note: 'Lower profile. Clear orthopaedic structure.' },
  20: { pic: 'depth-20', name: '20 cm Mattress', core: '18 cm core + approx. 2 cm cover',
    layers: ['4 cm Surface Latex Foam', '5 cm Coconut Coir', '9 cm Safe Latex Foam'], note: 'More depth underneath the same upper support logic.' },
  25: { pic: 'depth-25', name: '25 cm Mattress', core: '23 cm core + approx. 2 cm cover',
    layers: ['4 cm Surface Latex Foam', '5 cm Coconut Coir', '3 cm Intermediate Latex Foam', '3 cm Additional Coconut Coir', '8 cm Safe Latex Foam'], note: 'Most advanced internal progression.' },
};

export function rev10(C) {
  const log = [];
  for (const cm of Object.keys(DEPTH_PICK)) {
    const d = C.model.depths[cm]; if (!d) throw new Error('Revision 10: the model has no depth ' + cm);
    const p = DEPTH_PICK[cm];
    /* the sum of the layers must be the core of the picture */
    const sum = p.layers.reduce((n, l) => n + +/^(\d+)\s*cm/.exec(l)[1], 0), core = +/^(\d+)\s*cm core/.exec(p.core)[1];
    if (sum !== core) throw new Error(`Revision 10: the layers of ${cm} cm add up to ${sum} cm, the core is ${core} cm`);
    if (core + 2 !== +cm) throw new Error(`Revision 10: core ${core} + 2 cm cover is not ${cm} cm`);
    Object.assign(d, { pic: p.pic, name: p.name, core: p.core, layers: p.layers.slice(), note: p.note,
      alt: `Cutaway of the ${cm} cm mattress: ${p.layers.join(', ')}` });
  }
  log.push('depth selection: 17 / 20 / 25 cm carry the owner\'s three pictures, their layers and notes (the buttons of the DEPTH choice)');
  return log;
}
