const { chromium } = require('playwright'); const http=require('http'),fs=require('fs'),path=require('path');
const root=require('path').join(__dirname,'..','public'); const T={'.html':'text/html','.css':'text/css','.woff2':'font/woff2','.webp':'image/webp','.png':'image/png'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';fs.readFile(path.join(root,p),(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':T[path.extname(p)]||''});r.end(b)})});
(async()=>{await new Promise(r=>srv.listen(8133,r));const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1200,height:630}});
await p.goto('http://localhost:8133/');await p.waitForTimeout(3500);
await p.addStyleTag({content:'.top,.cue,.cta,.teaser,.lead{display:none!important} .hero{justify-content:center;height:630px;min-height:0!important;margin-top:0!important;overflow:hidden} .eyes{--ew:620px!important} .hero h1{font-size:76px!important;margin-top:18px!important}'});
await p.mouse.move(600,315);await p.waitForTimeout(300);
await p.screenshot({path:root+'/img/og.png'});await b.close();srv.close()})();
