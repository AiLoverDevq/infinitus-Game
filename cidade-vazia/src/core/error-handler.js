(function(){
 let errors=[];
 function show(msg){errors.push(String(msg));const box=document.getElementById('errorBox'),out=document.getElementById('errorText');if(box&&out){out.textContent=errors.join('\n\n');box.style.display='block'}}
 window.addEventListener('error',function(e){show('Tipo: JavaScript / recurso\nMensagem: '+(e.message||'Erro ao carregar script')+'\nArquivo: '+(e.filename||'desconhecido')+'\nLinha: '+(e.lineno||'?')+':'+(e.colno||'?')+(e.error&&e.error.stack?'\n\n'+e.error.stack:''))});
 window.addEventListener('unhandledrejection',function(e){let r=e.reason;show('Tipo: Promise rejeitada\nMensagem: '+(r&&r.stack?r.stack:String(r))) });
 window.addEventListener('DOMContentLoaded',function(){const b=document.getElementById('copyError');if(b)b.onclick=function(){const t=document.getElementById('errorText').textContent;if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>b.textContent='COPIADO!').catch(()=>{window.prompt('Copie o erro:',t)});else window.prompt('Copie o erro:',t)}});
})();
