/* ================= gore: cotos, sangue, animação sem membro, mira assistida ================= */
const GORE_V=new THREE.Vector3(),goreFly=[];
const CAPMAT=P1(new THREE.MeshLambertMaterial({color:0x8a0e10,emissive:0x2a0204}));
/* toco sangrando: tampa vermelha na junta + jatos pulsando que enfraquecem */
function addStump(m,par,lp,r,k,dir){
 m.stumps=m.stumps||[];
 m.stumps.push({par,lp,r,t:3.6,n:0});
 m.spasm=1;m.stag=Math.max(m.stag||0,.4);
 const rq=Math.round(Math.max(.03,r*.38)*100)/100,cap=new THREE.Mesh(GEO('cap'+rq,()=>new THREE.SphereGeometry(rq,6,5)),CAPMAT);
 cap.position.copy(lp);par.add(cap);
}
/* membro arrancado deixa rastro de gotas enquanto voa */
function flyTrail(o){goreFly.push({o,t:1.1,a:0})}
function updGore(dt){
 for(let i=goreFly.length-1;i>=0;i--){
  const f=goreFly[i];f.t-=dt;f.a-=dt;
  if(f.t<=0||!f.o.parent){goreFly.splice(i,1);continue}
  if(f.a<=0){f.a=.05;const p=f.o.position;spray(p.x,p.y,p.z,0,.1,0,3,1.1+f.t*.5);if(rnd()<.18&&p.y<.7)decal(p.x,p.z,.14+rnd()*.18,BCOL[rnd()*4|0],1)}
 }
 for(const m of mons.slice()){
  const ss=m.stumps;if(!ss||!ss.length)continue;
  for(let i=ss.length-1;i>=0;i--){
   const s=ss[i];s.t-=dt;s.n-=dt;
   if(s.t<=0){ss.splice(i,1);continue}
   if(s.n<=0){
    const pulse=Math.max(0,Math.sin(T*8+i*2));
    s.n=.07+(1-pulse)*.08;
    s.par.updateWorldMatrix(true,false);GORE_V.copy(s.lp);s.par.localToWorld(GORE_V);
    let dx=GORE_V.x-m.x,dz=GORE_V.z-m.y;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
    const f=s.t/3.6;
    spray(GORE_V.x,GORE_V.y,GORE_V.z,dx*.6+(rnd()-.5)*.5,.35+pulse*.4,dz*.6+(rnd()-.5)*.5,2+pulse*5*f,1+pulse*2.2*f);
    if(rnd()<.35*f)decal(GORE_V.x+dx*.3,GORE_V.z+dz*.3,.12+rnd()*.2,BCOL[rnd()*4|0],1);
   }
  }
  if(ss.length&&!m.boss){
   m.hp-=m.mhp*.012*ss.length*dt*(m.frag?2.2:1);
   if(m.hp<=0){killMon(m,{x:rnd()-.5,y:.1,z:rnd()-.5},2.2);continue}
  }
  if(ss.length&&rnd()<dt*4)decal(m.x+(rnd()-.5)*.6,m.y+(rnd()-.5)*.6,.15+rnd()*.2,BCOL[rnd()*4|0],1);
 }
}
/* animação procedural por cima da animação base: recuo, espasmo, manca, braço restante balança */
function animGore(m,dt){
 const u=m.u,nd=m.nd,st=m.stag||0,sp=m.spasm||0;
 if(st>0)m.stag=st-dt;if(sp>0)m.spasm=sp-dt*1.4;
 const aL=!!nd.uaL.gone,aR=!!nd.uaR.gone,lL=!!nd.thL.gone,lR=!!nd.thR.gone;
 const w1=Math.sin(T*38+m.ph),w2=Math.cos(T*31+m.ph*1.7);
 if(st>0){u.spine.rotation.x-=st*.9;if(!nd.head.gone)u.head.rotation.x-=st*.5;u.spine.rotation.z+=w1*st*.35}
 if(sp>0){u.spine.rotation.y+=w1*sp*.5;u.spine.rotation.z+=w2*sp*.3;if(aL)u.uaL.rotation.x+=0;else u.uaL.rotation.x+=w2*sp*.4;if(!aR)u.uaR.rotation.x+=w1*sp*.4}
 if(aL!==aR){
  const good=aL?u.uaR:u.uaL,side=aL?-1:1;
  good.rotation.z+=side*(.25+Math.sin(T*7+m.ph)*.18);good.rotation.x+=Math.sin(T*5+m.ph)*.25;
  u.spine.rotation.z+=aL?.16:-.16;u.spine.rotation.y+=aL?.12:-.12;
 }
 if(aL&&aR)u.spine.rotation.x+=.12+Math.sin(T*4+m.ph)*.05;
 if(lL!==lR){
  u.hips.rotation.z+=lL?.14:-.14;u.hips.position.y-=.12*(u.ll||1)+Math.abs(Math.sin(m.ph))*.06;
  u.spine.rotation.z+=(lL?-.2:.2)+Math.sin(m.ph)*.08;
 }
 if(lL&&lR)u.hips.position.y=.27*(u.ll||1)+Math.abs(Math.sin(m.ph))*.04;
}
/* mira assistida: puxa o tiro suavemente para o monstro mais próximo da mira */
function aimAssist(tg,ex,ey,ez){
 let best=null,bd=.11;
 for(const e of tg){
  const s=e.sp.find(q=>q.k==='torso')||e.sp[0];if(!s)continue;
  const dx=s.x-ex,dz=s.z-ez,hd=Math.hypot(dx,dz);if(hd<1.2||hd>40)continue;
  let da=Math.atan2(dz,dx)-P.a;da=Math.atan2(Math.sin(da),Math.cos(da));
  const dp=Math.atan2(s.y-ey,hd)-lookP;
  if(Math.abs(da)<bd&&Math.abs(dp)<.3){bd=Math.abs(da);best={y:da,p:dp}}
 }
 return best?{y:best.y*.4,p:best.p*.4}:{y:0,p:0};
}
