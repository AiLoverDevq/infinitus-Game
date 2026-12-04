/* ================= oficina / loja ================= */
let selectedWeapon=0,weaponPreviewTarget=null,weaponPreviewScene=null,weaponPreviewCamera=null,weaponPreviewObject=null;
function setupWeaponPreview(){
 if(weaponPreviewTarget)return;
 const c=$('weaponPreview');if(!c||typeof R==='undefined')return;
 weaponPreviewScene=new THREE.Scene();weaponPreviewScene.background=new THREE.Color(0x171b1a);
 weaponPreviewScene.environment=vS.environment;
 weaponPreviewCamera=new THREE.PerspectiveCamera(34,c.width/c.height,.01,20);
 weaponPreviewCamera.position.set(.12,.34,2.55);weaponPreviewCamera.lookAt(0,0,-.13);
 weaponPreviewScene.add(new THREE.HemisphereLight(0xe5e9ee,0x33281d,1.15));
 const keyLight=new THREE.DirectionalLight(0xffe0ad,2.1);keyLight.position.set(2,3,3);weaponPreviewScene.add(keyLight);
 const fill=new THREE.DirectionalLight(0x9eb9d4,.8);fill.position.set(-3,1,1);weaponPreviewScene.add(fill);
 weaponPreviewTarget=new THREE.WebGLRenderTarget(c.width,c.height,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true});
}
function drawWeaponPreview(i){
 const c=$('weaponPreview');if(!c||typeof R==='undefined'||!VM[i])return;
 setupWeaponPreview();if(!weaponPreviewTarget)return;
 if(weaponPreviewObject)weaponPreviewScene.remove(weaponPreviewObject);
 weaponPreviewObject=VM[i].clone(true);weaponPreviewObject.visible=true;weaponPreviewObject.position.set(0,-.02,0);
 weaponPreviewObject.rotation.set(.13,-.42,-.08);weaponPreviewObject.scale.setScalar(i===3?1.05:1.32);
 weaponPreviewScene.add(weaponPreviewObject);
 const pixels=new Uint8Array(c.width*c.height*4),oldColor=R.getClearColor(new THREE.Color()),oldAlpha=R.getClearAlpha();
 try{
  R.setClearColor(0x171b1a,1);R.setRenderTarget(weaponPreviewTarget);R.clear();R.render(weaponPreviewScene,weaponPreviewCamera);
  R.readRenderTargetPixels(weaponPreviewTarget,0,0,c.width,c.height,pixels);
 }catch(e){console.warn('Weapon preview:',e)}
 finally{R.setRenderTarget(null);R.setClearColor(oldColor,oldAlpha)}
 const ctx=c.getContext('2d'),frame=ctx.createImageData(c.width,c.height),stride=c.width*4;
 for(let y=0;y<c.height;y++)frame.data.set(pixels.subarray(y*stride,(y+1)*stride),(c.height-1-y)*stride);
 ctx.putImageData(frame,0,0);
}
function weaponPrice(w){return w.price===0?'INCLUÍDA':'$'+w.price.toLocaleString('pt-BR')}
function selectWeapon(i){selectedWeapon=i;renderWeaponList();renderWeaponDetail();drawWeaponPreview(i)}
function renderWeaponList(){
 const list=$('weaponList');list.innerHTML='';
 WP.map((w,i)=>({w,i})).sort((a,b)=>a.w.price-b.w.price).forEach(({w,i},rank)=>{
  const b=document.createElement('button');b.className='weapon-choice'+(i===selectedWeapon?' selected':'');
  const top=document.createElement('span');top.className='weapon-choice-top';top.textContent=String(rank+1).padStart(2,'0')+'  '+w.n;
  const bottom=document.createElement('span');bottom.className='weapon-choice-bottom';
  bottom.textContent=w.own?'NO INVENTÁRIO':weaponPrice(w);
  b.append(top,bottom);b.onclick=()=>selectWeapon(i);list.appendChild(b);
 });
}
function renderWeaponDetail(){
 const w=WP[selectedWeapon],owned=!!w.own;
 $('weaponTitle').textContent=w.n;
 $('weaponDescription').textContent=w.d||'Arma de serviço padrão. Confiável e fácil de manter.';
 $('weaponPrice').textContent=owned?'JÁ ADQUIRIDA':weaponPrice(w);
 $('weaponDamage').textContent=String(w.dmg*(w.pel||1));
 $('weaponRate').textContent=(1/w.rate).toFixed(1)+'/s';
 $('weaponCapacity').textContent=String(w.mag);
 $('weaponBuy').disabled=owned||money<w.price;
 $('weaponBuy').textContent=owned?'ADQUIRIDA':money<w.price?'DINHEIRO INSUFICIENTE':'COMPRAR  ·  '+weaponPrice(w);
 $('weaponEquip').disabled=!owned;
 $('weaponEquip').textContent=P.w===selectedWeapon?'EQUIPADA':'EQUIPAR';
}
function renderWorkshopItems(){
 const upgrades=$('upgradeList'),supplies=$('supplyList');upgrades.innerHTML='';supplies.innerHTML='';
 const action=(host,title,desc,price,state,fn)=>{
  const b=document.createElement('button');b.className='workshop-item';b.disabled=!!state||money<price;
  const h=document.createElement('strong');h.textContent=title;
  const p=document.createElement('span');p.textContent=desc;
  const foot=document.createElement('em');foot.textContent=state||('$'+price.toLocaleString('pt-BR'));
  b.append(h,p,foot);b.onclick=()=>{if(b.disabled)return;money-=price;fn();sfx('buy');buildShop();hud()};host.appendChild(b);
 };
 UPS.forEach(([k,t,d,base])=>{const level=UP[k],cost=Math.round(base*1.6**level);action(upgrades,t,d+' · nível '+level,cost,level>=8?'NÍVEL MÁXIMO':'',()=>{UP[k]++;if(k==='hp'){P.mhp+=25;P.hp+=25}})});
 action(supplies,'Tratamento','Recupera toda a vida.',120,P.hp>=P.mhp?'VIDA COMPLETA':'',()=>P.hp=P.mhp);
 action(supplies,'Munição','Reabastece as armas adquiridas.',150,'',()=>WP.forEach(w=>{if(w.own)w.r=w.mx}));
}
function buildShop(){
 $('sm').textContent='$'+money.toLocaleString('pt-BR');
 renderWeaponList();renderWeaponDetail();renderWorkshopItems();drawWeaponPreview(selectedWeapon);
}
function openShop(){
 talkOpen=false;$('npcTalk').style.display='none';shopOpen=true;jx=jy=0;FH=0;st=lk=null;
 $('stick').style.display='none';$('be').style.display='none';buildShop();$('shop').style.display='flex';
}
function closeShop(){shopOpen=false;$('shop').style.display='none';$('be').style.display='none';wakeShopPending=false}
function buySelectedWeapon(){
 const w=WP[selectedWeapon];if(w.own||money<w.price)return;
 money-=w.price;w.own=1;w.m=w.mag;w.r=w.mx;setW(selectedWeapon);sfx('buy');buildShop();hud();
}
function equipSelectedWeapon(){if(WP[selectedWeapon].own){setW(selectedWeapon);renderWeaponDetail();hud();sfx('click')}}
let talkOpen=false,talkIndex=0;
const vendorLines=[
 'Você conseguiu voltar. Este lugar acima da dungeon é o Refúgio — um ponto de respiro fora do pesadelo.',
 'Aquele portal roxo ali é uma fenda instável: ele te puxa de volta para as profundezas da dungeon quando você estiver pronto.',
 'Aqui na oficina eu guardo armas, melhorias e suprimentos. Use o dinheiro das rodadas para se armar antes de descer.',
 'Quando quiser ver o catálogo ou comprar melhorias, é só escolher a opção de loja aqui ou falar comigo de novo.'
];
function vendorType(text){
 const node=$('npcLine');node.textContent='';let i=0;
 const type=()=>{if(!talkOpen)return;if(i<text.length){node.textContent+=text[i];if(text[i]!==' '&&text[i]!=='.'&&text[i]!==',')tone('square',570+(i%5)*48,440,.035,.018);i++;setTimeout(type,24)}};
 type();
}
function openVendorTalk(){
 if(S!=='play'||worldLevel!=='upper'||!ven)return;
 shopOpen=true;talkOpen=true;talkIndex=0;FH=0;jx=jy=0;$('stick').style.display='none';$('be').style.display='none';
 $('npcTalk').style.display='flex';$('npcName').textContent='O COMERCIANTE';$('npcContinue').textContent='CONTINUAR';vendorType(vendorLines[0]);
}
function continueVendorTalk(){
 if(!talkOpen)return;
 talkIndex++;
 if(talkIndex>=vendorLines.length){vendorType('Boa sorte lá embaixo. E não volte sem gastar o que ganhou.');$('npcContinue').textContent='ENTENDI';talkIndex=vendorLines.length;return}
 vendorType(vendorLines[talkIndex]);
}
function closeVendorTalk(){talkOpen=false;shopOpen=false;$('npcTalk').style.display='none'}
$('weaponBuy').addEventListener('click',buySelectedWeapon);
$('weaponEquip').addEventListener('click',equipSelectedWeapon);
$('sc').onclick=closeShop;$('be').onclick=openVendorTalk;
$('npcContinue').onclick=()=>{if(talkIndex>=vendorLines.length)closeVendorTalk();else continueVendorTalk()};
$('npcShop').onclick=()=>{closeVendorTalk();openShop()};
$('npcClose').onclick=closeVendorTalk;
