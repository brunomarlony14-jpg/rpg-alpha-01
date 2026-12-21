'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'), vm=require('node:vm'), path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
function element(tag='div'){
  const e={tag,hidden:false,children:[],style:{},textContent:'',listeners:{},dataset:{},className:'',removed:false};
  e.classes=new Set();
  e.classList={add:c=>e.classes.add(c),remove:c=>e.classes.delete(c),contains:c=>e.classes.has(c)};
  e.setAttribute=(k,v)=>e[k]=v;
  e.append=(...children)=>{for(const c of children){c.parentElement=e;e.children.push(c)}};
  e.insertBefore=(child,before)=>{child.parentElement=e;e.children.splice(e.children.indexOf(before),0,child)};
  e.replaceChildren=(...children)=>{e.children=[];e.append(...children)};
  e.remove=()=>{e.removed=true;if(e.parentElement)e.parentElement.children=e.parentElement.children.filter(c=>c!==e)};
  e.addEventListener=(n,fn)=>{e.listeners[n]=fn};
  e.querySelector=()=>null;
  e.click=()=>e.onclick?.();
  return e;
}
function bootHarness(){
  let clock=0, id=0, callback, state;
  const timers=new Map(), frames=[];
  const body=element('body');let host;
  const document={body,title:'Menu',createElement(tag){
    const e=element(tag);
    if(tag==='section'&&!host){
      host=e;
      const nodes=Object.fromEntries(['.nx-loading','[data-message]','[data-detail]','[data-retry]','[data-return]'].map(k=>[k,element()]));
      e.querySelector=k=>nodes[k];
      Object.defineProperty(e,'innerHTML',{set(){e.append(nodes['.nx-loading'])}});
      state=nodes;
    }else if(tag==='iframe'){
      frames.push(e);
      e.contentWindow={nxDestroyGame(){e.destroyed=true}};
    }
    return e;
  }};
  const location={href:'http://local.test/index.html',search:'',replace:href=>{location.href=href}};
  const window={};
  vm.runInNewContext(read('interface/play.js'),{window,document,location,URL,URLSearchParams,
    Date:{now:()=>clock},setInterval:f=>{timers.set(++id,f);return id},clearInterval:i=>timers.delete(i)});
  const open=(mode='tower',scene='exterior')=>window.NexorynPlay.open(new URLSearchParams({mode,scene}),dest=>{callback=dest});
  const advance=ms=>{clock+=ms;for(const f of [...timers.values()])f()};
  const makeDoc=(frame,ready=false,err='',wait=null)=>{
    const initial=element();
    const hud=element('button');
    let action=element('button');
    action.parentElement=initial;
    action.onclick=()=>{const finish=()=>{frame.started=true;action=null};return wait?wait.then(finish):finish()};
    const doc={location:{href:frame.src},body:element('body'),defaultView:element(),
      getElementById:k=>k==='towerStart'?action:k==='editHud'?hud:k==='bootError'&&err?{textContent:err}:null,
      querySelectorAll:()=>[],createElement:element};
    frame.contentDocument=doc;frame.contentWindow.arenaReady=ready;
    return doc;
  };
  return {open,frames,advance,timers,makeDoc,get state(){return state},get callback(){return callback}};
}
const flush=()=>new Promise(resolve=>setImmediate(resolve));
async function run(){
// An iframe whose network request never finishes must still time out.
{
  const h=bootHarness();h.open();const first=h.frames[0];
  h.advance(12000);
  assert.match(h.state['[data-message]'].textContent,/demorando/);
  h.advance(23000);
  assert.match(h.state['[data-message]'].textContent,/demorou/);
  assert.equal(h.state['[data-retry]'].hidden,false);
  assert.equal(first.removed,true);assert.equal(h.timers.size,0);
  h.state['[data-retry]'].onclick();
  const second=h.frames[1];assert.notEqual(first,second);
  assert.match(second.src,/tentativa=2/);assert.equal(h.state['[data-retry]'].hidden,true);
  first.listeners.load(); // Late event from old navigation cannot start play.
  h.makeDoc(second,true);h.advance(100);await flush();
  assert.equal(second.started,true);assert.equal(h.state['.nx-loading'].hidden,true);
  assert.equal(h.timers.size,0);
  h.state['[data-return]'].onclick();
  assert.equal(h.callback,'menu');assert.equal(second.removed,true);
}
// Engine failure reported by actual document is recoverable.
{
  const h=bootHarness();h.open();const f=h.frames[0];
  h.makeDoc(f,false,'Phaser indisponível');f.listeners.load();
  assert.match(h.state['[data-detail]'].textContent,/Phaser indisponível/);
  assert.equal(h.state['[data-retry]'].hidden,false);assert.equal(f.removed,true);
}
// A direct campaign route must never load a laboratory frame.
{
  const h=bootHarness();h.open('campaign','village');
  assert.equal(h.frames.length,0);assert.match(h.state['[data-message]'].textContent,/Campanha em desenvolvimento/);
  assert.equal(h.state['[data-retry]'].hidden,true);
}
function menuHarness(){
  const stage=element(), data=new Map();
  const existing={name:'Antigo',chapter:2,createdAt:'2026-01-01'};
  data.set('nexoryn.campaign.slots.v1',JSON.stringify([existing,null,null]));
  const calls=[];
  const window={addEventListener(){},NexorynPlay:{open(params){calls.push(Object.fromEntries(params));return {}}}};
  const document={body:element('body'),querySelector:s=>s==='#stage'?stage:null,createElement:element,addEventListener(){}};
  const localStorage={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)};
  vm.runInNewContext(read('interface/menu.js'),{window,document,localStorage,URL,URLSearchParams,Image:function(){},location:{search:'?menu=1'},Date,setTimeout});
  const flatten=n=>[n,...n.children.flatMap(flatten)];
  const btn=label=>{const e=flatten(stage).find(n=>n.tag==='button'&&n.textContent===label);assert(e,label);return e};
  const click=label=>btn(label).onclick();
  const names=()=>JSON.parse(data.get('nexoryn.campaign.slots.v1'));
  return {click,btn,stage,flatten,names,calls};
}
{
  const h=menuHarness();
  h.click('Novo Jogo');h.click('Slot 1 Antigo');
  assert.equal(h.names()[0].chapter,2);
  h.click('Voltar');h.click('Slot 2 vazio');
  const field=h.flatten(h.stage).find(e=>e.tag==='input');field.value='Novo QA';
  h.click('Confirmar');h.click('Sim');
  assert.equal(h.names()[1].name,'Novo QA');assert.equal(h.names()[0].chapter,2);
  assert.equal(h.calls.length,0);
  h.click('Voltar ao menu principal');h.click('Continuar');h.click('Slot 1 Antigo');
  assert.equal(h.calls.length,0);assert.equal(h.names()[0].chapter,2);
  h.click('Voltar ao menu principal');h.click('Modo Desenvolvedor');h.click('Laboratório de cenários');h.click('Aldeia Medieval');
  assert.equal(h.calls.length,1);assert.equal(h.calls[0].mode,'scenario');assert.equal(h.calls[0].scene,'village');
}
console.log('Boot deadline, retry, disposal, direct campaign guard and slot preservation passed.');

for(const outcome of ['success','failure','cancel','timeout']){
 const h=bootHarness();h.open();const f=h.frames[0];
 let resolve,reject;const wait=new Promise((a,b)=>{resolve=a;reject=b});
 h.makeDoc(f,true,'',wait);h.advance(100);h.advance(100);
 assert.equal(h.state['.nx-loading'].hidden,false);
 if(outcome==='cancel')h.state['[data-return]'].onclick();
 if(outcome==='timeout')h.advance(35000);
 if(outcome==='failure')reject(Error('Recurso ausente'));else resolve();
 await flush();
 if(outcome==='success'){assert.equal(h.state['.nx-loading'].hidden,true);assert.equal(h.timers.size,0);}
 else{assert.equal(f.removed,true);assert.equal(h.state['.nx-loading'].hidden,false);}
 if(outcome==='failure')assert.match(h.state['[data-detail]'].textContent,/Recurso ausente/);
}
}
run().catch(error=>{console.error(error);process.exitCode=1});
