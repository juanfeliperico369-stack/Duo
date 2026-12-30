/* Datos de Duo Blaster. Los textos viven en juego/textos. */
const LLAVE='duoblaster.v1',ANCHO=100,LARGO=178;
const MEDIOS=['tierra','agua','aire','espacio'];
/* Diez mundos: medio, fondo de cada mitad, figuras, tinta y música */
const MUNDOS=[
  {m:'tierra',a:'#ead9b5',b:'#e2cda3',f:'#cfae7a',t:'#2b2536',mu:['penta',196,62]},
  {m:'agua',a:'#123a55',b:'#0f324c',f:'#1f5a78',t:'#f3f0e4',mu:['dorica',146.8,58]},
  {m:'aire',a:'#cfe0e6',b:'#c2d6df',f:'#f4f8f8',t:'#25304a',mu:['lidia',174.6,66]},
  {m:'espacio',a:'#1b1730',b:'#151126',f:'#352c57',t:'#f6efe0',mu:['menor',130.8,54]},
  {m:'tierra',a:'#263b34',b:'#20332d',f:'#3d5c4a',t:'#f2ecd6',mu:['dorica',164.8,64]},
  {m:'agua',a:'#f0b9a0',b:'#eaa98f',f:'#d98a78',t:'#3a1f33',mu:['mayor',196,70]},
  {m:'aire',a:'#4a5673',b:'#414c67',f:'#6b7896',t:'#f6f2e8',mu:['menor',155.6,72]},
  {m:'espacio',a:'#3a1f2f',b:'#301827',f:'#5f3448',t:'#fbe9d2',mu:['frigia',138.6,60]},
  {m:'agua',a:'#dfeaf0',b:'#d2e1ea',f:'#b2cbd9',t:'#22324a',mu:['penta',220,56]},
  {m:'espacio',a:'#10202c',b:'#0c1924',f:'#214050',t:'#fbf1d9',mu:['lidia',146.8,68],muda:1}];
/* cad: segundos entre disparos · g: aire que gasta · v: velocidad · r: radio · p: cuántos choques aguanta */
const ARMAS=[
  {k:'pulso',cad:.27,g:.052,v:78,r:1.6,p:1,n:0},
  {k:'par',cad:.36,g:.075,v:74,r:1.4,p:1,n:4},
  {k:'abanico',cad:.46,g:.088,v:70,r:1.4,p:1,n:9},
  {k:'onda',cad:.32,g:.06,v:64,r:1.7,p:1,n:15},
  {k:'perla',cad:.85,g:.13,v:44,r:4.2,p:4,n:23},
  {k:'aguja',cad:.62,g:.11,v:150,r:1.1,p:1,n:33},
  {k:'luna',cad:.6,g:.09,v:92,r:2.2,p:2,n:45},
  {k:'semilla',cad:.78,g:.13,v:58,r:2.4,p:1,n:59}];
/* Un don por piloto: cambia la forma de jugar, no solo un número */
const DONES=[{k:'nada',n:0},{k:'aliento',n:6},{k:'eco',n:12},{k:'manto',n:20},{k:'vela',n:29},{k:'raiz',n:39},{k:'iman',n:52}];
/* Cuerpos de nave y pares de color. n: nivel que los regala · c: luces si se quiere antes */
const CUERPOS=[['esfera',0],['anillo',10],['gota',18],['hoja',26],['pez',35],['barco',43],['farol',50],['luna',62],['flor',70],['cometa',80],['papel',90],['dos',100]].map(([k,n])=>({k,n,c:60+n*6}));
const PARES=[[null,null,0],['#7b6cf6','#ffb347',14],['#3fb27f','#e85d9e',30],['#f4f1e6','#d23b3b',48],['#ffd23f','#3a5bd9',66],['#a8e0d1','#f3a6b4',84]].map(([a,r,n],i)=>({k:i,a,r,n,c:80+n*6}));
/* Escalas de los mundos */
const ESC={penta:[0,2,4,7,9],dorica:[0,2,3,5,7,9,10],lidia:[0,2,4,6,7,9,11],menor:[0,2,3,5,7,8,10],mayor:[0,2,4,5,7,9,11],frigia:[0,1,3,5,7,8,10]};
const dif=n=>lim(.08+n*.0064,.08,.86);
const SIL=['a','li','mo','ren','ta','su','ka','ne','o','vi','ra','mi','so','el','na','du','ri','ze','ma','ko'];
const nombreDe=s=>{const r=Azar(s),t=r.d(SIL)+r.d(SIL)+(r()<.45?r.d(SIL):'');return t[0].toUpperCase()+t.slice(1)};
const TIPOS=['duelo','duelo','cosecha','campal','calma','estela','cuidar','faroles','bandada','guardian'];
/* El camino: cien niveles y, después, los que quieras. El mismo número da siempre el mismo nivel. */
function nivel(n){const i=(n-1)%10,e=n<=100?piso((n-1)/10):Azar(n*31).e(0,9),sem=semilla('duo·'+n),r=Azar(sem),h=dif(min(n,130)),M=MUNDOS[e],t=TIPOS[i],arma=()=>r.e(0,min(7,1+piso(n/9)));
  const riv=q=>({hab:lim(h+r.n(-.07,.05)+q,.05,.96),arma:arma(),don:r()<h*.7?r.e(1,6):0,cuerpo:r.e(0,11),luz:3+piso(min(n,120)/40),nom:nombreDe(sem+piso(q*100)+r.e(0,1e6))});
  const o={n,e,i,t,sem,medio:M.m,muda:M.muda&&t!=='calma'&&t!=='cuidar',riv:[],ali:[]};
  if(t==='campal'){const k=min(4,2+piso(n/35));for(let q=0;q<k;q++)o.riv.push(riv(-.08));for(let q=1;q<k;q++)o.ali.push({...riv(-.02),luz:4})}
  else if(t==='guardian')o.riv.push({jefe:1,luz:9+piso(min(n,150)*.09),pet:2+piso(e/2),pat:e%5,hab:h,arma:0,don:0,cuerpo:0,nom:nombreDe(sem)});
  else if(!/calma|cuidar|estela|bandada/.test(t))o.riv.push(riv(0));
  if(t==='bandada')o.olas=3+piso(min(n,120)/40);o.dif=h;
  o.meta={cosecha:10,faroles:60,estela:10+piso(min(n,120)/8),cuidar:40+min(n,100)*.3,calma:3+piso(e/3)}[t]||0;return o}
