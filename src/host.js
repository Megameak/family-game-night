// ---------- Game engine: runs only on the big screen ----------
let S=null,room=null,dirty=0,saveT=0;
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const online=()=>Object.values(S.p).filter(p=>p.on),P=id=>S.p[id];
const captain=()=>online().sort((a,b)=>a.j-b.j)[0]?.id;
function newNight(code){S={trk:Math.random()*3|0,code,ph:'lobby',p:{},hist:[],rounds:5,used:[],usedQ:{},v:0,g:null,r:0,d:{},t0:Date.now(),end:0,arts:{},seq:0}}
function enter(ph,secs,d){S.ph=ph;S.t0=Date.now();S.end=secs?S.t0+secs*1000:0;if(d)S.d=d;if(['ask','draw','guess','bluff','vote','write','call','ready'].includes(ph))for(const p of Object.values(S.p))p.act=0;bump()}
const bump=()=>{if(!dirty)dirty=setTimeout(flush,70)};
function flush(){dirty=0;S.v=Math.max(S.v+1,Date.now());V=view();V.at=performance.now();room?.send({t:'s',s:V});draw();clearTimeout(saveT);saveT=setTimeout(()=>store.set('gn-host2',S),400)}
function view(){const now=Date.now(),d=S.d,pub={...d};delete pub.picks;delete pub.tales;if(S.ph!='reveal')delete pub.real;delete pub.fakes;delete pub.votes;delete pub.found;delete pub.secret;if(S.ph!='result'){delete pub.ans;delete pub.note;delete pub.word}delete pub.queue;delete pub.deal;
 const me={};for(const p of Object.values(S.p)){const m=me[p.id]={ack:p.ack};if(d.picks?.[p.id])m.pick=d.picks[p.id];if(S.ph=='draw'&&d.deal?.[p.id])m.prompt=PROMPTS[d.deal[p.id]].t;if(d.found?.[p.id])m.found=d.found[p.id].map(i=>PROMPTS[d.secret].k[i][0]);if(d.fakes?.[p.id])m.fake=d.fakes[p.id];if(d.votes?.[p.id]!=null)m.vote=d.votes[p.id];if(S.ph=='write'&&d.tales[p.id])m.tale=d.tales[p.id];if(S.ph=='play'&&p.hud)m.hud=p.hud;if(p.msg)m.msg=p.msg}
 return{v:S.v,code:S.code,ph:S.ph,g:S.g,r:S.r,rounds:turns(),left:S.end?Math.max(0,S.end-now):0,len:S.end?S.end-S.t0:0,el:now-S.t0,len_:S.rounds,cap:captain(),d:pub,me,hist:S.hist.slice(-8),
  p:Object.values(S.p).map(({id,n,a,c,x,on,w,act})=>({id,n,a,c,x,on,w,act})).sort((a,b)=>b.c-a.c)}}
function pay(id,n){const p=P(id);if(p){p.c+=n;p.x+=n}}
function startGame(g){if(!GAMES[g]||online().length<GAMES[g].min)return;S.g=g;S.r=0;S.arts={};for(const p of Object.values(S.p)){p.x=0;p.base=p.c}
 if(GAMES[g].q)return nextRound();
 if(GAMES[g].pad){S.d={};return enter('ready',30)}
 if(g=='lie'){for(const p of Object.values(S.p))p.msg='';S.d={tales:{},gid:Date.now()};return enter('write',180)}
 S.d={deal:{}};for(const p of online())deal(p.id);enter('draw',90)}
