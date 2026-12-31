// ---------- Connection: encrypted messages over a public MQTT relay ----------
const Q=new URLSearchParams(location.search),BROKERS=Q.get('broker')?[Q.get('broker')]:['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no lookalikes; the first letter says which relay is used
const cleanCode=s=>(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);
const brokerOf=code=>BROKERS[Math.max(0,ABC.indexOf(code[0]))%BROKERS.length];
function newCode(b){const r=crypto.getRandomValues(new Uint32Array(6));let s=ABC[b+BROKERS.length*(r[0]%Math.floor(ABC.length/BROKERS.length))];for(let i=1;i<6;i++)s+=ABC[r[i]%ABC.length];return s}
async function openRoom(code,role,onMsg,onLink){
 const e=new TextEncoder(),base=await crypto.subtle.importKey('raw',e.encode(code),'PBKDF2',false,['deriveBits']);
 const bits=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:e.encode('family-game-night'),iterations:60000,hash:'SHA-256'},base,384));
 const key=await crypto.subtle.importKey('raw',bits.slice(0,32),'AES-GCM',false,['encrypt','decrypt']);
 const top='fgn/'+[...bits.slice(32)].map(b=>b.toString(16).padStart(2,'0')).join('')+'/',out=top+(role=='host'?'h':'p'),inn=top+(role=='host'?'p':'h');
 const cl=mqtt.connect(brokerOf(code),{clean:true,connectTimeout:7000,reconnectPeriod:1500,keepalive:20,clientId:'g'+Math.random().toString(36).slice(2,14)});
 cl.on('connect',()=>cl.subscribe(inn,{qos:1},er=>onLink(!er)));cl.on('close',()=>onLink(false));cl.on('error',()=>{});
 let chain=Promise.resolve();
 cl.on('message',(_,b)=>{b=new Uint8Array(b);chain=chain.then(async()=>{let m;try{m=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12))))}catch{return}onMsg(m)}).catch(e=>console.error(e))});
 return{cl,async send(m,qos=1){if(!cl.connected)return;const iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,e.encode(JSON.stringify(m)))),b=new Uint8Array(12+ct.length);b.set(iv);b.set(ct,12);cl.publish(out,b,{qos})},close(){cl.end(true)}}}
// Finds the first relay that answers, so one being down doesn't stop the night
async function pickBroker(){for(let i=0;i<BROKERS.length;i++){const ok=await new Promise(r=>{const c=mqtt.connect(BROKERS[i],{connectTimeout:6000,reconnectPeriod:0}),end=v=>{clearTimeout(t);c.end(true);r(v)},t=setTimeout(()=>end(false),6500);c.on('connect',()=>end(true));c.on('error',()=>end(false));c.on('close',()=>end(false))});if(ok)return i}return-1}
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem(k)}catch{}}};
