/* ================= geometria da cidade ================= */
class Geo{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[]}
quad(a,b,c,d,n,uv,col){const k=this.p.length/3;this.p.push(...a,...b,...c,...d);for(let i=0;i<4;i++){this.n.push(...n);this.c.push(...col)}this.u.push(...uv);this.i.push(k,k+1,k+2,k,k+2,k+3)}
mesh(m){const g=new THREE.BufferGeometry(),n=this.p.length/3;g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setIndex(new THREE.BufferAttribute(n>65535?new Uint32Array(this.i):new Uint16Array(this.i),1));return new THREE.Mesh(g,m)}}
function box(g,x0,y0,z0,x1,y1,z1,col,sc,m){const U=(a,b)=>[a/sc,y0/sc,b/sc,y0/sc,b/sc,y1/sc,a/sc,y1/sc];
if(m&1){g.quad([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0],U(z1,z0),col);g.quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],U(z0,z1),col);
g.quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],U(x0,x1),col);g.quad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1],U(x1,x0),col)}
if(m&2)g.quad([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0],[x0/sc,z1/sc,x1/sc,z1/sc,x1/sc,z0/sc,x0/sc,z0/sc],col)}
function signQ(g,dir,px,py,pz,w,h,cell){const hw=w/2,hh=h/2;let a,b,c,d,n;
if(dir=='W'){n=[-1,0,0];a=[px,py-hh,pz-hw];b=[px,py-hh,pz+hw];c=[px,py+hh,pz+hw];d=[px,py+hh,pz-hw]}
else if(dir=='E'){n=[1,0,0];a=[px,py-hh,pz+hw];b=[px,py-hh,pz-hw];c=[px,py+hh,pz-hw];d=[px,py+hh,pz+hw]}
else if(dir=='N'){n=[0,0,-1];a=[px+hw,py-hh,pz];b=[px-hw,py-hh,pz];c=[px-hw,py+hh,pz];d=[px+hw,py+hh,pz]}
else{n=[0,0,1];a=[px-hw,py-hh,pz];b=[px+hw,py-hh,pz];c=[px+hw,py+hh,pz];d=[px-hw,py+hh,pz]}
const u0=(cell%4)/4,v1=1-(cell>>2)/8;g.quad(a,b,c,d,n,[u0,v1-.125,u0+.25,v1-.125,u0+.25,v1,u0,v1],[1,1,1])}
const addTopFace=(g,x0,z0,x1,z1,y,col)=>g.quad([x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],[0,1,0],[0,0,1,0,1,1,0,1],col);
const mark=(x0,z0,x1,z1,v)=>{for(let z=Math.floor(z0);z<Math.ceil(z1);z++)for(let x=Math.floor(x0);x<Math.ceil(x1);x++)if(x>=0&&z>=0&&x<N&&z<N)map[z*N+x]=v};
const freeR=(x0,z0,x1,z1)=>{for(let z=Math.floor(z0);z<Math.ceil(z1);z++)for(let x=Math.floor(x0);x<Math.ceil(x1);x++)if(x<0||z<0||x>=N||z>=N||map[z*N+x])return false;return true};
const nearSpawn=(x,z)=>Math.hypot(x-(ST.x0-3),z-(ST.z0+4.5))<9;
function addSpec(k,x,z,r=0,v=0){const s={k,x,z,r,v,hp:PD[k].hp,dead:0,obj:null,cells:null};specs.push(s);return s}
function clearWorld(){if(cityG){scene.remove(cityG);cityG.traverse(o=>{if(o.geometry)o.geometry.dispose()})}if(upperG){scene.remove(upperG)}if(storeG)scene.remove(storeG);
upperG=null;portalObj=null;dungeonMap=null;upperMap=null;worldLevel='lower';for(const m of mons)scene.remove(m.g);mons=[];for(const d of debs)scene.remove(d.o);debs=[];for(const s of specs)if(s.obj)scene.remove(s.obj);specs=[];actP=[];bleeders=[];for(const f of fxs)scene.remove(f.m);fxs=[];
for(const e of shells)vS.remove(e.m);shells=[];if(ven){scene.remove(ven.g);ven=null}for(const p of[DROP,CHUNK])p.clear();for(let k=0;k<DECN;k++)DEC.setMatrixAt(k,ZERO);DEC.instanceMatrix.needsUpdate=true}
function buildCity(){
clearWorld();map=new Uint8Array(N*N);cityG=new THREE.Group();scene.add(cityG);
const GF=new Geo(),GC=new Geo(),GV=new Geo(),GP=new Geo(),GS=new Geo(),GG=new Geo(),GL=new Geo();
const CELL=6,COUNT=51,WALL=.8,WALL_H=4.4,OX=3,OZ=3;
const cells=Array.from({length:COUNT*COUNT},()=>({v:0,w:[1,1,1,1]}));
const dirs=[[0,-1,0,2],[1,0,1,3],[0,1,2,0],[-1,0,3,1]];
const stack=[{x:25,z:25}];cells[25*COUNT+25].v=1;
while(stack.length){const cur=stack[stack.length-1],opts=[];
 for(const [dx,dz,d,opp] of dirs){const x=cur.x+dx,z=cur.z+dz;if(x>=0&&z>=0&&x<COUNT&&z<COUNT&&!cells[z*COUNT+x].v)opts.push({x,z,d,opp})}
 if(!opts.length){stack.pop();continue}
 const n=opts[rnd()*opts.length|0],a=cells[cur.z*COUNT+cur.x],b=cells[n.z*COUNT+n.x];a.w[n.d]=0;b.w[n.opp]=0;b.v=1;stack.push({x:n.x,z:n.z});
}
// O corredor central vira uma pequena praça segura com acesso ao comerciante.
const room=(x,z)=>x>=25&&x<=26&&z>=25&&z<=26;
for(let z=0;z<COUNT;z++)for(let x=0;x<COUNT;x++){
 const c=cells[z*COUNT+x],x0=OX+x*CELL,z0=OZ+z*CELL;
 const wall=(ax,az,bx,bz)=>{box(GF,ax,0,az,bx,WALL_H,bz,[.38,.39,.4],5,1);mark(ax,az,bx,bz,1)};
 if(c.w[0]&&!room(x,z)&&!(z>0&&room(x,z-1)))wall(x0, z0, x0+CELL, z0+WALL);
 if(c.w[3]&&!room(x,z)&&!(x>0&&room(x-1,z)))wall(x0,z0,x0+WALL,z0+CELL);
 if(x==COUNT-1)wall(x0+CELL-WALL,z0,x0+CELL,z0+CELL);
 if(z==COUNT-1)wall(x0,z0+CELL-WALL,x0+CELL,z0+CELL);
}
// Paredão externo e piso contínuo.
box(GF,0,0,0,N,WALL_H,2,[.3,.31,.33],5,1);mark(0,0,N,2,1);
box(GF,0,0,N-2,N,WALL_H,N,[.3,.31,.33],5,1);mark(0,N-2,N,N,1);
box(GF,0,0,0,2,WALL_H,N,[.3,.31,.33],5,1);mark(0,0,2,N,1);
box(GF,N-2,0,0,N,WALL_H,N,[.3,.31,.33],5,1);mark(N-2,0,N,N,1);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(N,N),new THREE.MeshLambertMaterial({map:roadT}));
roadT.repeat.set(N/5,N/5);roadT.generateMipmaps=false;roadT.minFilter=THREE.NearestFilter;roadT.magFilter=THREE.NearestFilter;roadT.needsUpdate=true;floor.rotation.x=-PI/2;floor.position.set(N/2,GH,N/2);floor.frustumCulled=false;cityG.add(floor);
// Teto contínuo sobre os corredores: face inferior visível, concreto escuro.
concT.repeat.set(N/8,N/8);const ceiling=new THREE.Mesh(new THREE.PlaneGeometry(N,N),new THREE.MeshLambertMaterial({map:concT,color:0x777777,side:THREE.DoubleSide}));ceiling.rotation.x=PI/2;ceiling.position.set(N/2,5.15,N/2);ceiling.frustumCulled=false;cityG.add(ceiling);
// Textura simples de concreto nos muros e pequenas luzes de orientação.
const wallMat=P1(new THREE.MeshLambertMaterial({vertexColors:true}));
cityG.add(GF.mesh(wallMat));
for(let i=0;i<12;i++){
 const x=OX+(4+i*4)*CELL+CELL/2,z=OZ+(i%2?8:5)*CELL+CELL/2;
 if(x<N-4&&z<N-4){box(GV,x-.12,3.15,z-.12,x+.12,3.35,z+.12,[.72,.65,.42],2,3);}
}
/* A loja fica fora da dungeon. Guardamos o mapa inferior e construímos a área superior separadamente. */
dungeonMap=map;buildUpperWorld();map=dungeonMap;cityG.visible=true;upperG.visible=false;worldLevel='lower';
}

