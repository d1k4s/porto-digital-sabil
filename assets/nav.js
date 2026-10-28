(function () {
  if (window.__navScrollInit) return;
  window.__navScrollInit = true;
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

// Film Project Inquiry Forms
(function () {
  function initInquiry() {
    var forms = document.querySelectorAll('.inquiry_form');
    if (!forms.length) return;

    forms.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var nama = (form.nama && form.nama.value.trim()) || '';
        var email = (form.email && form.email.value.trim()) || '';
        var wa = (form.wa && form.wa.value.trim()) || '';
        var project = (form.project && form.project.value) || '';
        var budget = (form.budget && form.budget.value.trim()) || '';
        var detail = (form.detail && form.detail.value.trim()) || '-';

        var msg =
          'Halo Satrya, saya tertarik konsultasi gratis pembuatan video/film.\n\n' +
          'Nama: ' + nama + '\n' +
          'Email: ' + email + '\n' +
          'WhatsApp: ' + wa + '\n' +
          'Jenis Project: ' + project + '\n' +
          'Estimasi Budget: ' + budget + '\n' +
          'Detail: ' + detail;

        var url = 'https://wa.me/REDACTED_WA?text=' + encodeURIComponent(msg);
        window.open(url, '_blank');
      });

      var container = form.closest('.inquiry_container');
      if (!container) return;
      var select = form.querySelector('.inquiry_select');
      var cards = container.querySelectorAll('.inquiry_gridCard');
      if (!cards.length) return;

      function highlightByProject(projType) {
        var matched = false;
        cards.forEach(function (c) {
          if (projType && c.getAttribute('data-project') === projType) {
            c.classList.add('is-active');
            matched = true;
          } else {
            c.classList.remove('is-active');
          }
        });
        if (!matched && cards[0]) cards[0].classList.add('is-active');
      }

      if (select) {
        select.addEventListener('change', function () {
          highlightByProject(select.value);
        });
      }

      var curIdx = 0;
      setInterval(function () {
        if (select && select.value) return;
        cards.forEach(function (c, i) {
          c.classList.toggle('is-active', i === curIdx);
        });
        curIdx = (curIdx + 1) % cards.length;
      }, 3500);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInquiry);
  } else {
    initInquiry();
  }
})();

