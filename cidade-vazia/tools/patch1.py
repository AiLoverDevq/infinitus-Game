import re,sys,io
R='/data/data/com.termux/files/home/cidade-vazia/'
def rd(p):return open(R+p,encoding='utf-8').read()
def wr(p,s):open(R+p,'w',encoding='utf-8').write(s)
def rep(s,a,b,n=1):
    c=s.count(a)
    assert c==n,('esperado %d, achei %d: %s'%(n,c,a[:70]))
    return s.replace(a,b)

# ---------- game-data.js ----------
s=rd('src/config/game-data.js')
i0=s.index('const WP=[');i1=s.index('const UPS=')
newWP='''const WP=[
{n:'PISTOLA',d:'Arma de serviço. Fraca, mas nunca falha. Cada tiro conta.',price:0,pel:1,spr:.014,dmg:5,rate:.4,mag:12,rel:1.05,kick:.75,push:1.3,sh:.32,fv:.15,kb:.35,snd:'pistol',mx:96,fs:.55,pw:1.6},
{n:'SMG VÓRTEX',d:'Automática, rápida e controlável',price:600,pel:1,spr:.02,dmg:8,rate:.075,mag:35,rel:1.3,kick:.35,push:.6,sh:.25,fv:.2,kb:.2,snd:'smg',mx:210,fs:.35,pw:2.5},
{n:'SHOTGUN',d:'Espalha chumbo. Devastadora de perto.',price:1600,pel:8,spr:.07,dmg:9,rate:.78,mag:6,rel:1.5,kick:2.6,push:9,sh:1,fv:1,kb:.9,snd:'sg',mx:36,fs:1,pw:5},
{n:'SUPER SHOTGUN',d:'14 projéteis. Recuo brutal',price:3600,pel:14,spr:.09,dmg:11,rate:1.05,mag:2,rel:1.6,kick:3.6,push:15,sh:1.6,fv:1.6,kb:1.4,snd:'sg2',mx:30,fs:1.7,pw:7},
{n:'RAILGUN',d:'Perfura tudo em linha',price:6500,pel:1,spr:0,dmg:150,rate:.9,mag:4,rel:1.6,kick:2.2,push:6,sh:1.1,fv:.8,kb:3,pierce:1,snd:'rail',mx:24,fs:1.2,pw:9}];
'''
s=s[:i0]+newWP+s[i1:]
s=rep(s,"portal:{x:150,y:0,z:171,snap:.5,rotX:3.11,rotY:1.61,rotZ:.01},","portal:{x:128,y:0,z:160.5,snap:.5,rotX:0,rotY:0,rotZ:0},")
s=rep(s,"purpleCore:{offsetX:-.05,offsetY:0,offsetZ:0,rotX:.01,rotY:.01,rotZ:-3.14,scale:1},","purpleCore:{offsetX:0,offsetY:0,offsetZ:0,rotX:0,rotY:0,rotZ:0,scale:1},")
s=rep(s,"store:{x0:156,offsetY:0,z0:156,vendorOffsetX:9.4,vendorOffsetZ:4,flicker:true,rotY:.01},","store:{x0:156,offsetY:0,z0:156,vendorOffsetX:9.4,vendorOffsetZ:4,flicker:true,rotY:0},")
s=rep(s,"world:{size:312,boundsMinX:120,boundsMaxX:232,boundsMinZ:120,boundsMaxZ:200,offsetY:0,fogNear:22,fogFar:92,hemiIntensity:1.35,dirIntensity:1.15}","world:{size:312,boundsMinX:120,boundsMaxX:167,boundsMinZ:136,boundsMaxZ:184,offsetY:0,fogNear:16,fogFar:78,hemiIntensity:1.1,dirIntensity:.65}")
wr('src/config/game-data.js',s)

