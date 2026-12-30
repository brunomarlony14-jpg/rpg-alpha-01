(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.NexorynCreatureLoader=api;
})(globalThis,function(){
  'use strict';
  function create(scene,catalog,base='../assets/'){
    let busy=false;
    async function ensure(id){
      if(!Object.prototype.hasOwnProperty.call(catalog.entries,id))throw Error('Criatura inválida');
      if(busy||scene.load.isLoading())throw Error('Carregamento em andamento');
      busy=true;
      try{
        const entry=catalog.entries[id];
        const keys=Object.keys({...entry.actions,...entry.effects}).map(action=>entry.texturePrefix+action);
        if(keys.some(key=>!scene.textures.exists(key))){
          await new Promise((resolve,reject)=>{
            const loader=scene.load;
            const cleanup=()=>{loader.off('complete',complete);scene.events.off('shutdown',shutdown);};
            const complete=()=>{cleanup();resolve();};
            const shutdown=()=>{cleanup();reject(Error('Cena encerrada'));};
            loader.once('complete',complete);
            scene.events.once('shutdown',shutdown);
            try{catalog.loadSprites(loader,base,[id],scene.textures);loader.start();}
            catch(error){cleanup();reject(error);}
          });
        }
        const missing=keys.filter(key=>!scene.textures.exists(key));
        if(missing.length)throw Error('Recursos ausentes: '+missing.join(', '));
        catalog.registerAnimations(scene,[id]);
        return id;
      }finally{busy=false;}
    }
    return Object.freeze({ensure,isBusy:()=>busy});
  }
  return Object.freeze({create});
});
