/* Estela y Bandada: dos juegos de movimiento. En Estela nadie dispara: se vuela sin parar y las luces que te siguen giran peor que tú.
   En Bandada llegan en formación y tu nave dispara sola mientras la tocas. En los dos basta un dedo, y soltar con el eco lleno lanza la onda. */
const VIAJE=130;/* medio lado del cielo que rodea a las naves: lo que sale por un borde vuelve por el otro */
class Estela{
  constructor(o){Object.assign(this,{t:0,tipo:'estela',medio:'espacio',meta:0,dif:.2,sem:1,fin:null,per:[],est:[],ev:[],balas:[],mundo:[],pts:0,choques:0,viento:0,cx:50,cy:89,dano:true},o);const r=this.r=Azar(this.sem),l=o.pil||[{}];
    this.naves=l.map((p,i)=>({eq:i,x:50+(l.length>1?i?14:-14:0),y:89,a:-PI/2,ta:-PI/2,v:0,rad:4.4,luz:4,max:4,inv:2.4,eco:0,aire:0,duerme:0,manto:0,cuerpo:0,pasos:[],...p,arma:0}));this.sig=2.4;this.pone();
    const k={tierra:'arbol',agua:'burbuja',aire:'nube',espacio:'pozo'}[this.medio],n={tierra:9,agua:6,aire:8,espacio:3}[this.medio];for(let i=0;i<n;i++){const a=(i+.5)/n*TAU,d=r.n(38,VIAJE-8);this.mundo.push({k,x:50+cos(a)*d,y:89+sin(a)*d,r:k==='nube'?r.n(10,14):k==='pozo'?3.4:r.n(3.6,5.6),g:r.n(700,1200),v:0,f:r()*6})}}
  suena(k,x,y,eq){if(this.ev.length<60)this.ev.push([k,lim(x-this.cx+50,1,99),lim(y-this.cy+89,1,177),eq])}
  vuelve(o){for(const[k,c]of[['x',this.cx],['y',this.cy]]){const d=o[k]-c;if(d>VIAJE)o[k]-=2*VIAJE;else if(d<-VIAJE)o[k]+=2*VIAJE}}
  pone(){const r=this.r,a=r()*TAU,d=r.n(42,74);this.est.push({k:'luz',x:this.cx+cos(a)*d,y:this.cy+sin(a)*d,r:2.2,v:1,t:0})}
  /* Tres maneras de seguir: la pareja, la veloz que casi no gira y la terca que gira mucho y se cansa pronto */
  nace(){const r=this.r,q=r(),k=q<.24+this.dif*.2&&this.t>12?1:q>.82&&this.t>20?2:0,a=r()*TAU,d=112,[v,gi,t]=[[43,1.45,10],[60,.8,8],[37,2.2,6.5]][k],f=1+this.dif*.22,vivas=this.naves.filter(n=>!n.duerme);if(!vivas.length)return;this.per.push({k,x:this.cx+cos(a)*d,y:this.cy+sin(a)*d,a:a+PI,v:v*f,gi,t:t+2,T:t+2,r:2,ob:r.d(vivas)});this.suena('viene',this.cx+cos(a)*50,this.cy,2)}
  carga(n,c){const a=n.eco;n.eco=min(1,n.eco+c*(n.don===2?1.7:1));if(a<1&&n.eco>=1)this.suena('lleno',n.x,n.y,n.eq)}
  onda(n){n.eco=0;this.suena('onda',n.x,n.y,n.eq);for(const p of this.per)if(hyp(p.x-n.x,p.y-n.y)<48){p.t=0;this.est.push({k:'luz',x:p.x,y:p.y,r:1.7,v:1,t:0,ex:9})}for(const o of this.naves)if(o!==n&&o.duerme&&hyp(o.x-n.x,o.y-n.y)<80){o.duerme=0;o.luz=2;o.inv=2.4;this.suena('cura',o.x,o.y,o.eq)}}
  golpe(n){if(n.inv>0||n.duerme||this.fin!=null)return false;if(n.don===3&&!n.manto0){n.manto0=1;n.inv=1.6;this.suena('manto',n.x,n.y,n.eq);return true}if(this.dano)n.luz--;n.inv=1.7;this.suena('golpe',n.x,n.y,n.eq);if(n.luz<=0){n.duerme=.01;this.suena('duerme',n.x,n.y,n.eq)}return true}
  paso(D){this.t+=D;const r=this.r,m=this.medio;if(m==='aire'){if(r()<D/4)this.vv=r.n(-14,14);this.viento+=((this.vv||0)-this.viento)*D*.7}
    for(const n of this.naves){n.inv=max(0,n.inv-D);if(n.duerme){n.duerme+=D;const o=this.naves.find(q=>q!==n&&!q.duerme);if(o){n.x+=(o.x-n.x)*D*.8;n.y+=(o.y-n.y)*D*.8;if(n.duerme>14){n.duerme=0;n.luz=2;n.inv=2.4;this.suena('cura',n.x,n.y,n.eq)}}continue}
      const g=(m==='agua'?2.7:3.3)*D,d=difAng(n.a,n.ta);n.a+=lim(d,-g,g);n.gir=(n.gir||0)+(lim(d*2,-1,1)-(n.gir||0))*min(1,D*8);const v=(m==='agua'?33:38)*(n.don===4?1.12:1);n.v+=(v-n.v)*min(1,D*3);n.vx=cos(n.a)*n.v+this.viento;n.vy=sin(n.a)*n.v;n.x+=n.vx*D;n.y+=n.vy*D;
      if(n._f&&!n.fuego&&n.eco>=1&&this.fin==null)this.onda(n);n._f=n.fuego;n.pt=(n.pt||0)-D;if(n.pt<=0){n.pt=.07;n.pasos.push([n.x,n.y]);if(n.pasos.length>26)n.pasos.shift()}}
    /* Las dos naves comparten el cielo: ninguna se puede ir lejos de la otra */
    if(this.naves.length>1){const[a,b]=this.naves,dx=b.x-a.x,dy=b.y-a.y,q=max(abs(dx)/70,abs(dy)/124);if(q>1){const k=(1-1/q)/2;a.x+=dx*k;a.y+=dy*k;b.x-=dx*k;b.y-=dy*k}}
    const vi=this.naves.filter(n=>!n.duerme),X=vi.length?vi.reduce((s,n)=>s+n.x,0)/vi.length:this.cx,Y=vi.length?vi.reduce((s,n)=>s+n.y,0)/vi.length:this.cy,k=min(1,D*(this.naves.length>1?3:9));this.cx+=(X-this.cx)*k;this.cy+=(Y-this.cy)*k;
    /* Todo cerca del origen, para que los números nunca crezcan */
    if(hyp(this.cx,this.cy)>4000){const a=this.cx,b=this.cy;this.ox=(this.ox||0)+a;this.oy=(this.oy||0)+b;this.cx=this.cy=0;for(const o of[...this.naves,...this.per,...this.est,...this.mundo]){o.x-=a;o.y-=b;if(o.pasos)for(const p of o.pasos){p[0]-=a;p[1]-=b}}}
    if(this.fin==null&&(this.sig-=D)<0){const c=min(9,2+piso(this.dif*4)+piso(this.t/26)+(this.naves.length>1?1:0));if(this.per.length<c)this.nace();this.sig=max(.55,2.3-this.dif*1.1-this.t*.012)*r.n(.7,1.3)}
    this.siguen(D);this.junta(D);this.piezas(D);if(this.fin==null){if(this.meta&&this.pts>=this.meta)this.fin=0;else if(!vi.length)this.fin=1;if(this.fin!=null)this.suena('fin',this.cx,this.cy,this.fin)}}
  siguen(D){const P=this.per;for(const p of P){p.t-=D;if(p.ob.duerme){const l=this.naves.filter(n=>!n.duerme);if(l.length)p.ob=this.r.d(l)}let gi=p.gi*(this.medio==='agua'?.85:1)*(p.t<1.6?.25:1);
      for(const q of this.mundo){const dx=q.x-p.x,dy=q.y-p.y,d=hyp(dx,dy)||1;if(q.k==='nube'){if(hyp(q.x-p.ob.x,q.y-p.ob.y)<q.r)gi*=.12}else if(q.k==='pozo'){if(d<46)p.a+=lim(difAng(p.a,Math.atan2(dy,dx)),-1,1)*D*q.g/(d*d+200)*1.4;if(d<q.r+1){p.t=0;q.brilla=.5;this.apaga(p)}}else if(q.k==='arbol'&&d<q.r+p.r){p.t=0;q.r+=.8;q.brilla=.3;this.apaga(p);if(q.r>9){q.r=3.6;this.suena('flor',q.x,q.y,0);for(const n of vivas2(this))this.carga(n,.4)}}}
      const da=difAng(p.a,Math.atan2(p.ob.y-p.y,p.ob.x-p.x));p.a+=lim(da,-gi*D,gi*D);p.x+=(cos(p.a)*p.v+this.viento)*D;p.y+=sin(p.a)*p.v*D;
      for(const n of this.naves){if(n.duerme)continue;const d=hyp(n.x-p.x,n.y-p.y);if(d<n.rad*.72+p.r){if(this.golpe(n))p.t=0}else if(!p.roce&&d<n.rad+p.r+3.4&&n.inv<=0){p.roce=1;this.carga(n,.09);this.suena('roce',n.x,n.y,n.eq)}}}
    /* Dos que se chocan se apagan juntas y dejan una luz: esa es la jugada */
    for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j];if(a.t>0&&b.t>0&&hyp(a.x-b.x,a.y-b.y)<a.r+b.r+1.4){a.t=b.t=0;this.choques++;this.suena('choque',(a.x+b.x)/2,(a.y+b.y)/2,2);this.est.push({k:'luz',x:(a.x+b.x)/2,y:(a.y+b.y)/2,r:2.6,v:2,t:0,ex:14});for(const n of vivas2(this))this.carga(n,.14)}}
    this.per=P.filter(p=>p.t>0&&hyp(p.x-this.cx,p.y-this.cy)<240)}
  apaga(p){this.suena('nota',p.x,p.y,2);this.apagadas=(this.apagadas||0)+1}
  junta(D){for(const e of this.est){e.t+=D;if(e.ex&&(e.ex-=D)<=0)e.ya=2;for(const n of this.naves){if(n.duerme)continue;const d=hyp(n.x-e.x,n.y-e.y),im=n.don===6?26:13;if(d<im){e.x+=(n.x-e.x)*D*3.4;e.y+=(n.y-e.y)*D*3.4}if(d<n.rad+e.r+1.6&&!e.ya){e.ya=1;this.pts+=e.v;this.carga(n,.12*e.v);this.suena('coge',e.x,e.y,n.eq);if(!e.ex)this.pone()}}}
    this.est=this.est.filter(e=>!e.ya);for(const e of this.est)if(!e.ex&&hyp(e.x-this.cx,e.y-this.cy)>118){const a=Math.atan2(e.y-this.cy,e.x-this.cx);e.x=this.cx+cos(a)*70;e.y=this.cy+sin(a)*70}}
  piezas(D){for(const p of this.mundo){p.f+=D;this.vuelve(p);if(p.brilla>0)p.brilla-=D;if(p.no>0)p.no-=D;if(p.k==='burbuja'){p.x+=sin(p.f*.7)*3*D;for(const n of this.naves)if(!(p.no>0)&&!n.duerme&&hyp(n.x-p.x,n.y-p.y)<p.r+n.rad*.7){p.no=16;if(n.luz<n.max)n.luz++;else this.carga(n,.25);this.suena('burbuja',p.x,p.y,n.eq)}}
      else if(p.k==='pozo')for(const n of this.naves){const dx=p.x-n.x,dy=p.y-n.y,d=hyp(dx,dy)||1;if(!n.duerme&&d<34){const g=D*p.g/(d*d+160);n.x+=dx/d*g*3;n.y+=dy/d*g*3}}}}
}
const n0ult=L=>L.ola>=L.olas,vivas2=L=>L.naves.filter(n=>!n.duerme);
/* Bandada: oleadas en formación. Tumbar una entera deja una luz que hace crecer tu disparo; un golpe lo encoge */
class Bandada extends Lucha{
  constructor(o){super({tipo:'bandada',...o,eq:[o.eq[0],[]]});this.mundo=[];this.ola=0;this.pausa2=1.6;this.pts=[0,0];this.tumbadas=0;for(const n of this.naves){n.pot=0;n.bando=n.eq}}
  siembra(){const n=this.naves,q=this.tipo;super.siembra();if(q==='bandada')this.mundo=this.mundo.slice(0,2)}
  /* Cada figura dice dónde va quien ocupa el puesto i a los t segundos */
  figura(g,i,t){const n=g.n,s=g.s,c=i-(n-1)/2,e=max(0,1-t/2.2),y0=-70*e*e;return[
    ()=>[50+c*13+sin(t*.8)*18*s,24+abs(c)*7+sin(t*.5)*9],
    ()=>[50+sin(t*1.05-i*.42)*40*s,18+i*7+sin(t*.7)*5],
    ()=>[50+sin(t*.4)*16+cos(t*1.1*s+i*TAU/n)*(17+n),36+sin(t*1.1*s+i*TAU/n)*15],
    ()=>[(i%2?82:18)+sin(t*.9+(i>>1))*12*(i%2?-1:1)*s,14+(i>>1)*13+sin(t*.6)*6],
    ()=>{const k=lim((t-2.4)/3.2,0,1),b=.5-cos(k*PI)/2;return[mez(i%2?96:4,50+c*11,b)+sin(t*.8)*8,mez(60,20+abs(c)*5,b)]}][g.f]().map((v,k)=>k?v+y0:v)}
  llega(){const r=this.r,N=this.olas,k=this.ola++;if(this.crece)this.dif=min(.95,this.dif+this.crece);const ul=k===N-1,h=this.dif,n=min(9,4+piso(h*4)+(ul?0:r.e(0,1)));const g={f:ul?0:r.e(0,4),n,s:r()<.5?-1:1,t:0,viv:n,t0:0,fu:1+r()};this.g=g;this.suena('llega',50,20,1);
    for(let i=0;i<n;i++){const gu=ul&&i===(n>>1),q=this.nave({luz:gu?5+piso(h*5):1+(r()<h*.6?1:0),cuerpo:gu?7:this.cu,hab:null},1,0,1);Object.assign(q,{vol:g,i,rad:gu?6.4:3.7,inv:0,manto:0,pot:0,guia:gu});[q.x,q.y]=this.figura(g,i,0);q.tx=q.x;q.ty=q.y;this.naves.push(q)}}
  paso(D){for(const n of this.naves)if(n.vol&&!n.duerme){const[x,y]=this.figura(n.vol,n.i,n.vol.t);n.vx=(x-n.x)/D*.2;n.x=x;n.y=y;n.tx=x;n.ty=lim(y,8,72);n.y0=n.vol.t>20&&!n0ult(this)?y-(n.vol.t-20)**2*9:y}super.paso(D);
    for(const n of this.naves)if(n.vol&&!n.duerme&&n.y0!=null){n.y=n.y0;n.x=n.tx}if(this.fin!=null)return;const g=this.g,r=this.r;
    if(g){g.t+=D;/* Una bandada que nadie tumba se cansa y se va; la última se queda */if(!n0ult(this)&&g.t>24)this.naves=this.naves.filter(n=>n.vol!==g||n.duerme);/* Disparan por turnos y a donde estás: siempre queda por dónde pasar */if(g.t>2&&(g.fu-=D)<0){const l=this.naves.filter(n=>n.vol===g&&!n.duerme&&n.y>4);if(l.length){const n=r.d(l),b=this.blanco(n);if(b){const a=Math.atan2(b.x-n.x,b.y-n.y),v=30+this.dif*20;for(const q of n.guia?[-.36,-.12,.12,.36]:this.dif>.45&&r()<.4?[-.14,.14]:[0])if(this.balas.length<150)this.balas.push({eq:1,x:n.x,y:n.y+n.rad,vx:sin(a+q)*v,vy:cos(a+q)*v,r:1.8,p:1,k:'canto',t:0,f:0,n});this.suena('tiro',n.x,3,1)}}g.fu=max(.32,1.25-this.dif*.7)*r.n(.7,1.3)}}
    /* Quien se duerme se va flotando */
    for(const n of this.naves)if(n.vol&&n.duerme&&!n.cont){n.cont=1;this.tumbadas++;this.pts=[this.tumbadas,0];const q=n.vol;if(!q.t0)q.t0=this.t;q.viv--;if(q.viv<=0){this.suena('bandada',n.x,n.y,0);this.mundo.push({k:'luz',x:n.x,y:max(12,n.y),r:2.6,vx:0,vy:26,pot:1})}}
    this.naves=this.naves.filter(n=>!(n.vol&&n.duerme>.9));if(!this.naves.some(n=>n.vol)&&(this.pausa2-=D)<0){this.pausa2=1.3;if(this.ola<this.olas)this.llega()}}
  muevePiezas(D){for(const p of this.mundo)if(p.pot)for(const n of this.naves)if(!n.vol&&!n.duerme&&!p.ya&&hyp(n.x-p.x,n.y-p.y)<n.rad+p.r+3){n.pot=min(3,n.pot+1);if(n.luz<n.max&&this.r()<.34)n.luz++}super.muevePiezas(D)}
  dispara(n){super.dispara(n);const b=this.blanco(n),an=b?lim(Math.atan2(b.x-n.x,abs(b.y-n.y)),-.16,.16)*(n.ayuda||n.ia?1:0):0;for(let i=1;i<=(n.pot||0);i++)this.tira(n,an+(i>1?(i%2?.13:-.13):0),{dx:i>1?0:3.4,k:'pulso',r:1.4,p:1,v:80})}
  /* En la bandada solo cuentan los golpes: el aire alcanza para disparar casi siempre */
  hiere(n){const l=n.luz,m=n.manto;super.hiere(n);if(n.vol)n.inv=.05;else if((n.luz<l||m!==n.manto)&&n.pot)n.pot--;}
  revisa(){const mi=this.naves.filter(n=>!n.vol);if(mi.every(n=>n.duerme))this.fin=1;else if(this.ola>=this.olas&&!this.naves.some(n=>n.vol&&!n.cont)&&this.g&&this.g.viv<=0)this.fin=0;/* La otra persona vuelve con un poco de luz */for(const n of mi)if(n.duerme>12&&this.fin==null)this.despierta(n);if(this.fin!=null)this.suena('fin',50,89,this.fin)}
}
/* ---- Dibujo ---- */
/* El cielo que pasa: tres capas de figuras del medio, a distinta velocidad */
function pintaViaje(x,M,medio,t,cx,cy){x.fillStyle=M.a;x.fillRect(-300,-300,700,800);x.fillStyle=x.strokeStyle=M.f;const T=64;for(const[k,al,z]of[[.35,.3,.7],[.6,.42,1],[1,.5,1.25]]){const ox=cx*k,oy=cy*k,i0=piso((ox-190)/T),i1=piso((ox+190)/T),j0=piso((oy-190)/T),j1=piso((oy+190)/T);
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const r=Azar(((i*73856093)^(j*19349663)^(k*1000|0))>>>0),X=(i+r())*T-ox+50,Y=(j+r())*T-oy+89,s=r.n(.6,1.4)*z;x.globalAlpha=al;
      if(medio==='espacio'){for(let q=0;q<4;q++)disco(x,X+r.n(-30,30),Y+r.n(-30,30),r.n(.25,.8)*z);if(k===.35&&r()<.3)for(let q=0;q<3;q++)aro(x,X,Y,9+q*4,.4)}
      else if(medio==='agua'){x.lineWidth=.9*z;x.beginPath();for(let a=-18;a<=18;a+=3)x.lineTo(X+a*s,Y+sin(a*.3+t*.9+i)*2.2);x.stroke()}
      else if(medio==='aire'){if(r()<.62)for(const[a,b,q]of[[0,0,7],[8,1.5,5.2],[-8,2,4.6]])disco(x,X+a*s,Y+b*s,q*s)}
      else{x.globalAlpha=al*.8;for(let q=0;q<4;q++){const a=q*1.7+i;disco(x,X+cos(a)*6*s,Y+sin(a)*5*s,5.5*s)}}}}x.globalAlpha=1}
