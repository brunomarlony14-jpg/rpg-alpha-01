(function(root){
'use strict';
function attach(loader,report,now=Date.now){
 const started=now(), state={progress:0,failed:[],elapsed:0,complete:false};
 function publish(){state.elapsed=Math.max(0,now()-started);report({...state,failed:state.failed.slice()});}
 loader.on('progress',v=>{state.progress=Math.max(0,Math.min(1,Number(v)||0));publish()});
 loader.on('loaderror',file=>{state.failed.push(String(file.key||'?')+' — '+String(file.src||file.url||'?'));publish()});
 loader.once('complete',()=>{state.complete=true;publish()});
 publish();return state;
}
if(typeof module==='object'&&module.exports)module.exports=attach;
else root.nxAttachLoadDiagnostics=attach;
})(typeof window==='undefined'?globalThis:window);
