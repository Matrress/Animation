// Shared design kit for the Experience TV proposal screens (static, design only).
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const THEMES = {
  bo: {
    name: 'Botanic', model: 'Original', sub: 'Organic Dunlop Latex Mattress',
    // approved project values (live Original TV tokens) take precedence over the PDF samples
    read: '#FEFEF6', panel: '#FBFBED', ground: '#F3F2E2', band: '#434239', chip: '#EAE4D3', chipInk: '#2E3633',
    active: '#B2CC2E', activeInk: '#2E3633', sub2: '#2E3633', action: '#6E8601', actionHi: '#566901',
    ink: '#2E3633', ink2: '#384442', ink3: '#646155', line: '#DDD6C4', line2: '#CFC8B4', tint: '#F3F2E2', soft: '#EEF2D6',
    accentText: '#566901',
    topics: [['Discover', 'Comfort', 'Benefits', 'Support', 'Adaptation', '7-Zone'], ['Ventilation', 'Hypoallergenic', 'Certifications', 'Warranty', 'Delivery · 20 days']],
    photos: 12,
  },
  dp: {
    name: 'Botanic', model: 'Dual Plush', sub: 'Organic latex mattress + topper',
    read: '#FCFAF8', panel: '#F7F5E8', ground: '#EDEBDD', band: '#383626', chip: '#E8E4CD', chipInk: '#383626',
    active: '#CACA4A', activeInk: '#383626', sub2: '#4B4732', action: '#646245', actionHi: '#4B4732',
    ink: '#383626', ink2: '#4B4732', ink3: '#6A6650', line: '#DCD8C2', line2: '#C9C4AA', tint: '#F1EEDD', soft: '#EFEFCF',
    accentText: '#5E5C1E',
    topics: [['Why Dual Plush?', 'Discover', 'Comfort', 'Benefits', 'Support', 'Adaptation'], ['7-Zone', 'Ventilation', 'Hypoallergenic', 'Quality', 'Delivery · 20 days']],
    photos: 13,
  },
};

