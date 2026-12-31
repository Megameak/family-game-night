// ---------- Drawing: sprites and animated scenes ----------
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const rnd=(seed,n)=>{const x=Math.sin(seed*127.1+n*311.7)*43758.5453;return x-Math.floor(x)};
const el=(c,x,y,rx,ry,f,rot=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,TAU);c.fill()};
const poly=(c,f,...p)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()};
const line=(c,s,w,...p)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()};
const COATS=['#8a4b26','#4a3328','#d8a25c','#efe6da','#6e6a75','#b5622d'];
function horse(c,x,y,s,i,ph,rider=true){ // feet at y, about 100 units long
 c.save();c.translate(x,y);c.scale(s,s);const co=COATS[i%6],dk=i%6==3?'#c9bba6':'#2e2030',b=Math.sin(ph*2)*3,col=COLS[i%12];
 el(c,0,1,48,5,'rgba(35,26,58,.22)');
 const leg=(lx,o,f)=>{const a=Math.sin(ph+o)*.75,k=Math.max(0,Math.cos(ph+o))*.9,x1=lx+Math.sin(a)*20,y1=-30+b+Math.cos(a)*18,x2=x1+Math.sin(a-k)*17,y2=Math.min(-2,y1+Math.cos(a-k)*17);line(c,f,8,lx,-34+b,x1,y1,x2,y2);line(c,'#231a3a',7,x2-1,y2,x2+3,y2)};
 leg(-24,.6,dk);leg(24,3.4,dk);
 c.strokeStyle=dk;c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(-36,-48+b);c.quadraticCurveTo(-54,-50+b,-60,-32+b+Math.sin(ph)*6);c.stroke();
 el(c,0,-43+b,38,17,co);el(c,-24,-45+b,17,18,co);el(c,24,-46+b,16,18,co);
 poly(c,co,18,-58+b,42,-86+b,56,-80+b,38,-38+b);
 line(c,dk,7,20,-61+b,30,-74+b,41,-88+b);
 el(c,55,-82+b,16,9,co,.45);el(c,66,-76+b,8,7,i%6==3?'#e6b7a8':'#c98f6b',.45);
 poly(c,co,42,-88+b,44,-102+b,51,-90+b);
 el(c,54,-86+b,4,4.5,'#fff');el(c,55.5,-86+b,2.2,2.6,'#231a3a');el(c,70,-77+b,1.6,1.6,'#231a3a');
 leg(-20,2.4,co);leg(27,5.2,co);
 poly(c,col,-14,-61+b,12,-61+b,14,-38+b,-16,-38+b);
 c.fillStyle='#fff';c.font='18px "Lilita One",sans-serif';c.textAlign='center';c.textBaseline='alphabetic';c.fillText(i%6+1,-1,-43+b);
 if(rider){const r=b*1.4;line(c,'#fff',8,0,-60+b,10,-50+b,4,-40+b);poly(c,col,-10,-62+r,8,-60+r,20,-84+r,6,-90+r);line(c,col,7,13,-80+r,26,-70+r,36,-72+r);el(c,18,-94+r,9,10,'#f2c19b');c.fillStyle=col;c.beginPath();c.arc(17,-97+r,11,Math.PI,TAU);c.fill();c.fillRect(17,-98+r,17,4);el(c,22,-93+r,1.6,2,'#231a3a')}
 c.restore()}