function pintaEstela(x,n,c){const p=n.pasos;if(p.length<2)return;x.strokeStyle=c;x.lineCap='round';for(let i=1;i<=p.length;i++){const a=p[i-1],b=p[i]||[n.x,n.y],f=i/p.length;x.globalAlpha=f*.55*(n.duerme?.3:1);x.lineWidth=.4+f*2.6;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}x.globalAlpha=1}
/* Quien te sigue: rombo con cola. El tamaño dice cuánto le queda */
function pintaSigue(x,p,M,c){const f=lim(p.t/1.6,.3,1),r=p.r*[1.15,1,1.45][p.k]*(.6+.4*f);x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=c;for(let i=1;i<6;i++){x.globalAlpha=.42*(1-i/6)*f;disco(x,-i*2.1*(p.k===1?1.6:1),sin(p.t*9+i)*.35,r*(1-i*.13))}x.globalAlpha=1;x.strokeStyle=M.t;x.lineWidth=.45;x.beginPath();x.moveTo(r*1.7,0);x.lineTo(0,r);x.lineTo(-r*.8,0);x.lineTo(0,-r);x.closePath();x.fill();x.stroke();x.fillStyle=M.t;disco(x,.2,0,r*.3);if(p.k===2)aro(x,0,0,r*1.5,.35);x.restore()}
class EscenaEstela extends Escena{
  constructor(L,M,o){super(M,{L,...o});this.can=nuevaCan(max(0,MUNDOS.indexOf(M)));this.vel=this.dos?1:0;this.par=S.par;this.dice(T('di_estela'),5)}
  /* El dedo es una palanca invisible: la nave va hacia donde lo mueves, desde cualquier sitio de la pantalla */
  toca(e,f){if(e.pointerType==='mouse'&&f===0&&!this.ded.has(e.pointerId))return;if(f<0){this.ded.delete(e.pointerId);return}const p=this.pos(e);let d=this.ded.get(e.pointerId);if(!d){if(f<1)return;let q=0;if(this.dos){q=p[1]>89?0:1;if([...this.ded.values()].some(d=>d.q===q))q=1-q}if([...this.ded.values()].some(d=>d.q===q))return;d={q,p};this.ded.set(e.pointerId,d)}
    const dx=p[0]-d.p[0],dy=p[1]-d.p[1],l=hyp(dx,dy);if(l>2.2)d.a=Math.atan2(dy,dx);if(l>13){const k=1-13/l;d.p=[d.p[0]+dx*k,d.p[1]+dy*k]}}
  paso(D){this.t+=D;const L=this.L,V=this.V;for(const n of L.naves){if(n.ia0)continue;let d=null;for(const x of this.ded.values())if(x.q===n.eq)d=x;if(d){if(d.a!=null)n.ta=d.a;n.fuego=true;continue}const K=Control.tec,g=Control.leer(),a=this.dos?mandoDe(n.eq):null;let x=0,y=0,f=false;
        if(n.eq){x=(K.ArrowRight?1:0)-(K.ArrowLeft?1:0);y=(K.ArrowDown?1:0)-(K.ArrowUp?1:0);f=!!(K.Enter||K.ShiftRight)}else if(this.dos){x=(K[A.teclas.der]?1:0)-(K[A.teclas.izq]?1:0);y=(K[A.teclas.abajo]?1:0)-(K[A.teclas.arriba]?1:0);f=!!Control.esta('fuego')}else{x=g.mx;y=g.my;f=!!(Control.esta('fuego')||Control._pb.si&&this.t>.4)}
        if(a){x=x||a.x;y=y||a.y;f=f||a.f}if(V&&V.ho)[x,y]=[y,-x];if(hyp(x,y)>.25)n.ta=Math.atan2(y,x);n.fuego=f}
    L.paso(D);this.suena(L.ev);Musica.o&&(Musica.o.tension=min(.5,L.per.length*.06));if(L.fin!=null&&!this.acabo){this.acabo=true;UltimaCan=cierraCan(this.can);setTimeout(()=>{if(Reloj.escena===this)this.alFin(L.fin,L)},1200)}}
  pinta(t){const[x,w,h2]=lienzo(this.c,1.75),L=this.L,M=this.M,V=this.V=Vista(w,h2,false),dt=min(.05,max(0,t-(this._t||t))),q=A.calma?0:t;this._t=t;Ambiente.asegura(M.m);document.body.classList.toggle('claro',M.t<'#8');x.save();V.pon(x);const cx=L.cx,cy=L.cy;pintaViaje(x,M,M.m,q,cx+(L.ox||0),cy+(L.oy||0));x.save();x.translate(50-cx,89-cy);
    for(const n of L.naves)pintaEstela(x,n,colDe(n.eq,this.par));for(const p of L.mundo)pintaPieza(x,p,M,this.par,t);for(const e of L.est){x.globalAlpha=e.ex<2?.35+.65*abs(sin(t*8)):1;pintaPieza(x,e,M,this.par,t);x.globalAlpha=1}for(const p of L.per)pintaSigue(x,p,M,C.r===colDe(0,this.par)?C.o:colDe(1,this.par));
    for(const n of L.naves){const a=n.a+PI/2;x.save();x.translate(n.x,n.y);x.rotate(a);x.scale(1,1);x.translate(-n.x,-n.y);pintaNave(x,{...n,eq:0,vx:(n.gir||0)*70},{...M},this.par,t,false);x.restore();if(n.eq){x.strokeStyle=colDe(1,this.par);aro(x,n.x,n.y,n.rad+1.1,1.1)}}x.restore();
    this.ch.pinta(x,this.pausa?0:dt);/* Flechas en el borde: la luz que falta y lo que viene */
    const mx=V.ho?(w/V.s-100)/2*0+47:47,my=V.ho?86:86,fle=(o,c,r)=>{const dx=o.x-cx,dy=o.y-cy;if(abs(dx)<mx+3&&abs(dy)<my+3)return;const k=min(mx/max(.1,abs(dx)),my/max(.1,abs(dy))),a=Math.atan2(dy,dx);x.save();x.translate(50+dx*k,89+dy*k);x.rotate(a);x.fillStyle=c;x.strokeStyle=M.t;x.lineWidth=.4;x.beginPath();x.moveTo(r,0);x.lineTo(-r*.7,r*.8);x.lineTo(-r*.3,0);x.lineTo(-r*.7,-r*.8);x.closePath();x.fill();x.stroke();x.restore()};for(const e of L.est)if(!e.ex)fle(e,C.o,3.4);for(const p of L.per)fle(p,colDe(1,this.par),2.4);
    x.restore();Relieve.pasa(this,x,w,h2,{...M,b:M.a},M.m,t,[cx+(L.ox||0)-50,cy+(L.oy||0)-89]);const s=L.meta?`${min(L.pts,L.meta)} / ${L.meta}`:String(L.pts);if(this.txt.textContent!==s)this.txt.textContent=s;this.txt.style.color=this.aire.style.color=M.t}
}
