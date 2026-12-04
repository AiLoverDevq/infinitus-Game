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
upperG=null;portalObj=null;dungeonMap=null;upperMap=null;worldLevel='lower';if(typeof clearMissionItems==='function')clearMissionItems();for(const m of mons)scene.remove(m.g);mons=[];for(const d of debs)scene.remove(d.o);debs=[];for(const s of specs)if(s.obj)scene.remove(s.obj);specs=[];actP=[];bleeders=[];for(const f of fxs)scene.remove(f.m);fxs=[];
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
const floor=new THREE.Mesh(new THREE.PlaneGeometry(N,N),new THREE.MeshLambertMaterial({map:roadT,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}));
roadT.repeat.set(N/5,N/5);roadT.generateMipmaps=false;roadT.minFilter=THREE.NearestFilter;roadT.magFilter=THREE.NearestFilter;roadT.needsUpdate=true;floor.rotation.x=-PI/2;floor.position.set(N/2,GH-.015,N/2);floor.frustumCulled=false;cityG.add(floor);
// Teto contínuo sobre os corredores: face inferior visível, concreto escuro.
concT.repeat.set(N/8,N/8);const ceiling=new THREE.Mesh(new THREE.PlaneGeometry(N,N),new THREE.MeshLambertMaterial({map:concT,color:0x777777,side:THREE.FrontSide}));ceiling.rotation.x=PI/2;ceiling.position.set(N/2,5.15,N/2);ceiling.frustumCulled=false;cityG.add(ceiling);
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