function sumo(c,x,y,s,dir,o={}){ // feet at y, about 130 units tall
 c.save();c.translate(x,y);c.scale(s*dir,s);if(!o.air)el(c,0,2,46,7,'rgba(35,26,58,.22)');
 if(o.rot){c.translate(0,-55);c.rotate(o.rot);c.translate(0,55)}
 const sk=o.i%2?'#f0b98e':'#e2a173',sh=o.i%2?'#dd9a6d':'#c9835a',belt=o.belt||COLS[o.i%12],st=o.step||0,sq=o.sq||0;
 c.translate(0,sq*8);c.scale(1+sq*.05,1-sq*.07);
 line(c,sh,26,-20,-30,-26-st*4,-10-Math.max(0,st)*14);line(c,sk,26,18,-30,24,-10-Math.max(0,-st)*14);
 el(c,-28-st*4,-4-Math.max(0,st)*14,16,7,sh);el(c,28,-4-Math.max(0,-st)*14,16,7,sk);
 el(c,0,-58,46,40,sh);el(c,4,-60,42,38,sk);
 c.save();c.beginPath();c.ellipse(0,-58,47,41,0,0,TAU);c.clip();c.fillStyle=belt;c.fillRect(-50,-39,100,14);c.restore();
 poly(c,belt,-8,-30,20,-30,14,-10,-2,-10);
 line(c,sh,3,-10,-78,2,-73,12,-77);line(c,sh,3,20,-77,30,-74,37,-79);el(c,16,-52,2.5,3.5,sh);
 const a=o.arm??.4;line(c,sk,19,-32,-78,-14,-60,16+a*8,-56-a*22);line(c,sk,20,34,-80,52,-68,54+a*22,-70-a*16);el(c,56+a*22,-71-a*16,11,11,sk);
 el(c,8,-108,23,22,sk);el(c,-12,-107,5,7,sh);
 c.fillStyle='#231a3a';c.beginPath();c.ellipse(5,-115,24,17,-.1,Math.PI*.98,TAU*.985);c.fill();el(c,2,-134,9,6,'#231a3a',-.3);
 el(c,11,-94,11,5,sh);
 if(o.dizzy)for(const e of[8,22]){line(c,'#231a3a',2.6,e-3,-111,e+3,-105);line(c,'#231a3a',2.6,e+3,-111,e-3,-105)}
 else{el(c,8,-108,2.5,3.2,'#231a3a');el(c,22,-108,2.5,3.2,'#231a3a');line(c,'#231a3a',3.5,2,-117,11,-113);line(c,'#231a3a',3.5,28,-117,19,-113)}
 o.happy?(c.fillStyle='#8a2420',c.beginPath(),c.arc(15,-101,6,0,Math.PI),c.fill()):line(c,'#8a2420',2.5,11,-99,16,-101,21,-99);
 el(c,1,-101,4,3,'#ef8f74');el(c,27,-101,3,3,'#ef8f74');c.restore()}
function chicken(c,x,y,s,ph,o={}){c.save();c.translate(x,y);c.scale(s,s);if(!o.air)el(c,0,1,24,4,'rgba(35,26,58,.25)');if(o.rot){c.translate(0,-28);c.rotate(o.rot);c.translate(0,28)}
 const b=Math.abs(Math.sin(ph))*4;
 for(const k of[0,Math.PI]){const a=Math.sin(ph+k);line(c,'#f08a1c',4,0,-16-b,a*9,-9,a*15,-2-Math.max(0,Math.cos(ph+k))*8,a*15+7,-2-Math.max(0,Math.cos(ph+k))*8)}
 poly(c,'#e4dccb',-20,-34-b,-40,-52-b,-34,-36-b,-42,-34-b,-18,-22-b);el(c,-2,-31-b,24,19,'#e4dccb');el(c,1,-33-b,22,18,'#fffaf0');
 poly(c,'#fffaf0',6,-34-b,10,-62-b,26,-60-b,22,-28-b);el(c,17,-60-b,11,11,'#fffaf0');
 for(const[k,q]of[[9,-71],[16,-75],[23,-71]])el(c,k,q-b,5,6,'#e8432e');poly(c,'#f08a1c',26,-64-b,40,-58-b,26,-54-b);el(c,28,-49-b,4,6,'#e8432e');
 el(c,20,-62-b,4.5,5,'#fff');el(c,21.5,-62-b,2.3,2.8,'#231a3a');el(c,-4,-32-b,13,9,'#e4dccb',-.2+Math.sin(ph*2)*.25);c.restore()}
