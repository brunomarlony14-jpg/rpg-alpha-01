import {profile,session,registry,days} from './core.mjs'
const main=document.querySelector('main'), alertBox=document.querySelector('#error')
function report(e){ alertBox.textContent=e?.message || '' }
async function load(id){
  const response=await fetch('./maps/'+id+'.json',{signal:AbortSignal.timeout(8000)})
  if(!response.ok) throw Error('Mapa indisponível. Tente novamente.')
  const map=await response.json()
  if(!/^[0-9a-f]{6}$/i.test(map.color)||typeof map.caption!=='string') throw Error('Mapa inválido')
  return map
}
class Exploration extends Phaser.Scene {
  create(){
    const game=this.registry.get('session')
    const text=(x,y,label,size=22)=>this.add.text(x,y,label,{
      fontFamily:'sans-serif',fontSize:size+'px',color:'#fff2cf',align:'center'
    }).setOrigin(.5)
    const button=(x,y,label,fn)=>text(x,y,label).setPadding(14).setBackgroundColor('#101d2e')
      .setInteractive().on('pointerdown',fn)
    const header=text(270,62,''), markers=this.add.group()
    const hero=this.add.circle(0,0,15,0xffcc68).setDepth(2)
    const keys=this.input.keyboard.createCursorKeys()
    const interact=this.input.keyboard.addKey('E')
    let target=null, last=-Infinity
    const action=button(270,854,'Interagir',()=>run(game.interact))
    const advance=button(395,924,'Próximo dia',()=>run(game.advance))
    button(87,924,'Slots',()=>{if(!game.busy) location.reload()})
    this.input.on('pointerdown',p=>{if(!game.busy && p.y>=150 && p.y<=788)
      target={x:Phaser.Math.Clamp(p.x,22,518),y:p.y}})
    const draw=()=>{
      const s=game.state, map=game.resource, place=registry.get(s.id)
      this.cameras.main.setBackgroundColor('#'+map.color)
      header.setText(['PROVISÓRIO  ·  Dia '+s.day+'  ·  '+days[s.day-1],
        place.title+'  /  '+place.level,map.caption])
      markers.clear(true,true)
      function mark(x,y,label){
        markers.add(this.add.circle(x,y,55,0xffffff,.09).setStrokeStyle(2,0xd4ba83))
        markers.add(text(x,y-68,label,18))
      }
      place.links.forEach(a=>mark.call(this,a.x,a.y,registry.get(a.to).title))
      if(s.path.length) mark.call(this,...place.spawn,'Retornar')
      advance.setVisible(s.id==='bravel'&&!s.invaded).setText(s.day===4?'Pós-invasão':'Próximo dia')
      hero.setPosition(s.x,s.y)
    }
    const run=async fn=>{
      if(game.busy || performance.now()-last<400) return
      target=null
      report()
      try { if(await fn()) draw() } catch(e){ report(e) }
      finally { last=performance.now() }
    }
    draw()
    this.tick=delta=>{
      if(game.busy) return
      let dx=Number(keys.right.isDown)-Number(keys.left.isDown)
      let dy=Number(keys.down.isDown)-Number(keys.up.isDown)
      if(dx||dy) target=null
      if(target){dx=target.x-hero.x;dy=target.y-hero.y}
      const d=Math.hypot(dx,dy), step=Math.min(50,delta)*.28
      if(d){
        const k=(target?Math.min(d,step):step)/d
        hero.setPosition(Phaser.Math.Clamp(hero.x+dx*k,22,518),Phaser.Math.Clamp(hero.y+dy*k,150,788))
        game.move(hero.x,hero.y)
        if(target && d<=step) target=null
      }
      const a=game.access()
      action.setText(!a?'Toque no mapa para caminhar':a.back?'Retornar':'Entrar · '+registry.get(a.to).title)
      if(a && Phaser.Input.Keyboard.JustDown(interact)) run(game.interact)
      else if(!a) Phaser.Input.Keyboard.JustDown(interact)
    }
  }
  update(t,delta){this.tick(delta)}
}
let opening=false
for(let i=0;i<3;i++){
  try{
    const b=document.createElement('button')
    b.textContent='Slot '+(i+1)+' · '+profile(localStorage,i).label
    b.onclick=async()=>{
      if(opening) return
      opening=true
      report()
      try{
        const current=session(localStorage,i,load)
        await current.open()
        new Phaser.Game({type:Phaser.AUTO,width:540,height:960,scene:Exploration,
          scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},
          callbacks:{preBoot:g=>g.registry.set('session',current)}})
        main.remove()
      }catch(e){report(e); opening=false}
    }
    main.insertBefore(b,main.lastElementChild)
  }catch(e){report(e)}
}