export function css(t, vw, vh) {
  const tab = vw < 1300;
  return `
@font-face{font-family:'Chillax';src:url('font/chillax-500.woff2') format('woff2');font-weight:500}
@font-face{font-family:'Chillax';src:url('font/chillax-600.woff2') format('woff2');font-weight:600}
@font-face{font-family:'Chillax';src:url('font/chillax-700.woff2') format('woff2');font-weight:700}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${vw}px;height:${vh}px;overflow:hidden}
body{font-family:Chillax,sans-serif;font-weight:500;color:${t.ink};background:${t.ground};-webkit-font-smoothing:antialiased;font-size:${tab ? 14 : 15}px;line-height:1.5}
.tv{position:absolute;inset:${tab ? 10 : 16}px;background:${t.read};border-radius:18px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 1px 0 ${t.line2},0 10px 40px rgba(40,40,20,.08)}
.hd{display:flex;align-items:center;gap:${tab ? 10 : 14}px;padding:${tab ? '10px 14px' : '14px 22px'};border-bottom:1px solid ${t.line}}
.hd img{width:${tab ? 30 : 36}px;height:${tab ? 30 : 36}px}
.brand{font-size:${tab ? 19 : 23}px;font-weight:700;letter-spacing:-.01em;white-space:nowrap}
.brand em{font-style:normal;font-weight:600;color:${t.accentText};margin-left:4px}
.hsub{color:${t.ink3};font-size:${tab ? 13 : 15}px;white-space:nowrap}
.hsp{flex:1}
.hb{display:inline-flex;align-items:center;gap:6px;height:${tab ? 32 : 36}px;padding:0 ${tab ? 12 : 16}px;border-radius:10px;font-weight:600;font-size:${tab ? 13 : 14}px;border:1.5px solid ${t.line2};background:#fff;color:${t.ink};white-space:nowrap}
.hb.p{background:${t.action};border-color:${t.action};color:#fff}
.hb.on{background:${t.band};border-color:${t.band};color:#fff}
.band{background:${t.band};padding:${tab ? '9px 12px' : '12px 18px'};display:grid;grid-template-columns:${tab ? 116 : 140}px 1fr;gap:${tab ? 10 : 14}px;align-items:stretch}
.bl{display:flex;flex-direction:column;justify-content:space-between;gap:6px}
.cap{font-size:${tab ? 10.5 : 11.5}px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}
.bl .cap{color:#fff;opacity:.85;padding-left:4px}
.at{height:${tab ? 32 : 34}px;border-radius:9px;border:1.5px solid rgba(255,255,255,.55);color:#fff;display:flex;align-items:center;justify-content:center;gap:6px;font-weight:600;font-size:${tab ? 13 : 14}px}
.at.on{background:${t.active};border-color:${t.active};color:${t.activeInk}}
.rows{display:flex;flex-direction:column;gap:7px}
.row{display:grid;grid-template-columns:repeat(6,1fr);gap:7px}
.tp{height:${tab ? 32 : 34}px;border-radius:9px;background:${t.chip};color:${t.chipInk};display:flex;align-items:center;justify-content:center;font-weight:600;font-size:${tab ? 13 : 14}px;white-space:nowrap;position:relative}
.tp.on{background:${t.active};color:${t.activeInk};box-shadow:inset 0 -3px 0 ${t.activeInk}}
.tp.on::before{content:'';width:6px;height:6px;border-radius:50%;background:${t.activeInk};margin-right:7px}
.tp.w2{grid-column:span 2}
.body{flex:1;display:grid;grid-template-columns:${tab ? 206 : 252}px 1fr ${tab ? 236 : 290}px;min-height:0}
.body.wide{grid-template-columns:1fr ${tab ? 236 : 290}px}
.body.full{grid-template-columns:1fr}
.lc{border-right:1px solid ${t.line};padding:${tab ? '16px 12px 12px' : '22px 16px 16px'};display:flex;flex-direction:column;background:${t.read}}
.lt{font-size:${tab ? 20 : 23}px;font-weight:700;line-height:1.15}
.ls{color:${t.ink3};font-size:${tab ? 12.5 : 13.5}px;margin:3px 0 ${tab ? 12 : 16}px}
.pb{display:flex;align-items:center;gap:${tab ? 8 : 10}px;min-height:${tab ? 44 : 50}px;padding:${tab ? '6px 8px 6px 7px' : '8px 10px 8px 8px'};border:1.5px solid ${t.line2};border-radius:11px;background:#fff;margin-bottom:${tab ? 8 : 10}px;font-weight:600;font-size:${tab ? 13 : 14}px;line-height:1.2;position:relative}
.pb .k{flex:0 0 auto;width:${tab ? 24 : 26}px;height:${tab ? 24 : 26}px;border-radius:7px;background:${t.tint};display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:${t.ink2}}
.pb .x{flex:1}
.pb .ch{flex:0 0 auto;width:18px;height:18px;opacity:.75}
.pb.on{background:${t.sub2};border-color:${t.sub2};color:#fff}
.pb.on .k{background:${t.active};color:${t.activeInk}}
.pb.on::after{content:'';position:absolute;left:-1.5px;top:9px;bottom:9px;width:4px;border-radius:0 3px 3px 0;background:${t.active}}
.pb .rd{display:block;font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${t.active};margin-top:2px}
.focus{outline:3px solid ${t.action};outline-offset:3px}
.lsp{flex:1}
.prog .cap{color:${t.ink3}}
.prog b{display:block;font-size:${tab ? 14 : 15}px;margin:2px 0 7px}
.seg{display:flex;gap:4px}.seg i{flex:1;height:4px;border-radius:2px;background:${t.line}}.seg i.on{background:${t.sub2}}.seg i.done{background:${t.action}}
.cc{padding:${tab ? '14px 18px 12px' : '18px 28px 16px'};display:flex;flex-direction:column;min-width:0;min-height:0}
.tabs{display:flex;align-items:center;gap:${tab ? 18 : 24}px;border-bottom:1px solid ${t.line};padding-bottom:0;margin-bottom:${tab ? 12 : 16}px}
.tab{font-weight:600;font-size:${tab ? 14 : 15}px;color:${t.ink3};padding:6px 0 10px;position:relative;display:flex;align-items:center;gap:7px}
.tab.on{color:${t.ink}}
.tab.on::after{content:'';position:absolute;left:0;right:0;bottom:-1px;height:3px;border-radius:2px;background:${t.action}}
.tab .dot{width:7px;height:7px;border-radius:50%;border:1.5px solid currentColor}
.tab.on .dot{background:${t.action};border-color:${t.action}}
.tsp{flex:1}
.pos{font-size:${tab ? 12 : 13}px;font-weight:600;color:${t.ink3};letter-spacing:.04em}
.pos b{color:${t.ink}}
h1{font-size:${tab ? 25 : 31}px;line-height:1.15;font-weight:700;letter-spacing:-.01em;margin-bottom:${tab ? 6 : 8}px}
h1.q{font-weight:600}
.lead{font-size:${tab ? 15 : 17}px;line-height:1.5;color:${t.ink2};max-width:62ch}
.pc{display:flex;gap:6px;margin:${tab ? '8px 0 12px' : '10px 0 14px'}}
.pc span{flex:1;height:${tab ? 34 : 36}px;border-radius:9px;border:1.5px solid ${t.line2};display:flex;align-items:center;justify-content:center;gap:6px;font-weight:600;font-size:${tab ? 12.5 : 13.5}px;background:#fff;white-space:nowrap}
.pc span i{font-style:normal;font-size:11px;font-weight:700;color:${t.ink3}}
.pc span.on{background:${t.sub2};border-color:${t.sub2};color:#fff}
.pc span.on i{color:${t.active}}
.vis{border-radius:14px;overflow:hidden;position:relative;background:${t.tint}}
.vis img{display:block;width:100%;height:100%;object-fit:cover}
.vis .lbl{position:absolute;left:10px;bottom:10px;background:rgba(255,255,255,.92);border-radius:8px;padding:5px 10px;font-size:12.5px;font-weight:600;display:flex;gap:7px;align-items:center}
.vis .ph{position:absolute;right:10px;bottom:10px;background:${t.band};color:#fff;border-radius:8px;padding:6px 11px;font-size:12.5px;font-weight:600;display:flex;gap:7px;align-items:center}
h3{font-size:${tab ? 15 : 16.5}px;font-weight:700;color:${t.accentText};margin:${tab ? '10px 0 3px' : '14px 0 4px'}}
p{font-size:${tab ? 14 : 15.5}px;line-height:1.55;color:${t.ink2}}
.facts{display:grid;gap:10px;margin-top:${tab ? 10 : 14}px}
.fact{border:1.5px solid ${t.line};border-radius:12px;padding:${tab ? '10px 12px' : '12px 14px'};background:#fff}
.fact b{display:block;font-size:${tab ? 14.5 : 16}px;color:${t.ink}}
.fact span{font-size:${tab ? 12.5 : 13.5}px;color:${t.ink3};line-height:1.4;display:block}
.csp{flex:1;min-height:6px}
.foot{display:flex;align-items:center;gap:10px;border-top:1px solid ${t.line};padding-top:${tab ? 10 : 12}px}
.fb{display:inline-flex;align-items:center;gap:6px;height:${tab ? 38 : 42}px;padding:0 ${tab ? 12 : 16}px;border-radius:10px;font-weight:600;font-size:${tab ? 13 : 14}px;border:1.5px solid ${t.line2};background:#fff;white-space:nowrap}
.fb.p{background:${t.action};border-color:${t.action};color:#fff}
.fb.q{border-style:dashed;border-color:${t.ink3}}
.fb small{font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;opacity:.75}
.fb.ghost{border-color:transparent;background:transparent;padding:0 6px}
.rc{border-left:1px solid ${t.line};background:${t.panel};padding:${tab ? '14px 12px 12px' : '18px 16px 16px'};display:flex;flex-direction:column;min-height:0}
.rc .cap{color:${t.ink3}}
.pp{border-radius:12px;background:#fff;border:1px solid ${t.line};margin:8px 0 0;height:${tab ? 96 : 120}px;display:flex;align-items:center;justify-content:center;overflow:hidden}
.pp img{max-width:92%;max-height:92%;object-fit:contain}
.vg{display:flex;align-items:center;gap:7px;font-weight:600;font-size:13px;margin:7px 2px 10px;color:${t.ink}}
.vg small{margin-left:auto;color:${t.ink3};font-weight:600}
.vg.on{color:${t.accentText}}
.opt{display:flex;align-items:center;gap:9px;border:1.5px solid ${t.line2};background:#fff;border-radius:10px;padding:${tab ? '6px 8px' : '7px 10px'};margin-bottom:${tab ? 6 : 7}px;min-height:${tab ? 42 : 48}px}
.opt .n{font-size:11px;font-weight:700;color:${t.ink3};width:18px}
.opt .t{flex:1;line-height:1.2;min-width:0}
.opt .t b{display:block;font-size:${tab ? 12.5 : 13.5}px}
.opt .t span{display:block;font-size:${tab ? 11.5 : 12.5}px;color:${t.ink3};line-height:1.25}
.opt.ok{border-color:${t.action}}
.opt.ok .t span{color:${t.ink}}
.opt.cur{border-color:${t.sub2};background:${t.sub2};color:#fff}
.opt.cur .t span,.opt.cur .n{color:rgba(255,255,255,.8)}
.opt.warn{border-color:#B7791F;background:#FFF8E8}
.opt .ic{width:18px;height:18px;flex:0 0 auto}
.opt.rel{box-shadow:0 0 0 3px ${t.soft}}
.prg{margin:4px 0 10px}
.prg .cap{display:block;margin-bottom:6px}
.price{margin-top:auto}
.price .cap{display:block}
.price b{display:block;font-size:${tab ? 24 : 28}px;font-weight:700;line-height:1.1;margin-top:2px}
.price span{font-size:12.5px;color:${t.ink3}}
.rb{display:flex;align-items:center;justify-content:center;height:${tab ? 38 : 42}px;border-radius:10px;font-weight:600;font-size:${tab ? 13 : 14}px;margin-top:8px;border:1.5px solid ${t.ink};background:#fff}
.rb.p{background:${t.action};border-color:${t.action};color:#fff}
.rb.dis{background:${t.tint};border-color:${t.line2};color:${t.ink3}}
.note{font-size:11.5px;color:${t.ink3};text-align:center;margin-top:5px}
svg.i{width:16px;height:16px;flex:0 0 auto}
svg.ic{width:18px;height:18px;flex:0 0 auto}
.tag{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${t.accentText}}
.kbd{font-size:11px;border:1px solid ${t.line2};border-radius:5px;padding:0 5px;color:${t.ink3}}
table.t{width:100%;border-collapse:separate;border-spacing:0;border:1.5px solid ${t.line};border-radius:12px;overflow:hidden;background:#fff}
table.t th{text-align:left;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:${t.ink3};padding:10px 14px;background:${t.tint}}
table.t td{padding:11px 14px;border-top:1px solid ${t.line};font-size:${tab ? 15 : 17}px;font-weight:600}
`;
}

