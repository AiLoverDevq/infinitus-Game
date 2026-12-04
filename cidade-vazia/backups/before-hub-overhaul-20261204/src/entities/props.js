/* ================= props destrutíveis ================= */
const GCA={},GEO=(k,f)=>GCA[k]||(GCA[k]=f()),MC={},lam=c=>MC[c]||(MC[c]=P1(new THREE.MeshLambertMaterial({color:c}))),GLS=P1(new THREE.MeshLambertMaterial({color:0x182838})),WDM=P1(new THREE.MeshLambertMaterial({map:woodT}));
const bx3=(w,h,d)=>GEO('b'+w+h+d,()=>new THREE.BoxGeometry(w,h,d)),cy3=(r,h,s=10)=>GEO('c'+r+h+s,()=>new THREE.CylinderGeometry(r,r,h,s));
const pc=(g,geo,m,x,y,z,rx=0,rz=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,0,rz);g.add(o);return o};
const PD={
car:{hp:170,r:2.1,cy:.9,col:0x884444,b:s=>{const g=new THREE.Group(),c=[0xa02020,0x2040a0,0xd0d0d0,0x202020,0xc0a020,0x207040][s.v%6];pc(g,bx3(4.2,.75,1.9),lam(c),0,.62,0);pc(g,bx3(2.2,.7,1.7),GLS,-.2,1.3,0);pc(g,bx3(.1,.2,1.5),lam(0xffeeaa),2.1,.7,0);for(const x of[-1.35,1.35])for(const z of[-.95,.95])pc(g,cy3(.34,.25,8),lam(0x111111),x,.34,z,PI/2);return g}},
barrel:{hp:14,r:.55,cy:.5,col:0xaa2222,b:s=>{const g=new THREE.Group();pc(g,cy3(.35,1,10),lam(0xaa2020),0,.5,0);pc(g,cy3(.36,.12,10),lam(0xe0c020),0,.5,0);return g}},
crate:{hp:30,r:.7,cy:.5,col:0x8a6030,b:s=>{const g=new THREE.Group();pc(g,bx3(1,1,1),WDM,0,.5,0);return g}},
lamp:{hp:40,r:1.2,cy:2.6,col:0x555555,b:s=>{const g=new THREE.Group();pc(g,cy3(.07,5,6),lam(0x40444a),0,2.5,0);pc(g,bx3(.9,.08,.08),lam(0x40444a),.4,5,0);pc(g,bx3(.5,.12,.3),new THREE.MeshBasicMaterial({color:0xffe9a0}),.8,4.92,0);return g}},
glass:{hp:3,r:1.6,cy:1.2,col:0x99ccee,b:s=>{const g=new THREE.Group();pc(g,bx3(3.2,2,.08),P1(new THREE.MeshLambertMaterial({color:0x88aacc,transparent:true,opacity:.45})),0,1.3,0);return g}},
vend:{hp:60,r:.9,cy:.9,col:0x3050a0,b:s=>{const g=new THREE.Group();pc(g,bx3(1,1.8,.8),lam(0x2a4ab0),0,.9,0);pc(g,bx3(.7,1.1,.05),new THREE.MeshBasicMaterial({color:0xaaddff}),0,1.05,.42);return g}}};
PD.P1=1;
function mkProp(s){const d=PD[s.k],g=d.b(s);g.position.set(s.x,gY(s.x,s.z),s.z);g.rotation.y=s.r;scene.add(g);s.obj=g}
function rmProp(s){scene.remove(s.obj);s.obj=null}
function actProps(){for(const s of specs){if(s.dead)continue;const d=(s.x-P.x)**2+(s.z-P.y)**2;if(!s.obj&&d<1500)mkProp(s);else if(s.obj&&d>2300)rmProp(s)}actP=specs.filter(s=>s.obj)}
