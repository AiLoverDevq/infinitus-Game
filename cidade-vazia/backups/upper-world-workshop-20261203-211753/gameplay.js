/* ================= jogo ================= */
let wakeShopPending=false,wakeSequenceStarted=false;
function hud(){const w=WP[P.w],s=`${P.hp|0}|${P.mhp}|${money}|${w.n}|${P.rl>0?'.':w.m}|${w.r}|${round}|${mons.length+wave}`;if(s==hudS)return;hudS=s;$('hp').firstChild.style.width=Math.max(0,P.hp/P.mhp*100)+'%';$('money').textContent='$'+money;$('info').textContent='RODADA '+round+'  ·  MONSTROS: '+(mons.length+wave);$('wep').innerHTML=w.n+'<br><b>'+(P.rl>0?'...':w.m)+'</b> / '+w.r}
function banner(t){const b=$('banner');b.textContent=t;b.classList.remove('on');void b.offsetWidth;b.classList.add('on')}
function pop(t){const d=document.createElement('div');d.className='pop';d.textContent=t;d.style.marginLeft=(rnd()*80-40)+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),900)}
function gain(v){money+=v;pop('+$'+v);sfx('coin')}
function newGame(){wakeShopPending=false;wakeSequenceStarted=false;money=0;for(const k in UP)UP[k]=0;WP.forEach((w,i)=>{w.own=i==0;w.m=w.mag;w.r=i?0:24});round=0;buildCity();
P={x:ST.x0-6,y:ST.z0+1,a:0,gy:0,hp:100,mhp:100,w:0,cd:0,rl:0,rt:1,rp:0,pv:0,kx:0,ky:0,shake:0,fov:0,wk:0,flash:0,hurt:0,hm:0,bp:0,ba:0,sk:0,sf:0,yv:0,ly:0,beam:0,st:9,ej:1,sw:0,blood:0};lookP=0;shopOpen=false;$('shop').style.display='none';$('be').style.display='none';$('portalBtn').style.display='none';$('menu').style.display='none';$('pauseMenu').style.display='none';$('pauseBtn').style.display='block';$('pauseBtn').textContent='Ⅱ';S='play';ambMode=-1;ambient(0);startRound();actProps()}

function beginWakeCutscene(){
 if(wakeSequenceStarted)return;wakeSequenceStarted=true;S='cutscene';FH=0;jx=jy=0;P.ba=0;P.sk=0;tone('sine',170,32,1.1,.18);
 const overlay=$('cutscene'),speaker=$('cutsceneSpeaker'),line=$('cutsceneText');overlay.style.display='flex';overlay.classList.remove('cutscene-out');
 const beats=[['...',''],['Onde... onde eu estou?','VOCÊ'],['A saída... consegui chegar à superfície.','VOCÊ'],['Preciso me preparar.','VOCÊ']];let index=0;
 function nextBeat(){if(index>=beats.length){overlay.classList.add('cutscene-out');enterUpperWorld();P.gy=GH;P.ey=.28;P.wake=1.4;P.run=0;P.kx=P.ky=0;P.rp=P.pv=P.shake=P.fov=0;P.hp=Math.max(P.hp,55);shopOpen=true;S='play';setTimeout(()=>{overlay.style.display='none';overlay.classList.remove('cutscene-out');openShop();},900);return;}
  const [message,name]=beats[index++];speaker.textContent=name;line.textContent='';let n=0;
  const type=()=>{if(n<message.length){line.textContent+=message[n];if(message[n]!==' '&&message[n]!=='.')tone('square',620+(n%4)*35,480,.045,.022);n++;setTimeout(type,52)}else setTimeout(nextBeat,850)};setTimeout(type,350);
 }
 setTimeout(nextBeat,550);
}

function startRound(){round++;wave=Math.min(5+round*3,48);banner('RODADA '+round);hud()}
