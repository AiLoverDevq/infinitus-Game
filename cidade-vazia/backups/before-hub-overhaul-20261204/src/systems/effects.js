/* ================= gore: pools instanciados ================= */
const ZERO=new THREE.Matrix4().makeScale(0,0,0),_o=new THREE.Object3D(),_v=new THREE.Vector3(),WC=new THREE.Color(1,1,1),BCOL=[0x7a0b10,0x9c0e15,0x59060a,0xb5141b].map(c=>new THREE.Color(c)),SCORCH_COL=new THREE.Color(0x161414),FLC=[0x5b554b,0x827b6d,0x6a6257,0x756d61].map(c=>new THREE.Color(c)),BONE=new THREE.Color(0xe0dccc);
function mkBloodTex(){
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
 g.clearRect(0,0,64,64);
 const rad=g.createRadialGradient(32,32,2,32,32,22);
 rad.addColorStop(0,'rgba(255,255,255,1)');
 rad.addColorStop(.52,'rgba(255,255,255,.92)');
 rad.addColorStop(.78,'rgba(245,245,245,.52)');
 rad.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=rad;g.beginPath();g.arc(32,32,22,0,Math.PI*2);g.fill();
 for(let i=0;i<6;i++){
  const a=i*1.04+0.25,ox=32+Math.cos(a)*8.5,oy=32+Math.sin(a)*8.5,r=4.2+(i%3)*1.6;
  const sub=g.createRadialGradient(ox,oy,1,ox,oy,r);
  sub.addColorStop(0,'rgba(255,255,255,.9)');
  sub.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=sub;g.beginPath();g.arc(ox,oy,r,0,Math.PI*2);g.fill();
 }
 const t=new THREE.CanvasTexture(c);t.needsUpdate=true;return t;
}
const BLOOD_TEX=mkBloodTex();
const BLOOD_SPOTS=[];
function regBloodSpot(x,z,r){
 const nr=Math.max(.35,r);
 for(let i=BLOOD_SPOTS.length-1;i>=0;i--){
  const s=BLOOD_SPOTS[i],d=Math.hypot(x-s.x,z-s.z);
  if(d<(s.r+nr)*.72){
   const w=Math.min(.45,nr/(s.r+nr));
   s.x=lerp(s.x,x,w);s.z=lerp(s.z,z,w);
   s.r=Math.min(1.65,Math.max(s.r,d*.5+nr*.75));
   return s;
  }
 }
 const spot={x,z,r:nr};BLOOD_SPOTS.push(spot);if(BLOOD_SPOTS.length>140)BLOOD_SPOTS.shift();return spot;
}
window.hasBloodAt=function(x,z){for(let i=BLOOD_SPOTS.length-1;i>=0;i--){const s=BLOOD_SPOTS[i];if(Math.hypot(x-s.x,z-s.z)<=s.r)return true}return false};
function hasBloodAt(x,z){return window.hasBloodAt(x,z)}
class Pool{constructor(n,geo,mat){this.n=n;this.m=new THREE.InstancedMesh(geo,mat,n);this.m.frustumCulled=false;this.i=0;const f=()=>new Float32Array(n);this.px=f();this.py=f();this.pz=f();this.vx=f();this.vy=f();this.vz=f();this.rx=f();this.ry=f();this.rz=f();this.wx=f();this.wy=f();this.wz=f();this.s=f();this.l=f();this.st=new Uint8Array(n);this.kd=new Uint8Array(n);for(let k=0;k<n;k++){this.m.setMatrixAt(k,ZERO);this.m.setColorAt(k,WC)}scene.add(this.m)}
add(x,y,z,vx,vy,vz,s,col,life,kd=0){const k=this.i;this.i=(k+1)%this.n;this.px[k]=x;this.py[k]=y;this.pz[k]=z;this.vx[k]=vx;this.vy[k]=vy;this.vz[k]=vz;this.rx[k]=rnd()*6;this.ry[k]=rnd()*6;this.rz[k]=rnd()*6;this.wx[k]=(rnd()-.5)*14;this.wy[k]=(rnd()-.5)*14;this.wz[k]=(rnd()-.5)*14;this.s[k]=s;this.l[k]=life;this.st[k]=0;this.kd[k]=kd;this.m.setColorAt(k,col);this.m.instanceColor.needsUpdate=true}
clear(){this.l.fill(0);BLOOD_SPOTS.length=0;for(let k=0;k<this.n;k++)this.m.setMatrixAt(k,ZERO);this.m.instanceMatrix.needsUpdate=true;for(let k=0;k<WDECN;k++)WDEC.setMatrixAt(k,ZERO);WDEC.instanceMatrix.needsUpdate=true}
update(dt){let any=false;for(let k=0;k<this.n;k++){if(this.l[k]<=0)continue;any=true;const l=this.l[k]-=dt;let mvd=false;
if(!this.st[k]){mvd=true;this.vy[k]-=(this.kd[k]==1?13:12)*dt;this.px[k]+=this.vx[k]*dt;this.py[k]+=this.vy[k]*dt;this.pz[k]+=this.vz[k]*dt;this.rx[k]+=this.wx[k]*dt;this.ry[k]+=this.wy[k]*dt;this.rz[k]+=this.wz[k]*dt;
if(solidAt(this.px[k],this.pz[k])){const nx=solidAt(this.px[k],this.pz[k]-this.vz[k]*dt)?0:(this.vx[k]>0?-1:1),nz=nx?0:(this.vz[k]>0?-1:1);if(this.kd[k]==1){wallDecal(this.px[k]-this.vx[k]*dt*.4,this.py[k],this.pz[k]-this.vz[k]*dt*.4,nx,nz,this.s[k]*(1.6+rnd()*1.6),BCOL[rnd()*4|0]);this.l[k]=0;this.m.setMatrixAt(k,ZERO);continue}
this.px[k]-=this.vx[k]*dt;this.pz[k]-=this.vz[k]*dt;this.vx[k]*=-.4;this.vz[k]*=-.4}
const g=gY(this.px[k],this.pz[k]),r=this.s[k]*.5;if(this.py[k]<g+r){if(this.kd[k]==1){decal(this.px[k],this.pz[k],this.s[k]*(1.6+rnd()*2.1),BCOL[rnd()*4|0],1);this.l[k]=0;this.m.setMatrixAt(k,ZERO);continue}
this.py[k]=g+r;this.vy[k]*=-.35;this.vx[k]*=.6;this.vz[k]*=.6;this.wx[k]*=.5;this.wy[k]*=.5;this.wz[k]*=.5;if(Math.abs(this.vy[k])<.9){this.st[k]=1;if(this.kd[k]==2&&rnd()<.25)decal(this.px[k],this.pz[k],.18+rnd()*.2,BCOL[rnd()*4|0],1)}}}
if(mvd||l<2){const sc=l<2?this.s[k]*Math.max(l/2,0):this.s[k];_o.position.set(this.px[k],this.py[k],this.pz[k]);_o.rotation.set(this.rx[k],this.ry[k],this.rz[k]);if(this.kd[k]==1){const spLen=Math.hypot(this.vx[k],this.vy[k],this.vz[k]),stretch=Math.min(2.2,1+spLen*.06),rad=Math.max(.55,sc*(1.06-(stretch-1)*.16));_o.scale.set(rad,sc*stretch,rad)}else{_o.scale.setScalar(sc)}_o.updateMatrix();this.m.setMatrixAt(k,l<=0?ZERO:_o.matrix)}}
if(any)this.m.instanceMatrix.needsUpdate=true}}
const dropGeo=new THREE.SphereGeometry(.55,8,6);dropGeo.scale(.85,1.25,.85);
const DROP=new Pool(480,dropGeo,P1(new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x1c0103,shininess:40}))),CHUNK=new Pool(380,new THREE.IcosahedronGeometry(.72,1),P1(new THREE.MeshLambertMaterial({color:0xffffff})));
const DECN=520,DEC=new THREE.InstancedMesh(new THREE.CircleGeometry(1,20),P1(new THREE.MeshBasicMaterial({map:BLOOD_TEX,color:0xffffff,transparent:true,opacity:.72,alphaTest:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),DECN);DEC.frustumCulled=false;for(let k=0;k<DECN;k++){DEC.setMatrixAt(k,ZERO);DEC.setColorAt(k,WC)}scene.add(DEC);let di=0;
const WDECN=360,WDEC=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),P1(new THREE.MeshBasicMaterial({map:BLOOD_TEX,color:0xffffff,transparent:true,opacity:.68,alphaTest:.42,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),WDECN);WDEC.frustumCulled=false;for(let k=0;k<WDECN;k++){WDEC.setMatrixAt(k,ZERO);WDEC.setColorAt(k,WC)}scene.add(WDEC);let wdi=0;
function decal(x,z,s,col,blood=0){const k=di++%DECN;_o.position.set(x,gY(x,z)+.02+(k%9)*.0007,z);_o.rotation.set(-PI/2,0,rnd()*6.28);_o.scale.set(s*(.85+rnd()*.4),s*(.65+rnd()*.45),1);_o.updateMatrix();DEC.setMatrixAt(k,_o.matrix);DEC.setColorAt(k,col);DEC.instanceMatrix.needsUpdate=true;DEC.instanceColor.needsUpdate=true;if(blood)regBloodSpot(x,z,s*.85)}
function wallDecal(x,y,z,nx,nz,s,col){if(!nx&&!nz)return;const k=wdi++%WDECN,off=.03+(k%7)*.002;_o.position.set(x+nx*off,Math.max(gY(x,z)+.12,Math.min(4.2,y)),z+nz*off);_o.rotation.set(0,nx?Math.PI/2:0,0);_o.scale.set(s*(.75+rnd()*.4),s*(.55+rnd()*.55),1);_o.updateMatrix();WDEC.setMatrixAt(k,_o.matrix);WDEC.setColorAt(k,col);WDEC.instanceMatrix.needsUpdate=true;WDEC.instanceColor.needsUpdate=true}
function spray(x,y,z,dx,dy,dz,n,pw){const cnt=Math.max(1,Math.round(n*.55));for(let i=0;i<cnt;i++){const sp=pw*(.35+rnd()*.95),a=rnd()*6.28,r=rnd();DROP.add(x,y,z,dx*sp+Math.cos(a)*r*pw*.5,dy*sp+rnd()*pw*.45+.35,dz*sp+Math.sin(a)*r*pw*.5,.045+rnd()*.055,BCOL[rnd()*4|0],1.05+rnd()*.45,1)}}
function chunks(x,y,z,n,pw,cols,sz=.15,kd=2){for(let i=0;i<n;i++)CHUNK.add(x,y,z,(rnd()-.5)*pw,rnd()*pw*.7+1,(rnd()-.5)*pw,sz*(.4+rnd()),cols[rnd()*cols.length|0],4+rnd()*2,kd)}
/* debris grandes (membros, peças de props) */
function debris(o,dir,pw,r,bl){debs.push({o,life:0,vx:dir.x*pw*(.4+rnd()*.6)+(rnd()-.5)*pw*.5,vy:2+rnd()*pw*.4,vz:dir.z*pw*(.4+rnd()*.6)+(rnd()-.5)*pw*.5,wx:(rnd()-.5)*10,wy:(rnd()-.5)*10,wz:(rnd()-.5)*10,r,bl,bt:0,rest:0});if(debs.length>75){const d=debs.shift();scene.remove(d.o)}}
function updDebris(dt){for(let i=debs.length-1;i>=0;i--){const d=debs[i];d.life+=dt;if(d.life>5.5){scene.remove(d.o);debs.splice(i,1);continue}if(d.rest)continue;const o=d.o,p=o.position;d.vy-=14*dt;const nx=p.x+d.vx*dt,nz=p.z+d.vz*dt;if(solidAt(nx,nz)){d.vx*=-.4;d.vz*=-.4}else{p.x=nx;p.z=nz}p.y+=d.vy*dt;o.rotation.x+=d.wx*dt;o.rotation.y+=d.wy*dt;o.rotation.z+=d.wz*dt;
const gy=gY(p.x,p.z)+d.r*.6;if(p.y<gy){p.y=gy;d.vy*=-.3;d.vx*=.55;d.vz*=.55;d.wx*=.5;d.wy*=.5;d.wz*=.5;if(Math.abs(d.vy)<1.3&&Math.hypot(d.vx,d.vz)<1.2){d.rest=1;}}
}}
function updBleed(dt){for(let i=bleeders.length-1;i>=0;i--){const b=bleeders[i];b.t-=dt;if(b.t<=0||!b.o.parent){if(b.o.parent)b.o.parent.remove(b.o);bleeders.splice(i,1)}}}
