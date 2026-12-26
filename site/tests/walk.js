const { chromium } = require('playwright'); const http=require('http'),fs=require('fs'),path=require('path');
const root=require('path').join(__dirname,'..','public'); const T={'.html':'text/html','.css':'text/css','.woff2':'font/woff2','.webp':'image/webp','.png':'image/png'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';fs.readFile(path.join(root,p),(e,b)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':T[path.extname(p)]||''});r.end(b)})});
(async()=>{await new Promise(r=>srv.listen(8130,r));const b=await chromium.launch();
for(const pick of [0,1]){const c=await b.newContext({viewport:{width:375,height:667},isMobile:true,hasTouch:true});const p=await c.newPage();
await p.goto('http://localhost:8130/#demo');await p.waitForTimeout(1500);let k=0;
while(!(await p.locator('.draft').count())&&k++<40){await p.tap('.log',{timeout:1500}).catch(()=>{});await p.waitForTimeout(1100);}
await p.waitForTimeout(500);await p.locator('.draft').nth(pick).tap();await p.waitForTimeout(400);k=0;
while(!(await p.locator('.end').count())&&k++<40){await p.waitForTimeout(1100);await p.tap('.log').catch(()=>{});}
console.log('pick',pick,'end',await p.locator('.end').count(),'msgs',await p.locator('.log .msg').count());
if(pick===1)await p.locator('.chat').screenshot({path:'/tmp/sh4/chat-end.png'});await c.close()}
await b.close();srv.close()})();
