// ---------- Phone-controlled games: run and drawn on the big screen ----------
let RT=null,playT=0,hudT=0;const CPU=['Robo Nan','Sir Skids','Lady Vroom','Crash Barry','Turbo Tim','Captain Wobble'];
const ITEMS={chilli:['🌶️','Chilli'],custard:['🍮','Custard'],chicken:['🐔','Chicken'],shield:['🛡️','Shield'],stink:['💨','Stink']},ORD=n=>n+(['th','st','nd','rd'][n%100>10&&n%100<14?0:n%10]||'th');
const wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
function startPlay(){RT?.free?.();RT=null;const ids=online().sort((a,b)=>a.j-b.j).slice(0,12).map(p=>p.id);if(!ids.length)return;for(const k in INP)delete INP[k];const team=ids.map(id=>({id,n:P(id).n,a_:P(id).a}));for(let i=0;team.length<({kart:6,smash:4,derby:4}[S.g]);i++)team.push({id:null,n:CPU[i],a_:11-i});
 RT={kart:Kart,smash:Smash,derby:Derby}[S.g](team);RT.team=team;RT.go=-3.5;playT=performance.now();enter('play',0,{in:ids})}
const input=k=>{const i=k.id&&INP[k.id];return i&&performance.now()-i.at<2500?i:null};
function endPlay(order){const hum=order.filter(k=>k.id&&P(k.id));hum.forEach((k,i)=>i<3&&pay(k.id,3-i));const tab=order.map((k,i)=>({n:k.n,a:k.a_,id:k.id,p:i+1}));RT.free?.();RT=null;finishGame();S.d.tab=tab}
function playFrame(){if(!RT||S?.ph!='play'){if(RT){RT.free?.();RT=null}return}const t=performance.now();let dt=Math.min(.12,(t-playT)/1000);playT=t;const g0=Math.ceil(-RT.go);
 while(dt>0){const h=Math.min(dt,1/60);RT.go+=h;RT.step(h,RT.go);dt-=h}
 const g1=Math.ceil(-RT.go);if(g1!=g0&&g1>=0&&g1<=3)sfx(g1?'pop':'go');RT.gl?.();
 if(t-hudT>400){hudT=t;let ch=0;for(const k of RT.team)if(k.id&&P(k.id)){const h=RT.hud(k),s=JSON.stringify(h);if(P(k.id).hs!=s){P(k.id).hs=s;P(k.id).hud=h;ch=1}}if(ch)bump()}
 if(RT.done){const o=RT.done;endPlay(o)}}
const label=(c,s,x,y,z,f='#fff',al='center')=>{c.font=z+'px "Lilita One",sans-serif';c.textAlign=al;c.textBaseline='middle';c.lineJoin='round';c.lineWidth=z*.2;c.strokeStyle='#231a3a';c.strokeText(s,x,y);c.fillStyle=f;c.fillText(s,x,y)};
const countdown=(c,w,h,go)=>{if(go<0&&go>-3)label(c,Math.ceil(-go),w/2,h*.45,h*.3,'#ffd02e');else if(go>=0&&go<.9)label(c,'Go!',w/2,h*.45,h*.3,'#ffd02e')};

// ===== Kart Chaos =====
const TN=400,RW=8,WALL=14,LAPS=3;
const TRACKS=[{n:'Muddle Meadow',sky:'#7fd0ec',g:['#66b34e','#5aa545'],road:'#5b5668',hill:'#79c08a',tree:'#3f8f5a',pts:[[0,0],[60,-6],[118,8],[136,58],[100,92],[62,76],[34,104],[52,148],[16,178],[-44,164],[-62,118],[-34,76],[-78,50],[-98,8],[-50,-10]]},
 {n:'Custard Canyon',sky:'#ffc98a',g:['#e8b96a','#e0ac58'],road:'#7a4b46',hill:'#c9744a',tree:'#4f8f5a',pts:[[0,0],[70,0],[128,-22],[168,20],[140,70],[84,58],[48,92],[92,130],[64,176],[2,166],[-24,118],[-72,136],[-112,96],[-84,46],[-116,2],[-62,-20]]},
 {n:'Snowball Pass',sky:'#2c3a6e',g:['#e9f1fb','#dbe7f5'],road:'#56648a',hill:'#b9cbe6',tree:'#2f6f6a',pts:[[0,0],[52,8],[96,-22],[146,-10],[150,44],[104,66],[116,116],[72,150],[28,122],[-12,150],[-62,140],[-70,92],[-28,62],[-70,30],[-60,-14]]}];
function makeTrack(T){const P=T.pts,n=P.length,D=[];for(let i=0;i<n;i++)for(let j=0;j<120;j++){const u=j/120,[a,b,c,d]=[-1,0,1,2].map(k=>P[(i+k+n)%n]),f=q=>.5*(2*b[q]+(c[q]-a[q])*u+(2*a[q]-5*b[q]+4*c[q]-d[q])*u*u+(3*b[q]-a[q]-3*c[q]+d[q])*u*u*u);D.push([f(0),f(1)])}
 let L=0;const A=D.map((p,i)=>{const r=L,q=D[(i+1)%D.length];L+=Math.hypot(q[0]-p[0],q[1]-p[1]);return r});const s=[];let j=0;for(let i=0;i<TN;i++){const w=i/TN*L;while(j<D.length-1&&A[j+1]<=w)j++;const p=D[j],q=D[(j+1)%D.length],u=(w-A[j])/Math.hypot(q[0]-p[0],q[1]-p[1]);s.push({x:p[0]+(q[0]-p[0])*u,z:p[1]+(q[1]-p[1])*u})}
 s.forEach((p,i)=>{const q=s[(i+1)%TN],o=s[(i+TN-1)%TN];p.a=Math.atan2(q.x-o.x,q.z-o.z);p.rx=-Math.cos(p.a);p.rz=Math.sin(p.a)});s.forEach((p,i)=>p.k=wrapA(s[(i+4)%TN].a-s[(i+TN-4)%TN].a));return{...T,s,L}}
