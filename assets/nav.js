(function () {
  var links = window.__SITE_LINKS || {};

  function hydrateLinks() {
    document.querySelectorAll('[data-env-mailto]').forEach(function (el) {
      var v = links[el.getAttribute('data-env-mailto')];
      if (v) el.setAttribute('href', 'mailto:' + v);
    });
    document.querySelectorAll('[data-env-wa]').forEach(function (el) {
      var v = links[el.getAttribute('data-env-wa')];
      if (v) el.setAttribute('href', 'https://wa.me/' + v);
    });
    document.querySelectorAll('[data-env-href]').forEach(function (el) {
      var v = links[el.getAttribute('data-env-href')];
      if (v) el.setAttribute('href', v);
    });
    document.querySelectorAll('[data-env-text]').forEach(function (el) {
      var v = links[el.getAttribute('data-env-text')];
      if (v) el.textContent = v;
    });
    document.querySelectorAll('[data-env-yt]').forEach(function (el) {
      var v = links[el.getAttribute('data-env-yt')];
      if (v) el.setAttribute('data-yt', v);
    });
    document.querySelectorAll('[data-env-yt-thumb]').forEach(function (el) {
      var v = links[el.getAttribute('data-env-yt-thumb')];
      if (v) el.setAttribute('src', 'https://i.ytimg.com/vi/' + v + '/hqdefault.jpg');
    });
    document.querySelectorAll('[data-env-yt-watch]').forEach(function (el) {
      var v = links[el.getAttribute('data-env-yt-watch')];
      if (v) el.setAttribute('href', 'https://www.youtube.com/watch?v=' + v);
    });
    document.querySelectorAll('[data-env-yt-shorts]').forEach(function (el) {
      var v = links[el.getAttribute('data-env-yt-shorts')];
      if (v) el.setAttribute('href', 'https://www.youtube.com/shorts/' + v);
    });
    document.querySelectorAll('[data-env-yt-shorturl]').forEach(function (el) {
      var v = links[el.getAttribute('data-env-yt-shorturl')];
      if (v) el.setAttribute('href', 'https://youtu.be/' + v);
    });
    document.querySelectorAll('[data-env-gdrive-preview]').forEach(function (el) {
      var v = links[el.getAttribute('data-env-gdrive-preview')];
      if (v) el.setAttribute('data-drive', 'https://drive.google.com/file/d/' + v + '/preview');
    });
    document.querySelectorAll('[data-env-gdrive-view]').forEach(function (el) {
      var v = links[el.getAttribute('data-env-gdrive-view')];
      if (v) el.setAttribute('href', 'https://drive.google.com/file/d/' + v + '/view?usp=sharing');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrateLinks);
  } else {
    hydrateLinks();
  }
})();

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

        var waNumber = (window.__SITE_LINKS && window.__SITE_LINKS.CONTACT_WA_NUMBER) || '';
        if (!waNumber) return;
        var url = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(msg);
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

