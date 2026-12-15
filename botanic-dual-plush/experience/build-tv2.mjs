/* Revision 17: builds the approved Experience TV (src/tv2) for both models.
   From each model's working bundle it keeps the start (configuration, the firmness rule, the selection rules) and the host (the Ecwid
   binding: options, price, bag, checkout, the Standard Module's live layer); the television itself is replaced by src/tv2/engine.js.
   The old television stays only as the Standard Module's drawing kit, in a separate file that is loaded when the Standard view is
   opened (owner, 12 Dec: "hide it from loading until it is called, so it does not weigh on the loading").
   Usage: node build-tv2.mjs   ->  dist/tv2/<model>-tv-<hash>.js and dist/tv2/<model>-std-<hash>.js, dist/tv2/manifest.json */
import fs from 'fs';
import crypto from 'crypto';
import path from 'path';
import { buildContent } from './src/tv2/content.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const P = (...a) => path.join(HERE, ...a);
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const h20 = (b) => sha(b).slice(0, 20);

const MODELS = {
  dp: { src: 'dist/botanic-dual-plush-tv-536fedbc7c2bc4ebaf00.js', srcSha: null, prefix: 'botanic-dual-plush', theme: { name: 'Botanic', model: 'Dual Plush', sub: 'Organic latex mattress + topper' } },
  bo: { src: 'dist/original/botanic-tv-8008c86e63a9bbbd1d58.js', srcSha: null, prefix: 'botanic', theme: { name: 'Botanic', model: 'Original', sub: 'Organic Dunlop Latex Mattress' } },
};
const KEEP = ['product', 'sizes', 'depths', 'covers', 'mixes', 'finishes', 'firmness', 'specialist', 'why', 'depthSub', 'coverSub', 'coverFacts', 'rangeNote', 'finishNote', 'videos', 'gallery', 'photo', 'photoW', 'photoH', 'dpDepths', 'reviewFacts', 'terms'];

const css = fs.readFileSync(P('src/tv2/tv.css'), 'utf8');
const engine = fs.readFileSync(P('src/tv2/engine.js'), 'utf8');
const fin = JSON.parse(fs.readFileSync(P('src/finish.svgs.json'), 'utf8'));
const logo = 'data:image/webp;base64,' + fs.readFileSync(P('src/tv2/logo.webp')).toString('base64');
const explore = (m) => JSON.parse(fs.readFileSync(P('source/explore/explore-' + m + '.json'), 'utf8'));
const imgmap = JSON.parse(fs.readFileSync(P('source/explore/imgmap.json'), 'utf8'));
const extra = fs.existsSync(P('source/explore/extra-images.json')) ? JSON.parse(fs.readFileSync(P('source/explore/extra-images.json'), 'utf8')) : {};

