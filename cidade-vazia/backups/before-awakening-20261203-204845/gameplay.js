/* ================= jogo ================= */
function hud(){const w=WP[P.w],s=`${P.hp|0}|${P.mhp}|${money}|${w.n}|${P.rl>0?'.':w.m}|${w.r}|${round}|${mons.length+wave}`;if(s==hudS)return;hudS=s;$('hp').firstChild.style.width=Math.max(0,P.hp/P.mhp*100)+'%';$('money').textContent='$'+money;$('info').textContent='RODADA '+round+'  ·  MONSTROS: '+(mons.length+wave);$('wep').innerHTML=w.n+'<br><b>'+(P.rl>0?'...':w.m)+'</b> / '+w.r}
function banner(t){const b=$('banner');b.textContent=t;b.classList.remove('on');void b.offsetWidth;b.classList.add('on')}
function pop(t){const d=document.createElement('div');d.className='pop';d.textContent=t;d.style.marginLeft=(rnd()*80-40)+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),900)}
function gain(v){money+=v;pop('+$'+v);sfx('coin')}
function newGame(){money=0;for(const k in UP)UP[k]=0;WP.forEach((w,i)=>{w.own=i==0;w.m=w.mag;w.r=i?0:24});round=0;buildCity();
P={x:ST.x0-3,y:ST.z0+4.5,a:0,gy:0,hp:100,mhp:100,w:0,cd:0,rl:0,rt:1,rp:0,pv:0,kx:0,ky:0,shake:0,fov:0,wk:0,flash:0,hurt:0,hm:0,bp:0,ba:0,sk:0,sf:0,yv:0,ly:0,beam:0,st:9,ej:1,sw:0,blood:0};lookP=0;shopOpen=false;$('shop').style.display='none';$('menu').style.display='none';$('pauseMenu').style.display='none';$('pauseBtn').style.display='block';$('pauseBtn').textContent='Ⅱ';S='play';ambMode=-1;ambient(0);startRound();actProps()}
function startRound(){round++;wave=Math.min(5+round*3,48);banner('RODADA '+round);hud()}
