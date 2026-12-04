$('go').onclick=()=>{ainit();const d=document.documentElement;try{d.requestFullscreen&&d.requestFullscreen().catch(()=>{});screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}newGame()};
let last=0;function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(S==='cutscene'){tickCutscene(dt)}else if(S!='title'&&S!='paused'){update(dt)}
R.setRenderTarget(rt);R.clear();R.render(scene,cam);if(S!='title'&&S!='cutscene'){R.clearDepth();R.render(vS,vC)}R.setRenderTarget(null);R.clear();R.render(postS,postC)}
requestAnimationFrame(loop);