export const IC = {
  ch: c => `<svg class="ch" viewBox="0 0 20 20"><path d="M7 4l6 6-6 6" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  back: c => `<svg class="i" viewBox="0 0 20 20"><path d="M12.5 4l-6 6 6 6" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  next: c => `<svg class="i" viewBox="0 0 20 20"><path d="M7.5 4l6 6-6 6" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  jump: c => `<svg class="i" viewBox="0 0 20 20"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ok: c => `<svg class="ic" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="${c}"/><path d="M6 10.3l2.6 2.6L14.2 7.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  todo: c => `<svg class="ic" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.2" fill="none" stroke="${c}" stroke-width="1.6" stroke-dasharray="3 2.4"/></svg>`,
  cur: c => `<svg class="ic" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.2" fill="none" stroke="${c}" stroke-width="2"/><circle cx="10" cy="10" r="3.6" fill="${c}"/></svg>`,
  warn: () => `<svg class="ic" viewBox="0 0 20 20"><path d="M10 2.5l8.2 14.5H1.8z" fill="#B7791F"/><path d="M10 8v4.2M10 14.4v.3" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,
  cam: c => `<svg class="i" viewBox="0 0 20 20"><rect x="2" y="5.5" width="16" height="11" rx="2.5" fill="none" stroke="${c}" stroke-width="1.7"/><path d="M7 5.5l1.3-2h3.4l1.3 2" fill="none" stroke="${c}" stroke-width="1.7"/><circle cx="10" cy="11" r="3" fill="none" stroke="${c}" stroke-width="1.7"/></svg>`,
  grid: c => `<svg class="i" viewBox="0 0 20 20"><g fill="${c}"><rect x="2.5" y="2.5" width="6.5" height="6.5" rx="1.5"/><rect x="11" y="2.5" width="6.5" height="6.5" rx="1.5"/><rect x="2.5" y="11" width="6.5" height="6.5" rx="1.5"/><rect x="11" y="11" width="6.5" height="6.5" rx="1.5"/></g></svg>`,
  play: c => `<svg class="i" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="${c}"/><path d="M8 6.3v7.4l6-3.7z" fill="#fff"/></svg>`,
  zoom: c => `<svg class="i" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="${c}" stroke-width="1.8"/><path d="M12.6 12.6L17 17M8.5 6v5M6 8.5h5" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  close: c => `<svg class="i" viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15" stroke="${c}" stroke-width="2" stroke-linecap="round"/></svg>`,
  edit: c => `<svg class="i" viewBox="0 0 20 20"><path d="M3 17l1-4 9-9 3 3-9 9z" fill="none" stroke="${c}" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
  bag: c => `<svg class="i" viewBox="0 0 20 20"><path d="M4 7h12l-1 10H5z" fill="none" stroke="${c}" stroke-width="1.7" stroke-linejoin="round"/><path d="M7.5 7V5.5a2.5 2.5 0 015 0V7" fill="none" stroke="${c}" stroke-width="1.7"/></svg>`,
  help: c => `<svg class="i" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.3" fill="none" stroke="${c}" stroke-width="1.7"/><path d="M7.7 7.7a2.4 2.4 0 114 1.9c-1 .6-1.7 1.1-1.7 2.2M10 14.3v.2" fill="none" stroke="${c}" stroke-width="1.7" stroke-linecap="round"/></svg>`,
};

