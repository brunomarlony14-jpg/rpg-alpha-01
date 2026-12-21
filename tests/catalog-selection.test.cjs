const test=require('node:test');
const assert=require('node:assert/strict');
const catalog=require('../assets/data/creature-catalog.js');
function load(ids){const keys=[];catalog.loadSprites({spritesheet:key=>keys.push(key)},'../assets/',ids);return keys;}
function animations(ids){const keys=[];catalog.registerAnimations({anims:{generateFrameNumbers:()=>[],create:a=>keys.push(a.key)}},ids);return keys;}
test('carregamento padrão preserva 32 texturas e 128 animações',()=>{assert.equal(load().length,32);assert.equal(animations().length,128);});
test('seleção de Ravok não inclui outras criaturas',()=>{assert.equal(load(['ravok']).length,7);assert.ok(load(['ravok']).every(k=>k.startsWith('ravok')));assert.equal(animations(['ravok']).length,28);});
test('IDs repetidos não duplicam recursos',()=>{assert.deepEqual(load(['ravok','ravok']),load(['ravok']));assert.deepEqual(animations(['ravok','ravok']),animations(['ravok']));});
test('seleção vazia ou inválida não carrega recursos indevidos',()=>{assert.deepEqual(load([]),[]);assert.deepEqual(animations([]),[]);assert.throws(()=>load(['ravok','inexistente']));assert.throws(()=>animations(['__proto__']));});
test('texturas existentes não são solicitadas novamente',()=>{const keys=[];catalog.loadSprites({spritesheet:key=>keys.push(key)},'../assets/',['ravok'],{exists:key=>key==='ravokidle'});assert.equal(keys.length,6);assert.ok(!keys.includes('ravokidle'));});
test('animações existentes não são registradas novamente',()=>{const keys=[];catalog.registerAnimations({anims:{exists:key=>key==='ravokidle-right',generateFrameNumbers:()=>[],create:a=>keys.push(a.key)}},['ravok']);assert.equal(keys.length,27);assert.ok(!keys.includes('ravokidle-right'));});
