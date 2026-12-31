const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch()
 try {
  const page=await browser.newPage({viewport:{width:540,height:960},hasTouch:true})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(10000)
  await page.addInitScript(()=>{Object.defineProperty(window,'Phaser',{configurable:true,set(p){
   Object.defineProperty(window,'Phaser',{value:p,writable:true,configurable:true})
   p.Game=class extends p.Game {constructor(config){super(config);window.game=this}}
  }})})
  await page.goto('http://127.0.0.1:8765/campaign/')
  const ready=async id=>{
   await page.locator('button').first().tap()
   await page.waitForFunction(id=>window.game?.scene.scenes[0]?.tick &&
     window.game.registry.get('session').state.id===id,id)
  }
  await ready('world')
  for(const [x,y,id] of [[270,410,'bravel'],[270,210,'forest'],[130,280,'lake'],[270,700,'forest']]){
   await page.waitForTimeout(500)
   await page.touchscreen.tap(x,y)
   await page.waitForFunction(([x,y])=>{
    const s=window.game.registry.get('session').state
    return Math.hypot(s.x-x,s.y-y)<2
   },[x,y])
   await page.touchscreen.tap(270,854)
   await page.waitForFunction(id=>window.game.registry.get('session').state.id===id,id)
   console.log('touch',id)
  }
  await page.reload()
  await ready('forest')
  assert.deepEqual(errors,[])
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
