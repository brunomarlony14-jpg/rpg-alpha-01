/* Shared HUD preferences; independent of campaign and tower saves. */
(function(root, factory){
  if(typeof module==='object' && module.exports){module.exports=factory;return}
  // Use the persistent interface's store when embedded in the same-origin shell.
  try {if(root.parent!==root && root.parent.NexorynHUD){root.NexorynHUD=root.parent.NexorynHUD;return}} catch(_){}
  root.NexorynHUD=factory(root);
})(typeof window==='object'?window:globalThis,function(host){
  const key='nexoryn.hud.v1', legacy='arenaHUDdc';
  const keys=['joy','attack','dodge','special','ultimate'];
  const copy=v=>JSON.parse(JSON.stringify(v));
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  let memory=null;
  function normalize(raw){
    if(!raw || typeof raw!=='object')return null;
    const v=raw.schema===1?raw.controls:raw;
    if(!v || typeof v!=='object')return null;
    const out={};
    for(const k of keys){
      const item=v[k];
      if(item && ['x','y','size','alpha'].every(n=>Number.isFinite(item[n])))
        out[k]={x:Math.max(40,item.x),y:clamp(item.y,40,500),size:clamp(item.size,.65,1.4),alpha:clamp(item.alpha,.35,1)};
    }
    return Object.keys(out).length?out:null;
  }
  function get(kind,name){try{return JSON.parse(host[kind].getItem(name)||'null')}catch(_){return null}}
  function put(kind,controls){
    try{
      const storage=host[kind], encoded=JSON.stringify({schema:1,controls});
      storage.setItem(key,encoded);
      if(storage.getItem(key)!==encoded)return false;
      // Legacy readers retain compatibility; this mirror is not required to succeed.
      try{storage.setItem(legacy,JSON.stringify(controls))}catch(_){}
      return true;
    }catch(_){return false}
  }
  function load(defaults){
    const saved=memory || normalize(get('localStorage',key)) || normalize(get('sessionStorage',key)) || normalize(get('localStorage',legacy)) || normalize(get('sessionStorage',legacy));
    return {...copy(defaults),...(saved?copy(saved):{})};
  }
  function save(settings){
    const controls=normalize(settings);
    if(!controls || keys.some(k=>!controls[k]))return 'invalid';
    memory=copy(controls);
    if(put('localStorage',controls)){
      try{host.sessionStorage.removeItem(key)}catch(_){}
      return 'local';
    }
    if(put('sessionStorage',controls))return 'session';
    return 'memory';
  }
  return {load,save};
});
