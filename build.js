// Joins everything in src/ into the single index.html you put online.  Run: node build.js
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/src/'+f,'utf8'),safe=s=>s.replace(/<\/script/gi,'<\\/script');
let h=r('page.html');
for(const f of ['style.css','mqtt.min.js','qrcode.js','three.min.js','content.js','art.js','net.js','host.js','play.js','pad.js','ui.js'])
  h=h.replace('/*'+f+'*/',()=>f.endsWith('.js')?safe(r(f)):r(f));
fs.writeFileSync(__dirname+'/index.html',h);console.log('index.html',(h.length/1024|0)+' KB');
