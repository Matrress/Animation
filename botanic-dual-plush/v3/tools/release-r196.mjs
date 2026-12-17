#!/usr/bin/env node
/* Revision 19.6 (Botanic Dual Plush and Botanic Original): the release kits (nothing is published by this script).
   Dual Plush -> v3/release/botanic-dual-plush-r196/
       code/                                    the new television file (the pictures are the ones already on the media host)
       2-LIVE-775209252-product-description.html   the live description of Revision 19.5 with exactly three changes:
         (1) the pointer names the new television file;
         (2) the block "How Is Dual Plush Built?" is the four-selection picture (Topper Cover = layers 1 + 3, Latex Topper Core, Mattress Cover = layers 4 + 6,
             Latex Mattress Core), and its CSS is replaced the same way;
         (3) the Combined Comfort row shows the same picture and the same four selections in place of its old drawing;
         (4) the Classic View's link to the Interactive View, which read "Compact Module", now carries the name the television uses.
       ROLLBACK-775209252-product-description.html Revision 19.5's description, byte for byte (the live description before this release)
   Original   -> v3/release/botanic-r196/ : the television file; the description changes in ONE place only, its pointer (applied to the live description when it is published)
   The words and the bands come from src/layers-r195.mjs, the same source the Interactive View reads. The interaction is CSS only: no script, no input, no hash link. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { LAYERS, PICTURE } from '../src/layers-r195.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), V3 = path.join(HERE, '..');
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const MAN = JSON.parse(fs.readFileSync(path.join(V3, 'dist/manifest.json'), 'utf8')).models;
const MEDIA = 'https://media.divinedunlop.com/ddtv/';

/* ======================= Dual Plush ======================= */
{
  const KEY = 'botanic-dual-plush', LIVE = '775209252', man = MAN[KEY];
  const prev = fs.readFileSync(path.join(V3, 'release', KEY + '-r195', `2-LIVE-${LIVE}-product-description.html`), 'utf8');   /* Revision 19.5, the live description */
  if (sha(prev) !== 'f67f50fcc5407976ffcab3300181f5d1227f2b78c764653fb3a7a0da0641101c') throw new Error('the Revision 19.5 description is not the one that is live');
  const C = JSON.parse(fs.readFileSync(path.join(V3, 'dist', `${KEY}-c.json`), 'utf8'));
  const stage = C.studies[7]; if (!stage || !stage.layers) throw new Error('the compiled content has no exploded view as study 08');
  const img = stage.fig.src.replace('__BASE__', '');
  if (!/^v3-layers-[0-9a-f]{20}\.webp$/.test(img)) throw new Error('unexpected picture name ' + img);

  const esc = (s) => String(s).replace(/&(?!\s)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');   /* "Breathable & Durable": Ecwid stores "& " as it is */
  const rich = (s) => esc(s).replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>');
  const pct = (n, d) => (Math.round((n / d) * 10000) / 100) + '%';
  const H = PICTURE.h, W = PICTURE.w, items = LAYERS.items;

  /* the picture with its bands, group names and numbers, shared by the block and by the Combined Comfort row */
  const figure = () => {
    let f = '<figure class="lay-fig" aria-label="' + esc(LAYERS.pill) + '"><div class="lay-box"><img src="' + MEDIA + img + '" alt="' + esc(LAYERS.alt) + '" width="' + W + '" height="' + H + '" loading="lazy" decoding="async" draggable="false">';
    items.forEach((it, i) => it.bands.forEach((b) => { f += '<span class="lay-b lay-b' + (i + 1) + '" tabindex="-1" style="top:' + pct(b[0], H) + ';height:' + pct(b[1] - b[0], H) + '"></span>'; }));
    LAYERS.groups.forEach((g) => { f += '<span class="lay-g" style="top:' + pct(g.y0 + 4, H) + ';height:' + pct(g.y1 - g.y0 - 8, H) + '"><span class="lay-gl">' + esc(g.label) + '</span></span>'; });
    items.forEach((it, i) => it.bands.forEach((b, j) => { f += '<span class="lay-p lay-p' + (i + 1) + (j ? ' lay-e' : '') + '" tabindex="-1" style="top:' + pct((b[0] + b[1]) / 2, H) + '">' + esc(it.num) + '</span>'; }));   /* the number on each band of a selection; the second is its echo */
    return f + '</div></figure>';
  };
  const list = () => '<ol class="lay-ol">' + items.map((it) => '<li tabindex="0"><span class="lay-n">' + esc(it.num) + '</span><p class="lay-t">' + esc(it.h) + '</p><p class="lay-d">' + rich(it.b) + '</p></li>').join('') + '</ol>';

  /* ---------- the block (the Dual Plush Concept) ---------- */
  let blk = '<div class="bdp-row dd-lay" id="bdp-p-why-layers"><div class="bdp-tx"><p class="bdp-k">' + esc(LAYERS.concept.text) + '</p><h3>' + esc(LAYERS.title) + '</h3><p class="bdp-sl">' + esc(LAYERS.sub) + '</p></div>';
  blk += '<div class="lay-wrap">' + figure() + list() + '</div><ul class="lay-chips">' + LAYERS.chips.map((c) => '<li>' + esc(c) + '</li>').join('') + '</ul></div>';
  /* ---------- the same picture, in the Combined Comfort row (one column: the picture, then its four buttons) ---------- */
  const comp = '<div class="dd-lay dd-lay-c"><div class="lay-wrap">' + figure() + list() + '</div></div>';

  /* ---------- the CSS (the description's own palette and its container query unit) ---------- */
  const P = '#bdp-top.dd-std ';
  const lit = (n) => ':has(.lay-b' + n + ':hover,.lay-b' + n + ':focus,.lay-p' + n + ':hover,.lay-p' + n + ':focus,.lay-ol>li:nth-child(' + n + '):hover,.lay-ol>li:nth-child(' + n + '):focus,.lay-ol>li:nth-child(' + n + '):focus-within)';
  let css = '\n/* Revision 19.6: Dual Plush Concept (the exploded view as four selections: a selection lights every band that belongs to it; CSS only) */\n' +
    P + '.dd-lay .lay-wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;align-items:start}\n' +
    '@container dd (min-width:620px){' + P + '.dd-lay .lay-wrap{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:22px}}\n' +
    P + '.dd-lay-c .lay-wrap{grid-template-columns:minmax(0,1fr)!important;gap:14px;max-width:480px;margin:0 auto}\n' +
    P + '.dd-lay-c .lay-d{display:none!important}\n' +
    P + '.dd-lay-c .lay-ol>li{padding:8px 12px}\n' +
    P + '.dd-lay-c .lay-n{grid-row:auto}\n' +
    P + '.dd-lay .lay-fig{margin:0;padding:0 0 0 60px;background:transparent}\n' +
    P + '.dd-lay .lay-box{position:relative;aspect-ratio:' + W + '/' + H + ';container:lb / inline-size}\n' +
    P + '.dd-lay .lay-box>img{display:block;width:100%;height:100%;max-width:none;border-radius:0}\n' +
    P + '.dd-lay .lay-b{position:absolute;left:1%;width:98%;border-radius:10px;outline:0;cursor:pointer;transition:background .15s,box-shadow .15s}\n' +
    P + '.dd-lay .lay-p{position:absolute;left:-34px;width:28px;height:28px;margin-top:-14px;border-radius:50%;background:var(--coffee);font-size:12px;font-weight:700;line-height:28px;text-align:center;color:#FFFEF7!important;outline:0;cursor:pointer;transition:background .15s,box-shadow .15s}\n' +
    P + '.dd-lay .lay-p.lay-e{cursor:default}\n' +
    P + '.dd-lay .lay-p::after{content:"";position:absolute;left:100%;top:50%;width:14px;border-top:2px dotted var(--line)}\n' +
    P + '.dd-lay .lay-g{position:absolute;left:-60px;width:20px;pointer-events:none}\n' +
    P + '.dd-lay .lay-g::before{content:"";position:absolute;left:16px;top:0;bottom:0;width:4px;border-radius:2px;background:var(--line)}\n' +
    P + '.dd-lay .lay-gl{position:absolute;left:0;top:0;bottom:0;width:14px;display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;transform:rotate(180deg);font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;color:var(--olive)}\n' +
    P + '.dd-lay .lay-ol{list-style:none;margin:0;padding:0;display:grid;gap:4px}\n' +
    P + '.dd-lay .lay-ol>li{display:grid;grid-template-columns:34px minmax(0,1fr);column-gap:6px;margin:0;padding:10px 12px;border-radius:10px;border-bottom:1px solid var(--line);outline:0;cursor:pointer;transition:background .15s}\n' +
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

  /* ---------- the changes ---------- */
  const once = (s, find, rep, what) => { const n = s.split(find).length - 1; if (n !== 1) throw new Error(what + ': expected one place, found ' + n); return s.replace(find, () => rep); };
  const oldTv = prev.match(/botanic-dual-plush-tv-r19-[0-9a-f]{20}\.js/)[0];
  if (prev.split(oldTv).length - 1 !== 1) throw new Error('the pointer does not name the television file exactly once');
  let neu = prev.replace(oldTv, man.file);
  const iB = neu.indexOf('<div class="bdp-row dd-lay" id="bdp-p-why-layers">'), iE = neu.indexOf('<div class="bdp-row" id="bdp-p-why-between">');
  if (iB < 0 || iE < iB) throw new Error('the Revision 19.5 block is not where it was');
  neu = neu.slice(0, iB) + blk + neu.slice(iE);
  const c0 = neu.indexOf('\n/* Revision 19.5: How Is Dual Plush Built?'), c1 = neu.lastIndexOf('</style>');
  if (c0 < 0 || c1 < c0) throw new Error('the Revision 19.5 CSS is not where it was');
  neu = neu.slice(0, c0) + css + neu.slice(c1);
  neu = once(neu, '<div class="bdp-vis"><div class="bdp-art" data-dd-art="w:layers"></div></div>', '<div class="bdp-vis">' + comp + '</div>', 'the Combined Comfort row');
  /* (4) the Classic View's way to the Interactive View carries that name (it read "Compact Module"; the television calls the two views Interactive View and Classic View) */
  neu = once(neu, '<a class="bdp-cmp" href="#bdp-top-head" data-dd-compact="1">Compact Module</a>', '<a class="bdp-cmp" href="#bdp-top-head" data-dd-compact="1">Interactive View</a>', 'the link to the Interactive View');

  /* ---------- the kit ---------- */
  const OUT = path.join(V3, 'release', KEY + '-r196'), code = path.join(OUT, 'code');
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(code, { recursive: true });
  const tv = fs.readFileSync(path.join(V3, 'dist', man.file)); fs.writeFileSync(path.join(code, man.file), tv);
  fs.writeFileSync(path.join(OUT, `2-LIVE-${LIVE}-product-description.html`), neu);
  fs.writeFileSync(path.join(OUT, `ROLLBACK-${LIVE}-product-description.html`), prev);
  const rel = {
    revision: '19.6', built: new Date().toISOString(), product: LIVE, tv: man.file, tvBytes: tv.length, tvSha256: sha(tv), replaces: oldTv,
    newPictures: [],
    description: { live: { bytes: Buffer.byteLength(neu), characters: neu.length, sha256: sha(neu) }, rollback: { bytes: Buffer.byteLength(prev), characters: prev.length, sha256: sha(prev) } },
    added: { block: blk.length, compact: comp.length, css: css.length }
  };
  fs.writeFileSync(path.join(OUT, 'release-manifest.json'), JSON.stringify(rel, null, 1));
  console.log(`${KEY}: ${man.file}; description ${prev.length} -> ${neu.length} characters (block ${blk.length}, compact ${comp.length}, css ${css.length})`);
  console.log('sha256 live ' + rel.description.live.sha256 + '\nsha256 rollback ' + rel.description.rollback.sha256);
}

/* ======================= Botanic Original: the television file and its pointer only ======================= */
{
  const KEY = 'botanic', LIVE = '831592302', man = MAN[KEY];
  const OUT = path.join(V3, 'release', KEY + '-r196'), code = path.join(OUT, 'code');
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(code, { recursive: true });
  const tv = fs.readFileSync(path.join(V3, 'dist', man.file)); fs.writeFileSync(path.join(code, man.file), tv);
  const rel = { revision: '19.6', built: new Date().toISOString(), product: LIVE, tv: man.file, tvBytes: tv.length, tvSha256: sha(tv), note: 'the description changes only in its pointer (botanic-tv-r19-<sha20>.js); the live description is read when it is published, the pointer is replaced and nothing else' };
  fs.writeFileSync(path.join(OUT, 'release-manifest.json'), JSON.stringify(rel, null, 1));
  console.log(`${KEY}: ${man.file} (${tv.length} bytes)`);
}
