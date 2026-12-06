/* Botanic Dual Plush Experience: the phone layer for the Ecwid product page (botanic-dual-plush/experience/build-phone.mjs, dd9470d4ba; derived from Botanic 3ebf65ff93).
   The approved guided configuration over Ecwid's own options, in the approved palette. Phones only; listed products only. ?ddtv=off: nothing. */
(function () {
  if (/[?&]ddtv=off\b/.test(location.search) || window.__DDPHONE_RUN) return;
  window.__DDPHONE_CONFIG = window.__DDPHONE_CONFIG || { version: "dd9470d4ba", model: "botanic-dual-plush", products: [881185369], phoneMaxShortSide: 600, fontCss: "https://api.fontshare.com/v2/css?f[]=chillax@300,400,500,600,700&display=swap" };
  window.__DDPHONE_CSS = "html.ddtv-phone{--f:'Chillax','Helvetica Neue',Arial,sans-serif}\nhtml.ddtv-phone{\n  --dd-abyss: #2A2924;\n  --dd-frame-end: #2C2A1E;\n  --dd-frame-top: #383626;\n  --dd-band-end: #3A3932;\n  --dd-teal-deep: #4B4732;\n  --dd-band-top: #4B4732;\n  --dd-teal: #A7A93B;\n  --dd-zone-card: #4B4732;\n  --dd-teal-hover: #B4B64C;\n  --dd-graphite-2: #2C2A1E;\n  --dd-ink: #2C2A1E;\n  --dd-teal-line: #4B4732;\n  --dd-graphite-1: #383626;\n  --dd-petrol: #646245;\n  --dd-ink-2: #383626;\n  --dd-leaf-dark: #A7A93B;\n  --dd-sky: #D7D5C4;\n  --dd-ink-3: #646245;\n  --dd-leaf-light: #D7D5C4;\n  --dd-c-aebbc6: #CFC8B4;\n  --dd-c-c3d5ed: #D7D5C4;\n  --dd-c-c9d3db: #D2CBB8;\n  --dd-c-c9dce2: #D7D5C4;\n  --dd-line: #D7D5C4;\n  --dd-notice: #EFEBDD;\n  --dd-ground: #EFEDE2;\n  --dd-c-f2f7fb: #F5F4E5;\n  --dd-white: #FEFEF6;\n  --dd-rgb-c-0e283c: 46, 54, 51;\n  --dd-rgb-c-141c22: 42, 41, 36;\n  --dd-rgb-teal: 110, 134, 1;\n  --dd-rgb-ink: 46, 54, 51;\n  --dd-rgb-sky: 221, 214, 196;\n  --dd-rgb-white: 254, 254, 246;\n  \n  --dd-grad-1: radial-gradient(80% 55% at 100% 0%, rgba(var(--dd-rgb-sky), .16), transparent 62%),\n    linear-gradient(175deg, var(--dd-band-top) 0%, var(--dd-band-end) 100%);\n  \n  --dd-shadow-1: inset 0 1px 0 rgba(var(--dd-rgb-sky), .38);\n  \n  --dd-grad-2: linear-gradient(160deg, var(--dd-teal) 0%, var(--dd-teal-deep) 45%, var(--dd-abyss) 100%);\n  \n  --dd-grad-3: linear-gradient(135deg, var(--dd-frame-top), var(--dd-abyss));\n  \n  --dd-shadow-2: 0 8px 18px -12px rgba(var(--dd-rgb-teal), .45);\n  \n  --dd-grad-4: linear-gradient(135deg, var(--dd-teal-hover), var(--dd-teal));\n  \n  --dd-grad-5: radial-gradient(closest-side, rgba(var(--dd-rgb-sky), .12), transparent);\n  \n  --dd-grad-6: linear-gradient(135deg, var(--dd-teal), var(--dd-teal-deep));\n  \n  --dd-shadow-3: 0 0 0 4px rgba(var(--dd-rgb-sky), .14), 0 6px 14px -8px rgba(var(--dd-rgb-teal), .8);\n  \n  --dd-shadow-4: 0 0 0 4px rgba(var(--dd-rgb-white), .06);\n}\nhtml.ddtv-phone .gx{\n  --bg: #2C2A1E;\n  --panel: #383626;\n  --chip: #4B4732;\n  --chip-line: #646245;\n  --sel: #A7A93B;\n  --sel-line: #EFEDE2;\n  --dock: #262D2A;\n  --dock-line: #4A5451;\n  --ink: #EFEDE2;\n  --mut: #D7D5C4;\n  --head: #D7D5C4;\n  --dis: #5B5A4F;\n}\nhtml.ddtv-phone .gx{ \n  position: fixed; inset: 0; z-index: 70; max-width: 430px; margin: 0 auto; background: var(--bg); color: var(--ink); font-family: var(--f); display: grid; grid-template-columns: 34px 1fr; height: 100vh; height: 100dvh; overflow: hidden; }\nhtml.ddtv-phone .gx *{ box-sizing: border-box; }\nhtml.ddtv-phone .gx button{ font: inherit; color: inherit; cursor: pointer; }\nhtml.ddtv-phone .gx-rail{ display: flex; flex-direction: column; gap: 6px; padding: 14px 0 14px 8px; }\nhtml.ddtv-phone .pil{ flex: 1; width: 26px; border-radius: 10px; border: 1.5px solid var(--chip-line); background: var(--dock); display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 8px 0 10px; color: var(--mut); }\nhtml.ddtv-phone .pil i{ font-style: normal; font-size: 11px; font-weight: 700; letter-spacing: .04em; }\nhtml.ddtv-phone .pil span{ writing-mode: vertical-rl; transform: rotate(180deg); font-size: 10px; letter-spacing: .2em; text-transform: uppercase; font-weight: 600; }\nhtml.ddtv-phone .pil.cur{ border-color: var(--sel-line); color: var(--ink); background: #383626; }\nhtml.ddtv-phone .pil.done{ background: var(--sel); border-color: var(--sel); color: #fff; }\nhtml.ddtv-phone .pil.done.cur{ border-color: var(--sel-line); }\nhtml.ddtv-phone .gx-main{ display: grid; grid-template-rows: auto auto minmax(0, 1fr) auto; min-height: 0; padding: 14px 14px 12px 8px; gap: 0; }\nhtml.ddtv-phone .gx-top{ display: flex; justify-content: space-between; align-items: center; font-size: 13px; letter-spacing: .08em; text-transform: uppercase; color: var(--mut); }\nhtml.ddtv-phone .gx-top b{ font-weight: 500; font-size: 16px; letter-spacing: .04em; }\nhtml.ddtv-phone .gx-x{ background: transparent; border: 0; color: var(--mut); font-size: 22px; line-height: 1; padding: 0 0 0 10px; }\nhtml.ddtv-phone .gx h2{ margin: 12px 0 2px; font-size: 25px; line-height: 1.1; font-weight: 600; letter-spacing: -.005em; }\nhtml.ddtv-phone .gx-sub{ margin: 0 0 8px; font-size: 15px; line-height: 1.35; color: var(--mut); }\nhtml.ddtv-phone .gx-body{ min-height: 0; overflow: hidden auto; padding-bottom: 4px; -webkit-overflow-scrolling: touch; }\nhtml.ddtv-phone .gx-grp{ margin: 0 0 8px; }\nhtml.ddtv-phone .gx-grp h3{ margin: 0 0 5px; font-size: 14px; font-weight: 600; letter-spacing: .3em; color: var(--head); }\nhtml.ddtv-phone .gx-chips{ display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }\nhtml.ddtv-phone .gx-chip{ position: relative; height: 36px; border-radius: 10px; border: 1.5px solid var(--chip-line); background: var(--chip); font-size: 16px; font-weight: 500; letter-spacing: .01em; padding: 0; transition: background .12s, border-color .12s; }\nhtml.ddtv-phone .gx-chip[aria-pressed=true]{ background: var(--sel); border-color: var(--sel-line); border-width: 2px; font-weight: 700; color: #fff; box-shadow: 0 0 0 3px rgba(251, 251, 237, .22); }\nhtml.ddtv-phone .gx-chip[aria-pressed=true]::after{ content: ''; position: absolute; right: 5px; top: 5px; width: 6px; height: 6px; border-radius: 50%; background: var(--sel-line); }\nhtml.ddtv-phone .gx-note{ display: flex; justify-content: space-between; font-size: 13px; letter-spacing: .06em; text-transform: uppercase; color: var(--mut); margin: 2px 0 8px; }\nhtml.ddtv-phone .gx-note a{ color: var(--ink); text-decoration: none; border-bottom: 1px solid var(--chip-line); }\nhtml.ddtv-phone .gx-dock{ background: var(--dock); border: 1.5px solid var(--dock-line); border-radius: 16px; padding: 12px 14px 10px; }\nhtml.ddtv-phone .gx-sel{ display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\nhtml.ddtv-phone .gx-sel small{ display: block; font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--mut); line-height: 1.25; }\nhtml.ddtv-phone .gx-sel b{ display: block; font-size: 25px; line-height: 1.12; font-weight: 600; margin-top: 3px; }\nhtml.ddtv-phone .gx-sel .gx-r{ text-align: right; }\nhtml.ddtv-phone .gx-sel .gx-r b{ transition: opacity .2s; }\nhtml.ddtv-phone .gx-sel .upd b{ opacity: .45; }\nhtml.ddtv-phone .gx-sel em{ display: block; font-style: normal; font-size: 12px; color: var(--mut); margin-top: 3px; line-height: 1.3; }\nhtml.ddtv-phone .gx-cap{ margin: 6px 0 8px; font-size: 14px; color: var(--mut); line-height: 1.3; }\nhtml.ddtv-phone .gx-btn{ width: 100%; height: 46px; border-radius: 23px; border: 1.5px solid var(--dis); background: var(--dis); font-size: 17px; font-weight: 400; color: #fff; }\nhtml.ddtv-phone .gx-btn b{ font-weight: 700; }\nhtml.ddtv-phone .gx-btn:not([aria-disabled=true]){ background: var(--sel); border-color: var(--sel-line); }\nhtml.ddtv-phone .gx-btn[aria-disabled=true]{ cursor: default; color: #D7D5C4; }\nhtml.ddtv-phone .gx-alt{ display: block; margin: 7px auto 0; background: transparent; border: 0; color: var(--mut); font-size: 12px; letter-spacing: .03em; text-decoration: underline; text-underline-offset: 3px; }\nhtml.ddtv-phone .gx button:focus-visible,html.ddtv-phone .gx a:focus-visible,html.ddtv-phone .gx input:focus-visible{ outline: 3px solid #EFEDE2; outline-offset: 2px; }\nhtml.ddtv-phone .gx-fg{ margin: 0 0 6px; }\nhtml.ddtv-phone .gx-fg .r{ display: flex; justify-content: space-between; align-items: baseline; font-size: 15px; color: var(--mut); }\nhtml.ddtv-phone .gx-fg .r b{ font-size: 22px; color: var(--ink); font-weight: 600; }\nhtml.ddtv-phone .gx input[type=range]{ width: 100%; height: 30px; accent-color: #D7D5C4; background: transparent; margin: 0; }\nhtml.ddtv-phone .gx-scale{ width: 100%; height: 44px; display: block; margin: 0 0 2px; }\nhtml.ddtv-phone .gx-scale text{ font: 700 15px var(--f); fill: var(--ink); text-anchor: middle; }\nhtml.ddtv-phone .gx-guide{ margin: 2px 0 8px; font-size: 15px; line-height: 1.35; }\nhtml.ddtv-phone .gx-guide b{ color: #fff; }\nhtml.ddtv-phone .gx-2{ display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }\nhtml.ddtv-phone .gx-card{ position: relative; min-height: 50px; border-radius: 12px; border: 1.5px solid var(--chip-line); background: var(--chip); font-size: 17px; font-weight: 600; text-align: left; padding: 8px 12px; }\nhtml.ddtv-phone .gx-card[aria-pressed=true]{ background: var(--sel); border-color: var(--sel-line); border-width: 2px; box-shadow: 0 0 0 3px rgba(251, 251, 237, .22); color: #fff; }\nhtml.ddtv-phone .gx-card{ transition: opacity .25s ease, background .2s, border-color .2s; }\nhtml.ddtv-phone .gx-card.rec:not([aria-pressed=true]){ border-color: var(--sel-line); border-width: 2px; background: #4B4732; }\nhtml.ddtv-phone .gx-card.dim{ opacity: .3; }\nhtml.ddtv-phone .gx a.gx-card{ display: block; text-decoration: none; color: var(--ink); }\nhtml.ddtv-phone .gx-card .sp-l{ display: block; margin-top: 3px; font-size: 10.5px; font-weight: 500; letter-spacing: .01em; line-height: 1.25; color: var(--mut); }\nhtml.ddtv-phone .gx-card.is-on{ background: var(--sel); border-color: var(--sel-line); border-width: 2px; color: #fff; }\nhtml.ddtv-phone .gx h2.rv{ font-weight: 500; }\nhtml.ddtv-phone .gx h2.rv b{ font-weight: 700; }\nhtml.ddtv-phone .gx-card small{ display: block; font-size: 11px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #EFEBDD; margin-top: 2px; }\nhtml.ddtv-phone .gx-desc{ margin: 8px 0 0; font-size: 14px; line-height: 1.42; color: #E9E3D3; }\nhtml.ddtv-phone .gx-desc a{ color: var(--ink); }\nhtml.ddtv-phone .gx-bars{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; align-items: end; margin-top: 6px; }\nhtml.ddtv-phone .gx-bar{ border-radius: 12px; border: 1.5px solid var(--chip-line); background: var(--chip); padding: 8px 4px 8px; display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 13px; }\nhtml.ddtv-phone .gx-bar[aria-pressed=true]{ background: var(--sel); border-color: var(--sel-line); border-width: 2px; box-shadow: 0 0 0 3px rgba(251, 251, 237, .22); }\nhtml.ddtv-phone .gx-bar .slab{ width: 62%; border-radius: 6px; background: linear-gradient(180deg, #F3F2E2, #CFC8B4); display: grid; place-items: center; color: #262D2A; font-weight: 700; font-size: 17px; }\nhtml.ddtv-phone .gx-bar .n{ font-weight: 600; text-align: center; line-height: 1.2; }\nhtml.ddtv-phone .gx-cov{ position: relative; height: 92px; border-radius: 12px; border: 1.5px solid var(--chip-line); overflow: hidden; background: var(--chip); text-align: left; padding: 0; }\nhtml.ddtv-phone .gx-cov[aria-pressed=true]{ border-color: var(--sel-line); border-width: 2px; box-shadow: 0 0 0 3px rgba(251, 251, 237, .22); }\nhtml.ddtv-phone .gx-cov svg,html.ddtv-phone .gx-cov img{ position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }\nhtml.ddtv-phone .gx-cov span{ position: absolute; left: 0; right: 0; bottom: 0; padding: 18px 10px 7px; font-size: 14px; font-weight: 600; color: #fff; background: linear-gradient(180deg, rgba(42, 41, 36, 0), rgba(42, 41, 36, .88)); }\nhtml.ddtv-phone .gx-mat{ display: block; width: 78%; margin: 2px auto 4px; max-height: 120px; }\nhtml.ddtv-phone .gx-rv{ list-style: none; margin: 0; padding: 0; }\nhtml.ddtv-phone .gx-rv li{ display: grid; grid-template-columns: 78px 1fr auto; gap: 8px; align-items: center; padding: 9px 0; border-bottom: 1px solid var(--dock-line); font-size: 16px; }\nhtml.ddtv-phone .gx-rv li span{ font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: var(--mut); }\nhtml.ddtv-phone .gx-rv li b{ font-weight: 600; }\nhtml.ddtv-phone .gx-rv li button{ background: transparent; border: 0; color: var(--sel-line); font-size: 14px; padding: 4px 0 4px 8px; }\n@media (max-height: 780px){html.ddtv-phone .gx-chips{ gap: 6px; }\nhtml.ddtv-phone .gx-chip{ height: 31px; font-size: 15px; }\nhtml.ddtv-phone .gx h2{ font-size: 21px; margin-top: 6px; }\nhtml.ddtv-phone .gx-sub{ font-size: 12.5px; margin-bottom: 4px; }\nhtml.ddtv-phone .gx-grp{ margin-bottom: 5px; }\nhtml.ddtv-phone .gx-grp h3{ margin-bottom: 4px; font-size: 13px; }\nhtml.ddtv-phone .gx-note{ margin: 0 0 6px; font-size: 12px; }\nhtml.ddtv-phone .gx-dock{ padding: 8px 12px 6px; }\nhtml.ddtv-phone .gx-sel b{ font-size: 20px; }\nhtml.ddtv-phone .gx-cap{ margin: 4px 0 6px; font-size: 12.5px; }\nhtml.ddtv-phone .gx-btn{ height: 40px; font-size: 16px; }\nhtml.ddtv-phone .gx-alt{ margin-top: 4px; font-size: 11px; }\nhtml.ddtv-phone .gx-cov{ height: 70px; }\nhtml.ddtv-phone .gx-mat{ max-height: 90px; }\nhtml.ddtv-phone .gx-fg .r b{ font-size: 19px; }\nhtml.ddtv-phone .gx input[type=range]{ height: 24px; }\nhtml.ddtv-phone .gx-card{ min-height: 44px; }\nhtml.ddtv-phone .gx-guide{ margin: 0 0 6px; font-size: 14px; }\nhtml.ddtv-phone .gx-desc{ margin-top: 5px; font-size: 13px; }\nhtml.ddtv-phone .gx-rv li{ padding: 6px 0; }}\n@media (max-height: 730px){html.ddtv-phone .gx-cap{ display: none; }\nhtml.ddtv-phone .gx-chip{ height: 30px; }\nhtml.ddtv-phone .gx-scale{ height: 36px; }}\n@media (max-height: 690px){html.ddtv-phone .gx-sub{ display: none; }\nhtml.ddtv-phone .gx-chip{ height: 28px; font-size: 14px; }\nhtml.ddtv-phone .gx-cov{ height: 56px; }\nhtml.ddtv-phone .gx-mat{ max-height: 60px; }\nhtml.ddtv-phone .gx-card{ min-height: 38px; font-size: 15px; }\nhtml.ddtv-phone .gx-scale{ height: 30px; }\nhtml.ddtv-phone .gx-card{ padding: 6px 10px; }\nhtml.ddtv-phone .gx-card .sp-l{ font-size: 9.5px; margin-top: 2px; }\nhtml.ddtv-phone .gx-guide{ margin: 0 0 4px; font-size: 13px; }}\n@media (prefers-reduced-motion: reduce){html.ddtv-phone .gx *{ transition: none !important; }}\nhtml.ddtv-phone .gx-top b.fr{ text-transform: none; letter-spacing: 0; font-size: 17px; font-weight: 300; color: var(--ink); white-space: nowrap; }\nhtml.ddtv-phone .gx-top b.fr strong{ font-weight: 700; color: #D7D5C4; }\nhtml.ddtv-phone .gx h2.fw{ font-weight: 300; }\nhtml.ddtv-phone .gx h2.fw b{ font-weight: 700; }\nhtml.ddtv-phone .gx-fg .r label{ font-size: 19px; font-weight: 700; color: var(--ink); }\nhtml.ddtv-phone .gx-fg .r b{ font-weight: 700; }\nhtml.ddtv-phone .gx-2 .gx-card{ font-weight: 700; font-size: 20px; }\nhtml.ddtv-phone .gx-sel .lf{ width: 22px; height: 16px; vertical-align: -1px; margin-right: 6px; }\n@media (max-height: 780px){html.ddtv-phone .gx-fg .r label{ font-size: 17px; }\nhtml.ddtv-phone .gx-2 .gx-card{ font-size: 18px; }\nhtml.ddtv-phone .gx-top b.fr{ font-size: 16px; }}\n@media (max-height: 690px){html.ddtv-phone .gx-fg .r label{ font-size: 15.5px; }\nhtml.ddtv-phone .gx-2 .gx-card{ font-size: 16.5px; }\nhtml.ddtv-phone .gx-top b.fr{ font-size: 14.5px; }\nhtml.ddtv-phone .gx-sel .lf{ width: 18px; height: 13px; }}\nhtml.ddtv-phone .gx-dock--firm{ box-shadow: inset 0 1px 0 rgba(110, 134, 1, .45); }\nhtml.ddtv-phone .gx-sel .gx-r .gx-old{ display: inline; font-size: 13px; line-height: 1.3; color: #9C9783; text-decoration: line-through; margin: 0; }\nhtml.ddtv-phone .gx-dock .gx-r .gx-promo{ display: flex; justify-content: flex-end; align-items: center; gap: 8px; height: 17px; margin: 1px 0 0; }\nhtml.ddtv-phone .gx-dock .gx-sv{ display: inline-block; font-size: 10.5px; letter-spacing: .04em; font-weight: 700; color: #fff; background: #4B4732; border-radius: 6px; padding: 1px 6px; margin: 0; line-height: 1.3; text-transform: uppercase; }\nhtml.ddtv-phone .gx-btn.gx-btn--bag:not([aria-disabled=true]){ background: linear-gradient(180deg, #A7A93B 0%, #A7A93B 50%, #4B4732 100%); border-color: #A7A93B; }\nhtml.ddtv-phone .gx-btn.gx-btn--ready:not([aria-disabled=true]){ height: 52px; font-size: 18px; box-shadow: 0 0 0 3px rgba(167,169,59,.5); }\nhtml.ddtv-phone .cfg{font-family:var(--f)}\nhtml.ddtv-phone #cfg-cta{margin:4px 0 16px}\nhtml.ddtv-phone #cfg-cta .cta{display:block;width:100%;border:2px solid #EFEDE2;border-radius:14px;padding:16px 20px;background:#A7A93B;color:#FFFFFF;font:700 17px/1.2 var(--f);box-shadow:0 0 0 2px #45432F;cursor:pointer}\nhtml.ddtv-phone #cfg-cta .cta:focus-visible{outline:3px solid #2C2A1E;outline-offset:3px}\nhtml.ddtv-phone #toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%) translateY(20px);opacity:0;background:#2C2A1E;color:#EFEDE2;padding:10px 14px;border-radius:10px;font:13px/1.4 var(--f);z-index:80;transition:opacity .2s,transform .2s;pointer-events:none;max-width:86vw}\nhtml.ddtv-phone #toast.on{opacity:1;transform:translateX(-50%) translateY(0)}\nhtml.ddtv-phone .fine{margin:10px 0;font-size:.85rem;line-height:1.5;color:#646245}\nhtml.ddtv-phone #bp-top{\n  --ink: var(--dd-ink);\n  --ink-mid: var(--dd-ink-2);\n  --ink-soft: var(--dd-ink-3);\n  --shadow-sm: 0 1px 2px rgba(var(--dd-rgb-ink), .05);\n  --shadow-md: 0 6px 18px rgba(var(--dd-rgb-ink), .07);\n}\nhtml.ddtv-phone #desc-slot,html.ddtv-phone #desc-slot .product-details__product-description,html.ddtv-phone #bp-top,html.ddtv-phone #bp-top .b-sec{ background: var(--dd-ground); }\nhtml.ddtv-phone #bp-top .b-sh__s,html.ddtv-phone #bp-top p{ color: var(--dd-ink-2); }\nhtml.ddtv-phone #bp-top b{ color: var(--dd-ink); }\nhtml.ddtv-phone #bp-top .b-sh__t::before{\n  width: 20px;\n  height: 13px;\n  border-radius: 100% 0;\n  transform: rotate(-28deg);\n  transform-origin: 30% 70%;\n  margin: 4px 0 14px 2px;\n}\nhtml.ddtv-phone #bp-top .b-hero{ background: none; }\nhtml.ddtv-phone #bp-top .b-main-video-card .b-mtv__head{ color: var(--dd-ink-2); }\nhtml.ddtv-phone #bp-top .p-glance{ background: var(--dd-ground); }\nhtml.ddtv-phone #bp-top .p-glance .b-hero-bar__item{ background: var(--dd-white); box-shadow: var(--shadow-sm); }\nhtml.ddtv-phone #bp-top .p-glance .b-hero-bar__item,html.ddtv-phone #bp-top .p-glance .b-hero-bar__item *{\n  color: var(--dd-ink) !important;\n  -webkit-text-fill-color: var(--dd-ink) !important;\n}\nhtml.ddtv-phone #bp-top .p-feature{ position: relative; overflow: hidden; border: 0; }\nhtml.ddtv-phone #bp-top .p-feature::after{\n  content: '';\n  position: absolute;\n  right: -26px;\n  top: 18px;\n  width: 120px;\n  height: 80px;\n  border-radius: 100% 0;\n  transform: rotate(-28deg);\n  pointer-events: none;\n}\nhtml.ddtv-phone #bp-top .p-feature h2{ color: var(--dd-c-f2f7fb); }\nhtml.ddtv-phone #bp-top .p-feature .b-zone-pill__name{ color: var(--dd-c-f2f7fb); }\nhtml.ddtv-phone #bp-top .p-feature .b-zone-pill__note{ color: var(--dd-c-aebbc6); }\nhtml.ddtv-phone #bp-top .b-fc,html.ddtv-phone #bp-top .b-hcol{ border: 1px solid var(--dd-line); box-shadow: var(--shadow-sm); }\nhtml.ddtv-phone #bp-top .b-fdecision__item,html.ddtv-phone #bp-top .b-wc{ background: var(--dd-white); border: 1px solid var(--dd-line); }\nhtml.ddtv-phone #bp-top .b-fconf__notice{ background: var(--dd-notice); color: var(--dd-ink); }\nhtml.ddtv-phone #bp-top .b-sum--who,html.ddtv-phone #bp-top .b-sum--who:hover{ background: var(--dd-white); color: var(--dd-ink) !important; border: 1px solid var(--dd-petrol); }\nhtml.ddtv-phone #bp-top .b-wc--gift{ background: var(--dd-notice); border: 1px solid var(--dd-c-c9dce2); }\nhtml.ddtv-phone #bp-top .b-wc--gift *{ color: var(--dd-ink); }\nhtml.ddtv-phone #bp-top .b-wc--gift .b-wb{ color: var(--dd-ink-2); }\nhtml.ddtv-phone #bp-top .p-proof > p{ color: var(--dd-c-c3d5ed); }\nhtml.ddtv-phone #bp-top .p-note{ border-top: 1px solid var(--dd-line); }\nhtml.ddtv-phone #bp-top .p-note > summary{ color: var(--dd-ink); }\nhtml.ddtv-phone #bp-top .b-cta__s{ color: var(--dd-c-c3d5ed); }\nhtml.ddtv-phone #bp-top .p-video .p-cap{ opacity: 1; }\nhtml.ddtv-phone #bp-top .p-feature strong,html.ddtv-phone #bp-top .p-feature b,html.ddtv-phone #bp-top .p-feature h4,html.ddtv-phone #bp-top .p-feature summary,html.ddtv-phone #bp-top .p-feature .p-n-title,html.ddtv-phone #bp-top .p-feature .p-n-sub{\n  color: var(--dd-c-f2f7fb) !important;\n}\nhtml.ddtv-phone #bp-top .p-feature p,html.ddtv-phone #bp-top .p-feature .p-body,html.ddtv-phone #bp-top .p-feature .p-body p,html.ddtv-phone #bp-top .p-feature li{ color: var(--dd-c-c9d3db) !important; }\nhtml.ddtv-phone #bp-top .p-feature summary > *,html.ddtv-phone #bp-top .p-feature .p-note > summary::after,html.ddtv-phone #bp-top .p-feature summary .sum-arr{ color: var(--dd-sky) !important; }\nhtml.ddtv-phone #bp-top .p-proof strong,html.ddtv-phone #bp-top .p-proof b,html.ddtv-phone #bp-top .b-cta strong,html.ddtv-phone #bp-top .b-cta b{ color: var(--dd-white) !important; }\nhtml.ddtv-phone #bp-top .b-sh__s a,html.ddtv-phone #bp-top .p-body a{ color: var(--dd-teal); text-decoration-color: rgba(var(--dd-rgb-teal), .45); }\nhtml.ddtv-phone #bp-top .b-sh__t::before{ background: linear-gradient(135deg, var(--dd-leaf-light), var(--dd-leaf-dark)); }\nhtml.ddtv-phone #bp-top .b-btn-o:hover{ background: rgba(var(--dd-rgb-teal), .08) !important; color: var(--dd-band-top) !important; }\nhtml.ddtv-phone #bp-top .p-feature,html.ddtv-phone #bp-top .p-proof,html.ddtv-phone #bp-top .b-cta{ background: var(--dd-grad-1); box-shadow: var(--dd-shadow-1); }\nhtml.ddtv-phone #bp-top .p-feature::after{ background: linear-gradient(135deg, rgba(var(--dd-rgb-sky), .18), rgba(var(--dd-rgb-sky), .02)); }\nhtml.ddtv-phone #bp-top .p-feature .b-zone-pill{ background: var(--dd-zone-card); border: 1px solid var(--dd-teal-line); }\nhtml.ddtv-phone #bp-top .p-zs{ background: var(--dd-frame-end); border: 1.5px solid var(--dd-teal-line); }\nhtml.ddtv-phone #bp-top .p-feature .b-zone-pill__num{ color: var(--dd-sky); }\nhtml.ddtv-phone #bp-top .b-fdecision__mark{ background: var(--dd-teal); color: var(--dd-white); }\nhtml.ddtv-phone #bp-top .b-fconf__notice{ border-left-color: var(--dd-teal); }\nhtml.ddtv-phone #bp-top .b-sum--who{ border-color: var(--dd-teal); }\nhtml.ddtv-phone #bp-top .p-note > summary::after,html.ddtv-phone #bp-top summary .sum-arr{ color: var(--dd-teal) !important; }\nhtml.ddtv-phone #bp-top .p-glance svg{ stroke: var(--dd-teal); }\nhtml.ddtv-phone #bp-top .b-hcol strong{ color: var(--dd-teal); }\nhtml.ddtv-phone #bp-top .b-floating-top,html.ddtv-phone .b-floating-top{ background: var(--dd-band-top); color: var(--dd-white); border: 1px solid rgba(var(--dd-rgb-sky), .45); }\nhtml.ddtv-phone #bp-top .p-glance .b-hero-bar__item{ border-color: var(--dd-line); }\nhtml.ddtv-phone #bp-top .b-main-video-card{\n  background: var(--dd-grad-2) !important;\n  border: 1px solid rgba(var(--dd-rgb-sky), .4) !important;\n  border-radius: 18px !important;\n  padding: 16px !important;\n  box-shadow: 0 14px 34px rgba(var(--dd-rgb-c-0e283c), .28) !important;\n}\nhtml.ddtv-phone #bp-top .b-main-video-card,html.ddtv-phone #bp-top .b-main-video-card *{ color: var(--dd-white) !important; }\nhtml.ddtv-phone #bp-top .b-main-video-card .b-main-video-frame{\n  background: var(--dd-grad-3) !important;\n  border: 1px solid rgba(var(--dd-rgb-sky), .35) !important;\n  border-radius: 14px !important;\n}\nhtml.ddtv-phone #bp-top .b-main-video-card .p-video{ background: var(--dd-grad-3) !important; border: 1px solid rgba(var(--dd-rgb-sky), .35) !important; }\nhtml.ddtv-phone #bp-top .p-row .b-mtv{ position: relative; isolation: isolate; background: var(--dd-grad-2) !important; padding: 12px !important; }\nhtml.ddtv-phone #bp-top .p-row .b-mtv::after{ content: ''; position: absolute; z-index: -1; pointer-events: none; }\nhtml.ddtv-phone #bp-top .p-row .b-mtv .p-video,html.ddtv-phone #bp-top .p-row .b-mtv .b-mtv__frame{\n  background: var(--dd-grad-3) !important;\n  border: 1px solid rgba(var(--dd-rgb-sky), .3) !important;\n}\nhtml.ddtv-phone #bp-top .p-row .b-mtv__desc{ color: var(--dd-white) !important; }\nhtml.ddtv-phone #bp-top .b-cover-micro-wrap{ position: relative; isolation: isolate; border-radius: 20px !important; background: var(--dd-grad-2) !important; }\nhtml.ddtv-phone #bp-top .b-cover-micro-wrap::after{ content: ''; position: absolute; z-index: -1; pointer-events: none; }\nhtml.ddtv-phone #bp-top .b-cover-micro-wrap,html.ddtv-phone #bp-top .b-cover-micro-wrap *{ color: var(--dd-white) !important; }\nhtml.ddtv-phone #bp-top .b-cover-menu{\n  position: relative;\n  isolation: isolate;\n  border-radius: 18px !important;\n  overflow: visible !important;\n  background: var(--dd-grad-2) !important;\n}\nhtml.ddtv-phone #bp-top .b-cover-menu::after{ content: ''; position: absolute; z-index: -1; pointer-events: none; }\nhtml.ddtv-phone #bp-top .b-cover-menu summary,html.ddtv-phone #bp-top .b-cbody-cover{ color: var(--dd-white) !important; }\nhtml.ddtv-phone #bp-top .b-cover-menu summary *,html.ddtv-phone #bp-top .b-cbody-cover *{ color: var(--dd-white) !important; -webkit-text-fill-color: var(--dd-white) !important; }\nhtml.ddtv-phone #bp-top .b-cover-menu details[open]{ background: transparent !important; }\nhtml.ddtv-phone #bp-top .b-cbody-cover{ border-top: 1px solid rgba(var(--dd-rgb-sky), .3) !important; }\nhtml.ddtv-phone #bp-top .b-cover-menu::after,html.ddtv-phone #bp-top .p-row .b-mtv::after,html.ddtv-phone #bp-top .b-cover-micro-wrap::after{\n  left: 18% !important;\n  right: 18% !important;\n  filter: blur(7px) !important;\n}\nhtml.ddtv-phone #bp-top .b-cover-menu{ box-shadow: var(--dd-shadow-2) !important; }\nhtml.ddtv-phone #bp-top .p-row .b-mtv{ box-shadow: var(--dd-shadow-2) !important; border: 1px solid rgba(var(--dd-rgb-sky), .22) !important; }\nhtml.ddtv-phone #bp-top .b-cover-micro-wrap{ box-shadow: var(--dd-shadow-2) !important; border: 1px solid rgba(var(--dd-rgb-sky), .22) !important; }\nhtml.ddtv-phone #bp-top .b-btn-p:hover,html.ddtv-phone #bp-top .b-main-video-actions .b-btn-p:hover,html.ddtv-phone #bp-top .b-cta .b-btn-p:hover{\n  background: var(--dd-grad-4) !important;\n  color: var(--dd-white) !important;\n}\nhtml.ddtv-phone #bp-top .b-cover-menu{ border: 1.5px solid var(--dd-sky) !important; }\nhtml.ddtv-phone #bp-top .b-cover-menu .sum-arr{ color: var(--dd-sky) !important; }\nhtml.ddtv-phone #bp-top .b-cover-menu .sum-arr line{ stroke: var(--dd-sky) !important; }\nhtml.ddtv-phone #bp-top .b-cover-menu::after,html.ddtv-phone #bp-top .p-row .b-mtv::after,html.ddtv-phone #bp-top .b-cover-micro-wrap::after{\n  opacity: .5 !important;\n  height: 12px !important;\n  bottom: -6px !important;\n  background: var(--dd-grad-5) !important;\n}\nhtml.ddtv-phone #bp-top .b-cover-menus{\n  background: linear-gradient(180deg, var(--dd-graphite-1) 0%, var(--dd-graphite-2) 100%) !important;\n  border-radius: 22px !important;\n  padding: 14px !important;\n  box-shadow: 0 10px 24px -16px rgba(var(--dd-rgb-c-141c22), .6);\n}\nhtml.ddtv-phone #bp-top .b-btn-hero-p,html.ddtv-phone #bp-top .b-cta .b-btn-p,html.ddtv-phone #bp-top .b-main-video-actions .b-btn-p{\n  background: var(--dd-grad-6) !important;\n  border: 1px solid rgba(var(--dd-rgb-sky), .55) !important;\n  box-shadow: var(--dd-shadow-3) !important;\n}\nhtml.ddtv-phone #bp-top .btn--p{\n  background: var(--dd-grad-6) !important;\n  color: var(--dd-white) !important;\n  border: 1px solid rgba(var(--dd-rgb-sky), .55) !important;\n  box-shadow: var(--dd-shadow-3) !important;\n}\nhtml.ddtv-phone #bp-top .b-btn-hero-o{\n  background: transparent !important;\n  border: 1px solid rgba(var(--dd-rgb-white), .55) !important;\n  box-shadow: var(--dd-shadow-4) !important;\n}\nhtml.ddtv-phone #bp-top .btn--o,html.ddtv-phone #bp-top .b-main-video-actions .b-btn-o,html.ddtv-phone #bp-top .b-cta .b-btn-o{\n  background: transparent !important;\n  color: var(--dd-white) !important;\n  border: 1px solid rgba(var(--dd-rgb-white), .55) !important;\n  box-shadow: var(--dd-shadow-4) !important;\n}\nhtml.ddtv-phone.cfg-open body{overflow:hidden}\n/* ===== BOTANIC DUAL PLUSH phone (Revision 01): the model's own parts, appended to the inherited phone CSS ===== */\nhtml.ddtv-phone .dp-mixes{display:flex;flex-direction:column;gap:10px}\nhtml.ddtv-phone .gx-card.dp-mix{display:grid;grid-template-columns:1fr 112px;grid-template-areas:\"t s\" \"r s\" \"d d\" \"m m\";gap:4px 10px;text-align:left;padding:12px 12px;min-height:0;height:auto;align-items:start}\nhtml.ddtv-phone .dp-mt{grid-area:t;display:flex;flex-direction:column}\nhtml.ddtv-phone .dp-mt b{font-size:17px;font-weight:700}\nhtml.ddtv-phone .dp-mt i{font-style:normal;font-size:13px;opacity:.85}\nhtml.ddtv-phone .dp-mix .dp-stack{grid-area:s;width:112px;height:auto}\nhtml.ddtv-phone .dp-rg{grid-area:r;font-size:13px;font-weight:700;background:rgba(202,202,74,.22);border-radius:6px;padding:2px 7px;justify-self:start}\nhtml.ddtv-phone .dp-ds{grid-area:d;font-size:13px;line-height:1.4;opacity:.9;font-weight:400}\nhtml.ddtv-phone .dp-mix em{grid-area:m;font-style:normal;font-size:12px;font-weight:700}\nhtml.ddtv-phone .dp-depths{display:grid;grid-template-columns:1fr 1fr;gap:10px}\nhtml.ddtv-phone .gx-bar.dp-depth{display:flex;flex-direction:column;align-items:center;gap:6px;height:auto;padding:12px 8px}\nhtml.ddtv-phone .dp-depth .dp-stack{width:100%;max-width:130px;height:auto}\nhtml.ddtv-phone .dp-depth .n b{font-size:18px}\nhtml.ddtv-phone .dp-stage{margin:12px 0 6px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:#CACA4A}\nhtml.ddtv-phone .dp-fins{display:grid;grid-template-columns:1fr 1fr;gap:10px}\nhtml.ddtv-phone .gx-card.dp-fin{display:flex;flex-direction:column;align-items:flex-start;gap:4px;height:auto;min-height:0;padding:12px;text-align:left}\nhtml.ddtv-phone .dp-fin b{font-size:15px}\nhtml.ddtv-phone .dp-fin small{font-size:12px;opacity:.85}\nhtml.ddtv-phone .dp-fin.rec small::before{content:\"★ \";color:#CACA4A}\nhtml.ddtv-phone .dp-fs{display:flex;flex-direction:column;gap:3px;width:100%;padding:5px;border-radius:9px}\nhtml.ddtv-phone .dp-fs i{display:block;height:12px;border-radius:5px;background:#F2EFD9}\nhtml.ddtv-phone .dp-fs i + i{height:26px;background:#E7E2C4}\nhtml.ddtv-phone .dp-fs0 i{outline:2px solid #A7A93B;outline-offset:1px}\nhtml.ddtv-phone .dp-fs1{outline:2px solid #A7A93B;gap:0}\nhtml.ddtv-phone .dp-rvs{display:flex;justify-content:center;margin:0 0 10px}\nhtml.ddtv-phone .dp-rvs .dp-stack{width:200px;height:auto}\nhtml.ddtv-phone .gx-card[aria-pressed=\"true\"]{box-shadow:0 0 0 3px #CACA4A}\nhtml.ddtv-phone .dp-comb{margin:0 0 12px}\n\n/* Revision 06: rounded squares, no pills */\nhtml.ddtv-phone .gx-btn{border-radius:12px;}\n";
  window.DDDATA = {"product":{"name":"Botanic Dual Plush – Organic Latex Mattress + Latex Topper","intro":"A natural Dunlop latex support mattress with a separate natural latex comfort topper, made together as one sleep system."},"images":[],"keyFeatures":["100% Natural Dunlop Latex","Mattress + Topper System","Custom Made to Order","20 Days Delivery","15-Year Warranty","50-Day Trial","2 Latex Pillows Included"],"firmness":{"notice":"Recommended ranges, not limits. Your body weight sets the starting point; your proportions and your comfort preference refine it.","sub":"Three approved mixes, each a support mattress with a comfort topper. Your body sets the starting point; your preference refines it."},"mixes":[{"k":"light","mix":"Light Mix","mattress":"Medium","topper":"Soft","range":"Recommended under 60 kg","desc":"A Medium support mattress under a Soft comfort topper: the most adaptive surface of the three, for lighter bodies.","mod":0},{"k":"safe","mix":"Safe Mix","mattress":"Firm","topper":"Medium","range":"Recommended 60–95 kg","desc":"A Firm support mattress under a Medium comfort topper: stable bearing with a controlled, adaptive surface.","mod":0},{"k":"power","mix":"Power Mix","mattress":"Extra Firm","topper":"Firm","range":"Recommended 95 kg and over","desc":"An Extra Firm support mattress under a Firm comfort topper: the strongest load-bearing base with a firm, responsive surface.","mod":88}],"depths":[{"cm":"23","mat":18,"top":5,"name":"Balanced Plush","desc":"18 cm support mattress + 5 cm comfort topper."},{"cm":"28","mat":20,"top":8,"name":"Deep Plush Comfort","desc":"20 cm support mattress + 8 cm comfort topper."}],"covers":[{"key":"cotton","name":"Organic Cotton","tag":"Maximum Breathability","body":"The purest airflow option. Organic cotton is the most breathable natural fibre – ideal for warmer sleepers or warmer climates. Natural, washable, clean. Maximum air circulation at the sleep surface at all times.","img":"https://media.divinedunlop.com/covers/natural-cotton-cover-texture.webp"},{"key":"wool","name":"Double-Sided Cotton / Wool","tag":"Summer and Winter Versatility","body":"Cotton side for summer – maximum airflow. Wool side for winter – the best natural thermal regulator available. Wool also functions as a natural fire barrier, meeting UK and EU hospitality standards without chemical flame retardants.","img":"https://media.divinedunlop.com/covers/cotton-wool-cover-texture.webp"},{"key":"aloe","name":"Aloe Vera Blend","tag":"Elastic, Antibacterial and Plush","body":"Elastic and plush to the touch. Naturally antibacterial. Particularly suited for hotel environments and asthma-sensitive sleepers. The Aloe Vera treatment is integrated into the fibre structure – not a surface coating.","img":"https://media.divinedunlop.com/covers/aloe-vera-cotton-viscose-cover-texture.webp"},{"key":"cashmere","name":"Cashmere + Silver Ions","tag":"Nano-Silver, Anti-static and Refined","body":"Nano-silver ions provide antibacterial and anti-static protection. Cashmere adds a refined, soft handfeel at the contact layer. The highest material quality option for those who prioritise surface feel and hygiene protection simultaneously.","img":"https://media.divinedunlop.com/covers/cashmere-silver-ions-cover-texture.webp"}],"finishes":[{"name":"Separate Covers","tag":"Recommended construction"},{"name":"One Shared Cover","tag":"Alternative preference"}],"finishNote":"Both finishes keep the two firmnesses and cost the same in the shop. Changing the finish keeps every other choice.","mattressSvg":"<svg class=\"gx-mat-svg\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1727 731\" role=\"img\" aria-label=\"Mattress\">\n\n<defs><linearGradient id=\"mat-top-g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"var(--mat-top, #384442)\"/><stop offset=\"1\" stop-color=\"var(--mat-top-2, #263347)\"/></linearGradient></defs>\n<g id=\"mat-faces\" stroke=\"none\">\n<polygon id=\"mat-face-side\" fill=\"var(--mat-side, #262D2A)\" points=\"1101,499 1715,137 1717,139 1714,173 1714,268 1716,280 1108,714\"/>\n<polygon id=\"mat-face-front\" fill=\"var(--mat-front, #202B3C)\" points=\"16,289 995,502 1035,508 1071,508 1086,505 1101,499 1108,714 1091,720 1068,721 988,704 200,497 31,450 20,436 15,413 8,318 8,291 14,275\"/>\n<polygon id=\"mat-face-top\" fill=\"url(#mat-top-g)\" points=\"22,266 103,238 425,136 843,8 869,13 1703,133 1715,137 1101,499 1086,505 1071,508 1035,508 995,502 16,289 14,275\"/>\n</g>\n<g id=\"mat-zones\"></g>\n<g id=\"mat-lines\" fill=\"none\" stroke=\"var(--mat-line, currentColor)\" stroke-width=\"var(--mat-line-width, 1.6)\" stroke-linejoin=\"round\" stroke-linecap=\"round\" vector-effect=\"non-scaling-stroke\" style=\"color: #DDD6C4\"><path d=\"M 22 266 L 103 238 L 425 136 L 843 8 L 869 13 L 1703 133 L 1715 137\"/><path d=\"M 1101 499 L 1086 505 L 1071 508 L 1035 508 L 995 502 L 16 289\"/><path d=\"M 20 436 L 15 413 L 8 318 L 8 291 L 14 275\"/><path d=\"M 1717 139 L 1714 173 L 1714 268 L 1716 280\"/><path d=\"M 31 450 L 200 497 L 988 704 L 1068 721 L 1091 720 L 1108 714\"/><path d=\"M 1101 499 L 1715 137\"/><path d=\"M 1108 714 L 1716 280\"/></g>\n</svg>\n","depthSub":"Two depths of the same system: 18 + 5 cm, or 20 + 8 cm for a deeper comfort profile.","coverSub":"Two steps: first the fabric, then the Cover Finish. Every cover is zip-off and washable at 40°C.","coverFacts":{"height":"Zip-off · washable at 40°C"},"why":{"size":"Every Dual Plush is made to your confirmed specification, not supplied from stock.","firmness":"Each mix pairs a support mattress with a closely related comfort topper. The ranges are recommendations, not limits.","depth":"Two depths of the same system: 18 + 5 cm, or 20 + 8 cm for a deeper comfort profile.","cover":"Two steps: first the fabric, then the Cover Finish. Every cover is zip-off and washable at 40°C.","review":"Every Botanic Dual Plush is prepared to order from your confirmed configuration: size, depth, firmness mix, covers and Cover Finish."},"reviewFacts":["Custom Made to Order","20 Days Delivery","15-Year Warranty","50-Day Trial"],"specialist":{"key":"xfirm","label":"Specialist Model: Orthopaedic Coconut Core","url":"https://divinedunlop.com/products/orthopaedic-coconut-coirs-100-organic-latex","note":"Extra Firm is a specialist route, not a standard BOTANIC configuration"},"rangeNote":"Recommended ranges, not limits. Your body weight sets the starting point; your proportions and your comfort preference refine it.","combined":"Each mix is one system: a support mattress for anatomical support and a closely related comfort topper for adaptive comfort. Choose the mix that matches your body; the ranges are recommendations, not limits."};
/* Firmness rule, EXTRACTED unchanged from the published Divine Firmness Navigator (divine-firmness front release 0.7.0, git 0ea446ec5df0).
   Only the pure decision (weight kg, height cm -> firmness) is taken; none of the 130 KB of scene, sketches or fonts. Generated by tools/build-premium-preview.mjs. */
(function (w) {
  var c={base:{softMax:48,mediumMax:87,firmMax:114,extraFirmMin:115},limits:{weight:[30,250],height:[120,230]},extraWindowsEnabled:true,windows:[{id:'xf_absolute',w:[115,999],h:[0,300],first:'X',second:null,display:'EXTRA FIRM',priority:100},{id:'xf_under_178',w:[107,114],h:[0,177],first:'X',second:null,display:'EXTRA FIRM',priority:95},{id:'firm_xf_tall_107_114',w:[107,114],h:[178,300],first:'F',second:'XF',display:'FIRM',priority:94},{id:'w106_short',w:[106,106],h:[0,169],first:'F',second:'XF',display:'FIRM',priority:93},{id:'w106_mid',w:[106,106],h:[170,187],first:'F',second:null,display:'FIRM',priority:92},{id:'w106_tall',w:[106,106],h:[188,300],first:'F',second:'FM',display:'FIRM',priority:91},{id:'firm_xf_short_88_105',w:[88,105],h:[0,166],first:'F',second:'XF',display:'FIRM',priority:90},{id:'firm_only_mid_88_105',w:[88,105],h:[167,177],first:'F',second:null,display:'FIRM',priority:89},{id:'firm_xf_tall_88_105',w:[88,105],h:[178,300],first:'F',second:'XF',display:'FIRM',priority:88},{id:'dual_first_170_175_72_88',w:[72,88],h:[170,175],first:'FM',second:'M',display:'MEDIUM',priority:87},{id:'dual_first_165_169_75_88',w:[75,88],h:[165,169],first:'FM',second:'M',display:'MEDIUM',priority:86},{id:'medium_first_exact_167_67',w:[67,67],h:[167,167],first:'M',second:'FM',display:'MEDIUM',priority:85},{id:'medium_first_exact_165_61',w:[61,63],h:[165,165],first:'M',second:'FM',display:'MEDIUM',priority:84},{id:'dual_first_61_73_158_165',w:[61,73],h:[158,165],first:'FM',second:'M',display:'MEDIUM',priority:83},{id:'dual_first_73_78_150_169',w:[73,78],h:[150,169],first:'FM',second:'M',display:'MEDIUM',priority:82},{id:'medium_first_170_175_49_60',w:[49,60],h:[170,175],first:'M',second:'FM',display:'MEDIUM',priority:81},{id:'medium_first_81_87_tall',w:[81,87],h:[180,300],first:'M',second:'FM',display:'MEDIUM',priority:80},{id:'medium_first_51_78_h160',w:[51,78],h:[160,300],first:'M',second:'FM',display:'MEDIUM',priority:79},{id:'x_dual_73_80',w:[73,80],h:[150,190],first:'M',second:'FM',display:'MEDIUM',priority:78,extra:true},{id:'x_dual_62_73_shorter',w:[62,73],h:[150,164],first:'M',second:'FM',display:'MEDIUM',priority:75,extra:true},{id:'x_dual_58_63_compact',w:[58,63],h:[158,163],first:'M',second:'FM',display:'MEDIUM',priority:74,extra:true},{id:'x_medium_soft_49_62',w:[49,62],h:[150,164],first:'M',second:'MS',display:'MEDIUM',priority:73,extra:true}]};
  var e={'SOFT':'S','MEDIUM':'M','FIRM':'F','EXTRA FIRM':'X'};
  function Q(bH,aU,aS){return bH>=aU&&bH<=aS;}
  function Y(bG){return Math.round(bG);}
  function D(bJ){if(bJ<=c.base.softMax)return'SOFT';if(bJ<=c.base.mediumMax)return'MEDIUM';if(bJ<=c.base.firmMax)return'FIRM';return'EXTRA FIRM';}
  function L(bJ,aD){const m=c.windows.filter(function(bK){return c.extraWindowsEnabled||!bK.extra;}).sort(function(i,o){return o.priority-i.priority;});for(let aG=0;aG<m.length;aG++){if(Q(bJ,m[aG].w[0],m[aG].w[1])&&Q(aD,m[aG].h[0],m[aG].h[1]))return m[aG];}return null;}
  function ai(bJ,aD){const bI=Y(bJ),aC=Y(aD);if(bI>=100&&bI<=114)return{first:'X',second:'XF',display:'EXTRA FIRM',source:'v5_xf_coir_dual_100_114',locked:true};if(aC>=150&&aC<=210&&bI>=80&&bI<=87)return{first:'F',second:'FM',display:'FIRM',source:'v4_firm_80_87',locked:true};if(bI>=72&&bI<=79&&aC>=170&&aC<=175)return{first:'F',second:'FM',display:'FIRM',source:'v4_firm_72_79_170_175',locked:true};if(bI>=75&&bI<=79&&aC>=165&&aC<=169)return{first:'F',second:'FM',display:'FIRM',source:'v4_firm_75_79_165_169',locked:true};if(aC>=150&&aC<=210&&bI>=115)return{first:'X',second:null,display:'EXTRA FIRM',source:'v4_xf_from_115',locked:true};let bt;const aE=L(bI,aC);if(aE)bt={first:aE.first,second:aE.second,display:aE.display,source:aE.id};else{const p=D(bI);bt={first:e[p],second:null,display:p,source:'base'};}if(bI>=67&&bI<=78&&aC>=150&&aC<=175&&bt.first!=='FM'&&bt.second!=='FM')bt.second='FM';return bt;}
  w.DDFirmnessCore = { limits: c.limits, bands: { softMax: c.base.softMax, mediumMax: c.base.mediumMax, firmMax: c.base.firmMax, extraFirmMin: c.base.extraFirmMin }, recommend: function (weight, height) { var r = ai(weight, height); return { display: r.display, first: r.first, second: r.second, source: r.source }; } };
}(window));
/* SELECTION RULES of the Botanic configuration: one place for the laws the owner set (12 November 2026), shared by the large
   television and the mobile configuration. Pure functions, no page, no store: they decide what the single Add to Bag button
   shows and what the checkout is made of. Formatting of money is left to the screen; nothing here calculates a store price.

   The four choices, in the order the customer makes them: size, firmness, depth, cover.
   The five factors of a price: size, firmness, depth, cover and the promotion Ecwid applies (never its name).

   LAWS
   1. The button is READY only when all four choices are covered. READY lights it (larger, crisp ring); clicking it adds the mattress.
   2. Once the four are covered, changing any one of them keeps the button active: it is READY again for the new configuration.
   3. When the bag holds exactly the four choices, the same button is Go to Checkout (a second click opens the shopping cart).
   4. Whatever is missing is named, so the customer always knows where they are: "Still to choose: Size · Cover".
   5. Go to Checkout opens the SHOPPING CART (Ecwid's own protocol). The order there is built by Ecwid and Equity from the four
      choices and the promotion; the five factors are its lines. The customer enters the e-mail in the cart, then continues to
      checkout. A coupon or an e-mail code is entered there, never here.

   Each choice is an object with a key that identifies the choice (a value, an index or a label); a missing choice is null/undefined. */
(function (g) {
  'use strict';
  var ORDER = [['size', 'Size'], ['firmness', 'Firmness'], ['depth', 'Depth'], ['cover', 'Covers'], ['finish', 'Cover Finish']];
  var ORDER_SHOP = [ORDER[0], ORDER[2], ORDER[1], ORDER[3], ORDER[4]];   // the shop's five options

  /* the names of the choices that are still missing, in the customer's order */
  function missing(sel, order) {
    return (order || ORDER).filter(function (o) { return !(sel && sel[o[0]] && sel[o[0]].key != null && sel[o[0]].key !== ''); }).map(function (o) { return o[1]; });
  }
  function complete(sel) { return missing(sel).length === 0; }

  /* identifies one whole configuration; '' while anything is missing */
  function signature(sel) {
    if (!complete(sel)) return '';
    return ORDER.map(function (o) { return o[0] + '=' + sel[o[0]].key; }).join('|');
  }

  /* the face of the one bag button.
     bagSig: the signature Ecwid confirmed as being in the bag (or '' when nothing is in the bag). */
  function bagFace(sel, bagSig, order) {   // order (optional): the order the screen asks in; the large television asks Size, Depth, Firmness, Cover like the shop's own options
    if (!complete(sel)) return { face: 'add', enabled: false, ready: false, text: 'Add to Bag', guide: 'Still to choose: ' + missing(sel, order).join(' · ') };
    if (bagSig && bagSig === signature(sel)) return { face: 'checkout', enabled: true, ready: false, text: 'Go to Checkout', guide: 'Added to your bag' };
    return { face: 'add', enabled: true, ready: true, text: 'Add to Bag', guide: bagSig ? 'Your new choice is not in the bag yet: Add to Bag again' : 'Ready to order: every choice is made' };
  }

  /* the lines the shopping cart is built from: the five factors, in order, and the promotion as the store shows it */
  function checkoutLines(sel, promoPct) {
    var lines = ORDER.map(function (o) { return { factor: o[1], value: sel && sel[o[0]] ? sel[o[0]].label : null }; });
    lines.push({ factor: 'Promotion', value: promoPct ? 'Save ' + promoPct + '%' : null });
    return lines;
  }

  var api = { ORDER: ORDER, ORDER_SHOP: ORDER_SHOP, missing: missing, complete: complete, signature: signature, bagFace: bagFace, checkoutLines: checkoutLines };
  g.DDRules = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
}(typeof window !== 'undefined' ? window : globalThis));

/* Ecwid synchronisation adapter (PROPOSAL, NOT DEPLOYED).  window.DDSync
 *
 * The guided panel is only a presentation layer. The native Ecwid <select>s stay the single source of truth:
 *   panel -> Ecwid : set(role, which) chooses the native choice and fires `input` and `change` exactly as a person would
 *   Ecwid -> panel : any change to a native control (by the visitor, by Ecwid, by the television) is observed and reported
 * It computes no price. It reads the price text Ecwid renders. It never touches Add to Bag.
 *
 * Observed on the real page (tests/live/options-probe.cjs): the option nodes and the price node survive a change; the price
 * follows about 0.7 s later; Ecwid exposes OnProductSelectedOptionsChanged; on a slow phone TWO live product pages can exist,
 * each with its own state, so the active instance is resolved, never assumed.
 *
 * ES5, no dependencies.
 */
(function (w, d) {
  'use strict';
  var ROLES = [
    { role: 'size', re: /size/i },
    { role: 'depth', re: /depth|height/i },
    { role: 'firmness', re: /firm/i },
    { role: 'finish', re: /cover\s*finish/i },
    { role: 'cover', re: /cover/i }
  ];
  function roleOf(title) { for (var i = 0; i < ROLES.length; i++) if (ROLES[i].re.test(title)) return ROLES[i].role; return null; }
  function text(e) { return (e && e.textContent || '').replace(/\s+/g, ' ').trim(); }
  function each(l, f) { for (var i = 0; i < l.length; i++) f(l[i], i); }

  function Sync(opts) {
    this.opts = opts || {};
    this.subs = []; this.busy = 0; this.last = null; this.touched = null; this.mo = null; this.timer = null; this.dead = false;
    var self = this;
    this._pointer = function (e) { self.touched = e.target; };
    d.addEventListener('pointerdown', this._pointer, true); d.addEventListener('focusin', this._pointer, true);
    this._change = function (e) {
      var t = e.target; if (!t || t.tagName !== 'SELECT') return;
      var blk = t.closest && t.closest('.details-product-option'); if (!blk) return;
      self._emit(self.busy ? 'panel' : 'native', roleOf(text(blk.querySelector('.details-product-option__title, .form-control__label, label'))));
    };
    d.addEventListener('change', this._change, true);
    try { if (w.Ecwid && w.Ecwid.OnProductSelectedOptionsChanged) w.Ecwid.OnProductSelectedOptionsChanged.add(function () { self._schedule('ecwid-event'); }); } catch (e) { /* optional */ }
    try { if (w.Ecwid && w.Ecwid.OnPageLoaded) w.Ecwid.OnPageLoaded.add(function () { self._schedule('page-loaded'); }); } catch (e) { /* optional */ }
    this.mo = new MutationObserver(function () { self._schedule('dom'); });
    this.mo.observe(d.body, { subtree: true, childList: true, characterData: true });
  }

  /* The live product page. With more than one (slow phone), prefer the instance the visitor touched, else the one in the
     popup layer (the one on top), else the first. */
  Sync.prototype.root = function () {
    var pages = d.querySelectorAll('.ec-store__product-page');
    if (!pages.length) return d;
    if (pages.length === 1) return pages[0];
    var t = this.touched, i;
    if (t) for (i = 0; i < pages.length; i++) if (pages[i].contains(t)) return pages[i];
    for (i = 0; i < pages.length; i++) if (pages[i].closest('.ecwid-popup')) return pages[i];
    return pages[0];
  };
  Sync.prototype.instances = function () { return d.querySelectorAll('.ec-store__product-page').length || 1; };

  Sync.prototype.blocks = function () {
    var out = {}, r = this.root();
    each(r.querySelectorAll('.details-product-option'), function (b) {
      var sel = b.querySelector('select'); if (!sel) return;
      var role = roleOf(text(b.querySelector('.details-product-option__title, .form-control__label, label')));
      if (role && !out[role]) out[role] = { block: b, select: sel };
    });
    return out;
  };

  Sync.prototype.priceNode = function () { return this.root().querySelector('.details-product-price__value'); };
  /* Ecwid's own earlier price (struck through) and discount note: present only while the store shows a promotion. Read as text, never calculated. */
  Sync.prototype.compareNode = function () { return this.root().querySelector('.details-product-price-compare__container s'); };
  Sync.prototype.discountNode = function () { return this.root().querySelector('.product-details__product-price-discount'); };

  /* A plain snapshot: what each native option says now, which choices it offers, the price text. */
  Sync.prototype.read = function () {
    var bl = this.blocks(), s = { options: {}, price: text(this.priceNode()), compare: text(this.compareNode()), discount: text(this.discountNode()), instances: this.instances(), found: false };
    for (var role in bl) {
      var sel = bl[role].select, o = sel.options[sel.selectedIndex];
      var chosen = !!(o && sel.selectedIndex > 0 && !/^(please choose|select)/i.test(o.text));
      s.found = true;
      s.options[role] = { chosen: chosen, label: chosen ? o.text.replace(/\s+/g, ' ').trim() : '', value: sel.value, choices: [] };
      for (var i = 0; i < sel.options.length; i++) {
        var c = sel.options[i]; if (!i && /^(please choose|select)/i.test(c.text)) continue;
        s.options[role].choices.push({ value: c.value, label: c.text.replace(/\s+/g, ' ').trim(), disabled: !!c.disabled });
      }
    }
    return s;
  };

  /* Choose a native value. `which` is a value, a label, a RegExp or a function(choice)->bool. Resolves {ok, reason}. */
  Sync.prototype.set = function (role, which) {
    var self = this, bl = this.blocks(), b = bl[role];
    return new Promise(function (resolve) {
      if (!b) return resolve({ ok: false, reason: 'no-native-option' });
      var sel = b.select, pick = null, i;
      for (i = 0; i < sel.options.length; i++) {
        var o = sel.options[i], lab = o.text.replace(/\s+/g, ' ').trim();
        var hit = typeof which === 'function' ? which({ value: o.value, label: lab }) : which instanceof RegExp ? which.test(lab) : (o.value === which || lab === which);
        if (hit && !o.disabled && !/^(please choose|select)/i.test(lab)) { pick = o; break; }
      }
      if (!pick) return resolve({ ok: false, reason: 'choice-unavailable' });
      self.busy++;
      try { sel.value = pick.value; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); }
      finally { setTimeout(function () { self.busy = Math.max(0, self.busy - 1); }, 50); }
      var t0 = Date.now();
      (function check() {
        var now = self.blocks()[role];
        if (now && now.select.value === pick.value) return resolve({ ok: true, label: pick.text.replace(/\s+/g, ' ').trim() });
        if (Date.now() - t0 > (self.opts.verifyMs || 2000)) return resolve({ ok: false, reason: 'not-reflected' });
        setTimeout(check, 80);
      })();
    });
  };
  Sync.prototype.clear = function (role) { var b = this.blocks()[role]; if (!b) return; var self = this; self.busy++; b.select.selectedIndex = 0; b.select.dispatchEvent(new Event('input', { bubbles: true })); b.select.dispatchEvent(new Event('change', { bubbles: true })); setTimeout(function () { self.busy = Math.max(0, self.busy - 1); }, 50); };

  /* The panel can be shown only when the native options exist. Resolves false after `timeout` ms: the panel then stays
     unavailable and the standard Ecwid controls remain the way to configure (nothing is hidden or removed by this module). */
  Sync.prototype.ready = function (timeout) {
    var self = this;
    return new Promise(function (resolve) {
      var t0 = Date.now();
      (function poll() { if (self.read().found) return resolve(true); if (Date.now() - t0 > (timeout || 8000)) return resolve(false); setTimeout(poll, 150); })();
    });
  };

  Sync.prototype.onChange = function (fn) { this.subs.push(fn); var s = this; return function () { s.subs = s.subs.filter(function (x) { return x !== fn; }); }; };
  Sync.prototype._schedule = function (why) { var self = this; if (this.timer) return; this.timer = setTimeout(function () { self.timer = null; self._emit(why, null, true); }, 120); };
  Sync.prototype._emit = function (source, role, onlyIfDifferent) {
    if (this.dead) return;
    var s = this.read(), key = JSON.stringify([s.price, s.compare, s.discount, s.instances, Object.keys(s.options).map(function (k) { return s.options[k].value; })]);
    if (onlyIfDifferent && key === this.last) return;
    this.last = key;
    for (var i = 0; i < this.subs.length; i++) { try { this.subs[i](s, { source: source, role: role }); } catch (e) { /* a subscriber must not break the others */ } }
  };
  Sync.prototype.destroy = function () {
    this.dead = true; this.subs = [];
    d.removeEventListener('pointerdown', this._pointer, true); d.removeEventListener('focusin', this._pointer, true); d.removeEventListener('change', this._change, true);
    if (this.mo) this.mo.disconnect();
  };

  w.DDSync = { create: function (o) { return new Sync(o); }, roleOf: roleOf };
}(window, document));

  window.__DDPHONE_RUN = function () {
/* GRAPHITE BLUE guided configuration (PREVIEW, not deployed). One full-height screen per step, four side pillars, a bottom
   selection panel. Native Ecwid <select>s stay the single source of truth, through DDSync. Prices are Ecwid's text, never computed.
   Firmness guidance comes from DDFirmnessCore (extracted from the published Firmness Navigator). */
(function (w, d) {
  'use strict';
  var D = w.DDDATA, core = w.DDFirmnessCore, sync = w.DDSync.create();
  var STEPS = ['size', 'depth', 'firmness', 'cover'], NAMES = { size: 'Size', firmness: 'Firmness', depth: 'Depth', cover: 'Covers' };
  var S = { open: false, step: 'size', native: null, ready: false, weight: null, height: null, upd: false, before: '', timer: null, mode: 'gx', cart: false, bagSig: '' };
  var root = d.getElementById('cfg');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function first(s) { var m = /^(.*?[.!?])(\s|$)/.exec(s || ''); return m ? m[1] : s; }

  /* ---------- reading Ecwid's answers ---------- */
  function dims(label) { var m = /(\d{2,3})\s*[x×]\s*(\d{2,3})/.exec(label); return m ? [+m[1], +m[2]] : null; }
  function group(wd) { return wd <= 100 ? 'SINGLE' : wd <= 140 ? 'DOUBLE' : wd <= 160 ? 'KING' : 'SUPERKING · EMPEROR'; }
  function fKey(l) { l = l.toUpperCase(); return /EXTRA/.test(l) ? 'power' : /SOFT/.test(l) ? 'light' : /FIRM/.test(l) ? 'safe' : ''; }   // the three approved mixes
  function cKey(l) { l = l.toLowerCase(); return /cashmere/.test(l) ? 'cashmere' : /aloe/.test(l) ? 'aloe' : /wool/.test(l) ? 'wool' : /cotton/.test(l) ? 'cotton' : ''; }
  function dKey(l) { var m = /(\d{2})\s*cm/.exec(l); return m ? m[1] : ''; }
  function opt(r) { var o = S.native && S.native.options[r]; return o && o.chosen ? o : null; }
  function chosen(r) { return r === 'cover' ? (opt('cover') && opt('finish') ? opt('cover') : null) : opt(r); }   // Covers counts only with the fabric AND the Cover Finish
  function label(r) {
    var c = chosen(r); if (!c) return '';
    if (r === 'size') { var dm = dims(c.label); return dm ? dm[0] + ' × ' + dm[1] + ' cm' : 'Another size'; }
    if (r === 'depth') return dKey(c.label) + ' cm';
    if (r === 'firmness') { var mm = mixOf(fKey(c.label)); return mm ? mm.mix + ' · ' + mm.mattress + ' + ' + mm.topper : c.label; }
    var cv = D.covers.filter(function (x) { return x.key === cKey(c.label); })[0], fn = opt('finish'); return (cv ? cv.name : c.label) + (fn ? ' · ' + (/separate/i.test(fn.label) ? 'Separate Covers' : 'One Shared Cover') : '');
  }

  /* the number inside one of Ecwid's price texts: £1 003 · £1,003.50 · 1.003,50 € */
  function ddNum(t) {
    var s = String(t || '').replace(/[\s\u00a0\u202f]/g, '').replace(/[^\d.,]/g, ''); if (!s) return NaN;
    var c = s.lastIndexOf(','), d = s.lastIndexOf('.'), k = Math.max(c, d); if (k < 0) return +s;
    var frac = s.length - k - 1;
    if ((c >= 0 && d >= 0) || frac <= 2) return +(s.slice(0, k).replace(/[.,]/g, '') + '.' + s.slice(k + 1));
    return +s.replace(/[.,]/g, '');
  }
  /* { amount: '£100', pct: 10 } when the shop shows an earlier, higher price; otherwise null */
  function ddSave(cur, old) {
    var a = ddNum(old), b = ddNum(cur); if (!(a > b) || !(b > 0)) return null;
    var diff = a - b, c = String(cur), pre = (c.match(/^[^\d]*/) || [''])[0].replace(/[\s\u00a0]+$/, ''), post = pre ? '' : ((c.match(/[^\d]*$/) || [''])[0]);
    var sep = /\d[\s\u00a0\u202f]\d{3}/.test(c) ? ' ' : /\d,\d{3}/.test(c) ? ',' : '';
    var two = /[.,]\d{2}\s*[^\d]*$/.test(c) || Math.abs(diff - Math.round(diff)) > 0.004, n = two ? diff.toFixed(2) : String(Math.round(diff));
    var parts = n.split('.'); parts[0] = parts[0].replace(/\B(?=(\d{3})+$)/g, sep || '');
    return { amount: pre + parts.join('.') + post, pct: Math.round(diff / a * 100) };
  }
  function done() { return STEPS.filter(function (r) { return chosen(r); }).length; }
  function nextOpen() { for (var i = 0; i < 4; i++) if (!chosen(STEPS[i])) return STEPS[i]; return 'review'; }
  function startingOnly() { return chosen('size') && !chosen('firmness') && !chosen('cover') && !chosen('depth'); }

  /* ---------- step bodies ---------- */
  function bodySize() {
    var o = S.native.options.size, g = {}, order = ['SINGLE', 'DOUBLE', 'KING', 'SUPERKING · EMPEROR'], cur = chosen('size'), n = 0, h = '';
    o.choices.forEach(function (c) { var dm = dims(c.label); if (!dm) return; n++; (g[group(dm[0])] = g[group(dm[0])] || []).push({ c: c, dm: dm }); });
    S.sizeCount = n;
    order.forEach(function (name) {
      if (!g[name]) return;
      h += '<div class="gx-grp"><h3>' + name + '</h3><div class="gx-chips">' + g[name].map(function (x) {
        var on = cur && cur.value === x.c.value;
        return '<button class="gx-chip" data-act="pick" data-role="size" data-value="' + esc(x.c.value) + '" aria-pressed="' + !!on + '" aria-label="' + esc(x.c.label.replace(/\s*\(\+[^)]*\)/, '')) + '">' + x.dm[0] + '×' + x.dm[1] + '</button>';
      }).join('') + '</div></div>';
    });
    return h + '<div class="gx-note"><span>All dimensions in cm</span><a href="https://divinedunlop.com/customsizes" target="_blank" rel="noopener">Custom sizes</a></div>';
  }
  /* ===== BOTANIC DUAL PLUSH (Revision 01, C2): the phone steps. No weight or height input: the three approved mixes are shown with
     their composition, their recommended range and the combined-comfort logic, and the customer chooses. ===== */
  function mixOf(k) { return D.mixes.filter(function (m) { return m.k === k; })[0] || null; }
  function stack(top, mat, mx, w) {   // the system in proportion: topper over mattress, the firmness as pore density
    var R = { 'Soft': 3, 'Medium': 2.4, 'Firm': 1.8, 'Extra Firm': 1.3 }, k = 3.1, W = w || 150, ht = top * k, hm = mat * k, y = 4, id = 'p' + Math.round(Math.random() * 1e6);
    var pat = function (n, f) { var r = R[f] || 2; return '<pattern id="' + id + n + '" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="' + r + '" fill="#C9C19A"/></pattern>'; };
    return '<svg class="dp-stack" viewBox="0 0 ' + (W + 4) + ' ' + (ht + hm + 12) + '" aria-hidden="true"><defs>' + pat('a', mx && mx.topper) + pat('b', mx && mx.mattress) + '</defs>' +
      '<rect x="2" y="' + y + '" width="' + W + '" height="' + ht + '" rx="5" fill="#F2EFD9" stroke="#4B4732" stroke-width="1.4"/><rect x="4" y="' + (y + 2) + '" width="' + (W - 4) + '" height="' + (ht - 4) + '" rx="4" fill="url(#' + id + 'a)"/>' +
      '<rect x="2" y="' + (y + ht + 3) + '" width="' + W + '" height="' + hm + '" rx="5" fill="#E7E2C4" stroke="#4B4732" stroke-width="1.4"/><rect x="4" y="' + (y + ht + 5) + '" width="' + (W - 4) + '" height="' + (hm - 4) + '" rx="4" fill="url(#' + id + 'b)"/></svg>';
  }
  function depthNow() { var c = chosen('depth'); var k = c ? dKey(c.label) : '23'; return D.depths.filter(function (x) { return x.cm === k; })[0] || D.depths[0]; }
  function bodyFirm() {
    var o = S.native.options.firmness, cur = chosen('firmness'), curK = cur ? fKey(cur.label) : '', dp = depthNow(), h = '<p class="gx-desc dp-comb">' + esc(D.combined) + '</p><div class="dp-mixes">';
    D.mixes.forEach(function (m) {
      var ch = o.choices.filter(function (x) { return fKey(x.label) === m.k; })[0]; if (!ch) return;
      h += '<button class="gx-card dp-mix" data-act="pick" data-role="firmness" data-value="' + esc(ch.value) + '" aria-pressed="' + (curK === m.k) + '" aria-label="' + esc(m.mix + ': ' + m.mattress + ' mattress with a ' + m.topper + ' topper, ' + m.range) + '">' +
        '<span class="dp-mt"><b>' + esc(m.mix) + '</b><i>' + esc(m.mattress + ' + ' + m.topper) + '</i></span>' + stack(dp.top, dp.mat, m, 110) + '<span class="dp-rg">' + esc(m.range) + '</span><span class="dp-ds">' + esc(m.desc) + '</span>' + (m.mod ? '<em>+£' + m.mod + ' in the shop</em>' : '') + '</button>';
    });
    return h + '</div><p class="gx-desc">' + esc(D.rangeNote) + '</p>';
  }
  function bodyDepth() {
    var o = S.native.options.depth, cur = chosen('depth'), curK = cur ? dKey(cur.label) : '', mx = chosen('firmness') ? mixOf(fKey(chosen('firmness').label)) : null, h = '<div class="dp-depths">';
    D.depths.forEach(function (x) {
      var ch = o.choices.filter(function (c) { return dKey(c.label) === x.cm; })[0]; if (!ch) return;
      h += '<button class="gx-bar dp-depth" data-act="pick" data-role="depth" data-value="' + esc(ch.value) + '" aria-pressed="' + (curK === x.cm) + '">' + stack(x.top, x.mat, mx, 120) + '<span class="n"><b>' + x.cm + ' cm</b> ' + esc(x.mat + ' + ' + x.top + ' cm') + '</span><span class="dp-ds">' + esc(x.name) + '</span></button>';
    });
    var sel = D.depths.filter(function (x) { return x.cm === curK; })[0];
    return h + '</div><p class="gx-desc">' + esc(sel ? sel.desc : D.depthSub) + '</p>';
  }
  var PAT = { cotton: 'p-cotton', wool: 'p-wool', aloe: 'p-aloe', cashmere: 'p-cash' };
  function bodyCover() {   // two stages in one step: the fabric, then the Cover Finish (Covers is done only when both are chosen)
    var o = S.native.options.cover, cur = opt('cover'), curK = cur ? cKey(cur.label) : '', h = '<p class="dp-stage">1 · Fabric</p><div class="gx-2">';
    D.covers.forEach(function (c) {
      var ch = o.choices.filter(function (x) { return cKey(x.label) === c.key; })[0]; if (!ch) return;
      h += '<button class="gx-cov" data-act="pick" data-role="cover" data-value="' + esc(ch.value) + '" aria-pressed="' + (curK === c.key) + '"><svg viewBox="0 0 64 64" preserveAspectRatio="none" aria-hidden="true"><rect width="64" height="64" fill="url(#' + PAT[c.key] + ')"/></svg>' + (c.img ? '<img src="' + esc(c.img) + '" alt="" loading="lazy" decoding="async">' : '') + '<span>' + esc(c.name) + '</span></button>';
    });
    h += '</div>';
    var fo = S.native.options.finish, fc = opt('finish');
    if (fo && cur) {
      h += '<p class="dp-stage">2 · Cover Finish</p><div class="dp-fins">' + D.finishes.map(function (f, i) {
        var ch = fo.choices.filter(function (x) { return (i ? /under\s+one|one\s+cover|shared/i : /separate/i).test(x.label); })[0]; if (!ch) return '';
        return '<button class="gx-card dp-fin' + (i ? '' : ' rec') + '" data-act="pick" data-role="finish" data-value="' + esc(ch.value) + '" aria-pressed="' + !!(fc && fc.value === ch.value) + '"><span class="dp-fs dp-fs' + i + '"><i></i><i></i></span><b>' + esc(f.name) + '</b><small>' + esc(f.tag) + '</small></button>';
      }).join('') + '</div><p class="gx-desc">' + esc(D.finishNote) + '</p>';
    } else h += '<p class="gx-desc">' + esc(D.coverSub) + '</p>';
    return h;
  }
  function bodyReview() {
    var mx = chosen('firmness') ? mixOf(fKey(chosen('firmness').label)) : null, dp = depthNow();
    var h = '<div class="dp-rvs">' + stack(dp.top, dp.mat, mx, 200) + '</div><ul class="gx-rv">';
    STEPS.forEach(function (r) { var c = chosen(r); h += '<li><span>' + NAMES[r] + '</span><b>' + (c ? esc(label(r)) : 'Not chosen yet') + '</b><button data-act="go" data-step="' + r + '">' + (c ? 'Change' : 'Choose') + '</button></li>'; });
    h += '</ul>'; D.reviewFacts.forEach(function (f) { h += '<p class="gx-desc">' + esc(f) + '</p>'; });
    return h;
  }
  function patchFirm() {}
  var BODY = { size: bodySize, firmness: bodyFirm, depth: bodyDepth, cover: bodyCover, review: bodyReview };
  var TITLE = { size: 'Choose Your Size', firmness: 'Choose <b>Your Firmness Mix</b>', depth: 'Choose Your Depth', cover: 'Choose Your Covers', review: 'Review Your <b>Order</b>' };
  function sub() {
    if (S.step === 'size') return (S.sizeCount || 22) + ' dimensions · Custom made to order';
    if (S.step === 'firmness') return first(D.firmness.sub);
    if (S.step === 'depth') return first(D.depthSub);
    if (S.step === 'cover') return first(D.coverSub);
    return D.keyFeatures.filter(function (k) { return /Custom Made|Delivery/.test(k); }).join(' · ');
  }

  /* ---------- chrome: pillars, bottom panel ---------- */
  function rail() {
    return '<nav class="gx-rail" aria-label="Steps">' + STEPS.map(function (s, i) { var dn = chosen(s), cur = S.step === s; return '<button class="pil' + (cur ? ' cur' : '') + (dn ? ' done' : '') + '" data-act="go" data-step="' + s + '" aria-current="' + (cur ? 'step' : 'false') + '" aria-label="' + NAMES[s] + (dn ? ', chosen' : '') + '"><i>' + (dn ? '✓' : '0' + (i + 1)) + '</i><span>' + NAMES[s] + '</span></button>'; }).join('') + '</nav>';
  }
  /* the header's leaf (divine-hero .ddh__leaf: fresh green, two opposite round corners, one pale vein), as a small static mark */
  var LEAF = '<svg class="lf" viewBox="0 0 28 20" aria-hidden="true"><defs><linearGradient id="lfg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6E8601"/><stop offset="1" stop-color="#6E8601"/></linearGradient></defs><g transform="rotate(-28 14 10)"><path d="M2 16C2 7 8 3 26 3C26 12 19 16 2 16Z" fill="url(#lfg)"/><path d="M5 14.5L22 4.6" stroke="#fff" stroke-opacity=".5" stroke-width="1" stroke-linecap="round"/></g></svg>';
  function dock() {
    var n = S.native, st = S.step, rv = st === 'review', cur = rv ? null : chosen(st), size = chosen('size'), only = startingOnly();
    var others = STEPS.filter(function (r) { return r !== st && chosen(r); }).map(label).join(' · ');
    var left = rv ? done() + ' of 4 chosen' : (cur ? label(st) : '—');
    var price = n.price, cmp = n.compare, dsc = n.discount, sv = ddSave(n.price, n.compare), contact = size && !dims(size.label);
    var pv = contact ? 'Contact us' : (!size ? '—' : price);   // the shop's £0 base is never shown as a price
    var pl = rv || !only ? 'Your price' : 'Starting price';
    var miss = DDRules.missing(selNow(), DDRules.ORDER_SHOP);
    var cap = miss.length ? 'Still to choose: ' + miss.join(' · ') : cmp && !contact ? (only ? '23 cm base depth · Discount included' : (sv ? 'You save ' + sv.amount + ' (' + sv.pct + '%) · Discount included' : 'Discount included · Price from the shop')) : (only ? '23 cm base depth · Price from the shop' : 'Price from the shop');
    var nxt = { size: 'Continue to <b>Depth</b>', depth: 'Continue to <b>Firmness</b>', firmness: 'Continue to <b>Covers</b>', cover: 'Review Your <b>Order</b>', review: done() === 4 ? (bagged() ? 'Go to <b>Checkout</b>' : 'Add to <b>Bag</b>') : 'See <b>the standard options</b>' }[st];
    var dis = !rv && !cur;
    return '<section class="gx-dock' + (st === 'firmness' ? ' gx-dock--firm' : '') + '" aria-label="Your selection"><div class="gx-sel"><div><small>' + (rv ? 'Your configuration' : 'Your selection') + '</small><b>' + esc(left) + '</b>' + (others ? '<em>' + esc(others) + '</em>' : '') + '</div><div class="gx-r' + (S.upd ? ' upd' : '') + '"><small>' + pl + '</small>' + ((dsc || cmp) && !contact ? '<span class="gx-promo">' + (dsc ? '<span class="gx-sv">' + esc(dsc) + '</span>' : '') + (cmp ? '<s class="gx-old">' + esc(cmp) + '</s>' : '') + '</span>' : '') + '<b>' + (st === 'firmness' ? LEAF : '') + esc(pv) + '</b></div></div><p class="gx-cap">' + esc(cap) + '</p><button class="gx-btn' + (rv && done() === 4 ? ' gx-btn--bag' + (bagged() ? '' : ' gx-btn--ready') : '') + '" data-act="next" aria-disabled="' + dis + '">' + nxt + '</button><button class="gx-alt" data-act="native">Use the standard menus instead</button></section>';
  }

  function render() {
    if (!S.ready) return;
    var cta = d.getElementById('cfg-cta'), n = done();
    cta.innerHTML = '<button class="btn btn--p cta" data-act="open">' + (n ? 'Continue configuring · ' + n + ' of 4' : 'Configure Your Dual Plush') + '</button>';
    d.documentElement.classList.toggle('gal-small', S.open); d.documentElement.classList.toggle('cfg-open', S.open);
    if (!S.open) { root.innerHTML = ''; root.className = 'cfg'; return; }
    var idx = STEPS.indexOf(S.step), body = d.querySelector('.gx-body'), st = body ? body.scrollTop : 0;
    root.className = 'cfg cfg--gx open';
    root.innerHTML = '<div class="gx" role="dialog" aria-modal="true" aria-label="Configure your Botanic Dual Plush">' + rail() + '<div class="gx-main"><div class="gx-top">' + (S.step === 'firmness' ? '<b class="fr">Dual Plush <strong>Firmness Mix</strong></b>' : '<b>Botanic Dual Plush</b>') + '<span>' + (S.step === 'review' ? 'Review' : '0' + (idx + 1) + ' / 04') + '<button class="gx-x" data-act="close" aria-label="Close configuration">×</button></span></div><div><h2 tabindex="-1"' + (S.step === 'review' ? ' class="rv"' : S.step === 'firmness' ? ' class="fw"' : '') + '>' + TITLE[S.step] + '</h2><p class="gx-sub">' + esc(sub()) + '</p></div><div class="gx-body">' + BODY[S.step]() + '</div>' + dock() + '</div></div>';
    var nb = d.querySelector('.gx-body'); if (nb) nb.scrollTop = st;
  }

  /* ---------- actions ---------- */
  function go(s) { S.step = s; render(); }
  function fail(reason) { var t = d.getElementById('toast'); t.textContent = 'That choice could not be applied (' + reason + '). Use the standard option below instead.'; t.classList.add('on'); setTimeout(function () { t.classList.remove('on'); }, 3200); }
  root.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]'); if (!t) return; var a = t.getAttribute('data-act');
    if (a === 'pick') {
      S.before = S.native.price; S.upd = true; clearTimeout(S.timer); S.timer = setTimeout(function () { S.upd = false; render(); }, 1500);
      sync.set(t.getAttribute('data-role'), t.getAttribute('data-value')).then(function (r) { if (!r.ok) { S.upd = false; fail(r.reason); render(); } });
      render();
    } else if (a === 'go') go(t.getAttribute('data-step'));
    else if (a === 'next') {
      if (t.getAttribute('aria-disabled') === 'true') return;
      if (S.step === 'review') return done() === 4 ? (bagged() ? gotoCheckout() : addToBag()) : toNative();
      var i = STEPS.indexOf(S.step); go(i < 3 ? STEPS[i + 1] : 'review');
    } else if (a === 'close') { S.open = false; render(); }
    else if (a === 'native') toNative();
  });
  /* Add to Bag presses Ecwid's own button (Ecwid validates and adds); the button turns into Go to Checkout only when Ecwid's own cart event reports the product in the cart */
  /* the four choices as the rules see them (laws: engine/selection-rules.js) */
  function selNow() { var o = S.native && S.native.options || {}, out = {}; ['size', 'firmness', 'depth', 'cover', 'finish'].forEach(function (k) { out[k] = o[k] && o[k].chosen ? { key: o[k].value, label: o[k].label } : null; }); return out; }
  function sigNow() { return DDRules.signature(selNow()); }
  function bagged() { return !!S.cart && !!S.bagSig && S.bagSig === sigNow(); }
  function nativeBag() { var all = d.querySelectorAll('button'); for (var i = 0; i < all.length; i++) { var b = all[i]; if (!root.contains(b) && /^\s*add to (bag|cart)\s*$/i.test(b.textContent)) return b; } return null; }
  function addToBag() { var b = nativeBag(); if (!b) return toNative(); S.bagSig = sigNow(); b.click(); }
  /* Go to Checkout opens the shopping cart: the order there is built by Ecwid (and Equity) from the four choices and the promotion; the customer enters the e-mail in the cart and continues to checkout, per Ecwid's protocol */
  function gotoCheckout() { if (w.Ecwid && w.Ecwid.openPage) w.Ecwid.openPage('cart'); }
  if (w.Ecwid && w.Ecwid.OnCartChanged) w.Ecwid.OnCartChanged.add(function (c) { S.cart = !!(c && c.productsQuantity > 0); render(); });
  function toNative() {
    var role = S.step === 'review' ? 'size' : S.step; S.open = false; render();
    var b = sync.blocks()[role]; var tgt = b ? b.block : d.getElementById('native');
    tgt.scrollIntoView({ block: 'center' }); if (b) b.select.focus({ preventScroll: true });
  }
  /* sliders: update only what depends on them, never replace the slider being dragged */
  root.addEventListener('input', function (e) {
    var t = e.target; var k = t.getAttribute && t.getAttribute('data-k'); if (!k) return;
    S[k] = +t.value; var v = d.getElementById(k === 'weight' ? 'gwv' : 'ghv'); if (v) v.textContent = S[k] + (k === 'weight' ? ' kg' : ' cm');
    patchFirm();
  });
  d.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('#cfg-cta [data-act="open"]'); if (!t) return; S.open = true; S.step = nextOpen() === 'review' ? 'size' : nextOpen(); render(); var h = root.querySelector('h2'); if (h) h.focus({ preventScroll: true }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && S.open) { S.open = false; render(); } });
  root.addEventListener('error', function (e) { if (e.target && e.target.tagName === 'IMG') e.target.remove(); }, true);   /* texture not reachable: the pattern behind it stays */

  /* ---------- Ecwid -> panel ---------- */
  sync.onChange(function (s, info) { S.native = s; if (s.price !== S.before && S.upd) { S.upd = false; clearTimeout(S.timer); } render(); var pv = d.getElementById('pv-src'); if (pv) pv.textContent = info.source; });
  sync.ready(6000).then(function (ok) { S.ready = ok; if (!ok) { root.innerHTML = '<p class="fine">Guided configuration is unavailable; use the standard options below.</p>'; return; } S.native = sync.read(); render(); });
  w.__cfg = { state: S, sync: sync, set: function () {} };
}(window, document));

  };
})();
/* Botanic Dual Plush Experience: the phone layer's host on the Ecwid product page (inherited unchanged from Botanic).
 *
 * Phones only (shortest screen side under 600 px). On a listed product it adds the approved guided configuration (the "Configure Your
 * Mattress" button above Ecwid's own options, a full-screen step-by-step panel) and recolours the shop's own description to the
 * approved palette. Ecwid stays the executor: the panel sets Ecwid's own dropdowns (DDSync), shows Ecwid's own price, presses Ecwid's
 * own Add to Bag only when the customer does, and opens Ecwid's cart. The description's text is never changed.
 * ?ddtv=off switches everything off; ?ddtv=phone forces the layer on a larger screen (review only).
 */
