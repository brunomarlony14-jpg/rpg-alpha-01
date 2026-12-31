const test=require('node:test'), assert=require('node:assert/strict')
const fs=require('node:fs')
async function setup(){
 const {session,legacy}=await import('../campaign/core.mjs')
 const data=new Map([[legacy,JSON.stringify([{name:'A',createdAt:'2026',chapter:0,extra:42},null,null])],['tower','untouched']])
 const db={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}
 const loads=[]
 const create=(i=0)=>session(db,i,async id=>{
   loads.push(id)
   if(db.fail) throw Error('offline')
   return JSON.parse(fs.readFileSync('campaign/maps/'+id+'.json'))
 })
 const g=create()
 await g.open()
 return {g,create,db,data,loads,legacy}
}
async function go(g,x,y){g.move(x,y);assert.equal(await g.interact(),true)}
test('explicit interaction, all destinations, reload and exact return',async()=>{
 const {g,create,loads}=await setup()
 assert.equal(await g.interact(),false)
 await go(g,260,400)
 await go(g,275,225)
 assert.deepEqual(loads,['world','bravel','forest'])
 for(const [id,x,y] of [['lake',120,280],['rabbits',410,290],['birds',130,520],['slimes',420,520]]){
   g.move(x,y)
   const before=g.state
   assert.equal(before.id,'forest')
   const pending=g.interact()
   assert.equal(await g.interact(),false)
   await pending
   assert.equal(g.state.id,id)
   const copy=create()
   await copy.open()
   assert.deepEqual(copy.state,g.state)
   await go(g,270,700)
   assert.deepEqual(g.state,before)
 }
 await go(g,270,700)
 assert.equal(g.state.y,225)
 await go(g,270,700)
 assert.equal(g.state.x,260)
})
test('four days, ruins, legacy preserved, slots independent',async()=>{
 const {g,create,data,legacy,loads}=await setup()
 const original=data.get(legacy)
 await go(g,270,410)
 for(const d of [2,3,4,4]){await g.advance();assert.equal(g.state.day,d)}
 assert.equal(loads.at(-1),'ruins')
 assert.equal(await g.advance(),false)
 assert.equal(create().state.invaded,true)
 assert.equal(create(1).state.day,1)
 assert.equal(data.get(legacy),original)
 assert.equal(data.get('tower'),'untouched')
})
test('offline and quota failures preserve previous state and allow retry',async()=>{
 const {g,db,data}=await setup()
 await go(g,270,410)
 g.move(270,210)
 const before=g.state, old=[...data]
 db.fail=true
 await assert.rejects(g.interact(),/offline/)
 db.fail=false
 const write=db.setItem
 db.setItem=()=>{throw Error('quota')}
 await assert.rejects(g.interact(),/quota/)
 assert.deepEqual(g.state,before)
 assert.deepEqual([...data],old)
 db.setItem=write
 assert.ok(await g.interact())
})
test('stale writers and unknown or corrupt checkpoints blocked',async()=>{
 const {g,create,data}=await setup()
 const other=create()
 await other.open()
 await go(g,270,410)
 other.move(270,410)
 await assert.rejects(other.interact(),/alterado/)
 const key=[...data.keys()].at(-1)
 for(const raw of ['{','{"version":2}',JSON.stringify({...g.state,path:[]})]){
   data.set(key,raw)
   assert.throws(()=>create())
   assert.equal(data.get(key),raw)
 }
})
