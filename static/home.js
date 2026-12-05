/* Home grid on phones (no hover): the cover nearest the middle of the screen
   shows its story details while scrolling. A tap always opens the story. */
(function () {
  'use strict';
  if (!matchMedia('(hover: none)').matches) return;
  var tiles = [].slice.call(document.querySelectorAll('.grid .tile'));
  if (!tiles.length) return;
  var ticking = false;
  function pick() {
    ticking = false;
    var mid = innerHeight / 2, best = null, d = 1e9;
    tiles.forEach(function (t) {
      var r = t.getBoundingClientRect(), dd = Math.abs(r.top + r.height / 2 - mid);
      if (dd < d) { d = dd; best = t; }
    });
    tiles.forEach(function (t) { t.classList.toggle('on', t === best); });
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(pick); } }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  pick();
})();