(function (global, doc) {
  'use strict';
  var q = (global.location && global.location.search) || '';
  if (/[?&]ddtv=off\b/.test(q) || global.DDPHONE) return;
  var CFG = global.__DDPHONE_CONFIG || {};
  var PRODUCTS = (global.__ddtvAllow || CFG.products || []).map(Number);
  var mounted = null, started = false;

  function isPhone() { var s = global.screen || {}; return /[?&]ddtv=phone\b/.test(q) || Math.min(s.width || 9999, s.height || 9999) < (CFG.phoneMaxShortSide || 600); }
  function shopRoot() {
    var c = doc.querySelectorAll('.product-details');
    for (var i = 0; i < c.length; i++) if (c[i].offsetParent || c[i].getClientRects().length) return c[i];
    return c[0] || null;
  }
  function style() {
    if (doc.getElementById('ddphone-css')) return;
    var st = doc.createElement('style'); st.id = 'ddphone-css'; st.textContent = global.__DDPHONE_CSS; (doc.head || doc.documentElement).appendChild(st);
    /* owner, 26 Nov (iPad): Safari holds back the page's style updates while a stylesheet link added to the head is still loading, so the television stood
       with the shop's top row, sidebar and old description around it until the font host answered. The font is therefore fetched as a print-media link in the
       body (never render-blocking) and switched on when it has arrived; the page's own rules are inline text and do not wait for any network. */
    if (CFG.fontCss && !doc.getElementById('ddtv-font')) { var l = doc.createElement('link'); l.id = 'ddtv-font'; l.rel = 'stylesheet'; l.media = 'print'; l.onload = function () { l.media = 'all'; }; l.href = CFG.fontCss; (doc.body || doc.head || doc.documentElement).appendChild(l); }
  }
  function mount(pid) {
    if (mounted === pid && doc.getElementById('cfg-cta')) return true;
    var r = shopRoot(); if (!r) return false;
    var opt = r.querySelector('.details-product-option'); if (!opt) return false;
    unmount();
    style();
    doc.documentElement.classList.add('ddtv-phone');
    var cta = doc.createElement('div'); cta.id = 'cfg-cta'; opt.parentNode.insertBefore(cta, opt);
    var panel = doc.createElement('div'); panel.id = 'cfg'; panel.className = 'cfg'; doc.body.appendChild(panel);
    if (!doc.getElementById('toast')) { var t = doc.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); doc.body.appendChild(t); }
    global.__DDPHONE_RUN();                       // the approved configurator (graphite.js), bound through DDSync
    mounted = pid;
    return true;
  }
  function unmount() {
    try { if (global.__cfg && global.__cfg.sync && global.__cfg.sync.destroy) global.__cfg.sync.destroy(); } catch (e) { /* already gone */ }
    ['cfg-cta', 'cfg'].forEach(function (id) { var n = doc.getElementById(id); if (n && n.parentNode) n.parentNode.removeChild(n); });
    doc.documentElement.classList.remove('ddtv-phone', 'cfg-open', 'gal-small');
    mounted = null;
  }
  function onPage(page) {
    var pid = page && page.type === 'PRODUCT' ? Number(page.productId) : null;
    if (pid != null && PRODUCTS.indexOf(pid) >= 0 && isPhone()) { var n = 0; (function go() { if (!mount(pid) && ++n < 40) setTimeout(go, 150); })(); }
    else unmount();
  }
  function currentProductId() {
    var n = doc.querySelector('[class*="ecwid-productBrowser-ProductPage-"]');
    var m = n && /ecwid-productBrowser-ProductPage-(\d+)/.exec(String(n.className));
    return m ? Number(m[1]) : null;
  }
  function boot() {
    if (started) return; started = true;
    global.Ecwid.OnPageLoaded.add(onPage);
    var id = currentProductId(); if (id == null && global.__ddtvPage) id = Number(global.__ddtvPage.productId); if (id != null) onPage({ type: 'PRODUCT', productId: id });
  }
  (function wait(n) { if (global.Ecwid && global.Ecwid.OnPageLoaded) { boot(); return; } if (n < 300) setTimeout(function () { wait(n + 1); }, 100); })(0);
  global.DDPHONE = { version: CFG.version || 'dev', mount: mount, unmount: unmount, _test: { onPage: onPage, isPhone: isPhone } };
})(window, document);
/* Botanic Dual Plush phone: the same ANALYTICS PROPOSAL as the television (docs/ANALYTICS.md), OFF by default.
   Sent only with window.__ddtvAnalytics === true AND the visitor's analytics consent in Ecwid's own banner; never body data,
   never the value of a choice, never a bag, checkout or purchase event (Ecwid's own stay the only conversions). */
