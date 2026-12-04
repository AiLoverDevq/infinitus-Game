const vm=require('vm'),fs=require('fs');const R=process.env.HOME+'/cidade-vazia/src/';
function stub(){const f=function(){};return new Proxy(f,{get(t,k){if(k===Symbol.toPrimitive)return()=>0;if(k==='then')return undefined;if(k==='length')return 0;if(k===Symbol.iterator)return function*(){};return stub()},apply(){return stub()},construct(){return stub()},set(){return true}})}
const THREE=new Proxy({},{get(t,k){return stub()}});
let calls=0;
const ctx={THREE,console,Math,Uint8Array,Int32Array,Int16Array,JSON,PI:Math.PI,rnd:Math.random,clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),lerp:(a,b,t)=>a+(b-a)*t,
 P1:m=>m,mons:[],debs:[],scene:{add(){},remove(){},attach(){}},sfx(){},tone(){calls++},spray(){calls++},chunks(){},decal(){calls++},debris(){},BCOL:[1,2,3,4],BONE:1,_v:{x:0,y:0,z:0},T:0,round:3,UP:{spd:0},P:{run:0,x:0,y:0,a:0},hud(){},gain(){},WP:[],hasBlood(){},
 map:new Uint8Array(312*312),solidAt:()=>false,gY:()=>0,wave:0,window:{},document:{createElement:()=>({getContext:()=>stub()})},$:()=>stub(),lookP:0,UPS:[],woodT:stub()};
ctx.globalThis=ctx;vm.createContext(ctx);
for(const f of ['config/game-data.js','entities/props.js','entities/monsters.js','entities/gore.js']){let src=fs.readFileSync(R+f,'utf8');
 // transforma const/let/class de topo em var para ficar visível no contexto
 vm.runInContext(src,ctx,{filename:f})}
vm.runInContext(`
let ok=0,fail=0;
for(let i=0;i<300;i++){const t=i%3;const D=genMonster(t);if(!(D.hp>0&&D.sp>0&&D.sc>0)){fail++;continue}const b=mkMon(t,D);ok++}
mons.length=0;
for(let i=0;i<40;i++){spawnMon(10,10)}
const m=mons[0];
for(const k of ['uaL','thR','head','elR']){if(m.nd[k]&&!m.nd[k].gone){m.nd[k].o.parent={updateWorldMatrix(){},localToWorld(v){return v},add(){}};hitMon(m,k,6,{x:1,y:0,z:0},{x:0,y:1,z:0},{kb:.5,pw:2})}}
for(const mm of mons.slice()){animGore(mm,.016)}
updGore(.1);
globalThis.RES={ok,fail,spawned:mons.length,frag:mons.filter(x=>x.frag).length};
`,ctx);
console.log(JSON.stringify(ctx.RES),'calls',calls);
