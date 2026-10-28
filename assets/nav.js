(function () {
  var nav = document.getElementById('nav');
  if (!nav) return;
  var lastY = window.pageYOffset || document.documentElement.scrollTop || 0;
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        ticking = false;
        var y = window.pageYOffset || document.documentElement.scrollTop || 0;
        var diff = y - lastY;
        var cm = document.getElementById('contactModal');
        if (!nav.classList.contains('nav_open__Shjje') && (!cm || !cm.classList.contains('cm_open'))) {
          if (y <= 15) {
            nav.classList.remove('nav--hidden');
          } else if (diff > 8 && y > 70) {
            nav.classList.add('nav--hidden');
          } else if (diff < -8) {
            nav.classList.remove('nav--hidden');
          }
        }
        lastY = y;
      });
      ticking = true;
    }
  }, { passive: true });
})();
