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
function clearWorld(){if(cityG){scene.remove(cityG);cityG.traverse(o=>{if(o.geometry)o.geometry.dispose()})}if(storeG)scene.remove(storeG);
for(const m of mons)scene.remove(m.g);mons=[];for(const d of debs)scene.remove(d.o);debs=[];for(const s of specs)if(s.obj)scene.remove(s.obj);specs=[];actP=[];bleeders=[];for(const f of fxs)scene.remove(f.m);fxs=[];
for(const e of shells)vS.remove(e.m);shells=[];if(ven){scene.remove(ven.g);ven=null}for(const p of[DROP,CHUNK])p.clear();for(let k=0;k<DECN;k++)DEC.setMatrixAt(k,ZERO);DEC.instanceMatrix.needsUpdate=true}
function buildCity(){clearWorld();map=new Uint8Array(N*N);cityG=new THREE.Group();scene.add(cityG);
const GF=new Geo(),GC=new Geo(),GV=new Geo(),GP=new Geo(),GS=new Geo(),GG=new Geo(),GL=new Geo();
const pal=[[.66,.54,.46],[.5,.56,.66],[.7,.66,.52],[.58,.44,.42],[.46,.48,.58],[.66,.56,.56]],awn=[[.8,.15,.15],[.15,.3,.7],[.15,.55,.25],[.9,.55,.1],[.6,.2,.6]],GR=[.45,.45,.5],W=[.9,.9,.85],Y=[.9,.75,.1];
/* muralha do limite */
box(GC,-4,0,-4,N+4,16,0,[.3,.3,.34],6,3);box(GC,-4,0,N,N+4,16,N+4,[.3,.3,.34],6,3);box(GC,-4,0,0,0,16,N,[.3,.3,.34],6,3);box(GC,N,0,0,N+4,16,N,[.3,.3,.34],6,3);
/* faixas */
for(let k=0;k<8;k++){const c=k*PER+RD/2;for(let j=0;j<8;j++){const a=j*PER+RD+.8,b=j*PER+PER-.8;addTopFace(GP,c-.2,a,c-.08,b,.012,Y);addTopFace(GP,c+.08,a,c+.2,b,.012,Y);addTopFace(GP,a,c-.2,b,c-.08,.012,Y);addTopFace(GP,a,c+.08,b,c+.2,.012,Y);
for(let d=a+1;d<b-2;d+=4){for(const o of[1.5,4.5]){addTopFace(GP,k*PER+o-.07,d,k*PER+o+.07,d+1.6,.012,W);addTopFace(GP,d,k*PER+o-.07,d+1.6,k*PER+o+.07,.012,W)}}
for(let s=0;s<6;s++){addTopFace(GP,k*PER+.4+s*.95,j*PER+RD+.2,k*PER+.4+s*.95+.5,j*PER+RD+1.4,.013,W);addTopFace(GP,j*PER+RD+.2,k*PER+.4+s*.95,j*PER+RD+1.4,k*PER+.4+s*.95+.5,.013,W)}}}
/* quarteirões */
for(let by=0;by<8;by++)for(let bx=0;bx<8;bx++){const x0=bx*PER+RD,z0=by*PER+RD,store=bx==4&&by==3;
box(GC,x0,0,z0,x0+BL,GH,z0+BL,[.62,.62,.64],3,3);
for(const[lx,lz]of[[x0+1,z0+1],[x0+BL-1,z0+1],[x0+1,z0+BL-1],[x0+BL-1,z0+BL-1]])addSpec('lamp',lx,lz);
if(store){buildStore(GS,GC,GV,GL,GG,x0,z0)}
for(let qx=0;qx<2;qx++)for(let qy=0;qy<2;qy++){const lx=x0+qx*Q,lz=z0+qy*Q;if(store&&((qx==0&&qy==0)||(qx==1&&qy==0)))continue;
if(rnd()<.8){const w=6+(rnd()*3|0),d=6+(rnd()*3|0),bx_=qx?lx+Q-1.5-w:lx+1.5,bz_=qy?lz+Q-1.5-d:lz+1.5,cd=Math.hypot(bx_-N/2,bz_-N/2)/(N/2),interior=((bx+by)%5==0&&w>=7&&d>=7),H=interior?5.2:9+rnd()*rnd()*38*(1.3-cd),tc=pal[rnd()*6|0];
if(interior){
const doorL=bx_+w*.42,doorR=bx_+w*.62,wall=.38;
box(GF,bx_,0,bz_,bx_+wall,H,bz_+d,tc,8,1);box(GF,bx_+w-wall,0,bz_,bx_+w,H,bz_+d,tc,8,1);box(GF,bx_,0,bz_+d-wall,bx_+w,H,bz_+d,tc,8,1);
box(GF,bx_,H-wall,bz_,doorL,H,bz_+wall,tc,8,1);box(GF,doorR,H-wall,bz_,bx_+w,H,bz_+wall,tc,8,1);
box(GC,bx_+.15,0,bz_+.15,bx_+w-.15,.08,bz_+d-.15,[.34,.31,.27],4,3);
box(GV,bx_+1.1,.08,bz_+1.1,bx_+3.2,.55,bz_+2.5,[.28,.19,.12],4,3);box(GV,bx_+1.2,.56,bz_+1.3,bx_+3.1,.78,bz_+2.4,[.48,.43,.36],4,3);
box(GV,bx_+w-2.3,.08,bz_+d-2.1,bx_+w-1.0,1.0,bz_+d-1.0,[.24,.18,.12],4,3);box(GV,bx_+w-2.15,1.0,bz_+d-1.95,bx_+w-1.15,1.08,bz_+d-1.15,[.42,.36,.28],4,3);
box(GV,bx_+w*.5-.65,.08,bz_+d*.55-.55,bx_+w*.5+.65,.85,bz_+d*.55+.55,[.22,.2,.17],4,3);
mark(bx_,bz_,bx_+wall,bz_+d,1);mark(bx_+w-wall,bz_,bx_+w,bz_+d,1);mark(bx_,bz_+d-wall,bx_+w,bz_+d,1);mark(bx_,bz_,doorL,bz_+wall,1);mark(doorR,bz_,bx_+w,bz_+wall,1);
}else{box(GF,bx_,0,bz_,bx_+w,H,bz_+d,tc,8,1);box(GC,bx_,H,bz_,bx_+w,H+.01,bz_+d,[.4,.4,.42],4,2);box(GC,bx_+1,H,bz_+1,bx_+1+w*.3,H+1.2,bz_+1+d*.3,[.5,.5,.52],4,3);mark(bx_,bz_,bx_+w,bz_+d,1);}
const fs=[[qx?'E':'W',qx?bx_+w:bx_,bz_+d/2,w,d,0],[qy?'S':'N',bx_+w/2,qy?bz_+d:bz_,w,d,1]];
for(const[dir,fx,fz,ww,dd,ax]of fs){if(rnd()<.3)continue;const L=ax?ww:dd,sg=1+(rnd()*15|0),off=dir=='W'||dir=='N'?-1:1,cx=ax?fx:fx+off*.02,cz=ax?fz+off*.02:fz;
const sx=ax?fx:fx+off*.35,sz=ax?fz+off*.35:fz;
box(GV,ax?fx-L*.35:fx+off*.1,3.4,ax?fz+off*.0-.0:fz-L*.35,ax?fx+L*.35:fx+off*.5,4.5,ax?fz+off*.5:fz+L*.35,[.1,.1,.12],4,1);
signQ(GG,dir,ax?fx:fx+off*.51,3.95,ax?fz+off*.51:fz,Math.min(L*.7,5),1.0,sg);
const ac=awn[rnd()*5|0];box(GV,ax?fx-L*.4:Math.min(fx,fx+off*1.1),2.9,ax?Math.min(fz,fz+off*1.1):fz-L*.4,ax?fx+L*.4:Math.max(fx,fx+off*1.1),3.05,ax?Math.max(fz,fz+off*1.1):fz+L*.4,ac,4,3);
box(GV,ax?fx-.6:fx+off*.0-.04+(off>0?0:-.06),0,ax?fz+off*0-.04+(off>0?0:-.06):fz-.6,ax?fx+.6:fx+(off>0?.1:.04),2.3,ax?fz+(off>0?.1:.04):fz+.6,[.2,.12,.08],4,1);
for(const o of[-.3,.3]){addSpec('glass',ax?fx+o*L:fx+off*.05,ax?fz+off*.05:fz+o*L,ax?0:PI/2)}}
for(let i=0;i<3;i++){const px=bx_+rnd()*w,pz=bz_+rnd()*d,k=['crate','barrel','vend','crate'][rnd()*4|0],ex=qx?bx_+w+.8:bx_-.9,ez=qy?bz_+d+.8:bz_-.9,x=rnd()<.5?ex:bx_+rnd()*w,z=x==ex?bz_+rnd()*d:ez;if(freeR(x-.5,z-.5,x+.5,z+.5)&&!roadC(x|0)&&!roadC(z|0))addSpec(k,x,z,rnd()*6)}}
else{for(let i=0;i<7;i++){const k=['crate','barrel','crate','vend','barrel'][rnd()*5|0],x=lx+1+rnd()*(Q-2),z=lz+1+rnd()*(Q-2);if(freeR(x-.6,z-.6,x+.6,z+.6)){const s=addSpec(k,x,z,rnd()*6);if(k!='barrel')s.cells=[x,z]}}}}}
for(const s of specs)if(s.cells){mark(s.x-.5,s.z-.5,s.x+.5,s.z+.5,2);s.cells=[s.x,s.z]}
/* carros nas ruas */
for(let i=0;i<170;i++){const k=rnd()*8|0,v=rnd()<.5,lane=[1.4,4.6][rnd()*2|0],a=(rnd()*7|0)*PER+RD+3+rnd()*(BL-6),x=v?k*PER+lane:a,z=v?a:k*PER+lane,r=v?PI/2:0,w=v?2:4.2,d=v?4.2:2;
if(nearSpawn(x,z)||!freeR(x-w/2,z-d/2,x+w/2,z+d/2))continue;const s=addSpec('car',x,z,r,rnd()*6|0);mark(x-w/2,z-d/2,x+w/2,z+d/2,2);s.cells=[x,z,w,d]}
/* meshes */
const fm=P1(new THREE.MeshLambertMaterial({map:facT,vertexColors:true,emissive:0xffffff,emissiveMap:litT})),cm=P1(new THREE.MeshLambertMaterial({map:concT,vertexColors:true})),vm_=P1(new THREE.MeshLambertMaterial({vertexColors:true})),
pm=P1(new THREE.MeshBasicMaterial({vertexColors:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),sm=P1(new THREE.MeshLambertMaterial({map:paperT,vertexColors:true})),gm=P1(new THREE.MeshBasicMaterial({map:signT,vertexColors:true})),lm=P1(new THREE.MeshBasicMaterial({vertexColors:true}));
roadT.repeat.set((N+40)/4,(N+40)/4);const gr=new THREE.Mesh(new THREE.PlaneGeometry(N+40,N+40),P1(new THREE.MeshLambertMaterial({map:roadT})));gr.rotation.x=-PI/2;gr.position.set(N/2,0,N/2);cityG.add(gr);
cityG.add(GF.mesh(fm),GC.mesh(cm),GV.mesh(vm_),GP.mesh(pm),GS.mesh(sm),GG.mesh(gm),GL.mesh(lm))}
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