function deal(id){let free=PROMPTS.map((_,i)=>i).filter(i=>!S.used.includes(i));if(!free.length){S.used=Object.values(S.d.deal);free=PROMPTS.map((_,i)=>i).filter(i=>!S.used.includes(i))}const i=shuf(free)[0];S.used.push(i);S.d.deal[id]=i}
const turns=()=>GAMES[S.g]?.race?3:S.rounds;
function fresh(list){const u=S.usedQ[S.g]??=[];let f=list.map((_,i)=>i).filter(i=>!u.includes(i));if(!f.length){u.length=0;f=list.map((_,i)=>i)}const i=shuf(f)[0];u.push(i);return list[i]}
function nextRound(){if(++S.r>turns())return finishGame();for(const p of Object.values(S.p)){p.x=0;p.msg=''}
 const g=S.g,d={seed:Math.random()*1000|0,picks:{}},choose=(right,wrong)=>{d.opts=shuf([right,...wrong]);d.ans=d.opts.indexOf(right)};let secs=25,show=0;
 if(g=='quiz'){const q=fresh(QUIZ);d.q=q.q;choose(q.o[0],q.o.slice(1))}
 else if(g=='tf'){const f=fresh(FACTS);d.q=f.q;d.opts=['True','False'];d.ans=f.t?0:1;d.note=f.w;secs=20}
 else if(g=='films'){const f=fresh(FILMS);d.q=f[0];choose(f[1],shuf(FILMS.filter(x=>x!=f)).slice(0,3).map(x=>x[1]))}
 else if(g=='count'){d.n=5+Math.random()*9|0;d.q='How many chickens ran past?';const lo=d.n-(Math.random()*4|0);d.opts=[0,1,2,3].map(i=>lo+i+'');d.ans=d.n-lo;show=COUNT_T;secs=15}
 else if(g=='missing'){const t=shuf(THINGS);d.tray=t.slice(0,9+Math.min(3,S.r));const gone=d.tray[0];d.tray=shuf(d.tray);d.left_=shuf(d.tray.filter(x=>x!=gone));d.q="What's missing?";choose(gone,t.slice(-3));show=9;secs=20}
 else if(g=='jumble'){const w=fresh(WORDS);let q;do q=shuf([...w.w]).join('');while(q==w.w);d.word=w.w;d.q=q.toUpperCase();d.hint=`${w.c}, starting with ${w.w[0].toUpperCase()}`;d.typed=1;secs=45}
 else if(g=='horses'){const f=shuf(SNACKS);d.m=shuf(HORSES).slice(0,6).map((n,i)=>({n,s:f[i]}));d.q='Who will win?';secs=30}
 else{const nm=shuf(SUMOS),f=shuf(SNACKS),k=Math.random()*4|0;d.m=[0,1].map(i=>({n:nm[i],kg:130+Math.random()*90|0,s:f[i],i:k+i}));d.q='Who will win?';secs=35}
 d.secs=secs;S.d=d;show?enter('show',show):enter('ask',secs)}
function run(){const d=S.d;if(S.g=='horses'){d.order=shuf([0,1,2,3,4,5]);enter('run',19);S.t0+=3000}else{d.win=Math.random()*2|0;d.meth=Math.random()*4|0;enter('run',SUMO_T)}sfx('go')}
// one point for every right answer
function settle(){const d=S.d,h=S.g=='horses',u=S.g=='sumo',right=h?d.order[0]:u?d.win:d.ans;
 for(const[id,b]of Object.entries(d.picks)){let n=d.typed?1:b.k===right?1:0;if(u&&b.m===d.meth)n++;if(n)pay(id,n)}
 d.res=Object.values(S.p).filter(p=>p.x).map(p=>({id:p.id,n:p.x}));if(d.opts)d.who=d.opts.map((_,i)=>Object.keys(d.picks).filter(id=>d.picks[id].k===i));sfx(d.res.length?'win':'lose');enter('result',h||u?12:9)}
// --- drawing games ---
function nextArt(){for(const p of Object.values(S.p))p.x=0;const d=S.d;if(!d.queue)d.queue=shuf(Object.keys(S.arts).filter(id=>S.arts[id].length&&P(id))),d.n=d.queue.length,d.i=0;
 const id=d.queue.shift();if(!id)return finishGame();d.i++;S.seq++;Object.assign(d,{by:id,art:id+S.seq,secret:d.deal[id],found:{},fakes:{},votes:{},opts:null,feed:[],truth:null,res:null});sendArt();d.words=PROMPTS[d.secret].k.length;S.g=='doodle'?enter('guess',50):enter('bluff',60)}
