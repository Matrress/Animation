#!/usr/bin/env node
/* Revision 19.5 (Botanic Dual Plush only): the release kit for the exploded view (nothing is published by this script).
   It writes v3/release/botanic-dual-plush-r195/ with
     code/            the new television file and the pictures it names that are not on the media host yet (the layers picture and its thumbnail)
     2-LIVE-775209252-product-description.html
                      the live description of Revision 19.4 (v3/release/botanic-dual-plush/2-LIVE-...) with exactly three changes:
                      (1) the pointer names the new television file, (2) one block "How Is Dual Plush Built?" at the start of Why Dual Plush?
                      (the Classic View of the same exploded view: picture, six numbered layers, two group names, five chips), with its CSS appended to the
                      description's last style, (3) the carousel gets the picture as its 13th slide (count, dot and caption follow)
     ROLLBACK-775209252-product-description.html
                      Revision 19.4's description, byte for byte (the owner's live description before this release)
     release-manifest.json  sizes and sha256 of everything
   The block is made from src/layers-r195.mjs, the same words the Interactive View reads. Its interaction is CSS only (the phones' Classic View has no script of
   its own): hover, focus or a tap on a layer, its number or its entry lights all three, with :has(). No hash link, no input, no script. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { LAYERS, PICTURE } from '../src/layers-r195.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), V3 = path.join(HERE, '..');
const KEY = 'botanic-dual-plush', LIVE = '775209252';
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const man = JSON.parse(fs.readFileSync(path.join(V3, 'dist/manifest.json'), 'utf8')).models[KEY];
const prev = fs.readFileSync(path.join(V3, 'release', KEY, `2-LIVE-${LIVE}-product-description.html`), 'utf8');   /* Revision 19.4, the live description */
const C = JSON.parse(fs.readFileSync(path.join(V3, 'dist', `${KEY}-c.json`), 'utf8'));
const stage = C.studies[7]; if (!stage || !stage.layers) throw new Error('the compiled content has no exploded view as study 08');
const img = stage.fig.src.replace('__BASE__', ''), MEDIA = 'https://media.divinedunlop.com/ddtv/';
if (!/^v3-layers-[0-9a-f]{20}\.webp$/.test(img)) throw new Error('unexpected picture name ' + img);

