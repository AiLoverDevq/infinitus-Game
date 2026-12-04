/* ================= modelos de arma (viewmodel) ================= */
const mat=(c,m,r,o={})=>P1(new THREE.MeshStandardMaterial(Object.assign({color:c,metalness:m,roughness:r},o)));
const STEEL=mat(0x9aa0aa,.95,.25),BLUED=mat(0x1a1d22,.9,.32),DARK=mat(0x08090b,.4,.6),BRASS=mat(0xd0a040,1,.28),RUBBER=mat(0x111111,0,.9),WOOD=mat(0xffffff,0,.5,{map:woodT}),
SLEEVE=mat(0x3a4630,0,.95),GLOVE=mat(0x1d1d20,.1,.65),GLOW=mat(0x113344,0,.3,{emissive:0x33ccff,emissiveIntensity:2}),REDDOT=P1(new THREE.MeshBasicMaterial({color:0xff2020}));
let NOHAND=0;
const B=(g,w,h,d,m,x,y,z,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);g.add(o);return o};
const C=(g,r,l,m,x,y,z,r2=r,seg=14)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r2,l,seg),m);o.rotation.x=PI/2;o.position.set(x,y,z);g.add(o);return o};
function hand(g,x,y,z,ry=0){if(NOHAND)return;const h=new THREE.Group();B(h,.075,.045,.1,GLOVE,0,0,0);for(let i=0;i<4;i++){B(h,.017,.02,.06,GLOVE,-.027+i*.018,-.03,-.06,.7);B(h,.016,.016,.04,GLOVE,-.027+i*.018,-.05,-.09,1.3)}B(h,.022,.022,.065,GLOVE,.045,-.01,-.02,0,.45);B(h,.088,.07,.05,SLEEVE,0,0,.08);B(h,.092,.085,.55,SLEEVE,0,-.01,.37,.12);h.position.set(x,y,z);h.rotation.y=ry;g.add(h)}
function mkPistol(){const g=new THREE.Group(),slide=new THREE.Group();g.add(slide);
B(g,.046,.05,.27,BLUED,0,-.012,-.1);B(g,.05,.012,.2,STEEL,0,-.042,-.08);B(g,.044,.12,.07,RUBBER,0,-.08,.03,.28);B(g,.05,.022,.075,STEEL,0,-.142,.055,.28);
B(g,.02,.02,.1,BLUED,0,-.045,-.04);B(g,.005,.04,.005,STEEL,0,-.052,-.005);B(g,.008,.012,.02,DARK,0,.018,.045);
B(slide,.052,.052,.28,STEEL,0,.024,-.12);B(slide,.054,.012,.28,BLUED,0,.052,-.12);for(let i=0;i<5;i++)B(slide,.056,.04,.004,DARK,0,.024,.0-i*.014);
B(slide,.008,.014,.012,DARK,0,.064,-.255);B(slide,.016,.014,.012,DARK,0,.064,.01);C(slide,.011,.05,DARK,0,.024,-.27);B(slide,.004,.03,.09,DARK,.027,.022,-.1);
hand(g,0,-.095,.04,.2);hand(g,-.05,-.1,-.03,.62);g.userData={slide,mz:new THREE.Vector3(0,.026,-.3)};return g}
function mkShotgun(){const g=new THREE.Group(),pump=new THREE.Group();g.add(pump);
C(g,.02,.82,BLUED,0,.025,-.43);C(g,.016,.62,STEEL,0,-.028,-.33);B(g,.012,.006,.78,STEEL,0,.049,-.41);C(g,.021,.02,STEEL,0,-.028,-.64);
const bead=new THREE.Mesh(new THREE.SphereGeometry(.006,8,6),BRASS);bead.position.set(0,.056,-.8);g.add(bead);
B(g,.06,.1,.32,BLUED,0,0,-.02);B(g,.064,.012,.32,STEEL,0,.055,-.02);B(g,.004,.04,.11,DARK,.031,.012,-.05);B(g,.04,.012,.13,STEEL,0,-.056,-.03);B(g,.018,.014,.02,DARK,0,.062,.11);
B(g,.05,.1,.38,WOOD,0,-.025,.35,.1);B(g,.052,.115,.02,RUBBER,0,-.075,.545,.1);B(g,.04,.09,.07,WOOD,0,-.075,.14,.45);
B(g,.006,.006,.08,STEEL,0,-.098,.015);B(g,.006,.04,.006,STEEL,0,-.078,-.025);B(g,.006,.03,.006,STEEL,0,-.083,.055);B(g,.005,.026,.008,STEEL,0,-.07,.01,.2);
B(pump,.07,.062,.24,WOOD,0,-.03,-.34);for(let i=0;i<8;i++)B(pump,.074,.066,.005,DARK,0,-.03,-.245-i*.027);B(pump,.03,.01,.1,STEEL,0,-.065,-.2);
hand(pump,0,-.075,-.34,-.55);hand(g,0,-.09,.15,.2);g.userData={pump,mz:new THREE.Vector3(0,.025,-.86)};return g}
function mkSSG(){const g=new THREE.Group(),br=new THREE.Group();br.position.set(0,.02,-.04);g.add(br);
for(const s of[-1,1]){C(br,.022,.82,BLUED,s*.023,0,-.42);C(br,.017,.014,DARK,s*.023,0,-.83)}B(br,.05,.01,.8,STEEL,0,.026,-.42);B(br,.098,.055,.24,WOOD,0,-.045,-.3);B(br,.1,.02,.1,STEEL,0,-.015,-.06);
B(g,.1,.12,.2,STEEL,0,-.005,.06);B(g,.104,.03,.08,BLUED,0,.06,.04);for(const s of[-1,1])B(g,.012,.04,.02,BRASS,s*.035,.05,.0);
B(g,.056,.115,.42,WOOD,0,-.045,.4,.12);B(g,.058,.125,.02,RUBBER,0,-.1,.61,.12);B(g,.006,.006,.1,STEEL,0,-.1,.04);B(g,.006,.045,.006,STEEL,0,-.08,.0);B(g,.006,.03,.006,STEEL,0,-.085,.09);
hand(br,0,-.085,-.3,-.55);hand(g,0,-.1,.2,.2);g.userData={open:br,mz:new THREE.Vector3(0,.02,-.88)};return g}
function mkSMG(){const g=new THREE.Group();
B(g,.056,.09,.38,BLUED,0,0,-.04);B(g,.034,.014,.38,STEEL,0,.052,-.04);B(g,.062,.07,.24,DARK,0,-.008,-.28);for(let i=0;i<5;i++)B(g,.02,.012,.02,STEEL,.032,0,-.2-i*.04);
C(g,.012,.2,STEEL,0,.012,-.46);C(g,.026,.3,DARK,0,.012,-.58);for(let i=0;i<5;i++)C(g,.028,.004,BLUED,0,.012,-.46-i*.05);
B(g,.032,.17,.07,BLUED,0,-.13,-.06,.22);B(g,.034,.02,.075,STEEL,0,-.215,-.08,.22);B(g,.044,.11,.05,RUBBER,0,-.1,.1,-.3);
B(g,.04,.06,.1,DARK,0,.085,.0);B(g,.036,.05,.005,P1(new THREE.MeshStandardMaterial({color:0x223344,metalness:1,roughness:.05})),0,.092,-.045);B(g,.006,.006,.004,REDDOT,0,.092,-.05);
B(g,.036,.05,.2,DARK,0,.0,.25);B(g,.04,.07,.02,RUBBER,0,-.005,.36);B(g,.03,.08,.04,RUBBER,0,-.11,-.27);
hand(g,0,-.09,-.27,-.5);hand(g,0,-.1,.11,.2);g.userData={mz:new THREE.Vector3(0,.012,-.74)};return g}
function mkRail(){const g=new THREE.Group();
B(g,.08,.1,.46,BLUED,0,0,-.02);B(g,.07,.025,.4,STEEL,0,.062,-.02);B(g,.082,.06,.2,DARK,0,-.01,.24);
for(const s of[-1,1]){B(g,.022,.034,.8,STEEL,s*.034,.02,-.55);B(g,.008,.026,.78,GLOW,s*.019,.02,-.55)}
for(let i=0;i<7;i++){C(g,.044,.016,BLUED,0,.02,-.25-i*.1,.044,20);C(g,.034,.019,GLOW,0,.02,-.25-i*.1,.034,20)}
C(g,.01,.7,GLOW,0,.02,-.58);C(g,.028,.2,BLUED,.075,-.01,-.05);C(g,.03,.05,GLOW,.075,-.01,-.05);C(g,.028,.2,BLUED,-.075,-.01,-.05);B(g,.07,.02,.1,STEEL,0,.085,-.15);
B(g,.04,.11,.06,RUBBER,0,-.1,.08,-.25);B(g,.03,.05,.04,STEEL,0,-.05,-.2);B(g,.055,.1,.22,BLUED,0,-.02,.4);B(g,.06,.11,.02,RUBBER,0,-.02,.52);
hand(g,0,-.07,-.17,-.5);hand(g,0,-.12,.1,.2);g.userData={mz:new THREE.Vector3(0,.02,-.98)};return g}
const vm=new THREE.Group();vS.add(vm);const VM=[mkPistol(),mkSMG(),mkShotgun(),mkSSG(),mkRail()];VM.forEach(m=>vm.add(m));
{const es=new THREE.Scene(),sg=new THREE.SphereGeometry(10,16,10),pos=sg.attributes.position,col=[];for(let i=0;i<pos.count;i++){const y=pos.getY(i)/10,c=new THREE.Color().setHSL(.6,.2,.08+Math.max(0,y)*.35);col.push(c.r,c.g,c.b)}sg.setAttribute('color',new THREE.Float32BufferAttribute(col,3));es.add(new THREE.Mesh(sg,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));
for(const[x,y,z,w,h]of[[4,6,-3,5,.5],[-5,3,2,.5,4],[0,2,7,6,.5]]){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,w>h?.5:w),new THREE.MeshBasicMaterial({color:new THREE.Color(5,4.6,4)}));b.position.set(x,y,z);es.add(b)}
vS.environment=new THREE.PMREMGenerator(R).fromScene(es,.04).texture}
vS.add(new THREE.HemisphereLight(0xdde4ff,0x302418,.6));const vD=new THREE.DirectionalLight(0xffffff,1.3);vD.position.set(1,2,1.5);vS.add(vD);
const vFL=new THREE.PointLight(0xff9a40,0,3);vS.add(vFL);
const flash=new THREE.Group();{const fm=new THREE.MeshBasicMaterial({color:0xffd070}),cg=new THREE.ConeGeometry(.05,.32,6);cg.translate(0,.16,0);cg.rotateX(-PI/2);flash.add(new THREE.Mesh(cg,fm));for(let i=0;i<7;i++){const c=new THREE.Mesh(cg,fm);c.rotation.set((rnd()-.5)*1.3,(rnd()-.5)*1.3,i);c.scale.set(.6,.6,.5);flash.add(c)}flash.add(new THREE.Mesh(new THREE.IcosahedronGeometry(.05,0),new THREE.MeshBasicMaterial({color:0xffffff})))}
R.compile(vS,vC);