export function header(t, o = {}) {
  const tab = o.tab;
  return `<div class="hd"><img src="img/logo.png" alt="Divine DunlopDreams"><div class="brand">${t.name}<em>${t.model}</em></div>${tab ? '' : `<div class="hsub">${t.sub}</div>`}<div class="hsp"></div>
  <span class="hb p">${IC.bag('#fff')}Select &amp; Buy</span><span class="hb on">Experience TV</span><span class="hb">Standard view</span></div>`;
}

export function band(t, active, allOn) {
  const r = (arr, last) => `<div class="row">${arr.map((x, i) => `<div class="tp${x === active ? ' on' : ''}${last && i === arr.length - 1 ? ' w2' : ''}">${esc(x)}</div>`).join('')}</div>`;
  return `<div class="band"><div class="bl"><div class="cap">Explore</div><div class="at${allOn ? ' on' : ''}">${IC.grid(allOn ? t.activeInk : '#fff')}All topics</div></div>
  <div class="rows">${r(t.topics[0])}${r(t.topics[1], true)}</div></div>`;
}

export function left(t, title, parts, cur, o = {}) {
  const n = parts.length, idx = parts.findIndex(p => p[0] === cur);
  return `<div class="lc"><div class="lt">${esc(title)}</div><div class="ls">${esc(o.sub || 'Choose a part to explore')}</div>
  ${parts.map(([k, x]) => `<div class="pb${k === cur ? ' on' : ''}${o.focus === k ? ' focus' : ''}"><span class="k">${k}</span><span class="x">${esc(x)}${k === cur ? '<span class="rd">Reading now</span>' : ''}</span>${IC.ch(k === cur ? '#fff' : t.ink)}</div>`).join('')}
  ${o.extra || ''}
  <div class="lsp"></div>
  <div class="prog"><div class="cap">${o.unitCap || 'In this topic'}</div><b>${idx + 1} of ${n} ${o.unit || 'parts'}</b><div class="seg">${parts.map((p, i) => `<i class="${i === idx ? 'on' : ''}"></i>`).join('')}</div></div></div>`;
}

