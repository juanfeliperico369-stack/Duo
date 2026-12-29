/* Dibujo: formas planas, pocas líneas y la información pegada a la nave. Todo en unidades del mundo (100 × 178). */
const colDe=(eq,par)=>{const p=PARES[par||0];return[p.a||C.a,p.r||C.r][eq]};
/* Vista: vertical (yo abajo) u horizontal (yo a la izquierda). `inv` da la vuelta para quien se conecta. */
function Vista(w,h2,inv){const ho=w>h2*1.05,s=ho?min(h2/ANCHO,w/LARGO):min(w/ANCHO,h2/LARGO),ox=ho?(w-LARGO*s)/2:(w-ANCHO*s)/2,oy=ho?(h2-ANCHO*s)/2:(h2-LARGO*s)/2,V={s,ho,inv,ox,oy,
    P(x,y){if(inv)x=100-x,y=178-y;return ho?[ox+(178-y)*s,oy+x*s]:[ox+x*s,oy+y*s]},
    D(px,py){let x,y;if(ho){x=(py-oy)/s;y=178-(px-ox)/s}else{x=(px-ox)/s;y=(py-oy)/s}return inv?[100-x,178-y]:[x,y]},
    pon(x){if(ho)x.transform(0,s,-s,0,ox+178*s,oy);else x.transform(s,0,0,s,ox,oy);if(inv)x.transform(-1,0,0,-1,100,178)}};return V}
const disco=(x,a,b,r)=>{x.beginPath();x.arc(a,b,max(.01,r),0,TAU);x.fill()},aro=(x,a,b,r,g,a0=0,a1=TAU)=>{x.lineWidth=g;x.beginPath();x.arc(a,b,max(.01,r),a0,a1);x.stroke()};
/* Fondo de cada medio: igual para los dos lados, como un reflejo en la línea del medio */
function pintaCielo(x,M,medio,t,viento=0){x.fillStyle=M.a;x.fillRect(-300,-300,700,389);x.fillStyle=M.b;x.fillRect(-300,89,700,400);x.fillStyle=x.strokeStyle=M.f;const q=A.calma?0:t;
  for(const e of[-1,1]){x.save();x.translate(50,89);x.scale(1,e);
    if(medio==='tierra'){x.globalAlpha=.42;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-200,120);for(let a=-200;a<=200;a+=8)x.lineTo(a,34+i*19+sin(a*.045+i*1.9)*(9-i)+sin(a*.017+i)*6);x.lineTo(200,160);x.fill()}}
    else if(medio==='agua'){x.globalAlpha=.55;x.lineWidth=.9;for(let i=0;i<9;i++){x.beginPath();for(let a=-200;a<=200;a+=6)x.lineTo(a,14+i*13+sin(a*.05+q*.5+i*.8)*(2.4+i*.4));x.stroke()}}
    else if(medio==='aire'){x.globalAlpha=.5;for(let i=0;i<6;i++){const X=((i*67+q*(1.5+i*.5)+viento*2)%300+300)%300-150,Y=26+i*15;for(const[a,b,r]of[[0,0,10],[11,2,7.5],[-11,3,6.5],[20,5,4]]){disco(x,X+a,Y+b,r)}}}
    else{const r=Azar(9);for(let i=0;i<46;i++){x.globalAlpha=.35+.55*abs(sin(q*.4+i*1.7));disco(x,r.n(-150,150),r.n(3,110),r.n(.25,.85))}x.globalAlpha=.5;for(let i=0;i<3;i++)aro(x,-22,70,16+i*7,.4)}
    x.restore()}
  x.globalAlpha=.55;x.setLineDash([1.2,3.4]);x.lineWidth=.45;x.beginPath();x.moveTo(-300,89);x.lineTo(400,89);x.stroke();x.setLineDash([]);x.globalAlpha=1}
