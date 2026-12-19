'use strict';
(function(root){
// One entry layer for both existing engines. Their original pages and assets
// are unchanged; the legacy buttons remain the single source of game actions.
function open(params,onReturn){
const mode = params.get('mode');
const zone = params.get('scene');
const modes = {
  campaign: {zone:'village', action:'towerStart', title:'Campanha'},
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
host.innerHTML='<iframe class="nx-game-frame" title="Ambiente de jogo NEXORYN" allow="fullscreen" allowfullscreen></iframe><section class="nx-loading" role="status"><strong>NEXORYN</strong><span data-message>Carregando ambiente…</span><button data-retry hidden>Tentar novamente</button><button data-return>Voltar ao menu principal</button></section>';
document.body.append(host);
const frame=host.querySelector('iframe'),loader=host.querySelector('.nx-loading'),message=host.querySelector('[data-message]'),retry=host.querySelector('[data-retry]');
let checkTimer,currentDoc,closed=false;
const titleBefore=document.title;
function dispose(){if(closed)return;closed=true;clearInterval(checkTimer);try{frame.contentWindow?.nxDestroyGame?.()}catch(_){} host.remove();document.title=titleBefore;}
function goBack(dest=config?.dest||'menu'){
  if(closed)return;dispose();
  if(hosted){onReturn(dest);return}
  const back=new URL('index.html?menu=1',siteRoot);
  if(dest!=='menu')back.searchParams.set('screen',dest);
  location.replace(back.href);
}
host.querySelector('[data-return]').onclick=()=>goBack('menu');
retry.onclick=()=>{if(!closed){currentDoc=null;loading();frame.src=frame.src;}};
function fail(text){clearInterval(checkTimer);message.textContent=text;retry.hidden=false;loader.hidden=false;frame.classList.remove('ready');}
function loading(){frame.classList.remove('ready');loader.hidden=false;retry.hidden=true;message.textContent='Carregando ambiente…';}
function show(){loader.hidden=true;frame.classList.add('ready');}
function button(doc,parent,label,fn){const b=doc.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;parent.append(b);return b;}
function configure(doc,win){
  const start=doc.getElementById('towerStart'), hud=doc.getElementById('editHud');
  const initial=start.parentElement;
  const testPanel=doc.getElementById('mode')?.closest('details')?.parentElement;
  // Keep the startup screen only as an invisible engine guard in settings previews.
  initial.style.display='none';
  if(testPanel && mode!=='free') testPanel.style.display='none';
  if(mode==='campaign') doc.getElementById('labFps')?.style.setProperty('display','none');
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
    const heading=doc.createElement('strong');heading.textContent='Diagnóstico do ambiente • 0.5.6a';overlay.append(heading);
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
    action.click();
    if(doc.getElementById('towerStart'))throw Error('O ambiente ainda não iniciou.');

  }
  doc.defaultView.addEventListener('pagehide',()=>{if(!closed)loading()},{once:true});
}
if(!config || !['village','exterior'].includes(zone) || (config.zone && config.zone!==zone)){
  fail('Modalidade indisponível.');
}else{
  document.title='NEXORYN 0.5.6a — '+config.title;
  frame.addEventListener('load',()=>{
    if(closed)return;
    let doc,win;
    try{doc=frame.contentDocument;win=frame.contentWindow;if(!doc || doc===currentDoc || doc.location.href==='about:blank')return;}catch(e){fail('Não foi possível carregar o ambiente.');return;}
    currentDoc=doc;loading();clearInterval(checkTimer);
    const started=Date.now();
    const tryStart=()=>{
      if(win.arenaReady && doc.getElementById('towerStart')&&doc.getElementById('editHud')){
        clearInterval(checkTimer);
        try{configure(doc,win);show()}catch(e){fail('Não foi possível iniciar: '+e.message)}
      } else if(Date.now()-started>60000){fail(doc.getElementById('bootError')?.textContent||'O ambiente demorou a carregar. Tente novamente.')}
    };
    checkTimer=setInterval(tryStart,100);tryStart();
  });
  frame.src=new URL(zone==='exterior'?'arena/index.html?v=056a':'laboratory/index.html?v=056a',siteRoot).href;
}

return {dispose,goBack};
}
root.NexorynPlay={open};
if(document.body.dataset.nxStandalone==='true')open(new URLSearchParams(location.search));
})(window);
