/* Web Navigator — static pages helper (theme, header state, language memory) */
(function () {
  'use strict';
  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('wn_theme', next); } catch (e) {}
      document.documentElement.setAttribute('data-theme', next);
      themeBtn.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
    });
  }
  var header = document.getElementById('siteHeader');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 4); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  // PWA manifest only over http/https (file:// blocks manifest fetches via CORS)
  if ((location.protocol === 'https:' || location.protocol === 'http:') && !document.querySelector('link[rel="manifest"]')) {
    var scriptEl = document.currentScript || document.querySelector('script[src*="assets/js/pages.js"]');
    var assetBase = scriptEl && scriptEl.src ? scriptEl.src.replace(/assets\/js\/pages\.js.*$/, '') : './';
    var ml = document.createElement('link');
    ml.rel = 'manifest';
    ml.href = assetBase + 'manifest.webmanifest';
    document.head.appendChild(ml);
  }

  // Under file:// a directory URL shows a listing instead of index.html — make internal links explicit
  if (location.protocol === 'file:') {
    Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var href = a.getAttribute('href');
      if (!href || /^(https?:|mailto:|tel:|javascript:|#|\/\/|\/)/i.test(href)) return;
      var cut = href.search(/[?#]/);
      var pathPart = cut === -1 ? href : href.slice(0, cut);
      var rest = cut === -1 ? '' : href.slice(cut);
      if (/\/$/.test(pathPart)) a.setAttribute('href', pathPart + 'index.html' + rest);
    });
  }
  var links = document.querySelectorAll('a[data-set-lang]');
  Array.prototype.forEach.call(links, function (a) {
    a.addEventListener('click', function (e) {
      try { localStorage.setItem('wn_lang', a.getAttribute('data-set-lang')); } catch (err) {}
      var href = a.getAttribute('href') || '';
      if (location.protocol === 'file:' && /\/$/.test(href)) {
        e.preventDefault();
        window.location.href = href + 'index.html' + window.location.search + window.location.hash;
      }
    });
  });
})();