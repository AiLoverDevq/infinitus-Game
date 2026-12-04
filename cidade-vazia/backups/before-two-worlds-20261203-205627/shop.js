/* ================= loja ================= */
function buildShop(){
 const L=$('items');L.innerHTML='';$('sm').textContent='$'+money;
 const group=(title,sub)=>{const s=document.createElement('section');s.className='shop-section';const h=document.createElement('header');h.innerHTML=`<h3>${title}</h3><p>${sub}</p>`;const grid=document.createElement('div');grid.className='shop-grid';s.append(h,grid);L.appendChild(s);return grid};
 const add=(grid,t,d,p,fn,state='')=>{const b=document.createElement('button');b.className='shop-item'+(state?' is-disabled':'');b.disabled=!!state||money<p;b.innerHTML=`<span class="shop-item-name">${t}</span><span class="shop-item-desc">${d||'Equipamento de campo.'}</span><span class="shop-item-bottom"><strong>${state|| (money<p?'SALDO INSUFICIENTE':'ADQUIRIR')}</strong><em>${state?'—':'$'+p}</em></span>`;b.onclick=()=>{if(b.disabled)return;money-=p;fn();sfx('buy');buildShop();hud()};grid.appendChild(b)};
 const weapons=group('ARMAMENTO','Armas para diferentes distâncias e situações.');
 WP.forEach((w,i)=>{if(i)add(weapons,w.n,w.d,w.price,()=>{w.own=1;w.m=w.mag;w.r=w.mx;setW(i)},w.own?'ADQUIRIDA':'')});
 const upgrades=group('MELHORIAS','Aprimore seu equipamento permanentemente.');
 UPS.forEach(([k,t,d,b])=>{const l=UP[k];add(upgrades,t,d+' · nível '+l,Math.round(b*1.6**l),()=>{UP[k]++;if(k==='hp'){P.mhp+=25;P.hp+=25}},l>=8?'NÍVEL MÁXIMO':'')});
 const supplies=group('SUPRIMENTOS','Recupere-se antes de voltar aos corredores.');
 add(supplies,'Tratamento','Restaura toda a vida.',120,()=>P.hp=P.mhp);
 add(supplies,'Munição','Reabastece todas as armas adquiridas.',150,()=>WP.forEach(w=>{if(w.own)w.r=w.mx}));
}
function openShop(){shopOpen=true;jx=jy=0;FH=0;st=lk=null;$('stick').style.display='none';buildShop();$('shop').style.display='flex'}
function closeShop(){shopOpen=false;$('shop').style.display='none';if(wakeShopPending){wakeShopPending=false;wakeSequenceStarted=false;startRound()}}
$('sc').onclick=closeShop;$('be').onclick=openShop;
