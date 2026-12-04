/* ================= REFÚGIO · mundo superior (refeito do zero) =================
   Pátio fechado: tudo fora do retângulo jogável é sólido (não dá para sair).
   Chão = UMA textura pintada (sem polígonos sobrepostos => sem flicker).
   Texto de placas sempre voltado para o lado certo (normal calculada, não chutada). */
const HUB={x0:120,x1:167,z0:136,z1:184,tex:1024};
const HUBL={lamps:[[136,152],[150,152],[136,169],[150,169],[154,146]],fires:[[126.5,151.5],[126.5,169.5]],trees:[[124.5,141],[124.5,179],[161,141],[161,179]],fountain:[143,148]};
let hubDispo=[],hubFires=[],hubFly=null,hubWater=null,hubBlink=null,hubLampL=[],hubTexs=[],hubPortal=null;
function hubRng(seed){let s=seed|0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hubCv(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c}
function hubTex(c,rep,smooth){const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=Math.min(4,R.capabilities.getMaxAnisotropy());
 t.wrapS=t.wrapT=rep?THREE.RepeatWrapping:THREE.ClampToEdgeWrapping;
 if(smooth){t.magFilter=t.minFilter=THREE.LinearFilter;t.generateMipmaps=false}else{t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestMipmapLinearFilter;t.generateMipmaps=true}
 hubTexs.push(t);return t}
/* estrelas: criadas uma vez, presas ao céu */
const hubStars=(()=>{const n=170,a=new Float32Array(n*3),r=hubRng(5);for(let i=0;i<n;i++){const th=r()*PI*2,ph=Math.acos(.1+r()*.9);a[i*3]=75*Math.sin(ph)*Math.cos(th);a[i*3+1]=75*Math.cos(ph);a[i*3+2]=75*Math.sin(ph)*Math.sin(th)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));
 const p=new THREE.Points(g,new THREE.PointsMaterial({color:0xdfe8ff,size:1.6,sizeAttenuation:false,fog:false,depthWrite:false,transparent:true,opacity:.9}));p.visible=false;p.frustumCulled=false;sky.add(p);return p})();
/* ---------- texturas ---------- */
function hubWallCanvas(seed,tone){const r=hubRng(seed);return hubCv(128,128,(x,w,h)=>{
 x.fillStyle=tone;x.fillRect(0,0,w,h);
 for(let i=0;i<520;i++){const v=r()*60|0;x.fillStyle='rgba('+v+','+v+','+v+','+(.1+r()*.12)+')';x.fillRect(r()*w|0,r()*h|0,1+(r()*6|0),1)}
 for(let i=0;i<4;i++){x.fillStyle='rgba(0,0,0,.16)';x.fillRect(0,i*32+29,w,3)}
 for(let row=0;row<4;row++)for(let col=0;col<4;col++){const X=col*32+6,Y=row*32+4,k=r();
  x.fillStyle='#262322';x.fillRect(X-2,Y-2,24,28);
  if(k<.3){x.fillStyle=['#ffd28a','#ffe7b0','#ffb866','#a9d4ff'][r()*4|0];x.fillRect(X,Y,20,24);x.fillStyle='rgba(60,30,10,.35)';x.fillRect(X,Y,20,5);if(r()<.5){x.fillStyle='rgba(40,20,10,.5)';x.fillRect(X+(r()*10|0),Y,8,24)}x.fillStyle='#2a2422';x.fillRect(X+9,Y,2,24);x.fillRect(X,Y+11,20,2)}
  else if(k<.42){x.fillStyle='#4b3a2a';x.fillRect(X,Y,20,24);x.fillStyle='#2d2218';for(let b=0;b<4;b++)x.fillRect(X,Y+b*6,20,1);x.fillStyle='#6b5239';x.fillRect(X-1,Y+4,22,4);x.fillRect(X-1,Y+14,22,4)}
  else{x.fillStyle='#0e131a';x.fillRect(X,Y,20,24);x.fillStyle='#1c2836';x.fillRect(X,Y,8,24);x.fillStyle='#16202c';x.fillRect(X+10,Y,2,24);x.fillRect(X,Y+11,20,2)}
  x.fillStyle='#6f6a63';x.fillRect(X-2,Y+25,24,3)}})}
