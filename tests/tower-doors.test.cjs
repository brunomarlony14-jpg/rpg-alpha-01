const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../arena/index.html'),'utf8');
const extract=(start,end)=>html.slice(html.indexOf(start),html.indexOf(end,html.indexOf(start)));
const b={hidden:true,disabled:false,textContent:''};
const state={towerDoorButton:b,p:{x:600,y:200},towerRegion:'exterior',exteriorCleared:false,hallCleared:false,passageCleared:false,bossStage:0,inspection:false,doorCooldown:0,doorAction:null,dead:false,hp:100,gateX:()=>600,scene:{time:{now:1000}},keys:{E:{}},Phaser:{Input:{Keyboard:{JustDown:()=>false}}},enterTowerRegion:(...args)=>state.entered=args};
vm.createContext(state);vm.runInContext(extract('function updateTowerDoor(t){','function updateTowerInterior(t){'),state);
const check=()=>state.updateTowerDoor(1000);
check();assert.equal(b.disabled,true);assert.equal(state.doorAction,null);
state.exteriorCleared=true;check();assert.equal(b.disabled,false);state.doorAction();assert.equal(state.entered[0],'hall');
state.towerRegion='hall';check();assert.equal(b.disabled,true);assert.equal(state.doorAction,null);
state.hallCleared=true;check();state.doorAction();assert.equal(state.entered[0],'passage');
state.towerRegion='passage';for(const y of [215,970]){state.p.y=y;check();assert.equal(b.disabled,true);assert.equal(state.doorAction,null);}
state.inspection=true;check();assert.equal(b.disabled,false);state.inspection=false;
state.passageCleared=true;state.p.y=215;check();state.doorAction();assert.equal(state.entered[0],'boss');
state.p.y=970;check();state.doorAction();assert.equal(state.entered[0],'hall');
state.towerRegion='boss';state.p.y=970;
for(const stage of [0,1,2]){state.bossStage=stage;check();assert.equal(b.disabled,true);assert.equal(state.doorAction,null);}
state.inspection=true;check();assert.equal(b.disabled,false);assert.equal(typeof state.doorAction,'function');state.inspection=false;
state.bossStage=3;check();assert.equal(b.disabled,false);state.doorAction();assert.equal(state.entered[0],'passage');
state.towerRegion='hall';check();state.doorAction();assert.equal(state.entered[0],'exterior');
state.towerRegion='exterior';state.p.y=200;state.exteriorCleared=false;state.inspection=true;check();assert.equal(b.disabled,false);
state.p.y=400;check();assert.equal(b.hidden,true);assert.equal(state.doorAction,null);
console.log('Tower doors: progression gates and inspection bypass passed');

// Execute the actual seismic routine with deterministic scene doubles.
const g={};for(const k of ['fillStyle','fillCircle','lineStyle','strokeCircle','lineBetween','setStrokeStyle','setDepth'])g[k]=()=>g;
const boss={hp:750,max:1000,phase:'chase',sprite:{x:0,y:0,anims:{pause(){},resume(){}}}};
const sim={explore:true,towerRegion:'boss',bossMob:boss,hp:100,p:{x:50,y:0},invUntil:0,towerDamageUntil:0,face:{x:1,y:0},warning:g,scene:{add:{circle:()=>g},tweens:{add(){}}},clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),mobAnim(){},direction:()=> 'right',animate(){},move(o,x,y){o.x+=x;o.y+=y;},takeDamage(n){sim.hp-=n;}};
vm.createContext(sim);vm.runInContext(extract('function bossSeismic(m,t,r){','function towerUpdate(t,dt){'),sim);
assert.equal(sim.bossSeismic({...boss},0,50),false);
boss.hp=751;assert.equal(sim.bossSeismic(boss,0,50),false);boss.hp=750;
assert.equal(sim.bossSeismic(boss,0,50),true);assert.equal(boss.phase,'seismic');
sim.bossSeismic(boss,1199,50);assert.equal(sim.hp,100);
sim.bossSeismic(boss,1200,50);assert.equal(sim.hp,55);assert.equal(sim.p.x,115);assert.equal(boss.seismicReady,13200);
boss.phase='chase';assert.equal(sim.bossSeismic(boss,13199,50),false);
sim.bossSeismic(boss,13200,50);sim.bossSeismic(boss,14400,181);assert.equal(sim.hp,55);
boss.phase='chase';sim.bossSeismic(boss,26400,50);sim.invUntil=28000;sim.bossSeismic(boss,27600,50);assert.equal(sim.hp,55);
console.log('Boss seismic: threshold, warning, damage, repulsion, cooldown, range and dodge passed');
