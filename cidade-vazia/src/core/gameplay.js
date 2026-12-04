/* ================= jogo ================= */
let wakeShopPending=false,wakeSequenceStarted=false,cinematic=null;
function hud(){const w=WP[P.w],rem=mons.length+wave,s=[P.hp|0,P.mhp,money,w.n,P.rl>0?'.':w.m,w.r,round,rem].join('|');if(s==hudS)return;hudS=s;const pct=Math.max(0,P.hp/P.mhp*100);$('hp').firstChild.style.width=pct+'%';$('money').textContent='$'+money;$('info').textContent='R'+round+' · ALVOS '+rem+' · HP '+(P.hp|0);$('wep').innerHTML=w.n+'<br><b>'+(P.rl>0?'REC':w.m)+'</b> / '+w.r}
function banner(t){const b=$('banner');b.textContent=t;b.classList.remove('on');void b.offsetWidth;b.classList.add('on')}
function pop(t){const d=document.createElement('div');d.className='pop';d.textContent=t;d.style.marginLeft=(rnd()*80-40)+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),900)}
function gain(v){money+=v;pop('+$'+v);sfx('coin')}
function newGame(){wakeShopPending=false;wakeSequenceStarted=false;cinematic=null;talkOpen=false;selectedWeapon=0;money=0;for(const k in UP)UP[k]=0;WP.forEach((w,i)=>{w.own=i==0;w.m=w.mag;w.r=i?0:24});round=0;buildCity();resetPerks();assignMission();
P={x:ST.x0-6,y:ST.z0+1,a:0,gy:0,hp:100,mhp:100,w:0,cd:0,rl:0,rt:1,rp:0,pv:0,kx:0,ky:0,shake:0,fov:0,wk:0,flash:0,hurt:0,hm:0,bp:0,ba:0,sk:0,sf:0,yv:0,ly:0,beam:0,st:9,ej:1,sw:0,blood:0};lookP=0;shopOpen=false;$('shop').style.display='none';$('npcTalk').style.display='none';$('be').style.display='none';$('portalBtn').style.display='none';$('menu').style.display='none';$('pauseMenu').style.display='none';$('pauseBtn').style.display='block';$('pauseBtn').textContent='Ⅱ';S='play';ambMode=-1;ambient(0);startRound();actProps()}
function beginWakeCutscene(){
 if(wakeSequenceStarted)return;wakeSequenceStarted=true;S='cutscene';FH=0;jx=jy=0;P.ba=0;P.sk=0;shopOpen=false;talkOpen=false;
 $('shop').style.display='none';$('npcTalk').style.display='none';
 tone('sine',170,32,1.1,.18);
 const overlay=$('cutscene'),speaker=$('cutsceneSpeaker'),lineEl=$('cutsceneText');
 overlay.style.display='flex';overlay.classList.remove('cutscene-out');overlay.style.backgroundColor='rgba(0,0,0,.12)';
 lineEl.textContent='';speaker.textContent='';
 cinematic={t:0,switched:false,lineIndex:-1,char:0,typeTimer:0,overlay,speaker,lineEl,from:cam.position.clone(),lines:[
  {at:.65,name:'',text:'...'},
  {at:1.7,name:'VOCÊ',text:'Onde... onde eu estou?'},
  {at:4.05,name:'VOCÊ',text:'Uma oficina... consegui chegar à superfície.'},
  {at:6.45,name:'VOCÊ',text:'Fala com o comerciante ali e vê o que este lugar tem a oferecer.'}
 ]};
}
function tickCutscene(dt){
 if(!cinematic)return;const c=cinematic;c.t+=dt;
 const overlay=c.overlay||$('cutscene'),speaker=c.speaker||$('cutsceneSpeaker'),lineEl=c.lineEl||$('cutsceneText');
 const ease=t=>{t=clamp(t,0,1);return 1-Math.pow(1-t,3)};
 const pos=(a,b,t)=>cam.position.lerpVectors(a,b,ease(t));
 const look=(x,y,z)=>cam.lookAt(x,y,z);
 if(c.t<2.25){
  const from=c.from,to=new THREE.Vector3(P.x-2.2,P.gy+3.6,P.y-4.8);
  pos(from,to,c.t/2.25);look(P.x+5,P.gy+1.1,P.y+1);
  overlayCutsceneShade(.12+.24*ease(c.t/2.25));
 }else if(c.t<3.35){
  const fade=ease((c.t-2.25)/.8);overlayCutsceneShade(.36+fade*.64);
  if(!c.switched&&c.t>=2.85){
   c.switched=true;enterUpperWorld();P.hp=Math.max(P.hp,55);P.ey=EYE;P.wake=0;
   c.upperFrom=new THREE.Vector3(P.x-9,GH+6.5,P.y-11);
   c.upperTo=new THREE.Vector3(P.x-4.5,GH+3.4,P.y-5.5);
  }
  if(c.switched){pos(c.upperFrom,c.upperTo,(c.t-2.85)/.5);look(P.x+10,GH+1.9,P.y);}
 }else if(c.t<5.8){
  const from=c.upperFrom||new THREE.Vector3(P.x-9,GH+6.5,P.y-11),to=c.upperTo||new THREE.Vector3(P.x-4.5,GH+3.4,P.y-5.5);
  pos(from,to,(c.t-3.35)/2.45);look(P.x+10,GH+1.9,P.y);
  overlayCutsceneShade(1-.55*ease((c.t-3.35)/2.45));
 }else{
  const from=c.upperTo||new THREE.Vector3(P.x-4.5,GH+3.4,P.y-5.5),to=new THREE.Vector3(P.x,GH+EYE,P.y);
  pos(from,to,(c.t-5.8)/2.4);look(P.x+6,GH+1.45,P.y);
  overlayCutsceneShade(.45*(1-ease((c.t-5.8)/2.4)));
 }
 const next=c.lines.findIndex((v,i)=>i>c.lineIndex&&c.t>=v.at);
 if(next>=0){
  c.lineIndex=next;c.char=0;c.typeTimer=0;speaker.textContent=c.lines[next].name;lineEl.textContent='';
 }
 if(c.lineIndex>=0){
  const msg=c.lines[c.lineIndex].text;c.typeTimer+=dt;
  while(c.typeTimer>=.034&&c.char<msg.length){
   c.typeTimer-=.034;lineEl.textContent+=msg[c.char];
   if(msg[c.char]!==' '&&msg[c.char]!=='.'&&msg[c.char]!==',')tone('square',590+(c.char%5)*42,460,.04,.018);
   c.char++;
  }
 }
 if(c.t>=8.35){
  cinematic=null;overlay.classList.add('cutscene-out');setTimeout(()=>{overlay.style.display='none';overlay.classList.remove('cutscene-out');overlay.style.backgroundColor='';},650);
  P.x=ST.x0-6;P.y=ST.z0+4;P.a=0;P.gy=GH;P.ey=EYE;P.wake=0;P.kx=P.ky=0;P.run=0;P.hp=Math.max(P.hp,55);
  S='play';shopOpen=false;talkOpen=false;$('shop').style.display='none';
  banner('CONVERSE COM O COMERCIANTE');hud();
 }
}
function overlayCutsceneShade(alpha){$('cutscene').style.backgroundColor='rgba(0,0,0,'+clamp(alpha,0,1)+')'}
function startRound(){round++;wave=Math.min(4+Math.round(round*2.3),42);banner('RODADA '+round);hud()}
