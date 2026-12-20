const test = require('node:test');
const assert = require('node:assert/strict');
const {entries} = require('../assets/data/bestiary-visual-v1.json');
test('catálogo visual NOVA v1 preserva 48 referências', () => {
  assert.equal(entries.length,48);
  assert.equal(new Set(entries.map(e=>e.family)).size,15);
  assert.deepEqual(entries.map(e=>e.visualRef),Array.from({length:48},(_,i)=>String(i+1).padStart(3,'0')));
  assert.equal(new Set(entries.map(e=>e.name)).size,48);
  for(const e of entries){assert.equal(e.visualStatus,'approved');assert.equal(e.runtimeStatus,'pending');assert.equal(e.runtimeId,null);}
});
