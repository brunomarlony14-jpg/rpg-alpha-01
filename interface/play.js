'use strict';
(function(root){
// One entry layer for both existing engines. Their original pages and assets
// are unchanged; the legacy buttons remain the single source of game actions.
function open(params,onReturn){
const mode = params.get('mode');
const zone = params.get('scene');
const modes = {
  tower: {zone:'exterior', action:'towerStart', title:'Torre do Apocalipse'},
  scenario: {action:'towerStart', title:'Laboratório de cenários', dest:'dev'},
  hordes: {zone:'village', action:'oldTower', title:'Laboratório de Criaturas — combate por hordas', dest:'creatures'},
  free: {zone:'village', action:'freeStart', title:'Laboratório de Criaturas — treino livre', dest:'creatures'},
  hud: {zone:'village', title:'Personalizar HUD', dest:'settings'},
  diagnostic: {title:'Diagnóstico', dest:'settings'}
};
const config = Object.hasOwn(modes,mode) ? modes[mode] : null;
const hosted=!!onReturn;
const siteRoot=new URL(hosted?'./':'../',location.href);
const host=document.createElement('section');host.className='nx-play-host';host.setAttribute('aria-label','Ambiente de jogo NEXORYN');
host.innerHTML='<section class="nx-loading" role="status"><strong>NEXORYN</strong><span data-message>Carregando ambiente…</span><span data-detail></span><button data-retry hidden>Tentar novamente</button><button data-return>Voltar ao menu principal</button></section>';
document.body.append(host);
const loader=host.querySelector('.nx-loading'),message=host.querySelector('[data-message]'),detail=host.querySelector('[data-detail]'),retry=host.querySelector('[data-retry]');
const BOOT_LIMIT_MS=35000, SLOW_MS=12000;
let frame=null,checkTimer=null,closed=false,attempt=0,state='idle';
const titleBefore=document.title;
function clearWatch(){if(checkTimer!==null){clearInterval(checkTimer);checkTimer=null}}
function discardFrame(){
  const old=frame;frame=null;
  if(!old)return;
  try{old.contentWindow?.nxDestroyGame?.()}catch(_){}
  old.remove();
}
function dispose(){if(closed)return;closed=true;state='closed';clearWatch();discardFrame();host.remove();document.title=titleBefore;}
function goBack(dest=config?.dest||'menu'){
  if(closed)return;dispose();
  if(hosted){onReturn(dest);return}
  const back=new URL('index.html?menu=1',siteRoot);
  if(dest!=='menu')back.searchParams.set('screen',dest);
  location.replace(back.href);
}
host.querySelector('[data-return]').onclick=()=>goBack('menu');
retry.onclick=()=>{if(!closed&&state==='failed'&&config&&zoneValid)startAttempt()};
function fail(text,canRetry=true,reason=''){
  if(closed)return;
  state='failed';clearWatch();discardFrame();
  message.textContent=text;detail.textContent=reason;retry.hidden=!canRetry;loader.hidden=false;
}
function show(){state='ready';clearWatch();loader.hidden=true;frame.classList.add('ready');}
function button(doc,parent,label,fn){const b=doc.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;parent.append(b);return b;}
async function configure(doc,win){
  const start=doc.getElementById('towerStart'), hud=doc.getElementById('editHud');
  const initial=start.parentElement;
  const testPanel=doc.getElementById('mode')?.closest('details')?.parentElement;
  // Keep the startup screen only as an invisible engine guard in settings previews.
  initial.style.display='none';
  if(testPanel && mode!=='free') testPanel.style.display='none';
  const nav=doc.getElementById('nxNav'), dialog=doc.getElementById('nxDialog');
  // Fullscreen is available in the shared navigation menu; no duplicate control.
  doc.getElementById('nxLegacyFull')?.style.setProperty('display','none');
  for(const b of doc.querySelectorAll('button'))if(b!==nav && b.textContent.trim()==='Menu' && b.style.position==='fixed')b.style.display='none';
  const oldHud=()=>hud.click();
  const hudSave=doc.getElementById('hudSave');
  // The original game owns pause, its clocks, and orientation. Expose only
  // a small bridge to the existing Phaser scene, without copying its code.
  const bridge=doc.createElement('script');bridge.textContent=
    "(()=>{let pausedByMenu=false;window.nxPauseRoute=()=>{if(typeof scene==='undefined'||!scene||!scene.scene)return;if(scene.scene.isActive()){pausedByMenu=true;scene.scene.pause()}};window.nxResumeRoute=()=>{if(pausedByMenu){pausedByMenu=false;if(!matchMedia('(orientation: portrait)').matches)scene.scene.resume()}}})();";
  doc.body.append(bridge);bridge.remove();
  const pause=()=>win.nxPauseRoute?.(), resume=()=>win.nxResumeRoute?.();
  function diagnostics(done){
    const overlay=doc.createElement('section');overlay.id='nxDiagnostic';
    overlay.style.cssText='position:fixed;inset:0;z-index:10002;background:#100619f5;color:#f1ce89;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:12px;padding:20px;text-align:center;font:16px Georgia,serif';
    const heading=doc.createElement('strong');heading.textContent='Diagnóstico do ambiente • 0.5.6c';overlay.append(heading);
    const output=doc.createElement('pre');output.style.cssText='white-space:pre-wrap;overflow:auto;max-width:95%;max-height:50vh;color:#fff;font:14px monospace';overlay.append(output);
    const refresh=()=>{const errors=win.arenaErrors||[];output.textContent=(doc.getElementById('labFps')?.textContent||'')+'\n'+(errors.length?errors.join('\n'):'Nenhum erro registrado')};
    refresh();button(doc,overlay,'Atualizar',refresh);button(doc,overlay,'Voltar',()=>{overlay.remove();done()});doc.body.append(overlay);
  }
  function setupSettings(){
    if(!dialog || !nav) return;
    const opts=doc.createElement('section');opts.hidden=true;opts.style.cssText='display:none;flex-direction:column;gap:10px;align-items:center';
    const mainChildren=[...dialog.children];
    function setMenu(open){opts.hidden=!open;opts.style.display=open?'flex':'none';for(const el of mainChildren)el.hidden=open}
    const setting=button(doc,dialog,'Configurações',()=>setMenu(true));mainChildren.push(setting);
    dialog.append(opts);
    button(doc,opts,'Personalizar HUD',()=>{dialog.hidden=true;oldHud()});
    button(doc,opts,'Diagnóstico',()=>{dialog.hidden=true;diagnostics(()=>{dialog.hidden=false;setMenu(true)})});
    button(doc,opts,'Voltar',()=>setMenu(false));
    nav.onclick=()=>{pause();setMenu(false);dialog.hidden=false};
    const close=doc.getElementById('nxClose');if(close)close.onclick=()=>{dialog.hidden=true;setMenu(false);resume()};
    const full=doc.getElementById('nxFull');if(full){full.onclick=async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen?.();await window.screen.orientation?.lock?.('landscape')}catch(_){}finally{dialog.hidden=true;setMenu(false);resume()}}}
    const returnButton=doc.getElementById('nxBack');
    if(returnButton){
      returnButton.textContent='Voltar ao menu principal';
      const leave=dest=>{
        if(config.dest){goBack(dest);return}
        // In-page confirmation works in mobile viewers that suppress JS dialogs.
        const ask=doc.createElement('section');ask.style.cssText='display:grid;gap:10px;max-width:80vw;margin:auto;';
        const note=doc.createElement('p');note.textContent='Retornar ao menu principal? O progresso não salvo desta sessão poderá ser perdido.';ask.append(note);
        for(const child of dialog.children)child.hidden=true;
        dialog.append(ask);
        button(doc,ask,'Voltar ao menu principal',()=>goBack(dest));
        button(doc,ask,'Cancelar',()=>{ask.remove();setMenu(false)});
      };
      returnButton.onclick=()=>leave('menu');
      if(config.dest==='dev'||config.dest==='creatures'){
        const label=config.dest==='creatures'?'Voltar ao Laboratório de Criaturas':'Voltar ao Modo Desenvolvedor';
        const sub=button(doc,dialog,label,()=>goBack(config.dest));
        dialog.insertBefore(sub,returnButton);mainChildren.push(sub);
      }
    }
    if(hudSave){const original=hudSave.onclick;hudSave.onclick=e=>{if(original?.call(hudSave,e)!==true)return;dialog.hidden=false;setMenu(true)}}
  }
  if(mode==='hud'){
    // The hidden startup menu prevents combat while previewing the common HUD.
    if(nav)nav.style.display='none';
    oldHud();
    if(hudSave){const save=hudSave.onclick;hudSave.onclick=e=>{if(save?.call(hudSave,e)===true)goBack()}}
    else throw Error('Editor do HUD indisponível');
  }else if(mode==='diagnostic'){
    if(nav)nav.style.display='none';
    diagnostics(goBack);
  }else{
    setupSettings();
    const action=doc.getElementById(config.action);
    if(!action || typeof action.onclick!=='function')throw Error('A modalidade não está disponível nesta versão.');
    if(mode==='scenario' && zone==='exterior'){win.nxScenarioInspection=true;win.nxScenarioRoom=params.get('room')||'exterior';}
    await action.onclick.call(action);
    if(doc.getElementById('towerStart'))throw Error('O ambiente ainda não iniciou.');

  }
  // A navigated-away engine must not leave a blank or endlessly loading frame.
  const active=frame;
  doc.defaultView.addEventListener('pagehide',()=>{
    if(!closed&&state==='ready'&&frame===active)
      fail('O ambiente foi interrompido. Tente novamente.');
  },{once:true});
}
const zoneValid=['village','exterior'].includes(zone)&&(!config?.zone||config.zone===zone);
function startAttempt(){
  if(closed||!config||!zoneValid)return;
  state='loading';clearWatch();discardFrame();
  attempt++;
  loader.hidden=false;retry.hidden=true;
  message.textContent='Carregando ambiente…';detail.textContent='Conectando ao ambiente…';
  const target=new URL(zone==='exterior'?'arena/index.html?v=057-mago-01':'laboratory/index.html?v=057-mago-01',siteRoot);
  if(attempt>1)target.searchParams.set('tentativa',String(attempt));
  const next=document.createElement('iframe');next.className='nx-game-frame';
  next.title='Ambiente de jogo NEXORYN';next.setAttribute('allow','fullscreen');next.setAttribute('allowfullscreen','');
  frame=next;
  const started=Date.now();
  let lastSecond=-1, stage='', sourceLoaded=false, configuring=false;
  const check=()=>{
    if(closed||state!=='loading'||frame!==next)return;
    let doc=null,win=null;
    try{
      const candidate=next.contentDocument;
      if(candidate&&candidate.location.href===target.href){doc=candidate;win=next.contentWindow}
    }catch(_){}
    const status=win?.nxLoadStatus;
    if(status?.complete&&status.failed.length){fail('Falha no carregamento de recursos.',true,status.failed.join(' | ').slice(0,500));return}
    if(!configuring&&doc&&win?.arenaReady&&doc.getElementById('towerStart')&&doc.getElementById('editHud')){
      configuring=true;
      Promise.resolve(configure(doc,win)).then(()=>{if(!closed&&state==='loading'&&frame===next)show()}).catch(e=>{if(!closed&&state==='loading'&&frame===next)fail('Não foi possível iniciar o ambiente.',true,e.message)});
      return;
    }
    const elapsed=Date.now()-started,second=Math.floor(elapsed/1000);
    const error=doc?.getElementById('bootError')?.textContent;
    if(error&&sourceLoaded){fail('Não foi possível carregar o ambiente.',true,error.slice(0,240));return}
    if(elapsed>=BOOT_LIMIT_MS){
      fail('O ambiente demorou a carregar.',true,(error|| (status?.failed.length?status.failed.join(' | '):'Verifique a conexão e tente novamente.')).slice(0,500));return;
    }
    const phase=doc?(status?'Recursos processados: '+Math.round(status.progress*100)+'% · falhas: '+status.failed.length:'Inicializando o jogo e os recursos…'):'Conectando ao ambiente…';
    if(second!==lastSecond||phase!==stage){
      lastSecond=second;stage=phase;
      message.textContent=elapsed>=SLOW_MS?'O carregamento está demorando…':'Carregando ambiente…';
      detail.textContent=phase+' '+second+'s';
    }
  };
  // Start the deadline BEFORE navigation, including the network and CDN phase.
  // There is no dependency on the iframe's load event to recover from a stalled request.
  next.addEventListener('load',()=>{sourceLoaded=true;check()});
  checkTimer=setInterval(check,100);
  next.src=target.href;
  host.insertBefore(next,loader);
  check();
}
if(mode==='campaign'){
  fail('Campanha em desenvolvimento.',false,'Os ambientes experimentais ficam exclusivamente no Modo Desenvolvedor.');
}else if(!config||!zoneValid){
  fail('Modalidade indisponível.',false);
}else{
  document.title='NEXORYN 0.5.6c — '+config.title;
  startAttempt();
}
return {dispose,goBack};
}
root.NexorynPlay={open};
if(document.body.dataset.nxStandalone==='true')open(new URLSearchParams(location.search));
})(window);
