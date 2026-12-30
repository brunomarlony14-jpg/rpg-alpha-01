const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),catalog=require('../assets/data/creature-catalog.js');
const manifest=require('./fixtures/extracted-assets-056.json'),baseline=require('./fixtures/visual-baseline-056.json');
const hash=buffer=>crypto.createHash('sha256').update(buffer).digest('hex');
const png=Buffer.from([137,80,78,71,13,10,26,10]);
function checkImage(file){
 const bytes=fs.readFileSync(file);
 assert(file.endsWith('.png')?bytes.subarray(0,8).equals(png):bytes.subarray(0,3).equals(Buffer.from([255,216,255])),file+' format');
 return bytes;
}
assert.equal(manifest.length,57);
assert.equal(new Set(manifest.map(x=>x.path)).size,40);
for(const asset of manifest){
 const bytes=checkImage(path.resolve(root,asset.path));
 assert.equal(bytes.length,asset.size,asset.path);
 assert.equal(hash(bytes),asset.sha256,asset.path);
}
for(const mode of ['arena','laboratory']){
 const html=fs.readFileSync(path.join(root,mode,'index.html'),'utf8');
 assert(!/data:image\/[^;,]+;base64,/.test(html),'No embedded images in '+mode);
 assert(html.includes('assets/data/creature-catalog.js'));
 const initialIds=['protagonista','goblin_selvagem'];
 assert(html.includes(mode==='arena'?'creatureCatalog.registerAnimations(this)':'creatureCatalog.registerAnimations(this,[\'protagonista\',\'goblin_selvagem\'])'));
 const preload=html.slice(html.indexOf('function preload(){'),html.indexOf('function animate('));
 const load=[],animations=[];
 function collect(type,key,url,config){
   const file=path.resolve(root,mode,url.split('?')[0]);
   assert(file.startsWith(root+path.sep+'assets'+path.sep),'Canonical asset path '+url);
   const bytes=checkImage(file);
   load.push({type,key,sha256:hash(bytes),config:config||null});
   if(config){assert(bytes.subarray(0,8).equals(png));assert.equal(bytes.readUInt32BE(16)%config.frameWidth,0,file+' width');assert.equal(bytes.readUInt32BE(20)%config.frameHeight,0,file+' height');}
 }
 const scene={load:{image:(...args)=>collect('image',...args),spritesheet:(...args)=>collect('spritesheet',...args)},anims:{generateFrameNumbers:(key,range)=>({key,...range}),create:a=>animations.push(a)}};
 vm.runInNewContext(preload+'\npreload.call(scene);',{scene,creatureCatalog:catalog});
 if(mode==='laboratory'){
   const initialKeys=new Set();catalog.loadSprites({spritesheet:key=>initialKeys.add(key)},'../assets/',initialIds);
   assert.equal(load.length,45);
   assert.deepEqual(JSON.parse(JSON.stringify(load)),baseline[mode].load.filter(a=>a.type==='image'||initialKeys.has(a.key)),mode+' initial preload parity');
   catalog.registerAnimations(scene,initialIds);
   assert.equal(animations.length,44);
   for(const a of animations)assert(initialKeys.has(a.frames.key));
   animations.length=0;
   load.length=0;
   vm.runInNewContext(preload.replace("creatureCatalog.loadSprites(this.load,'../assets/',['protagonista','goblin_selvagem']);","creatureCatalog.loadSprites(this.load);" )+'\npreload.call(scene);',{scene,creatureCatalog:catalog});
 }
 catalog.registerAnimations(scene);
 assert.deepEqual(JSON.parse(JSON.stringify(load.filter(a=>!a.key.startsWith('mago')))),baseline[mode].load,mode+' full resource parity');
 if(mode==='arena'){assert.equal(load.filter(a=>a.key.startsWith('mago')).length,9);catalog.registerAnimations(scene,['goblin_mago']);assert.equal(animations.filter(a=>a.key.startsWith('mago')).length,30);}
 assert.deepEqual(JSON.parse(JSON.stringify(animations.filter(a=>!a.key.startsWith('mago')))),baseline[mode].animations,mode+' animation parity');
 for(const {key,frames} of animations){
   const src=load.find(x=>x.key===frames.key);
   assert(src,'Texture missing for '+key);
 }
}
assert.deepEqual(Object.keys(catalog.entries),['protagonista','goblin_selvagem','goblin_mago','goblin_soldado','goblin_elite','ravok']);
assert.deepEqual(catalog.trainingActions.wild,['idle','walk','attack','hurt','death']);
const heights=catalog.visualHeights(.78);
assert.equal(heights.wild,52*1.15*.78);
assert.equal(catalog.mobVisualScale({ravok:true},'idle',heights),.8625);
assert.equal(catalog.mobVisualScale({elite:true},'idle',heights),heights.elite/102);
assert.equal(catalog.mobVisualScale({soldier:true,dir:'down'},'walk',heights),heights.soldier/106);
assert.equal(catalog.mobVisualScale({},'idle',heights),heights.wild/47.5);
console.log('Asset parity: 57 original references, 40 unique extracted images, same load order, sprites and animation registrations');
