const { chromium } = require('playwright');
const file='file:///tmp/dz/web/squeal-preview.html';
const DATA={
 'two-knocks':{focus:[0.49,0.45],safe:[0.12,0.08,0.86,0.9]},
 'tally-ridge':{focus:[0.74,0.42],safe:[0.12,0.12,0.97,0.95]},
 'mystery-girlfriend':{focus:[0.5,0.3],safe:[0.12,0.08,0.88,0.52]},
};
const lib=`
window.__fit=function(img,d,mode,region){
  const box=img.parentElement.getBoundingClientRect(); const bw=box.width, bh=box.height;
  const nw=img.naturalWidth, nh=img.naturalHeight;
  const rt=region?region[0]*bh:0, rb=region?region[1]*bh:bh, rh=rb-rt, rc=(rt+rb)/2;
  const kc=Math.max(bw/nw,bh/nh);
  let k=kc;
  if(mode==='C'){const s=d.safe; k=Math.min(kc, bw/((s[2]-s[0])*nw), rh/((s[3]-s[1])*nh));}
  const w=nw*k,h=nh*k;
  const fx=mode==='C'?(d.safe[0]+d.safe[2])/2:d.focus[0], fy=mode==='C'?(d.safe[1]+d.safe[3])/2:d.focus[1];
  const place=(b,s,f,c)=>{ if(s<=b){ return Math.min(Math.max(c-s*f,0),b-s) >= 0 && s<b ? Math.min(Math.max(c-s*f,0), b-s) : (b-s)/2;} return Math.min(0,Math.max(b-s,c-s*f)); };
  let x=place(bw,w,fx,bw/2), y=place(bh,h,fy,rc);
  if(mode==='C' && region && h<bh){ y=Math.max(0, Math.min(rt, rb-h)); }
  if(mode==='C' && k<kc){ const bg=img.cloneNode(); bg.removeAttribute('class'); Object.assign(bg.style,{position:'absolute',inset:'-30px',width:'calc(100% + 60px)',height:'calc(100% + 60px)',objectFit:'cover',filter:'blur(22px) brightness(.55) saturate(.8)'}); img.parentElement.insertBefore(bg,img); }
  Object.assign(img.style,{position:'absolute',inset:'auto',left:x+'px',top:y+'px',width:w+'px',height:h+'px',objectFit:'fill'});
  if(mode==='C' && k<kc){ const m='linear-gradient(90deg,transparent,#000 14px,#000 calc(100% - 14px),transparent),linear-gradient(0deg,transparent,#000 14px,#000 calc(100% - 14px),transparent)'; img.style.webkitMaskImage=m; img.style.webkitMaskComposite='source-in'; img.style.maskComposite='intersect'; }
};`;
(async()=>{
 const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:393,height:852},deviceScaleFactor:2});
 const p=await ctx.newPage();
 await p.goto(file); await p.evaluate(()=>{localStorage.clear();localStorage.setItem('squeal:lang','"en"');localStorage.setItem('squeal:premium','true');});
 for(const [id,d] of Object.entries(DATA)) for(const mode of ['A','B','C']){
   await p.goto(file); await p.waitForTimeout(1200); await p.addScriptTag({content:lib});
   const src=await p.evaluate(id=>STORIES.find(s=>s.id===id).cover,id);
   // slider: first real hero
   await p.evaluate(([id,src,d,mode])=>{const h=document.querySelector('.slider .hero:not(.loop)'); document.getElementById('slider').scrollLeft=h.offsetLeft-h.parentElement.offsetLeft; const i=h.querySelector('img.cover'); i.src=src; h.querySelectorAll('svg:not(.cover),.art,img:not(.cover)').forEach(n=>n.style.opacity=0);
     const t=document.getElementById('t-'+id); return new Promise(r=>{let n=0;const done=()=>{if(++n<2)return; if(mode!=='A'){__fit(i,d,mode);{const ti=t.querySelector('img.cover'),tb=t.getBoundingClientRect(),tt=t.querySelector('b').getBoundingClientRect().top; __fit(ti,d,mode,[0,(tt-tb.top-4)/tb.height]);}} r();}; [i,t.querySelector('img.cover')].forEach(x=>{x.loading='eager'; x.complete&&x.naturalWidth?done():x.onload=done;});});},[id,src,d,mode]);
   await p.waitForTimeout(400);
   await p.locator('.slider .hero:not(.loop)').first().screenshot({path:`/tmp/crop/m-${id}-${mode}-slider.png`});
   const t=p.locator('#t-'+id); await t.scrollIntoViewIfNeeded(); await p.waitForTimeout(200); await t.screenshot({path:`/tmp/crop/m-${id}-${mode}-tile.png`});
   await p.evaluate(id=>preview(id),id); await p.waitForTimeout(1500);
   if(mode!=='A') await p.evaluate(([d,mode])=>{const i=document.querySelector('.sheet img.cover'); const box=i.parentElement.getBoundingClientRect(); const meta=document.querySelector('.sheet .pv-cover h1, .sheet .pv-cover b, .sheet .pv-cover .meta'); const top=(document.querySelector('.sheet .pv-cover > div')||meta).getBoundingClientRect().top; __fit(i,d,mode,[0,(top-box.top-8)/box.height]);},[d,mode]);
   await p.waitForTimeout(300); await p.screenshot({path:`/tmp/crop/m-${id}-${mode}-preview.png`});
 }
 await b.close();})();