# ---------- runtime.js ----------
s=rd('src/core/runtime.js')
s=rep(s,"cam=new THREE.PerspectiveCamera(70,1,.05,120)","cam=new THREE.PerspectiveCamera(70,1,.18,120)")
s=rep(s,"rt=new THREE.WebGLRenderTarget(RW,RH,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:true});","rt=new THREE.WebGLRenderTarget(RW,RH,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:true,depthTexture:new THREE.DepthTexture(RW,RH,THREE.UnsignedIntType)});")
s=rep(s,"step(){noise(.09,700,'lowpass',.4,150);tone('sine',85,45,.09,.3)},",
"""step(){noise(.09,700,'lowpass',.4,150);tone('sine',85,45,.09,.3)},
pistol(){noise(.1,3200,'lowpass',.8,320);tone('square',320,70,.09,.32);tone('sine',130,40,.16,.6);noise(.04,7000,'highpass',.4,2500)},
shove(){noise(.14,900,'lowpass',.9,140);tone('sine',120,45,.16,.8);tone('triangle',260,90,.08,.25)},
warp(){tone('sawtooth',60,900,1.6,.18);tone('sine',90,1400,1.8,.22);noise(1.5,300,'highpass',.2,6000)},
pickup(){tone('triangle',660,990,.08,.22);tone('triangle',990,1480,.12,.2,.06)},
boss(){tone('sawtooth',70,32,1.4,.5);tone('sine',46,24,1.6,1.2);noise(1.0,600,'lowpass',.5,80)},
thump(){tone('sine',62,34,.28,.9)},""")
# ambiente com 3 modos (0 dungeon, 1 oficina, 2 refúgio)
a=s.index('function ambient(mode){');b=s.index('function pauseAudio')
newAmb='''function ambient(mode){if(!AC||audioPaused||mode==ambMode)return;ambMode=mode;if(amb){amb.dead=1;amb.g.gain.linearRampToValueAtTime(0,AC.currentTime+.8);const o=amb;setTimeout(()=>o.n.forEach(a=>{try{a.stop()}catch(e){}}),900)}
const g=AC.createGain();g.gain.value=0;g.connect(mg);g.gain.linearRampToValueAtTime(mode==1?.2:mode==2?.16:.12,AC.currentTime+2);const A=amb={g,n:[],dead:0};
const fr=mode==1?[60,120,180.3,240.5]:mode==2?[55,82.4,110,165]:[41.2,43.1,61.7,82.6];
fr.forEach((f,i)=>{const o=AC.createOscillator(),og=AC.createGain(),lf=AC.createBiquadFilter();o.type=mode==1?'sawtooth':'sine';o.frequency.value=f;o.detune.value=(i-1.5)*8;og.gain.value=mode==1?.05/(i+1):mode==2?.12/(i+1):.25;lf.type='lowpass';lf.frequency.value=mode==1?900:mode==2?500:300;o.connect(lf);lf.connect(og);og.connect(g);o.start();A.n.push(o)});
const w=AC.createBufferSource();w.buffer=nb;w.loop=true;const wf=AC.createBiquadFilter();wf.type='bandpass';wf.frequency.value=mode==1?300:mode==2?420:220;const wg=AC.createGain();wg.gain.value=mode==1?.1:mode==2?.11:.16;w.connect(wf);wf.connect(wg);wg.connect(g);w.start();A.n.push(w);
(function ev(){if(A.dead)return;if(mode==1){const p=[0,3,5,7,10,12,15][rnd()*7|0],f=196*2**(p/12);tone('sine',f,f,3,.07)}else if(mode==2){const r=rnd();if(r<.4){const f=3800+rnd()*500;for(let k=0;k<3;k++)tone('sine',f,f*1.02,.05,.014,k*.09)}else if(r<.7){const p=[0,2,4,7,9][rnd()*5|0],f=330*2**(p/12);tone('sine',f,f,2.4,.03)}else noise(1.4,700,'lowpass',.05,200)}else{const r=rnd();if(r<.3)tone('sine',420,640,4,.025);else if(r<.6)tone('sine',70+rnd()*30,30,1.5,.35);else noise(.8,500,'lowpass',.15,100)}setTimeout(ev,mode==1?1800+rnd()*3000:mode==2?2200+rnd()*3500:3000+rnd()*6000)})()}

'''
s=s[:a]+newAmb+s[b:]
wr('src/core/runtime.js',s)

# ---------- weapons.js: pistola ----------
s=rd('src/weapons/weapons.js')
pist='''function mkPistol(){const g=new THREE.Group(),slide=new THREE.Group();g.add(slide);
B(g,.046,.05,.27,BLUED,0,-.012,-.1);B(g,.05,.012,.2,STEEL,0,-.042,-.08);B(g,.044,.12,.07,RUBBER,0,-.08,.03,.28);B(g,.05,.022,.075,STEEL,0,-.142,.055,.28);
B(g,.02,.02,.1,BLUED,0,-.045,-.04);B(g,.005,.04,.005,STEEL,0,-.052,-.005);B(g,.008,.012,.02,DARK,0,.018,.045);
B(slide,.052,.052,.28,STEEL,0,.024,-.12);B(slide,.054,.012,.28,BLUED,0,.052,-.12);for(let i=0;i<5;i++)B(slide,.056,.04,.004,DARK,0,.024,.0-i*.014);
B(slide,.008,.014,.012,DARK,0,.064,-.255);B(slide,.016,.014,.012,DARK,0,.064,.01);C(slide,.011,.05,DARK,0,.024,-.27);B(slide,.004,.03,.09,DARK,.027,.022,-.1);
hand(g,0,-.095,.04,.2);hand(g,-.05,-.1,-.03,.62);g.userData={slide,mz:new THREE.Vector3(0,.026,-.3)};return g}
'''
s=rep(s,'function mkShotgun(){',pist+'function mkShotgun(){')
s=rep(s,'const VM=[mkShotgun(),mkSMG(),mkSSG(),mkRail()];','const VM=[mkPistol(),mkSMG(),mkShotgun(),mkSSG(),mkRail()];')
wr('src/weapons/weapons.js',s)
print('patch1 ok')
