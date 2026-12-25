/* The working preview of the module in the look of every model. Run: node certificates/build-preview.mjs -> certificates/preview/index.html (Chillax beside it) */
import fs from 'node:fs'; import { SKINS, css } from './src/skins.mjs';
const rd = (f) => fs.readFileSync(new URL(f, import.meta.url), 'utf8'), D = JSON.parse(rd('./data/records.json'));
const html = `<!DOCTYPE html><html lang="bg"><head><meta charset="utf-8"><title>Сертификати: работещ преглед</title><meta name="claude:search" content="Working preview of a quality and certificates module for latex mattresses. Pick a model to see the same information in its own colours, open three levels of detail, and mark records as confirmed to see what a customer would see."><meta name="viewport" content="width=device-width,initial-scale=1"><style>
${[300, 400, 500, 600].map((w) => `@font-face{font-family:Chillax;font-weight:${w};src:url(chillax-${w}.woff2) format('woff2');font-display:swap}`).join('')}
:root{color-scheme:light}*{box-sizing:border-box;min-width:0}body{margin:0;background:#fff;color:#1d3344;font:16px/1.5 Chillax,system-ui,sans-serif;overflow-x:clip}
.own{max-width:1240px;margin:auto;padding:22px 16px 14px}.own h1{font-size:clamp(24px,4vw,34px);font-weight:600;line-height:1.1;margin:0 0 6px}.own p{margin:0;max-width:75ch}
.row{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.row button{font:inherit;min-height:44px;padding:8px 15px;border-radius:10px;border:1.5px solid #c9d8e2;background:#fff;color:inherit;cursor:pointer}.row [aria-pressed=true]{background:#1d3344;color:#fff;border-color:#1d3344}
#m{max-width:1240px;margin:auto;padding:0 16px 24px}#o{max-width:1240px;margin:auto;padding:0 16px 40px}#o fieldset{border:1.5px solid #c9d8e2;border-radius:14px;padding:14px 18px;margin:0}#o legend{font-weight:600;padding:0 8px}#o label{display:inline-flex;gap:8px;align-items:center;margin:4px 18px 4px 0;min-height:32px}#o input{width:20px;height:20px}
${rd('./src/module.css')}</style></head><body>
<div class="own"><h1>Едно качество, а всеки матрак в своите дрехи</h1><p>Избери модел: информацията остава същата, видът идва от модела. Нито един оригинален документ още не е прегледан, затова всичко чака със статус „Pending Verification“ и клиентът не го вижда.</p>
<div class="row" id="models" role="group" aria-label="Модел"></div><div class="row" id="who" role="group" aria-label="Изглед"><button data-w="1">Твоят изглед</button><button data-w="0">Какво вижда клиентът</button></div></div>
<main id="m"><section class="cert" id="c"></section></main>
<div id="o"><fieldset><legend>Пробвай: отбележи кое е потвърдено</legend><div id="chk"></div></fieldset></div>
<script>{${rd('./src/module.js')}
const D=${JSON.stringify(D)},K=${JSON.stringify(Object.fromEntries(Object.keys(SKINS).map((k) => [k, css(k)])))},$=(i)=>document.getElementById(i);
let S={q:'quick',id:'',m:'Partners',w:1};
const draw=()=>{$('c').style.cssText=K[S.m];$('c').innerHTML=certModule(D,S,(r)=>S.w||r.status==='verified',S.w);$('models').innerHTML=Object.keys(K).map((k)=>'<button aria-pressed="'+(k===S.m)+'" data-m="'+k+'">'+k+'</button>').join('');document.querySelectorAll('[data-w]').forEach((b)=>b.setAttribute('aria-pressed',+b.dataset.w===S.w))};
$('chk').innerHTML=D.records.map((r)=>'<label><input type="checkbox" id="k-'+r.id+'" data-k="'+r.id+'">'+certEsc(r.name)+'</label>').join('');
document.addEventListener('click',(e)=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.m)S.m=d.m;else if(d.w)S.w=+d.w;else if(d.c)S.q=d.c;else if(d.r){S.q='deep';S.id=d.r}else return;draw()});
$('chk').addEventListener('change',(e)=>{D.records.find((r)=>r.id===e.target.dataset.k).status=e.target.checked?'verified':'pending';draw()});draw()}</script></body></html>`;
fs.writeFileSync(new URL('./preview/index.html', import.meta.url), html); console.log('preview', html.length);
