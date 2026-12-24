/* 25 Dec 2026, the owner's word: the fabrics stand once, as the cards to choose from. The second set of the same four fabrics moves into the place of those cards: the
   host draws the cards over it on a computer and a tablet, and on a phone, where there are no cards, it is the one set of pictures. A simple note says what the
   cover adds to the height. Counted edits on the live descriptions; run last (after weights-2.py). Ambient has it in its own build.
   Usage: node wording/covers.mjs <dir with <id>.desc.html> */
import fs from 'node:fs';
import { coverNote } from './cover-note.mjs';
const dir = process.argv[2];
const one = (t, re, to, what, n = 1) => { const c = (t.match(re) || []).length; if (c !== n) throw new Error(`${what}: ${c} places, expected ${n}`); return t.replace(re, to); };
const GRID = /<div class="dd-g dd-cov dd-n4">(?:<figure class="dd-cv">(?:(?!<\/figure>)[\s\S])*<\/figure>){4}<\/div>/g;
const HINT = '<p class="pk-hint">Choose your cover in the COVERS selector beside this text.</p></div>';
const HINT_IN = HINT.replace('</div>', '');
/* the grid out of its old place and into the choice; the note in the place given */
const move = (t, note, at) => { const g = t.match(GRID); if (!g || g.length !== 1) throw new Error('grid'); t = t.replace(g[0], at ? '' : note); if (t.split(HINT).length !== 2) throw new Error('hint'); return t.replace(HINT, () => HINT_IN + g[0] + '</div>' + (at === 'after' ? note : '')); };
const J = {
  831592302: (t) => one(move(t, '', 'none'), /<p class="dd-lead">All covers add approximately 2 cm to the total mattress height \(1 cm top \+ 1 cm bottom\)\. /g, coverNote({ line: '#4F6B0F', cover: '#DDD6C4', core: '#FBF6E6', paper: '#FEFEF6', ink: '#34342D' }) + '<p class="dd-lead">', 'lead'),
  644897086: (t) => move(t, coverNote({ line: '#154963', cover: '#CBE1F0', core: '#FBF6E6', paper: '#F6FBFE', ink: '#154963' }), 'after'),
  644846882: (t) => { t = move(t, coverNote({ line: '#543620', cover: '#D8CFC0', core: '#FBF6E6', paper: '#F7F7F7', ink: '#543620', example: 'So an 18 cm core makes a 20 cm mattress.' }));
    return one(t, /(<details class="dd-m" id="bp-q-8-[0-3]"><summary>[^<]*<\/summary><section><div class="dd-m__b">)<figure class="oc-f oc-ph"><img [^>]*><\/figure>/g, '$1', 'fabric pictures in the fold', 4); },
  775209252: (t) => one(t, /<details class="dd-m" id="bdp-p-covers-care">/g, coverNote({ line: '#5E6A1E', cover: '#DDD6C4', core: '#FBF6E6', paper: '#FCFAF8', ink: '#34342D', head: 'Every cover adds about 2\u00a0cm to the part it holds.' }) + '$&', 'care'),
  775209253: (t) => one(t, /<details class="dd-m" id="bdp-q-5-3">/g, coverNote({ line: '#154963', cover: '#CBE1F0', core: '#FBF6E6', paper: '#F6FBFE', ink: '#154963', head: 'Every cover adds about 2\u00a0cm to the part it holds.' }) + '$&', 'lift')
};
for (const [id, f] of Object.entries(J)) { const p = `${dir}/${id}.desc.html`, t = fs.readFileSync(p, 'utf8'), n = f(t); fs.writeFileSync(p, n); console.log(id, t.length, '->', n.length); }