/* Doce cuerpos. Todos miran hacia -y y caben en radio 1. */
function cuerpo(x,k,c,t,q=0){x.fillStyle=c;x.strokeStyle=t;x.lineWidth=.13;x.lineJoin='round';const p=(...l)=>{x.beginPath();x.moveTo(l[0],l[1]);for(let i=2;i<l.length;i+=6)x.bezierCurveTo(l[i],l[i+1],l[i+2],l[i+3],l[i+4],l[i+5]);x.closePath();x.fill();x.stroke()},d=(a,b,r,f=t)=>{x.fillStyle=f;disco(x,a,b,r)},o=(a,b,r)=>{x.beginPath();x.arc(a,b,r,0,TAU);x.fill();x.stroke()};
  switch(k){case 1:o(0,0,.92);d(0,0,.5);d(0,0,.26,c);break;
    case 2:p(0,-1.15,.5,-.5,.85,-.1,.8,.35,.7,1.05,-.7,1.05,-.8,.35,-.85,-.1,-.5,-.5,0,-1.15);d(-.25,.35,.18);break;
    case 3:p(0,-1.15,1,-.6,1,.5,0,1.05,-1,.5,-1,-.6,0,-1.15);x.beginPath();x.moveTo(0,-.7);x.lineTo(0,1.35);x.moveTo(0,.1);x.lineTo(.45,-.25);x.moveTo(0,.45);x.lineTo(-.45,.1);x.stroke();break;
    case 4:p(0,-1.05,.85,-.7,.8,.35,.18,.7,.4+q*.3,.9,.6+q*.3,1.2,.5+q*.4,1.3,.2,1.15,-.2,1.15,-.5+q*.4,1.3,-.6+q*.3,1.2,-.4+q*.3,.9,-.18,.7,-.8,.35,-.85,-.7,0,-1.05);d(.32,-.4,.13);d(-.32,-.4,.13);break;
    case 5:p(0,-1.15,.75,-.5,.7,.5,.45,.95,.2,1,-.2,1,-.45,.95,-.7,.5,-.75,-.5,0,-1.15);x.fillStyle=t;x.beginPath();x.moveTo(0,-.6);x.lineTo(.42,.4);x.lineTo(0,.4);x.fill();break;
    case 6:x.beginPath();x.rect(-.62,-.72,1.24,1.5);x.fill();x.stroke();x.beginPath();x.moveTo(-.8,-.72);x.lineTo(0,-1.2);x.lineTo(.8,-.72);x.closePath();x.fill();x.stroke();d(0,.05,.32);break;
    case 7:x.beginPath();x.arc(0,0,.98,-.5,PI+.5);x.arc(0,-.42,.86,PI-.1,.1,true);x.closePath();x.fill();x.stroke();d(0,-.35,.2,c);break;
    case 8:for(let i=0;i<6;i++){const a=i*TAU/6+q*.3;x.fillStyle=c;o(cos(a)*.62,sin(a)*.62,.36)}d(0,0,.36);break;
    case 9:p(0,-1,.75,-.95,.85,-.1,.5,.2,.3,.6,.15,1,0,1.5,-.15,1,-.3,.6,-.5,.2,-.85,-.1,-.75,-.95,0,-1);d(0,-.32,.24);break;
    case 10:x.beginPath();x.moveTo(0,-1.2);x.lineTo(.95,.9);x.lineTo(0,.45);x.lineTo(-.95,.9);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(0,-1.2);x.lineTo(0,.45);x.stroke();break;
    case 11:o(-.42,-.1,.56);x.fillStyle=t;o(.42,.1,.56);d(-.42,-.1,.2);d(.42,.1,.2,c);break;
    default:o(0,0,.92);x.fillStyle=t;x.beginPath();x.arc(0,0,.92,.12,PI+.12);x.fill();d(0,-.38,.2)}}
