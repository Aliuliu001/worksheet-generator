import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../assets/js/font-options.js', import.meta.url), 'utf8');
const context = { window: {} };
vm.runInNewContext(source, context);
const { WorksheetFonts } = context.window;

assert.equal(WorksheetFonts.DEFAULT_ID, 'kgp', 'KGP stays the default.');
assert.equal(WorksheetFonts.get('hp001-4').family, 'HP001Four');
assert.equal(WorksheetFonts.get('hp001-5').file, 'assets/fonts/HP001_5_hang_normal.ttf');
assert.equal(WorksheetFonts.get('not-a-font').id, 'kgp', 'Unknown choices safely return to KGP.');
assert.deepEqual([...WorksheetFonts.all().map((font) => font.sample)], ['b h k p', 'b h k p', 'b h k p']);
for (const font of WorksheetFonts.all()) assert.ok(fs.existsSync(new URL(`../${font.file}`, import.meta.url)), `${font.file} must be packaged.`);

console.log('PASS font choices keep KGP default and package both HP001 fonts');