function buildUpperWorld(){
 upperMap=new Uint8Array(N*N);map=upperMap;upperG=new THREE.Group();scene.add(upperG);
 const GF=new Geo(),GS=new Geo(),GC=new Geo(),GV=new Geo(),GL=new Geo(),GG=new Geo();
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(N,N),new THREE.MeshLambertMaterial({color:0x89867e,map:concT}));ground.rotation.x=-PI/2;ground.position.set(N/2,GH,N/2);ground.frustumCulled=false;upperG.add(ground);
 const wall=(x0,z0,x1,z1)=>{box(GF,x0,0,z0,x1,4.6,z1,[.35,.36,.35],5,1);mark(x0,z0,x1,z1,1)};
 wall(58,58,254,61);wall(58,251,254,254);wall(58,58,61,254);wall(251,58,254,254);
 /* Caminho de pedra entre a loja e o portal. */
 box(GF,165,0,157,200,.12,163,[.42,.41,.37],5,2);
 for(let i=0;i<7;i++){const x=174+i*3.4;box(GV,x,0,151,x+.18,3.1,151.18,[.25,.26,.25],3,1);box(GL,x-.22,3.05,150.96,x+.4,3.2,151.25,[.75,.68,.48],3,1)}
 buildStore(GS,GC,GV,GL,GG,ST.x0,ST.z0);
 upperG.add(GF.mesh(P1(new THREE.MeshLambertMaterial({vertexColors:true}))));
 upperG.add(GS.mesh(P1(new THREE.MeshLambertMaterial({vertexColors:true}))));
 upperG.add(GC.mesh(P1(new THREE.MeshLambertMaterial({vertexColors:true}))));
 upperG.add(GV.mesh(P1(new THREE.MeshLambertMaterial({vertexColors:true}))));
 upperG.add(GL.mesh(P1(new THREE.MeshLambertMaterial({vertexColors:true}))));
 upperG.add(GG.mesh(P1(new THREE.MeshLambertMaterial({vertexColors:true}))));
 if(storeG)upperG.add(storeG);if(ven&&ven.g)upperG.add(ven.g);
 /* Portal de retorno: moldura de pedra, anéis concêntricos e núcleo violeta. */
 const px=portalPos.x,pz=portalPos.z,frame=P1(new THREE.MeshLambertMaterial({color:0x514b5b}));
 const pillar=(x)=>{const o=new THREE.Mesh(bx3(.48,4.5,.7),frame);o.position.set(x,2.25,pz);upperG.add(o)};pillar(px-1.55);pillar(px+1.55);
 const lintel=new THREE.Mesh(bx3(3.55,.55,.78),frame);lintel.position.set(px,4.45,pz);upperG.add(lintel);
 const portal=new THREE.Group();portal.position.set(px,2.15,pz-.42);portal.rotation.y=-PI/2;upperG.add(portal);
 const disc=new THREE.Mesh(new THREE.CircleGeometry(1.23,24),new THREE.MeshBasicMaterial({color:0x5814a8,transparent:true,opacity:.76,side:THREE.DoubleSide,depthWrite:false}));portal.add(disc);
 const inner=new THREE.Mesh(new THREE.CircleGeometry(.88,20),new THREE.MeshBasicMaterial({color:0x9b42ff,transparent:true,opacity:.42,side:THREE.DoubleSide,depthWrite:false}));inner.position.z=.012;portal.add(inner);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1.28,.13,8,24),new THREE.MeshBasicMaterial({color:0xb46aff}));ring.position.z=.025;portal.add(ring);
 const ring2=new THREE.Mesh(new THREE.TorusGeometry(.98,.045,6,20),new THREE.MeshBasicMaterial({color:0x6b28c5}));ring2.position.z=.03;portal.add(ring2);
 const glow=new THREE.PointLight(0x8c32ff,2.4,15,1.5);glow.position.set(px,2.1,pz-1.4);upperG.add(glow);
 portalObj=new THREE.Group();portalObj.add(portal);portalObj.userData={ring,ring2,glow};upperG.add(portalObj);
 mark(px-1.8,pz-.4,px-1.3,pz+.4,1);mark(px+1.3,pz-.4,px+1.8,pz+.4,1);
 upperG.visible=false;map=dungeonMap;
}
function enterUpperWorld(){if(!upperG||!upperMap)return;map=upperMap;cityG.visible=false;upperG.visible=true;worldLevel='upper';scene.fog.color.setHex(0x625c68);scene.fog.near=12;scene.fog.far=68;HL.intensity=1.25;DL.intensity=.95;if(ven)ven.seen=1;P.x=ST.x0-6;P.y=ST.z0+4;P.a=0;P.gy=GH;P.kx=P.ky=0;P.run=0;P.ba=0;P.ey=EYE;}
function enterLowerWorld(){if(!cityG||!dungeonMap)return;map=dungeonMap;upperG.visible=false;cityG.visible=true;worldLevel='lower';scene.fog.color.setHex(0x25282b);scene.fog.near=5;scene.fog.far=36;HL.intensity=1.05;DL.intensity=.75;wakeSequenceStarted=false;shopOpen=false;$('shop').style.display='none';$('be').style.display='none';$('portalBtn').style.display='none';P.x=ST.x0-6;P.y=ST.z0+1;P.a=0;P.gy=GH;P.kx=P.ky=0;P.run=0;P.ba=0;P.ey=EYE;next=0;spawnT=.8;startRound();banner('DESCENDO À DUNGEON');hud();}
function buildStore(GS,GC,GV,GL,GG,x0,z0){const wc=[1,1,1],H=4.2;
box(GS,x0,0,z0,x0+1,H,z0+3,wc,4,3);box(GS,x0,0,z0+6,x0+1,H,z0+8,wc,4,3);box(GS,x0,3,z0+3,x0+1,H,z0+6,wc,4,3);
box(GS,x0,0,z0,x0+11,H,z0+1,wc,4,3);box(GS,x0,0,z0+7,x0+11,H,z0+8,wc,4,3);box(GS,x0+10,0,z0,x0+11,H,z0+8,wc,4,3);
box(GC,x0-.1,H,z0-.1,x0+11.1,H+.2,z0+8.1,[.35,.35,.36],4,3);
mark(x0,z0,x0+1,z0+3,1);mark(x0,z0+6,x0+1,z0+8,1);mark(x0,z0,x0+11,z0+1,1);mark(x0,z0+7,x0+11,z0+8,1);mark(x0+10,z0,x0+11,z0+8,1);mark(x0+7,z0+2,x0+8.6,z0+6,1);
box(GV,x0+7,0,z0+2,x0+8.6,1.1,z0+6,[.28,.16,.08],4,3);box(GV,x0+1.2,0,z0+1,x0+9.8,.9,z0+1.7,[.2,.15,.1],4,3);box(GV,x0+1.2,1.7,z0+1,x0+9.8,1.78,z0+1.7,[.2,.15,.1],4,3);
for(let i=0;i<4;i++)box(GL,x0+1.8+i*2.4,H-.05,z0+3,x0+2.9+i*2.4,H,z0+5,[1,.97,.8],4,3);
box(GV,x0-.4,4.3,z0+1.8,x0,5.7,z0+6.2,[.08,.08,.1],4,1);signQ(GG,'W',x0-.41,5,z0+4,4.2,1.3,0);
storeG=new THREE.Group();scene.add(storeG);const fl=new THREE.Mesh(new THREE.PlaneGeometry(9,7),P1(new THREE.MeshLambertMaterial({map:carpT})));carpT.repeat.set(9,7);fl.rotation.x=-PI/2;fl.position.set(x0+5.5,GH+.02,z0+4);storeG.add(fl);
NOHAND=1;[mkShotgun(),mkSMG(),mkSSG(),mkRail()].forEach((w,i)=>{w.scale.setScalar(.9);w.rotation.y=PI/2;w.position.set(x0+2.4+i*2,1.95,z0+1.35);storeG.add(w)});NOHAND=0;
SL.position.set(x0+5.5,3.3,z0+4);ven={x:x0+9.3,z:z0+4,g:mkVendor(),seen:0};ven.g.position.set(ven.x,GH,ven.z);scene.add(ven.g)}
