/* Escenas: unen las reglas con los dedos, el teclado, el mando, el dibujo y el sonido. */
/* Los choques cantan: cada lugar del cielo es una nota de la escala del mundo */
const ESC={penta:[0,2,4,7,9],dorica:[0,2,3,5,7,9,10],lidia:[0,2,4,6,7,9,11],menor:[0,2,3,5,7,8,10],mayor:[0,2,4,5,7,9,11],frigia:[0,1,3,5,7,8,10]};
const notaDe=(mu,x)=>{const e=ESC[mu[0]],i=piso(lim(x,0,99)/100*e.length*2);return mu[1]*2**(1+piso(i/e.length)+e[i%e.length]/12)};
/* Ambiente continuo de cada medio, hecho con ruido filtrado */
const Ambiente={l:null,poner(m){Ambiente.m=m;if(!Son.ctx||!Son.ruidoB)return;const c=Son.ctx;if(Ambiente.l){const{g,s,o}=Ambiente.l;g.gain.setTargetAtTime(0,c.currentTime,.8);s.stop(c.currentTime+4);o.stop(c.currentTime+4);Ambiente.l=null}if(!m)return;
    const[tipo,f,q,v,vel,prof]={tierra:['bandpass',2600,.8,.05,.13,900],agua:['lowpass',420,1,.24,.11,190],aire:['bandpass',620,1.4,.17,.09,360],espacio:['lowpass',150,3,.3,.05,60]}[m];const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(),o=c.createOscillator(),og=c.createGain();s.buffer=Son.ruidoB;s.loop=true;b.type=tipo;b.frequency.value=f;b.Q.value=q;g.gain.value=0;g.gain.setTargetAtTime(v,c.currentTime,1.6);o.frequency.value=vel;og.gain.value=prof;o.connect(og);og.connect(b.frequency);s.connect(b);b.connect(g);g.connect(Son.gm);s.start();o.start();Ambiente.l={s,g,o}},
  asegura(m){if(Ambiente.m!==m||(!Ambiente.l&&Son.ctx))Ambiente.poner(m)}};
const Chispas=()=>({l:[],pon(x,y,c,n=6,v=16,k='p'){if(A.calma)n=min(n,2);for(let i=0;i<n&&this.l.length<140;i++){const a=azar()*TAU,q=v*(.4+azar());this.l.push({x,y,vx:cos(a)*q,vy:sin(a)*q,c,t:0,d:.4+azar()*.4,k})}},aro(x,y,c,r=20,d=.6){this.l.push({x,y,vx:0,vy:0,c,t:0,d,k:'a',r})},
  pinta(x,D){for(const p of this.l){p.t+=D;p.x+=p.vx*D;p.y+=p.vy*D;const f=1-p.t/p.d;if(f<=0)continue;x.globalAlpha=f;if(p.k==='a'){x.strokeStyle=p.c;aro(x,p.x,p.y,p.r*(1-f*f),.9*f+.2)}else{x.fillStyle=p.c;disco(x,p.x,p.y,.9*f)}}x.globalAlpha=1;this.l=this.l.filter(p=>p.t<p.d)}});
