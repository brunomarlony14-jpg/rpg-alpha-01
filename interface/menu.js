'use strict';
const stage=document.querySelector('#stage'), key='nexoryn.campaign.slots.v1';let slots=[null,null,null],selected=0,name='',mode='new',screen='intro';let storageOK=true;
try{const v=JSON.parse(localStorage.getItem(key)||'null');if(Array.isArray(v)&&v.length===3)slots=v;}catch(e){storageOK=false;}
function save(){try{localStorage.setItem(key,JSON.stringify(slots));return true}catch(e){return false}}
const images=['menu','slots','name','confirm'].map(n=>{const i=new Image();i.src='interface/'+n+'.webp';return i});
async function fullscreen(){try{if(!document.fullscreenElement&&document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();if(screenOrientation()?.lock)await screenOrientation().lock('landscape')}catch(e){}}
function screenOrientation(){return window.screen.orientation}
function bg(n){stage.style.backgroundImage=`url('interface/${n}.webp')`;stage.replaceChildren();stage.classList.remove('scene-enter');void stage.offsetWidth;stage.classList.add('scene-enter');const b=document.createElement('button');b.className='utility';b.textContent='Tela cheia';b.onclick=fullscreen;stage.append(b)}
function hit(label,x,y,w,h,fn){const b=document.createElement('button');b.className='hit';b.textContent=label;b.setAttribute('aria-label',label);Object.assign(b.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});b.onclick=fn;stage.append(b);return b}
function label(t,x,y,w,h){const d=document.createElement('div');d.className='label';d.textContent=t;Object.assign(d.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});stage.append(d)}
function panel(title,body,actions){bg('menu');stage.style.backgroundImage='linear-gradient(#100619e8,#100619e8),url(interface/menu.webp)';const p=document.createElement('section');p.className='panel';const h=document.createElement('h1');h.textContent=title;p.append(h);if(body){const d=document.createElement('p');d.textContent=body;p.append(d)}for(const [t,f] of actions){const b=document.createElement('button');b.textContent=t;b.onclick=f;p.append(b)}stage.append(p);return p}
function intro(){screen='intro';bg('menu');const d=document.createElement('div');d.className='intro';d.innerHTML='<h1>NEXORYN</h1><p>THE UNBORN KING</p><button>Toque para iniciar</button>';d.querySelector('button').onclick=()=>{fullscreen();menu()};stage.append(d)}
function menu(){screen='menu';bg('menu');const version=document.createElement('span');version.className='status';version.style.left='2%';version.style.right='auto';version.style.pointerEvents='none';version.textContent='Alpha 0.5.6c — desenvolvimento';stage.append(version);hit('Novo Jogo',48,31,47,14,()=>showSlots('new'));hit('Torre do Apocalipse',49,45,46,11,tower);hit('Configurações',49,56,46,10,settings);hit('Créditos',49,66,46,10,credits);hit('Modo Desenvolvedor',49,76,46,12,dev);if(slots.some(Boolean)){label('Continuar',53,89,34,8);hit('Continuar',53,89,34,8,()=>showSlots('continue'))}}
function showSlots(m=mode){mode=m;screen='slots';bg('slots');if(m==='continue')label('Continuar campanha',28,2,48,13);slots.forEach((s,i)=>{const y=29+i*18.4;if(s)label(s.name,55,y+3,26,9);hit('Slot '+(i+1)+(s?' '+s.name:' vazio'),20,y,65,16,()=>{selected=i;if(m==='continue'){if(s)campaign();return}if(s){panel('Campanha em desenvolvimento','Este espaço já possui um personagem. O salvamento foi preservado até a estreia da campanha oficial.',[['Voltar',()=>showSlots(m)]])}else {name='';nameScreen()}})});hit('Voltar',54,87,23,10,menu)}
function nameScreen(){screen='name';bg('name');const input=document.createElement('input');input.className='name';input.placeholder='Digite seu nome';input.maxLength=20;input.value=name;input.setAttribute('aria-label','Nome do personagem');stage.append(input);const next=()=>{name=input.value.trim();if(!name){input.focus();return}confirm()};input.onkeydown=e=>{if(e.key==='Enter')next()};hit('Confirmar',39,63,36,13,next);hit('Voltar',54,87,22,10,()=>showSlots('new'))}
function confirm(){screen='confirm';bg('confirm');label(`Iniciar a campanha no Slot ${selected+1} com o nome “${name}”?`,27,34,47,21);hit('Sim',26,60,27,12,()=>{const old=slots[selected];slots[selected]={name,chapter:0,createdAt:new Date().toISOString()};if(!save()){slots[selected]=old;panel('Não foi possível salvar','O armazenamento local está indisponível.',[['Voltar',confirm]]);return}campaign()});hit('Não',57,60,25,12,nameScreen);hit('Voltar',54,87,23,10,nameScreen)}
function campaign(){screen='campaign';panel('Campanha em desenvolvimento','Seu personagem está salvo. A história oficial ainda não está disponível. Os ambientes experimentais ficam no Modo Desenvolvedor.',[['Voltar ao menu principal',menu]])}
function tower(){screen='tower';launch('tower','exterior')}
function dev(){screen='dev';panel('Modo Desenvolvedor','', [['Campanha · protótipo',()=>location.href='campaign/'],['Laboratório de cenários',scenarios],['Laboratório de Criaturas',creatures],['Voltar',menu]])}
function creatures(){screen='creatures';panel('Laboratório de Criaturas','', [['Inspeção de animações e treino livre',()=>launch('free','village')],['Combate por hordas',()=>launch('hordes','village')],['Voltar',dev]])}
function scenarios(){screen='scenarios';panel('Carregar cenário','', [['Aldeia Medieval',()=>launch('scenario','village')],['Exterior da Torre',()=>launch('scenario','exterior')],['Primeiro salão da Torre',()=>launch('scenario','exterior',{room:'hall'})],['Salão de Malphas',()=>launch('scenario','exterior',{room:'boss'})],['Voltar',dev]])}
function settings(){screen='settings';panel('Configurações','', [['Personalizar HUD',()=>launch('hud','village')],['Diagnóstico',diagnostics],['Tela cheia',fullscreen],['Sair da tela cheia',()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}],['Voltar',menu]])}
function diagnostics(){screen='diagnostics';panel('Diagnóstico','Alpha 0.5.6c em desenvolvimento. Base funcional: 760403b. Escolha o ambiente para verificar.', [['Campanha / Laboratório',()=>launch('diagnostic','village')],['Torre do Apocalipse',()=>launch('diagnostic','exterior')],['Voltar',settings]])}
let activePlay=null;
function returnTo(dest){
  activePlay=null;document.body.classList.remove('nx-playing');stage.hidden=false;
  if(dest==='dev')dev();else if(dest==='creatures')creatures();else if(dest==='settings')settings();else menu();
}
function launch(mode,scene,extra={}){
  if(activePlay)return;
  if(!window.NexorynPlay){navigate('interface/play.html?'+new URLSearchParams({mode,scene,...extra}));return}
  document.body.classList.add('nx-playing');stage.hidden=true;
  try{activePlay=window.NexorynPlay.open(new URLSearchParams({mode,scene,...extra}),returnTo)}
  catch(e){console.error(e);returnTo('menu')}
}
function credits(){screen='credits';panel('Créditos','NEXORYN — THE UNBORN KING. Criação e direção: Bruno Marlony.',[['Voltar',menu]])}
window.addEventListener('pageshow',e=>{if(e.persisted&&!activePlay)menu()});
const entry=new URLSearchParams(location.search);if(entry.get('screen')==='settings')settings();else if(entry.get('screen')==='dev')dev();else if(entry.get('screen')==='creatures')creatures();else if(entry.get('menu')==='1')menu();else intro();

function navigate(path){const d=document.createElement("div");d.className="loading";d.setAttribute("role","status");d.innerHTML='<svg viewBox="0 0 64 84" aria-hidden="true"><path d="M8 5H56M8 79H56M13 6C13 28 20 34 32 42C44 50 51 56 51 78M51 6C51 28 44 34 32 42C20 50 13 56 13 78" fill="none" stroke="#d9b46c" stroke-width="4"/><path d="M19 18H45L32 35ZM18 70L32 49L46 70Z" fill="#a52b46"/></svg><strong>NEXORYN</strong><span>Carregando ambiente…</span>';document.body.append(d);setTimeout(()=>location.assign(new URL(path,document.baseURI)),180)}
window.addEventListener("pageshow",()=>document.querySelectorAll(".loading").forEach(e=>e.remove()));

