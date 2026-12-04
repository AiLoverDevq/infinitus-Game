/* ================= update ================= */
function eject(){const m=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(.011,.011,.05,6),mat(0xcc2222,0,.5));c.rotation.x=PI/2;m.add(c);m.position.set(.22,-.12,-.4);vS.add(m);shells.push({m,vx:.9+rnd()*.5,vy:1.3+rnd()*.5,vz:.5+rnd()*.5,l:1})}
function update(dt){if(S==='cutscene')return;T+=dt;const w=WP[P.w];P.cd-=dt;P.st+=dt;
if(P.rl>0){P.rl-=dt;if(P.rl<=0){const n=Math.min(w.mag-w.m,w.r);w.m+=n;w.r-=n;hud()}}
P.pv+=(-P.rp*60-P.pv*9)*dt;P.rp+=P.pv*dt;P.rp=clamp(P.rp,-.2,.55);
const ex=Math.exp;P.shake*=ex(-9*dt);P.fov*=ex(-8*dt);P.wk*=ex(-9*dt);P.flash=Math.max(0,P.flash-dt*14);P.hurt*=ex(-3*dt);P.blood*=ex(-1.2*dt);P.hm-=dt;P.beam*=ex(-12*dt);P.sw=Math.max(0,P.sw-dt*4);P.sk*=ex(-12*dt);
let mx=0,my=0;if(!shopOpen&&S!='dead'){mx=jx+(key.KeyD?1:0)-(key.KeyA?1:0);my=-jy+(key.KeyW?1:0)-(key.KeyS?1:0);if(key.ArrowLeft)P.a-=2.5*dt;if(key.ArrowRight)P.a+=2.5*dt}
let ml=Math.min(1,Math.hypot(mx,my));if(ml>1){mx/=ml;my/=ml}
const pk=updateParkour(dt,mx,my);mx=pk.mx;my=pk.my;ml=mlNow;const sprint=pk.sprint;P.run=lerp(P.run||0,sprint?1:0,Math.min(1,dt*8));const sp=pk.speed,c=Math.cos(P.a),s=Math.sin(P.a);
mv(P,((c*my-s*mx)*sp+P.kx)*dt,((s*my+c*mx)*sp+P.ky)*dt,.35);P.kx*=ex(-7*dt);P.ky*=ex(-7*dt);
P.gy=lerp(P.gy,gY(P.x,P.y),Math.min(1,dt*14));
/* balanço de câmera */
P.ba=lerp(P.ba,ml*(1+.22*P.run),Math.min(1,dt*7));P.bp+=dt*((7.6+2.6*P.run)*P.ba);if(hasBloodAt(P.x,P.y))P.bloodFoot=Math.max(P.bloodFoot||0,6);if(Math.floor(P.bp/PI)!=P.sf){P.sf=Math.floor(P.bp/PI);if(P.ba>.35){sfx('step');P.sk=-.035*P.ba;if((P.bloodFoot||0)>0){const side=(P.sf%2?1:-1)*.14;decal(P.x-s*side,P.y+c*side,.18+rnd()*.08,BCOL[rnd()*4|0],0);P.bloodFoot--}}}
P.yv=lerp(P.yv,P.ly/Math.max(dt,.001),Math.min(1,dt*10));P.ly=0;
if(FH&&!shopOpen)fire();
if(S=='play'&&worldLevel==='lower'){fdT-=dt;if(fdT<=0){fdT=.35;const fc=(P.y|0)*N+(P.x|0);if(fc!==update._fc){update._fc=fc;flow(P.x,P.y)}} /* PERF: só recalcula se mudou de célula */
spawnT-=dt;const maxActive=Math.min(6,2+Math.floor(round*.8));if(wave>0&&mons.length<maxActive&&spawnT<=0){spawnT=Math.max(.1,.3-round*.025)+rnd()*.15;spawnTry()}
for(const m of mons){m.fl2-=dt;if(m.fl2<=0&&m.fl2>-1){m.fl2=-2;m.mats.forEach(x=>x.emissive.setHex(0))}m.cd-=dt;const dx=P.x-m.x,dy=P.y-m.y,d=Math.hypot(dx,dy)||.001;let tx=dx/d,ty=dy/d;
m.rayT=(m.rayT||0)-dt;if(m.rayT<=0){m.rayT=.12+rnd()*.06;m.rayBlocked=ray(m.x,m.y,tx,ty)<d-.35}
if(d>1.6&&(m.rayBlocked||m.stuck>.2)){const cx=m.x|0,cy=m.y|0,c0=cy*N+cx;let b=FD[c0],bx=0,by=0;if(cx>0&&!map[c0-1]&&FD[c0-1]<b){b=FD[c0-1];bx=-1;by=0}if(cx<N-1&&!map[c0+1]&&FD[c0+1]<b){b=FD[c0+1];bx=1;by=0}if(cy>0&&!map[c0-N]&&FD[c0-N]<b){b=FD[c0-N];bx=0;by=-1}if(cy<N-1&&!map[c0+N]&&FD[c0+N]<b){b=FD[c0+N];bx=0;by=1}
if(b<9999){tx=cx+.5+bx-m.x;ty=cy+.5+by-m.y;const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l}}
const closing=wave+mons.length<=3,spd=m.sp*(m.legs==0?1:m.legs==1?.52:.3)*(1+(m.lunge>0?m.lunge*.5:0))*(closing?1.08:1)*(d>11?1.1:1)*(m.stag>0?.5:1)*MON_PACE(),oxm=m.x,oym=m.y;mv(m,(tx*spd+m.kx)*dt,(ty*spd+m.ky)*dt,m.r*.72);m.kx*=ex(-8*dt);m.ky*=ex(-8*dt);m.lunge=Math.max(0,(m.lunge||0)-dt*2.4);if(d<5.2&&d>1.1&&m.cd<=.15&&m.legs<2&&(m.lunge||0)<=.05)m.lunge=1;m.aiT+=dt;m.aiDist+=Math.hypot(m.x-oxm,m.y-oym);m.teleportCooldown=Math.max(0,(m.teleportCooldown||0)-dt);const tooFar=d>(closing?12:15.5);m.farT=tooFar?(m.farT||0)+dt:Math.max(0,(m.farT||0)-dt*2);if(m.aiT>=.35){const minMove=m.stuck>.45?.15:.09;m.stuck=m.aiDist<minMove&&d>1.5?m.stuck+m.aiT:0;m.aiT=0;m.aiDist=0;}if(m.teleportCooldown<=0&&(m.stuck>(closing?.55:.8)||m.farT>(closing?.75:1.15)))teleportMonNear(m,tooFar||sprint);
if(d<m.r+.7&&m.cd<=0&&m.legs<2||d<m.r+.9&&m.cd<=0){hurtP(m.dm);m.cd=.8;m.lunge=0}
m.ph+=dt*(3.6+spd*1.9);animMon(m);animGore(m,dt);m.g.position.set(m.x,gY(m.x,m.y),m.y);m.g.rotation.y=Math.atan2(dx,dy)}
for(let i=0;i<mons.length;i++)for(let j=i+1;j<mons.length;j++){const a=mons[i],b=mons[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),o=a.r+b.r-d;if(o>0&&d>.001){const px=dx/d*o*.5,py=dy/d*o*.5;mv(a,-px,-py,a.r*.8);mv(b,px,py,b.r*.8)}}
if(wave<=0&&!mons.length&&!next&&!wakeSequenceStarted&&S=='play'){const b=60+round*20;gain(b);P.hp=Math.min(P.mhp,P.hp+20);hud();const goWake=round%3===0;openReward(()=>{if(goWake)beginWakeCutscene();else{next=2.2;banner('PREPARE-SE')}})}
if(next>0){next-=dt;if(next<=0){next=0;startRound()}}}
propT-=dt;if(propT<=0){propT=.5;if(worldLevel==='lower')actProps();const ins=inStore(P.x,P.y);ambient(ins?1:0);const canFlick=BUILD_MAP.store.flicker!==false;SL.intensity=ins?(canFlick?1.5*flick:1.5):.0;if(ins&&canFlick&&rnd()<.1)flick=.5}flick=Math.min(1,flick+dt*4);
if(ven&&worldLevel==='upper'){const dv=Math.hypot(ven.x-P.x,ven.z-P.y),u=ven.g.userData;ven.g.position.y=GH+.1+Math.sin(T*1.6)*.05;ven.g.rotation.y=lerp(ven.g.rotation.y,Math.atan2(P.x-ven.x,P.y-ven.z),Math.min(1,dt*3));
u.head.rotation.z=Math.sin(T*.8)*.15;u.head.rotation.x=Math.sin(T*.6)*.06;u.uaR.rotation.x=-1.2+Math.sin(T*1.5)*.15;u.elR.rotation.x=-.4;u.hdR.rotation.x=-.5;u.uaL.rotation.z=.15;u.elL.rotation.x=-.3;u.case_.rotation.z=Math.sin(T)*.06;u.tails.forEach((t,i)=>t.rotation.x=.1+Math.sin(T*1.8+i)*.12);u.tor.rotation.z=Math.sin(T*.7)*.03;
$('be').style.display=dv<3.8&&!shopOpen&&S=='play'?'block':'none';if(talkOpen){u.head.rotation.x=-.16+Math.sin(T*4)*.035;u.head.rotation.z=Math.sin(T*2.4)*.06;u.uaL.rotation.x=-.45+Math.sin(T*3)*.12;u.elL.rotation.x=-.6;}}
if(portalObj&&worldLevel==='upper'){
 const pcCfg=(typeof BUILD_MAP!=='undefined'&&BUILD_MAP.purpleCore)||{};
 const pCfg=(typeof BUILD_MAP!=='undefined'&&BUILD_MAP.portal)||{};
 if(portalObj.userData.rootGroup){
  portalObj.userData.rootGroup.position.y=2.65+(pCfg.y||0);
  portalObj.userData.rootGroup.rotation.set(pCfg.rotX||0,-PI/2+(pCfg.rotY||0),pCfg.rotZ||0);
 }
 if(portalObj.userData.portalSign){
  const pxPos=portalObj.userData.rootGroup?portalObj.userData.rootGroup.position.x:portalPos.x;
  const pzPos=portalObj.userData.rootGroup?portalObj.userData.rootGroup.position.z:(portalPos.z-.56);
  portalObj.userData.portalSign.position.set(pxPos,6.35+(pCfg.y||0),pzPos+1.2);
  portalObj.userData.portalSign.rotation.set(0,-PI/2,0);
 }
 if(portalObj.userData.purpleCore){
  portalObj.userData.purpleCore.position.set(pcCfg.offsetX||0,pcCfg.offsetY||0,pcCfg.offsetZ||0);
  portalObj.userData.purpleCore.rotation.set(pcCfg.rotX||0,pcCfg.rotY||0,pcCfg.rotZ||0);
  const sc=pcCfg.scale||1;
  portalObj.userData.purpleCore.scale.set(sc,sc,sc);
 }
 portalObj.userData.ring.rotation.z+=dt*.42;portalObj.userData.ring2.rotation.z-=dt*.68;portalObj.userData.ring3.rotation.z+=dt*.22;portalObj.userData.swirl.rotation.z-=dt*.16;portalObj.userData.glow.intensity=3+Math.sin(T*3)*.65;portalObj.userData.shards.forEach((o,i)=>{o.position.y=o.userData.baseY+Math.sin(T*1.8+i)*.18;o.rotation.x+=dt*(.4+i*.06);o.rotation.y+=dt*(.55+i*.04)});const pd=Math.hypot(portalPos.x-P.x,portalPos.z-P.y);$('portalBtn').style.display=pd<6.2&&!shopOpen&&S==='play'?'block':'none';
}else $('portalBtn').style.display='none';
updateMission(dt);
updDebris(dt);updBleed(dt);updGore(dt);DROP.update(dt);CHUNK.update(dt);
for(let i=fxs.length-1;i>=0;i--){const f=fxs[i];f.t+=dt;f.m.scale.setScalar(.6+f.t*14);f.m.material.color.setRGB(1,Math.max(0,.6-f.t),0);if(f.t>.45){scene.remove(f.m);fxs.splice(i,1)}}XL.intensity*=ex(-9*dt);
for(let i=shells.length-1;i>=0;i--){const e=shells[i];e.vy-=7*dt;e.m.position.x+=e.vx*dt;e.m.position.y+=e.vy*dt;e.m.position.z+=e.vz*dt;e.m.rotation.x+=9*dt;e.m.rotation.z+=6*dt;if((e.l-=dt)<=0){vS.remove(e.m);shells.splice(i,1)}}
if(beamM)beamM.visible=P.beam>.05;
/* câmera */
const A=P.ba,ph=P.bp,dead=S=='dead';
const swayX=Math.sin(ph)*.052*A+Math.sin(T*1.1)*.003;
const swayY=Math.abs(Math.cos(ph))*.042*A+Math.sin(ph*2)*.018*A+Math.sin(T*1.85)*.006+P.sk;
const eye=dead?.48:(EYE-.28*P.run-.62*(P.crouch||0)+Math.sin(T*1.85)*.008);
const waking=P.wake>0;if(waking)P.wake=Math.max(0,P.wake-dt);
P.ey=lerp(P.ey||EYE,eye,Math.min(1,dt*(dead?3:waking?1.4:20)));
P.tilt=lerp(P.tilt||0,(-mx*.024*ml)-(P.ly||0)*.22,Math.min(1,dt*10));
cam.position.set(P.x-s*swayX+(rnd()-.5)*P.shake*.045,P.gy+(P.pz||0)+P.ey+swayY+(rnd()-.5)*P.shake*.045,P.y+c*swayX);
cam.rotation.y=-P.a-PI/2+Math.sin(ph)*.014*A;
cam.rotation.x=lookP+P.rp+Math.sin(ph*2)*.012*A+Math.sin(T*1.4)*.0035+(P.sk*.25)-P.run*.025-((P.kickT||0)>0?Math.sin((.22-P.kickT)/.22*PI)*.13:0)+(P.wallT||0)*.1;
cam.rotation.z=(rnd()-.5)*P.shake*.055+Math.sin(ph)*.022*A+P.tilt+Math.sin(T*.95)*.003+(dead?.92:0)+(P.crouch||0)*.1;
cam.fov=70+P.fov*12+P.run*4.5+(P.mom||0)*5+(P.slideT>0?6:0);cam.updateProjectionMatrix();vC.fov=52+P.fov*2+P.run*1.5;vC.updateProjectionMatrix();PL.intensity=.8+P.flash*3;
sky.position.copy(cam.position);postU.hurt.value=Math.max(P.hurt*.8,P.blood*.7);
/* viewmodel */
const k=P.wk,rl=P.rl>0?Math.min(1,Math.min(P.rl,P.rt-P.rl)*5):0,g=VM[P.w],ud=g.userData,yvc=clamp(P.yv,-8,8);VM.forEach((m,i)=>m.visible=i==P.w);if(flash.parent!==g){g.add(flash);flash.position.copy(ud.mz)}
flash.visible=P.flash>.35;flash.scale.setScalar((.5+rnd()*.5)*w.fs*(P.flash>.6?1.3:.8));flash.rotation.z=rnd()*6;vFL.position.copy(ud.mz).applyMatrix4(vm.matrix);vFL.intensity=P.flash*4;
vm.position.set(.17+Math.sin(ph)*.018*A-yvc*.004-P.run*.035,-.2+Math.abs(Math.cos(ph))*.015*A+Math.sin(T*1.85)*.0035+P.sw*.38+rl*.22+P.pv*-.0-.16*P.run,-.42+k*.17*(w.fs>1?1.3:1)+.04*P.run);
vm.rotation.set(k*.42+rl*.55+Math.sin(ph*2)*.014*A-.22*P.run,.04+yvc*.007+k*(rnd()-.5)*.045,-rl*.32+Math.sin(ph)*.026*A-yvc*.0045+P.tilt*.35);
if(ud.pump){const p=(P.st-.22)/.4;ud.pump.position.z=p>0&&p<1?Math.sin(p*PI)*.13:0;if(p>.5&&!P.ej){P.ej=1;eject()}}
if(ud.open)ud.open.rotation.x=-Math.min(1,rl*2)*.55;
GLOW.emissiveIntensity=1.5+P.beam*5+Math.sin(T*6)*.3;
$('xh').className=P.hm>0?'hit':'';hudT-=dt;if(hudT<=0){hudT=.2;hud()}}
function animMon(m){const u=m.u,ph=m.ph,stride=Math.sin(ph),stepLift=Math.max(0,Math.sin(ph-PI*.35)),stepSwing=Math.cos(ph),atk=m.cd>.6,lg=m.lunge||0,nd=m.nd,crawl=m.legs>=2;
const bob=crawl?Math.abs(stride)*.055:Math.abs(stride)*.065+lg*.07;
u.hips.position.y=crawl?.27*(u.ll||1)+bob:(u.hipY||.98)+bob;
u.hips.rotation.z=m.legs==1?.28+stride*.07:stride*.055*(crawl?.4:1);
u.hips.rotation.y=stride*.11*(crawl?.35:1);
u.spine.rotation.x=(crawl?1.26:u.hunch)+(atk?.28:lg*.24)+Math.sin(ph*2)*.035;
u.spine.rotation.y=-stride*.14;
u.spine.rotation.z=-stride*.045;
if(!nd.thL.gone){u.thL.rotation.x=crawl?.15+stride*.35:stride*.82-lg*.35;u.thL.rotation.z=Math.max(0,stride)*.08;if(!nd.shL.gone){const kneeFlex=crawl?.55+Math.max(0,-stepSwing)*.65:Math.max(0,-stepSwing)*.95+stepLift*.25;u.shL.rotation.x=-kneeFlex}}
if(!nd.thR.gone){u.thR.rotation.x=crawl?.15-stride*.35:-stride*.82-lg*.35;u.thR.rotation.z=Math.min(0,-stride)*.08;if(!nd.shR.gone){const kneeFlex=crawl?.55+Math.max(0,stepSwing)*.65:Math.max(0,stepSwing)*.95+stepLift*.25;u.shR.rotation.x=-kneeFlex}}
if(!nd.uaL.gone){u.uaL.rotation.x=atk?-1.62:lg>.1?-1.45:crawl?-1.65+stride*.45:-.22-stride*.52;u.uaL.rotation.z=.08+Math.max(0,stride)*.12;if(!nd.elL.gone)u.elL.rotation.x=atk?-.22:-.55-Math.max(0,stride)*.35}
if(!nd.uaR.gone){u.uaR.rotation.x=atk?-1.62:lg>.1?-1.45:crawl?-1.65-stride*.45:-.22+stride*.52;u.uaR.rotation.z=-.08-Math.max(0,-stride)*.12;if(!nd.elR.gone)u.elR.rotation.x=atk?-.22:-.55-Math.max(0,-stride)*.35}
if(!nd.head.gone){u.head.rotation.z=stride*.12;u.head.rotation.x=-.18-lg*.22+Math.sin(ph*2)*.04;u.head.rotation.y=stride*.16;u.jaw.rotation.x=atk?.88:lg>.1?.65:.18+Math.max(0,Math.sin(ph*2))*.12}}