function Kart(team){const tr=makeTrack(TRACKS[S.trk=((S.trk??-1)+1)%TRACKS.length]),s=tr.s,at=(i,l)=>{const p=s[((i%TN)+TN)%TN];return{x:p.x+p.rx*l,z:p.z+p.rz*l,a:p.a}};
 const boxes=[],pads=[],goo=[],birds=[],fx=[];for(const f of[.13,.36,.6,.82])for(const l of[-5,-1.7,1.7,5])boxes.push({...at(f*TN|0,l),off:0});for(const[f,l]of[[.05,-3],[.25,3],[.48,0],[.71,-3],[.93,3]])pads.push(at(f*TN|0,l));
 const ks=team;shuf(ks.map((_,i)=>i)).forEach((slot,i)=>{const k=ks[i],r=slot>>1,p=at(-4-r*4-(slot%2)*2,slot%2?3:-3);Object.assign(k,p,{i:(TN-4-r*4-(slot%2)*2)%TN,lap:-1,v:0,s:0,kx:0,kz:0,spin:0,boost:0,slow:0,shield:0,item:null,dr:0,ch:0,lat:0,fin:0,f:k.id?1:.9+Math.random()*.06,ai:Math.random()*6-3,use:0,cx:0,cz:0})});
 const prog=k=>k.lap*TN+k.i,rank=()=>[...ks].sort((a,b)=>(a.fin||1e9)-(b.fin||1e9)||prog(b)-prog(a));let first=0,order=rank();
 const puff=(x,z,c,n=8)=>{for(let i=0;i<n&&fx.length<140;i++)fx.push({x,z,y:.6,vx:(Math.random()-.5)*9,vy:3+Math.random()*6,vz:(Math.random()-.5)*9,t:.7,c})};
 const hit=k=>{if(k.spin>0||k.fin)return;if(k.shield>0){k.shield=0;sfx('pop');return}k.spin=1.2;k.dr=0;k.boost=0;puff(k.x,k.z,'#fffaf0',12);sfx('crash')};
 function use(k){const it=k.item;if(!it)return;k.item=null;if(it=='chilli'){k.boost=1.8;puff(k.x,k.z,'#ff8d3a')}else if(it=='custard')goo.push({x:k.x-Math.sin(k.a)*3.4,z:k.z-Math.cos(k.a)*3.4,t:40});else if(it=='shield')k.shield=9;
  else if(it=='chicken'){const p=order.indexOf(k),to=order[p-1];birds.push({x:k.x+Math.sin(k.a)*3,z:k.z+Math.cos(k.a)*3,a:k.a,i:k.i,to:to&&!to.fin?to:null,by:k,t:9})}else for(const o of order.slice(0,order.indexOf(k)))if(!o.fin){if(o.shield>0)o.shield=0;else{o.slow=3.2;puff(o.x,o.z,'#9bbf4a')}}sfx(it=='custard'?'pop':'join')}
 const near=(i,x,z,w)=>{let b=i,m=1e9;for(let d=-w;d<=w;d++){const j=(i+d+TN)%TN,q=(s[j].x-x)**2+(s[j].z-z)**2;if(q<m){m=q;b=j}}return b};
 function drive(k,dt,go){const p=s[k.i];let x=0,h=0;const I=input(k);
  if(I&&!k.fin){x=I.x;h=I.h;if(take(I,'n',1)&&go>0)use(k)}else{const l=8+(k.v*.22|0),t=at(k.i+l,k.ai*.8+p.k*3);x=clamp(-wrapA(Math.atan2(t.x-k.x,t.z-k.z)-k.a)*2.2,-1,1);if(k.item&&(k.use-=dt)<0)use(k)}
  if(go<0)return;for(const q of['boost','slow','shield'])k[q]=Math.max(0,k[q]-dt);k.s+=(x-k.s)*Math.min(1,dt*11);const off=Math.abs(k.lat)>RW;
  let top=31*k.f*(k.boost>0?1.42:1)*(k.slow>0?.58:1)*(off&&!(k.boost>0)?.55:1);if(!k.id&&first)top*=.95;if(k.fin)top=16;
  if(k.spin>0){k.spin-=dt;k.v*=Math.exp(-3*dt);k.dr=0}else{k.v+=(top-k.v)*(k.v<top?(k.boost>0?3:1.1):2)*dt;
   if(h&&!k.dr&&Math.abs(x)>.25&&k.v>13){k.dr=Math.sign(x);k.ch=0}
   if(k.dr){k.ch+=dt;if(!h||k.v<9){if(k.ch>.65){k.boost=Math.max(k.boost,k.ch>1.5?1.5:.8);sfx('join')}k.dr=0}}
   const rate=k.dr?k.dr*1.3+k.s*.85:k.s*1.8;k.a-=rate*clamp(k.v/11,0,1)*dt;
   const df=wrapA(s[(k.i+4)%TN].a-k.a);if(Math.abs(x)<.15&&!k.dr)k.a+=df*dt*1.3;if(Math.abs(df)>1.9)k.a+=Math.sign(df)*2*dt}
  k.x+=(Math.sin(k.a)*k.v+k.kx)*dt;k.z+=(Math.cos(k.a)*k.v+k.kz)*dt;k.kx*=Math.exp(-4*dt);k.kz*=Math.exp(-4*dt);
  const j=near(k.i,k.x,k.z,10),dj=j-k.i;if(dj<-TN/2){k.lap++;if(k.lap>=LAPS&&!k.fin){k.fin=go;if(k.id&&!first)first=go;sfx(k.id?'fanfare':'pop')}else if(k.lap>0&&k.id)sfx('join')}else if(dj>TN/2)k.lap--;k.i=j;
  const q=s[j];k.lat=(k.x-q.x)*q.rx+(k.z-q.z)*q.rz;if(Math.abs(k.lat)>WALL){const e=k.lat-Math.sign(k.lat)*WALL;k.x-=q.rx*e;k.z-=q.rz*e;k.v*=Math.exp(-2.2*dt);k.a+=wrapA(q.a-k.a)*dt*2.5}
  for(const b of boxes)if(!b.off&&(b.x-k.x)**2+(b.z-k.z)**2<5){b.off=4;puff(b.x,b.z,'#ffd02e');if(!k.item&&!k.fin){const r=order.indexOf(k)/Math.max(1,ks.length-1),w=[2+r*3,3-r*2,r?2+r:0,2-r,r>.4?r*1.6:0],kk=Object.keys(ITEMS);k.item=kk[weighted(w)];k.use=1+Math.random()*4;if(k.id)sfx('pop')}}
  for(const b of pads)if((b.x-k.x)**2+(b.z-k.z)**2<7)k.boost=Math.max(k.boost,.9);
  for(const g of goo)if(g.t<39.5&&(g.x-k.x)**2+(g.z-k.z)**2<4){g.t=0;hit(k)}}
 function step(dt,go){for(const k of ks)drive(k,dt,go);order=rank();
  for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){const a=ks[i],b=ks[j],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||.01;if(d<2.7){const e=(2.7-d)/2,ux=dx/d,uz=dz/d;a.x-=ux*e;a.z-=uz*e;b.x+=ux*e;b.z+=uz*e;const f=go>0?5:0;a.kx-=ux*f;a.kz-=uz*f;b.kx+=ux*f;b.kz+=uz*f}}
  for(const b of boxes)b.off=Math.max(0,b.off-dt);for(const g of goo)g.t-=dt;for(const l of[goo,birds,fx])for(let i=l.length;i--;)if(l[i].t<=0)l.splice(i,1);
  for(const b of birds){b.t-=dt;b.i=near(b.i,b.x,b.z,8);let t=at(b.i+7,0);if(b.to&&Math.hypot(b.to.x-b.x,b.to.z-b.z)<24)t=b.to;b.a+=clamp(wrapA(Math.atan2(t.x-b.x,t.z-b.z)-b.a),-5*dt,5*dt);b.x+=Math.sin(b.a)*50*dt;b.z+=Math.cos(b.a)*50*dt;for(const k of ks)if(k!=b.by&&Math.hypot(k.x-b.x,k.z-b.z)<2.3){b.t=0;hit(k)}}
  for(const f of fx){f.t-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.z+=f.vz*dt;f.vy-=16*dt}
  if(!R.done){const hum=ks.filter(k=>k.id&&P(k.id));if(hum.every(k=>k.fin)||(first&&go>first+25)||go>240)R.end??=go+3;if(R.end&&go>R.end)R.done=rank()}}
 // --- pictures ---
 const views=ks.filter(k=>k.id),nv=views.length,cols=nv<2?1:nv<5?2:nv<7?3:4,rows=Math.ceil(nv/cols);let G=null,bad=0;
 function map(c,x,y,z){const X=s.map(p=>-p.x),Z=s.map(p=>-p.z),x0=Math.min(...X),z0=Math.min(...Z),k=z/Math.max(Math.max(...X)-x0,Math.max(...Z)-z0),px=v=>x+(v-x0)*k,pz=v=>y+(v-z0)*k;c.lineJoin='round';for(const[w,f]of[[z*.085,'#231a3a'],[z*.05,'#fffaf0']]){c.strokeStyle=f;c.lineWidth=w;c.beginPath();s.forEach((p,i)=>c.lineTo(px(-p.x),pz(-p.z)));c.closePath();c.stroke()}
  for(const k of[...order].reverse()){el(c,px(-k.x),pz(-k.z),z*.04,z*.04,'#231a3a');el(c,px(-k.x),pz(-k.z),z*.029,z*.029,COLS[k.a_%12])}}
 function hud(c,W,H){const w=W/cols,h=H/rows;if(!G){c.fillStyle=tr.g[0];c.fillRect(0,0,W,H);map(c,W*.2,H*.08,Math.min(W*.6,H*.84));countdown(c,W,H,R.go);return}
  views.forEach((k,i)=>{const x=i%cols*w,y=(i/cols|0)*h,u=Math.min(w,h*1.5)/100,mid=nv>1&&nv==cols*rows&&cols%2==0&&rows%2==0?Math.min(W,H)*.09:0,row=i/cols|0,up=row==rows/2-1?mid:0,dn=row==rows/2?mid:0,pl=order.indexOf(k)+1;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();label(c,ORD(pl),x+4*u,y+h-9*u-up,12*u,pl==1?'#ffd02e':'#fff','left');label(c,k.n,x+4*u,y+6*u+dn,5.5*u,'#fff','left');label(c,k.fin?'Finished':`Lap ${clamp(k.lap+1,1,LAPS)}/${LAPS}`,x+w-4*u,y+6*u+dn,5.5*u,'#fff','right');
   c.fillStyle='rgba(35,26,58,.6)';c.beginPath();c.roundRect(x+w-18*u,y+h-18*u-up,15*u,15*u,3*u);c.fill();if(k.item){c.font=9*u+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.fillText(ITEMS[k.item][0],x+w-10.5*u,y+h-10*u-up)}
   if(k.boost>0){c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=u*.7;for(let q=0;q<14;q++){const a=q/14*TAU+R.go*3,r=Math.max(w,h);c.beginPath();c.moveTo(x+w/2+Math.cos(a)*r*.38,y+h/2+Math.sin(a)*r*.38);c.lineTo(x+w/2+Math.cos(a)*r*.6,y+h/2+Math.sin(a)*r*.6);c.stroke()}}
   if(k.slow>0)label(c,'Pooh!',x+w/2,y+h*.3,9*u,'#c6e05a');if(k.fin)label(c,ORD(pl)+'!',x+w/2,y+h*.4,20*u,'#ffd02e');countdown2(c,x,y,w,h);c.restore();c.strokeStyle='#231a3a';c.lineWidth=5;c.strokeRect(x,y,w,h)});
  const spare=cols*rows-nv,m=Math.min(w,h);if(spare){c.fillStyle=tr.g[0];c.fillRect(W-w*spare,H-h,w*spare,h);map(c,W-w*spare/2-m*.36,H-h/2-m*.36,m*.72);label(c,tr.n,W-w*spare/2,H-h*.05-6,m*.06)}else{const z=Math.min(W,H)*(nv<2?.24:.12);nv<2?map(c,W-z*1.15,H*.17,z):(c.fillStyle='rgba(35,26,58,.6)',c.beginPath(),c.arc(W/2,H/2,z*.78,0,TAU),c.fill(),map(c,W/2-z/2,H/2-z/2,z))}}
 const countdown2=(c,x,y,w,h)=>{c.save();c.translate(x,y);countdown(c,w,h,R.go);c.restore()};
 function gl(){const cv=$('#gl3');if(!cv||bad)return;if(!G||G.cv!=cv){G?.free();try{G=kartGL(cv,tr,ks,boxes,pads)}catch(e){console.warn('No 3D here, using the map view',e.message);bad=1;G=null;return}}G.draw(views,cols,rows,{goo,birds,fx,boxes,go:R.go})}
 const R={step,hudDraw:hud,gl,free:()=>G?.free(),hud:k=>({t:k.fin?'Finished '+ORD(order.indexOf(k)+1):`${ORD(order.indexOf(k)+1)} · Lap ${clamp(k.lap+1,1,LAPS)}/${LAPS}`,i:k.item}),dbg:{ks,tr,order:()=>order}};return R}