(function (w, d) {
  'use strict';
  if (w.__ddtvAP) return; w.__ddtvAP = 1;
  var Q = w.__ddtvEvents = w.__ddtvEvents || [];
  function consent() { try { var c = w.Ecwid && w.Ecwid.getTrackingConsent && w.Ecwid.getTrackingConsent(); return !!(c && /ACCEPTED|ANALYTICS/i.test(String(c.userResponse || ''))); } catch (e) { return false; } }
  function send(name, p) { try { var o = { event: name, ddtv_model: 'botanic-dual-plush', ddtv_version: 'dd9470d4ba', ddtv_surface: 'phone' }; for (var k in p) if (p[k] != null) o[k] = String(p[k]).slice(0, 80);
    Q.push(o); if (Q.length > 200) Q.shift(); if (w.__ddtvAnalytics === true && consent()) (w.dataLayer = w.dataLayer || []).push(o); } catch (e) {} }
  d.addEventListener('click', function (e) { try {
    var t = e.target.closest && e.target.closest('[data-act]'); if (!t || !t.closest('#cfg, #cfg-cta')) return; var a = t.getAttribute('data-act');
    if (a === 'open') send('ddtv_open', {});
    else if (a === 'pick') send('ddtv_selection_change', { ddtv_option_group: t.getAttribute('data-role'), ddtv_action: 'pick' });
    else if (a === 'go') send('ddtv_topic_view', { ddtv_topic: 'step', ddtv_subtopic: t.getAttribute('data-step') });
    else if (a === 'native') send('ddtv_path_switch', { ddtv_path: 'std' });
    else if (a === 'next' && /Add to|Checkout/.test(t.textContent)) send('ddtv_purchase_handoff', { ddtv_action: /Checkout/.test(t.textContent) ? 'checkout_tap' : 'bag_tap' });
  } catch (x) {} }, true);
})(window, document);
