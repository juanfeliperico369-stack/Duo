/* Relieve: toma el dibujo plano del campo y lo ilumina como papel recortado de verdad. Las piezas conservan su forma y su color; el fondo gana agua, nubes, hierba o nebulosa. */
const hex=c=>{c=c.slice(1);return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
const FSREL=GLRUIDO+`in vec2 uv;layout(location=0)out vec4 o;uniform sampler2D uT;uniform sampler2DArray uMat;uniform vec3 uA,uB,uFg,uTi,uL,uLz;uniform vec4 uVi;uniform vec2 uPx;uniform float uMe,uTm,uAs,uHo,uIn;uniform vec2 uOf;
vec2 mundo(vec2 u){vec2 p=(vec2(u.x,1.-u.y)*vec2(uAs,1.)-uVi.xy)/uVi.z;p=uHo>.5?vec2(p.y,178.-p.x):p;return uIn>.5?vec2(100.,178.)-p:p;}
vec3 base(vec2 u){return mundo(u).y<89.?uA:uB;}
float al(vec2 u){vec3 c=texture(uT,u).rgb;return smoothstep(.03,.34,distance(c,base(u)));}
vec3 li(vec3 c){return pow(c,vec3(2.2));}
float caus(vec2 p){float t=uTm*.4;vec2 i=p=mod(p,2.*PI)-250.;float c=1.;for(int n=0;n<4;n++){float q=t*(1.-3.5/float(n+1));i=p+vec2(cos(q-i.x)+sin(q+i.y),sin(q-i.y)+cos(q+i.x));c+=1./length(vec2(p.x/(sin(i.x+q)/.005),p.y/(cos(i.y+q)/.005)));}c/=4.;return pow(abs(1.17-pow(c,1.4)),8.);}
void main(){vec2 p=mundo(uv)+uOf,e=uPx*1.6;float h=al(uv);vec2 u=uv;
 /* El agua dobla el fondo, nunca las piezas */
 if(uMe==1.&&h<.5){vec2 w=vec2(vn(p*.16+uTm*.35),vn(p.yx*.16-uTm*.3))-.5;vec2 k=uv+w*.012;if(al(k)<.55){u=k;h=al(u);}}
 vec3 c=texture(uT,u).rgb,q=li(c);float fo=1.-smoothstep(.35,.7,h);
 vec2 g=vec2(al(u-vec2(e.x,0))-al(u+vec2(e.x,0)),al(u-vec2(0,e.y))-al(u+vec2(0,e.y)))+.5*vec2(al(u-vec2(e.x*2.6,0))-al(u+vec2(e.x*2.6,0)),al(u-vec2(0,e.y*2.6))-al(u+vec2(0,e.y*2.6)));
 float cp=uMe==0.?4.:uMe==1.?3.:uMe==2.?0.:1.;vec4 m=mix(texture(uMat,vec3(p*.05,0.)),texture(uMat,vec3(p*.028,cp)),fo*.6);vec2 r=(m.xy*2.-1.)*(uMe==1.?.12:.3)*mix(.4,1.,fo);
 if(uMe==1.)r+=(vec2(vn(p*.22+uTm*.5),vn(p.yx*.22-uTm*.45))-.5)*.5*fo;vec3 N=normalize(vec3(g*.75+r,1.));
 /* Sombra suave y oclusión: qué hay más alto en el camino de la luz y alrededor */
 float so=0.,oc=0.,j=h2(gl_FragCoord.xy);vec2 d=normalize(uL.xy)*vec2(1./uAs,1.);for(int i=0;i<10;i++){float t=(float(i)+j)/10.;so=max(so,(al(u+d*t*.017)-h)*(1.-t*.55));}for(int i=0;i<8;i++){float a=(float(i)+j)*2.39996;oc+=max(al(u+vec2(cos(a)/uAs,sin(a))*.009*sqrt((float(i)+.5)/8.))-h,0.);}oc=1.-oc/8.*.55;
 float nl=max(dot(N,uL),0.),ru=clamp(m.z*(uMe==1.?.45:.9),.12,1.),a=ru*ru;vec3 H=normalize(uL+vec3(0,0,1));float nh=dot(N,H),k=nh*nh*(a*a-1.)+1.,sp=a*a/(PI*k*k);
 vec3 s=q*(.34+uLz*nl*.98*(1.-so*.62))*oc*mix(1.,m.w,.35);s+=uLz*min(sp,6.)*(uMe==1.?.05:.018)*(1.-so);
 /* Ambiente de cada medio, solo donde no hay piezas */
 vec3 f=li(uFg),t=li(uTi);float osc=1.-smoothstep(.1,.45,dot(uA,vec3(.333)));
 if(uMe==1.){s+=(mix(f,vec3(.7,.95,1.),.5))*caus(p*.075)*.34*fo*uLz*mix(.5,1.,osc);s*=mix(1.,.82+.36*fbm(p*.035+uTm*.03),fo);}
 else if(uMe==2.){float T=1.;vec3 v=vec3(0);if(fo>.01)for(int i=0;i<5;i++){float z=float(i)/5.;vec3 w=vec3(p*.022*(1.+z*.35)+vec2(uTm*.025*(1.+z),0),z*1.4+uTm*.02);float n=smoothstep(.46,.78,fbm3(w));if(n<.004)continue;float l=smoothstep(.46,.78,fbm3(w+vec3(uL.xy*vec2(1,-1)*.16,.1)));v+=T*n*mix(f,vec3(1),.35)*(.22+.95*exp(-l*2.4))*uLz*.47;T*=1.-n*.47;if(T<.05)break;}s=mix(s,s*T+v,fo*.85);}
 else if(uMe==3.){float n=fbm(p*.03+fbm(p*.05+uTm*.012)*1.6),z=smoothstep(.45,.85,n);s+=(mix(f,li(vec3(.95,.45,.4)),.25)*z*1.1+li(vec3(.35,.7,.8))*smoothstep(.55,.9,fbm(p.yx*.036+9.))*.14)*fo;vec2 ce=floor(p*.9);float b=h2(ce);if(b>.985)s+=smoothstep(.3,0.,length(fract(p*.9)-.5))*(.4+2.*fract(b*771.))*(.6+.4*sin(uTm*2.+b*900.))*fo;}
 else{float b=vn(vec2(p.x*2.6+sin(p.y*.3+uTm*.6)*.5,p.y*.7));s*=1.+(b-.5)*.22*fo;s+=t*0.;}
 /* Luz volumétrica: haces que cruzan el campo desde el sol */
 vec2 y=vec2(dot(p-uOf-50.,normalize(vec2(uL.y,uL.x))),dot(p-uOf-50.,normalize(vec2(uL.x,-uL.y))));float ra=vn(vec2(y.x*.07+uTm*.03,3.))*vn(vec2(y.x*.19-uTm*.02,7.));s+=uLz*ra*ra*(uMe==3.?.05:.17)*smoothstep(-90.,90.,y.y)*mix(.35,1.,fo)*(uMe==1.?mix(f,vec3(.6,.9,1.),.6):vec3(1.,.9,.72));
 /* Las piezas de color dejan pasar la luz por los bordes y las vivas brillan */
 float mx=max(q.r,max(q.g,q.b)),mn=min(q.r,min(q.g,q.b)),sa=(mx-mn)/max(mx,.001)*step(.12,mx-mn)*(1.-fo);float bo=clamp(length(g),0.,1.);s+=q*sa*(.38+.5*bo);s+=mix(vec3(.6,.85,1.),uLz,.5)*bo*max(dot(normalize(g+1e-4),uL.xy),0.)*.14*(1.-fo);
 o=vec4(min(s,vec3(20.)),1);}`;
const Relieve={t:null,pasa(e,x,w,h2,M,medio,t,of=[0,0]){if(!Luz.lista())return;try{const gl=Luz.gl,c=e.c,R=Relieve,d=min(1,[0,.55,.75,1][Luz.nivel]),W=max(8,c.width*d|0)&~1,H=max(8,c.height*d|0)&~1,F=Luz.medida(W,H),V=e.V,q=A.calma?0:t;if(!R.t||R.v!==Luz.v||R.w!==c.width||R.h!==c.height){if(R.t&&R.v===Luz.v)gl.deleteTexture(R.t);R.t=Luz.tex(R.w=c.width,R.h=c.height,{f:gl.RGBA8});R.v=Luz.v}
    const mat=Luz.materiales();gl.bindTexture(gl.TEXTURE_2D,R.t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
    /* Día y noche: el sol da la vuelta al campo y la luz se enfría y se entibia */
    const a=.9+sin(q*TAU/200)*1.1+(e.t0=e.t0??azar()*6)*.2,n=cos(q*TAU/200+e.t0),l=[cos(a)*.62,sin(a)*.62,.62],k=hyp(...l),cl=[mez(.86,1.08,n*.5+.5),mez(.95,1,n*.5+.5),mez(1.12,.88,n*.5+.5)],rgb=c=>hex(c).map(v=>v/255);
    gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);Luz.a(F.sob,W,H);Luz.usa(Luz.prog('rel',VSP,FSREL),{uT:R.t,uMat:mat,uA:rgb(M.a),uB:rgb(M.b),uFg:rgb(M.f),uTi:rgb(M.t),uL:l.map(v=>v/k),uLz:cl,uVi:[V.ox/h2,V.oy/h2,V.s/h2,0],uAs:w/h2,uPx:[1/W,1/H],uMe:MEDIOS.indexOf(medio),uTm:q%900,uHo:V.ho?1:0,uIn:V.inv?1:0,uOf:of});Luz.tri();
    const os=M.t>'#8';Luz.revela(F,{umbral:os?.75:1.4,v:{uHay:0,uMb:[0,0],uTinta:0,uBr:os?.2:.06,uEx:os?1.5:1.62,uSa:1.22,uCo:os?1.06:1.12,uGr:A.calma?.008:.02,uTm:q%97,uG0:rgb(M.b).map(v=>v*.35),uG1:[1,1,1]}});x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(Luz.c,0,0,c.width,c.height);x.restore()}catch(z){Luz.ok=false;console.warn(z)}}};
setTimeout(function va(){try{if(!Luz.lista())return;const l=[()=>Luz.materiales(),['rel',VSP,FSREL],['rev',VSP,FSREV],['fx',VSP,FSFX],['baja',VSP,FSBAJA],['sube',VSP,FSSUBE]],q=l[va.i=(va.i||0)];if(!q)return;va.i++;Array.isArray(q)?Luz.prog(...q):q();setTimeout(va,160)}catch(e){Luz.ok=false;console.warn(e)}},1500);