// 3D scene for the karts
function kartGL(cv,tr,ks,boxes,pads){const T=THREE,re=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});re.setScissorTest(true);re.autoClear=true;const sc=new T.Scene(),s=tr.s,all=[];sc.background=new T.Color(tr.sky);sc.fog=new T.Fog(tr.sky,90,260);
 sc.add(new T.HemisphereLight('#ffffff',tr.g[1],1.9));const sun=new T.DirectionalLight('#fff4d8',2.2);sun.position.set(-40,80,-30);sc.add(sun);
 const mat=c=>new T.MeshLambertMaterial({color:c}),tex=(w,h,f,rx,ry)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;if(rx)t.repeat.set(rx,ry);t.anisotropy=4;return t};
 const mesh=(g,m,x=0,y=0,z=0,p=sc)=>{const o=new T.Mesh(g,typeof m=='string'?mat(m):m);o.position.set(x,y,z);p.add(o);return o},ball=(r,m,x,y,z,p,sx=1,sy=1,sz=1)=>{const o=mesh(new T.SphereGeometry(r,18,14),m,x,y,z,p);o.scale.set(sx,sy,sz);return o},box=(w,h,d,m,x,y,z,p)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p);
 const gr=mesh(new T.PlaneGeometry(1400,1400),new T.MeshLambertMaterial({map:tex(64,64,c=>{c.fillStyle=tr.g[0];c.fillRect(0,0,64,64);c.fillStyle=tr.g[1];c.fillRect(0,0,32,32);c.fillRect(32,32,32,32)},70,70)}));gr.rotation.x=-Math.PI/2;gr.position.y=-.06;
 const strip=(l0,l1,y,m,vs)=>{const p=[],u=[],ix=[];for(let i=0;i<=TN;i++){const q=s[i%TN];for(const l of[l0,l1])p.push(q.x+q.rx*l,y,q.z+q.rz*l);u.push(0,i/TN*vs,1,i/TN*vs);if(i<TN){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();m.side=T.DoubleSide;return mesh(g,m)};
 strip(-RW,RW,0,new T.MeshLambertMaterial({map:tex(128,128,c=>{c.fillStyle=tr.road;c.fillRect(0,0,128,128);c.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<60;i++)c.fillRect(rnd(1,i)*128,rnd(2,i)*128,3,3);c.fillStyle='#fffaf0';c.fillRect(62,0,4,60)})}),70);
 const kerb=()=>new T.MeshLambertMaterial({map:tex(4,64,c=>{c.fillStyle='#fffaf0';c.fillRect(0,0,4,64);c.fillStyle='#e8432e';c.fillRect(0,0,4,32)})});strip(-RW-.9,-RW,.03,kerb(),130);strip(RW,RW+.9,.03,kerb(),130);
 // start line and arch
 const p0=s[0],g0=new T.Group();g0.position.set(p0.x,0,p0.z);g0.rotation.y=p0.a;sc.add(g0);const chk=tex(128,32,c=>{for(let i=0;i<16;i++)for(let j=0;j<4;j++){c.fillStyle=(i+j)%2?'#231a3a':'#fff';c.fillRect(i*8,j*8,8,8)}});const ln=mesh(new T.PlaneGeometry(RW*2,3),new T.MeshLambertMaterial({map:chk}),0,.05,0,g0);ln.rotation.x=-Math.PI/2;for(const x of[-RW-1.5,RW+1.5])mesh(new T.CylinderGeometry(.5,.6,9,10),'#e8432e',x,4.5,0,g0);
 box(RW*2+4,2.6,.6,new T.MeshLambertMaterial({map:tex(512,64,c=>{c.fillStyle='#e8432e';c.fillRect(0,0,512,64);c.fillStyle='#fff';c.font='44px "Lilita One",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('KART CHAOS',256,35)})}),0,8.6,0,g0);
 // scenery kept clear of the road
 const free=(x,z,d)=>s.every(q=>(q.x-x)**2+(q.z-z)**2>d*d),inst=(g,m,n,put)=>{const o=new T.InstancedMesh(g,mat(m),n),d=new T.Object3D();for(let i=0;i<n;i++){d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.setScalar(1);put(d,i);d.updateMatrix();o.setMatrixAt(i,d.matrix)}o.frustumCulled=false;sc.add(o)};
 const spots=[];for(let i=0;i<900&&spots.length<150;i++){const x=-170+rnd(3,i)*400,z=-90+rnd(4,i)*330;if(free(x,z,WALL+4))spots.push([x,z,.8+rnd(5,i)*.9])}
 inst(new T.CylinderGeometry(.5,.7,4,7),'#8a5a34',spots.length,(d,i)=>{const[x,z,k]=spots[i];d.position.set(x,2*k,z);d.scale.setScalar(k)});inst(new T.IcosahedronGeometry(3,1),tr.tree,spots.length,(d,i)=>{const[x,z,k]=spots[i];d.position.set(x,6*k,z);d.scale.set(k,k*1.2,k)});
 inst(new T.CylinderGeometry(.9,.9,1.6,10),'#e8b34a',TN/4*2,(d,i)=>{const q=s[(i>>1)*4],l=(i%2?1:-1)*(WALL+1.4);d.position.set(q.x+q.rx*l,.9,q.z+q.rz*l);d.rotation.set(Math.PI/2,0,q.a+Math.PI/2)});
 inst(new T.SphereGeometry(1,16,10),tr.hill,16,(d,i)=>{const a=i/16*TAU,r=250+rnd(8,i)*40;d.position.set(20+Math.cos(a)*r,-6,75+Math.sin(a)*r);d.scale.set(50+rnd(9,i)*30,28+rnd(10,i)*34,50)});inst(new T.SphereGeometry(1,10,8),'#ffffff',24,(d,i)=>{const a=(i>>1)/12*TAU;d.position.set(20+Math.cos(a)*210+(i%2)*9,70+rnd(11,i>>1)*25,75+Math.sin(a)*210);d.scale.set(15,6,9)});
 // giant onlookers
 const spot=(n)=>{for(let i=0;i<400;i++){const x=-120+rnd(n,i)*300,z=-60+rnd(n+1,i)*270;if(free(x,z,WALL+13)&&!free(x,z,WALL+26))return[x,z]}return[20,-80]};
 for(const n of[21,41]){const[x,z]=spot(n),g=new T.Group();g.position.set(x,0,z);const q=s.reduce((a,b)=>(b.x-x)**2+(b.z-z)**2<(a.x-x)**2+(a.z-z)**2?b:a);g.rotation.y=Math.atan2(q.x-x,q.z-z);sc.add(g);if(n==21){const k='#f0b98e';ball(8,k,0,10,0,g,1.1,.95,.95);ball(4,k,0,20,1,g);ball(4.1,'#231a3a',0,21.3,.2,g,1,.8,1);ball(1.5,'#231a3a',0,25.4,0,g);const b=mesh(new T.CylinderGeometry(8.4,8,3,24),'#e8432e',0,6.5,0,g);b.scale.z=.95;for(const e of[-1,1]){ball(.6,'#231a3a',e*1.5,20.2,4.7,g);ball(2.7,k,e*9.5,15,3,g,1,1.9,1);ball(3.2,k,e*5,2.5,0,g,1,1.2,1.2)}}
  else{ball(7,'#fffaf0',0,9,0,g,1,.9,1.2);ball(4,'#fffaf0',0,17,6,g);for(const e of[-1,1]){ball(.7,'#231a3a',e*2,18,9.3,g);mesh(new T.CylinderGeometry(.5,.5,5),'#f08a1c',e*3,1.8,0,g);ball(3,'#e4dccb',e*6.5,9,-1,g,.5,1,1.5)}for(const[y,z]of[[21.5,7],[22,5],[21.3,3]])ball(1.6,'#e8432e',0,y,z,g);const b=mesh(new T.ConeGeometry(1.4,3.4,8),'#f08a1c',0,16.5,10.8,g);b.rotation.x=Math.PI/2}}
 for(const p of pads){const o=mesh(new T.PlaneGeometry(4.4,5),new T.MeshBasicMaterial({map:tex(64,64,c=>{c.fillStyle='#14a39b';c.fillRect(0,0,64,64);c.strokeStyle='#fff36b';c.lineWidth=9;for(const y of[26,50]){c.beginPath();c.moveTo(10,y);c.lineTo(32,y-18);c.lineTo(54,y);c.stroke()}})}),p.x,.07,p.z);o.rotation.set(-Math.PI/2,0,p.a+Math.PI,'YXZ');o.rotation.set(-Math.PI/2,p.a+Math.PI,0,'YXZ')}
 const qt=new T.MeshLambertMaterial({map:tex(64,64,c=>{c.fillStyle='#ffc52e';c.fillRect(0,0,64,64);c.strokeStyle='#e8432e';c.lineWidth=8;c.strokeRect(0,0,64,64);c.fillStyle='#231a3a';c.font='46px "Lilita One",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('?',32,35)})}),bx=boxes.map(b=>box(1.8,1.8,1.8,qt,b.x,1.7,b.z,sc));
 const shad=new T.MeshBasicMaterial({color:'#1a1330',transparent:true,opacity:.28,depthWrite:false});
 const cars=ks.map(k=>{const g=new T.Group(),b=new T.Group(),col=mat(COLS[k.a_%12]),dk=mat('#231a3a'),wh=mat('#fffaf0');sc.add(g);g.add(b);const sh=mesh(new T.CircleGeometry(1.9,18),shad,0,.09,0,g);sh.rotation.x=-Math.PI/2;
  box(1.7,.5,3,col,0,.62,0,b);box(1.2,.42,1,col,0,.6,1.8,b);box(2.1,.16,.5,wh,0,.42,2.25,b);box(2,.14,.6,wh,0,1.45,-1.55,b);for(const x of[-.7,.7])box(.14,.6,.3,dk,x,1.1,-1.5,b);const wg=new T.CylinderGeometry(.5,.5,.45,14);wg.rotateZ(Math.PI/2);const w=[[-1.1,1.25],[1.1,1.25],[-1.15,-1.1],[1.15,-1.1]].map(([x,z])=>{const o=mesh(wg,dk,x,.5,z,b);box(.5,.3,.3,wh,0,0,0,o);return o});
  ball(.62,wh,0,1.25,-.35,b,1,1,.9);ball(.78,col,0,2.2,-.3,b);for(const x of[-.3,.3]){ball(.2,wh,x,2.32,.38,b);ball(.1,dk,x,2.32,.56,b)}const e=k.a_%4;if(e<3)for(const x of[-.5,.5]){const q=e==1?mesh(new T.ConeGeometry(.28,.6,8),col,x,2.95,-.3,b):ball(.28,col,x,e?3.2:2.85,-.3,b,1,e?2.2:1,1)}else mesh(new T.ConeGeometry(.3,.8,6),col,0,3.2,-.3,b);
  const bub=ball(2.5,new T.MeshBasicMaterial({color:'#9fe8ff',transparent:true,opacity:.35,depthWrite:false}),0,1.3,0,g),sp=[-1,1].map(x=>ball(.3,new T.MeshBasicMaterial({color:'#5ad1ff'}),x,.35,-1.9,b)),fl=mesh(new T.ConeGeometry(.45,1.8,8),new T.MeshBasicMaterial({color:'#ff9a2e'}),0,.8,-2.6,b);fl.rotation.x=-Math.PI/2;
  const tag=new T.Sprite(new T.SpriteMaterial({map:tex(256,64,c=>{c.font='40px "Lilita One",sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=9;c.lineJoin='round';c.strokeStyle='#231a3a';c.strokeText(k.n,128,34);c.fillStyle='#fff';c.fillText(k.n,128,34)}),depthWrite:false}));tag.scale.set(5,1.25,1);tag.position.y=4.3;g.add(tag);return{g,b,w,bub,sp,fl,tag,k}});
 const pool=(n,f)=>Array.from({length:n},()=>{const o=f();o.visible=false;sc.add(o);return o}),gooM=pool(30,()=>{const g=new T.Group();ball(1.4,'#ffd84a',0,.05,0,g,1,.25,1);ball(.6,'#ffe88a',.2,.35,.1,g,1,.5,1);return g}),bird=pool(8,()=>{const g=new T.Group();ball(.9,'#fffaf0',0,1.2,0,g,1,.9,1.3);ball(.5,'#fffaf0',0,2,.9,g);ball(.2,'#e8432e',0,2.55,.9,g);const b=mesh(new T.ConeGeometry(.2,.5,6),'#f08a1c',0,1.95,1.5,g);b.rotation.x=Math.PI/2;return g}),fxM=pool(140,()=>new T.Mesh(new T.SphereGeometry(.28,6,5),new T.MeshBasicMaterial()));
 const cams=ks.map(()=>{const c=new T.PerspectiveCamera(68,1,.3,520);c.userData={};return c});let q=1,slow=0,last=0;
 return{cv,free(){re.dispose();re.forceContextLoss();if(cv.isConnected){const n=cv.cloneNode();n.width=n.height=1;cv.replaceWith(n)}} // a used canvas can't be started again
 ,draw(views,cols,rows,o){const now=performance.now(),ft=last?now-last:16;last=now;slow+=ft>30?1:-.5;if(slow<0)slow=0;if(slow>40&&q>.45){q*=.8;slow=0} // ease the picture quality on slower machines
  const r=cv.getBoundingClientRect(),pr=Math.min(devicePixelRatio||1,1.5)*q,W=Math.round(r.width),H=Math.round(r.height);if(!W||!H)return;if(cv._k!=W+'/'+H+'/'+pr){cv._k=W+'/'+H+'/'+pr;re.setPixelRatio(pr);re.setSize(W,H,false)}
  boxes.forEach((b,i)=>{bx[i].visible=!b.off;bx[i].rotation.set(.4,o.go*1.8+i,0);bx[i].position.y=1.8+Math.sin(o.go*3+i)*.25});
  for(const c of cars){const k=c.k;c.g.position.set(k.x,0,k.z);c.g.rotation.y=k.a;c.b.rotation.y=k.spin>0?k.spin*12:k.dr?-k.dr*.42:-k.s*.12;c.b.rotation.z=k.s*.07*(k.v/30);c.b.position.y=k.v>2?Math.abs(Math.sin(o.go*22+k.a_))*.05:0;c.w.forEach((w,i)=>{w.rotation.x=o.go*k.v*2;w.rotation.y=i<2?-k.s*.4:0;w.rotation.order='YXZ'});c.bub.visible=k.shield>0&&(k.shield>1.5||Math.sin(o.go*20)>0);c.fl.visible=k.boost>0;c.fl.scale.setScalar(.8+Math.random()*.5);for(const p of c.sp){p.visible=!!k.dr&&k.ch>.2;p.scale.setScalar(.7+Math.random()*.9);p.material.color.set(k.ch>1.5?'#ff9a2e':k.ch>.65?'#5ad1ff':'#ffffff')}}
  const put=(m,l,f)=>m.forEach((x,i)=>{x.visible=i<l.length;if(l[i])f(x,l[i])});put(gooM,o.goo,(m,g)=>m.position.set(g.x,0,g.z));put(bird,o.birds,(m,b)=>{m.position.set(b.x,Math.abs(Math.sin(o.go*18))*.5,b.z);m.rotation.y=b.a});put(fxM,o.fx,(m,f)=>{m.position.set(f.x,Math.max(.1,f.y),f.z);m.material.color.set(f.c)});
  re.setScissor(0,0,W,H);re.setViewport(0,0,W,H);const w=W/cols,h=H/rows;views.forEach((k,i)=>{const c=cams[ks.indexOf(k)],u=c.userData;u.a??=k.a;u.a+=wrapA(k.a-u.a)*Math.min(1,ft*.007);const B=k.boost>0?1:0;u.b=(u.b||0)+(B-(u.b||0))*Math.min(1,ft*.006);const dx=Math.sin(u.a),dz=Math.cos(u.a),back=7.6+u.b*1.4;c.position.set(k.x-dx*back,4,k.z-dz*back);c.lookAt(k.x+dx*7,1.3,k.z+dz*7);c.fov=66+u.b*12;c.aspect=w/h;c.updateProjectionMatrix();
   for(const q of cars){const ax=q.k.x-c.position.x,az=q.k.z-c.position.z,ahead=ax*dx+az*dz,side=Math.abs(ax*dz-az*dx);q.tag.visible=q.k!=k&&ahead>back+3;q.g.visible=q.k==k||!(ahead<back-1.5&&side<3.5)} // nobody blocks your view from behind
   const x=i%cols*w,y=H-((i/cols|0)+1)*h;re.setViewport(x,y,w,h);re.setScissor(x,y,w,h);re.render(sc,c)})}}}

// ===== Sumo Smash =====
function Smash(team){const n=team.length,r=n>8?.085:n>5?.1:.12,ks=team;let round=0,R=1,t0=0,falls=[],wait=0;for(const k of ks)k.sc=0;
 function deal(){round++;R=1;t0=0;falls=[];wait=0;X.go=-3.2;shuf(ks).forEach((k,i)=>{const a=i/n*TAU;Object.assign(k,{x:Math.cos(a)*.62,y:Math.sin(a)*.62,vx:0,vy:0,cd:0,dash:0,out:0,dir:Math.cos(a)>0?-1:1,fx:-Math.cos(a),fy:-Math.sin(a),th:0})})}
 function step(dt,go){if(go<0)return;t0+=dt;R=1-.6*clamp((t0-12)/38,0,1);const live=ks.filter(k=>!k.out);
  for(const k of ks){if(k.out){k.out+=dt;continue}const I=input(k);let x=0,y=0,d=0;if(I){x=I.x;y=I.y;d=take(I,'n',1)}else{const o=live.filter(q=>q!=k).sort((a,b)=>Math.hypot(a.x-k.x,a.y-k.y)-Math.hypot(b.x-k.x,b.y-k.y))[0],e=Math.hypot(k.x,k.y);if(e>R*.72){x=-k.x/e;y=-k.y/e}else if(o){const q=Math.hypot(o.x-k.x,o.y-k.y);x=(o.x-k.x)/q*.75;y=(o.y-k.y)/q*.75;d=q<.45&&Math.random()<dt*1.3}}
   const l=Math.hypot(x,y);if(l>.15){k.fx=x/l;k.fy=y/l;if(Math.abs(x)>.15)k.dir=Math.sign(x)}k.cd=Math.max(0,k.cd-dt);k.dash=Math.max(0,k.dash-dt);if(d&&!k.cd){k.vx+=k.fx*1.5;k.vy+=k.fy*1.5;k.cd=1.3;k.dash=.35}
   k.vx+=x*1.9*dt;k.vy+=y*1.9*dt;const f=Math.exp(-2.1*dt);k.vx*=f;k.vy*=f;k.x+=k.vx*dt;k.y+=k.vy*dt}
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=ks[i],b=ks[j];if(a.out||b.out)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.001;if(d<r*2){const ux=dx/d,uy=dy/d,e=(r*2-d)/2;a.x-=ux*e;a.y-=uy*e;b.x+=ux*e;b.y+=uy*e;const c=(a.vx-b.vx)*ux+(a.vy-b.vy)*uy;if(c>0){const A=c*(b.dash&&!a.dash?1.45:a.dash?.45:.95)+.12,B=c*(a.dash&&!b.dash?1.45:b.dash?.45:.95)+.12;a.vx-=ux*A;a.vy-=uy*A;b.vx+=ux*B;b.vy+=uy*B;if(c>.7)sfx('bump')}}}
  for(const k of live)if(Math.hypot(k.x,k.y)>R+r*.25&&ks.filter(q=>!q.out).length>1){k.out=.001;falls.push(k);sfx('crash')}
  const left=ks.filter(k=>!k.out);if(left.length<2||t0>75){if(!wait){for(const k of left)falls.push(k);falls.forEach((k,i)=>k.sc+=i);sfx('fanfare')}wait+=dt;if(wait>2.8){if(round>=3)X.done=[...ks].sort((a,b)=>b.sc-a.sc||falls.indexOf(b)-falls.indexOf(a));else deal()}}}
 function draw(c,W,H){const t=performance.now()/1000;c.fillStyle='#7a2230';c.fillRect(0,0,W,H);crowd(c,W,H*.2,H*.16,t,2);const rx=Math.min(W*.44,H*.86),ry=rx*.47,cx=W/2,cy=H*.6;el(c,cx,cy+H*.05,rx*1.13,ry*1.15,'#8c5a28');el(c,cx,cy,rx*1.13,ry*1.15,'#b9803f');el(c,cx,cy,rx*1.02*R,ry*1.02*R,'#fffaf0');el(c,cx,cy,rx*.98*R,ry*.98*R,'#dcb06c');
  const s=r*2*rx/88;for(const k of[...ks].sort((a,b)=>(a.out?a.y-9*(a.y<0):a.y)-(b.out?b.y-9*(b.y<0):b.y))){const x=cx+k.x*rx,y=cy+k.y*ry+r*ry*.6;let dy=0,o={i:k.a_,belt:COLS[k.a_%12],step:Math.hypot(k.vx,k.vy)>.12?Math.sin(t*12+k.a_):0,arm:k.dash?1.2:.5};if(k.out){if(k.out>1.6)continue;dy=-Math.sin(Math.min(1,k.out*1.6)*Math.PI)*H*.16+Math.max(0,k.out-.6)*H*.9;o={...o,air:1,dizzy:1,rot:k.out*5}}else if(wait)o.happy=1,o.arm=Math.abs(Math.sin(t*6))*1.3;
   if(k.dash)el(c,x-k.fx*rx*.05,y,r*rx*1.2,r*ry,'rgba(255,255,255,.35)');sumo(c,x+(k.out?k.x*k.out*rx*.25:0),y+dy,s,k.dir,o);}for(const k of ks)if(!k.out)label(c,k.n,cx+k.x*rx,cy+k.y*ry+r*ry*.6-s*155,Math.max(13,H*.032));
  label(c,`Round ${round} of 3`,W/2,H*.055,H*.05);countdown(c,W,H,X.go);if(wait)label(c,(falls.at(-1)?.n||'')+' wins the round!',W/2,H*.4,H*.09,'#ffd02e')}
 const X={step,hudDraw:draw,go:-3.2,hud:k=>({t:k.out?'Out!':`Round ${round} of 3`}),dbg:{ks}};deal();return X}

// ===== Gallop Derby =====
const FENCES=[.2,.4,.6,.8];
function Derby(team){const ks=team;let first=0;for(const k of ks)Object.assign(k,{d:0,v:0,j:0,st:0,fin:0,ph:0,r:4.3+Math.random()*1.7,nx:0});
 function step(dt,go){for(const k of ks){const I=input(k);let tap=0,jump=0;if(I){tap=take(I,'n',4);jump=take(I,'j',1)}else if(!k.id||go>4){tap=(k.nx+=k.r*dt)>=1?(k.nx--,1):0;const f=FENCES.find(f=>f>k.d);if(f&&f-k.d<k.v*.35&&!k.j&&!k.miss){Math.random()<.75?jump=1:k.miss=1}if(k.miss&&(!f||f-k.d>.1))k.miss=0}
   if(go<0||k.fin){k.v*=Math.exp(-1.6*dt);if(k.fin)k.d+=k.v*dt;k.ph+=k.v*260*dt;continue}
   k.st=Math.max(0,k.st-dt);if(!k.st)k.v=Math.min(.078,k.v+tap*.0091);k.v*=Math.exp(-1.6*dt);if(jump&&!k.j&&!k.st)k.j=.75;k.j=Math.max(0,k.j-dt);const o=k.d;k.d+=k.v*dt;k.ph+=k.v*260*dt+(k.v>.002?dt*3:0);
   for(const f of FENCES)if(o<f&&k.d>=f&&!k.j){k.v*=.2;k.st=.55;k.hitF=(k.hitF||0)|1<<FENCES.indexOf(f);if(k.id)sfx('bump')}
   if(k.d>=1){k.fin=go;if(k.id&&!first)first=go;sfx(k.id?'fanfare':'pop')}}
  const hum=ks.filter(k=>k.id&&P(k.id));if(hum.every(k=>k.fin)||(first&&go>first+15)||go>90)X.end??=go+2.5;if(X.end&&go>X.end)X.done=rank()}
 const rank=()=>[...ks].sort((a,b)=>(a.fin||1e9)-(b.fin||1e9)||b.d-a.d);
 function draw(c,W,H){const t=performance.now()/1000,y0=H*.26,n=ks.length,lh=(H-y0)/n;sky(c,W,H*.3,t);hills(c,W,H*.25,H*.18);crowd(c,W,H*.22,H*.12,t,5);c.fillStyle='#fffaf0';c.fillRect(0,H*.225,W,H*.035);const z=Math.min(lh/88,W/900),x0=W*.12,x1=W*.93,X_=d=>x0+(x1-x0)*d;
  ks.forEach((k,i)=>{const y=y0+i*lh;c.fillStyle=i%2?'#5aa545':'#66b34e';c.fillRect(0,y,W,lh+1);const q=lh/6;for(let a=0;a<6;a++)for(let b=0;b<2;b++){c.fillStyle=(a+b+i)%2?'#231a3a':'#fff';c.fillRect(x1+45*z+b*q*.7,y+a*q,q*.7,q+.6)}
   const base=y+lh*.93;FENCES.forEach((f,b)=>{const x=X_(f)+45*z,dn=(k.hitF||0)>>b&1;c.save();c.translate(x,base);if(dn)c.rotate(1.2);line(c,'#fffaf0',5*z,-6*z,0,-6*z,-30*z);line(c,'#fffaf0',5*z,8*z,0,8*z,-30*z);line(c,'#e8432e',6*z,-10*z,-26*z,12*z,-26*z);line(c,'#e8432e',6*z,-10*z,-13*z,12*z,-13*z);c.restore()});
   const up=k.j?Math.sin((1-k.j/.75)*Math.PI)*lh*.42:0;c.save();if(k.st)c.translate(Math.sin(t*50)*3,0);horse(c,X_(k.d),base-up,z,k.a_,k.ph);c.restore();label(c,k.n,W*.012,y+lh*.3,Math.min(lh*.3,H*.045),'#fff','left')});
  countdown(c,W,H,X.go);const w=rank()[0];if(w.fin)label(c,w.n+' wins!',W/2,H*.12,H*.1,'#ffd02e')}
 const X={step,hudDraw:draw,hud:k=>({t:k.fin?ORD(rank().indexOf(k)+1)+'!':''}),dbg:{ks}};return X}

const weighted=w=>{let r=Math.random()*w.reduce((a,b)=>a+b);for(let i=0;i<w.length;i++)if((r-=w[i])<0)return i;return 0};