/* La nave lleva su propia información: luces en órbita, aire en el arco y eco en el anillo */
function pintaNave(x,n,M,par,t,yo){const c=colDe(n.eq,par),q=A.calma?0:t;x.save();x.translate(n.x,n.y);if(n.duerme){x.globalAlpha=.32;x.scale(.8,.8)}
  if(n.jefe){x.strokeStyle=c;const j=n.jefe,pa=TAU/j.pet;x.lineCap='round';for(let i=0;i<j.pet;i++)aro(x,0,0,n.rad+7,2.6,j.g+i*pa,j.g+i*pa+pa*.42);x.fillStyle=c;disco(x,0,0,n.rad);x.fillStyle=M.t;disco(x,0,0,n.rad*.72);x.fillStyle=c;const f=n.luz/n.max;x.beginPath();x.moveTo(0,0);x.arc(0,0,n.rad*.6,-PI/2,-PI/2+TAU*f);x.fill();x.fillStyle=M.t;disco(x,0,0,n.rad*.3);if(n.inv>0&&!n.duerme){x.globalAlpha=.5;x.fillStyle='#fff';disco(x,0,0,n.rad)}x.restore();return}
  const par2=n.inv>0&&!n.duerme&&!A.calma&&t*9%1<.45;x.save();x.globalAlpha*=par2?.4:1;x.scale(n.rad,n.eq?-n.rad:n.rad);x.rotate(lim((n.vx||0)*.004,-.3,.3)*(n.eq?-1:1));cuerpo(x,n.cuerpo,c,M.t,sin(q*7)*.6);x.restore();if(n.duerme){x.restore();return}
  x.strokeStyle=M.t;x.globalAlpha=.2;aro(x,0,0,n.rad+2.4,.5);x.globalAlpha=.95;x.lineCap='round';const s=n.eq?-PI/2:PI/2;x.strokeStyle=c;if(n.aire>.02)aro(x,0,0,n.rad+2.4,.95,s-PI*n.aire,s+PI*n.aire);
  if(n.eco>0){x.strokeStyle=C.o;aro(x,0,0,n.rad+4.1+(n.eco>=1?sin(q*8)*.4:0),n.eco>=1?.9:.5,-PI/2,-PI/2+TAU*n.eco)}if(n.manto){x.strokeStyle=M.t;x.setLineDash([1.5,1.5]);aro(x,0,0,n.rad+5.6,.5);x.setLineDash([])}
  for(let i=0;i<n.max;i++){const a=q*.5+i*TAU/n.max,X=cos(a)*(n.rad+7.4),Y=sin(a)*(n.rad+7.4);x.fillStyle=i<n.luz?c:M.t;x.globalAlpha=i<n.luz?1:.18;disco(x,X,Y,i<n.luz?1.05:.6);if(i<n.luz){x.strokeStyle=M.t;x.globalAlpha=.8;aro(x,X,Y,1.05,.25)}}
  if(yo){x.globalAlpha=.8;x.fillStyle=M.t;x.beginPath();const u=n.eq?-1:1;x.moveTo(-1.4,(n.rad+10.6)*u);x.lineTo(1.4,(n.rad+10.6)*u);x.lineTo(0,(n.rad+9)*u);x.fill()}x.restore()}
/* Disparos: círculo para mi lado, rombo para el otro; así se distinguen sin depender del color */
function pintaBala(x,b,M,par,an){const c=colDe(b.eq,par),v=hyp(b.vx,b.vy)||1,l=min(9,v*.07);x.strokeStyle=c;x.globalAlpha=.4;x.lineCap='round';if(an>.2){x.globalAlpha=.22;x.fillStyle=c;disco(x,b.x,b.y,b.r+an);x.globalAlpha=.4}x.lineWidth=b.r*1.3;x.beginPath();x.moveTo(b.x,b.y);x.lineTo(b.x-b.vx/v*l,b.y-b.vy/v*l);x.stroke();x.globalAlpha=1;x.fillStyle=c;x.strokeStyle=M.t;x.lineWidth=.35;x.beginPath();
  if(b.k==='luna'){const a=b.t*9||0;x.arc(b.x,b.y,b.r*1.2,a,a+PI*1.25);x.arc(b.x+cos(a)*b.r*.4,b.y+sin(a)*b.r*.4,b.r*.8,a+PI*1.25,a,true)}else if(b.eq){const r=b.r*1.25;x.moveTo(b.x,b.y-r);x.lineTo(b.x+r,b.y);x.lineTo(b.x,b.y+r);x.lineTo(b.x-r,b.y);x.closePath()}else x.arc(b.x,b.y,b.r,0,TAU);x.fill();x.stroke();if(b.k==='semilla'||b.k==='perla'){x.fillStyle=M.t;disco(x,b.x,b.y,b.r*.35)}}
