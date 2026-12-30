const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const key='ruins.tower.progress', campaign='nexoryn.campaign.slots.v1';
function load(file,data){
 const source=read(file).match(/const towerSave=\(\(\)=>\{[\s\S]*?\n\}\)\(\);/);
 assert.ok(source,'tower save module missing');
 return vm.runInNewContext(source[0]+'\ntowerSave;',{
  localStorage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}
 });
}
for(const file of ['arena/index.html','laboratory/index.html']){
 test(file+' preserves progress across reload and campaign data',()=>{
  const original='[{"name":"QA"},null,null]', data=new Map([[campaign,original]]);
  const save=load(file,data);
  assert.equal(save.initialize(),true);
  assert.equal(save.completeFloor(2),false);
  assert.equal(save.completeFloor(1),true);
  assert.equal(save.completeFloor(1),true);
  assert.equal(load(file,data).status().unlocked,2);
  assert.equal(data.get(campaign),original);
  assert.deepEqual(JSON.parse(data.get(key)),{schema:1,completed:[1]});
 });
 test(file+' does not overwrite incompatible save',()=>{
  const data=new Map([[key,'{"schema":99,"completed":[1]}']]);
  const original=data.get(key), save=load(file,data);
  assert.equal(save.initialize(),false);
  assert.equal(save.completeFloor(1),false);
  assert.equal(data.get(key),original);
 });
}
test('laboratory does not initialize or complete tower progress',()=>{
 const source=read('laboratory/index.html');
 assert.doesNotMatch(source,/towerSave\s*\.\s*(initialize|completeFloor)\s*\(/);
});
