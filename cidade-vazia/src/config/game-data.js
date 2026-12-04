/* ================= dados ================= */
const WP=[
{n:'PISTOLA',d:'Arma de serviço. Fraca, mas nunca falha. Cada tiro conta.',price:0,pel:1,spr:.014,dmg:9,rate:.3,mag:15,rel:1.05,kick:.75,push:1.3,sh:.32,fv:.15,kb:.35,snd:'pistol',mx:120,fs:.55,pw:1.6},
{n:'SMG VÓRTEX',d:'Automática, rápida e controlável',price:600,pel:1,spr:.02,dmg:8,rate:.075,mag:35,rel:1.3,kick:.35,push:.6,sh:.25,fv:.2,kb:.2,snd:'smg',mx:210,fs:.35,pw:2.5},
{n:'SHOTGUN',d:'Espalha chumbo. Devastadora de perto.',price:1600,pel:8,spr:.07,dmg:9,rate:.78,mag:6,rel:1.5,kick:2.6,push:9,sh:1,fv:1,kb:.9,snd:'sg',mx:36,fs:1,pw:5},
{n:'SUPER SHOTGUN',d:'14 projéteis. Recuo brutal',price:3600,pel:14,spr:.09,dmg:11,rate:1.05,mag:2,rel:1.6,kick:3.6,push:15,sh:1.6,fv:1.6,kb:1.4,snd:'sg2',mx:30,fs:1.7,pw:7},
{n:'RAILGUN',d:'Perfura tudo em linha',price:6500,pel:1,spr:0,dmg:150,rate:.9,mag:4,rel:1.6,kick:2.2,push:6,sh:1.1,fv:.8,kb:3,pierce:1,snd:'rail',mx:24,fs:1.2,pw:9}];
const UPS=[['dmg','Dano +18%','Mais dano em tudo',150],['hp','Vida +25','Vida máxima',200],['spd','Velocidade +7%','Corra mais',180],['rel','Recarga -15%','Recarrega mais rápido',200],['gold','Ganho $ +20%','Monstros pagam mais',250]];
const MD=[
{n:'carniçal',skin:0x7d8a6a,flesh:0x8c2b2b,cloth:0x3a3228,eye:0xfff2a0,hp:32,sp:2.9,r:.4,dm:9,v:25,sc:1,sw:.33,ar:1,hunch:.35,ribs:1,clothes:1},
{n:'esfolado',skin:0xa23b3b,flesh:0x5a1414,cloth:0x222,eye:0xff3030,hp:18,sp:3.4,r:.34,dm:7,v:20,sc:.95,sw:.28,ar:.8,hunch:.7,ribs:1,clothes:0},
{n:'bruto',skin:0x5f5470,flesh:0x3a2c46,cloth:0x2a2230,eye:0xff2020,hp:130,sp:2.3,r:.62,dm:20,v:80,sc:1.5,sw:.5,ar:1.5,hunch:.25,ribs:0,clothes:0,horns:1}];
const N=312,PER=26,RD=6,BL=20,Q=10,GH=.15,EYE=1.65,ST={x0:156,z0:156};
const roadC=c=>(c%PER)<RD;
const gY=(x,z)=>(x<0||z<0||x>=N||z>=N)?0:GH;
const BUILD_MAP_DEFAULTS={
 portal:{x:128,y:0,z:160.5,snap:.5,rotX:0,rotY:0,rotZ:0},
 purpleCore:{offsetX:0,offsetY:0,offsetZ:0,rotX:0,rotY:0,rotZ:0,scale:1},
 store:{x0:156,offsetY:0,z0:156,vendorOffsetX:9.4,vendorOffsetZ:4,flicker:true,rotY:0},
 world:{size:312,boundsMinX:120,boundsMaxX:167,boundsMinZ:136,boundsMaxZ:184,offsetY:0,fogNear:16,fogFar:78,hemiIntensity:1.1,dirIntensity:.65}
};
const BUILD_MAP=JSON.parse(JSON.stringify(BUILD_MAP_DEFAULTS));
/* ================= estado ================= */
let S='title',round=0,money=0,map=new Uint8Array(N*N),dungeonMap=null,upperMap=null,upperG=null,portalObj=null,portalPos=BUILD_MAP.portal,worldLevel='lower',mons=[],debs=[],bleeders=[],fxs=[],shells=[],P={},ven=null,T=0,jx=0,jy=0,FH=0,fdT=0,next=0,shopOpen=false,lookP=0,hudT=0,hudS='',propT=0,cityG=null,storeG=null,beamM=null,specs=[],actP=[],spawnT=0,wave=0,flick=1;
const UP={dmg:0,hp:0,spd:0,rel:0,gold:0};
const FQ=new Int32Array(N*N),FD=new Int16Array(N*N).fill(9999);
const solid=(x,y)=>{x|=0;y|=0;return x<0||y<0||x>=N||y>=N||map[y*N+x]>0};
const solidAt=(x,z)=>{x=Math.floor(x);z=Math.floor(z);return x<0||z<0||x>=N||z>=N||map[z*N+x]==1};
const blocked=(x,y,r)=>solid(x-r,y-r)||solid(x+r,y-r)||solid(x-r,y+r)||solid(x+r,y+r);
function mv(e,dx,dy,r){if(!blocked(e.x+dx,e.y,r))e.x+=dx;if(!blocked(e.x,e.y+dy,r))e.y+=dy}
function ray(px,py,rx,ry){rx=rx||1e-9;ry=ry||1e-9;let mx=px|0,my=py|0;const ddx=Math.abs(1/rx),ddy=Math.abs(1/ry);let sx,sy,sdx,sdy;
if(rx<0){sx=-1;sdx=(px-mx)*ddx}else{sx=1;sdx=(mx+1-px)*ddx}if(ry<0){sy=-1;sdy=(py-my)*ddy}else{sy=1;sdy=(my+1-py)*ddy}
let side=0;for(let i=0;i<220;i++){if(sdx<sdy){sdx+=ddx;mx+=sx;side=0}else{sdy+=ddy;my+=sy;side=1}if(mx<0||my<0||mx>=N||my>=N||map[my*N+mx]==1)break}
return Math.max(side?sdy-ddy:sdx-ddx,.001)}
function flow(px,py){FD.fill(9999);let h=0,t=0;const s=(py|0)*N+(px|0);FD[s]=0;FQ[t++]=s;while(h<t){const c=FQ[h++],v=FD[c];if(v>=30)continue; /* PERF: monstros usam no máx. 30 células de distância; além disso teleportam */const x=c%N,y=(c/N)|0;
if(x>0&&!map[c-1]&&FD[c-1]>v+1){FD[c-1]=v+1;FQ[t++]=c-1}if(x<N-1&&!map[c+1]&&FD[c+1]>v+1){FD[c+1]=v+1;FQ[t++]=c+1}if(y>0&&!map[c-N]&&FD[c-N]>v+1){FD[c-N]=v+1;FQ[t++]=c-N}if(y<N-1&&!map[c+N]&&FD[c+N]>v+1){FD[c+N]=v+1;FQ[t++]=c+N}}}
