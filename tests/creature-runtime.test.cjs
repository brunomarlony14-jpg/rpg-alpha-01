const assert=require('node:assert/strict');
const R=require('../assets/systems/creature-runtime.js');
const move=(a,x,y)=>{a.x+=x;a.y+=y};
const p={x:0,y:0};
assert.equal(R.walkState('down',{x:0,y:0},0,0).action,'idle');
assert.deepEqual(R.walkState('right',{x:10,y:-10},0,0),{dir:'right',action:'walk'});
assert.equal(R.walkState('right',{x:1,y:-5},0,0).dir,'up');
for(const [m,g] of [[{},38],[{soldier:true},45],[{elite:true},48]]){
  m.sprite={x:0,y:0};
  R.separate([m],p,move,false);
  assert(Math.hypot(m.sprite.x,m.sprite.y)>=g-.01);
  assert.deepEqual(p,{x:0,y:0});
}
const m={sprite:{x:0,y:0}};
R.separate([m],p,move,true);
assert.deepEqual(m.sprite,{x:0,y:0});
const ravok={ravok:true,phase:'charge',sprite:{x:0,y:0}};
R.separate([ravok],p,move,false);
assert.deepEqual(ravok.sprite,{x:0,y:0});
let a={sprite:{x:100,y:100}},b={sprite:{x:100,y:100}};
R.separate([a,b],p,move,false);
assert(Math.hypot(a.sprite.x-b.sprite.x,a.sprite.y-b.sprite.y)>=54-.01);
const wall={x:20,y:0};
R.pushFromHero(wall,p,38,(o,x,y)=>{o.x=Math.min(20,o.x+x);o.y+=y});
assert(wall.x<=20 && Math.hypot(wall.x,wall.y)>20);
assert.equal(R.wild.attackHitMs,2000/12);
assert.equal(R.wild.hurtMs,4000/15);
console.log('Creature runtime tests passed');
