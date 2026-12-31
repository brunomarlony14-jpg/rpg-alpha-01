export const days = ['Rotina','Aventuras','Promessa','Invasão']
const portal = (to,x,y) => ({to,x,y})
export const registry = new Map()
export function register(id,level,title,links=[],spawn=[270,700]) {
  if (!/^[a-z-]+$/.test(id) || registry.has(id)) throw Error('Destino inválido ou duplicado')
  registry.set(id,{level,title,links,spawn})
}
register('world','mundial','Mundo',[portal('bravel',270,410)])
register('bravel','local','Bravel',[portal('forest',270,210)])
register('forest','regional','Floresta',[
  portal('lake',130,280),portal('rabbits',410,280),
  portal('birds',130,520),portal('slimes',410,520)
])
register('lake','específico','Lago e coreto')
register('rabbits','específico','Planície dos coelhos')
register('birds','específico','Montanha das aves')
register('slimes','específico','Região dos slimes')

export const legacy = 'nexoryn.campaign.slots.v1'
export function profile(db,index) {
  const slots = JSON.parse(db.getItem(legacy) ?? '[null,null,null]')
  if (!Array.isArray(slots) || slots.length!==3 || ![0,1,2].includes(index))
    throw Error('Slots incompatíveis')
  const s=slots[index]
  if (s!==null && (typeof s.name!=='string'||typeof s.createdAt!=='string'))
    throw Error('Personagem incompatível')
  return {label:s?.name ?? 'Teste independente',
    key:'nexoryn.campaign.preview.'+index+'.'+JSON.stringify(s?[s.createdAt,s.name]:null)}
}
function start(id) {
  const [x,y]=registry.get(id).spawn
  return {id,x,y}
}
function validPoint(p) {
  return registry.has(p.id) && Number.isFinite(p.x) && Number.isFinite(p.y)
    && p.x>=22 && p.x<=518 && p.y>=150 && p.y<=788
}
const near=(p,a)=>Math.hypot(p.x-a.x,p.y-a.y)<=64
function restore(raw) {
  if (raw===null) return {version:1,day:1,invaded:false,path:[],...start('world')}
  const s=JSON.parse(raw)
  if (s.version!==1 || !Number.isInteger(s.day) || s.day<1 || s.day>4 ||
      typeof s.invaded!=='boolean' || (s.invaded && s.day!==4) ||
      !Array.isArray(s.path) || !validPoint(s)) throw Error('Checkpoint incompatível')
  const chain=[...s.path,s]
  if(chain[0].id!=='world' || new Set(chain.map(p=>p.id)).size!==chain.length ||
    s.path.some((p,i)=>!validPoint(p)||!registry.get(p.id).links.some(a=>
      a.to===chain[i+1].id && near(p,a)))) throw Error('Origem inválida')
  return s
}
export function session(db,index,load) {
  const {key}=profile(db,index)
  let raw=db.getItem(key), state=restore(raw), resource, busy=false
  function access() {
    return registry.get(state.id).links.find(a=>near(state,a)) ||
      (state.path.length && near(state,start(state.id)) ? {back:true}:null)
  }
  async function commit(next,initial=false) {
    if(busy) return false
    busy=true
    try {
      const asset=next.id==='bravel' && next.invaded?'ruins':next.id
      const data=await load(asset)
      if(!initial){
        if(profile(db,index).key!==key || db.getItem(key)!==raw) throw Error('Slot alterado. Reabra.')
        const json=JSON.stringify(next)
        db.setItem(key,json)
        raw=json
      }
      state=next
      resource=data
      return true
    } finally { busy=false }
  }
  return {
    get state(){return structuredClone(state)},get resource(){return resource},get busy(){return busy},
    open:()=>commit(state,true),access,
    move(x,y){
      if(!busy && resource && validPoint({id:state.id,x,y})) Object.assign(state,{x,y})
    },
    interact(){
      const a=access()
      if(!a || !resource || busy) return false
      const {id,x,y,path}=state
      if(a.back) return commit({...state,...path.at(-1),path:path.slice(0,-1)})
      if(!registry.has(a.to)||a.to===id||path.some(p=>p.id===a.to)) return false
      return commit({...state,...start(a.to),path:[...path,{id,x,y}]})
    },
    advance(){
      if(!resource || state.id!=='bravel'||state.invaded) return false
      return commit(state.day<4?{...state,day:state.day+1}:{...state,invaded:true})
    }
  }
}
