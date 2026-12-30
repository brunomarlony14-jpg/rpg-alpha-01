/* NEXORYN 0.5.6a — catálogo visual comum. Nenhuma regra de combate alterada. */
(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.NexorynCreatureCatalog = api;
})(typeof globalThis === 'undefined' ? this : globalThis, function() {
  'use strict';
  const directions = {
    goblin: ['down','right','up','left'],
    hero: ['down','left','right','up'],
    heroDeath: ['down','right','left','up'],
    eliteHurt: ['right','up','left','down'],
    ravok: ['right','left','up','down']
  };
  const entries = {
    protagonista: {
      folder: 'personagens/protagonista', texturePrefix: '', frameSize: 64,
      directions: directions.hero, directionOverrides: {death: directions.heroDeath},
      actions: {idle:[4,6,-1],walk:[6,12,-1],attack:[6,12,0],dodge:[6,15,0],hurt:[6,20,0],death:[6,4,0]}
    },
    goblin_selvagem: {
      folder: 'criaturas/goblin_selvagem', texturePrefix: 'g', frameSize: 64,
      directions: directions.goblin,
      actions: {idle:[4,7,-1],walk:[4,12,-1],attack:[4,12,0],hurt:[4,15,0],death:[6,8,0]}
    },
    goblin_mago: {
      folder: 'criaturas/goblin_mago', texturePrefix: 'mago', frameSize: 128,
      directions: directions.goblin,
      effects: {vfx_charge:[6,10],vfx_release:[6,12]},
      actions: {idle:[4,5,-1],walk:[8,10,-1],run:[6,14,-1],cast:[4,7,0],attack:[5,11,0],hurt:[4,12,0],death:[6,8,0]}
    },
    goblin_soldado: {
      folder: 'criaturas/goblin_soldado', texturePrefix: 'soldier', frameSize: 128,
      query: '?v=soldado-remaster-01', directions: directions.goblin,
      actions: {idle:[5,6,-1],walk:[8,12,-1],run:[8,16,-1],attack:[10,15,0],guard:[6,10,0],hurt:[4,12,0],death:[10,10,0]}
    },
    goblin_elite: {
      folder: 'criaturas/goblin_elite', texturePrefix: 'elite', frameSize: 128,
      directions: directions.goblin, directionOverrides: {hurt: directions.eliteHurt},
      actions: {idle:[4,6,-1],walk:[6,10,-1],run:[6,12,-1],attack:[6,10,0],impact:[8,12,0],hurt:[4,12,0],death:[6,8,0]}
    },
    ravok: {
      folder: 'criaturas/ravok', texturePrefix: 'ravok', frameSize: 128,
      directions: directions.ravok,
      actions: {idle:[8,6,-1],walk:[8,10,-1],run:[8,12.5,-1],prepare:[8,8,0],charge:[8,8/0.6,0],hurt:[8,12,0],death:[8,8,0]}
    }
  };
  function freeze(value) {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze); Object.freeze(value);
    }
    return value;
  }
  freeze(entries);
  const loadOrder = ['goblin_mago','ravok','goblin_soldado','goblin_elite','protagonista','goblin_selvagem'];
  const animationOrder = ['goblin_mago','protagonista','ravok','goblin_soldado','goblin_elite','goblin_selvagem'];
  function textureKey(entry, action) { return entry.texturePrefix + action; }
  function selectIds(order, ids) {
    if (ids === undefined) return order.filter(id => id !== 'goblin_mago');
    if (!Array.isArray(ids) || ids.some(id => !Object.prototype.hasOwnProperty.call(entries,id))) throw new Error('Seleção de criaturas inválida');
    const selected = new Set(ids);
    return order.filter(id => selected.has(id));
  }
  function loadSprites(loader, base='../assets/', ids, textures) {
    for (const id of selectIds(loadOrder, ids)) {
      const entry=entries[id];
      for (const action of Object.keys({...entry.actions,...entry.effects})) {
        if (textures?.exists(textureKey(entry, action))) continue;
        loader.spritesheet(textureKey(entry, action), base+entry.folder+'/'+action+'.png'+(entry.query||''), {frameWidth:entry.frameSize,frameHeight:entry.frameSize});
      }
    }
  }
  function registerAnimations(scene, ids) {
    for (const id of selectIds(animationOrder, ids)) {
      const entry=entries[id];
      for(const [action,[count,rate]] of Object.entries(entry.effects||{})){
        const key=textureKey(entry,action);
        if(!scene.anims.exists?.(key))scene.anims.create({key,frames:scene.anims.generateFrameNumbers(key,{start:0,end:count-1}),frameRate:rate,repeat:0});
      }
      for (const [action,[count,rate,repeat]] of Object.entries(entry.actions)) {
        const key=textureKey(entry,action);
        const dirs=entry.directionOverrides?.[action]||entry.directions;
        dirs.forEach((dir,row)=>{
          if (scene.anims.exists?.(key+'-'+dir)) return;
          scene.anims.create({
          key:key+'-'+dir,frames:scene.anims.generateFrameNumbers(key,{start:row*count,end:row*count+count-1}),
          frameRate:rate,repeat
          });
        });
      }
    }
  }
  const trainingActions = freeze({
    mage:Object.keys(entries.goblin_mago.actions),
    wild:Object.keys(entries.goblin_selvagem.actions),
    soldier:Object.keys(entries.goblin_soldado.actions),
    elite:Object.keys(entries.goblin_elite.actions),
    ravok:Object.keys(entries.ravok.actions)
  });
  const soldierReference = freeze(Object.fromEntries(Object.keys(entries.goblin_soldado.actions).map(action=>[action,[106,106,106,106]])));
  function visualHeights(wildHeightRatio) {
    return {wild:52*1.15*wildHeightRatio,soldier:52*1.15*.85,elite:52*1.15*1.15};
  }
  function mobVisualScale(m,action,heights) {
    if(m.mage)return heights.soldier/106;
    if(m.ravok)return .8625;
    if(m.elite)return heights.elite/102;
    if(!m.soldier)return heights.wild/47.5;
    const row=directions.goblin.indexOf(m.dir);
    return heights.soldier/(soldierReference[action]?.[row]||108);
  }
  return Object.freeze({entries,loadSprites,registerAnimations,trainingActions,soldierReference,visualHeights,mobVisualScale});
});
