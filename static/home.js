/* Home grid on phones (no hover): as you scroll, the row nearest the middle of
   the screen shows one story's details. Rows alternate between columns
   (left, right, left...) so both sides get their turn. A tap opens the story. */
(function () {
  'use strict';
  if (!matchMedia('(hover: none)').matches) return;
  var tiles = [].slice.call(document.querySelectorAll('.grid .tile'));
  if (!tiles.length) return;
  var ticking = false;
  function pick() {
    ticking = false;
    var rows = [], mid = innerHeight / 2;
    tiles.forEach(function (t) {
      var r = t.getBoundingClientRect(), row = rows[rows.length - 1];
      if (!row || Math.abs(row.top - r.top) > 2) rows.push(row = { top: r.top, h: r.height, tiles: [] });
      row.tiles.push(t);
    });
    var best = 0, d = 1e9;
    rows.forEach(function (row, i) {
      var dd = Math.abs(row.top + row.h / 2 - mid);
      if (dd < d) { d = dd; best = i; }
    });
    var row = rows[best], on = row.tiles[best % row.tiles.length];
    tiles.forEach(function (t) { t.classList.toggle('on', t === on); });
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(pick); } }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  pick();
})();