function upperMat(color,rough=.82,metal=0,emissive=0){
 return new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal,emissive,emissiveIntensity:emissive?1.4:0});
}
function upperMesh(g,geo,material,x,y,z,ry=0){
 const o=new THREE.Mesh(geo,material);o.position.set(x,y,z);o.rotation.y=ry;g.add(o);return o;
}
function upperBlock(g,w,h,d,color,x,y,z,ry=0){
 return upperMesh(g,bx3(w,h,d),upperMat(color),x,y,z,ry);
}
function upperSign(g,title,sub,x,y,z,face='west',width=3.8){
 const c=document.createElement('canvas');c.width=384;c.height=128;const q=c.getContext('2d');
 q.fillStyle='#211f1b';q.fillRect(0,0,384,128);q.strokeStyle='#b69b65';q.lineWidth=7;q.strokeRect(8,8,368,112);
 q.fillStyle='#e7d6ad';q.textAlign='center';q.font='bold 34px Georgia';q.fillText(title,192,58);
 q.fillStyle='#b6aa91';q.font='16px sans-serif';q.fillText(sub,192,91);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestFilter;
 const m=new THREE.MeshBasicMaterial({map:t});const o=new THREE.Mesh(new THREE.PlaneGeometry(width,1.28),m);
 o.position.set(x,y,z);
 if(face==='west')o.rotation.y=-PI/2;
 else if(face==='east')o.rotation.y=PI/2;
 else if(face==='north')o.rotation.y=PI;
 else if(face==='south')o.rotation.y=0;
 g.add(o);return o;
}
function upperLamp(g,x,z){
 const iron=upperMat(0x292b2d,.5,.72),glass=new THREE.MeshBasicMaterial({color:0xffd99a});
 upperBlock(g,.52,.22,.52,0x353637,x,.12,z);
 upperMesh(g,new THREE.CylinderGeometry(.07,.11,3.25,7),iron,x,1.82,z);
 upperBlock(g,.34,.12,.34,0x7a6848,x,3.45,z);
 upperBlock(g,.62,.12,.62,0x292b2d,x,3.58,z);
 upperMesh(g,new THREE.BoxGeometry(.34,.42,.34),glass,x,3.82,z);
 upperBlock(g,.72,.12,.72,0x292b2d,x,4.06,z);
 const l=new THREE.PointLight(0xffd39a,.8,13,1.5);l.position.set(x,3.7,z);g.add(l);mark(x-.38,z-.38,x+.38,z+.38,1);
}
function upperTree(g,x,z,scale=1){
 const trunk=upperMat(0x55402e),leaf1=upperMat(0x344b3a),leaf2=upperMat(0x536448);
 upperMesh(g,new THREE.CylinderGeometry(.2*scale,.3*scale,2.1*scale,6),trunk,x,1.05*scale,z);
 upperMesh(g,new THREE.IcosahedronGeometry(1.1*scale,1),leaf1,x,2.35*scale,z);
 upperMesh(g,new THREE.IcosahedronGeometry(.72*scale,0),leaf2,x+.42*scale,2.55*scale,z-.18*scale);
 mark(x-.45*scale,z-.45*scale,x+.45*scale,z+.45*scale,1);
}
function upperBench(g,x,z,ry=0){
 upperBlock(g,2.25,.16,.58,0x735333,x,.72,z,ry);
 upperBlock(g,2.25,.13,.16,0x4e3927,x,.96,z,ry);
 for(const side of[-.82,.82]){upperBlock(g,.14,.66,.48,0x292d2e,x+side*Math.cos(ry),.34,z+side*Math.sin(ry),ry);upperBlock(g,.13,.12,.52,0x292d2e,x+side*Math.cos(ry),.12,z+side*Math.sin(ry),ry)}mark(x-1.2,z-.42,x+1.2,z+.42,1);
}
function upperPlanter(g,x,z){
 upperBlock(g,2.1,.48,1.35,0x55534b,x,.24,z);
 upperBlock(g,1.86,.08,1.1,0x302b25,x,.5,z);
 upperBlock(g,1.75,.16,1.02,0x40372b,x,.57,z);
 const leaf=upperMat(0x64734b);
 for(let i=0;i<5;i++){const a=i*1.256;upperMesh(g,new THREE.ConeGeometry(.22,.72,5),leaf,x+Math.cos(a)*.48,.94,z+Math.sin(a)*.28)}mark(x-1.1,z-.72,x+1.1,z+.72,1);
}
function upperFountain(g,x,z){
 const stone=upperMat(0x77736a),edge=upperMat(0xaaa18d),water=new THREE.MeshBasicMaterial({color:0x789ca2,transparent:true,opacity:.78});
 upperMesh(g,new THREE.CylinderGeometry(2.1,2.25,.35,12),stone,x,.18,z);
 upperMesh(g,new THREE.CylinderGeometry(1.86,1.86,.12,16),edge,x,.39,z);
 upperMesh(g,new THREE.CylinderGeometry(1.62,1.62,.08,20),water,x,.46,z);
 upperMesh(g,new THREE.CylinderGeometry(.48,.62,1.45,8),stone,x,1.15,z);
 upperMesh(g,new THREE.CylinderGeometry(.95,.95,.14,12),edge,x,1.82,z);
 upperMesh(g,new THREE.IcosahedronGeometry(.42,1),upperMat(0x8fb8c2,.2,.3,0x173f4c),x,2.15,z);
 const light=new THREE.PointLight(0x7caebc,.55,7,1.6);light.position.set(x,1.8,z);g.add(light);mark(x-2.3,z-2.3,x+2.3,z+2.3,1);
}
function upperCanopy(g,x,z){
 const post=upperMat(0x4a4034),wood=upperMat(0x65472f),roof=upperMat(0x5d6256);
 for(const dx of[-2,2])for(const dz of[-1.25,1.25])upperBlock(g,.16,3,.16,0x4a4034,x+dx,1.5,z+dz);
 upperBlock(g,4.5,.22,3,0x5d6256,x,3.05,z);
 upperBlock(g,4.7,.12,.18,0x65472f,x,2.82,z-1.35);
 upperBlock(g,4.7,.12,.18,0x65472f,x,2.82,z+1.35);
 upperBench(g,x,z+.45,0);
 upperSign(g,'ABRIGO','PONTO DE DESCANSO',x,2.55,z-1.36,'north',3.4);mark(x-2.3,z-1.5,x+2.3,z+1.5,1);
}
function buildUpperWorld(){
 upperMap=new Uint8Array(N*N);map=upperMap;upperG=new THREE.Group();scene.add(upperG);
 const GF=new Geo(),GS=new Geo(),GC=new Geo(),GV=new Geo(),GL=new Geo(),GG=new Geo();
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(N,N),new THREE.MeshLambertMaterial({color:0x9b978d,map:concT,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}));
 ground.rotation.x=-PI/2;ground.position.set(N/2,GH-.015,N/2);ground.frustumCulled=false;upperG.add(ground);
 const wall=(x0,z0,x1,z1)=>{box(GF,x0,0,z0,x1,4.8,z1,[.34,.35,.34],5,1);mark(x0,z0,x1,z1,1)};
 wall(120,120,232,123);wall(120,197,232,200);
 wall(120,123,123,151);wall(120,169,123,197);wall(229,123,232,197);
 box(GF,133,0,139,221,.13,183,[.48,.47,.43],5,2);
 box(GF,164,0,166,205,.18,179,[.57,.55,.49],5,2);
 box(GF,151,0,153,169,.16,167,[.55,.53,.47],5,2);
 for(let x=140;x<220;x+=8)box(GF,x,0,140,x+.07,.16,183,[.36,.36,.34],2,2);
 for(let z=143;z<183;z+=8)box(GF,133,0,z,221,.16,z+.07,[.36,.36,.34],2,2);
 upperBlock(upperG,1.1,5.2,1.2,0x55534d,123.2,2.6,160);
 upperBlock(upperG,1.1,5.2,1.2,0x55534d,123.2,2.6,169);
 upperBlock(upperG,1.4,.7,11.5,0x4b4944,123.2,5.05,164.5);
 upperSign(upperG,'REFÚGIO','ZONA SEGURA',123.75,4.95,164.5,'west',4.8);
 upperLamp(upperG,174,147);upperLamp(upperG,188,147);upperLamp(upperG,214,170);upperLamp(upperG,145,181);upperFountain(upperG,184,151);upperCanopy(upperG,210,151);
 upperTree(upperG,139,148,1.1);upperTree(upperG,139,175,1.05);upperTree(upperG,216,147,1.1);upperTree(upperG,216,183,1.15);
 upperPlanter(upperG,172,174);upperPlanter(upperG,185,174);upperPlanter(upperG,207,147);
 upperBench(upperG,178,179,0);upperBench(upperG,193,179,0);
 for(const [x,z] of [[132,143],[132,147],[221,184],[217,184],[145,188]]){
  upperBlock(upperG,1.1,1.05,1.1,0x64482e,x,.52,z);
  upperBlock(upperG,1.14,.1,1.14,0x332a22,x,1.08,z);
  upperBlock(upperG,.09,1.1,1.15,0x98764b,x,.54,z);mark(x-.6,z-.6,x+.6,z+.6,1);
 }
 upperSign(upperG,'ESPAÇO VAZIO','ARMAS  ·  SUPRIMENTOS',155.45,5.05,160,'west',5.2);
 buildStore(GS,GC,GV,GL,GG,ST.x0,ST.z0);
 upperBlock(upperG,.5,.16,4.4,0x75533a,155.45,3.9,160);
 upperBlock(upperG,.12,1.65,1.35,0x526a70,155.42,2.15,157.5);
 upperBlock(upperG,.12,1.65,1.35,0x526a70,155.42,2.15,162.5);
 upperBlock(upperG,.18,1.85,1.55,0x8c7958,155.35,2.15,157.5);
 upperBlock(upperG,.18,1.85,1.55,0x8c7958,155.35,2.15,162.5);
 upperBlock(upperG,.1,2.6,.12,0x3a3028,155.35,1.3,159);
 upperBlock(upperG,.1,2.6,.12,0x3a3028,155.35,1.3,161);
 upperG.add(GF.mesh(P1(new THREE.MeshLambertMaterial({vertexColors:true}))));
 upperG.add(GS.mesh(P1(new THREE.MeshLambertMaterial({vertexColors:true}))));
 upperG.add(GC.mesh(P1(new THREE.MeshLambertMaterial({vertexColors:true}))));
 upperG.add(GV.mesh(P1(new THREE.MeshLambertMaterial({vertexColors:true}))));
 upperG.add(GL.mesh(P1(new THREE.MeshLambertMaterial({vertexColors:true}))));
 upperG.add(GG.mesh(P1(new THREE.MeshLambertMaterial({vertexColors:true}))));
 if(storeG)upperG.add(storeG);if(ven&&ven.g)upperG.add(ven.g);
 const px=portalPos.x,pz=portalPos.z;
 upperBlock(upperG,7.2,.35,5.6,0x403d45,px,.18,pz);
 upperBlock(upperG,5.8,.22,4.4,0x625c67,px,.43,pz);
 for(let i=0;i<3;i++)upperBlock(upperG,1.05,.12+i*.12,4.6-i*.55,0x59535e,px-3.05+i*.72,.08+i*.12,pz);
 upperBlock(upperG,.7,4.9,.95,0x55515b,px-1.85,2.75,pz);
 upperBlock(upperG,.7,4.9,.95,0x55515b,px+1.85,2.75,pz);
 upperBlock(upperG,4.55,.72,1.0,0x55515b,px,5.15,pz);
 for(const side of[-1,1]){
  upperBlock(upperG,.18,4.15,1.02,0xa28a63,px+side*1.43,2.55,pz-.04);
  for(let y=1.1;y<4.5;y+=.82)upperBlock(upperG,.78,.09,1.08,0x887354,px+side*1.85,y,pz);
  upperMesh(upperG,new THREE.IcosahedronGeometry(.28,0),upperMat(0x9c835d,.35,.7),px+side*2.5,4.9,pz);
 }
 const pc=document.createElement('canvas');pc.width=128;pc.height=128;const ctx=pc.getContext('2d'),grad=ctx.createRadialGradient(64,64,4,64,64,64);
 grad.addColorStop(0,'#e4baff');grad.addColorStop(.25,'#a94cff');grad.addColorStop(.62,'#52149c');grad.addColorStop(1,'rgba(22,5,44,0)');
 ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
 for(let i=0;i<18;i++){ctx.strokeStyle='rgba(224,178,255,'+(.12+(i%4)*.05)+')';ctx.lineWidth=1+(i%3);ctx.beginPath();ctx.arc(64,64,9+i*3,(i*1.7)%6.28,(i*1.7)%6.28+2.3);ctx.stroke()}
 const portalTex=new THREE.CanvasTexture(pc);portalTex.wrapS=portalTex.wrapT=THREE.RepeatWrapping;
 const portal=new THREE.Group();portal.position.set(px,2.65,pz-.56);portal.rotation.y=-PI/2;upperG.add(portal);
 const purpleCore=new THREE.Group();purpleCore.name='portalPurpleCore';portal.add(purpleCore);
 const disc=new THREE.Mesh(new THREE.CircleGeometry(1.42,36),new THREE.MeshBasicMaterial({color:0x5b1b9d,transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false}));purpleCore.add(disc);
 const swirl=new THREE.Mesh(new THREE.CircleGeometry(1.29,36),new THREE.MeshBasicMaterial({map:portalTex,color:0xc58bff,transparent:true,opacity:.96,side:THREE.DoubleSide,depthWrite:false}));swirl.position.z=.018;purpleCore.add(swirl);
 const inner=new THREE.Mesh(new THREE.CircleGeometry(.78,28),new THREE.MeshBasicMaterial({color:0xd6a5ff,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));inner.position.z=.03;purpleCore.add(inner);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1.52,.14,10,36),new THREE.MeshBasicMaterial({color:0xd0a0ff}));ring.position.z=.045;purpleCore.add(ring);
 const ring2=new THREE.Mesh(new THREE.TorusGeometry(1.34,.045,8,32),new THREE.MeshBasicMaterial({color:0x7436bd}));ring2.position.z=.05;purpleCore.add(ring2);
 const ring3=new THREE.Mesh(new THREE.TorusGeometry(1.72,.045,8,36),new THREE.MeshBasicMaterial({color:0x9e83c4}));ring3.position.z=.04;purpleCore.add(ring3);
 const glow=new THREE.PointLight(0x9a43ff,3.4,20,1.35);glow.position.set(px-2,2.7,pz);upperG.add(glow);
 const shards=[];for(let i=0;i<6;i++){const shard=upperMesh(upperG,new THREE.OctahedronGeometry(.2+(i%3)*.045,0),upperMat(0xb68be7,.25,.55,0x42116c),px+Math.cos(i*PI/3)*2.55,1.3+(i%3)*1.05,pz+Math.sin(i*PI/3)*.7);shard.userData.baseY=shard.position.y;shards.push(shard)}
 portalObj=new THREE.Group();portalObj.add(portal);
 const portalSign=upperSign(portalObj,'DUNGEON','PORTAL DE RETORNO',0,3.65,0,'south',4.2);
 portalObj.userData={rootGroup:portal,portalSign,purpleCore,ring,ring2,ring3,swirl,inner,disc,glow,shards};upperG.add(portalObj);
 mark(px-2.3,pz-.5,px-1.2,pz+.5,1);mark(px+1.2,pz-.5,px+2.3,pz+.5,1);
 upperG.visible=false;map=dungeonMap;
}
function enterUpperWorld(){if(!upperG||!upperMap)return;for(const m of mons)m.g.visible=false;map=upperMap;cityG.visible=false;upperG.visible=true;worldLevel='upper';scene.fog.color.setHex(0x9aa7a8);scene.fog.near=22;scene.fog.far=92;HL.color.setHex(0xc7d9e4);HL.groundColor.setHex(0x5b5042);HL.intensity=1.35;DL.color.setHex(0xffd4a0);DL.intensity=1.15;sky.material.color.setHex(0xdce7ee);moon.visible=false;if(ven)ven.seen=1;P.x=ST.x0-6;P.y=ST.z0+4;P.a=0;P.gy=GH;P.kx=P.ky=0;P.run=0;P.ba=0;P.ey=EYE;}
function enterLowerWorld(){if(!cityG||!dungeonMap)return;for(const m of mons)m.g.visible=true;map=dungeonMap;upperG.visible=false;cityG.visible=true;worldLevel='lower';scene.fog.color.setHex(0x25282b);scene.fog.near=5;scene.fog.far=36;HL.color.setHex(0x8e8ac0);HL.groundColor.setHex(0x3a2e34);HL.intensity=1.05;DL.color.setHex(0xa6b4ff);DL.intensity=.75;sky.material.color.setHex(0xffffff);moon.visible=true;wakeSequenceStarted=false;shopOpen=false;talkOpen=false;$('shop').style.display='none';$('npcTalk').style.display='none';$('be').style.display='none';$('portalBtn').style.display='none';P.x=ST.x0-6;P.y=ST.z0+1;P.a=0;P.gy=GH;P.kx=P.ky=0;P.run=0;P.ba=0;P.ey=EYE;next=0;spawnT=.8;if(typeof assignMission==='function')assignMission();startRound();banner('DESCENDO À DUNGEON');hud();}
function buildStore(GS,GC,GV,GL,GG,x0,z0){const wc=[1,1,1],H=4.2;
box(GS,x0,0,z0,x0+1,H,z0+3,wc,4,3);box(GS,x0,0,z0+6,x0+1,H,z0+8,wc,4,3);box(GS,x0,3,z0+3,x0+1,H,z0+6,wc,4,3);
box(GS,x0,0,z0,x0+11,H,z0+1,wc,4,3);box(GS,x0,0,z0+7,x0+11,H,z0+8,wc,4,3);box(GS,x0+10,0,z0,x0+11,H,z0+8,wc,4,3);
box(GC,x0-.1,H,z0-.1,x0+11.1,H+.2,z0+8.1,[.35,.35,.36],4,3);
mark(x0,z0,x0+1,z0+3,1);mark(x0,z0+6,x0+1,z0+8,1);mark(x0,z0,x0+11,z0+1,1);mark(x0,z0+7,x0+11,z0+8,1);mark(x0+10,z0,x0+11,z0+8,1);mark(x0+7,z0+2,x0+8.6,z0+6,1);
box(GV,x0+7,0,z0+2,x0+8.6,1.1,z0+6,[.28,.16,.08],4,3);box(GV,x0+1.2,0,z0+1,x0+9.8,.9,z0+1.7,[.2,.15,.1],4,3);box(GV,x0+1.2,1.7,z0+1,x0+9.8,1.78,z0+1.7,[.2,.15,.1],4,3);
for(let i=0;i<4;i++)box(GL,x0+1.8+i*2.4,H-.05,z0+3,x0+2.9+i*2.4,H,z0+5,[1,.97,.8],4,3);
box(GV,x0-.4,4.3,z0+1.8,x0,5.7,z0+6.2,[.08,.08,.1],4,1);signQ(GG,'W',x0-.41,5,z0+4,4.2,1.3,0);
storeG=new THREE.Group();scene.add(storeG);const fl=new THREE.Mesh(new THREE.PlaneGeometry(9,7),P1(new THREE.MeshLambertMaterial({map:carpT,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1})));carpT.repeat.set(9,7);fl.rotation.x=-PI/2;fl.position.set(x0+5.5,GH+.035,z0+4);storeG.add(fl);
NOHAND=1;[mkShotgun(),mkSMG(),mkSSG(),mkRail()].forEach((w,i)=>{w.scale.setScalar(.9);w.rotation.y=PI/2;w.position.set(x0+2.4+i*2,1.95,z0+1.35);storeG.add(w)});NOHAND=0;
const benchWood=upperMat(0x68472d),benchMetal=upperMat(0x33383a,.42,.72),toolGold=upperMat(0xb18a50,.35,.7);
const wb=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(bx3(w,h,d),m);o.position.set(x,y,z);storeG.add(o);return o};
wb(3.8,.18,1.18,benchWood,x0+5.5,GH+.83,z0+5.55);
for(const x of[x0+3.85,x0+7.15])for(const z of[z0+5.15,z0+5.95])wb(.13,.82,.13,benchMetal,x,GH+.41,z);
wb(3.9,.1,1.24,benchMetal,x0+5.5,GH+.96,z0+5.55);
wb(2.9,1.45,.12,benchMetal,x0+5.5,GH+2.2,z0+7.05);
for(let i=0;i<7;i++){wb(.045,.85,.05,toolGold,x0+4.35+i*.38,GH+2.25,z0+6.94);wb(.24,.07,.09,benchWood,x0+4.35+i*.38,GH+2.7,z0+6.92)}
wb(.62,.28,.58,benchMetal,x0+4.2,GH+1.14,z0+5.45);wb(.08,.55,.08,toolGold,x0+4.2,GH+1.52,z0+5.45);
wb(.34,.18,.28,toolGold,x0+6.3,GH+1.1,z0+5.48);
const taskLamp=new THREE.PointLight(0xffd39b,.75,7,1.5);taskLamp.position.set(x0+5.5,GH+3.0,z0+5.5);storeG.add(taskLamp);
upperSign(storeG,'BANCADA','MANUTENÇÃO',x0+5.5,GH+3.1,z0+6.92,'south',3.4);
SL.position.set(x0+5.5,3.3,z0+4);ven={x:x0+BUILD_MAP.store.vendorOffsetX,z:z0+BUILD_MAP.store.vendorOffsetZ,g:mkVendor(),seen:0};ven.g.position.set(ven.x,GH,ven.z);scene.add(ven.g)}
