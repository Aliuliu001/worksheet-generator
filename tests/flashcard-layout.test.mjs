import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../assets/js/flashcard-layout.js', import.meta.url), 'utf8');
const context = { window: {} };
vm.runInNewContext(source, context);
const { FlashcardLayout } = context.window;
const grid = FlashcardLayout.geometry();
const mm = (points) => points * 25.4 / 72;

assert.equal(grid.cols, 6, 'Flashcards retain six columns.');
assert.equal(grid.rows, 7, 'Flashcards retain seven rows.');
assert.ok(Math.abs(mm(grid.previousHeight - grid.height) - 3) < .001, 'Every card is exactly 3 mm shorter.');
assert.ok(grid.bottomGap > grid.page.margin, 'Reduced height leaves lower blank space instead of adding an eighth row.');
assert.deepEqual([...FlashcardLayout.wrapWholeWords('pass the the jelly', (text) => text.length, 11)], ['pass the', 'the jelly']);
assert.deepEqual([...FlashcardLayout.wrapWholeWords('apple', (text) => text.length, 11)], ['apple']);
const label = FlashcardLayout.labelLayout('pass the the jelly', (text, size) => text.length * size, 60, 12);
assert.equal(label.lines.length, 2);
assert.equal(label.lines.join(' '), 'pass the the jelly', 'Wrapping cannot drop words.');
const card = FlashcardLayout.card({ en: 'pass the the jelly' }, 0, 0, (text, size) => text.length * size);
assert.ok(card.image.height > 0 && card.image.y + card.image.height < card.labelTop - card.label.slotHeight + .01, 'Image stays below the reserved label slot.');

console.log('PASS Flashcard layout keeps 6×7, reduces height by 3 mm, and wraps whole words');