// --- Would I Lie to You? ---
function nextTale(){const d=S.d;for(const p of Object.values(S.p))p.x=0;if(!d.queue){d.queue=shuf(Object.keys(d.tales).filter(P));d.n=d.queue.length;d.i=0}
 d.queue=d.queue.filter(P);if(!d.queue.length)return finishGame();const k=Math.max(0,d.queue.findIndex(id=>P(id).on)),id=d.queue.splice(k,1)[0]; // anyone away goes later
 d.i++;d.by=id;d.votes={};d.who=null;d.real=Math.random()<.5;d.say=d.tales[id][d.real?0:1];enter('call',120)}
function endTale(){const d=S.d;d.who=[0,1].map(k=>Object.keys(d.votes).filter(id=>d.votes[id]===k&&P(id)));for(const id of d.who[d.real?0:1])pay(id,1);sfx('win');enter('reveal',14)}
function sendArt(){const d=S.d;if(d.art){ART={id:d.art,s:S.arts[d.by]};room?.send({t:'a',...ART})}}
function reveal(){const d=S.d;d.truth=PROMPTS[d.secret].t;
 if(S.g=='bluff'){for(const[id,k]of Object.entries(d.votes)){const o=d.opts[k];if(o.real)pay(id,1)}
  d.res=d.opts.map((o,i)=>({t:o.t,real:o.real,by:o.by,v:Object.keys(d.votes).filter(v=>d.votes[v]==i)}))}
 else d.res=Object.values(S.p).filter(p=>p.x).map(p=>({id:p.id,n:p.x}));sfx('win');enter('reveal',14)}
function toVote(){const d=S.d,by={};for(const[id,t]of Object.entries(d.fakes)){const k=norm(t).join('');(by[k]??={t,by:[]}).by.push(id)}
 const o=[{t:PROMPTS[d.secret].t,real:1,by:[]},...Object.values(by)],pool=shuf(PROMPTS.filter((_,i)=>i!=d.secret));while(o.length<4)o.push({t:pool.pop().t,by:[]});
 d.opts=shuf(o).map(x=>({...x,real:!!x.real}));enter('vote',40)}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g,'').split(/\s+/).filter(w=>w&&!['a','an','the'].includes(w));
function near(a,b){const pl=x=>x.length>3?x.replace(/s$/,''):x;a=pl(a);b=pl(b);if(a==b)return true;const m=Math.max(a.length,b.length);if(Math.min(a.length,b.length)<4)return false;
 let i=0,j=0;while(a[i]===b[i]&&i<m)i++;while(j<Math.min(a.length,b.length)-i&&a.at(-1-j)===b.at(-1-j))j++;const x=a.length-i-j,y=b.length-i-j; // one missing or extra letter, or a swap
 if(x+y==1)return m>4||a[0]==b[0]&&m>4;if(x==2&&y==2&&a[i]==b[i+1]&&a[i+1]==b[i])return true;return x==1&&y==1&&m>=6}
function hits(text,keys){const w=norm(text),all=[...w,...w.slice(1).map((x,i)=>w[i]+x),...w.slice(2).map((x,i)=>w[i]+w[i+1]+x)];return keys.map((k,i)=>k.some(s=>all.some(x=>near(x,s)))?i:-1).filter(i=>i>=0)}
function finishGame(){const ps=Object.values(S.p),e={g:S.g,d:{}};let top=0;for(const p of ps){const n=p.c-(p.base??p.c);e.d[p.id]=n;p.x=n;top=Math.max(top,n)}
 const best=top?ps.filter(p=>e.d[p.id]==top).map(p=>p.id):[];for(const id of best)P(id).w++;S.hist.push(e);S.d={best,top};sfx('fanfare');enter('final',0)}