/* Base: lienzo, pausa y dedos. `humanos` dice qué nave mueve cada dedo. */
class Escena{
  constructor(M,o={}){Object.assign(this,{M,juego:true,pausa:false,vel:0,t:0,ded:new Map(),ch:Chispas(),par:0},o);const c=this.c=h('canvas',{class:'juego',tabindex:'0','aria-label':T('campo')});this.txt=h('div',{class:'dato','aria-live':'off'});this.aire=h('div',{class:'susurro','aria-live':'polite'});
    c.onpointerdown=e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(_){}c.focus({preventScroll:true});this.toca(e,1)};c.onpointermove=e=>this.toca(e,0);c.onpointerup=c.onpointercancel=e=>this.toca(e,-1);
    pantalla('juego',c,this.txt,this.aire,h('button',{class:'pausa',type:'button','aria-label':T('pausa'),onclick:()=>this.pausar()},'❚❚'));c.focus({preventScroll:true});const mu=M.mu;Musica.poner({escala:mu[0],raiz:mu[1],bpm:mu[2],tension:0,densidad:.16,timbre:'sine'})}
  pos(e){const r=this.c.getBoundingClientRect();return this.V?this.V.D(e.clientX-r.left,e.clientY-r.top):[50,89]}
  dice(t,s=2.6){this.aire.textContent=t;this.aire.classList.add('ver');clearTimeout(this._d);this._d=setTimeout(()=>this.aire.classList.remove('ver'),s*1000)}
  async pausar(callado){if(this.pausa||this.acabo)return;this.pausa=true;this.ded.clear();if(!callado)Son.toque();if(this.enRed)this.red.manda({p:1});const r=await dialogo(T('pausa'),this.ayuda||'',[[T('seguir'),1],[T('ajustes'),2],...(this.enRed?[]:[[T('reintentar'),3]]),[T('salir'),0]]);
    if(r===2){await abrirAjustes();this.pausa=false;return this.pausar(true)}if(r===0)return this.sale();if(r===3)return this.otra();this.pausa=false;this.c.focus({preventScroll:true});if(this.enRed)this.red.manda({p:0})}
  suena(ev){const L=this.L,M=this.M,cg=e=>e>1?C.o:colDe(e,this.par);for(const[k,x,y,e]of ev){
      if(k==='tiro')Son.nota([523,587,494,440,262,880,370,330][y]*(e?.75:1),.12,{tipo:'sine',v:.05,baja:[330,392,330,392,130,1400,260,220][y]});
      else if(k==='nota'||k==='abre'||k==='coge'){Son.nota(notaDe(M.mu,x),.5,{v:k==='coge'?.13:.1,eco:.6});this.ch.pon(x,y,cg(e),k==='coge'?9:5)}
      else if(k==='golpe'){Son.nota(150,.3,{tipo:'sine',v:.26,baja:62});this.ch.aro(x,y,cg(e),16);this.ch.pon(x,y,cg(e),9,26);if(!e)vibra(35)}
      else if(k==='onda'){[0,2,4].forEach(i=>Son.nota(notaDe(M.mu,i*18),.9,{v:.12,cu:i*.05,eco:.7}));this.ch.aro(x,y,C.o,e>1?58:38,.8)}
      else if(k==='burbuja'||k==='cura'||k==='flor'){Son.nota(notaDe(M.mu,60),.3,{v:.12,eco:.5});Son.nota(notaDe(M.mu,88),.5,{v:.1,cu:.09,eco:.5});this.ch.aro(x,y,C.o,13)}
      else if(k==='lleno'){Son.nota(notaDe(M.mu,40),.7,{v:.08,eco:.7});if(e===(this.yo||0)&&!S.vistas.eco){S.vistas.eco=1;this.dice(T('ecoLleno'),4)}}else if(k==='manto')Son.nota(620,.3,{v:.12,baja:310});
      else if(k==='duerme'){[0,-4,-9].forEach((n,i)=>Son.nota(M.mu[1]*2**(1+n/12),1.1,{tipo:'sine',v:.13,cu:i*.2,eco:.5}));this.ch.aro(x,y,cg(e),30,1.1)}
      else if(k==='noche'){this.dice(T('noche'),4);Son.nota(M.mu[1],2,{tipo:'sine',v:.14,eco:.7})}
      else if(k==='muda'){this.dice(T('medio',L.medio));Son.ruido(1.2,{v:.12,f:900,baja:200});this.ch.aro(x,y,M.t,90,1.2)}}ev.length=0}
}
/* Lucha en pantalla. modo: camino, mesa (dos en el mismo equipo), red. */
class EscenaLucha extends Escena{
  constructor(L,M,o){super(M,{L,...o});this.vel=this.mesa||this.enRed?1:0;this.par=S.par;if(L.tipo!=='duelo')this.dice(T('di_'+L.tipo),4)}
  get medioM(){return this.L.medio===this.M.m?this.M:MUNDOS.find(q=>q.m===this.L.medio)}
  dueno(p){return this.mesa?(p[1]>89?0:1):this.yo||0}
  toca(e,f){if(e.pointerType==='mouse'&&f===0&&!this.ded.has(e.pointerId))return;const p=this.pos(e);if(f>0){const q=this.dueno(p),n=this.nav(q);if([...this.ded.values()].some(d=>d.q===q))return;this.ded.set(e.pointerId,{q,p,x:n.x,y:n.y,X:n.x,Y:n.y})}else{const d=this.ded.get(e.pointerId);if(!d)return;if(f<0){this.ded.delete(e.pointerId);return}
      /* Arrastre relativo: la nave nunca queda tapada por el dedo */
      d.X+=(p[0]-d.p[0])*1.3;d.Y+=(p[1]-d.p[1])*1.3;d.X=lim(d.X,2,98);d.Y=lim(d.Y,2,176);d.p=p}}
  nav(q){return this.L.naves.find(n=>n.eq===q)}
  manda(q){let d=null;for(const x of this.ded.values())if(x.q===q)d=x;const n=this.nav(q);if(!n)return null;if(d)return{x:d.X,y:d.Y,f:true};const K=Control.tec,V=this.V;let x=0,y=0,f=false;
    if(!this.mesa||q===0){const g=Control.leer();x=g.mx;y=g.my;f=Control.esta('fuego')||!!(Control._pb.si&&this.t>.4);if(this.mesa){x=(K[A.teclas.der]?1:0)-(K[A.teclas.izq]?1:0);y=(K[A.teclas.abajo]?1:0)-(K[A.teclas.arriba]?1:0);const a=mandoDe(0);if(a){x=x||a.x;y=y||a.y;f=f||a.f}}}
    else{x=(K.ArrowRight?1:0)-(K.ArrowLeft?1:0);y=(K.ArrowDown?1:0)-(K.ArrowUp?1:0);f=!!(K.Enter||K.NumpadEnter||K.ShiftRight);const a=mandoDe(1);if(a){x=x||a.x;y=y||a.y;f=f||a.f}}
    if(!x&&!y&&!f&&!n._tk)return{x:n.tx,y:n.ty,f:false};n._tk=x||y||f;if(V&&V.ho)[x,y]=[y,-x];if(V&&V.inv){x=-x;y=-y}return{x:x?n.x+x*22:n.x,y:y?n.y+y*22:n.y,f}}
  paso(D){this.t+=D;const L=this.L;if(this.invitado){const m=this.manda(1);if(m&&(this._e=(this._e||0)+1)%2===0)this.red.manda({i:[Math.round(m.x*10)/10,Math.round(m.y*10)/10,m.f?1:0]})}
    else{for(const q of this.mesa?[0,1]:[0]){const m=this.manda(q),n=this.nav(q);if(m&&n&&!n.duerme){n.tx=m.x;n.ty=m.y;n.fuego=m.f}}if(this.enRed&&this.red.i){const n=this.nav(1),i=this.red.i;n.tx=i[0];n.ty=i[1];n.fuego=!!i[2]}
      if(!(this.enRed&&this.red.quieto))L.paso(D);if(this.enRed&&(this._e=(this._e||0)+1)%2===0)this.red.manda({s:L.foto()})}
    this.suena(L.ev);Musica.o&&(Musica.o.tension=L.balas.length>26?.28:0);if(L.fin!=null&&!this.acabo){this.acabo=true;setTimeout(()=>{if(Reloj.escena===this)this.alFin(L.fin,L)},this.enRed?1500:1300)}}
  pinta(t){const[x,w,h2]=lienzo(this.c,1.75),L=this.L,M=this.medioM,V=this.V=Vista(w,h2,this.yo===1),dt=min(.05,max(0,t-(this._t||t)));this._t=t;Ambiente.asegura(L.medio);document.body.classList.toggle('claro',M.t<'#8');x.fillStyle=M.a;x.fillRect(0,0,w,h2);x.save();V.pon(x);pintaCielo(x,M,L.medio,t,L.viento);
    for(const p of L.mundo)pintaPieza(x,p,M,this.par,t);for(const b of L.balas)pintaBala(x,b,M,this.par,L.an);const mio=this.mesa?-1:this.yo||0;let pri=true;for(const n of L.naves){pintaNave(x,n,M,this.par,t,L.tipo==='campal'&&n.eq===mio&&pri);if(n.eq===mio)pri=false}this.ch.pinta(x,this.pausa?0:dt);
    if(L.medio==='aire'&&abs(L.viento)>3){x.strokeStyle=M.t;x.globalAlpha=.3;x.lineWidth=.5;for(let i=0;i<5;i++){const Y=20+i*34,X=((t*L.viento*1.3+i*37)%130+130)%130-15;x.beginPath();x.moveTo(X,Y);x.lineTo(X+L.viento*.5,Y);x.stroke()}x.globalAlpha=1}x.restore();Relieve.pasa(this,x,w,h2,M,L.medio,t);
    let s='';if(L.tipo==='cosecha')s=`${mio===1?'◆':'●'} ${L.pts[mio<0?0:mio]}   ${mio===1?'●':'◆'} ${L.pts[mio<0?1:1-mio]}   / ${L.meta}`;else if(L.tipo==='faroles')s=`${mio===1?'◆':'●'} ${L.pts[mio<0?0:mio]}   ${mio===1?'●':'◆'} ${L.pts[mio<0?1:1-mio]}   ${max(0,Math.ceil(L.meta-L.t))} s`;if(this.txt.textContent!==s)this.txt.textContent=s;this.txt.style.color=M.t;this.aire.style.color=M.t}
}
/* Mando n.º i: los dos jugadores de la misma mesa pueden usar uno cada uno */
function mandoDe(i){const l=mandos().filter(g=>g&&g.connected);if(l.length===1&&i===1)return null;const g=l[i];if(!g)return null;const q=v=>abs(v)>.2?v:0;return{x:q(g.axes[0]),y:q(g.axes[1]),f:g.buttons[0].pressed||g.buttons[7]&&g.buttons[7].pressed}}
/* Cuidar un mundo: el dedo dice el ángulo */
class EscenaCuida extends Escena{
  constructor(L,M,o){super(M,{L,...o});this.vel=this.dos?1:0;this.par=S.par;this.dice(T('di_cuidar'),4)}
  toca(e,f){if(e.pointerType==='mouse'&&f===0&&!this.ded.has(e.pointerId))return;if(f<0){this.ded.delete(e.pointerId);return}const p=this.pos(e);let d=this.ded.get(e.pointerId);if(!d){if(f<1)return;let q=0;if(this.dos){const a=Math.atan2(p[1]-89,p[0]-50),[n,m]=this.L.naves;q=abs(difAng(n.a,a))<=abs(difAng(m.a,a))?0:1;if([...this.ded.values()].some(d=>d.q===q))q=1-q}else if(this.ded.size)return;if([...this.ded.values()].some(d=>d.q===q))return;d={q};this.ded.set(e.pointerId,d)}d.a=Math.atan2(p[1]-89,p[0]-50)}
  paso(D){this.t+=D;const L=this.L;for(const n of this.dos?L.naves:[L.naves[0]]){let d=null;for(const x of this.ded.values())if(x.q===n.i)d=x;if(d){n.ta=n.a+difAng(n.a,d.a);n.fuego=true;continue}const K=Control.tec,g=Control.leer(),a=this.dos?mandoDe(n.i):null;let x=n.i?(K.ArrowRight?1:0)-(K.ArrowLeft?1:0):this.dos?(K[A.teclas.der]?1:0)-(K[A.teclas.izq]?1:0):g.mx;if(a&&a.x)x=a.x;n.ta=n.a+x*.55;n.fuego=n.i?!!(K.Enter||K.ShiftRight||a&&a.f):!!(Control.esta('fuego')||a&&a.f||!this.dos&&Control._pb.si&&this.t>.4)}
    L.paso(D);this.suena(L.ev);if(L.fin!=null&&!this.acabo){this.acabo=true;setTimeout(()=>{if(Reloj.escena===this)this.alFin(L.fin,L)},1000)}}
  pinta(t){const[x,w,h2]=lienzo(this.c,1.75),L=this.L,M=this.M,V=this.V=Vista(w,h2,false),dt=min(.05,max(0,t-(this._t||t)));this._t=t;Ambiente.asegura(M.m);document.body.classList.toggle('claro',M.t<'#8');x.save();V.pon(x);pintaCielo(x,M,M.m,t);x.save();x.translate(50,89);x.strokeStyle=M.t;x.globalAlpha=.4;aro(x,0,0,20,.35);aro(x,0,0,25,.35);x.globalAlpha=1;
    x.fillStyle=M.t;disco(x,0,0,10);x.fillStyle=M.a;disco(x,0,0,9);for(let i=0;i<5;i++){const a=-PI/2+i*TAU/5;x.fillStyle=i<L.luz?C.o:M.f;disco(x,cos(a)*5.4,sin(a)*5.4,1.7)}x.fillStyle=M.f;disco(x,0,0,2.4);x.restore();
    for(const c of L.com){x.fillStyle=M.t;x.globalAlpha=.25;x.beginPath();const a=c.a;x.moveTo(c.x+cos(a+1.5)*c.r,c.y+sin(a+1.5)*c.r);x.lineTo(c.x+cos(a)*c.r*5,c.y+sin(a)*c.r*5);x.lineTo(c.x+cos(a-1.5)*c.r,c.y+sin(a-1.5)*c.r);x.fill();x.globalAlpha=1;disco(x,c.x,c.y,c.r);x.fillStyle=M.a;disco(x,c.x,c.y,c.r*.62);x.fillStyle=M.t;for(let i=0;i<min(4,Math.ceil(c.v));i++)disco(x,c.x+(i-(min(4,Math.ceil(c.v))-1)/2)*1.1,c.y,.42)}
    for(const b of L.balas)pintaBala(x,b,M,this.par);for(const n of L.naves){const c=colDe(n.i,this.par);x.save();x.translate(n.x,n.y);x.rotate(n.a+PI/2);x.save();x.scale(3.7,3.7);cuerpo(x,n.cuerpo||0,c,M.t,0);x.restore();x.strokeStyle=c;x.lineCap='round';if(n.aire>.02)aro(x,0,0,5.6,.9,PI/2-PI*n.aire,PI/2+PI*n.aire);x.restore()}this.ch.pinta(x,this.pausa?0:dt);x.restore();Relieve.pasa(this,x,w,h2,M,M.m,t);
    const s=L.meta?String(max(0,Math.ceil(L.meta-L.t))):String(L.ap);if(this.txt.textContent!==s)this.txt.textContent=s;this.txt.style.color=this.aire.style.color=M.t}
}
/* Calma: un cardumen que sigue el dedo. No se gana ni se pierde; en el camino, solo hay que reunirlo. */
class EscenaCalma extends Escena{
  constructor(M,o){super(M,o);this.L={medio:M.m};const n=this.cu||90,r=Azar(this.sem||1);this.pe=[];for(let i=0;i<n;i++)this.pe.push({x:r.n(-10,110),y:r.n(0,178),vx:r.n(-8,8),vy:r.n(-8,8),f:r()*6,c:i%7===0?C.o:i%2?C.a:C.r,s:r.n(.8,1.35)});this.aire.classList.add('bajito');this.ju=0;this.circulo();this.dice(T(this.meta?'di_calma':'di_libre'),5)}
  circulo(){this.o={x:azar.n(26,74),y:azar.n(45,133),r:17,l:0}}
  toca(e,f){if(f<0)this.ded.delete(e.pointerId);else if(f>0||this.ded.has(e.pointerId)||e.pointerType==='mouse')this.ded.set(e.pointerId,this.pos(e))}
  paso(D){this.t+=D;const P=this.pe,ce=new Map();for(const p of P){const k=(p.x/12|0)+(p.y/12|0)*40;(ce.get(k)||ce.set(k,[]).get(k)).push(p)}const l=[...this.ded.values()],g=Control.leer();if(g.mx||g.my||this.kk){this.kk=this.kk||[50,89];let x=g.mx,y=g.my;if(this.V&&this.V.ho)[x,y]=[y,-x];this.kk[0]=lim(this.kk[0]+x*60*D,0,100);this.kk[1]=lim(this.kk[1]+y*60*D,0,178);l.push(this.kk)}
    const W={tierra:[7,.6],agua:[13,1],aire:[20,1.1],espacio:[10,.5]}[this.M.m];let den=0;for(const p of P){let ax=0,ay=0,cx=0,cy=0,vx=0,vy=0,n=0;const kx=p.x/12|0,ky=p.y/12|0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const q of ce.get(kx+i+(ky+j)*40)||[]){if(q===p||n>12)continue;const dx=q.x-p.x,dy=q.y-p.y,d=dx*dx+dy*dy;if(d<150){n++;cx+=dx;cy+=dy;vx+=q.vx;vy+=q.vy;if(d<11){ax-=dx*2.6;ay-=dy*2.6}}}
      if(n){ax+=cx/n*.5+(vx/n-p.vx)*W[1];ay+=cy/n*.5+(vy/n-p.vy)*W[1]}for(const[X,Y]of l){const dx=X-p.x,dy=Y-p.y,d=hyp(dx,dy)||1;ax+=dx/d*30;ay+=dy/d*30;if(d<9){ax-=dx/d*44;ay-=dy/d*44}}
      if(p.x<8)ax+=22;if(p.x>92)ax-=22;if(p.y<10)ay+=22;if(p.y>168)ay-=22;ax+=sin(this.t*.6+p.f)*5;ay+=cos(this.t*.5+p.f*1.3)*5;p.vx+=ax*D;p.vy+=ay*D;const v=hyp(p.vx,p.vy)||1,m=W[0]*(l.length?1.9:1);if(v>m){p.vx*=m/v;p.vy*=m/v}p.x+=p.vx*D;p.y+=p.vy*D;if(this.meta&&hyp(p.x-this.o.x,p.y-this.o.y)<this.o.r)den++}
    if(l.length&&(this.no=(this.no||0)-D)<0){this.no=.9;Son.nota(notaDe(this.M.mu,l[0][0]),1.4,{tipo:'sine',v:.07,eco:.7,a:.1})}
    if(this.meta&&!this.acabo){this.o.l=lim(this.o.l+(den>=P.length*.45?D/2.6:-D/4),0,1);if(this.o.l>=1){this.ju++;Son.bien();this.ch.aro(this.o.x,this.o.y,C.o,40,1);if(this.ju>=this.meta){this.acabo=true;setTimeout(()=>Reloj.escena===this&&this.alFin(0,{}),1100)}else this.circulo()}}else if(!this.meta){S.calma+=D}}
  pinta(t){const[x,w,h2]=lienzo(this.c,1.6),M=this.M,V=this.V=Vista(w,h2,false),dt=min(.05,max(0,t-(this._t||t)));this._t=t;Ambiente.asegura(M.m);document.body.classList.toggle('claro',M.t<'#8');x.save();V.pon(x);pintaCielo(x,M,M.m,t);
    if(this.meta){const o=this.o;x.strokeStyle=M.t;x.globalAlpha=.5;x.setLineDash([2,2]);aro(x,o.x,o.y,o.r,.6);x.setLineDash([]);x.globalAlpha=1;x.strokeStyle=C.o;x.lineCap='round';if(o.l>0)aro(x,o.x,o.y,o.r,1.6,-PI/2,-PI/2+TAU*o.l)}
    else if(this.resp){const c=this.t%12,f=c<4?c/4:c<6?1:1-(c-6)/6,e=.5-cos(f*PI)/2;x.strokeStyle=M.t;x.globalAlpha=.7;aro(x,50,89,14+e*20,.9);x.globalAlpha=.12;x.fillStyle=M.t;disco(x,50,89,14+e*20);x.globalAlpha=1;const q=c<4?'inhala':c<6?'sosten':'exhala';if(this._q!==q){this._q=q;this.txt.textContent=T(q)}}
    for(const p of this.pe){const v=hyp(p.vx,p.vy)||1,c=p.vx/v,s=p.vy/v,z=p.s*1.7;x.fillStyle=p.c;if(M.m==='agua'){const q=sin(t*9+p.f)*.4;x.beginPath();x.moveTo(p.x+c*z*1.3,p.y+s*z*1.3);x.quadraticCurveTo(p.x-s*z*.8,p.y+c*z*.8,p.x-c*z,p.y-s*z);x.lineTo(p.x-c*z*1.9-s*z*(.6+q),p.y-s*z*1.9+c*z*(.6+q));x.lineTo(p.x-c*z*1.9+s*z*(.6-q),p.y-s*z*1.9-c*z*(.6-q));x.lineTo(p.x-c*z,p.y-s*z);x.quadraticCurveTo(p.x+s*z*.8,p.y-c*z*.8,p.x+c*z*1.3,p.y+s*z*1.3);x.fill()}
      else if(M.m==='aire'){const q=sin(t*7+p.f)*.7;x.strokeStyle=p.c;x.lineWidth=.75;x.beginPath();x.moveTo(p.x-s*z*1.6-c*(1+q),p.y+c*z*1.6-s*(1+q));x.quadraticCurveTo(p.x,p.y,p.x+c*.6,p.y+s*.6);x.quadraticCurveTo(p.x,p.y,p.x+s*z*1.6-c*(1+q),p.y-c*z*1.6-s*(1+q));x.stroke()}
      else if(M.m==='tierra'){x.globalAlpha=.35+.65*abs(sin(t*1.5+p.f));disco(x,p.x,p.y,z*.55);x.globalAlpha*=.25;disco(x,p.x,p.y,z*1.5);x.globalAlpha=1}else{x.strokeStyle=p.c;x.globalAlpha=.4;x.lineWidth=.6;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-c*z*3.4,p.y-s*z*3.4);x.stroke();x.globalAlpha=1;disco(x,p.x,p.y,z*.42)}}
    this.ch.pinta(x,dt);x.restore();Relieve.pasa(this,x,w,h2,M,M.m,t);if(this.meta){const s=`${this.ju} / ${this.meta}`;if(this.txt.textContent!==s)this.txt.textContent=s}this.txt.style.color=this.aire.style.color=M.t}
}
