// Dificultad: un piloto de habilidad media y fija juega cada nivel con el arma y el don que ya ganó. Uso: node tools/dificultad.mjs [partidas por nivel] [habilidad 0-1]
import{readFileSync as lee}from'node:fs';import vm from'node:vm';
const R=new URL('..',import.meta.url).pathname,f=n=>lee(R+`juego/${n}.js`,'utf8'),V=+process.argv[2]||5,H=+process.argv[3]||.6;
const ctx=vm.createContext({console,JUEGO:{id:'x',canal:'web'},TEXTOS:{claves:lee(R+'juego/textos/claves.txt','utf8'),es:lee(R+'juego/textos/es.txt','utf8')},document:{querySelector(){},addEventListener(){},documentElement:{style:{setProperty(){}},classList:{toggle(){}}}},navigator:{language:'es'},matchMedia:()=>({matches:false}),localStorage:{getItem:()=>null,setItem(){}},window:{},Intl,btoa,atob,Date,performance});
vm.runInContext(f('comun/nucleo').replace('PALETAS[A.paleta]','PALETAS[0]')+f('src/datos')+f('src/lucha')+`
globalThis.mide=(V,H)=>{const r=[];S=nueva();for(let n=1;n<=100;n++){S.nivel=n;const N=nivel(n);if(N.t==='calma')continue;const ar=ARMAS.map((_,i)=>i).filter(i=>abiertaArma(i)),dn=DONES.map((_,i)=>i).filter(i=>abiertoDon(i));for(let v=0;v<V;v++){let L;
  if(N.t==='cuidar'){L=new Cuida({sem:N.sem+v,meta:N.meta,sol:true});L.ini=n/75;const o=L.naves[0],c=L.companero.bind(L);L.companero=(a,D)=>{c(a,D);let m=null,q=1e9;for(const k of L.com){const s=k.d+abs(difAng(o.a,k.a))*9;if(s<q){q=s;m=k}}if(m){o.ta=o.a+difAng(o.a,m.a);o.fuego=o.aire>.1&&abs(difAng(o.a,m.a))<.3}else o.fuego=false}}
  else L=new Lucha({medio:N.medio,sem:N.sem+v,tipo:N.t,meta:N.meta,muda:N.muda,eq:[[{arma:ar[v%ar.length],don:dn[v%dn.length],luz:5,hab:H},...N.ali],N.riv]});
  let i=0;for(;i<60*200&&L.fin==null;i++){L.paso(1/60);L.ev.length=0}r.push({n,k:N.t,ok:L.fin===0,f:L.fin,t:i/60})}}return JSON.stringify(r)}`,ctx);
const r=JSON.parse(ctx.mide(V,H)),pc=l=>l.length?Math.round(l.filter(x=>x.ok).length/l.length*100):0;console.log('habilidad',H);
for(const k of new Set(r.map(x=>x.k))){const l=r.filter(x=>x.k===k);console.log(' ',k.padEnd(9),pc(l)+' %',Math.round(l.reduce((a,x)=>a+x.t,0)/l.length)+' s','| por mundo',Array.from({length:10},(_,e)=>pc(l.filter(x=>Math.floor((x.n-1)/10)===e))).join(' '))}
console.log('  todo por mundo',Array.from({length:10},(_,e)=>pc(r.filter(x=>Math.floor((x.n-1)/10)===e))+' %').join(' '));
console.log('  nunca superados',[...new Set(r.map(x=>x.n))].filter(n=>!r.some(x=>x.n===n&&x.ok)).join(' ')||'ninguno','· sin terminar',r.filter(x=>x.f==null).map(x=>x.n+x.k).join(' ')||'ninguna')
