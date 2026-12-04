/* ================= vendedor 3D ================= */
function mkVendor(){const g=new THREE.Group(),M=(c,e=0)=>P1(new THREE.MeshLambertMaterial({color:c,emissive:e})),blk=M(0x0a0a0e),skn=M(0xc9c2b0),wt=M(0xeeeeee),rd=M(0x9a0a0a),gold=M(0xd0a040,0x664410),eye=new THREE.MeshBasicMaterial({color:0xffffff});
const Sp=(r,m,x,y,z,sx=1,sy=1,sz=1,p=g)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,8,6),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);p.add(o);return o};
const Bx=(w,h,d,m,x,y,z,p=g)=>{const o=new THREE.Mesh(bx3(w,h,d),m);o.position.set(x,y,z);p.add(o);return o};
const Lb=(len,r0,r1,m,p)=>{const o=new THREE.Mesh(GEO('v'+len+r0+r1,()=>{const q=new THREE.CylinderGeometry(r1,r0,len,7);q.translate(0,-len/2,0);return q}),m);p.add(o);return o};
for(const s of[-1,1]){const l=new THREE.Group();l.position.set(s*.1,1.0,0);Lb(.5,.075,.06,blk,l);const l2=new THREE.Group();l2.position.y=-.5;Lb(.5,.06,.05,blk,l2);Bx(.1,.06,.24,blk,0,-.5,.05,l2);l.add(l2);g.add(l)}
const tor=new THREE.Group();tor.position.y=1.0;g.add(tor);Bx(.46,.66,.26,blk,0,.34,0,tor);Sp(.26,blk,0,.62,0,1,.45,.6,tor);Bx(.14,.5,.03,wt,0,.38,.135,tor);Bx(.05,.36,.03,rd,0,.32,.15,tor);Bx(.04,.04,.03,gold,.12,.2,.14,tor);
for(const s of[-1,1]){const lp=Bx(.08,.4,.02,blk,s*.1,.4,.14,tor);lp.rotation.z=s*.25}
const tails=[];for(const s of[-1,1]){const t=new THREE.Group();t.position.set(s*.1,.05,-.13);Bx(.18,.5,.03,blk,0,-.25,0,t);tor.add(t);tails.push(t)}
const arm=s=>{const ua=new THREE.Group();ua.position.set(s*.28,.62,0);Sp(.07,blk,0,0,0,1,1,1,ua);Lb(.55,.06,.045,blk,ua);const el=new THREE.Group();el.position.y=-.55;Lb(.55,.045,.035,blk,el);const hd=new THREE.Group();hd.position.y=-.55;Bx(.07,.03,.09,skn,0,-.02,0,hd);for(let i=0;i<5;i++){const f=Lb(.12,.008,.005,skn,hd);f.position.set(-.03+i*.015,-.03,.03);f.rotation.x=-.4-(i==0?.4:0)}Bx(.08,.05,.07,wt,0,.03,0,hd);el.add(hd);ua.add(el);tor.add(ua);return[ua,el,hd]};
const[uaL,elL]=arm(-1),[uaR,elR,hdR]=arm(1);
const case_=new THREE.Group();Bx(.38,.26,.1,gold,0,0,0,case_);Bx(.12,.03,.04,blk,0,.15,0,case_);Bx(.36,.02,.11,blk,0,0,0,case_);case_.position.set(0,-.12,.06);case_.rotation.y=PI/2;uaL.children[2]&&0;elL.add(case_);case_.position.set(.04,-.62,.12);
const neck=new THREE.Group();neck.position.y=.72;tor.add(neck);Lb(.14,.045,.04,skn,neck).position.y=.04;
const head=new THREE.Group();head.position.y=.2;neck.add(head);Sp(.15,skn,0,.1,0,.9,1.25,1,head);
for(const s of[-1,1]){Sp(.045,M(0x050505),s*.06,.15,.12,1,1,.6,head);Sp(.016,eye,s*.06,.15,.14,1,1,1,head);const e=Bx(.02,.07,.04,skn,s*.14,.1,0,head);e.rotation.z=s*.3;const st=Bx(.12,.012,.01,blk,s*.07,.0,.14,head);st.rotation.z=s*.6}
Bx(.04,.1,.04,skn,0,.08,.15,head).rotation.x=-.3;Bx(.22,.035,.03,blk,0,-.01,.13,head);
for(let i=0;i<13;i++){const a=(i-6)/6,x=a*.1,y=-.01+(1-a*a)*-.035+a*a*.03;Bx(.01,.028,.012,wt,x,y+.025,.14,head);Bx(.01,.024,.012,wt,x,y-.02,.14,head)}
const hat=new THREE.Group();head.add(hat);const hc=new THREE.Mesh(new THREE.CylinderGeometry(.14,.15,.24,10),blk);hc.position.y=.33;hat.add(hc);const hb=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.02,12),blk);hb.position.y=.22;hat.add(hb);const hr=new THREE.Mesh(new THREE.CylinderGeometry(.152,.152,.04,10),rd);hr.position.y=.25;hat.add(hr);
g.userData={tor,head,uaL,elL,uaR,elR,hdR,tails,case_};g.scale.setScalar(1.05);return g}
