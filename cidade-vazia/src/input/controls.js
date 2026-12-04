/* ================= controles ================= */
const key={};let st=null,lk=null;
addEventListener('keydown',e=>{key[e.code]=1;if(e.code=='Space'){e.preventDefault();if(!e.repeat)tryJump();return}if(!e.repeat&&(e.code=='KeyF'||e.code=='KeyV')){tryKick();return}if(!e.repeat&&(e.code=='KeyC'||e.code=='ControlLeft')){trySlide();return}if(e.code=='Escape'||e.code=='KeyP'){e.preventDefault();togglePause();return;}if(e.code=='KeyR')reload();if(e.code=='KeyQ')swap();if(e.code=='KeyE'){if(worldLevel==='upper'&&Math.hypot(portalPos.x-P.x,portalPos.z-P.y)<4.8)enterLowerWorld();else if(worldLevel==='upper'&&ven&&Math.hypot(ven.x-P.x,ven.z-P.y)<3.8)openVendorTalk();}if(e.code.startsWith('Digit'))setW(+e.code[5]-1)});
addEventListener('keyup',e=>key[e.code]=0);
function look(dx,dy){P.a+=dx*.0065;P.ly+=dx*.0065;lookP=clamp(lookP-dy*.0035,-.5,.5)}
const zone=$('zone');
zone.addEventListener('pointerdown',e=>{if(S=='title'||shopOpen)return;
if(e.pointerType=='mouse'){if(document.pointerLockElement!=zone)zone.requestPointerLock&&zone.requestPointerLock();else FH=1;return}
if(e.clientX<innerWidth*.45&&!st){st={id:e.pointerId,x:e.clientX,y:e.clientY};const b=$('stick');b.style.display='block';b.style.left=e.clientX-55+'px';b.style.top=e.clientY-55+'px'}
else if(!lk)lk={id:e.pointerId,x:e.clientX,y:e.clientY}});
addEventListener('pointermove',e=>{if(st&&e.pointerId==st.id){const dx=e.clientX-st.x,dy=e.clientY-st.y,l=Math.hypot(dx,dy),m=Math.min(l,50);jx=l?dx/l*m/50:0;jy=l?dy/l*m/50:0;$('knob').style.transform=`translate(${jx*40}px,${jy*40}px)`}
else if(lk&&e.pointerId==lk.id){look(e.clientX-lk.x,e.clientY-lk.y);lk.x=e.clientX;lk.y=e.clientY}});
const up=e=>{if(st&&e.pointerId==st.id){st=null;jx=jy=0;$('stick').style.display='none'}if(lk&&e.pointerId==lk.id)lk=null;if(e.pointerType=='mouse')FH=0};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
addEventListener('mousemove',e=>{if(document.pointerLockElement==zone)look(e.movementX,e.movementY)});
function hold(id,on,off){const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();on()});['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,()=>off&&off()))}
hold('bf',()=>FH=1,()=>FH=0);hold('bf2',()=>FH=1,()=>FH=0);hold('br',reload);hold('bs',swap);
hold('bj',()=>tryJump());hold('bk',()=>tryKick());hold('bl',()=>trySlide());
document.addEventListener('contextmenu',e=>e.preventDefault());

function pauseGame(){if(S!=='play'||shopOpen)return;window.pauseAudio();S='paused';FH=0;jx=jy=0;st=lk=null;keyClear();$('stick').style.display='none';$('bl').style.display='none';$('pauseMenu').style.display='flex';$('pauseBtn').textContent='▶';}
function resumeGame(){if(S!=='paused')return;window.resumeAudio();S='play';$('pauseMenu').style.display='none';$('pauseBtn').textContent='Ⅱ';}
function togglePause(){if(S==='play')pauseGame();else if(S==='paused')resumeGame();}
function keyClear(){for(const k in key)key[k]=0;}
$('pauseBtn').addEventListener('click',togglePause);$('resumeBtn').addEventListener('click',resumeGame);$('portalBtn').addEventListener('click',()=>{if(worldLevel==='upper'&&Math.hypot(portalPos.x-P.x,portalPos.z-P.y)<5)enterLowerWorld()});
