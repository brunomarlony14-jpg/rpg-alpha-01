const test=require('node:test');
const assert=require('node:assert/strict');
const {EventEmitter}=require('node:events');
const catalog=require('../assets/data/creature-catalog.js');
const {create}=require('../assets/systems/creature-loader.js');
function fixture(){
 const textures=new Set(),anims=new Set(),queue=[];
 const load=new EventEmitter();let running=false;
 load.isLoading=()=>running;load.spritesheet=key=>queue.push(key);load.start=()=>{running=true;};
 const scene={load,events:new EventEmitter(),textures:{exists:k=>textures.has(k)},anims:{exists:k=>anims.has(k),generateFrameNumbers:()=>[],create:a=>anims.add(a.key)}};
 function finish(success=true){if(success)queue.forEach(k=>textures.add(k));queue.length=0;running=false;load.emit('complete');}
 return {scene,queue,textures,anims,finish,api:create(scene,catalog)};
}
test('carrega apenas a criatura solicitada e reutiliza recursos',async()=>{const f=fixture();const p=f.api.ensure('ravok');assert.equal(f.queue.length,7);assert.equal(f.api.isBusy(),true);await assert.rejects(f.api.ensure('ravok'));f.finish();assert.equal(await p,'ravok');assert.equal(f.anims.size,28);await f.api.ensure('ravok');assert.equal(f.queue.length,0);assert.equal(f.api.isBusy(),false);});
test('falha não registra animações e permite nova tentativa',async()=>{const f=fixture();const p=f.api.ensure('ravok');f.finish(false);await assert.rejects(p,/Recursos ausentes/);assert.equal(f.anims.size,0);assert.equal(f.api.isBusy(),false);const retry=f.api.ensure('ravok');f.finish();await retry;assert.equal(f.anims.size,28);});
test('encerramento da cena cancela espera',async()=>{const f=fixture();const p=f.api.ensure('ravok');f.scene.events.emit('shutdown');await assert.rejects(p,/Cena encerrada/);assert.equal(f.scene.load.listenerCount('complete'),0);assert.equal(f.api.isBusy(),false);});
test('identificador inválido não inicia carregamento',async()=>{const f=fixture();await assert.rejects(f.api.ensure('__proto__'));assert.equal(f.queue.length,0);});
