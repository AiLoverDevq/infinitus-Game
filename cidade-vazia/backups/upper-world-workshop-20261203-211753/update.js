/* ================= update ================= */
function eject(){const m=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(.011,.011,.05,6),mat(0xcc2222,0,.5));c.rotation.x=PI/2;m.add(c);m.position.set(.22,-.12,-.4);vS.add(m);shells.push({m,vx:.9+rnd()*.5,vy:1.3+rnd()*.5,vz:.5+rnd()*.5,l:1})}
function update(dt){if(S==='cutscene')return;T+=dt;const w=WP[P.w];P.cd-=dt;P.st+=dt;
if(P.rl>0){P.rl-=dt;if(P.rl<=0){const n=Math.min(w.mag-w.m,w.r);w.m+=n;w.r-=n;hud()}}
P.pv+=(-P.rp*60-P.pv*9)*dt;P.rp+=P.pv*dt;P.rp=clamp(P.rp,-.2,.55);
const ex=Math.exp;P.shake*=ex(-9*dt);P.fov*=ex(-8*dt);P.wk*=ex(-9*dt);P.flash=Math.max(0,P.flash-dt*14);P.hurt*=ex(-3*dt);P.blood*=ex(-1.2*dt);P.hm-=dt;P.beam*=ex(-12*dt);P.sw=Math.max(0,P.sw-dt*4);P.sk*=ex(-12*dt);
let mx=0,my=0;if(!shopOpen&&S!='dead'){mx=jx+(key.KeyD?1:0)-(key.KeyA?1:0);my=-jy+(key.KeyW?1:0)-(key.KeyS?1:0);if(key.ArrowLeft)P.a-=2.5*dt;if(key.ArrowRight)P.a+=2.5*dt}
const ml=Math.min(1,Math.hypot(mx,my));if(ml>1){mx/=ml;my/=ml}const sprint=!!st&&jy<-.92&&Math.abs(jx)<.32;P.run=lerp(P.run||0,sprint?1:0,Math.min(1,dt*8));const sp=5.4*(1+.35*P.run)*(1+.07*UP.spd),c=Math.cos(P.a),s=Math.sin(P.a);
mv(P,((c*my-s*mx)*sp+P.kx)*dt,((s*my+c*mx)*sp+P.ky)*dt,.35);P.kx*=ex(-7*dt);P.ky*=ex(-7*dt);
P.gy=lerp(P.gy,gY(P.x,P.y),Math.min(1,dt*14));
/* balanço de câmera */
P.ba=lerp(P.ba,ml*(1+.22*P.run),Math.min(1,dt*7));P.bp+=dt*((7.6+2.6*P.run)*P.ba);if(Math.floor(P.bp/PI)!=P.sf){P.sf=Math.floor(P.bp/PI);if(P.ba>.35){sfx('step');P.sk=-.035*P.ba}}
P.yv=lerp(P.yv,P.ly/Math.max(dt,.001),Math.min(1,dt*10));P.ly=0;
if(FH&&!shopOpen)fire();
if(S=='play'&&worldLevel==='lower'){fdT-=dt;if(fdT<=0){fdT=.3;flow(P.x,P.y)}
spawnT-=dt;if(wave>0&&mons.length<Math.min(8+round,18)&&spawnT<=0){spawnT=.6+rnd()*.8;spawnTry()}
for(const m of mons){m.fl2-=dt;if(m.fl2<=0&&m.fl2>-1){m.fl2=-2;m.mats.forEach(x=>x.emissive.setHex(0))}m.cd-=dt;const dx=P.x-m.x,dy=P.y-m.y,d=Math.hypot(dx,dy)||.001;let tx=dx/d,ty=dy/d;
if(d>2&&(ray(m.x,m.y,tx,ty)<d-.5||m.stuck>.35)){const cx=m.x|0,cy=m.y|0,c0=cy*N+cx;let b=FD[c0],bx=0,by=0;if(cx>0&&!map[c0-1]&&FD[c0-1]<b){b=FD[c0-1];bx=-1;by=0}if(cx<N-1&&!map[c0+1]&&FD[c0+1]<b){b=FD[c0+1];bx=1;by=0}if(cy>0&&!map[c0-N]&&FD[c0-N]<b){b=FD[c0-N];bx=0;by=-1}if(cy<N-1&&!map[c0+N]&&FD[c0+N]<b){b=FD[c0+N];bx=0;by=1}
if(b<9999){tx=cx+.5+bx-m.x;ty=cy+.5+by-m.y;const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l}}
const spd=m.sp*(m.legs==0?1:m.legs==1?.5:.28),oxm=m.x,oym=m.y;mv(m,(tx*spd+m.kx)*dt,(ty*spd+m.ky)*dt,m.r*.8);m.kx*=ex(-8*dt);m.ky*=ex(-8*dt);m.aiT+=dt;m.aiDist+=Math.hypot(m.x-oxm,m.y-oym);m.teleportCooldown=Math.max(0,(m.teleportCooldown||0)-dt);m.farT=d>27?(m.farT||0)+dt:0;if(m.aiT>=.5){m.stuck=m.aiDist<.07&&d>2?m.stuck+m.aiT:0;m.aiT=0;m.aiDist=0;}if(m.teleportCooldown<=0&&(m.stuck>2.2||m.farT>5))teleportMonNear(m);
if(d<m.r+.7&&m.cd<=0&&m.legs<2||d<m.r+.9&&m.cd<=0){hurtP(m.dm);m.cd=.9}
m.ph+=dt*(3+spd*1.6);animMon(m);m.g.position.set(m.x,gY(m.x,m.y),m.y);m.g.rotation.y=Math.atan2(dx,dy)}
for(let i=0;i<mons.length;i++)for(let j=i+1;j<mons.length;j++){const a=mons[i],b=mons[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),o=a.r+b.r-d;if(o>0&&d>.001){const px=dx/d*o*.5,py=dy/d*o*.5;mv(a,-px,-py,a.r*.8);mv(b,px,py,b.r*.8)}}
if(wave<=0&&!mons.length&&!next&&!wakeSequenceStarted){const b=60+round*20;gain(b);P.hp=Math.min(P.mhp,P.hp+20);if(round%3===0){beginWakeCutscene()}else{next=3.5;banner('RODADA LIMPA');hud()}}
if(next>0){next-=dt;if(next<=0){next=0;startRound()}}}
propT-=dt;if(propT<=0){propT=.5;if(worldLevel==='lower')actProps();const ins=inStore(P.x,P.y);ambient(ins?1:0);SL.intensity=ins?1.5*flick:.0;if(ins&&rnd()<.1)flick=.5}flick=Math.min(1,flick+dt*4);
if(ven&&worldLevel==='upper'){const dv=Math.hypot(ven.x-P.x,ven.z-P.y),u=ven.g.userData;ven.g.position.y=GH+.1+Math.sin(T*1.6)*.05;ven.g.rotation.y=lerp(ven.g.rotation.y,Math.atan2(P.x-ven.x,P.y-ven.z),Math.min(1,dt*3));
u.head.rotation.z=Math.sin(T*.8)*.15;u.head.rotation.x=Math.sin(T*.6)*.06;u.uaR.rotation.x=-1.2+Math.sin(T*1.5)*.15;u.elR.rotation.x=-.4;u.hdR.rotation.x=-.5;u.uaL.rotation.z=.15;u.elL.rotation.x=-.3;u.case_.rotation.z=Math.sin(T)*.06;u.tails.forEach((t,i)=>t.rotation.x=.1+Math.sin(T*1.8+i)*.12);u.tor.rotation.z=Math.sin(T*.7)*.03;
$('be').style.display=dv<3.8&&!shopOpen&&S=='play'?'block':'none';if(dv<3.8&&!ven.seen&&S=='play'){ven.seen=1;openShop()}}
if(portalObj&&worldLevel==='upper'){portalObj.userData.ring.rotation.z+=dt*.45;portalObj.userData.ring2.rotation.z-=dt*.7;portalObj.userData.glow.intensity=2.1+Math.sin(T*3)*.45;const pd=Math.hypot(portalPos.x-P.x,portalPos.z-P.y);$('portalBtn').style.display=pd<4.8&&!shopOpen&&S==='play'?'block':'none';}else $('portalBtn').style.display='none';
updDebris(dt);updBleed(dt);DROP.update(dt);CHUNK.update(dt);
for(let i=fxs.length-1;i>=0;i--){const f=fxs[i];f.t+=dt;f.m.scale.setScalar(.6+f.t*14);f.m.material.color.setRGB(1,Math.max(0,.6-f.t),0);if(f.t>.45){scene.remove(f.m);fxs.splice(i,1)}}XL.intensity*=ex(-9*dt);
for(let i=shells.length-1;i>=0;i--){const e=shells[i];e.vy-=7*dt;e.m.position.x+=e.vx*dt;e.m.position.y+=e.vy*dt;e.m.position.z+=e.vz*dt;e.m.rotation.x+=9*dt;e.m.rotation.z+=6*dt;if((e.l-=dt)<=0){vS.remove(e.m);shells.splice(i,1)}}
if(beamM)beamM.visible=P.beam>.05;
/* câmera */
const A=P.ba,ph=P.bp,dead=S=='dead';
const by=Math.sin(ph*2)*.034*A+Math.sin(T*1.7)*.004+P.sk,bxl=Math.sin(ph)*.04*A,eye=dead?.5:(EYE-.27*P.run);const waking=P.wake>0;if(waking)P.wake=Math.max(0,P.wake-dt);P.ey=lerp(P.ey||EYE,eye,Math.min(1,dt*(dead?3:waking?1.4:20)));
cam.position.set(P.x-s*bxl+(rnd()-.5)*P.shake*.04,P.gy+P.ey+by+(rnd()-.5)*P.shake*.04,P.y+c*bxl);
cam.rotation.y=-P.a-PI/2;cam.rotation.x=lookP+P.rp+Math.sin(ph*2)*.008*A+Math.sin(T*1.3)*.002+(P.sk*.2);
cam.rotation.z=(rnd()-.5)*P.shake*.05+Math.sin(ph)*.015*A-mx*.012*(ml)+Math.sin(T*.9)*.002+(dead?.9:0);
cam.fov=70+P.fov*12;cam.updateProjectionMatrix();vC.fov=52+P.fov*2;vC.updateProjectionMatrix();PL.intensity=.8+P.flash*3;
sky.position.copy(cam.position);postU.hurt.value=Math.max(P.hurt*.8,P.blood*.7);
/* viewmodel */
const k=P.wk,rl=P.rl>0?Math.min(1,Math.min(P.rl,P.rt-P.rl)*5):0,g=VM[P.w],ud=g.userData,yvc=clamp(P.yv,-8,8);VM.forEach((m,i)=>m.visible=i==P.w);if(flash.parent!==g){g.add(flash);flash.position.copy(ud.mz)}
flash.visible=P.flash>.35;flash.scale.setScalar((.5+rnd()*.5)*w.fs*(P.flash>.6?1.3:.8));flash.rotation.z=rnd()*6;vFL.position.copy(ud.mz).applyMatrix4(vm.matrix);vFL.intensity=P.flash*4;
vm.position.set(.17+Math.sin(ph)*.014*A-yvc*.0035,-.2+Math.abs(Math.cos(ph))*.01*A+Math.sin(T*1.7)*.002+P.sw*.35+rl*.22+P.pv*-.0-.14*P.run,-.42+k*.16*(w.fs>1?1.3:1)+.03*P.run);
vm.rotation.set(k*.38+rl*.55+Math.sin(ph*2)*.01*A-.18*P.run,.04+yvc*.006+k*(rnd()-.5)*.04,-rl*.3+Math.sin(ph)*.02*A-yvc*.004);
if(ud.pump){const p=(P.st-.22)/.4;ud.pump.position.z=p>0&&p<1?Math.sin(p*PI)*.13:0;if(p>.5&&!P.ej){P.ej=1;eject()}}
if(ud.open)ud.open.rotation.x=-Math.min(1,rl*2)*.55;
GLOW.emissiveIntensity=1.5+P.beam*5+Math.sin(T*6)*.3;
$('xh').className=P.hm>0?'hit':'';hudT-=dt;if(hudT<=0){hudT=.2;hud()}}
function animMon(m){const u=m.u,ph=m.ph,sw=Math.sin(ph),cw=Math.cos(ph),atk=m.cd>.6,nd=m.nd,crawl=m.legs>=2;
u.hips.position.y=crawl?.28:.98+Math.abs(sw)*.04;u.hips.rotation.z=m.legs==1?.25:0;u.spine.rotation.x=(crawl?1.25:u.hunch)+(atk?.2:0)+sw*.04;
if(!nd.thL.gone){u.thL.rotation.x=crawl?0:sw*.75;if(!nd.shL.gone)u.shL.rotation.x=Math.max(0,-cw)*.9+.1}
if(!nd.thR.gone){u.thR.rotation.x=crawl?0:-sw*.75;if(!nd.shR.gone)u.shR.rotation.x=Math.max(0,cw)*.9+.1}
if(!nd.uaL.gone){u.uaL.rotation.x=atk?-1.5:crawl?-1.7+sw*.5:-.25+sw*.5;if(!nd.elL.gone)u.elL.rotation.x=atk?-.3:-.6}
if(!nd.uaR.gone){u.uaR.rotation.x=atk?-1.5:crawl?-1.7-sw*.5:-.25-sw*.5;if(!nd.elR.gone)u.elR.rotation.x=atk?-.3:-.6}
if(!nd.head.gone){u.head.rotation.z=Math.sin(ph*.7)*.14;u.head.rotation.x=-.2;u.jaw.rotation.x=atk?.8:.2+Math.sin(ph*2)*.08}}
