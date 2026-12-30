const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const catalog=require('../assets/data/creature-catalog.js');
test('mago: nove texturas seletivas e 30 animacoes',()=>{
 const loads=[],anims=[];
 catalog.loadSprites({spritesheet:(...a)=>loads.push(a)},'../assets/',['goblin_mago']);
 assert.equal(loads.length,9);
 assert.ok(loads.every(a=>a[1].includes('/goblin_mago/')));
 catalog.registerAnimations({anims:{create:a=>anims.push(a),generateFrameNumbers:(k,r)=>r}},['goblin_mago']);
 assert.equal(anims.length,30);
 assert.equal(anims.find(a=>a.key==='magovfx_release').frames.end,5);
 assert.equal(anims.find(a=>a.key==='magowalk-left').frames.end,31);
});
const html=fs.readFileSync(require.resolve('../laboratory/index.html'),'utf8');
const source=html.slice(html.indexOf('function mageUpdate('),html.indexOf('function ravokUpdate('));
function setup(){
 let damage=0;
 const c={p:{x:150,y:0},dist:(a,b,x,y)=>Math.hypot(a-x,b-y),direction:()=> 'right',mobAnim:()=>{},mageEffect:()=>{},move:(o,x,y)=>{o.x+=x;o.y+=y},warning:{fillStyle(){return this},fillCircle(){return this},lineStyle(){return this},strokeCircle(){return this}},invUntil:0,towerDamageUntil:0,takeDamage:n=>damage+=n,actionUntil:0,hurtUntil:0,face:{},animate:()=>{}};
 vm.createContext(c);vm.runInContext(source,c);
 const m={sprite:{x:0,y:0},phase:'chase',ready:0,hurt:0,speed:110};
 return {c,m,step:t=>c.mageUpdate(m,t,.016),damage:()=>damage};
}
test('mago: conjuracao, impacto unico e recuperacao',()=>{const a=setup();a.step(0);assert.equal(a.m.phase,'windup');a.step(850);assert.equal(a.m.phase,'strike');a.step(1032);assert.equal(a.damage(),22);a.step(1100);assert.equal(a.damage(),22);a.step(1305);assert.equal(a.m.phase,'recover');});
test('mago: esquiva evita dano',()=>{const a=setup();a.step(0);a.step(850);a.c.invUntil=1200;a.step(1032);assert.equal(a.damage(),0);});
test('mago: dano interrompe conjuracao',()=>{const a=setup();a.step(0);a.m.hurt=900;a.step(400);assert.equal(a.m.phase,'recover');a.step(1032);assert.equal(a.damage(),0);});
