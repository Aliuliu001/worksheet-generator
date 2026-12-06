/* Shared Flashcard geometry and whole-word label layout. */
(() => {
  'use strict';
  const MM_TO_PT = 72 / 25.4;
  const PAGE = Object.freeze({ width: 148 * MM_TO_PT, height: 210 * MM_TO_PT, margin: 3 * MM_TO_PT });
  const COLS = 6;
  const ROWS = 7;
  const HEIGHT_REDUCTION = 3 * MM_TO_PT;
  const MIN_FONT_SIZE = 5;

  function geometry() {
    const width = (PAGE.width - PAGE.margin * 2) / COLS;
    const previousHeight = (PAGE.height - PAGE.margin * 2) / ROWS;
    return Object.freeze({
      page: PAGE,
      cols: COLS,
      rows: ROWS,
      width,
      height: previousHeight - HEIGHT_REDUCTION,
      previousHeight,
      heightReduction: HEIGHT_REDUCTION,
      bottomGap: PAGE.height - PAGE.margin - ROWS * (previousHeight - HEIGHT_REDUCTION)
    });
  }

  function wrapWholeWords(text, measure, width, maxLines = 2) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return [''];
    const lines = [''];
    for (const word of words) {
      const current = lines.at(-1);
      const candidate = current ? `${current} ${word}` : word;
      if (!current || measure(candidate) <= width) {
        lines[lines.length - 1] = candidate;
      } else if (lines.length < maxLines) {
        lines.push(word);
      } else {
        lines[lines.length - 1] = `${current} ${word}`;
      }
    }
    return lines;
  }

  function labelLayout(text, measure, width, preferredSize) {
    const innerWidth = Math.max(1, width - 6);
    let size = preferredSize;
    let lines = wrapWholeWords(text, (value) => measure(value, size), innerWidth);
    while (size > MIN_FONT_SIZE && (lines.length > 2 || lines.some((line) => measure(line, size) > innerWidth))) {
      size -= .25;
      lines = wrapWholeWords(text, (value) => measure(value, size), innerWidth);
    }
    return Object.freeze({ lines: lines.slice(0, 2), size, lineHeight: size * 1.14, slotHeight: Math.max(7 * MM_TO_PT, lines.length * size * 1.14 + 4) });
  }

  function card(item, col, row, measure) {
    const grid = geometry();
    const x = grid.page.margin + col * grid.width;
    const top = grid.page.height - grid.page.margin - row * grid.height;
    const y = top - grid.height;
    const label = labelLayout(item.en, measure, grid.width, Math.min(grid.height * .2, 16));
    return Object.freeze({
      item, col, row, x, y, width: grid.width, height: grid.height, top,
      label,
      image: Object.freeze({ x: x + 3, y: y + 3, width: grid.width - 6, height: grid.height - label.slotHeight - 8 }),
      labelTop: top - 3
    });
  }

  window.FlashcardLayout = Object.freeze({ geometry, wrapWholeWords, labelLayout, card, constants: Object.freeze({ COLS, ROWS, HEIGHT_REDUCTION, MM_TO_PT }) });
})();