function hubShopCanvas(seed,awn){const r=hubRng(seed);return hubCv(128,128,(x,w,h)=>{
 x.fillStyle='#4a4743';x.fillRect(0,0,w,h);x.fillStyle='#3a3836';x.fillRect(0,64,w,64);
 for(let i=0;i<16;i++){x.fillStyle=i%2?awn[0]:awn[1];x.fillRect(i*8,64,8,14)}
 x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,78,w,4);
 x.fillStyle='#55585a';x.fillRect(4,84,40,44);for(let y=86;y<128;y+=4){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(4,y,40,1)}
 x.fillStyle='#2b1f17';x.fillRect(52,86,24,42);x.fillStyle='#caa24a';x.fillRect(70,108,3,3);x.fillStyle='#ffd28a';x.fillRect(56,90,16,10);
 x.fillStyle='#1a1410';x.fillRect(84,86,40,34);x.fillStyle=r()<.5?'#ffcf85':'#9fd0ff';x.fillRect(87,89,34,28);x.fillStyle='rgba(0,0,0,.4)';x.fillRect(87,89,34,6);x.fillStyle='rgba(30,16,8,.6)';x.fillRect(100,100,6,17);x.fillRect(110,96,6,21);
 for(let i=0;i<260;i++){x.fillStyle='rgba(0,0,0,'+(.1+r()*.15)+')';x.fillRect(r()*w|0,64+(r()*64|0),1+(r()*5|0),1)}})}
function hubBrickCanvas(){const r=hubRng(9);return hubCv(64,64,(x,w,h)=>{x.fillStyle='#2a1c18';x.fillRect(0,0,w,h);
 for(let row=0;row<8;row++)for(let c=0;c<4;c++){const off=row%2?8:0,l=44+(r()*22|0);x.fillStyle='rgb('+(l+36)+','+(l+8)+','+(l-4)+')';x.fillRect(c*16+off+1,row*8+1,14,6);if(c==3&&off){x.fillRect(0,row*8+1,7,6)}}
 for(let i=0;i<200;i++){x.fillStyle='rgba(0,0,0,'+(.1+r()*.2)+')';x.fillRect(r()*w|0,r()*h|0,1,1)}})}
function hubSignTex(title,sub,o){o=o||{};const W=o.w||512,H=o.h||(sub?192:128);
 const c=hubCv(W,H,x=>{x.fillStyle=o.bg||'#1c1a17';x.fillRect(0,0,W,H);x.strokeStyle=o.edge||'#b69b65';x.lineWidth=8;x.strokeRect(10,10,W-20,H-20);x.lineWidth=2;x.strokeRect(22,22,W-44,H-44);
  x.textAlign='center';x.textBaseline='middle';x.fillStyle=o.fg||'#ecdcb0';let fs=o.fs||(sub?66:80);x.font='bold '+fs+'px Georgia, serif';
  while(x.measureText(title).width>W-70&&fs>16){fs-=2;x.font='bold '+fs+'px Georgia, serif'}x.fillText(title,W/2,sub?H*.4:H/2+2);
  if(sub){x.fillStyle=o.fg2||'#b9ad90';let f2=28;x.font=f2+'px sans-serif';while(x.measureText(sub).width>W-80&&f2>10){f2--;x.font=f2+'px sans-serif'}x.fillText(sub,W/2,H*.75)}});
 return hubTex(c,false,true)}
/* placa: normal (nx,nz) define o lado da frente; atan2(nx,nz) => normal do plano = (sin,cos) */
function hubSign(g,title,sub,x,y,z,nx,nz,w,o){o=o||{};const t=hubSignTex(title,sub,o),h=w*t.image.height/t.image.width;
 const m=new THREE.MeshBasicMaterial({map:t,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});hubDispo.push(m);
 const geo=new THREE.PlaneGeometry(w,h);hubDispo.push(geo);
 const a=new THREE.Mesh(geo,m);a.position.set(x,y,z);a.rotation.y=Math.atan2(nx,nz);g.add(a);
 if(o.both){const b=new THREE.Mesh(geo,m);b.position.set(x-nx*.07,y,z-nz*.07);b.rotation.y=Math.atan2(nx,nz)+PI;g.add(b)}return a}
/* quad com orientação automática (normal para fora do ponto c) */
function hubQ(g,c,a,b,d,e,col){const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
 if(nx*(a[0]-c[0])+ny*(a[1]-c[1])+nz*(a[2]-c[2])<0)g.quad(a,d,e,b,[-nx,-ny,-nz],[0,0,1,0,1,1,0,1],col);else g.quad(a,b,e,d,[nx,ny,nz],[0,0,1,0,1,1,0,1],col)}
