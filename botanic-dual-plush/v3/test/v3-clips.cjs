/* every screen that carries a short film: press Play, the film loads from the media host and runs; one player at a time; the screen keeps its text */
const { chromium } = require('playwright'); const path=require('path'), fs=require('fs');
const [PREV, OUT] = process.argv.slice(2); fs.mkdirSync(OUT,{recursive:true});
(async () => { const b = await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}); let n=0, bad=0; const seen={};
 for (const model of ['botanic-dual-plush','botanic']) {
  const ctx = await b.newContext({ viewport:{width:1560,height:1100}, deviceScaleFactor:1 }); const p = await ctx.newPage();
  p.on('pageerror', e=>console.log('ERR',e.message));
  await p.route('**/*', r => { const u=r.request().url(); if (u.startsWith('file://')||/fontshare|media\.divinedunlop\.com/.test(u)) return r.continue(); return r.abort(); });
  await p.goto('file://'+path.join(PREV,model,'index.html')); await p.waitForSelector('#ddtv-experience'); await p.waitForTimeout(1500);
  const plan = await p.evaluate(()=>{ const A=window.__ddtvApp, r=[{k:'home',ht:1},{k:'home',ht:2}]; A.C.topics.forEach((t,ti)=>t.qs.forEach((q,qi)=>{ if(q.fig&&q.fig.clip) { r.push({k:'q',t:ti,q:qi,tab:'qa',name:t.title+' / '+q.label,clip:q.fig.clip}); if(q.dd.length) r.push({k:'q',t:ti,q:qi,tab:'dd',p:0,name:t.title+' / '+q.label+' (deep)',clip:q.fig.clip}); } })); return r; });
  for (const at of plan) {
    await p.evaluate(a=>window.__ddtvApp.go(a), at); await p.waitForTimeout(250); n++;
    const has = await p.evaluate(()=>{ const R=document.querySelector('#ddtv-experience').shadowRoot; return !!R.querySelector('.fig.clip .cpl'); });
    const name = at.name || ('Preview tab '+at.ht);
    if (!has) { bad++; console.log(model,name,'NO play button'); continue; }
    await p.evaluate(()=>document.querySelector('#ddtv-experience').shadowRoot.querySelector('.fig.clip .cpl').click());
    const ok = await p.evaluate(()=>new Promise(res=>{ const R=document.querySelector('#ddtv-experience').shadowRoot; const t0=Date.now(); (function w(){ const v=R.querySelector('.fig.clip video'); if(v && v.readyState>=2 && !v.paused && v.currentTime>0) return res({ok:true,t:v.currentTime,vw:v.videoWidth}); if(Date.now()-t0>20000) return res({ok:false,rs:v&&v.readyState,err:!!R.querySelector('.fig.clip.err'),src:v&&v.src}); setTimeout(w,200); })(); }));
    const text = await p.evaluate(()=>{ const R=document.querySelector('#ddtv-experience').shadowRoot; return (R.querySelector('.lead,.body,.ocard p')||{}).textContent?.length||0; });
    const k = (at.clip||'tab')+(ok.ok?'':'!'); seen[k]=(seen[k]||0)+1;
    if (!ok.ok || !text) { bad++; console.log(model,name,'FILM FAILED',JSON.stringify(ok),text); await p.screenshot({path:path.join(OUT,'film-fail-'+bad+'.png')}); }
    else if (n%9===0) await p.screenshot({path:path.join(OUT,model+'-film-'+n+'.png')});
  }
  await ctx.close(); }
 console.log(n,'film screens checked,',bad,'problems', JSON.stringify(seen)); await b.close(); process.exit(bad?1:0); })();
