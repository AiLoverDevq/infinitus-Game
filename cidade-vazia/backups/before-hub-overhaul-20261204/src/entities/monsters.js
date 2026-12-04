/* ================= monstros ================= */
function mkMon(t){const D=MD[t],g=new THREE.Group(),mats=[],M=c=>{const m=P1(new THREE.MeshLambertMaterial({color:c}));mats.push(m);return m};
const sk=M(D.skin),fl=M(D.flesh),bn=M(0xd9d2bc),cl=M(D.cloth),dk=P1(new THREE.MeshBasicMaterial({color:0x120404})),ey=new THREE.MeshBasicMaterial({color:D.eye});
const Sp=(r,m,sx=1,sy=1,sz=1,w=7,h=5)=>{const o=new THREE.Mesh(GEO('s'+r+w+h,()=>new THREE.SphereGeometry(r,w,h)),m);o.scale.set(sx,sy,sz);return o};
const Lb=(len,r0,r1,m)=>new THREE.Mesh(GEO('l'+len+'_'+r0+'_'+r1,()=>{const q=new THREE.CylinderGeometry(r1,r0,len,7);q.translate(0,-len/2,0);return q}),m);
const Bx=(w,h,d,m)=>new THREE.Mesh(bx3(w,h,d),m),Cn=(r,h,m)=>new THREE.Mesh(GEO('k'+r+h,()=>{const q=new THREE.ConeGeometry(r,h,5);q.translate(0,h/2,0);return q}),m);
const add=(p,o,x=0,y=0,z=0)=>{o.position.set(x,y,z);p.add(o);return o};
const hips=new THREE.Group();hips.position.y=.98;g.add(hips);add(hips,Sp(.19,fl,1.25,.7,.9));
const leg=s=>{const th=new THREE.Group();th.position.set(s*.12,-.02,0);th.add(Lb(.5,.1,.07,sk));th.add(Sp(.075,sk,1,1,1,6,4));const sh=new THREE.Group();sh.position.y=-.5;sh.add(Lb(.48,.065,.045,fl));add(sh,Bx(.1,.06,.22,bn),0,-.5,.06);th.add(sh);hips.add(th);return[th,sh]};
const[thL,shL]=leg(-1),[thR,shR]=leg(1);
const spine=new THREE.Group();hips.add(spine);spine.rotation.x=D.hunch;
const chest=add(spine,Sp(.27,sk,1.1,1.3,.8,8,6),0,.4,0);add(spine,Sp(.2,fl,1,1,.9),0,.14,.04);
if(D.ribs){for(let i=0;i<4;i++)add(spine,Bx(.42-i*.03,.022,.07,bn),0,.28+i*.075,.2-i*.02);for(let i=0;i<6;i++)add(spine,Sp(.03,bn,1,1,1,5,4),0,.08+i*.1,-.2)}
if(D.clothes){add(spine,Bx(.52,.36,.36,cl),0,.3,0);for(let i=0;i<4;i++)add(spine,Bx(.1,.14,.03,cl),-.18+i*.12,.08,.17)}
const head=new THREE.Group();add(spine,head,0,.8,.06);add(head,Sp(.15,sk,.95,1.15,1.05,8,6),0,.12,0);
if(t==2)add(head,Sp(.06,ey,1,1,1,6,4),0,.15,.14);else for(const s of[-1,1])add(head,Sp(t==1?.03:.034,ey,1,1,1,5,4),s*.06,.16,.13);
// rosto com silhueta mais legível: órbitas, sobrancelhas, nariz e mandíbula
const socket=M(0x211d1b),brow=M(D.cloth),nose=M(D.skin),mouth=M(0x171313);
for(const side of[-1,1]){add(head,Sp(.052,socket,1.15,1.05,.48,6,4),side*.061,.165,.125);add(head,Sp(.026,ey,1,.8,.65,6,4),side*.061,.17,.15);const br=add(head,Bx(.09,.025,.035,brow),side*.06,.225,.13);br.rotation.z=side*(t==1?-.22:.12);add(head,Sp(.045,sk,1,.85,.8,6,4),side*.105,.07,.015);}
add(head,Sp(.035,nose,.8,1.4,1.0,6,4),0,.105,.16);add(head,Bx(.16,.025,.025,mouth),0,.045,.157);add(head,Bx(.2,.03,.05,dk),0,.21,.12);
const jaw=new THREE.Group();add(head,jaw,0,.02,.04);add(jaw,Bx(.14,.05,.17,fl),0,-.03,.07);for(let i=0;i<5;i++)add(jaw,Cn(.013,.05,bn),-.05+i*.025,0,.13);
for(let i=0;i<5;i++){const c=add(head,Cn(.013,.05,bn),-.05+i*.025,.01,.13);c.rotation.x=PI}
const arm=s=>{const ua=new THREE.Group();ua.position.set(s*D.sw,.66,0);add(ua,Sp(.085,sk));ua.add(Lb(.4,.075*D.ar,.055*D.ar,sk));const el=new THREE.Group();el.position.y=-.4;add(el,Sp(.055,sk,1,1,1,5,4));el.add(Lb(.4,.055*D.ar,.04*D.ar,fl));const hd=new THREE.Group();hd.position.y=-.4;add(hd,Sp(.05*D.ar,sk,1,1.3,1,5,4));for(let i=0;i<3;i++){const c=add(hd,Cn(.012,.14,bn),(i-1)*.03,-.05,.02);c.rotation.x=PI+.5}el.add(hd);ua.add(el);spine.add(ua);if(t==2)for(let i=0;i<3;i++){const c=add(ua,Cn(.04,.2,bn),s*.05,.06,(i-1)*.08);c.rotation.z=-s*1.2}return[ua,el]};
const[uaL,elL]=arm(-1),[uaR,elR]=arm(1);
if(D.horns)for(const s of[-1,1]){const h=add(head,Cn(.06,.34,bn),s*.1,.24,0);h.rotation.z=-s*.6;add(spine,Bx(.5,.18,.1,bn),0,.52,.22);}
const nd={head:{o:head,f:.35,r:.2,cy:.12,m:2.2},uaL:{o:uaL,f:.22,r:.14,cy:-.2,k:['elL'],m:.7},elL:{o:elL,f:.2,r:.12,cy:-.22,m:.7},uaR:{o:uaR,f:.22,r:.14,cy:-.2,k:['elR'],m:.7},elR:{o:elR,f:.2,r:.12,cy:-.22,m:.7},
thL:{o:thL,f:.28,r:.15,cy:-.25,k:['shL'],m:.7},shL:{o:shL,f:.25,r:.13,cy:-.24,m:.7},thR:{o:thR,f:.28,r:.15,cy:-.25,k:['shR'],m:.7},shR:{o:shR,f:.25,r:.13,cy:-.24,m:.7},torso:{o:chest,r:.32,cy:0,t:1,m:1},hips:{o:hips,r:.26,cy:0,t:1,m:1}};
g.scale.setScalar(D.sc);return{g,mats,nd,u:{hips,spine,head,jaw,uaL,elL,uaR,elR,thL,shL,thR,shR,hunch:D.hunch}}}
function spawnMon(x,y){let t=0;const q=rnd();if(q<Math.min(.25,.04*round))t=2;else if(q<.35+.01*round)t=1;if(round<2&&t==2)t=0;const D=MD[t],hp=D.hp*(1+.1*(round-1)),b=mkMon(t);scene.add(b.g);
for(const k in b.nd)if(b.nd[k].f)b.nd[k].hp=b.nd[k].f*hp;mons.push({...b,x,y,t,hp,mhp:hp,sp:D.sp*(1+Math.min(.4,.035*(round-1))),r:D.r,sc:D.sc,dm:D.dm*(1+.05*round),v:D.v,fl:0,cd:.5,kx:0,ky:0,ph:rnd()*9,legs:0,fl2:0,aiT:0,aiDist:0,stuck:0,lunge:0});sfx('growl')}
function nearMonsterPoint(minD=6,maxD=14,preferHidden=true,ignore=null,ahead=false){
 let fallback=null,loose=null;
 const fwdX=Math.cos(P.a),fwdZ=Math.sin(P.a);
 for(let i=0;i<160;i++){
  let a=rnd()*6.283;
  if(ahead&&i<90){const base=Math.atan2(fwdZ,fwdX);a=base+(rnd()-.5)*1.65;}
  const d=minD+rnd()*Math.max(1,maxD-minD),x=P.x+Math.cos(a)*d,z=P.y+Math.sin(a)*d;
  if(x<2.5||z<2.5||x>N-2.5||z>N-2.5||blocked(x,z,.6))continue;
  if(!loose)loose={x,z};
  let crowded=false;for(const m of mons)if(m!==ignore&&Math.hypot(m.x-x,m.y-z)<2.4){crowded=true;break}
  if(crowded)continue;
  if(!fallback)fallback={x,z};
  const hidden=ray(P.x,P.y,(x-P.x)/d,(z-P.y)/d)<d-.85;
  if(!preferHidden||hidden)return{x,z};
 }
 return fallback||loose;
}
function spawnTry(){
 const p=nearMonsterPoint(6.5,13.5,true,null,true)||nearMonsterPoint(5.5,16,false,null,false)||nearMonsterPoint(4,18,false,null,false);
 if(!p)return false;
 spawnMon(p.x,p.z);wave--;hud();return true;
}
function teleportMonNear(m,ahead=false){
 const closing=wave+mons.length<=3;
 const p=(ahead?nearMonsterPoint(5.5,10.5,true,m,true):null)
  ||(closing?(nearMonsterPoint(4.5,9,true,m,ahead)||nearMonsterPoint(4,11,false,m,ahead)):(nearMonsterPoint(6,11.5,true,m,ahead)||nearMonsterPoint(5,13.5,false,m,ahead)));
 if(!p)return false;
 m.x=p.x;m.y=p.z;m.kx=m.ky=0;m.stuck=0;m.aiT=0;m.aiDist=0;m.farT=0;m.teleportCooldown=closing?.9:1.5;
 m.g.position.set(m.x,gY(m.x,m.y),m.y);return true;
}
const inStore=(x,z)=>worldLevel==='upper'&&x>ST.x0-4&&x<ST.x0+9&&z>ST.z0-4&&z<ST.z0+6;
function detach(m,k,dir,pw){const n=m.nd[k];if(n.gone||n.t)return;n.gone=1;(n.k||[]).forEach(q=>m.nd[q].gone=1);const o=n.o,par=o.parent;
o.updateMatrixWorld(true);o.getWorldPosition(_v);const wx=_v.x,wy=_v.y,wz=_v.z;scene.attach(o);debris(o,dir,pw,n.r*m.sc,0);
spray(wx,wy,wz,dir.x,.25,dir.z,5,1.6);chunks(wx,wy,wz,2,1.8,[new THREE.Color(0x5b554b),new THREE.Color(0x827b6d),BONE],.08,0);sfx('gib');
m.legs=(m.nd.thL.gone||m.nd.shL.gone?1:0)+(m.nd.thR.gone||m.nd.shR.gone?1:0)}
function killMon(m,dir,pw){mons.splice(mons.indexOf(m),1);for(const k in m.nd)if(!m.nd[k].t&&!m.nd[k].gone)detach(m,k,dir,pw*(.6+rnd()*.8));
const h=m.u.hips;h.updateMatrixWorld(true);h.getWorldPosition(_v);const x=_v.x,y=_v.y,z=_v.z;scene.attach(h);debris(h,dir,pw*.5,.45*m.sc,0);scene.remove(m.g);
spray(x,y,z,dir.x,.35,dir.z,14,pw*1.05+2.1);for(let i=0;i<3;i++){const ang=i*2.094+rnd()*.5;spray(x,y+.2,z,Math.cos(ang),.25,Math.sin(ang),3,pw+1.8)}
chunks(x,y+.3,z,4,2.1,[new THREE.Color(0x5b554b),new THREE.Color(0x827b6d),BONE],.10,0);sfx('gib');
const d=Math.hypot(x-P.x,z-P.y);if(d<5){P.blood=Math.min(1,P.blood+.45)}P.shake=Math.max(P.shake,.32);gain(Math.round(m.v*(1+.2*UP.gold)));WP.forEach(w=>{if(w.own)w.r=Math.min(w.mx,w.r+Math.ceil(w.mag*.3))});hud()}
function hitMon(m,k,dmg,dir,pt,w){const n=m.nd[k];dmg*=n.m;m.hp-=dmg;m.fl2=.07;m.mats.forEach(x=>x.emissive.setHex(0x883322));m.kx+=dir.x*w.kb*2;m.ky+=dir.z*w.kb*2;P.hm=.15;
spray(pt.x,pt.y,pt.z,dir.x,.1,dir.z,3+Math.min(14,dmg*.5),3+w.pw*.4);
if(!n.t){n.hp-=dmg;if(n.hp<=0&&!n.gone){detach(m,k,dir,w.pw*1.4);if(k=='head')m.hp=-1}}
if(m.hp<=0)killMon(m,dir,w.pw*(1.3+Math.min(2,-m.hp/m.mhp*4)))}