function next(){const f={ready:startPlay,show:()=>enter('ask',S.d.secs),ask:()=>GAMES[S.g].race?run():settle(),result:nextRound,draw:nextArt,guess:reveal,bluff:toVote,vote:reveal,reveal:()=>S.g=='lie'?nextTale():nextArt(),write:nextTale,call:endTale,final:()=>enter('lobby',0,{})}[S.ph];f&&f()}
function doneCheck(){const d=S.d,o=online().filter(p=>p.id!=d.by||!['guess','bluff','vote','call'].includes(S.ph));if(!['ask','draw','guess','bluff','vote','write','call','ready'].includes(S.ph)||!o.length)return;
 if(o.every(p=>p.act||(S.ph=='draw'&&d.deal[p.id]==null))&&!S.soon){S.soon=1;const ph=S.ph,t0=S.t0;setTimeout(()=>{S.soon=0;if(S.ph==ph&&S.t0==t0)next()},900)}}
function tick(){if(!S)return;const now=Date.now(),d=S.d;let ch=0;for(const p of Object.values(S.p)){const on=now-p.seen<14000;if(on!=p.on){p.on=on;ch=1}}if(ch){bump();doneCheck()}
 if(S.end&&now>S.end+(S.ph=='draw'||S.ph=='write'?2500:0))S.ph=='run'?settle():next()}
const CTRL={start:a=>S.ph=='lobby'&&startGame(a.g),next:a=>{if(!['run','play'].includes(S.ph)&&(!a.ph||a.ph==S.ph))next()},quit:()=>{if(!['lobby','podium','run'].includes(S.ph))finishGame()},podium:()=>{if(S.ph=='lobby'){sfx('fanfare');enter('podium',0,{})}},lobby:()=>S.ph=='podium'&&enter('lobby',0,{}),
 rounds:a=>{if(S.ph=='lobby'&&[3,5,10].includes(a.n)){S.rounds=a.n;bump()}},reset:()=>{for(const p of Object.values(S.p))Object.assign(p,{c:0,x:0,w:0});S.hist=[];enter('lobby',0,{})},kick:a=>{delete S.p[a.id];bump()}};
const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
const PLAY={
 ready(p){if(S.ph=='ready'&&!p.act){p.act=1;sfx('pop')}},
 pick(p,a){const d=S.d,g=S.g;if(S.ph!='ask'||d.typed||!int(a.k,0,(d.opts||d.m).length-1)||(g=='sumo'&&!int(a.m,0,3)))return;d.picks[p.id]={k:a.k,m:a.m|0};if(!p.act)sfx('pop');p.act=1},
 word(p,a){const d=S.d;if(S.ph!='ask'||!d.typed||p.act)return;if(norm(String(a.x||'').slice(0,40)).join('')==d.word){d.picks[p.id]={k:0};p.act=1;p.msg='';sfx('pop')}else p.msg='Not that one. Keep trying.'},
 art(p,a){if(S.ph!='draw'||S.d.deal[p.id]==null||!Array.isArray(a.s))return;let n=0;S.arts[p.id]=a.s.filter(s=>Array.isArray(s)&&int(s[0],0,9)&&s[1]>0&&s[1]<200&&Array.isArray(s[2])&&s[2].length>1&&s[2].every(Number.isFinite)&&(n+=s[2].length)<20000);if(a.done&&!p.act){p.act=1;sfx('pop')}},
 guess(p,a){const d=S.d;if(S.ph!='guess'||p.id==d.by||p.act)return;const t=String(a.x||'').slice(0,60),K=PROMPTS[d.secret].k,h=hits(t,K),f=d.found[p.id]??=[],nw=h.filter(i=>!f.includes(i));
  for(const i of nw)f.push(i);
  if(f.length==K.length){p.act=1;pay(p.id,1);d.feed.push({id:p.id,ok:2})}else if(nw.length)d.feed.push({id:p.id,ok:1});else if(!h.length&&norm(t).length)d.feed.push({id:p.id,x:t});p.msg=nw.length?'':h.length?'You already have that one.':'Nope! Keep trying.';if(nw.length)sfx('pop');d.feed=d.feed.slice(-7)},
 fake(p,a){const d=S.d;if(S.ph!='bluff'||p.id==d.by)return;const t=String(a.x||'').replace(/\s+/g,' ').trim().slice(0,50);if(!t||!norm(t).length)return;if(hits(t,PROMPTS[d.secret].k).length==PROMPTS[d.secret].k.length){p.msg='Too close to the real title! Make up something else.';return}p.msg='';d.fakes[p.id]=t[0].toUpperCase()+t.slice(1);p.act=1;sfx('pop')},
 tale(p,a){const c=x=>String(x||'').replace(/\s+/g,' ').trim().slice(0,200),t=c(a.a),l=c(a.b);if(S.ph!='write'||!t||!l)return;S.d.tales[p.id]=[t,l];if(!p.act)sfx('pop');p.act=1},
 judge(p,a){if(S.ph!='call'||p.id==S.d.by||!int(a.k,0,1))return;S.d.votes[p.id]=a.k;if(!p.act)sfx('pop');p.act=1},
 vote(p,a){const d=S.d;if(S.ph!='vote'||p.id==d.by||!int(a.k,0,d.opts.length-1)||d.opts[a.k].by.includes(p.id))return;d.votes[p.id]=a.k;p.act=1;sfx('pop')}};