function crowd(c,w,y,h,t,seed=1){const n=Math.ceil(w/(h*.55));for(let r=0;r<2;r++)for(let i=0;i<=n;i++){const k=i+r*50,j=Math.abs(Math.sin(t*3+rnd(seed,k)*9))*h*.08,x=(i+r*.5)*w/n,yy=y-h*(.45-r*.35)-j;el(c,x,yy+h*.42,h*.24,h*.3,COLS[(rnd(seed,k)*12)|0]);el(c,x,yy,h*.16,h*.18,['#f2c19b','#c98a5e','#8a5a3a','#f0b98e'][(rnd(seed,k+7)*4)|0])}}
function hills(c,w,y,h){el(c,w*.2,y,w*.35,h*.5,'#8fcf9b');el(c,w*.75,y,w*.45,h*.7,'#79c08a')}
function cloud(c,x,y,s){for(const[a,b,r]of[[0,0,20],[22,-8,25],[46,0,18],[22,6,26]])el(c,x+a*s,y+b*s,r*s,r*s*.72,'#fff')}
function sky(c,w,h,t){const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#6fcbe8');g.addColorStop(1,'#d9f3ee');c.fillStyle=g;c.fillRect(0,0,w,h);cloud(c,(t*6+w*.1)%(w+160)-90,h*.14,1);cloud(c,(t*4+w*.65)%(w+160)-90,h*.24,.7)}
// each horse's position 0..1, always finishing in d.order
function raceTime(d,i){return 11.5+d.order.indexOf(i)*.42+rnd(d.seed,i)*.2}
function racePos(d,i,t){const u=t/raceTime(d,i);if(u<=0)return 0;if(u>=1)return 1+(u-1)*.8;return u+.055*Math.sin(Math.PI*u)*(Math.sin(u*8+rnd(d.seed,i+20)*9)+Math.sin(u*15+rnd(d.seed,i+40)*9)*.5)}
function sceneRace(c,w,h,t,d){sky(c,w,h*.35,t);hills(c,w,h*.32,h*.2);crowd(c,w,h*.27,h*.13,t,d.seed);c.fillStyle='#fffaf0';c.fillRect(0,h*.27,w,h*.035);
 const y0=h*.305,lh=(h-y0)/6;for(let i=0;i<6;i++){c.fillStyle=i%2?'#5aa545':'#66b34e';c.fillRect(0,y0+i*lh,w,lh+1)}
 const sz=Math.min(lh/62,w/620),L=66*sz,R=w-86*sz,fx=R+62*sz,q=lh/4;for(let r=0;r<24;r++)for(let k=0;k<2;k++){c.fillStyle=(r+k)%2?'#231a3a':'#fff';c.fillRect(fx+k*q*.7,y0+r*q,q*.7,q+.5)}
 for(let i=0;i<6;i++){const p=racePos(d,i,t);if(t<=0||p<1.15)horse(c,L+(R-L)*p,y0+(i+.94)*lh,sz,i,t>0?t*13+i:0)}
 if(t<0){c.fillStyle='#231a3a';c.font=h*.2+'px "Lilita One",sans-serif';c.textAlign='center';c.fillText(Math.ceil(-t),w/2,h*.6)}}
function ring(c,w,h,t,seed){c.fillStyle='#7a2230';c.fillRect(0,0,w,h);c.fillStyle='#94303a';c.fillRect(0,0,w,h*.16);crowd(c,w,h*.36,h*.2,t,seed);crowd(c,w,h*.52,h*.22,t,seed+3);
 poly(c,'#b9803f',w*.04,h*.95,w*.13,h*.62,w*.87,h*.62,w*.96,h*.95);c.fillStyle='#8c5a28';c.fillRect(w*.04,h*.95,w*.92,h*.05);el(c,w/2,h*.79,w*.36,h*.135,'#f4dfae');el(c,w/2,h*.79,w*.34,h*.118,'#dcb06c');c.fillStyle='#fffaf0';c.fillRect(w*.44,h*.75,w*.012,h*.07);c.fillRect(w*.55,h*.75,w*.012,h*.07)}
const SUMO_T=9;
function sceneSumo(c,w,h,t,d){ring(c,w,h,t,d.seed);const s=Math.min(h/265,w/430),y=h*.82,hit=2.3,end=SUMO_T-2.2;let gap=50*s,cx=w/2,win=d.win??0,a={i:d.m[0].i,belt:COLS[0]},b={i:d.m[1].i,belt:COLS[4]},ax,bx,ay=y,by=y;
 if(t<hit){const k=t<1.8?0:(t-1.8)/.5;a.step=b.step=t<1.8&&t>0?Math.sin(t*5):0;a.sq=b.sq=t>1.2&&t<1.8?1:0;ax=cx-gap-(1-k)*w*.13;bx=cx+gap+(1-k)*w*.13;a.arm=b.arm=k}
 else{const u=clamp((t-hit)/(end-hit),0,1),dir=win?-1:1,push=Math.sin(t*2.3+d.seed%7)*.08*(1-u)+dir*Math.pow(u,5)*.16;cx+=w*push;ax=cx-gap+Math.sin(t*31)*1.5;bx=cx+gap+Math.sin(t*29)*1.5;a.arm=b.arm=1;a.step=b.step=Math.sin(t*9)*.6;
  if(t>end){const k=clamp((t-end)/.9,0,1),L=win?a:b,W=win?b:a,g=w*.15*k,arc=Math.sin(k*Math.PI)*h;let lx=0,ly=0;L.dizzy=1;W.happy=1;W.step=0;W.arm=k>=1?Math.abs(Math.sin(t*6)):1;L.step=0;
   if(d.meth==0){lx=g*1.25;L.rot=-.5*k}else if(d.meth==1){lx=g;ly=-arc*.28;L.rot=-(Math.PI*1.5)*k}else if(d.meth==2){lx=g*1.5;ly=-arc*.45;L.rot=-(TAU+Math.PI/2)*k}else{lx=g*.25;ly=14*s*k;L.rot=Math.PI/2*k}
   if(d.meth!=0)ly+=22*s*k;L.air=1;if(win){ax-=lx;ay+=ly}else{bx+=lx;by+=ly}}
  if(t<hit+.35){const r=(t-hit)*200*s;for(let i=0;i<8;i++){const q=i*TAU/8;line(c,'#ffd02e',5*s,cx+Math.cos(q)*r,y-70*s+Math.sin(q)*r,cx+Math.cos(q)*(r+18*s),y-70*s+Math.sin(q)*(r+18*s))}}}
 sumo(c,ax,ay,s,1,a);sumo(c,bx,by,s,-1,b)}
// who runs past in Chicken Count: d.n chickens hidden among horses and sumos
const COUNT_T=12;
function sceneCount(c,w,h,t,d){sky(c,w,h*.45,t);hills(c,w,h*.42,h*.3);c.fillStyle='#66b34e';c.fillRect(0,h*.4,w,h);c.fillStyle='#d9b26a';c.fillRect(0,h*.5,w,h*.46);
 const all=[];for(let i=0;i<d.n+5;i++){const lane=rnd(d.seed,i+90),st=i<d.n?.3+(i+rnd(d.seed,i)*.8)*7.4/d.n:.5+(i-d.n)*1.5+rnd(d.seed,i),len=2.7+rnd(d.seed,i+50)*.9;all.push({i,lane,u:(t-st)/len,l:rnd(d.seed,i+130)<.5})}
 all.sort((a,b)=>a.lane-b.lane);for(const a of all){if(a.u<=0||a.u>=1)continue;const x=-w*.15+w*1.3*a.u,y=h*(.6+a.lane*.32),s=h/330;c.save();if(a.l){c.translate(w,0);c.scale(-1,1)}a.i<d.n?chicken(c,x,y,s*1.15,t*15+a.i):a.i%2?horse(c,x,y,s,a.i,t*13):sumo(c,x,y,s*.8,1,{i:a.i,step:Math.sin(t*12)});c.restore()}}
function scenePoster(c,w,h,t){sky(c,w,h*.7,t);hills(c,w,h*.62,h*.5);crowd(c,w,h*.6,h*.16,t,4);c.fillStyle='#fffaf0';c.fillRect(0,h*.62,w,h*.03);c.fillStyle='#66b34e';c.fillRect(0,h*.65,w,h);c.fillStyle='#5aa545';c.fillRect(0,h*.82,w,h);
 const s=Math.min(h/265,w/250),p=t*9,b=Math.sin(p*2)*3*s,x=w*.47,y=h*.93;horse(c,x,y,s*1.35,0,p,false);sumo(c,x-4*s,y-62*s+b,s*.72,1,{i:1,belt:'#e8432e',happy:1,arm:.6+Math.sin(p)*.3,air:1});chicken(c,x+2*s,y-157*s+b*1.3,s*.6,0,{air:1})}
// a doodle, revealed over `f` 0..1.  stroke = [pen, width, [x,y,x,y...]] on a 0..1000 square
function doodle(c,w,strokes,f=1){c.fillStyle='#fff';c.fillRect(0,0,w,w);let tot=0;for(const s of strokes)tot+=s[2].length/2;let n=Math.ceil(tot*f);const k=w/1000;c.lineCap=c.lineJoin='round';
 for(const[p,wd,a]of strokes){if(n<=0)break;c.strokeStyle=PENS[p]||PENS[0];c.lineWidth=wd*k;c.beginPath();c.moveTo(a[0]*k,a[1]*k);if(a.length==2)c.lineTo(a[0]*k+.1,a[1]*k);for(let i=2;i<a.length&&i/2<n;i+=2)c.lineTo(a[i]*k,a[i+1]*k);c.stroke();n-=a.length/2}}
function face(i,z=40){const c=COLS[i%12],k=i%4,ears=[`<circle cx="10" cy="11" r="7"/><circle cx="38" cy="11" r="7"/>`,`<path d="M6 22 8 2 22 12zM42 22 40 2 26 12z"/>`,`<ellipse cx="16" cy="9" rx="5" ry="11"/><ellipse cx="32" cy="9" rx="5" ry="11"/>`,`<path d="M20 10 14 0 24 5 34 0 28 10z"/>`][k];
 return`<svg class="face" width="${z}" height="${z}" viewBox="0 0 48 48" aria-hidden="true"><g fill="${c}">${ears}<circle cx="24" cy="28" r="19"/></g><circle cx="17" cy="25" r="5" fill="#fff"/><circle cx="31" cy="25" r="5" fill="#fff"/><circle cx="18" cy="26" r="2.4" fill="#231a3a"/><circle cx="30" cy="26" r="2.4" fill="#231a3a"/><path d="M${i%3?16:19} 34q${i%3?8:5} ${i%3==1?9:5} ${i%3?16:10} 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`}
function cart(c,x,y,s,col,t){c.save();c.translate(x,y+Math.sin(t*20)*.6);c.scale(s,s);el(c,0,1,42,6,'rgba(35,26,58,.3)');for(const e of[-1,1]){c.fillStyle='#231a3a';c.beginPath();c.roundRect(e*31-9,-24,18,25,6);c.fill()}c.fillStyle=col;c.beginPath();c.roundRect(-26,-30,52,20,8);c.fill();el(c,0,-32,15,12,'#fffaf0');el(c,0,-52,18,17,col);for(const e of[-1,1])el(c,e*13,-66,6,7,col);c.fillStyle='#fffaf0';c.fillRect(-28,-37,56,6);c.fillStyle='#ffb02e';for(const e of[-1,1])el(c,e*12,-10,5,4,'#231a3a');c.restore()}
