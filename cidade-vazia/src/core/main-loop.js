$('go').onclick=()=>{ainit();const d=document.documentElement;try{d.requestFullscreen&&d.requestFullscreen().catch(()=>{});screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}newGame()};
let last=0,perfAcc=0,perfN=0,perfT=0;
function adaptPerf(dt){ /* PERF: FPS baixo → resolução interna desce (240→208→176); folga → volta */
 perfAcc+=dt;perfN++;perfT+=dt;if(perfT<1.2||!perfN)return;const avg=perfAcc/perfN;perfAcc=0;perfN=0;perfT=0;
 const cur=window.PERF_RH||240;
 if(avg>.023&&cur>176){window.PERF_RH=cur-32;resize()}
 else if(avg<.0135&&cur<240){window.PERF_RH=cur+32;resize()}
}
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(dt>0)adaptPerf(dt);if(S==='cutscene'){tickCutscene(dt)}else if(S!='title'&&S!='paused'&&S!='reward'){update(dt)}
R.setRenderTarget(rt);R.clear();R.render(scene,cam);if(S!='title'&&S!='cutscene'){R.clearDepth();R.render(vS,vC)}R.setRenderTarget(null);R.clear();R.render(postS,postC)}
requestAnimationFrame(loop);