const cb=(g,cx,y0,cz,w,h,d,col)=>box(g,cx-w/2,y0,cz-d/2,cx+w/2,y0+h,cz+d/2,col,4,3);
/* prisma de N lados (barris, colunas) */
function hubPrism(g,cx,cz,r,y0,y1,col,n){n=n||8;const P=[];for(let i=0;i<=n;i++){const a=i/n*PI*2;P.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r])}
 for(let i=0;i<n;i++){const p=P[i],q=P[i+1];hubQ(g,[cx,(y0+y1)/2,cz],[p[0],y0,p[1]],[q[0],y0,q[1]],[p[0],y1,p[1]],[q[0],y1,q[1]],col);
  hubQ(g,[cx,y0-1,cz],[cx,y1,cz],[p[0],y1,p[1]],[q[0],y1,q[1]],[q[0],y1,q[1]],col.map(v=>v*1.15))}}
/* ---------- chão pintado ---------- */
function hubGroundCanvas(){
 const S=HUB.tex,sx=S/(HUB.x1-HUB.x0),sz=S/(HUB.z1-HUB.z0),r=hubRng(77),X=x=>(x-HUB.x0)*sx,Z=z=>(z-HUB.z0)*sz,pt=BUILD_MAP.portal,x0=ST.x0,z0=ST.z0;
 return hubCv(S,S,g=>{
  const glow=(x,z,rad,c)=>{const gr=g.createRadialGradient(X(x),Z(z),0,X(x),Z(z),rad*sx);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(X(x)-rad*sx,Z(z)-rad*sz,rad*sx*2,rad*sz*2);g.globalCompositeOperation='source-over'};
  const blob=(x,z,rx,rz,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(X(x),Z(z),rx*sx,rz*sz,0,0,PI*2);g.fill()};
  g.fillStyle='#2a2b2f';g.fillRect(0,0,S,S);
  for(let i=0;i<9000;i++){const v=30+(r()*38|0);g.fillStyle='rgba('+v+','+v+','+(v+4)+',.55)';g.fillRect(r()*S|0,r()*S|0,1+(r()*3|0),1+(r()*2|0))}
  // praça de pedra 2x2
  for(let tz=140;tz<180;tz+=2)for(let tx=124;tx<163;tx+=2){const l=34+(r()*9|0);g.fillStyle='rgb('+(l+4)+','+l+','+(l-4)+')';g.fillRect(X(tx),Z(tz),Math.ceil(2*sx),Math.ceil(2*sz))}
  g.strokeStyle='rgba(8,8,10,.75)';g.lineWidth=2;
  for(let tx=124;tx<=163;tx+=2){g.beginPath();g.moveTo(X(tx),Z(140));g.lineTo(X(tx),Z(180));g.stroke()}
  for(let tz=140;tz<=180;tz+=2){g.beginPath();g.moveTo(X(124),Z(tz));g.lineTo(X(163),Z(tz));g.stroke()}
  g.strokeStyle='#8f886f';g.lineWidth=4;g.strokeRect(X(124),Z(140),39*sx,40*sz);
  for(let i=0;i<40;i++){g.strokeStyle='rgba(5,5,6,.6)';g.lineWidth=1;g.beginPath();const cx=124+r()*39,cz=140+r()*40;g.moveTo(X(cx),Z(cz));let a=r()*6;for(let k=0;k<4;k++){a+=(r()-.5)*1.2;g.lineTo(X(cx+Math.cos(a)*(k+1)*.4),Z(cz+Math.sin(a)*(k+1)*.4))}g.stroke()}
  // eixo de tijolo: portal -> loja
  for(let tz=159;tz<162;tz+=.5)for(let tx=pt.x+3;tx<x0;tx+=1){const l=62+(r()*26|0);g.fillStyle='rgb('+(l+30)+','+(l-8)+','+(l-18)+')';g.fillRect(X(tx+((tz*2)%2?.5:0)),Z(tz),Math.ceil(.9*sx),Math.ceil(.45*sz))}
  // canteiros
  for(const[tx,tz]of HUBL.trees){g.fillStyle='#1d2a1b';g.fillRect(X(tx-1.8),Z(tz-1.8),3.6*sx,3.6*sz);for(let i=0;i<120;i++){g.fillStyle='rgba('+(30+(r()*30|0))+','+(60+(r()*50|0))+',30,.6)';g.fillRect(X(tx-1.8+r()*3.6),Z(tz-1.8+r()*3.6),2,2)}}
  // plataforma do portal
  g.fillStyle='#34313a';g.fillRect(X(pt.x-3.5),Z(pt.z-4),7*sx,8*sz);
  g.fillStyle='#262429';g.fillRect(X(pt.x-2.8),Z(pt.z-3.2),5.4*sx,6.4*sz);
  g.save();g.beginPath();g.rect(X(pt.x-3.5),Z(pt.z-4),7*sx,8*sz);g.rect(X(pt.x-3.15),Z(pt.z-3.65),6.3*sx,7.3*sz);g.clip('evenodd');
  for(let i=-30;i<60;i++){g.fillStyle=i%2?'#d9b23a':'#16161a';g.beginPath();g.moveTo(X(pt.x-6)+i*10,Z(pt.z-5));g.lineTo(X(pt.x-6)+i*10+10,Z(pt.z-5));g.lineTo(X(pt.x-6)+i*10-60,Z(pt.z+5));g.lineTo(X(pt.x-6)+i*10-70,Z(pt.z+5));g.fill()}g.restore();
  g.strokeStyle='rgba(180,130,255,.5)';g.lineWidth=2;g.beginPath();g.arc(X(pt.x+1),Z(pt.z),2.2*sx,0,PI*2);g.stroke();g.beginPath();g.arc(X(pt.x+1),Z(pt.z),1.5*sx,0,PI*2);g.stroke();
  for(let i=0;i<12;i++){const a=i/12*PI*2;g.beginPath();g.moveTo(X(pt.x+1+Math.cos(a)*1.5),Z(pt.z+Math.sin(a)*1.5));g.lineTo(X(pt.x+1+Math.cos(a)*2.2),Z(pt.z+Math.sin(a)*2.2));g.stroke()}
  // interior da loja: tábuas + tapete
  g.fillStyle='#5b3d26';g.fillRect(X(x0+1),Z(z0+1),9*sx,6*sz);
  for(let tz=z0+1;tz<z0+7;tz+=.5){g.fillStyle='rgba('+(r()<.5?'20,10,4':'150,100,60')+',.22)';g.fillRect(X(x0+1),Z(tz),9*sx,Math.ceil(.5*sz)-1)}
  g.fillStyle='#6e2323';g.fillRect(X(x0+2.2),Z(z0+2.4),4*sx,3.2*sz);g.strokeStyle='#d3b25f';g.lineWidth=3;g.strokeRect(X(x0+2.4),Z(z0+2.6),3.6*sx,2.8*sz);g.strokeRect(X(x0+2.7),Z(z0+2.9),3*sx,2.2*sz);
  // manchas, poças, sangue antigo
  blob(140,166,1.3,.8,'rgba(60,80,100,.5)');blob(139.6,165.8,.6,.3,'rgba(150,180,200,.3)');blob(152,176,1,.6,'rgba(60,80,100,.5)');
  for(let i=0;i<9;i++)blob(pt.x+4+i*2.2,pt.z+.4+Math.sin(i*1.7)*.35,.5+r()*.3,.22+r()*.12,'rgba(80,10,14,.7)');
  for(let i=0;i<14;i++)blob(125+r()*38,141+r()*38,.12+r()*.2,.1+r()*.15,'rgba(70,12,14,.35)');
  g.fillStyle='#4a5a46';g.fillRect(X(x0-7.5),Z(z0+3.3),3*sx,2.4*sz);g.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<5;i++)g.fillRect(X(x0-7.5),Z(z0+3.3+i*.5),3*sx,2);
  g.fillStyle='#262626';for(const[mx,mz]of[[147,165],[133,146]]){g.beginPath();g.arc(X(mx),Z(mz),.5*sx,0,PI*2);g.fill();g.strokeStyle='#111';g.lineWidth=2;g.stroke()}
  // luz pintada
  for(const[lx,lz]of HUBL.lamps)glow(lx,lz,6.5,'rgba(255,196,120,.34)');
  for(const[fx,fz]of HUBL.fires)glow(fx,fz,5.2,'rgba(255,120,40,.42)');
  glow(HUBL.fountain[0],HUBL.fountain[1],4.6,'rgba(110,170,210,.22)');glow(pt.x+1.5,pt.z,8,'rgba(150,80,255,.38)');glow(x0+5.5,z0+4,6,'rgba(255,190,110,.34)');
  const lg=g.createLinearGradient(X(x0-6),0,X(x0),0);lg.addColorStop(0,'rgba(0,0,0,0)');lg.addColorStop(1,'rgba(255,190,110,.26)');g.globalCompositeOperation='lighter';g.fillStyle=lg;g.fillRect(X(x0-6),Z(z0+2.4),6*sx,4.4*sz);g.globalCompositeOperation='source-over';
  // contato dos prédios (AO)
  const ao=(x,z,w,h,vert,rev)=>{const gr=vert?g.createLinearGradient(0,Z(z),0,Z(z+h)):g.createLinearGradient(X(x),0,X(x+w),0);gr.addColorStop(rev?1:0,'rgba(0,0,0,.6)');gr.addColorStop(rev?0:1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(X(x),Z(z),w*sx,h*sz)};
  ao(120,136,47,1.6,1,0);ao(120,182.4,47,1.6,1,1);ao(120,136,1.6,48,0,0);ao(165.4,136,1.6,48,0,1)})}
