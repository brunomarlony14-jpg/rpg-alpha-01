const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root,p));
const engine = read('assets/vendor/phaser-3.90.0.min.js');
const hash = crypto.createHash('sha1').update(`blob ${engine.length}\0`).update(engine).digest('hex');
assert.equal(hash, 'eae45486b1e634facb1f65fc4ee40ad5695750fc');
assert.match(read('assets/vendor/PHASER-LICENSE.md').toString(), /MIT License/);
for (const p of ['arena/index.html','laboratory/index.html']) {
 const html = read(p).toString();
 assert.match(html, /src="\.\.\/assets\/vendor\/phaser-3\.90\.0\.min\.js"/);
 assert.doesNotMatch(html, /cdn\.jsdelivr\.net\/npm\/phaser/);
}