function pintaPieza(x,p,M,par,t){const q=A.calma?0:t;x.save();x.translate(p.x,p.y);const co=p.eq===0||p.eq===1?colDe(p.eq,par):null;
  if(p.k==='arbol'){x.fillStyle=co||M.f;x.strokeStyle=M.t;for(let i=0;i<7;i++){const a=i*TAU/7+q*.05;x.globalAlpha=.9;disco(x,cos(a)*p.r*.62,sin(a)*p.r*.62,p.r*.45)}x.globalAlpha=1;x.fillStyle=M.t;disco(x,0,0,p.r*.34);x.globalAlpha=.6;aro(x,0,0,p.r,.4)}
  else if(p.k==='burbuja'){x.globalAlpha=p.no>0?.18:.95;x.strokeStyle=M.t;aro(x,0,0,p.r,.6);x.fillStyle=M.t;disco(x,-p.r*.35,-p.r*.35,p.r*.18);if(!(p.no>0)){x.lineWidth=.7;x.beginPath();x.moveTo(-p.r*.3,p.r*.1);x.lineTo(p.r*.3,p.r*.1);x.moveTo(0,-p.r*.2);x.lineTo(0,p.r*.4);x.stroke()}}
  else if(p.k==='nube'){x.fillStyle=M.f;x.globalAlpha=.88;for(const[a,b,r]of[[0,0,.62],[.6,.1,.42],[-.62,.12,.4],[.2,-.3,.42],[-.25,-.24,.4]])disco(x,a*p.r,b*p.r,r*p.r)}
  else if(p.k==='pozo'){x.strokeStyle=M.t;for(let i=0;i<4;i++){const f=((i/4-q*.16)%1+1)%1;x.globalAlpha=(1-f)*.55;aro(x,0,0,p.r+f*17,.4)}x.globalAlpha=1;x.fillStyle=M.t;disco(x,0,0,p.r);x.fillStyle=p.brilla>0?C.o:M.a;disco(x,0,0,p.r*.6)}
  else if(p.k==='farol'){x.strokeStyle=M.t;x.fillStyle=co||M.f;x.globalAlpha=co?1:.7;disco(x,0,0,p.r*.8);aro(x,0,0,p.r*.8,.4);x.fillStyle=M.t;if(p.eq===0)disco(x,0,0,p.r*.22);else if(p.eq===1)x.fillRect(-p.r*.32,-p.r*.1,p.r*.64,p.r*.2)}
  else if(p.k==='luz'){x.fillStyle=C.o;x.strokeStyle=M.t;const r=p.r*(1.1+sin(q*5+p.x)*.12);x.beginPath();for(let i=0;i<10;i++){const a=i*PI/5+q,z=i%2?r*.55:r*1.3;x.lineTo(cos(a)*z,sin(a)*z)}x.closePath();x.fill();x.lineWidth=.35;x.stroke()}
  if(p.brilla>0){x.globalAlpha=p.brilla;x.strokeStyle=co||M.t;aro(x,0,0,p.r+(.5-p.brilla)*10,.6)}x.restore()}
/* Emblema: dos lunas que comparten órbita */
function emblema(x,cx,cy,u,t,a=C.a,b=C.r,tin='#f6efe0',fo='#171427'){const g=A.calma?0:t*.25;x.save();x.translate(cx,cy);x.strokeStyle=tin;for(const[r,al,gr]of[[1,.9,.02],[1.12,.45,.014],[1.24,.2,.01]]){x.globalAlpha=al;aro(x,0,0,u*r,u*gr)}x.globalAlpha=1;
  for(const[q,c,e]of[[g,a,0],[g+PI,b,1]]){const X=cos(q)*u,Y=sin(q)*u,r=u*.42;x.save();x.translate(X,Y);x.rotate(q+PI/2);x.fillStyle=fo;disco(x,0,0,r*1.16);x.fillStyle=c;disco(x,0,0,r);x.fillStyle=fo;x.beginPath();x.arc(0,0,r,.0,PI);x.fill();x.fillStyle=c;disco(x,0,r*.42,r*.2);x.fillStyle=fo;disco(x,0,-r*.42,r*.2);x.strokeStyle=c;aro(x,0,0,r,r*.09);x.restore()}x.fillStyle=C.o;disco(x,0,0,u*.13);x.restore()}
