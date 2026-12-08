const { chromium } = require('playwright'); const http=require('http'),fs=require('fs'),path=require('path');
const dir=process.argv[2]||'lp', T={'.html':'text/html','.js':'application/javascript','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.mp4':'video/mp4'};
const srv=http.createServer((q,r)=>{const f=path.join(dir,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
srv.listen(0,async()=>{const port=srv.address().port;const b=await chromium.launch();let bad=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)bad++};
 for (const mode of ['std','tv']) {
  const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(`http://127.0.0.1:${port}/shop.html?mode=${mode}&ignite=0`);await p.waitForTimeout(3000);
  const st=()=>p.evaluate(()=>({fams:document.querySelectorAll('#bdp-top [data-pk=fam]').length,pressed:document.querySelectorAll('#bdp-top [data-pk=fam][aria-pressed=true]').length,sizes:document.querySelectorAll('#bdp-top [data-pk=size]').length}));
  if(mode==='std'){
    await p.locator('.details-product-option--Size select, .details-product-option--SIZE select').first().focus().catch(()=>{});
    await p.locator('.details-product-option select').first().dispatchEvent('pointerdown').catch(()=>{});
    await p.waitForTimeout(1800);
    let s=await st();console.log('std after touching SIZE',JSON.stringify(s));
    ok(s.fams>0,'std: the families are shown'); ok(s.pressed===0&&s.sizes===0,'std: no family open and no size grid before a choice');
    await p.locator('#bdp-top [data-pk=fam]').nth(1).click();await p.waitForTimeout(700);s=await st();
    ok(s.pressed===1&&s.sizes>0,'std: tapping a family opens only that family ('+JSON.stringify(s)+')');
  } else {
    const hasTop = await p.evaluate(()=>!!document.getElementById('bdp-top'));console.log('tv mode has #bdp-top',hasTop);
  }
  console.log(mode,'errors',errs.join('|')||'none');await p.close();}
 await b.close();srv.close();process.exit(bad?1:0)});