fs.mkdirSync(P('dist/tv2'), { recursive: true });
for (const f of fs.readdirSync(P('dist/tv2'))) if (/-(tv|std)-[0-9a-f]{20}\.js$/.test(f)) fs.unlinkSync(P('dist/tv2', f));   // one build at a time
const manifest = {};
for (const [m, cfg] of Object.entries(MODELS)) {
  const srcBuf = fs.readFileSync(P(cfg.src)); const src = srcBuf.toString('utf8');
  const L = src.split('\n');
  const find = (re, from = 0) => { for (let i = from; i < L.length; i++) if (re.test(L[i])) return i; throw new Error(m + ': not found ' + re); };
  const iCss = find(/^  var CSS = /), iMarkup = find(/^  var MARKUP = /), iData = find(/^  var DATA = /);
  const iEng = find(/^  window\.__DDTVX_TV = function \(R, H\) \{$/), iEnd = find(/^\}\)\(\);$/, iEng) - 1;
  if (L[iEnd] !== '  };') throw new Error(m + ': engine end');
  const D = JSON.parse(JSON.parse(L[iData].replace(/^  var DATA = /, '').replace(/;$/, '')));
  const slim = {}; for (const k of KEEP) if (D[k] !== undefined) slim[k] = D[k];
  const C = buildContent(m, explore(m), imgmap[m], D, extra[m] || {});

  /* 1. the Standard Module's drawing kit (the old television, run inertly by the new one when the Standard view is opened) */
  const stdBody = [
    '/* ' + cfg.theme.name + ' ' + cfg.theme.model + ': the Standard Module\'s drawing kit (build-tv2.mjs, from ' + path.basename(cfg.src) + ' sha256 ' + sha(srcBuf).slice(0, 16) + ').',
    '   Loaded only when the Standard view is opened; it draws the approved drawings and pickers of the Standard Module. It never shows itself. */',
    '(function () {',
    '  if (window.__DDTVX_STD_LOADED) return; window.__DDTVX_STD_LOADED = 1;',
    ...L.slice(iCss, iMarkup + 1), L[iData],
    '  var make = function (R, H) {',
    ...L.slice(iEng + 1, iEnd + 1),
    '  if (window.__ddtvStdReady) window.__ddtvStdReady(make);',
    '})();', ''].join('\n');
  const stdName = cfg.prefix + '-std-' + h20(stdBody) + '.js';
  fs.writeFileSync(P('dist/tv2', stdName), stdBody);

  /* 2. the television */
  const eng = engine
    .replace('__MODEL__', JSON.stringify(m)).replace('__CSS__', JSON.stringify(css)).replace('__CONTENT__', JSON.stringify(C))
    .replace('__FIN__', JSON.stringify(m === 'dp' ? fin : {})).replace('__LOGO__', JSON.stringify(logo)).replace('__THEME__', JSON.stringify(cfg.theme))
    .replace('__DATA__', JSON.stringify(JSON.stringify(slim)));
  if (/__(MODEL|CSS|CONTENT|FIN|LOGO|THEME|DATA)__/.test(eng.replace(/'__BASE__'/g, ''))) throw new Error(m + ': placeholder left');
  const engLines = eng.trimEnd().split('\n').map((x) => '  ' + x);
  engLines[engLines.length - 1] = '  };';
  let host = L.slice(iEnd + 1).join('\n');
  const patch = (from, to) => { if (!host.includes(from)) throw new Error(m + ': host patch ' + from.slice(0, 60)); host = host.replace(from, to); };
  patch('classic: classic, after: push,', 'classic: classic, after: push, stdReady: function () { try { stdLive(true); } catch (e) { /* the drawings are an extra */ } },');
  patch("    var top = stdTop(); if (!top || !A || !A.art || !A.pick) return;", "    if (!doc.documentElement.classList.contains('ddtv-classic')) return;   /* Revision 17: the Standard Module's live layer works only while it is open */\n    var top = stdTop(); if (!top || !A || !A.art || !A.pick) return;");
  /* the Standard Module's films (in the shop's description, folded under the television) wait until the Standard view is opened */
  patch('  function classic() {', `  /* Revision 17: while the television is shown, the films of the folded description do not download; the Standard view wakes them */
  function ddHush() {
    if (doc.documentElement.classList.contains('ddtv-classic')) return;
    var v = doc.querySelectorAll('.product-details__description video'), i, j, s;
    for (i = 0; i < v.length; i++) {
      if (v[i].__ddh) continue; v[i].__ddh = 1;
      try { v[i].pause(); } catch (e) { /* not playing */ }
      if (v[i].hasAttribute('autoplay')) { v[i].setAttribute('data-ddtv-autoplay', ''); v[i].removeAttribute('autoplay'); }
      if (v[i].getAttribute('src')) { v[i].setAttribute('data-ddtv-src', v[i].getAttribute('src')); v[i].removeAttribute('src'); }
      s = v[i].querySelectorAll('source[src]'); for (j = 0; j < s.length; j++) { s[j].setAttribute('data-ddtv-src', s[j].getAttribute('src')); s[j].removeAttribute('src'); }
      v[i].setAttribute('preload', 'none'); try { v[i].load(); } catch (e) { /* nothing to stop */ }
    }
  }
  function ddWake() {
    var v = doc.querySelectorAll('.product-details__description video'), i, j, s;
    for (i = 0; i < v.length; i++) {
      if (!v[i].__ddh) continue; v[i].__ddh = 0;
      s = v[i].querySelectorAll('source[data-ddtv-src]'); for (j = 0; j < s.length; j++) s[j].setAttribute('src', s[j].getAttribute('data-ddtv-src'));
      if (v[i].getAttribute('data-ddtv-src')) v[i].setAttribute('src', v[i].getAttribute('data-ddtv-src'));
      v[i].setAttribute('preload', 'metadata');
      if (v[i].hasAttribute('data-ddtv-autoplay')) { v[i].setAttribute('autoplay', ''); v[i].muted = true; }
      try { v[i].load(); if (v[i].autoplay) { var pr = v[i].play(); if (pr && pr.catch) pr.catch(function () {}); } } catch (e) { /* the film stays still */ }
    }
  }
  function classic() {
    try { setTimeout(ddWake, 0); } catch (e) { /* the films are an extra */ }`);
  patch("  function tvOn() {\n", "  function tvOn() {\n    try { setTimeout(ddHush, 0); } catch (e) { /* the films are an extra */ }\n");
  host = host.replace(/(  function schedule\(\) \{ if \(pending\) return; pending = setTimeout\(function \(\) \{ pending = null; )/, '$1try { ddHush(); } catch (e) { /* the films are an extra */ } ');
  if (!/pending = null; try \{ ddHush/.test(host)) throw new Error(m + ': schedule patch');
  const head = L.slice(0, iCss).join('\n')
    .replace(/^\/\*[\s\S]*?\*\/\n/, '/* ' + cfg.theme.name + ' ' + cfg.theme.model + ' Experience TV, Revision 17: the design approved on 12 Dec 2026 (build-tv2.mjs; host from ' + path.basename(cfg.src) + ').\n   Ecwid stays the executor: options, price, bag and checkout are the shop\'s own. The Standard Module\'s drawing kit loads only when it is opened.\n   Starts only on the listed products, never on phones. ?ddtv=off switches it off. */\n')
    .replace(/logosUrl: /, 'stdUrl: base + ' + JSON.stringify(stdName) + ', logosUrl: ');
  if (!/stdUrl/.test(head)) throw new Error(m + ': config');
  const tv = [head, ...L.slice(iData + 1, iEng), ...engLines, host].join('\n');
  const tvName = cfg.prefix + '-tv-' + h20(tv) + '.js';
  fs.writeFileSync(P('dist/tv2', tvName), tv);
  manifest[m] = { tv: tvName, tvBytes: Buffer.byteLength(tv), std: stdName, stdBytes: Buffer.byteLength(stdBody), from: cfg.src, fromSha256: sha(srcBuf),
    groups: Object.keys(C.groups).length, subs: Object.values(C.groups).reduce((a, g) => a + g.subs.length, 0), gallery: C.gallery.length };
  console.log(m, manifest[m]);
}
fs.writeFileSync(P('dist/tv2/manifest.json'), JSON.stringify(manifest, null, 1) + '\n');
