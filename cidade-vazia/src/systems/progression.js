/* ================= PROGRESSÃO: recompensa 1-de-3 + missões ================= */
const PERK={kick:0,park:0,rate:0};
function resetPerks(){PERK.kick=0;PERK.park=0;PERK.rate=0;MISSION.done=false;MISSION.type=null;clearMissionItems()}
const PERKS=[
 {t:'DANO +18%',d:'Todas as armas causam mais dano.',f:()=>UP.dmg++},
 {t:'VELOCIDADE +7%',d:'Corra e desvie mais rápido.',f:()=>UP.spd++},
 {t:'RECARGA +15%',d:'Recarregue bem mais rápido.',f:()=>UP.rel++},
 {t:'VIDA MÁXIMA +25',d:'+25 de vida máxima e cura 25 agora.',f:()=>{P.mhp+=25;P.hp=Math.min(P.mhp,P.hp+25)}},
 {t:'CURA GRANDE',d:'Recupera 60% da vida.',f:()=>{P.hp=Math.min(P.mhp,P.hp+P.mhp*.6)}},
 {t:'MUNIÇÃO CHEIA',d:'Reserva de todas as armas completa.',f:()=>WP.forEach(w=>{if(w.own)w.r=w.mx})},
 {t:'OURO +20%',d:'Monstros pagam mais dinheiro.',f:()=>UP.gold++},
 {t:'CHUTE BRUTAL',d:'Chute e rasteira +35% de dano.',f:()=>PERK.kick++},
 {t:'PARKOUR PRO',d:'+6% de velocidade e embalo melhor.',f:()=>PERK.park++},
 {t:'DEDO RÁPIDO',d:'Cadência de tiro +8%.',f:()=>PERK.rate++},
 {t:'BOLSO FUNDO',d:'Receba $90 agora.',f:()=>gain(90)},
];
let rewardNext=null;
function openReward(onDone){
 rewardNext=onDone||null;
 const pool=[...PERKS],pick=[];
 while(pick.length<3&&pool.length)pick.push(pool.splice(rnd()*pool.length|0,1)[0]);
 const box=$('rewardCards');box.innerHTML='';
 pick.forEach(p=>{
  const b=document.createElement('button');b.className='reward-card';
  const h=document.createElement('strong');h.textContent=p.t;
  const s=document.createElement('span');s.textContent=p.d;
  b.append(h,s);
  b.onclick=()=>{p.f();sfx('buy');$('reward').style.display='none';S='play';hud();const n=rewardNext;rewardNext=null;if(n)n()};
  box.appendChild(b);
 });
 $('reward').style.display='flex';S='reward';banner('RODADA LIMPA');
}

/* ---------------- missões (1 por descida) ---------------- */
const MISSION={type:null,need:0,have:0,pay:0,done:false,label:''};
let missionItems=[];
function clearMissionItems(){for(const o of missionItems)if(o.parent)o.parent.remove(o);missionItems=[]}
function assignMission(){
 clearMissionItems();MISSION.have=0;MISSION.done=false;
 const kinds=['collect','hunt','break'],kind=kinds[rnd()*kinds.length|0];
 if(kind==='collect'){MISSION.type=kind;MISSION.need=3;MISSION.pay=140+round*25;MISSION.label='Colete os NÚCLEOS roxos na dungeon';
  for(let i=0;i<MISSION.need;i++){
   const pt=(typeof nearMonsterPoint==='function'&&(nearMonsterPoint(8,20,false)||nearMonsterPoint(5,22,false)))||{x:P.x+6,z:P.y+6};
   const m=new THREE.Mesh(new THREE.OctahedronGeometry(.42,0),new THREE.MeshBasicMaterial({color:0xc07dff}));
   m.position.set(pt.x,1.1,pt.z);m.userData.spin=rnd()*6;
   (cityG||scene).add(m);missionItems.push(m);
  }
 }
 else if(kind==='hunt'){MISSION.type=kind;MISSION.need=6+round*2;MISSION.pay=110+round*22;MISSION.label='Elimine monstros'}
 else{MISSION.type=kind;MISSION.need=4;MISSION.pay=90+round*18;MISSION.label='Destrua objetos do cenário'}
 updateObj();
}
function missionProgress(kind){
 if(!MISSION.type||MISSION.done||worldLevel!=='lower')return;
 if(kind!==MISSION.type)return;
 MISSION.have++;
 if(MISSION.have>=MISSION.need){MISSION.done=true;gain(MISSION.pay);banner('MISSÃO CUMPRIDA  +$'+MISSION.pay);sfx('pickup')}
 updateObj();
}
function updateObj(){
 const o=$('obj');if(!o)return;
 if(worldLevel!=='lower'||!MISSION.type){o.style.display='none';return}
 o.style.display='block';
 o.textContent=MISSION.done?'OBJETIVO CUMPRIDO — volte ao portal quando quiser':'OBJETIVO: '+MISSION.label+'  '+Math.min(MISSION.have,MISSION.need)+'/'+MISSION.need+'  ·  $'+MISSION.pay;
}
function updateMission(dt){
 for(let i=missionItems.length-1;i>=0;i--){
  const m=missionItems[i];m.rotation.y+=dt*2.4;m.position.y=1.1+Math.sin(T*2.5+m.userData.spin)*.18;
  if(worldLevel==='lower'&&Math.hypot(m.position.x-P.x,m.position.z-P.y)<1.25){
   if(m.parent)m.parent.remove(m);missionItems.splice(i,1);sfx('pickup');pop('NÚCLEO');missionProgress('collect');
  }
 }
 if((updateMission._t=(updateMission._t||0)-dt)<=0){updateMission._t=.4;updateObj()}
}
