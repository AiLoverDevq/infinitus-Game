/* ================= loja ================= */
function buildShop(){const L=$('items');L.innerHTML='';$('sm').textContent='$'+money;
const add=(t,d,p,fn,dis)=>{const b=document.createElement('button');b.className='it'+(dis?' off':'');b.innerHTML=`<b>${t}</b><small>${d}</small><span>${dis||'$'+p}</span>`;b.onclick=()=>{if(dis)return;if(money<p){sfx('no');return}money-=p;fn();sfx('buy');buildShop();hud()};L.appendChild(b)};
WP.forEach((w,i)=>{if(i)add(w.n,w.d,w.price,()=>{w.own=1;w.m=w.mag;w.r=w.mx;setW(i)},w.own?'COMPRADA':0)});
UPS.forEach(([k,t,d,b])=>{const l=UP[k];add(t,d+' · nv '+l,Math.round(b*1.6**l),()=>{UP[k]++;if(k=='hp'){P.mhp+=25;P.hp+=25}},l>=8?'MÁX':0)});
add('Curar tudo','Restaura a vida',120,()=>P.hp=P.mhp);add('Munição','Reabastece todas as armas',150,()=>WP.forEach(w=>{if(w.own)w.r=w.mx}))}
function openShop(){shopOpen=true;jx=jy=0;FH=0;st=lk=null;$('stick').style.display='none';buildShop();$('shop').style.display='flex'}
function closeShop(){shopOpen=false;$('shop').style.display='none'}
$('sc').onclick=closeShop;$('be').onclick=openShop;
