/* Divine Dunlop Dreams loader v2.0, one file for all models. Ecwid > Website > Custom JavaScript code; REPLACES v1.5. Table M: l = shown to everyone, t = only with ?ddtv=test. ?ddtv=off: nothing. Any doubt: the shop page is given back whole. Docs: docs/LOADER-V2.md */
(function(w,d){var B='https://media.divinedunlop.com/ddtv/',M={'botanic':{p:'botanic-',l:[876405767],t:[]},'botanic-dual-plush':{p:'botanic-dual-plush-',l:[881185369],t:[]},'baby':{p:'baby-',l:[],t:[876311857]}},NAME=/^[a-z][a-z0-9-]{0,45}-[0-9a-f]{20}\.js$/,MODEL=/^[a-z0-9-]{1,40}$/,q=w.location.search,s=w.screen||{},H,tm,on=0,seq=0,seen={},ST,i;
if(/[?&]ddtv=off\b/.test(q)||w.__ddtvLoader)return;w.__ddtvLoader=1;
try{if(/[?&]ddtv=test\b/.test(q))w.sessionStorage.setItem('ddtvTest','1')}catch(e){}
function testOn(){try{return w.sessionStorage.getItem('ddtvTest')==='1'}catch(e){return false}}
function ids(){var r=[],m;for(m in M)if(M.hasOwnProperty(m))r=r.concat(M[m].l,testOn()?M[m].t:[]);return r}
function allowed(m,id){return M.hasOwnProperty(m)&&(M[m].l.indexOf(id)>=0||(testOn()&&M[m].t.indexOf(id)>=0))}
function ph(){var p=Math.min(s.width||9999,s.height||9999)<600;if(/[?&]ddtv=tv\b/.test(q))p=false;if(/[?&]ddtv=phone\b/.test(q))p=true;return p}
function free(){clearTimeout(tm);if(H)H.classList.add('ddtv-go')}
function arm(){if(H&&!ph())H.classList.remove('ddtv-go')}
function see(){var f=0,L=ids();for(i=0;i<L.length;i++)if(d.getElementsByClassName('ecwid-productBrowser-ProductPage-'+L[i]).length)f=1;
if(f&&!on){on=1;arm();clearTimeout(tm);tm=setTimeout(free,30000)}else if(!f&&on){on=0;clearTimeout(tm);arm()}
if(on&&d.getElementById('ddtv-experience'))free()}
function sel(x){return ids().map(function(k){return'html:not(.ddtv-go):has(.ecwid-productBrowser-ProductPage-'+k+') '+x}).join()}
ST=d.createElement('style');ST.id='ddtv-early';
ST.textContent=sel(':is(.product-details__top,.product-details__product-title)')+'{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%)!important;opacity:0!important}'+sel('#tile-product-details .ins-tile__wrap')+'{margin-top:14px!important}'+sel('.product-details')+'{visibility:hidden;max-height:min(120vh,1250px);overflow:hidden}'+sel('.product-details::before')+'{content:"";display:block;visibility:visible;min-height:min(100vh,1100px);border-radius:14px;background:#f7f7ee}';
(function ini(){if(!d.documentElement)return setTimeout(ini,5);H=d.documentElement;(d.head||H).appendChild(ST);if(ph())free();new MutationObserver(see).observe(H,{childList:true,subtree:true});see()})();
function pg(){var n=d.querySelector('[class*="ecwid-productBrowser-ProductPage-"]'),m=n&&/ProductPage-(\d+)/.exec(n.className);return m?{n:n,id:+m[1]}:null}
function use(e,id){var a=function(k){return e.getAttribute('data-ddtv-'+k)||''},m=a('model'),L,n;
function bad(){H.setAttribute('data-ddtv-load','failed');free()}
if(a('v')!=='1'||a('product')!==String(id)||!MODEL.test(m)||['live','test'].indexOf(a('channel'))<0||!allowed(m,id))return free();
L=(ph()?a('phone'):a('tv')).split(' ');if(L.length>4)return free();
for(i=0;i<L.length;i++)if(!NAME.test(L[i])||L[i].indexOf(M[m].p)!==0)return free();
w.__ddtvPage={type:'PRODUCT',productId:id};w.__ddtvAllow=w.__ddtvAllow||[];if(w.__ddtvAllow.indexOf(id)<0)w.__ddtvAllow.push(id);
for(i=0;i<L.length;i++)if(!seen[L[i]]){seen[L[i]]=1;n=d.createElement('script');n.async=false;n.src=B+L[i];n.onerror=bad;d.head.appendChild(n)}}
function go(id){var me=++seq,n=0;(function t(){if(me!==seq)return;var p=pg(),e=p&&p.id===id&&p.n.querySelector('#ddtv-pointer');if(e)return use(e,id);if(++n<170&&(!p||p.id===id))setTimeout(t,150);else if(p&&p.id===id)free()})()}
(function wait(n){if(w.Ecwid&&w.Ecwid.OnPageLoaded){w.Ecwid.OnPageLoaded.add(function(g){if(g&&g.type==='PRODUCT')try{go(+g.productId)}catch(e){free()}});var p=pg();if(p)try{go(p.id)}catch(e){free()}return}if(n<300)setTimeout(function(){wait(n+1)},100)})(0)})(window,document);

