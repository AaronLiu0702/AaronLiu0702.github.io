(function () {
  var SELECTOR = '.paper-box-image img';
  var HOVER_DELAY_MS = 100;
  var FADE_OUT_MS = 200;

  function init() {
    if (window.matchMedia) {
      if (!window.matchMedia('(hover: hover)').matches) { return; }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
    }

    var thumbs = document.querySelectorAll(SELECTOR);
    if (!thumbs.length) { return; }

    var overlay = document.createElement('div');
    overlay.className = 'pub-zoom-overlay';
    var preview = document.createElement('img');
    preview.alt = '';
    overlay.appendChild(preview);
    document.body.appendChild(overlay);

    var showTimer = null;
    var hideTimer = null;

    function show(src) {
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
      if (showTimer) {
        clearTimeout(showTimer);
        showTimer = null;
      }
      showTimer = setTimeout(function () {
        showTimer = null;
        if (preview.getAttribute('src') !== src) {
          preview.setAttribute('src', src);
        }
        overlay.classList.add('is-visible');
      }, HOVER_DELAY_MS);
    }

    function hide() {
      if (showTimer) {
        clearTimeout(showTimer);
        showTimer = null;
      }
      if (!overlay.classList.contains('is-visible')) { return; }
      overlay.classList.remove('is-visible');
      if (hideTimer) {
        clearTimeout(hideTimer);
      }
      hideTimer = setTimeout(function () {
        hideTimer = null;
        preview.removeAttribute('src');
      }, FADE_OUT_MS);
    }

    Array.prototype.forEach.call(thumbs, function (img) {
      img.classList.add('is-zoom-source');
      var target = img.closest('.paper-box-image > div') || img;
      target.addEventListener('mouseenter', function () {
        var src = img.currentSrc || img.src;
        if (src) { show(src); }
      });
      target.addEventListener('mouseleave', hide);
    });

    document.addEventListener('scroll', hide, { capture: true, passive: true });
    window.addEventListener('blur', hide);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { hide(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
