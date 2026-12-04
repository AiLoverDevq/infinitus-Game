/* ================= PARKOUR =================
   Corrida com momentum, pulo duplo, wall-jump, rasteira (slide),
   chute corpo a corpo e destruição por impacto em alta velocidade.
   Estado guardado no próprio P (P.pz = altura do pulo, P.mom = momentum). */
function pkInit(p){
 if(p.pz===undefined){p.pz=0;p.vz=0;p.jumps=0;p.mom=0;p.slideT=0;p.slideCd=0;p.slideId=0;p.slideWX=1;p.slideWZ=0;p.kickT=0;p.kickCd=0;p.crouch=0;p.wallT=0}
 return p;
}
function pkForward(){return{x:Math.cos(P.a),z:Math.sin(P.a)}}
function tryJump(){
 if(S!=='play'||shopOpen||S==='dead')return;pkInit(P);
 if(P.pz>0.25){
  /* wall-jump: encostado numa parede, pula de novo empurrando para longe dela */
  const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
  for(const[dx,dz]of dirs){
   if(blocked(P.x+dx*.75,P.y+dz*.75,.35)){
    P.vz=9.2;P.jumps=1;P.kx-=dx*7;P.ky-=dz*7;P.wallT=.25;P.shake=Math.max(P.shake,.18);
    sfx('step');tone('square',240,90,.08,.15);return;
   }
  }
 }
 if(P.pz<=0.01||P.jumps<2){
  const wasAir=P.pz>0.01;
  P.vz=wasAir?7.4:8.8;P.jumps++;P.slideT=0;
  P.fov=Math.max(P.fov,wasAir?.55:.35);sfx('step');
  if(wasAir)tone('triangle',520,880,.09,.12);
 }
}
function trySlide(){
 if(S!=='play'||shopOpen||S==='dead')return;pkInit(P);
 if(P.slideCd>0||P.slideT>0||P.pz>0.4)return;
 const moving=Math.hypot(P.kx,P.ky)>1||(typeof mlNow!=='undefined'&&mlNow>.2);
 if(!P.run&&P.mom<.25&&!moving&&Math.hypot(jx,jy)<.2)return; /* rasteira sai da corrida */
 let wx,wz;
 if(Math.hypot(jx,jy)>.2||key.KeyW||key.KeyA||key.KeyS||key.KeyD){
  const c=Math.cos(P.a),s=Math.sin(P.a);
  const ix=(key.KeyD?1:0)-(key.KeyA?1:0)+jx,iy=(key.KeyW?1:0)-(key.KeyS?1:0)-jy;
  wx=c*iy-s*ix;wz=s*iy+c*ix;const l=Math.hypot(wx,wz)||1;wx/=l;wz/=l;
 }else{const f=pkForward();wx=f.x;wz=f.z}
 P.slideWX=wx;P.slideWZ=wz;P.slideT=.58;P.slideCd=.9;P.slideId++;
 P.fov=Math.max(P.fov,.8);P.sk=-.06;sfx('shove');noise(.22,900,'lowpass',.7,160);
}
function pkHitMonster(m,dmg,leg){
 const f=pkForward(),dx=m.x-P.x,dz=m.y-P.y,d=Math.hypot(dx,dz)||1;
 const dir={x:dx/d,y:.25,z:dz/d},pt={x:m.x,y:P.gy+(P.pz||0)+.9,z:m.y};
 const part=leg?(m.nd.thL&&!m.nd.thL.gone?'thL':m.nd.thR&&!m.nd.thR.gone?'thR':'torso'):(rnd()<.5?'torso':'head');
 hitMon(m,part,dmg,dir,pt,{kb:4.2,pw:5.5});
 m.kx+=dir.x*7;m.ky+=dir.z*7;m.stag=Math.max(m.stag||0,.45);
}
function tryKick(){
 if(S!=='play'||shopOpen||S==='dead')return;pkInit(P);
 if(P.kickCd>0)return;
 const sliding=P.slideT>0,air=P.pz>0.35;
 P.kickCd=sliding?.3:.42;P.kickT=.22;P.fov=Math.max(P.fov,air?.7:.45);
 sfx('shove');noise(.12,1400,'bandpass',.5,300);
 const f=pkForward(),range=sliding||air?2.7:2.25,dmg=(air?60:sliding?55:34)*(1+.35*(typeof PERK!=='undefined'?PERK.kick:0));
 let hitAny=false;
 for(const m of[...mons]){
  const dx=m.x-P.x,dz=m.y-P.y,d=Math.hypot(dx,dz);
  if(d>range+m.r)continue;
  if(d>1.05&&(dx*f.x+dz*f.z)/(d||1)<.3)continue; /* precisa estar na frente (ou colado) */
  pkHitMonster(m,dmg,true);hitAny=true;
 }
 for(const s of[...actP]){
  if(s.dead)continue;
  const dx=s.x-P.x,dz=s.z-P.y,d=Math.hypot(dx,dz);
  if(d<range+.5&&(d<1||(dx*f.x+dz*f.z)/(d||1)>.25)){hitProp(s,90,f,{x:s.x,y:P.gy+1,z:s.z},{pw:6});hitAny=true}
 }
 if(hitAny){P.shake=Math.max(P.shake,air?.5:.35);P.hm=.15;tone('sine',95,35,.18,.9)}
}
/* Chamado todo frame a partir de update(): devolve direção/velocidade do frame. */
let mlNow=0;
function updateParkour(dt,mx,my){
 pkInit(P);
 mlNow=Math.min(1,Math.hypot(mx,my));
 P.slideT=Math.max(0,P.slideT-dt);P.slideCd=Math.max(0,P.slideCd-dt);
 P.kickT=Math.max(0,P.kickT-dt);P.kickCd=Math.max(0,P.kickCd-dt);P.wallT=Math.max(0,(P.wallT||0)-dt);
 /* ---- vertical: gravidade, pouso ---- */
 if(P.pz>0||P.vz>0){
  P.vz-=24*dt;P.pz+=P.vz*dt;
  if(P.pz<=0){P.pz=0;if(P.vz<-11){P.shake=Math.max(P.shake,.3);P.sk=-.09;sfx('step')}P.vz=0;P.jumps=0}
 }
 const grounded=P.pz<=0.01;
 /* ---- sprint + momentum ---- */
 const sprintIn=(key.ShiftLeft||key.ShiftRight||(typeof st!=='undefined'&&st&&jy<-.92))&&mlNow>.15;
 if(sprintIn&&grounded&&P.slideT<=0)P.mom=Math.min(1,P.mom+dt*1.5);
 else if(P.slideT<=0)P.mom=Math.max(0,P.mom-dt*(grounded?2.2:.35));
 const sprint=(sprintIn||P.mom>.45)&&mlNow>.15?1:0;
 /* botão RASTEIRA (mobile): só aparece correndo */
 if(typeof document!=='undefined'){const bl=updateParkour._bl||(updateParkour._bl=document.getElementById('bl'));if(bl){const show=(sprint||P.mom>.3||P.slideT>0)&&S==='play'&&!shopOpen?'flex':'none';if(bl.style.display!==show)bl.style.display=show}}
 /* ---- velocidade ---- */
 let speed=5.4*(1+.07*UP.spd)*(1+.06*(typeof PERK!=='undefined'?PERK.park:0));
 if(sprint)speed*=1.42+.42*P.mom;
 if(!grounded)speed*=1.05;
 if(P.slideT>0){
  speed=8+6*(P.slideT/.58); /* rasteira: explosão que vai perdendo força */
  const c=Math.cos(P.a),s=Math.sin(P.a);
  mx=-s*P.slideWX+c*P.slideWZ;my=c*P.slideWX+s*P.slideWZ;mlNow=1;
 }
 P.crouch=lerp(P.crouch,P.slideT>0?1:0,Math.min(1,dt*13));
 /* ---- ESBAGAÇAR: correndo forte ou de rasteira, atravessa props ---- */
 const smashing=P.slideT>0||(sprint&&P.mom>.5);
 if(smashing&&S==='play'){
  const f=pkForward();
  for(const s of[...actP]){
   if(s.dead||!s.obj)continue;
   const d=Math.hypot(s.x-P.x,s.z-P.y);
   if(d<(PD[s.k].r||.7)+.75)hitProp(s,140,f,{x:s.x,y:P.gy+1,z:s.z},{pw:7});
  }
  if(P.slideT>0)for(const m of[...mons]){ /* rasteira derruba quem estiver no caminho */
   if(m.pkSlide===P.slideId)continue;
   if(Math.hypot(m.x-P.x,m.y-P.y)<1.5+m.r){m.pkSlide=P.slideId;pkHitMonster(m,46*(1+.35*(typeof PERK!=='undefined'?PERK.kick:0)),true);P.shake=Math.max(P.shake,.3)}
  }
 }
 return{mx,my,sprint,speed,grounded};
}