// Right column: selection panel.
// opts: [{n,label,val,state:'ok'|'todo'|'cur'|'warn'|'rel',sub}]
export function right(t, o) {
  const opts = o.opts;
  const done = opts.filter(x => x.state === 'ok').length;
  const ic = s => s === 'ok' ? IC.ok(t.action) : s === 'cur' ? IC.cur('#fff') : s === 'warn' ? IC.warn() : IC.todo(t.ink3);
  return `<div class="rc"><div class="cap">Your selection</div>
  <div class="pp"><img src="${o.photo}" alt=""></div>
  <div class="vg${o.galleryOpen ? ' on' : ''}">${IC.cam(o.galleryOpen ? t.accentText : t.ink)}${o.galleryOpen ? 'Gallery open' : 'View gallery'}<small>${t.photos} photos</small></div>
  ${opts.map(x => `<div class="opt ${x.state}${x.rel ? ' rel' : ''}">${o.numbered ? `<span class="n">0${x.n}</span>` : ''}<div class="t"><b>${esc(x.label)}</b><span>${esc(x.val)}</span></div>${ic(x.state)}</div>`).join('')}
  <div class="prg"><span class="cap">${o.stepsLabel ? o.stepsLabel(done) : `${done} of ${opts.length} selected`}</span><div class="seg">${opts.map(x => `<i class="${x.state === 'ok' ? 'done' : x.state === 'cur' ? 'on' : ''}"></i>`).join('')}</div></div>
  <div class="price"><span class="cap">${esc(o.priceLabel || 'Price so far')}</span><b>${o.price}</b><span>${esc(o.priceNote || '')}</span></div>
  ${o.extraBtn || ''}
  <div class="rb">${esc(o.review || 'Review selection')}</div>
  <div class="rb ${o.canBuy ? 'p' : 'dis'}">${IC.bag(o.canBuy ? '#fff' : t.ink3)}&nbsp;Add to Bag</div>
  ${o.canBuy ? '' : `<div class="note">${esc(o.buyNote || 'Choose every option to add it to your bag')}</div>`}
  </div>`;
}

export function page(t, vw, vh, inner, extraCss = '') {
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><style>${css(t, vw, vh)}${extraCss}</style></head><body><div class="tv">${inner}</div></body></html>`;
}
