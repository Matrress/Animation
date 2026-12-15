/* Revision 19.2: the short films as the working support of the whole concept.
   Each topic film plays in every topic whose subject it shows (not only in its first one): the figure of a screen gets the film's
   film in place of its picture (Revision 19.3: playing by itself, no button; its first frame is the poster). The map is by section and button label, for both models.
   A figure that carries explanatory labels is a diagram: it is kept (the film would hide its words) and listed in the report as skipped.
   V2 origin (milk to foam) · V3 elasticity on an adjustable base · V4 the seven zones · V5 air through latex · V6 under load, recovering */
export const VIDEO_MAP = {
  V2: ['Benefits|Why Latex', 'Certifications|Certifications', 'Certifications|Three Plants in Europe', 'Quality|Certificates & Standards'],
  V3: ['Adaptation|How It Feels', 'Adaptation|Why It Matters', 'Adaptation|Support + Adaptation', 'Adaptation|Dual Plush Adaptation',
       'Comfort|Latex Behaviour', 'Support|Support + Adaptation', 'Benefits|Proven Benefits', 'What to Expect|How It Feels'],
  V4: ['Support|Synchroniser', 'Support|Dual Plush Support'],
  V5: ['Hypoallergenic|Why It Works', 'Hypoallergenic|Cleaner Sleep', 'Hypoallergenic|Hygiene and Allergies', 'Hypoallergenic|Dual Plush Care'],
  V6: ['Support|Bearing Force', 'Support|Keeps You on the Surface', 'Support|How Density Works', 'Support|How Support Feels', 'Support|Sitting and Lying', 'Support|Dunlop Latex',
       'Comfort|Keeps You on the Surface', 'Comfort|How Density Works', 'Comfort|Latex Comfort', 'What to Expect|How Support Feels']
};
/* the Overview's Adaptation and Support tabs: the film of the topic they open */
export const TAB_VIDEO = { 1: 'V3', 2: 'V4' };

export function applyVideos(topics, CLIPS, rep) {
  const key = {}; Object.entries(CLIPS).forEach(([h, c]) => { key[c.id] = h; });
  const want = {};
  Object.entries(VIDEO_MAP).forEach(([id, list]) => list.forEach((l) => { want[l] = id; }));
  rep.videos = { added: [], skipped: [], already: [] };
  topics.forEach((t) => t.qs.forEach((q) => {
    const id = want[t.title + '|' + q.label]; if (!id) return;
    const f = q.fig, name = t.title + ' / ' + q.label;
    if (!f) { rep.videos.skipped.push(name + ': no figure'); return; }
    if (f.clip || f.preview) { rep.videos.already.push(name); return; }
    if ((f.labels || []).length) { rep.videos.skipped.push(name + ': a labelled diagram is kept'); return; }
    if ((f.links || []).length) { rep.videos.skipped.push(name + ': the figure carries links'); return; }
    f.clip = key[id]; rep.videos.added.push(name + ' = ' + id);
  }));
  return key;
}