/* Cartas de los rivales: tres frases que siempre encajan, distintas para cada nivel. */
const cartaDe=n=>{const L=nivel(n),r=Azar(L.sem^77);return{de:L.riv[0]?L.riv[0].nom:nombreDe(L.sem),t:[T('ca',r.e(0,9)),T('cb',r.e(0,9)),T('cc',r.e(0,9))],e:L.e}};

/* ---------- Partida guardada ---------- */
let S=null;
const nueva=()=>({v:1,nivel:1,luces:0,arma:0,don:0,cuerpo:0,par:0,arma2:1,tiene:{c:[0],p:[0]},todo:false,vistas:{},guia:0,record:0,recEst:0,recBan:0,diario:'',racha:0,caidas:0,cartas:[],calma:0,selloPaw:0,hechos:{duelo:0,red:0},canciones:[],cantos:{}});
function cargar(){const x=Bodega.lee(LLAVE);if(x&&x.v===1)S=Object.assign(nueva(),x);return!!S}
const guardar=()=>S&&Bodega.guarda(LLAVE,S);
function importar(t){const x=descifra(t);if(!x||x.v!==1||!Number.isInteger(x.nivel)||x.nivel<1||!x.tiene||!Array.isArray(x.tiene.c)||!Array.isArray(x.tiene.p))throw Error('no vale');
  const b=nueva(),o={...b};for(const k in b)if(typeof x[k]===typeof b[k])o[k]=x[k];for(const[k,m]of[['arma',8],['arma2',8],['don',7],['cuerpo',12],['par',6]])o[k]=lim(o[k]|0,0,m-1);o.cartas=(Array.isArray(o.cartas)?o.cartas:[]).filter(Number.isInteger).slice(-400);o.canciones=(Array.isArray(o.canciones)?o.canciones:[]).filter(q=>q&&typeof q.c==='string'&&leeCan(q.c)).slice(0,60).map(q=>({c:q.c,b:lim(q.b|0,0,100)}));{const k={};for(let i=0;i<10;i++)if(o.cantos[i]>0)k[i]=lim(o.cantos[i]|0,0,100);o.cantos=k}S=o;guardar()}
const abiertaArma=i=>S.todo||S.nivel>ARMAS[i].n,abiertoDon=i=>S.todo||S.nivel>DONES[i].n;
/* Premio de un nivel: siempre luces y, en su momento, algo nuevo. */
function premio(n){const g=12+piso(min(n,150)*.25)+(n%10===0?25:0),nuevo=[];S.luces+=g;if(n===S.nivel){for(const a of ARMAS)if(a.n===n&&n)nuevo.push(T('armas',ARMAS.indexOf(a)));for(const d of DONES)if(d.n===n&&n)nuevo.push(T('dones',DONES.indexOf(d)));
    CUERPOS.forEach((c,i)=>{if(c.n===n&&!S.tiene.c.includes(i)){S.tiene.c.push(i);nuevo.push(T('cuerpos',i))}});PARES.forEach((c,i)=>{if(i&&c.n===n&&!S.tiene.p.includes(i)){S.tiene.p.push(i);nuevo.push(T('par',i))}});S.nivel++}
  if(nivel(n).riv.length&&!S.cartas.includes(n))S.cartas.push(n);S.caidas=0;guardar();return{g,nuevo}}
function abrirTodo(){S.todo=true;S.tiene={c:CUERPOS.map((_,i)=>i),p:PARES.map((_,i)=>i)};guardar()}
const hoy=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
