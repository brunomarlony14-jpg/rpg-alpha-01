const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../arena/index.html'),'utf8');
const extract=(start,end)=>html.slice(html.indexOf(start),html.indexOf(end,html.indexOf(start)));
const b={hidden:true,disabled:false,textContent:''};
const state={towerDoorButton:b,p:{x:600,y:200},towerRegion:'exterior',exteriorCleared:false,hallCleared:false,bossStage:0,inspection:false,doorCooldown:0,doorAction:null,dead:false,hp:100,gateX:()=>600,scene:{time:{now:1000}},keys:{E:{}},Phaser:{Input:{Keyboard:{JustDown:()=>false}}},enterTowerRegion:(...args)=>state.entered=args};
vm.createContext(state);vm.runInContext(extract('function updateTowerDoor(t){','function updateTowerInterior(t){'),state);
const check=()=>state.updateTowerDoor(1000);
check();assert.equal(b.disabled,true);assert.equal(state.doorAction,null);
state.exteriorCleared=true;check();assert.equal(b.disabled,false);state.doorAction();assert.equal(state.entered[0],'hall');
state.towerRegion='hall';check();assert.equal(b.disabled,true);assert.equal(state.doorAction,null);
state.hallCleared=true;check();state.doorAction();assert.equal(state.entered[0],'boss');
state.towerRegion='boss';state.p.y=970;
for(const stage of [0,1,2]){state.bossStage=stage;check();assert.equal(b.disabled,true);assert.equal(state.doorAction,null);}
state.inspection=true;check();assert.equal(b.disabled,false);assert.equal(typeof state.doorAction,'function');state.inspection=false;
state.bossStage=3;check();assert.equal(b.disabled,false);state.doorAction();assert.equal(state.entered[0],'hall');
state.towerRegion='hall';check();state.doorAction();assert.equal(state.entered[0],'exterior');
state.towerRegion='exterior';state.p.y=200;state.exteriorCleared=false;state.inspection=true;check();assert.equal(b.disabled,false);
state.p.y=400;check();assert.equal(b.hidden,true);assert.equal(state.doorAction,null);
console.log('Tower doors: progression gates and inspection bypass passed');
