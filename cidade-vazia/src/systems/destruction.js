/* props: dano e destruição */
function hitProp(s,dmg,dir,pt,w){s.hp-=dmg;chunks(pt.x,pt.y,pt.z,3,3,[new THREE.Color(PD[s.k].col),new THREE.Color(0xffcc66)],.07,0);if(s.hp<=0)breakProp(s,dir,w.pw)}
function breakProp(s,dir,pw){if(s.dead)return;s.dead=1;if(typeof missionProgress==='function')missionProgress('break');const g=s.obj,d=PD[s.k];if(!g)return;if(s.cells){const[x,z,w=1,dd=1]=s.cells;mark(x-w/2,z-dd/2,x+w/2,z+dd/2,0)}
g.updateMatrixWorld(true);const x=s.x,y=gY(x,s.z)+d.cy,z=s.z;
if(s.k=='glass'){chunks(x,y,z,28,5,[new THREE.Color(0xaaccee),new THREE.Color(0xddeeff)],.12,0);sfx('glass')}
else{[...g.children].forEach(c=>{scene.attach(c);debris(c,dir,pw*.8+2,.4,0)});chunks(x,y,z,14,6,[new THREE.Color(d.col),new THREE.Color(0x333333)],.15,0);sfx('crash');if(s.k=='vend')for(let i=0;i<3;i++)gain(5+(rnd()*10|0))}
scene.remove(g);s.obj=null;if(s.k=='barrel')explode(x,y,z)}
function explode(x,y,z){sfx('boom');const f=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshBasicMaterial({color:0xff9030}));f.position.set(x,y,z);scene.add(f);fxs.push({m:f,t:0});XL.position.set(x,y+1,z);XL.intensity=6;
chunks(x,y,z,22,12,[new THREE.Color(0x222222),new THREE.Color(0xff8020),new THREE.Color(0xaaaaaa)],.2,0);decal(x,z,3,new THREE.Color(0x0a0a0a));P.shake=Math.max(P.shake,Math.max(0,1.2-Math.hypot(x-P.x,z-P.y)/15));
for(const m of[...mons]){const dx=m.x-x,dz=m.y-z,d=Math.hypot(dx,dz);if(d<7&&mons.includes(m)){const dir={x:dx/(d||1),y:.3,z:dz/(d||1)};m.hp-=260*(1-d/7);if(m.hp<=0)killMon(m,dir,13);else{for(const k of['uaL','elR','thL','head'])if(rnd()<.5&&!m.nd[k].gone)detach(m,k,dir,10)}}}
const dp=Math.hypot(x-P.x,z-P.y);if(dp<6)hurtP(45*(1-dp/6));for(const s of[...actP]){if(s.dead)continue;const d=Math.hypot(s.x-x,s.z-z);if(d<6&&d>.1)setTimeout(()=>{if(!s.dead&&s.obj){s.hp-=120*(1-d/6);if(s.hp<=0)breakProp(s,{x:(s.x-x)/d,y:.3,z:(s.z-z)/d},9)}},120+d*60)}}
