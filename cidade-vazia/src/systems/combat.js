function pierceHits(h,ex,ey,ez,dx,dy,dz,tmax,pierce){h.sort((a,b)=>a.t-b.t);return pierce?h:h.slice(0,1)}
function shoot(ex,ey,ez,ya,pa,w,tg){const cp=Math.cos(pa),dx=Math.cos(ya)*cp,dy=Math.sin(pa),dz=Math.sin(ya)*cp;
let tmax=Math.min(ray(ex,ez,Math.cos(ya),Math.sin(ya))/Math.max(cp,.05),dy<-.001?ey/-dy:1e9,90);const h=[];
for(const entry of tg){for(const q of entry.sp){const ox=q.x-ex,oy=q.y-ey,oz=q.z-ez,tca=ox*dx+oy*dy+oz*dz;if(tca<0||tca>tmax)continue;const d2=ox*ox+oy*oy+oz*oz-tca*tca;if(d2<q.r*q.r)h.push({t:tca-Math.sqrt(q.r*q.r-d2),m:entry.m,k:q.k})}}
for(const s of actP){const ox=s.x-ex,oy=gY(s.x,s.z)+PD[s.k].cy-ey,oz=s.z-ez,tca=ox*dx+oy*dy+oz*dz;if(tca<0||tca>tmax)continue;const r=PD[s.k].r,d2=ox*ox+oy*oy+oz*oz-tca*tca;if(d2<r*r)h.push({t:tca-Math.sqrt(r*r-d2),s})}
h.sort((a,b)=>a.t-b.t);const hs=w.pierce?h:h.slice(0,1),dm=w.dmg*(1+.18*UP.dmg);let last=tmax;
for(const x of hs){const t=x.t,fo=1-clamp((t-8)/40,0,.6),pt={x:ex+dx*t,y:ey+dy*t,z:ez+dz*t},dir={x:dx,y:dy,z:dz};if(x.m&&mons.includes(x.m))hitMon(x.m,x.k,dm*fo,dir,pt,w);else if(x.s&&!x.s.dead)hitProp(x.s,dm*fo,dir,pt,w);last=t}
if(!hs.length||w.pierce){const pt={x:ex+dx*tmax,y:ey+dy*tmax,z:ez+dz*tmax};if(solidAt(pt.x,pt.z)){const nx=solidAt(pt.x-dx*.2,pt.z)?0:(dx>0?-1:1),nz=nx?0:(dz>0?-1:1);wallDecal(pt.x-dx*.15,pt.y,pt.z-dz*.15,nx,nz,.18+rnd()*.14,SCORCH_COL)}if(rnd()<.7){chunks(pt.x,pt.y,pt.z,2,2,[new THREE.Color(0x999999),new THREE.Color(0xffcc66)],.06,0)}}return w.pierce?tmax:last}
function fire(){const w=WP[P.w];if(P.cd>0||P.rl>0||S=='dead')return;if(w.m<=0){sfx('click');P.cd=.25;if(w.r>0)reload();return}
w.m--;P.cd=w.rate*(1-.08*(typeof PERK!=='undefined'?PERK.rate:0));P.flash=1;P.wk=1;P.st=0;P.ej=0;sfx(w.snd);
const ex=P.x,ey=P.gy+EYE,ez=P.y,tg=[];for(const m of mons){const dx=m.x-ex,dz=m.y-ez;if(dx*dx+dz*dz>5500)continue;m.g.updateMatrixWorld(true);const sp=[];for(const k in m.nd){const n=m.nd[k];if(n.gone)continue;n.o.localToWorld(_v.set(0,n.cy,0));sp.push({k,x:_v.x,y:_v.y,z:_v.z,r:n.r*m.sc*1.3})}tg.push({m,sp})}
const map_=new Map(tg.map(t=>[t,t._m]));let wd=0;const aa=aimAssist(tg,ex,ey,ez);for(let i=0;i<w.pel;i++){wd=shoot(ex,ey,ez,P.a+aa.y+(rnd()-.5)*2*w.spr,lookP+aa.p+(rnd()-.5)*2*w.spr*.8,w,tg) }
P.pv+=w.kick;P.kx-=Math.cos(P.a)*w.push;P.ky-=Math.sin(P.a)*w.push;P.shake=Math.max(P.shake,w.sh);P.fov=Math.max(P.fov,w.fv);P.a+=(rnd()-.5)*w.sh*.04;
if(w.pierce){P.beam=1;if(!beamM){beamM=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,6),P1(new THREE.MeshBasicMaterial({color:0x66e6ff})));scene.add(beamM)}const cp=Math.cos(lookP),d=new THREE.Vector3(Math.cos(P.a)*cp,Math.sin(lookP),Math.sin(P.a)*cp),s=new THREE.Vector3(ex-Math.sin(P.a)*.15,ey-.15,ez+Math.cos(P.a)*.15);beamM.position.copy(s).addScaledVector(d,wd/2);beamM.scale.set(.03,wd,.03);beamM.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d)}
if(w.m==0&&w.r>0)setTimeout(reload,w.rate*1000);hud()}
function reload(){const w=WP[P.w];if(P.rl>0||w.m>=w.mag||w.r<=0||S=='dead')return;P.rt=P.rl=w.rel*(1-.15*UP.rel);sfx('rl')}
function setW(i){if(!WP[i]||!WP[i].own||i==P.w)return;P.w=i;P.rl=0;P.cd=.3;P.sw=1;hud()}
function swap(){for(let i=1;i<=WP.length;i++){const j=(P.w+i)%WP.length;if(WP[j].own){setW(j);return}}}
function hurtP(d){if(S=='dead')return;P.hp-=d;P.hurt=1;P.shake=Math.max(P.shake,.7);sfx('hurt');hud();if(P.hp<=0){S='dead';$('menu').innerHTML='<h1 style="color:#c22">VOCÊ MORREU</h1><p>Rodada '+round+'</p><button id="go2">TENTAR DE NOVO</button>';$('menu').style.display='flex';$('go2').onclick=newGame}}
