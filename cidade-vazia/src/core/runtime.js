const $=id=>document.getElementById(id),rnd=Math.random,PI=Math.PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
/* ================= RENDER (estilo PS1: baixa resolução + snap de vértices + dither 15-bit) ================= */
const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:location.search.includes('dev=1')});
R.autoClear=false;R.outputEncoding=THREE.sRGBEncoding;R.setPixelRatio(1);R.setClearColor(0x2a1c30);
const SNAPU={value:new THREE.Vector2(160,120)};
const SNAP=s=>{s.uniforms.uRes=SNAPU;s.vertexShader='uniform vec2 uRes;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ngl_Position.xy=floor(gl_Position.xy/gl_Position.w*uRes+.5)/uRes*gl_Position.w;')};
const P1=m=>{m.onBeforeCompile=SNAP;return m};
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(70,1,.18,120);cam.rotation.order='YXZ';scene.add(cam);
const vS=new THREE.Scene(),vC=new THREE.PerspectiveCamera(52,1,.01,5);
let rt,RW,RH;const postU={t:{value:null},res:{value:new THREE.Vector2()},hurt:{value:0}};
function resize(){RH=window.PERF_RH||240;RW=Math.round(RH*innerWidth/innerHeight);R.setSize(innerWidth,innerHeight,false);if(rt)rt.dispose();rt=new THREE.WebGLRenderTarget(RW,RH,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:true,depthTexture:new THREE.DepthTexture(RW,RH,THREE.UnsignedIntType)});rt.texture.encoding=THREE.sRGBEncoding;postU.t.value=rt.texture;postU.res.value.set(RW,RH);SNAPU.value.set(RW/2,RH/2);cam.aspect=vC.aspect=RW/RH;cam.updateProjectionMatrix();vC.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
const postS=new THREE.Scene(),postC=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
postS.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:postU,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`uniform sampler2D t;uniform vec2 res;uniform float hurt;varying vec2 v;
void main(){vec3 c=texture2D(t,v).rgb;vec2 p=floor(v*res);float i=mod(p.x,2.)+2.*mod(p.y,2.);float th=i<.5?0.:i<1.5?.5:i<2.5?.75:.25;
c=floor(c*31.+th)/31.;c=(c-.5)*1.1+.5;float d=distance(v,vec2(.5));c*=1.-d*d*.85;c=mix(c,vec3(c.r*1.4+.2,c.g*.35,c.b*.35),hurt*.65);gl_FragColor=vec4(c,1.);}`})));
/* luzes */
scene.fog=new THREE.Fog(0x25282b,5,36);
const HL=new THREE.HemisphereLight(0x8e8ac0,0x3a2e34,1.05),DL=new THREE.DirectionalLight(0xa6b4ff,.75);DL.position.set(.4,1,.3);
const PL=new THREE.PointLight(0xffd8a8,.8,13,1.4),SL=new THREE.PointLight(0xffe7a0,0,18,1.2),XL=new THREE.PointLight(0xff8830,0,22,1.5);
scene.add(HL,DL,SL,XL);cam.add(PL);
/* céu 3D */
const sky=new THREE.Mesh((()=>{const g=new THREE.SphereGeometry(80,12,8),p=g.attributes.position,c=[];for(let i=0;i<p.count;i++){const y=p.getY(i)/80,t=clamp(y*1.6,0,1),k=y<0?0:1;c.push(lerp(.45,.05,t)*k+.16*(1-k),lerp(.28,.04,t)*k+.11*(1-k),lerp(.33,.14,t)*k+.19*(1-k))}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g})(),new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false}));sky.renderOrder=-2;scene.add(sky);
const moon=new THREE.Mesh(new THREE.IcosahedronGeometry(4,1),new THREE.MeshBasicMaterial({color:0xe8ecff,fog:false}));moon.position.set(-40,48,-50);sky.add(moon);
/* ================= texturas (baixa resolução, filtro nearest) ================= */
function ctex(w,h,f,rx=1,ry=1,clamp_=0){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=clamp_?THREE.ClampToEdgeWrapping:THREE.RepeatWrapping;t.repeat.set(rx,ry);t.encoding=THREE.sRGBEncoding;t.magFilter=THREE.NearestFilter;t.minFilter=clamp_?THREE.NearestFilter:THREE.NearestMipmapLinearFilter;t.generateMipmaps=!clamp_;return t}
const speck=(x,w,h,n,a)=>{for(let i=0;i<n;i++){const v=rnd()*255|0;x.fillStyle=`rgba(${v},${v},${v},${a})`;x.fillRect(rnd()*w|0,rnd()*h|0,1,1)}};
const facT=ctex(64,64,x=>{x.fillStyle='#bdb8ae';x.fillRect(0,0,64,64);for(let r=0;r<4;r++)for(let c=0;c<4;c++){x.fillStyle='#161c2a';x.fillRect(c*16+3,r*16+3,10,11);x.fillStyle='#4a566e';x.fillRect(c*16+3,r*16+3,10,2)}speck(x,64,64,300,.2)});
const litT=ctex(64,64,x=>{x.fillStyle='#000';x.fillRect(0,0,64,64);for(let r=0;r<4;r++)for(let c=0;c<4;c++)if(rnd()<.3){x.fillStyle=['#ffd080','#ffe9a0','#9fd0ff','#ff9a70'][rnd()*4|0];x.fillRect(c*16+4,r*16+4,8,9)}});
const roadT=ctex(64,64,x=>{x.fillStyle='#2c2c30';x.fillRect(0,0,64,64);speck(x,64,64,900,.35)});
const concT=ctex(64,64,x=>{x.fillStyle='#8a8884';x.fillRect(0,0,64,64);speck(x,64,64,700,.3);x.strokeStyle='#55534f';x.strokeRect(0,0,64,64)});
const paperT=ctex(64,64,x=>{x.fillStyle='#d8c66c';x.fillRect(0,0,64,64);for(let i=0;i<64;i+=8){x.fillStyle='rgba(120,100,30,.22)';x.fillRect(i,0,3,64)}speck(x,64,64,300,.12);x.fillStyle='rgba(60,45,10,.5)';x.fillRect(0,54,64,10)});
const carpT=ctex(32,32,x=>{x.fillStyle='#8a7436';x.fillRect(0,0,32,32);speck(x,32,32,300,.3)});
const woodT=ctex(64,64,x=>{x.fillStyle='#6b4423';x.fillRect(0,0,64,64);for(let i=0;i<34;i++){x.strokeStyle=`rgba(${rnd()<.5?'30,15,5':'150,100,55'},.35)`;x.lineWidth=1;x.beginPath();const y=rnd()*64;x.moveTo(0,y);x.lineTo(64,y+rnd()*4-2);x.stroke()}});
const SIGNS=['ESPAÇO VAZIO','PIZZA','BAR','24H','FARMÁCIA','CAFÉ','VIDEO','BANCO','HOTEL','ARMAS','BURGER','MERCADO','CLUBE','TATTOO','NOODLES','FLORES'];
const signT=ctex(512,512,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);SIGNS.forEach((s,i)=>{const cx=i%4*128,cy=(i>>2)*64,hue=i?(i*47)%360:48;x.fillStyle=`hsl(${hue},70%,${i?22:14}%)`;x.fillRect(cx+2,cy+2,124,60);x.strokeStyle=`hsl(${hue},100%,65%)`;x.lineWidth=3;x.strokeRect(cx+5,cy+5,118,54);x.fillStyle=`hsl(${hue},100%,${i?72:75}%)`;x.font='bold '+(s.length>8?15:22)+'px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(s,cx+64,cy+33)})},1,1,1);
/* ================= áudio ================= */
let AC,mg,nb,amb=null,ambMode=-1,audioPaused=false;
function ainit(){if(AC)return;AC=new(window.AudioContext||window.webkitAudioContext)();mg=AC.createGain();mg.gain.value=.85;const k=AC.createDynamicsCompressor();mg.connect(k);k.connect(AC.destination);const n=AC.sampleRate*2;nb=AC.createBuffer(1,n,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<n;i++)d[i]=rnd()*2-1}
function noise(dur,f,type,vol,fe,w=0){if(!AC||audioPaused)return;const t=AC.currentTime+w,s=AC.createBufferSource();s.buffer=nb;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,t);fl.frequency.exponentialRampToValueAtTime(Math.max(30,fe),t+dur);const g=AC.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl);fl.connect(g);g.connect(mg);s.start(t,rnd());s.stop(t+dur)}
function tone(ty,f1,f2,dur,vol,w=0){if(!AC||audioPaused)return;const t=AC.currentTime+w,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(mg);o.start(t);o.stop(t+dur)}
const SFX={
sg(){noise(.55,3500,'lowpass',1.6,150);tone('sine',150,26,.5,1.8);noise(.07,7000,'highpass',.9,3000);tone('sawtooth',95,35,.25,.5);noise(.07,1800,'bandpass',.5,900,.3)},
sg2(){SFX.sg();noise(.7,2500,'lowpass',1.6,120,.02);tone('sine',110,20,.7,2.2)},
smg(){noise(.07,4500,'lowpass',.6,400);tone('square',220,60,.06,.25)},
rail(){tone('sawtooth',2200,50,.7,.5);noise(.5,9000,'highpass',.5,400);tone('sine',90,25,.5,1.4)},
rl(){noise(.05,2000,'bandpass',.4,900);noise(.05,1500,'bandpass',.4,800,.35)},click(){tone('square',900,500,.04,.15)},
coin(){tone('triangle',988,988,.09,.3);tone('triangle',1319,1319,.16,.3,.07)},
hurt(){tone('sawtooth',170,45,.35,.7);noise(.25,900,'lowpass',.8,150)},
gib(){noise(.3,1400,'lowpass',1.3,180);tone('sine',100,35,.25,1);noise(.12,3000,'bandpass',.6,700)},
glass(){noise(.45,9000,'highpass',.8,2500);tone('triangle',2600,1500,.1,.15);tone('triangle',3400,2000,.1,.12,.06)},
crash(){noise(.35,1600,'lowpass',1.1,200);tone('square',180,50,.25,.4)},
boom(){noise(1.3,1400,'lowpass',2.2,60);tone('sine',70,16,1.1,2.6)},
step(){noise(.09,700,'lowpass',.4,150);tone('sine',85,45,.09,.3)},
pistol(){noise(.1,3200,'lowpass',.8,320);tone('square',320,70,.09,.32);tone('sine',130,40,.16,.6);noise(.04,7000,'highpass',.4,2500)},
shove(){noise(.14,900,'lowpass',.9,140);tone('sine',120,45,.16,.8);tone('triangle',260,90,.08,.25)},
warp(){tone('sawtooth',60,900,1.6,.18);tone('sine',90,1400,1.8,.22);noise(1.5,300,'highpass',.2,6000)},
pickup(){tone('triangle',660,990,.08,.22);tone('triangle',990,1480,.12,.2,.06)},
boss(){tone('sawtooth',70,32,1.4,.5);tone('sine',46,24,1.6,1.2);noise(1.0,600,'lowpass',.5,80)},
thump(){tone('sine',62,34,.28,.9)},
growl(){tone('sawtooth',90,50,.6,.12);noise(.5,500,'bandpass',.1,200)},
buy(){SFX.coin()},no(){tone('square',130,90,.2,.3)}};
const sfx=n=>SFX[n]&&SFX[n]();
function ambient(mode){if(!AC||audioPaused||mode==ambMode)return;ambMode=mode;if(amb){amb.dead=1;amb.g.gain.linearRampToValueAtTime(0,AC.currentTime+.8);const o=amb;setTimeout(()=>o.n.forEach(a=>{try{a.stop()}catch(e){}}),900)}
const g=AC.createGain();g.gain.value=0;g.connect(mg);g.gain.linearRampToValueAtTime(mode==1?.2:mode==2?.16:.12,AC.currentTime+2);const A=amb={g,n:[],dead:0};
const fr=mode==1?[60,120,180.3,240.5]:mode==2?[55,82.4,110,165]:[41.2,43.1,61.7,82.6];
fr.forEach((f,i)=>{const o=AC.createOscillator(),og=AC.createGain(),lf=AC.createBiquadFilter();o.type=mode==1?'sawtooth':'sine';o.frequency.value=f;o.detune.value=(i-1.5)*8;og.gain.value=mode==1?.05/(i+1):mode==2?.12/(i+1):.25;lf.type='lowpass';lf.frequency.value=mode==1?900:mode==2?500:300;o.connect(lf);lf.connect(og);og.connect(g);o.start();A.n.push(o)});
const w=AC.createBufferSource();w.buffer=nb;w.loop=true;const wf=AC.createBiquadFilter();wf.type='bandpass';wf.frequency.value=mode==1?300:mode==2?420:220;const wg=AC.createGain();wg.gain.value=mode==1?.1:mode==2?.11:.16;w.connect(wf);wf.connect(wg);wg.connect(g);w.start();A.n.push(w);
(function ev(){if(A.dead)return;if(mode==1){const p=[0,3,5,7,10,12,15][rnd()*7|0],f=196*2**(p/12);tone('sine',f,f,3,.07)}else if(mode==2){const r=rnd();if(r<.4){const f=3800+rnd()*500;for(let k=0;k<3;k++)tone('sine',f,f*1.02,.05,.014,k*.09)}else if(r<.7){const p=[0,2,4,7,9][rnd()*5|0],f=330*2**(p/12);tone('sine',f,f,2.4,.03)}else noise(1.4,700,'lowpass',.05,200)}else{const r=rnd();if(r<.3)tone('sine',420,640,4,.025);else if(r<.6)tone('sine',70+rnd()*30,30,1.5,.35);else noise(.8,500,'lowpass',.15,100)}setTimeout(ev,mode==1?1800+rnd()*3000:mode==2?2200+rnd()*3500:3000+rnd()*6000)})()}

function pauseAudio(){audioPaused=true;if(amb){const old=amb;old.dead=1;try{old.g.gain.cancelScheduledValues(AC.currentTime);old.g.gain.setValueAtTime(0,AC.currentTime)}catch(e){}old.n.forEach(o=>{try{o.stop()}catch(e){}});amb=null;}ambMode=-1;if(AC&&AC.state==='running')AC.suspend().catch(()=>{});}
function resumeAudio(){if(!AC)return;audioPaused=false;if(AC.state==='suspended')AC.resume().catch(()=>{});}
window.pauseAudio=pauseAudio;window.resumeAudio=resumeAudio;
// Interrompe o áudio ao trocar de aplicativo/aba ou sair da página.
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseAudio();else if(typeof S!=='undefined'&&S==='play')resumeAudio();});
window.addEventListener('pagehide',pauseAudio);
window.addEventListener('pageshow',()=>{if(!document.hidden&&typeof S!=='undefined'&&S==='play')resumeAudio();});
