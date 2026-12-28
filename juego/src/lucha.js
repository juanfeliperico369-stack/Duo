/* La lucha: reglas puras, sin pantalla. Se puede probar sola y es la que manda en red local.
   Mundo de 100 × 178. El equipo 0 vive abajo (y grande) y el equipo 1 arriba. */
class Lucha{
  constructor(o){Object.assign(this,{medio:'tierra',t:0,tipo:'duelo',meta:0,sem:1,fin:null,balas:[],mundo:[],ev:[],pts:[0,0],viento:0,vv:0,dano:true,muda:false},o);this.r=Azar(this.sem);
    this.naves=[];(o.eq||[]).forEach((l,eq)=>l.forEach((s,i)=>this.naves.push(this.nave(s,eq,i,l.length))));this.siembra();if(this.tipo==='faroles')for(let f=0;f<5;f++)for(let c=0;c<7;c++)this.mundo.push({k:'farol',x:14+c*12,y:63+f*13,r:3.4,eq:-1})}
  nave(s,eq,i,n){const x=100*(i+1)/(n+1),y=eq?s.jefe?34:26:152,b=s.don===3;return{eq,x,y,tx:x,ty:y,vx:0,vy:0,rad:s.jefe?11:4.4,luz:s.luz||5,max:s.luz||5,aire:1,eco:0,cd:.6,inv:1.2,duerme:0,fuego:false,_f:false,manto:b?1:0,arma:s.arma||0,don:s.don||0,cuerpo:s.cuerpo||0,nom:s.nom||'',jefe:s.jefe?{pet:s.pet,pat:s.pat,g:0,t:0}:null,ia:s.hab!=null?{hab:s.hab,t:0,des:0}:null}}
  /* Cada medio pone sus propias reglas en la franja del centro */
  siembra(){const r=this.r;this.mundo=this.mundo.filter(m=>m.k==='farol');if(this.tipo==='faroles')return;const n={tierra:4,agua:3,aire:3,espacio:2}[this.medio];
    for(let i=0;i<n;i++){const y=r.n(76,102),x=this.medio==='espacio'?28+i*44+r.n(-8,8):(i+.5)*100/n+r.n(-6,6);this.mundo.push({tierra:{k:'arbol',x,y,r:r.n(3.5,6)},agua:{k:'burbuja',x,y,r:r.n(3,4.6),v:r.n(3,6)*(r()<.5?-1:1),f:r()*6},aire:{k:'nube',x,y,r:r.n(8,12),v:r.n(2,5)*(r()<.5?-1:1)},espacio:{k:'pozo',x,y,r:3.4,g:r.n(900,1500)}}[this.medio])}}
  suena(k,x,y,eq){if(this.ev.length<60)this.ev.push([k,Math.round(x),Math.round(y),eq])}
  tira(n,ang,o={}){const a=ARMAS[n.arma],d=n.eq?1:-1,v=(o.v||a.v);if(this.balas.length>170)return;this.balas.push({eq:n.eq,x:n.x+(o.dx||0),y:n.y+d*(n.rad+1),vx:sin(ang)*v+n.vx*.22,vy:cos(ang)*v*d,r:o.r||a.r,p:o.p||a.p,k:o.k||a.k,t:0,f:o.f||0,n})}
  dispara(n){const a=ARMAS[n.arma];n.cd=a.cad;n.aire-=a.g*(n.don===1?.68:1);let an=0;const b=this.blanco(n);
    /* Ayuda para apuntar: un giro pequeño hacia el rival más cercano */
    if(b&&(n.ia||n.ayuda))an=lim(Math.atan2(b.x-n.x,abs(b.y-n.y)),-.16,.16);
    if(a.k==='par'){this.tira(n,an,{dx:-3});this.tira(n,an,{dx:3})}else if(a.k==='abanico')for(const q of[-.2,0,.2])this.tira(n,an+q);else this.tira(n,an,{f:this.t%2>1?1:-1});this.suena('tiro',n.x,n.arma,n.eq)}
  blanco(n){let m=null,md=1e9;for(const o of this.naves)if(o.eq!==n.eq&&!o.duerme){const d=abs(o.x-n.x);if(d<md){md=d;m=o}}return m}
  /* El eco: una onda que cambia de dueño los disparos que toca */
  onda(n){n.eco=0;this.suena('onda',n.x,n.y,n.eq);for(const b of this.balas)if(b.eq!==n.eq&&hyp(b.x-n.x,b.y-n.y)<38){b.eq=n.eq;b.n=n;b.vy=-b.vy;b.vx*=-.4;b.t=0}for(const o of this.naves)if(o.eq===n.eq&&o!==n&&o.duerme&&hyp(o.x-n.x,o.y-n.y)<60)this.despierta(o)}
  despierta(o){o.duerme=0;o.luz=2;o.inv=2;this.suena('cura',o.x,o.y,o.eq)}
  cargaEco(n,c){if(n.duerme)return;const a=n.eco;n.eco=min(1,n.eco+c*(n.don===2?1.7:1));if(a<1&&n.eco>=1)this.suena('lleno',n.x,n.y,n.eq)}
  hiere(n){if(n.inv>0||n.duerme||this.fin!=null)return;if(n.manto){n.manto=0;n.inv=1.4;this.suena('manto',n.x,n.y,n.eq);return}if(this.dano||n.ia)n.luz--;n.inv=n.jefe?.12:1.15;this.golpes=(this.golpes||0)+1;this.suena('golpe',n.x,n.y,n.eq);if(this.tipo==='cosecha'&&this.pts[n.eq]>0){this.pts[n.eq]--;this.mundo.push({k:'luz',x:n.x,y:n.y+(n.eq?14:-14),r:2,vx:0,vy:n.eq?16:-16})}
    if(n.luz<=0){n.duerme=.01;n.fuego=false;this.suena('duerme',n.x,n.y,n.eq)}}
  paso(D){this.t+=D;const r=this.r,m=this.medio;
    /* Si el duelo se alarga cae la noche: ya nada cura y cada luz alumbra más ancho, hasta que alguien se duerme */
    if(!this.noche&&this.t>50&&/duelo|campal|guardian/.test(this.tipo)){this.noche=1;this.suena('noche',50,89,2)}const an=this.noche?min(7,(this.t-50)*.11)+lim((this.t-100)*.25,0,30):0;this.an=an;
    if(this.muda&&this.t>(this.sig||(this.sig=16))){this.sig+=16;this.medio=MEDIOS[(MEDIOS.indexOf(m)+1)%4];this.siembra();this.suena('muda',50,89,0)}
    if(m==='aire'){if(r()<D/5)this.vv=r.n(-26,26);this.viento+=(this.vv-this.viento)*D*.8}else this.viento=0;
    for(const n of this.naves){n.inv=max(0,n.inv-D);n.cd-=D;if(n.duerme){n.duerme+=D;
        if(this.fin==null&&(this.tipo==='cosecha'||this.tipo==='faroles')&&n.duerme>4){n.duerme=0;n.luz=n.max;n.inv=2}
        else if(this.fin==null&&this.tipo==='campal'&&n.duerme>11&&this.naves.some(o=>o.eq===n.eq&&!o.duerme)&&!n.volvio){n.volvio=1;this.despierta(n)}continue}
      if(n.jefe)this.jefe(n,D);else{if(n.ia)this.piensa(n,D);
        const [a,b]=n.eq?[8,72]:[106,170],vm=({agua:58,aire:84}[m]||72)*(n.don===4?1.3:1);n.tx=lim(n.tx,5,95);n.ty=lim(n.ty,a,b);const dx=n.tx-n.x,dy=n.ty-n.y,d=hyp(dx,dy),v=min(vm,d*11);n.vx+=((d?dx/d*v:0)-n.vx)*min(1,D*14);n.vy+=((d?dy/d*v:0)-n.vy)*min(1,D*14);n.x=lim(n.x+n.vx*D,5,95);n.y=lim(n.y+n.vy*D,a,b);
        /* Soltar respira. Soltar con el eco lleno lanza la onda. */
        if(n.fuego&&n.aire>ARMAS[n.arma].g&&n.cd<=0&&this.fin==null)this.dispara(n);if(!n.fuego)n.aire=min(1,n.aire+D*(n.don===1?.62:.5));else if(n.cd<-.1)n.aire=min(1,n.aire+D*.12);if(n._f&&!n.fuego&&n.eco>=1&&this.fin==null)this.onda(n);n._f=n.fuego;
        if(n.don===5&&!this.noche&&n.luz<n.max&&(n.cura=(n.cura||0)+D)>14){n.cura=0;n.luz++;this.suena('cura',n.x,n.y,n.eq)}}}
    this.muevePiezas(D);this.mueveBalas(D);if(this.fin==null)this.revisa(D)}
  muevePiezas(D){const r=this.r,M=this.mundo;for(const p of M){if(p.k==='burbuja'){p.f+=D;p.x+=sin(p.f*.7)*4*D+p.v*D;if(p.x<6||p.x>94)p.v=-p.v,p.x=lim(p.x,6,94);if(p.no>0)p.no-=D}else if(p.k==='nube'){p.x+=(p.v+this.viento*.2)*D;if(p.x<-12)p.x=112;if(p.x>112)p.x=-12}
      else if(p.k==='luz'){p.x+=p.vx*D;p.y+=p.vy*D;if(p.x<4||p.x>96)p.vx=-p.vx;for(const n of this.naves)if(!n.duerme){const d=hyp(n.x-p.x,n.y-p.y);if(n.don===6&&d<26){p.x+=(n.x-p.x)*D*2;p.y+=(n.y-p.y)*D*2}if(d<n.rad+p.r+1.5&&!p.ya){p.ya=1;if(this.tipo==='cosecha')this.pts[n.eq]++;this.cargaEco(n,.2);this.suena('coge',p.x,p.y,n.eq);break}}if(p.y<2||p.y>176)p.ya=1}
      if(p.brilla>0)p.brilla-=D}
    this.mundo=M.filter(p=>!p.ya);if(this.tipo==='cosecha'&&this.fin==null){this.cae=(this.cae||1)-D;if(this.cae<0){this.cae=1.15;const s=(this.lado=-(this.lado||1));this.mundo.push({k:'luz',x:r.n(10,90),y:89,r:2,vx:r.n(-9,9),vy:s*r.n(13,20)})}}}
  mueveBalas(D){const B=this.balas,m=this.medio;for(const b of B){b.t+=D;
      if(m==='agua'){const q=b.k==='aguja'?.12:.34;b.vx*=1-q*D;b.vy*=1-q*D;b.x+=sin(b.y*.05+this.t*.4)*7*D}else if(m==='aire')b.vx+=this.viento*(b.k==='perla'?1.5:.8)*D;
      if(b.k==='onda')b.x+=cos(b.t*9)*b.f*34*D;else if(b.k==='luna'&&!b.n.duerme){b.vy+=(b.eq?-1:1)*92*D;b.vx+=(b.n.x-b.x)*(b.t>1?2.4:0)*D;if(b.t>1.1&&hyp(b.x-b.n.x,b.y-b.n.y)<6){b.p=0;b.n.aire=min(1,b.n.aire+.05)}}
      else if(b.k==='semilla'&&b.t>.95){b.p=0;for(let i=0;i<5;i++){const a=(i-2)*.36;B.length<190&&B.push({eq:b.eq,x:b.x,y:b.y,vx:sin(a)*52,vy:cos(a)*52*(b.eq?1:-1),r:1.3,p:1,k:'grano',t:0,f:0,n:b.n})}this.suena('abre',b.x,b.y,b.eq);continue}
      for(const p of this.mundo){const dx=p.x-b.x,dy=p.y-b.y,d=hyp(dx,dy);
        if(p.k==='pozo'){const g=p.g*D/max(40,d*d)*(b.k==='perla'?.6:1);b.vx+=dx/d*g*8;b.vy+=dy/d*g*8;if(d<p.r){b.p=0;p.brilla=.5;this.suena('nota',b.x,b.y,b.eq);this.cargaEco(b.n,.03)}}
        else if(p.k==='nube'){if(d<p.r&&b.nu!==p){b.nu=p;b.vx+=(b.x-p.x)*2.2;b.vy*=.9}}
        else if(p.k==='arbol'){if(d<p.r+b.r){b.p=0;p.r+=b.k==='semilla'||b.k==='grano'?.9:.5;p.brilla=.3;p.eq=b.eq;this.suena('nota',b.x,b.y,b.eq);if(p.r>9.5){p.r=3;this.suena('flor',p.x,p.y,b.eq);this.cargaEco(b.n,.5);if(!this.noche&&b.n.luz<b.n.max&&!b.n.duerme&&!b.n.jefe)b.n.luz++}}}
        else if(p.k==='burbuja'){if(!(p.no>0)&&d<p.r+b.r){b.p=0;p.no=5;this.suena('burbuja',p.x,p.y,b.eq);const n=b.n;if(!n.duerme&&!n.jefe){if(n.luz<n.max&&!this.noche)n.luz++;else this.cargaEco(n,.3)}}}
        else if(p.k==='farol'){if(d<p.r+b.r&&p.eq!==b.eq){p.eq=b.eq;this.ult=b.eq;p.brilla=.5;b.p--;this.suena('nota',p.x,p.y,b.eq)}}}
      const vm=hyp(b.vx,b.vy);if(vm>170){b.vx*=170/vm;b.vy*=170/vm}b.x+=b.vx*D;b.y+=b.vy*D;if(b.x<1||b.x>99){b.vx=-b.vx;b.x=lim(b.x,1,99);b.reb=(b.reb||0)+1;if(b.reb>3)b.p=0}if(b.y<-4||b.y>182||b.t>7)b.p=0}
    /* Disparo contra disparo: suena una nota y los dos ganan eco */
    for(let i=0;i<B.length;i++){const a=B[i];if(a.p<=0)continue;for(let j=i+1;j<B.length;j++){const b=B[j];if(b.p<=0||a.eq===b.eq)continue;const s=(a.r+b.r+1)*(this.noche?.6:1);if(abs(a.y-b.y)<s&&abs(a.x-b.x)<s){const q=min(a.p,b.p);a.p-=q;b.p-=q;this.suena('nota',(a.x+b.x)/2,(a.y+b.y)/2,2);this.choques=(this.choques||0)+1;this.cargaEco(a.n,.075);this.cargaEco(b.n,.075);if(a.p<=0)break}}
      if(a.p<=0)continue;for(const n of this.naves)if(n.eq!==a.eq&&!n.duerme){const d=hyp(n.x-a.x,n.y-a.y);
        if(n.jefe){const g=n.rad+7;if(abs(d-g)<2.4+a.r){const an=Math.atan2(a.y-n.y,a.x-n.x),pa=TAU/n.jefe.pet;let q=(an-n.jefe.g)%pa;if(q<0)q+=pa;if(q<pa*.42){a.p=0;this.suena('nota',a.x,a.y,2);this.cargaEco(a.n,.035);break}}if(d<n.rad+a.r+this.an){a.p=0;this.hiere(n);this.cargaEco(a.n,.05);break}}
        else if(d<n.rad*.82+a.r+this.an){if(n.inv<=0)a.p=0;this.hiere(n);break}else if(!a.roce&&d<n.rad+a.r+3.5+this.an){a.roce=1;this.cargaEco(n,.05)}}}
    this.balas=B.filter(b=>b.p>0)}
  /* El guardián canta en figuras; siempre queda un hueco para pasar */
  jefe(n,D){const j=n.jefe,f=1-n.luz/n.max;j.g+=D*(.5+f*.7)*(j.pat%2?-1:1);n.x=50+sin(this.t*.45)*24;n.y=34+sin(this.t*.7)*5;j.t-=D;if(j.t>0||this.fin!=null)return;j.c=(j.c||0)+1;const h=n.ia.hab,s=(a,v)=>{if(this.balas.length<150)this.balas.push({eq:1,x:n.x+sin(a)*13,y:n.y+cos(a)*13,vx:sin(a)*v,vy:cos(a)*v,r:1.9,p:1,k:'canto',t:0,f:0,n})},v=27+h*15+f*5;
    const b=this.blanco(n),al=b?Math.atan2(b.x-n.x,b.y-n.y):0;[()=>{for(const q of[-1,1])s(sin(j.c*.33)*1.1+q*.24,v);j.t=.42-h*.12},()=>{const hu=this.r.e(1,8);for(let i=0;i<10;i++)if(abs(i-hu)>1)s((i-4.5)*.27,v);j.t=2.1-h*.6},()=>{for(let i=-1;i<2;i++)s(al+i*.26,v*1.1);j.t=1.2-h*.35},()=>{const a=j.c*.52;for(let i=0;i<4;i++)s(a+i*TAU/4,v*.9);j.t=.56-h*.14},()=>{if(j.c%6<4)s(al+(j.c%6-1.5)*.13,v*1.35);j.t=j.c%6<4?.15:.8}][(j.pat+(f>.5?1:0))%5]()}
  /* Rival: mira, esquiva, apunta y respira. `hab` va de 0 (tranquilo) a 1 (maestro). */
  piensa(n,D){const a=n.ia,h=a.hab;a.t-=D;if(a.t>0)return;a.t=.42-h*.32;const r=this.r;let des=0,pel=9;
    for(const b of this.balas)if(b.eq!==n.eq){const vy=b.vy||.01,tt=(n.y-b.y)/vy;if(tt<0||tt>.35+h*.95)continue;const px=b.x+b.vx*tt,q=n.x-px;if(abs(q)<n.rad+b.r+2.5&&tt<pel){pel=tt;des=q>=0?1:-1;if(n.x+des*14>94||n.x+des*14<6)des=-des}}
    if(pel<9&&r()<.25+h*.75){n.tx=n.x+des*(9+h*8);if(n.eco>=1&&r()<h){a.sol=.1;n.fuego=false;return}}
    else{let x=null;if(this.tipo==='cosecha'){let md=16+h*50;for(const p of this.mundo)if(p.k==='luz'&&(n.eq?p.y<86:p.y>92)){const d=hyp(p.x-n.x,p.y-n.y);if(d<md){md=d;x=p.x;n.ty=p.y}}}else if(this.tipo==='faroles'){const l=this.mundo.filter(p=>p.k==='farol'&&p.eq!==n.eq);if(l.length)x=l.reduce((a,b)=>abs(b.x-n.x)<abs(a.x-n.x)?b:a).x}
      if(x==null){const b=this.blanco(n);x=b?b.x+b.vx*.5*h+r.n(-1,1)*(20-h*17):50;if(r()<.2)n.ty=n.eq?r.n(12,58):r.n(118,166)}n.tx=x}
    /* Compañeros sin amontonarse */
    for(const o of this.naves)if(o!==n&&o.eq===n.eq&&!o.duerme&&abs(o.x-n.x)<12)n.tx+=(n.x>=o.x?1:-1)*10;
    const b=this.blanco(n),cerca=b?abs(b.x-n.x)<14+(1-h)*16:false;if(n.fuego?n.aire<.14:n.aire<.45+.3*h)n.fuego=false;else n.fuego=this.tipo==='faroles'?r()<.1+h*.8:cerca&&r()<.45+h*.5}
  revisa(){const v=e=>this.naves.some(n=>n.eq===e&&!n.duerme);if(this.tipo==='cosecha'){for(const e of[0,1])if(this.pts[e]>=this.meta)this.fin=e}
    else if(this.tipo==='faroles'){const f=this.mundo.filter(p=>p.k==='farol');this.pts=[0,1].map(e=>f.filter(p=>p.eq===e).length);if(this.t>=this.meta&&this.pts[0]!==this.pts[1])this.fin=this.pts[0]>this.pts[1]?0:1;else if(this.t>=this.meta+12)/* Empate largo: gana quien prendió el último */this.fin=this.ult===1?1:0}
    else if(!v(1))this.fin=0;else if(!v(0))this.fin=1;
    if(this.fin!=null)this.suena('fin',50,89,this.fin)}
  /* Foto liviana para la red local */
  foto(){const q=n=>Math.round(n*10)/10,ev=this.ev.slice();return{m:this.medio,t:q(this.t),g:q(this.an||0),w:q(this.viento),f:this.fin,p:this.pts,n:this.naves.map(n=>[q(n.x),q(n.y),n.luz,q(n.aire*10),q(n.eco*10),n.inv>0?1:0,n.duerme?1:0,n.manto]),b:this.balas.map(b=>[q(b.x),q(b.y),q(b.r),b.eq,b.k,Math.round(b.vx),Math.round(b.vy)]),o:this.mundo.map(p=>[p.k,q(p.x),q(p.y),q(p.r),p.eq??-1,p.no>0?1:0]),e:ev}}
  revela(f){this.medio=f.m;this.t=f.t;this.an=+f.g||0;this.viento=f.w;this.fin=f.f;this.pts=f.p;f.n.forEach((a,i)=>{const n=this.naves[i];if(n)Object.assign(n,{ox:n.x,oy:n.y,x:a[0],y:a[1],luz:a[2],aire:a[3]/10,eco:a[4]/10,inv:a[5]?.5:0,duerme:a[6],manto:a[7]})});this.balas=f.b.map(a=>({x:a[0],y:a[1],r:a[2],eq:a[3],k:a[4],vx:a[5],vy:a[6]}));this.mundo=f.o.map(a=>({k:a[0],x:a[1],y:a[2],r:a[3],eq:a[4],no:a[5]}));this.ev.push(...f.e)}
}
/* Cuidar: dos naves comparten la órbita de un mundo pequeño y lo protegen. Cuando se cruzan, cambian de carril y sueltan una onda, como Jano y Epimeteo. */
class Cuida{
  constructor(o){Object.assign(this,{t:0,tipo:'cuidar',medio:'espacio',meta:0,sem:1,fin:null,com:[],balas:[],ev:[],luz:5,max:5,ap:0,cr:0,sol:true,dano:true},o);this.r=Azar(this.sem);this.naves=[0,1].map(i=>({i,eq:i,a:i?-PI/2:PI/2,ta:i?-PI/2:PI/2,c:i,rr:20+i*5,aire:1,cd:0,fuego:false,inv:0,cuerpo:0,...((o.pil||[])[i]||{})}));this.pone=1.5}
  suena(k,x,y,eq){if(this.ev.length<60)this.ev.push([k,x,y,eq])}
  paso(D){this.t+=D;const r=this.r,[A0,B0]=this.naves;this.cr-=D;if(this.sol)this.companero(B0,D);
    for(const n of this.naves){const d=difAng(n.a,n.ta),v=lim(d*9,-3.6,3.6);n.a+=v*D;n.rr+=((20+n.c*5)-n.rr)*D*5;n.x=50+cos(n.a)*n.rr;n.y=89+sin(n.a)*n.rr;n.cd-=D;const ar=ARMAS[n.arma||0];if(n.fuego&&n.aire>ar.g&&n.cd<=0&&this.fin==null){n.cd=ar.cad*.8;n.aire-=ar.g*.8;const l=ar.k==='par'?[-.09,.09]:ar.k==='abanico'?[-.24,0,.24]:[0];for(const q of l)this.balas.push({x:n.x,y:n.y,vx:cos(n.a+q)*ar.v,vy:sin(n.a+q)*ar.v,r:ar.r,p:ar.p,k:ar.k,eq:n.i,t:0});this.suena('tiro',n.x,n.arma||0,n.i)}if(!n.fuego)n.aire=min(1,n.aire+D*.5)}
    if(this.cr<=0&&abs(difAng(A0.a,B0.a))<.2){this.cr=3.5;[A0.c,B0.c]=[B0.c,A0.c];this.suena('onda',50,89,2);for(const c of this.com)if(hyp(c.x-50,c.y-89)<58){c.v=1;this.toca(c,3)}}
    if(this.fin==null&&(this.pone-=D)<0){const k=1+this.t/55+this.ini;this.pone=max(.35,1.7/k)*r.n(.7,1.3);const a=r()*TAU,g=r()<.12+k*.03,e=r()<.2+k*.06;this.com.push({x:50+cos(a)*100,y:89+sin(a)*100,a,d:100,s:e?r.n(-.5,.5):0,ve:r.n(9,13)*(1+k*.13),r:g?5:2.6,v:g?4:1+(k>2.5&&r()<.4?1:0)})}
    for(const c of this.com){c.d-=c.ve*D;c.a+=c.s*D;c.x=50+cos(c.a)*c.d;c.y=89+sin(c.a)*c.d;if(c.d<10+c.r){c.v=0;if(this.dano)this.luz--;this.suena('golpe',c.x,c.y,2);if(this.luz<=0)this.fin=1}}
    for(const b of this.balas){b.t+=D;b.x+=b.vx*D;b.y+=b.vy*D;if(b.k==='onda')b.x+=cos(b.t*9)*20*D;if(b.t>1.9)b.p=0;for(const c of this.com)if(c.v>0&&b.p>0&&hyp(b.x-c.x,b.y-c.y)<b.r+c.r+.8){b.p--;this.toca(c,1)}}
    this.balas=this.balas.filter(b=>b.p>0);this.com=this.com.filter(c=>c.v>0);if(this.meta&&this.t>=this.meta&&this.fin==null){this.fin=0;this.suena('fin',50,89,0)}}
  toca(c,d){c.v-=d;this.suena('nota',c.x,c.y,2);if(c.v<=0)this.ap++}
  companero(n){const o=this.naves[0];let m=null,q=1e9;for(const c of this.com){const s=c.d+(abs(difAng(o.a,c.a))<.5?45:0)+abs(difAng(n.a,c.a))*9;if(s<q){q=s;m=c}}if(m){n.ta=n.a+difAng(n.a,m.a);n.fuego=n.aire>.1&&abs(difAng(n.a,m.a))<.3&&m.d<85}else n.fuego=false}
}
Cuida.prototype.ini=0;
