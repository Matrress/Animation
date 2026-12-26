/* Revision 19.2: every question screen (Quick Answer + each Deep Dive part) and the three Preview tabs, in three sizes:
   text clipped by its box, text outside the stage, element overlap of the reading text with the footer buttons */
const { chromium } = require('playwright'); const path=require('path'), fs=require('fs');
const [PREV, OUT] = process.argv.slice(2); fs.mkdirSync(OUT,{recursive:true});
const SIZES = { desktop: [1560, 1100], landscape: [1180, 820], portrait: [820, 1180] };
const SHOTS = { 'botanic':[['home',0],['home',1],['home',2]], 'botanic-dual-plush':[['home',0]] };
(async () => { const b = await chromium.launch(); let bad=0, n=0;
 for (const model of ['botanic-dual-plush','botanic']) for (const [sz,[w,h]] of Object.entries(SIZES)) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor:1 }); const p = await ctx.newPage();
  p.on('pageerror', e=>console.log('ERR',e.message));
  await p.route('**/*', r => { const u=r.request().url(); if (u.startsWith('file://')||/fontshare/.test(u)) return r.continue(); return r.abort(); });
  await p.goto('file://'+path.join(PREV,model,'index.html')); await p.waitForSelector('#ddtv-experience'); await p.waitForTimeout(1500);
  const C = await p.evaluate(()=>window.__ddtvApp.C ? null : null);
  const routes = await p.evaluate(()=>{ const out=[]; const T=window.__ddtvApp.C?window.__ddtvApp.C.topics:null; return T; });
  const plan = await p.evaluate(()=>{ const r=[]; for(let i=0;i<3;i++) r.push({k:'home',ht:i}); const A=window.__ddtvApp; const T=(A.C||A.content||{}).topics; if(!T) return {err:Object.keys(A)}; T.forEach((t,ti)=>t.qs.forEach((q,qi)=>{ r.push({k:'q',t:ti,q:qi,tab:'qa'}); q.dd.forEach((d,di)=>r.push({k:'q',t:ti,q:qi,tab:'dd',p:di})); })); return r; });
  if (plan.err) { console.log('no topics on app', plan.err); process.exit(1); }
  for (const at of plan) {
    await p.evaluate(a=>window.__ddtvApp.go(a), at); await p.waitForTimeout(120); n++;
    const res = await p.evaluate(()=>{ const R=document.querySelector('#ddtv-experience').shadowRoot; const st=R.querySelector('.stage')||R.host; const sb=st.getBoundingClientRect(); const out=[];
      R.querySelectorAll('.lead,.body,.part h2,.ocard h2,.ocard p,.otx,.ott,.kk,.cc h1,h1,h2').forEach(e=>{ const r=e.getBoundingClientRect(); if(!r.width) return;
        if (e.scrollHeight>e.clientHeight+2 && getComputedStyle(e).overflow!=='visible') out.push('clipped '+e.className+' '+e.tagName);
        if (r.right>sb.right+1||r.bottom>sb.bottom+1) out.push('outside '+(e.className||e.tagName)+' '+Math.round(r.bottom-sb.bottom));
      });
      const card=R.querySelector('.ocard'); if(card){ const l=card.querySelector('.olk3').getBoundingClientRect(); const ps=[...card.querySelectorAll('p')]; const last=ps[ps.length-1].getBoundingClientRect(); if(last.bottom>l.top+1) out.push('ocard text runs into its link by '+Math.round(last.bottom-l.top)); }
      const ov=R.querySelector('.ovm'); if(ov){ const ob=ov.getBoundingClientRect(); ['.kk','.ott','.otx','.oac','.olk'].forEach(sel=>{ const e=ov.querySelector(sel); if(!e) return; const r=e.getBoundingClientRect(); if(r.bottom>ob.bottom+1||r.right>ob.right+1) out.push('overview '+sel+' outside its panel by '+Math.round(Math.max(r.bottom-ob.bottom,r.right-ob.right))); }); const k=ov.querySelector('.kk'); if(k && k.getBoundingClientRect().height>parseFloat(getComputedStyle(k).fontSize)*1.9) out.push('kicker wraps'); }
      const ft=R.querySelector('.ft'); const tx=R.querySelector('.body,.lead'); if(ft&&tx){ const a=tx.getBoundingClientRect(), f=ft.getBoundingClientRect(); if(a.bottom>f.top+1) out.push('text runs into the footer by '+Math.round(a.bottom-f.top)); }
      return out; });
    if (res.length) { bad++; console.log(model,sz,JSON.stringify(at),res.join('; ')); await p.screenshot({path:path.join(OUT,`bad-${model}-${sz}-${bad}.png`)}); }
  }
  for (const [k,i] of SHOTS[model]) { await p.evaluate(a=>window.__ddtvApp.go(a),{k,ht:i}); await p.waitForTimeout(400); await p.screenshot({path:path.join(OUT,`${model}-${sz}-home${i}.png`), fullPage: sz==='portrait'}); }
  await ctx.close(); }
 console.log(n,'screens checked,',bad,'with a problem'); await b.close(); })();