const esc = (s) => String(s).replace(/&(?!\s)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');   /* "Breathable & Durable": Ecwid stores "& " as it is */
const rich = (s) => esc(s).replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>');
const pct = (n, d) => (Math.round((n / d) * 10000) / 100) + '%';

/* ---------- the block ---------- */
const H = PICTURE.h, W = PICTURE.w;
const items = LAYERS.items;
let blk = '<div class="bdp-row dd-lay" id="bdp-p-why-layers"><div class="bdp-tx"><p class="bdp-k">' + esc(LAYERS.kicker.replace(/\s*\/\s*\d+$/, '').replace(/^A CLOSER LOOK$/, 'A Closer Look')) + '</p><h3>' + esc(LAYERS.title) + '</h3><p class="bdp-sl">' + esc(LAYERS.sub) + '</p></div>';
blk += '<div class="lay-wrap"><figure class="lay-fig" aria-label="' + esc(LAYERS.pill) + '"><div class="lay-box"><img src="' + MEDIA + img + '" alt="' + esc(LAYERS.alt) + '" width="' + W + '" height="' + H + '" loading="lazy" decoding="async" draggable="false">';
items.forEach((it, i) => { blk += '<span class="lay-b lay-b' + (i + 1) + '" tabindex="-1" style="top:' + pct(it.y0, H) + ';height:' + pct(it.y1 - it.y0, H) + '"></span>'; });
LAYERS.groups.forEach((g) => {
  const a = items[g.from - 1], z = items[g.to - 1];
  blk += '<span class="lay-g" style="top:' + pct(a.y0 + 4, H) + ';height:' + pct(z.y1 - a.y0 - 8, H) + '"><span class="lay-gl">' + esc(g.label) + '</span></span>';
});
items.forEach((it, i) => { blk += '<span class="lay-p lay-p' + (i + 1) + '" tabindex="-1" style="top:' + pct((it.y0 + it.y1) / 2, H) + '">' + esc(it.num) + '</span>'; });
blk += '</div></figure><ol class="lay-ol">';
items.forEach((it) => { blk += '<li tabindex="0"><span class="lay-n">' + esc(it.num) + '</span><p class="lay-t">' + esc(it.h) + '</p><p class="lay-d">' + rich(it.b) + '</p></li>'; });
blk += '</ol></div><ul class="lay-chips">' + LAYERS.chips.map((c) => '<li>' + esc(c) + '</li>').join('') + '</ul></div>';

/* ---------- the CSS (the description's own palette and its container query unit) ---------- */
const P = '#bdp-top.dd-std ';
const lit = (n) => ':has(.lay-b' + n + ':hover,.lay-b' + n + ':focus,.lay-p' + n + ':hover,.lay-p' + n + ':focus,.lay-ol>li:nth-child(' + n + '):hover,.lay-ol>li:nth-child(' + n + '):focus,.lay-ol>li:nth-child(' + n + '):focus-within)';
let css = '\n/* Revision 19.5: How Is Dual Plush Built? (the exploded view; layers, numbers and entries light together, CSS only) */\n' +
  P + '.dd-lay .lay-wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:start}\n' +
  '@container dd (min-width:620px){' + P + '.dd-lay .lay-wrap{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:22px}}\n' +
  P + '.dd-lay .lay-fig{margin:0;padding:0 0 0 60px;background:transparent}\n' +
  P + '.dd-lay .lay-box{position:relative;aspect-ratio:' + W + '/' + H + ';container:lb / inline-size}\n' +
  P + '.dd-lay .lay-box>img{display:block;width:100%;height:100%;max-width:none;border-radius:0}\n' +
  P + '.dd-lay .lay-b{position:absolute;left:1%;width:98%;border-radius:10px;outline:0;cursor:pointer;transition:background .15s,box-shadow .15s}\n' +
  P + '.dd-lay .lay-p{position:absolute;left:-34px;width:28px;height:28px;margin-top:-14px;border-radius:50%;background:var(--coffee);font-size:12px;font-weight:700;line-height:28px;text-align:center;color:#FFFEF7!important;outline:0;cursor:pointer;transition:background .15s,box-shadow .15s}\n' +
  P + '.dd-lay .lay-p::after{content:"";position:absolute;left:100%;top:50%;width:14px;border-top:2px dotted var(--line)}\n' +
  P + '.dd-lay .lay-g{position:absolute;left:-60px;width:20px;pointer-events:none}\n' +
  P + '.dd-lay .lay-g::before{content:"";position:absolute;left:16px;top:0;bottom:0;width:4px;border-radius:2px;background:var(--line)}\n' +
  P + '.dd-lay .lay-gl{position:absolute;left:0;top:0;bottom:0;width:14px;display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;transform:rotate(180deg);font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;color:var(--olive)}\n' +
  P + '.dd-lay .lay-ol{list-style:none;margin:0;padding:0;display:grid;gap:4px}\n' +
  P + '.dd-lay .lay-ol>li{display:grid;grid-template-columns:34px minmax(0,1fr);column-gap:6px;margin:0;padding:9px 10px;border-radius:10px;border-bottom:1px solid var(--line);outline:0;cursor:default;transition:background .15s}\n' +
  P + '.dd-lay .lay-ol>li:focus-visible{box-shadow:0 0 0 2px var(--coffee)}\n' +
  P + '.dd-lay .lay-n{grid-row:1/3;font-size:15px;font-weight:700;color:var(--ol2)}\n' +
  P + '.dd-lay .lay-t{margin:0!important;font-size:16px;font-weight:700;line-height:1.3;color:var(--deep)!important}\n' +
  P + '.dd-lay .lay-d{margin:2px 0 0!important;font-size:14.5px;line-height:1.45;color:var(--mute)!important}\n' +
  P + '.dd-lay .lay-chips{list-style:none;margin:2px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}\n' +
  P + '.dd-lay .lay-chips>li{margin:0;padding:7px 11px;border-radius:8px;background:var(--latte);font-size:11px;font-weight:700;letter-spacing:.08em;line-height:1.3;text-transform:uppercase;color:var(--deep)!important}\n' +
  '@container lb (max-width:380px){' + P + '.dd-lay .lay-gl{font-size:9px;letter-spacing:.03em}' + P + '.dd-lay .lay-p{left:-32px;width:24px;height:24px;margin-top:-12px;font-size:11px;line-height:24px}' + P + '.dd-lay .lay-g{left:-60px}}\n';
for (let n = 1; n <= items.length; n++) {
  const L = P + '.dd-lay' + lit(n);
  css += L + ' .lay-b' + n + '{background:rgba(56,54,38,.09);box-shadow:inset 0 0 0 2px var(--coffee)}\n' +
    L + ' .lay-p' + n + '{background:var(--ol);box-shadow:0 0 0 3px var(--paper),0 0 0 5px var(--ol)}\n' +
    L + ' .lay-ol>li:nth-child(' + n + '){background:var(--latte)}\n';
}

/* ---------- the carousel's 13th slide ---------- */
const alt = LAYERS.alt;
const slide = '<div class="dd-gal__s"><details class="dd-lbx"><summary aria-label="Enlarge: ' + esc(alt) + '"><img src="' + MEDIA + img + '" alt="' + esc(alt) + '" width="' + W + '" height="' + H + '" loading="lazy" decoding="async" draggable="false"><span class="dd-lbx__x" aria-hidden="true">Close ×</span></summary><section></section></details></div>';

/* ---------- the three changes ---------- */
function once(s, find, rep, what) { const n = s.split(find).length - 1; if (n !== 1) throw new Error(what + ': expected one place, found ' + n); return s.replace(find, () => rep); }
const oldTv = prev.match(/botanic-dual-plush-tv-r19-[0-9a-f]{20}\.js/)[0];
if (prev.split(oldTv).length - 1 !== 1) throw new Error('the pointer does not name the television file exactly once');
let neu = prev.replace(oldTv, man.file);
neu = once(neu, '<div class="bdp-row" id="bdp-p-why-between">', blk + '<div class="bdp-row" id="bdp-p-why-between">', 'the start of Why Dual Plush?');
const iEnd = neu.lastIndexOf('</style>'); if (iEnd < 0) throw new Error('no style');
neu = neu.slice(0, iEnd) + css + neu.slice(iEnd);
neu = once(neu, '</div></div><div class="dd-gal__d" aria-hidden="true">', '</div>' + slide + '</div><div class="dd-gal__d" aria-hidden="true">', 'the end of the carousel');
neu = once(neu, '<span class="dd-gal__dot"></span></div><figcaption class="dd-gal__h">12 pictures', '<span class="dd-gal__dot"></span><span class="dd-gal__dot"></span></div><figcaption class="dd-gal__h">13 pictures', 'the carousel caption');
neu = once(neu, '<strong>12</strong> pictures', '<strong>13</strong> pictures', 'the carousel badge');

/* ---------- the kit ---------- */
const OUT = path.join(V3, 'release', KEY + '-r195'), code = path.join(OUT, 'code');
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(code, { recursive: true });
const tv = fs.readFileSync(path.join(V3, 'dist', man.file)); fs.writeFileSync(path.join(code, man.file), tv);
const thumb = stage && C.gallery[12].thumb.replace('__BASE__', '');
[img, thumb].forEach((f) => fs.copyFileSync(path.join(V3, 'dist', f), path.join(code, f)));
fs.writeFileSync(path.join(OUT, `2-LIVE-${LIVE}-product-description.html`), neu);
fs.writeFileSync(path.join(OUT, `ROLLBACK-${LIVE}-product-description.html`), prev);
const rel = {
  revision: '19.5', built: new Date().toISOString(), product: LIVE, tv: man.file, tvBytes: tv.length, tvSha256: sha(tv), replaces: oldTv,
  newPictures: [img, thumb].map((f) => ({ file: f, bytes: fs.statSync(path.join(code, f)).size, sha256: sha(fs.readFileSync(path.join(code, f))) })),
  description: { live: { bytes: Buffer.byteLength(neu), characters: neu.length, sha256: sha(neu) }, rollback: { bytes: Buffer.byteLength(prev), characters: prev.length, sha256: sha(prev) } },
  added: { block: blk.length, css: css.length, slide: slide.length }
};
fs.writeFileSync(path.join(OUT, 'release-manifest.json'), JSON.stringify(rel, null, 1));
console.log(`${KEY}: ${man.file}; description ${prev.length} -> ${neu.length} characters (block ${blk.length}, css ${css.length}, slide ${slide.length}); pictures ${img}, ${thumb}`);
console.log('sha256 live ' + rel.description.live.sha256 + '\nsha256 rollback ' + rel.description.rollback.sha256);
