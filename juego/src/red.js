/* Red local sin servidor: los dos equipos se hablan de forma directa (WebRTC). El código de conexión se pasa a mano,
   por mensaje o en voz alta de copiar y pegar. Quien invita lleva la partida; quien entra solo manda su dedo. */
const Red={pc:null,ca:null,i:null,quieto:false,al:null,
  hay:()=>typeof RTCPeerConnection!=='undefined',
  nueva(){Red.cierra();const p=Red.pc=new RTCPeerConnection({iceServers:[]});p.onconnectionstatechange=()=>{if(/failed|closed/.test(p.connectionState)||p.connectionState==='disconnected')setTimeout(()=>{if(Red.pc===p&&/failed|closed|disconnected/.test(p.connectionState))Red.cae()},2500)};return p},
  usa(c){Red.ca=c;c.onopen=()=>Red.abre&&Red.abre();c.onclose=()=>Red.cae();c.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(_){return}if(typeof e.data==='string'&&e.data.length<60000)Red.recibe(m)}},
  manda(m){const c=Red.ca;if(c&&c.readyState==='open'&&(c.bufferedAmount<60000||!m.s))try{c.send(JSON.stringify(m))}catch(e){}},
  /* Todo lo que llega se revisa: números en su rango o se descarta */
  recibe(m){if(!m||typeof m!=='object')return;if(Array.isArray(m.i)&&m.i.length===3&&m.i.every(Number.isFinite))Red.i=[lim(m.i[0],0,100),lim(m.i[1],0,178),m.i[2]?1:0];if('p'in m)Red.quieto=!!m.p;if(m.s&&Red.al&&Array.isArray(m.s.n)&&Array.isArray(m.s.b)&&m.s.b.length<220&&Array.isArray(m.s.o)&&Array.isArray(m.s.e)&&MEDIOS.includes(m.s.m))Red.al.revela(m.s);if(m.hola)Red.hola&&Red.hola(m.hola);if(m.va)Red.va&&Red.va(m.va)},
  cae(){if(!Red.pc)return;Red.cierra();if(Reloj.escena&&Reloj.escena.enRed&&!Reloj.escena.ido){Reloj.escena.ido=true;dialogo(T('red'),T('seFue')).then(()=>inicio())}},
  cierra(){const p=Red.pc,c=Red.ca;Red.pc=Red.ca=Red.i=Red.al=null;Red.quieto=false;try{c&&c.close();p&&p.close()}catch(e){}},
  /* Código corto: solo lo indispensable de la descripción de sesión */
  async codigo(p){await new Promise(ok=>{if(p.iceGatheringState==='complete')return ok();p.addEventListener('icegatheringstatechange',()=>p.iceGatheringState==='complete'&&ok());setTimeout(ok,2500)});const s=p.localDescription.sdp,f=r=>(s.match(r)||[])[1]||'';const cs=[...s.matchAll(/a=candidate:\S+ 1 udp (\d+) (\S+) (\d+) typ host/gi)].slice(0,3).map(m=>m[2]+','+m[3]);
    const fp=f(/a=fingerprint:sha-256 (\S+)/i).replace(/:/g,''),b=btoa(String.fromCharCode(...fp.match(/../g).map(x=>parseInt(x,16))));return'DUO'+btoa([p.localDescription.type==='offer'?'o':'a',f(/a=ice-ufrag:(\S+)/),f(/a=ice-pwd:(\S+)/),b,cs.join(';')].join('|')).replace(/=+$/,'')},
  lee(t){t=t.replace(/\s+/g,'');if(!/^DUO[\w+/]{60,900}$/.test(t))throw Error('código');const[ty,u,w,b,c]=atob(t.slice(3)).split('|');if(!/^[oa]$/.test(ty)||!/^[\w+/]{4,32}$/.test(u)||!/^[\w+/]{20,64}$/.test(w)||!c)throw Error('código');const fp=[...atob(b)].map(x=>x.charCodeAt(0).toString(16).padStart(2,'0').toUpperCase());if(fp.length!==32)throw Error('código');
    const can=c.split(';').map((q,i)=>{const[ip,pu]=q.split(',');if(!/^[\w.:-]{3,80}$/.test(ip)||!(+pu>0&&+pu<65536))throw Error('código');return`a=candidate:${i+1} 1 udp ${2113937151-i} ${ip} ${+pu} typ host\r\n`}).join('');
    return{type:ty==='o'?'offer':'answer',sdp:`v=0\r\no=- 1 2 IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\na=group:BUNDLE 0\r\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\r\nc=IN IP4 0.0.0.0\r\n${can}a=ice-ufrag:${u}\r\na=ice-pwd:${w}\r\na=fingerprint:sha-256 ${fp.join(':')}\r\na=setup:${ty==='o'?'actpass':'active'}\r\na=mid:0\r\na=sctp-port:5000\r\na=max-message-size:262144\r\n`}},
  async invita(){const p=Red.nueva();Red.usa(p.createDataChannel('duo'));await p.setLocalDescription(await p.createOffer());return Red.codigo(p)},
  async responde(t){const o=Red.lee(t);if(o.type!=='offer')throw Error('código');const p=Red.nueva();p.ondatachannel=e=>Red.usa(e.channel);await p.setRemoteDescription(o);await p.setLocalDescription(await p.createAnswer());return Red.codigo(p)},
  async acepta(t){const o=Red.lee(t);if(o.type!=='answer')throw Error('código');await Red.pc.setRemoteDescription(o)}
};
