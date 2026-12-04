
/* ---------- prédios, loja, portal ---------- */
function hubOnFace(g,face,b,u0,u1,y0,y1,d,col){
 if(face=='N')box(g,u0,y0,b[3],u1,y1,b[3]+d,col,4,3);else if(face=='S')box(g,u0,y0,b[1]-d,u1,y1,b[1],col,4,3);
 else if(face=='W')box(g,b[2],y0,u0,b[2]+d,y1,u1,col,4,3);else box(g,b[0]-d,y0,u0,b[0],y1,u1,col,4,3)}
function hubStore(GB,GP,GT,GE,x0,z0){
 const H=4.4,wc=[.9,.84,.8],wood=[.41,.28,.18],metal=[.2,.22,.23],gold=[.69,.54,.31];
 box(GB,x0,0,z0+1,x0+1,H,z0+3,wc,4,1);box(GB,x0,0,z0+6,x0+1,H,z0+7,wc,4,1);box(GB,x0,3,z0+3,x0+1,H,z0+6,wc,4,1);
 box(GB,x0,0,z0,x0+11,H,z0+1,wc,4,1);box(GB,x0,0,z0+7,x0+11,H,z0+8,wc,4,1);box(GB,x0+10,0,z0+1,x0+11,H,z0+7,wc,4,1);
 mark(x0,z0,x0+1,z0+3,1);mark(x0,z0+6,x0+1,z0+8,1);mark(x0,z0,x0+11,z0+1,1);mark(x0,z0+7,x0+11,z0+8,1);mark(x0+10,z0,x0+11,z0+8,1);mark(x0+7,z0+2,x0+8.7,z0+6,1);
 // teto com forro de madeira por dentro, vigas e lâmpadas
 box(GT,x0-.4,H,z0-.4,x0+11.4,H+.3,z0+8.4,[.3,.3,.33],4,3);
 hubQ(GT,[x0+5.5,H+10,z0+4],[x0-.4,H,z0-.4],[x0+11.4,H,z0-.4],[x0-.4,H,z0+8.4],[x0+11.4,H,z0+8.4],[.27,.19,.13]);
 for(const bz of[2.2,4,5.8])cb(GT,x0+5.5,H-.24,z0+bz,10,.24,.26,[.15,.1,.07]);
 for(let i=0;i<4;i++)cb(GE,x0+2.2+i*2.2,H-.3,z0+4,1.1,.05,.3,[1,.95,.78]);
 // fachada: placa grande sobre o teto, toldo listrado, janela, "aberto"
 cb(GP,x0-.2,4.5,z0+4,.3,1.5,5.8,[.1,.1,.12]);cb(GP,x0-.2,4.2,z0+1.5,.16,.5,.16,[.2,.2,.22]);cb(GP,x0-.2,4.2,z0+6.5,.16,.5,.16,[.2,.2,.22]);
 for(const dz of[2.95,6.05])cb(GP,x0-.06,0,z0+dz,.2,3.1,.2,[.3,.2,.12]);cb(GP,x0-.06,3.05,z0+4.5,.2,.2,3.3,[.3,.2,.12]);
 for(let i=0;i<6;i++){const za=z0+2.7+i*.6,c=i%2?[.86,.82,.7]:[.7,.12,.1];hubQ(GT,[x0-.7,10,za],[x0,3.35,za],[x0,3.35,za+.6],[x0-1.5,2.75,za],[x0-1.5,2.75,za+.6],c);
  hubQ(GT,[x0-3,2.9,za],[x0-1.5,2.75,za],[x0-1.5,2.75,za+.6],[x0-1.5,2.45,za],[x0-1.5,2.45,za+.6],c)}
 cb(GP,x0-.06,1.15,z0+2,.1,1.3,1.7,[.2,.14,.1]);cb(GE,x0-.08,1.25,z0+2,.1,1.1,1.5,[1,.82,.5]);
 // interior
 cb(GP,x0+7.8,0,z0+4,1.6,1.1,4,[.28,.16,.08]);cb(GP,x0+7.8,1.1,z0+4,1.75,.08,4.15,[.5,.38,.22]);cb(GP,x0+7.6,1.18,z0+3.2,.5,.35,.4,[.15,.15,.17]);
 cb(GP,x0+5.5,.9,z0+1.4,8.6,.08,.6,wood);cb(GP,x0+5.5,1.7,z0+1.4,8.6,.08,.6,wood);
 for(let i=0;i<14;i++){const cc=[[.5,.1,.1],[.2,.3,.15],[.6,.5,.2],[.2,.25,.4]][i%4];cb(GP,x0+1.6+i*.6,.98,z0+1.4,.4,.22,.4,cc);if(i%2)cb(GP,x0+1.6+i*.6,1.78,z0+1.4,.4,.22,.4,cc)}
 cb(GP,x0+5.5,.74,z0+5.55,3.8,.18,1.18,wood);for(const x of[x0+3.85,x0+7.15])for(const z of[z0+5.15,z0+5.95])cb(GP,x,0,z,.13,.8,.13,metal);
 cb(GP,x0+5.5,.92,z0+5.55,3.9,.1,1.24,metal);cb(GP,x0+5.5,1.5,z0+6.9,2.9,1.45,.12,metal);
 for(let i=0;i<7;i++){cb(GP,x0+4.35+i*.38,1.55,z0+6.82,.05,.85,.05,gold);cb(GP,x0+4.35+i*.38,2.45,z0+6.8,.24,.07,.09,wood)}
 cb(GP,x0+4.2,1.02,z0+5.45,.62,.28,.58,metal);cb(GP,x0+4.2,1.3,z0+5.45,.08,.55,.08,gold);cb(GP,x0+6.3,1.02,z0+5.48,.34,.18,.28,gold);
 cb(GP,x0+9.2,0,z0+1.7,1.1,1.1,1.1,[.5,.36,.2]);cb(GP,x0+9.2,1.1,z0+1.7,.8,.7,.8,[.45,.32,.18]);cb(GP,x0+9.2,0,z0+6.3,1,1,1,[.5,.36,.2]);
 mark(x0+3.8,z0+5,x0+7.3,z0+6.1,1);mark(x0+8.7,z0+1,x0+10,z0+2.6,1);mark(x0+8.7,z0+5.6,x0+10,z0+7,1);
 const ids=[1,2,3,4];NOHAND=1;[mkSMG(),mkShotgun(),mkSSG(),mkRail()].forEach((w,i)=>{w.scale.setScalar(.9);w.rotation.y=PI/2;w.position.set(x0+2.4+i*2,2.2,z0+1.35);storeG.add(w);
  const W=WP[ids[i]];hubSign(storeG,W.n,'$'+W.price,x0+2.4+i*2,2.95,z0+1.06,0,1,1.55,{h:160,fs:52})});NOHAND=0;
 const tl=new THREE.PointLight(0xffd39b,.75,7,1.5);tl.position.set(x0+5.5,3,z0+5.5);storeG.add(tl);
 hubSign(storeG,'BANCADA','MANUTENÇÃO',x0+5.5,3.3,z0+6.93,0,-1,2.6);
 hubSign(storeG,'ESPAÇO VAZIO','ARMAS  ·  SUPRIMENTOS',x0-.37,5.25,z0+4,-1,0,5.2);
 hubSign(storeG,'ABERTO',null,x0-.1,2.3,z0+7,-1,0,1.4,{bg:'#1a0707',edge:'#ff4a3a',fg:'#ff7a60',h:128});
 SL.position.set(x0+5.5,3.3,z0+4);
 ven={x:x0+BUILD_MAP.store.vendorOffsetX,z:z0+BUILD_MAP.store.vendorOffsetZ,g:mkVendor(),seen:0,nod:0,gest:0};ven.g.position.set(ven.x,GH,ven.z);upperG.add(ven.g);
}
function hubPortalBuild(GP,GT,GE,px,pz){
 const stone=[.34,.33,.38],gold=[.63,.54,.38];
 cb(GP,px,0,pz,7,.37,8,[.2,.19,.23]);cb(GP,px-.1,.37,pz,5.4,.12,6.4,[.28,.26,.32]);cb(GP,px+3.9,0,pz,.8,.27,4,[.24,.23,.27]);
 for(const s of[-1,1]){cb(GP,px,.49,pz+s*2,1,4.6,.9,stone);for(const y of[1.2,2.2,3.2,4.2])cb(GP,px,y,pz+s*2,1.08,.12,1,gold);cb(GP,px,.7,pz+s*1.52,.4,4.2,.06,gold)}
 cb(GP,px,5,pz,1.2,.75,5.8,[.3,.29,.34]);cb(GE,px+.62,5.15,pz,.04,.06,5.4,[.6,.3,1]);
 const pc=document.createElement('canvas');pc.width=pc.height=128;const cx=pc.getContext('2d'),gr=cx.createRadialGradient(64,64,4,64,64,64);
 gr.addColorStop(0,'#e4baff');gr.addColorStop(.25,'#a94cff');gr.addColorStop(.62,'#52149c');gr.addColorStop(1,'rgba(22,5,44,0)');cx.fillStyle=gr;cx.fillRect(0,0,128,128);
 for(let i=0;i<18;i++){cx.strokeStyle='rgba(224,178,255,'+(.12+(i%4)*.05)+')';cx.lineWidth=1+(i%3);cx.beginPath();cx.arc(64,64,9+i*3,(i*1.7)%6.28,(i*1.7)%6.28+2.3);cx.stroke()}
 const tex=hubTex(pc,true,true),mm=(c,o,extra)=>{const m=new THREE.MeshBasicMaterial(Object.assign({color:c,transparent:o<1,opacity:o,side:THREE.DoubleSide,depthWrite:false},extra||{}));hubDispo.push(m);return m};
 const core=new THREE.Group();core.position.set(px+.04,2.7,pz);core.rotation.y=PI/2;upperG.add(core);
 const add=(geo,m,z)=>{hubDispo.push(geo);const o=new THREE.Mesh(geo,m);o.position.z=z;core.add(o);return o};
 const disc=add(new THREE.CircleGeometry(1.42,36),mm(0x5b1b9d,.4),0),swirl=add(new THREE.CircleGeometry(1.3,36),mm(0xc58bff,.96,{map:tex}),.02),inner=add(new THREE.CircleGeometry(.78,28),mm(0xd6a5ff,.24),.03);
 const ring=add(new THREE.TorusGeometry(1.52,.14,10,36),new THREE.MeshBasicMaterial({color:0xd0a0ff}),.04),ring2=add(new THREE.TorusGeometry(1.34,.045,8,32),new THREE.MeshBasicMaterial({color:0x7436bd}),.05),ring3=add(new THREE.TorusGeometry(1.72,.045,8,36),new THREE.MeshBasicMaterial({color:0x9e83c4}),.045);
 const glow=new THREE.PointLight(0x9a43ff,3.4,20,1.35);glow.position.set(px+2,2.7,pz);upperG.add(glow);
 const shards=[],sm=P1(new THREE.MeshLambertMaterial({color:0xb68be7,emissive:0x42116c}));hubDispo.push(sm);
 for(let i=0;i<6;i++){const o=new THREE.Mesh(new THREE.OctahedronGeometry(.2+(i%3)*.045,0),sm);hubDispo.push(o.geometry);o.position.set(px+.5+Math.sin(i*PI/3)*.6,1.3+(i%3)*1.05,pz+Math.cos(i*PI/3)*2.7);o.userData.baseY=o.position.y;upperG.add(o);shards.push(o)}
 hubSign(upperG,'DUNGEON',null,px+.63,5.38,pz,1,0,2.8,{h:128,fs:84,edge:'#9a5cff',fg:'#e6d0ff',bg:'#150a24'});
 hubSign(upperG,'DUNGEON',null,px-.63,5.38,pz,-1,0,2.8,{h:128,fs:84,edge:'#9a5cff',fg:'#e6d0ff',bg:'#150a24'});
 mark(px-3.7,pz-4.2,px+.6,pz+4.2,1);
 portalObj=new THREE.Group();upperG.add(portalObj);portalObj.userData={core,disc,swirl,inner,ring,ring2,ring3,glow,shards};
}
/* ---------- montagem do mundo ---------- */
function hubDispose(){hubDispo.forEach(o=>{try{o.dispose()}catch(e){}});hubTexs.forEach(t=>{try{t.dispose()}catch(e){}});hubDispo=[];hubTexs=[];hubFires=[];hubFly=null;hubWater=null;hubBlink=null;hubLampL=[]}
function buildUpperWorld(){
 hubDispose();
 upperMap=new Uint8Array(N*N).fill(1);map=upperMap;
 for(let z=HUB.z0;z<HUB.z1;z++)for(let x=HUB.x0;x<HUB.x1;x++)upperMap[z*N+x]=0;
 upperG=new THREE.Group();scene.add(upperG);storeG=new THREE.Group();upperG.add(storeG);
 const rng=hubRng(4242),pt=BUILD_MAP.portal,sx0=ST.x0,sz0=ST.z0;
 const track=m=>{hubDispo.push(m);return m};
 // chão (um quad só, textura pintada)
 const gm=track(new THREE.MeshBasicMaterial({map:hubTex(hubGroundCanvas(),false)})),gg=track(new THREE.PlaneGeometry(HUB.x1-HUB.x0,HUB.z1-HUB.z0));
 const ground=new THREE.Mesh(gg,gm);ground.rotation.x=-PI/2;ground.position.set((HUB.x0+HUB.x1)/2,GH,(HUB.z0+HUB.z1)/2);ground.frustumCulled=false;upperG.add(ground);
 // geometrias mescladas
 const wt=[['#6d6a66',11],['#5f6068',12],['#70645a',13]].map(a=>hubTex(hubWallCanvas(a[1],a[0]),true)),st=[[[ '#a02020','#e6dcc0'],21],[['#1f5a3a','#e6dcc0'],22]].map(a=>hubTex(hubShopCanvas(a[1],a[0]),true)),bt=hubTex(hubBrickCanvas(),true);
 const GW=[new Geo(),new Geo(),new Geo()],GS=[new Geo(),new Geo()],GB=new Geo(),GT=new Geo(),GE=new Geo(),GP=new Geo();
 let tall={H:0,x:143},idx=0;
 const bld=(b,H,v,face)=>{const tn=.8+rng()*.2,col=[tn,tn*.98,tn*.95];
  box(GS[v%2],b[0],0,b[1],b[2],5,b[3],col,10,1);box(GW[v%3],b[0],5,b[1],b[2],H,b[3],col,10,1);
  const lat0=face=='N'||face=='S'?b[0]:b[1],lat1=face=='N'||face=='S'?b[2]:b[3];
  hubOnFace(GT,face,b,lat0,lat1,5,5.25,.35,[.3,.29,.28]);hubOnFace(GT,face,b,lat0,lat1,H-.7,H,.45,[.26,.25,.25]);
  hubOnFace(GT,face,b,lat0+.25,lat0+.45,0,H-.7,.22,[.18,.18,.2]);
  if(rng()<.6){const u=lat0+2+rng()*(lat1-lat0-4);hubOnFace(GT,face,b,u,u+1.1,6.2+(rng()*2|0)*2.5,7.0+(rng()*2|0)*2.5,.6,[.55,.55,.52])}
  if(face=='N'&&H>tall.H)tall={H,x:(b[0]+b[2])/2}};
 const row=(face,fa,fb,a,e,hmin,hmax)=>{let u=a;while(u<e){let w=9+rng()*5;if(e-u-w<7)w=e-u;const H=hmin+rng()*(hmax-hmin);
  bld(face=='N'||face=='S'?[u,fa,u+w,fb]:[fa,u,fb,u+w],H,idx++,face);u+=w}};
 row('N',126,136,110,177,10,17);row('S',184,194,110,177,9,16);row('W',110,120,136,184,9,15);row('E',167,177,136,184,9,15);
 // antena com luz vermelha piscando
 cb(GT,tall.x,tall.H,129,.12,6,.12,[.15,.15,.17]);cb(GT,tall.x,tall.H+2.5,129,1.4,.08,.08,[.15,.15,.17]);
 hubBlink=new THREE.Mesh(new THREE.BoxGeometry(.3,.3,.3),new THREE.MeshBasicMaterial({color:0xff2020}));hubDispo.push(hubBlink.geometry,hubBlink.material);hubBlink.position.set(tall.x,tall.H+6.1,129);upperG.add(hubBlink);
 hubStore(GB,GP,GT,GE,sx0,sz0);
 hubPortalBuild(GP,GT,GE,pt.x,pt.z);
 // props
 const L=(x,z,real)=>{cb(GP,x,0,z,.55,.28,.55,[.2,.21,.22]);cb(GP,x,.28,z,.16,3.2,.16,[.16,.17,.18]);cb(GP,x,3.4,z,.62,.12,.62,[.17,.17,.18]);cb(GE,x,3.52,z,.36,.46,.36,[1,.86,.55]);cb(GP,x,3.98,z,.74,.12,.74,[.17,.17,.18]);mark(x-.4,z-.4,x+.4,z+.4,1);
  if(real){const l=new THREE.PointLight(0xffd39a,.9,14,1.5);l.position.set(x,3.7,z);upperG.add(l);hubLampL.push(l)}};
 HUBL.lamps.forEach((p,i)=>L(p[0],p[1],i==1||i==2||i==3));
 const bench=(x,z,back)=>{cb(GP,x,.45,z,2.2,.14,.55,[.45,.32,.2]);cb(GP,x,.62,z+back*.26,2.2,.5,.1,[.4,.28,.18]);for(const s of[-.9,.9])cb(GP,x+s,0,z,.14,.45,.5,[.16,.17,.18]);mark(x-1.2,z-.42,x+1.2,z+.42,1)};
 bench(136,145,-1);bench(150,146.5,-1);bench(137,175,1);bench(148,176,1);
 const leafA=P1(new THREE.MeshLambertMaterial({color:0x2c4a3a})),leafB=P1(new THREE.MeshLambertMaterial({color:0x4b6a46}));hubDispo.push(leafA,leafB);
 for(const[tx,tz]of HUBL.trees){cb(GP,tx,0,tz,3.6,.34,3.6,[.42,.4,.36]);cb(GP,tx,.34,tz,3.1,.06,3.1,[.14,.2,.12]);mark(tx-1.8,tz-1.8,tx+1.8,tz+1.8,1);
  const tr=new THREE.Mesh(cy3(.22,2.2,6),lam(0x55402e));tr.position.set(tx,1.5,tz);upperG.add(tr);
  const b1=new THREE.Mesh(GEO('ico1.2',()=>new THREE.IcosahedronGeometry(1.2,1)),leafA);b1.position.set(tx,3.2,tz);upperG.add(b1);
  const b2=new THREE.Mesh(GEO('ico.8',()=>new THREE.IcosahedronGeometry(.8,0)),leafB);b2.position.set(tx+.5,3.6,tz-.2);upperG.add(b2)}
 // fogueiras em barris
 for(const[fx,fz]of HUBL.fires){hubPrism(GP,fx,fz,.42,0,1.05,[.36,.18,.12],8);hubPrism(GP,fx,fz,.47,1,1.12,[.15,.13,.12],8);hubPrism(GE,fx,fz,.36,1.1,1.12,[1,.5,.15],8);mark(fx-.55,fz-.55,fx+.55,fz+.55,1);
  const fm=new THREE.MeshBasicMaterial({color:0xff8a2a,transparent:true,opacity:.9,depthWrite:false}),fm2=new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.95,depthWrite:false});hubDispo.push(fm,fm2);
  const f1=new THREE.Mesh(GEO('cone.3',()=>new THREE.ConeGeometry(.3,.9,6)),fm),f2=new THREE.Mesh(GEO('cone.18',()=>new THREE.ConeGeometry(.18,.6,6)),fm2);f1.position.set(fx,1.55,fz);f2.position.set(fx,1.4,fz);upperG.add(f1,f2);
  const li=new THREE.PointLight(0xff8a3a,1.25,11,1.5);li.position.set(fx,1.9,fz);upperG.add(li);hubFires.push({f1,f2,li,ph:rng()*9})}
 // caixas, sacos de areia, van, gerador
 for(const[x,z,h]of[[154.5,154.2,1],[155.2,153.2,2],[154.5,166.2,1],[155.3,167.2,1],[158,142,1],[159.2,142.6,2],[128,141.5,1]]){cb(GP,x,0,z,1,1,1,[.5,.36,.2]);if(h>1)cb(GP,x,1,z,.9,.9,.9,[.46,.33,.18]);mark(x-.55,z-.55,x+.55,z+.55,1)}
 for(let i=0;i<5;i++)for(let l=0;l<2;l++){cb(GP,152.4+i*1.05+(l?.5:0),l*.42,177,1,.42,.55,[.56,.5,.38]);}
 mark(151.8,176.6,158,177.5,1);
 cb(GP,132,.35,181.5,4.8,1.1,2.1,[.55,.18,.16]);cb(GP,131.2,1.45,181.5,2.6,.9,1.9,[.5,.16,.14]);cb(GT,131.2,1.6,180.5,2.2,.55,.04,[.05,.07,.1]);
 for(const wx of[130.4,133.6])for(const wz of[180.5,182.5])cb(GP,wx,0,wz,.75,.75,.3,[.07,.07,.08]);mark(129.5,180.4,134.5,182.6,1);
 cb(GP,164.6,0,141.6,1.8,1.3,1.2,[.7,.5,.12]);cb(GE,164.6,1.0,142.25,.5,.2,.04,[1,.4,.2]);mark(163.6,140.8,165.6,142.6,1);
 // fonte
 {const[fx,fz]=HUBL.fountain,sm=lam(0x77736a),em=lam(0xaaa18d);
  const M=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);upperG.add(o);return o};
  M(GEO('fnb',()=>new THREE.CylinderGeometry(2.3,2.4,.5,14)),sm,fx,.25,fz);
  const wc=hubCv(64,64,(x,w,h)=>{x.fillStyle='#4f7f95';x.fillRect(0,0,w,h);for(let i=0;i<26;i++){x.strokeStyle='rgba(190,230,245,'+(.2+rng()*.3)+')';x.lineWidth=1;x.beginPath();const yy=rng()*64;x.moveTo(0,yy);x.bezierCurveTo(16,yy-5,40,yy+5,64,yy);x.stroke()}}),wtex=hubTex(wc,true);hubWater=wtex;wtex.repeat.set(3,3);
  const wm=track(new THREE.MeshBasicMaterial({map:wtex,transparent:true,opacity:.9,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),wg=track(new THREE.CircleGeometry(1.95,24));
  const w=new THREE.Mesh(wg,wm);w.rotation.x=-PI/2;w.position.set(fx,.53,fz);upperG.add(w);
  M(GEO('fnp',()=>new THREE.CylinderGeometry(.5,.62,1.2,8)),sm,fx,1.1,fz);M(GEO('fnw',()=>new THREE.CylinderGeometry(.95,.7,.18,12)),em,fx,1.75,fz);
  const gem=new THREE.Mesh(GEO('fng',()=>new THREE.IcosahedronGeometry(.4,1)),P1(new THREE.MeshLambertMaterial({color:0x8fb8c2,emissive:0x2a6f88})));gem.position.set(fx,2.25,fz);upperG.add(gem);
  mark(fx-2.5,fz-2.5,fx+2.5,fz+2.5,1)}
 // luzes de festa (fios de lâmpadas acima da cabeça)
 for(const sxp of[134,144,153])for(let i=0;i<=32;i++){const t=i/32,z=137+t*46,y=5.5-1.1*Math.sin(t*PI);cb(GE,sxp,y,z,.16,.16,.16,i%2?[1,.85,.5]:[1,.6,.35])}
 // placas e avisos nas paredes (normal aponta para o pátio)
 hubSign(upperG,'REFÚGIO','ÚLTIMA ZONA SEGURA',143,7.6,136.07,0,1,9,{});
 hubSign(upperG,'AVISOS','NÃO ENTRE SOZINHO',134,2.5,136.07,0,1,2.6,{});
 hubSign(upperG,'CIDADE VAZIA',null,148,7.2,183.93,0,-1,6.5,{h:128});
 hubSign(upperG,'NÃO DESÇA SEM MUNIÇÃO',null,120.07,6.8,148,1,0,6.5,{h:128,bg:'#241512',edge:'#c0523a',fg:'#f2c9b8'});
 hubSign(upperG,'SOBREVIVA ÀS 3 ONDAS',null,120.07,6.8,172,1,0,6.5,{h:128,bg:'#241512',edge:'#c0523a',fg:'#f2c9b8'});
 hubSign(upperG,'OFICINA ABERTA','SEMPRE',166.93,6.5,146,-1,0,4,{});
 // vaga-lumes
 {const n=56,a=new Float32Array(n*3),base=[];for(let i=0;i<n;i++){const b=[124+rng()*39,.7+rng()*2.4,140+rng()*40,rng()*6.28];base.push(b);a.set([b[0],b[1],b[2]],i*3)}
  const g=track(new THREE.BufferGeometry());g.setAttribute('position',new THREE.BufferAttribute(a,3));const pm=track(new THREE.PointsMaterial({color:0xffee9a,size:2.6,sizeAttenuation:false,transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending}));
  const p=new THREE.Points(g,pm);p.frustumCulled=false;upperG.add(p);hubFly={p,base}}
 // meshes mesclados
 const bas=(map,vc)=>track(new THREE.MeshBasicMaterial({map,vertexColors:true}));
 const put=(geo,mat)=>{if(!geo.p.length)return;const m=geo.mesh(mat);hubDispo.push(m.geometry);upperG.add(m)};
 GW.forEach((g,i)=>put(g,bas(wt[i])));GS.forEach((g,i)=>put(g,bas(st[i])));put(GB,bas(bt));
 put(GT,track(new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})));put(GE,track(new THREE.MeshBasicMaterial({vertexColors:true})));put(GP,track(P1(new THREE.MeshLambertMaterial({vertexColors:true}))));
 upperG.visible=false;map=dungeonMap;
}
