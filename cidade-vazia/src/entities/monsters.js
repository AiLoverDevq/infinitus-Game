/* ================= monstros ================= */
const q1=v=>Math.round(v*10)/10;
function hslHex(h,s,l){return new THREE.Color().setHSL(((h%1)+1)%1,Math.max(0,Math.min(1,s)),Math.max(0,Math.min(1,l))).getHex()}
const MPAL=[[.24,.28,.42],[.30,.35,.30],[.10,.45,.42],[.05,.5,.36],[.78,.30,.38],[.62,.22,.40],[.55,.30,.34],[.14,.32,.52],[.92,.38,.40],[.02,.55,.34],[.45,.28,.36],[.70,.40,.30]];
const MEYE=[0xfff2a0,0xff3030,0x40f0ff,0xff40d0,0x80ff50,0xffffff,0xffa030];
/* gerador procedural: tamanho, cores, proporções, chifres, espinhos, olhos, tumores, status */
function genMonster(t){
 const A=MD[t],rr=(a,b)=>a+(b-a)*rnd();
 const rg=[[.8,1.25],[.6,.95],[1.3,1.95]][t];let sc=rr(rg[0],rg[1]);const e=rnd();if(e<.05)sc*=1.4;else if(e<.14)sc*=.75;
 const k=sc/A.sc;
 const fam=(t==1&&rnd()<.6)?[rr(.96,1.03),rr(.45,.7),rr(.3,.42)]:MPAL[rnd()*MPAL.length|0];
 const h=fam[0]+rr(-.03,.03),s=fam[1]*rr(.8,1.15),l=fam[2]*rr(.8,1.15);
 const ll=rr(.78,1.3)*(t==1?1.12:t==2?.88:1),alb=rr(.8,1.4)*(t==2?1.2:1),ts=rr(.85,1.3)*(t==2?1.1:1),hs=rr(.8,1.4);
 let alL=alb*rr(.85,1.2),alR=alb*rr(.85,1.2);if(rnd()<.18){if(rnd()<.5)alL*=1.5;else alR*=1.5}
 const hp=A.hp*Math.pow(k,2)*rr(.85,1.2),sp=Math.min(3.4,Math.max(1.5,A.sp*Math.pow(1/k,.3)*rr(.9,1.1))),r=Math.max(.3,A.r*Math.pow(k,.8));
 const ex=rnd();
 return{skin:hslHex(h,s,l),skin2:hslHex(h+rr(-.06,.06),s*rr(.7,1.1),l*rr(.8,1.2)),flesh:hslHex(rnd()<.8?rr(.96,1.04):h+.5,rr(.45,.7),rr(.16,.28)),cloth:hslHex(rr(0,1),rr(.05,.3),rr(.07,.2)),bone:hslHex(h,.18,rr(.68,.82)),eye:MEYE[rnd()*MEYE.length|0],
 ll,alL,alR,ts,hs,sw:A.sw*ts,ar:A.ar*rr(.85,1.3),hunch:A.hunch+rr(-.12,.3),ribs:rnd()<(t==1?.8:.45)?1:0,clothes:t==1?0:(rnd()<.55?1:0),
 horns:t==2?2+(rnd()*3|0):(rnd()<.18?1+(rnd()*2|0):0),spikes:rnd()<.3?2+(rnd()*5|0):0,eyes:ex<.12?1:ex<.72?2:ex<.9?3:4,tumors:rnd()<.35?1+(rnd()*3|0):0,jaw:rr(.8,1.5),claw:rr(.8,1.6),
 sc,hp,sp,r,dm:A.dm*Math.pow(k,1.1)*rr(.85,1.15),v:Math.max(8,Math.round(A.v*Math.pow(hp/A.hp,.7)))}
}
function mkMon(t,D){D=D||MD[t];const g=new THREE.Group(),mats=[],M=c=>{const m=P1(new THREE.MeshLambertMaterial({color:c}));mats.push(m);return m};
const ll=q1(D.ll||1),alL=q1(D.alL||1),alR=q1(D.alR||1),ts=q1(D.ts||1),hs=q1(D.hs||1),clw=D.claw||1,rr=(a,b)=>a+(b-a)*rnd();
const sk=M(D.skin),sk2=M(D.skin2||D.skin),fl=M(D.flesh),bn=M(D.bone||0xd9d2bc),cl=M(D.cloth),dk=P1(new THREE.MeshBasicMaterial({color:0x120404})),ey=new THREE.MeshBasicMaterial({color:D.eye});
const Sp=(r,m,sx=1,sy=1,sz=1,w=7,h=5)=>{r=Math.round(r*100)/100;const o=new THREE.Mesh(GEO('s'+r+w+h,()=>new THREE.SphereGeometry(r,w,h)),m);o.scale.set(sx,sy,sz);return o};
const Lb=(len,r0,r1,m)=>{len=Math.round(len*100)/100;r0=Math.round(r0*1000)/1000;r1=Math.round(r1*1000)/1000;return new THREE.Mesh(GEO('l'+len+'_'+r0+'_'+r1,()=>{const q=new THREE.CylinderGeometry(r1,r0,len,7);q.translate(0,-len/2,0);return q}),m)};
const Bx=(w,h,d,m)=>new THREE.Mesh(bx3(Math.round(w*1000)/1000,Math.round(h*1000)/1000,Math.round(d*1000)/1000),m);
const Cn=(r,h,m)=>{r=Math.round(r*1000)/1000;h=Math.round(h*100)/100;return new THREE.Mesh(GEO('k'+r+'_'+h,()=>{const q=new THREE.ConeGeometry(r,h,5);q.translate(0,h/2,0);return q}),m)};
const add=(p,o,x=0,y=0,z=0)=>{o.position.set(x,y,z);p.add(o);return o};
const hips=new THREE.Group();hips.position.y=.98*ll;g.add(hips);add(hips,Sp(.19,fl,1.25*ts,.7,.9));
const leg=s=>{const th=new THREE.Group();th.position.set(s*.12*ts,-.02,0);th.add(Lb(.5*ll,.1,.07,sk2));th.add(Sp(.075,sk,1,1,1,6,4));const sh=new THREE.Group();sh.position.y=-.5*ll;sh.add(Lb(.48*ll,.065,.045,fl));add(sh,Bx(.1,.06,.22,bn),0,-.5*ll,.06);th.add(sh);hips.add(th);return[th,sh]};
const[thL,shL]=leg(-1),[thR,shR]=leg(1);
const spine=new THREE.Group();hips.add(spine);spine.rotation.x=D.hunch;
const chest=add(spine,Sp(.27,sk,1.1*ts,1.3,.8*ts,8,6),0,.4,0);add(spine,Sp(.2,fl,ts,1,.9),0,.14,.04);
if(D.ribs){for(let i=0;i<4;i++)add(spine,Bx(.42*ts-i*.03,.022,.07,bn),0,.28+i*.075,.2*ts-i*.02);for(let i=0;i<6;i++)add(spine,Sp(.03,bn,1,1,1,5,4),0,.08+i*.1,-.2*ts)}
if(D.clothes){add(spine,Bx(.52*ts,.36,.36*ts,cl),0,.3,0);for(let i=0;i<4;i++)add(spine,Bx(.1,.14,.03,cl),-.18+i*.12,.08,.17)}
const SPK=D.spikes||0;for(let i=0;i<SPK;i++){const c=add(spine,Cn(.045,.2+rnd()*.14,bn),rr(-.05,.05),.1+i*(.62/SPK),-.18*ts);c.rotation.x=-1.25-rnd()*.3}
for(let i=0;i<(D.tumors||0);i++)add(spine,Sp(rr(.05,.11),rnd()<.5?fl:sk2,1,1,1,6,4),rr(-.2,.2)*ts,rr(.1,.65),rr(-.18,.2));
const head=new THREE.Group();add(spine,head,0,.8,.06);head.scale.setScalar(hs);add(head,Sp(.15,sk,.95,1.15,1.05,8,6),0,.12,0);
const E=D.eyes||2,ep=E==1?[[0,.17]]:E==2?[[-.06,.16],[.06,.16]]:E==3?[[-.06,.16],[.06,.16],[0,.27]]:[[-.06,.16],[.06,.16],[-.035,.25],[.035,.25]];
const socket=M(0x211d1b),brow=M(D.cloth),nose=M(D.skin),mouth=M(0x171313);
for(const[ex,eyy]of ep){add(head,Sp(.05,socket,1.1,1.05,.5,6,4),ex,eyy,.125);add(head,Sp(E==1?.05:.027,ey,1,.85,.65,6,4),ex,eyy+.005,.15)}
if(E==2||E==3)for(const side of[-1,1]){const br=add(head,Bx(.09,.025,.035,brow),side*.06,.225,.13);br.rotation.z=side*(t==1?-.22:.12)}
for(const side of[-1,1])add(head,Sp(.045,sk,1,.85,.8,6,4),side*.105,.07,.015);
add(head,Sp(.035,nose,.8,1.4,1,6,4),0,.105,.16);add(head,Bx(.16,.025,.025,mouth),0,.045,.157);add(head,Bx(.2,.03,.05,dk),0,.21,.12);
const jaw=new THREE.Group();add(head,jaw,0,.02,.04);jaw.scale.set(1,D.jaw||1,D.jaw||1);add(jaw,Bx(.14,.05,.17,fl),0,-.03,.07);for(let i=0;i<5;i++)add(jaw,Cn(.013,.05,bn),-.05+i*.025,0,.13);
for(let i=0;i<5;i++){const c=add(head,Cn(.013,.05,bn),-.05+i*.025,.01,.13);c.rotation.x=PI}
const HN=D.horns||0;for(let i=0;i<HN;i++){const side=i%2?1:-1,lv=i>>1,h=add(head,Cn(.055-.008*lv,.3-.06*lv,bn),side*(.1-.025*lv),.24+lv*.04,-.03*lv);h.rotation.z=-side*(.6-.12*lv);h.rotation.x=-lv*.25}
if(t==2)add(spine,Bx(.5*ts,.18,.1,bn),0,.52,.22);
const arm=(s,aL)=>{const ua=new THREE.Group();ua.position.set(s*D.sw,.66,0);add(ua,Sp(.085,sk2));ua.add(Lb(.4*aL,.075*D.ar,.055*D.ar,sk2));const el=new THREE.Group();el.position.y=-.4*aL;add(el,Sp(.055,sk,1,1,1,5,4));el.add(Lb(.4*aL,.055*D.ar,.04*D.ar,fl));const hd=new THREE.Group();hd.position.y=-.4*aL;add(hd,Sp(.05*D.ar,sk,1,1.3,1,5,4));for(let i=0;i<3;i++){const c=add(hd,Cn(.012,.14*clw,bn),(i-1)*.03,-.05,.02);c.rotation.x=PI+.5}el.add(hd);ua.add(el);spine.add(ua);if(t==2)for(let i=0;i<3;i++){const c=add(ua,Cn(.04,.2,bn),s*.05,.06,(i-1)*.08);c.rotation.z=-s*1.2}return[ua,el]};
const[uaL,elL]=arm(-1,alL),[uaR,elR]=arm(1,alR);
const nd={head:{o:head,f:.35,r:.2*hs,cy:.12,m:2.2},uaL:{o:uaL,f:.22,r:.14,cy:-.2*alL,k:['elL'],m:.7},elL:{o:elL,f:.2,r:.12,cy:-.22*alL,m:.7},uaR:{o:uaR,f:.22,r:.14,cy:-.2*alR,k:['elR'],m:.7},elR:{o:elR,f:.2,r:.12,cy:-.22*alR,m:.7},
thL:{o:thL,f:.28,r:.15,cy:-.25*ll,k:['shL'],m:.7},shL:{o:shL,f:.25,r:.13,cy:-.24*ll,m:.7},thR:{o:thR,f:.28,r:.15,cy:-.25*ll,k:['shR'],m:.7},shR:{o:shR,f:.25,r:.13,cy:-.24*ll,m:.7},torso:{o:chest,r:.32*ts,cy:0,t:1,m:1},hips:{o:hips,r:.26*ts,cy:0,t:1,m:1}};
g.scale.setScalar(D.sc);return{g,mats,nd,u:{hips,spine,head,jaw,uaL,elL,uaR,elR,thL,shL,thR,shR,hunch:D.hunch,hipY:.98*ll,ll}}}
function spawnMon(x,y){let t=0;const q=rnd();if(q<Math.min(.2,.035*round))t=2;else if(q<.24+.01*round)t=1;if(round<3&&t==2)t=0;const D=genMonster(t),hp=D.hp*(1+.16*(round-1)),b=mkMon(t,D);scene.add(b.g);
for(const k in b.nd)if(b.nd[k].f)b.nd[k].hp=b.nd[k].f*hp;mons.push({...b,x,y,t,D,hp,mhp:hp,sp:D.sp,r:D.r,sc:D.sc,dm:D.dm*(1+.09*round),v:D.v,frag:hp<=46,fl:0,cd:.8,kx:0,ky:0,ph:rnd()*9,legs:0,fl2:0,aiT:0,aiDist:0,stuck:0,lunge:0,stag:0,spasm:0});tone('sawtooth',Math.max(50,120/D.sc),40,.5,.1)}
function MON_PACE(){return Math.min(1.95,.88+.065*(round-1))*(1+.5*((1+.07*UP.spd)*(1+.3*(P.run||0))-1))}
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
function detach(m,k,dir,pw){const n=m.nd[k];if(n.gone||n.t)return;n.gone=1;(n.k||[]).forEach(q=>m.nd[q].gone=1);const o=n.o,par=o.parent,lp=o.position.clone();
o.updateMatrixWorld(true);o.getWorldPosition(_v);const wx=_v.x,wy=_v.y,wz=_v.z;scene.attach(o);debris(o,dir,pw,n.r*m.sc,0);
spray(wx,wy,wz,dir.x,.25,dir.z,10+n.r*24,2.2+pw*.2);chunks(wx,wy,wz,2,1.8,[new THREE.Color(0x5b554b),new THREE.Color(0x827b6d),BONE],.08,0);sfx('gib');decal(wx,wz,.25+rnd()*.3,BCOL[rnd()*4|0],1);
m.legs=(m.nd.thL.gone||m.nd.shL.gone?1:0)+(m.nd.thR.gone||m.nd.shR.gone?1:0);
if(!m.dying)addStump(m,par,lp,n.r,k,dir);flyTrail(o)}
function killMon(m,dir,pw){if(typeof missionProgress==='function')missionProgress('hunt');mons.splice(mons.indexOf(m),1);m.dying=1;for(const k in m.nd)if(!m.nd[k].t&&!m.nd[k].gone)detach(m,k,dir,pw*(.6+rnd()*.8));
const h=m.u.hips;h.updateMatrixWorld(true);h.getWorldPosition(_v);const x=_v.x,y=_v.y,z=_v.z;scene.attach(h);debris(h,dir,pw*.5,.45*m.sc,0);scene.remove(m.g);
spray(x,y,z,dir.x,.35,dir.z,14,pw*1.05+2.1);for(let i=0;i<3;i++){const ang=i*2.094+rnd()*.5;spray(x,y+.2,z,Math.cos(ang),.25,Math.sin(ang),3,pw+1.8)}
chunks(x,y+.3,z,4,2.1,[new THREE.Color(0x5b554b),new THREE.Color(0x827b6d),BONE],.10,0);sfx('gib');
const d=Math.hypot(x-P.x,z-P.y);if(d<5){P.blood=Math.min(1,P.blood+.45)}P.shake=Math.max(P.shake,.32);gain(Math.round(m.v*(1+.2*UP.gold)));WP.forEach(w=>{if(w.own)w.r=Math.min(w.mx,w.r+Math.ceil(w.mag*.3))});hud()}
function hitMon(m,k,dmg,dir,pt,w){const n=m.nd[k];dmg*=n.m;m.hp-=dmg;m.fl2=.07;m.mats.forEach(x=>x.emissive.setHex(0x883322));m.kx+=dir.x*w.kb*2;m.ky+=dir.z*w.kb*2;P.hm=.15;m.stag=Math.max(m.stag||0,.22+Math.min(.3,dmg*.01));
spray(pt.x,pt.y,pt.z,dir.x,.1,dir.z,3+Math.min(14,dmg*.5),3+w.pw*.4);
if(!n.t){if(m.frag&&!n.gone)n.hp=-1;else n.hp-=dmg;if(n.hp<=0&&!n.gone){detach(m,k,dir,w.pw*1.4);if(k=='head'){m.hp=-1;m.hs=1}}}
if(m.hp<=0)killMon(m,dir,w.pw*(1.3+Math.min(2,-m.hp/m.mhp*4)))}
