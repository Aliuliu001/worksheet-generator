/* Shared font catalogue for selector, Canvas preview, and PDF export. */
(() => {
  'use strict';
  const OPTIONS = Object.freeze({
    kgp: Object.freeze({ id: 'kgp', label: 'KGP', family: 'KGPen', file: 'assets/fonts/KGPrimaryPenmanshipAlt.ttf', sample: 'b h k p' }),
    'hp001-4': Object.freeze({ id: 'hp001-4', label: 'HP001 4 ô ly', family: 'HP001Four', file: 'assets/fonts/HP001_4_hang_normal.ttf', sample: 'b h k p' }),
    'hp001-5': Object.freeze({ id: 'hp001-5', label: 'HP001 5 ô ly', family: 'HP001Five', file: 'assets/fonts/HP001_5_hang_normal.ttf', sample: 'b h k p' })
  });

  function get(id) { return OPTIONS[id] || OPTIONS.kgp; }
  function all() { return Object.values(OPTIONS); }

  window.WorksheetFonts = Object.freeze({ DEFAULT_ID: 'kgp', all, get });
})();
