// node tests/jank.js — scrolls the whole page for 4 s under rAF at phone and desktop size and counts long frames (> 32 ms)
const { chromium } = require('playwright'); const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','public'); const T={'.html':'text/html','.css':'text/css','.woff2':'font/woff2','.webp':'image/webp','.png':'image/png','.mp3':'audio/mpeg'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';fs.readFile(path.join(root,p),(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':T[path.extname(p)]||''});r.end(b)})});
(async()=>{await new Promise(r=>srv.listen(8125,r));const b=await chromium.launch();
for(const v of (process.argv[2]||'a').split(','))for(const [n,vp] of [['phone',{width:393,height:852}],['desk',{width:1440,height:900}]]){
 const c=await b.newContext({viewport:vp});const p=await c.newPage();await p.goto(`http://localhost:8125/?d=${v}`);await p.waitForLoadState('networkidle');await p.waitForTimeout(800);
 const r=await p.evaluate(()=>new Promise(res=>{const H=document.documentElement.scrollHeight-innerHeight,t0=performance.now();let last=t0,long=0,max=0,frames=0;
  const f=now=>{const d=now-last;last=now;frames++;if(frames>2){if(d>32)long++;max=Math.max(max,d)}const k=Math.min(1,(now-t0)/4000);scrollTo(0,H*k);k<1?requestAnimationFrame(f):res({frames,long,max:Math.round(max)})};requestAnimationFrame(f)}));
 console.log(v,n,JSON.stringify(r));await c.close();}
await b.close();srv.close()})();
