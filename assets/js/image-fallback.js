/*
 * Image fallback.
 * If an <img> fails to load and has a data-fallback URL, swap it in (once).
 * The work-page lightbox uses data-full / data-full-fallback the same way.
 * Loaded with defer: a capture-phase listener catches later failures
 * (lazy images), and a scan catches images that failed before it ran.
 */
(function () {
  'use strict';

  function swap(img, url) {
    if (!url || img.dataset.fallbackUsed) return;
    img.dataset.fallbackUsed = '1';
    img.removeAttribute('srcset');
    img.src = url;
  }

  function fullFallbackFor(src) {
    var imgs = document.querySelectorAll('img[data-full][data-full-fallback]');
    for (var i = 0; i < imgs.length; i++) {
      if (imgs[i].src === src || imgs[i].getAttribute('data-full') === src ||
          new URL(imgs[i].getAttribute('data-full'), document.baseURI).href === src) {
        return imgs[i].getAttribute('data-full-fallback');
      }
    }
    return null;
  }

  function handle(img) {
    if (img.dataset.fallback) return swap(img, img.dataset.fallback);
    // Lightbox image: its src was copied from a gallery image's data-full.
    if (img.closest && img.closest('#lightbox')) {
      if (img.dataset.lbFailed === img.src) return;
      img.dataset.lbFailed = img.src;
      var alt = fullFallbackFor(img.src);
      if (alt) img.src = alt;
    }
  }

  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG') handle(t);
  }, true);

  function scan() {
    var imgs = document.querySelectorAll('img[data-fallback]');
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) handle(img);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scan);
  } else {
    scan();
  }
})();