function fromPhone(m){if(!S||typeof m.id!='string'||m.id.length>40||m.id in{})return;let p=S.p[m.id];
 if(m.t=='hi'){if(p){p.seen=Date.now();if(!p.on){p.on=true;bump()}}if(!(m.v>=S.v))bump();if(m.need&&m.need==S.d.art)sendArt();return}
 if(m.t=='in')return padIn(m);if(m.t=='rtc')return rtcHost(m);
 if(m.t!='do'||!m.a||typeof m.a!='object')return;const a=m.a;
 if(a.t=='join'){let n=String(a.n||'').replace(/\s+/g,' ').trim().slice(0,14);if(!n)return;if(!p&&Object.keys(S.p).length>=24)return;const taken=x=>Object.values(S.p).some(q=>q.id!=m.id&&q.n.toLowerCase()==x.toLowerCase());let k=1,b=n;while(taken(n))n=b.slice(0,12)+' '+ ++k;
  if(!p){const used=Object.values(S.p).map(q=>q.a);let i=0;while(used.includes(i))i++;p=S.p[m.id]={id:m.id,a:i,c:0,base:0,x:0,w:0,act:0,j:Date.now(),ack:0,msg:''};if(S.ph=='draw')deal(p.id);sfx('join')}p.n=n}
 if(!p)return;p.seen=Date.now();p.on=true;if(!(m.n>p.ack))return bump();p.ack=m.n;
 if(Object.hasOwn(PLAY,a.t)){PLAY[a.t](p,a);doneCheck()}else if(Object.hasOwn(CTRL,a.t)&&captain()==p.id&&!['kick','reset'].includes(a.t))CTRL[a.t](a);bump()}
// --- sounds ---
let AC=null,mute=!!store.get('gn-mute');
function sfx(k){if(!AC||mute)return;const n={pop:[[660,0,.07]],join:[[440,0,.09],[660,.09,.12]],go:[[392,0,.12],[392,.16,.12],[784,.32,.35]],win:[[523,0,.1],[659,.1,.1],[784,.2,.25]],lose:[[330,0,.18],[262,.2,.35]],bump:[[180,0,.09],[120,.03,.12]],crash:[[140,0,.3],[90,.12,.5]],fanfare:[[523,0,.14],[523,.16,.1],[523,.28,.1],[698,.4,.3],[880,.7,.5]]}[k]||[];
 for(const[f,at,d]of n){const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at;o.type=k=='crash'?'sawtooth':'triangle';o.frequency.value=f;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}}
