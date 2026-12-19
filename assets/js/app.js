/* Web Navigator — app.js (vanilla JS, no dependencies) */
(function () {
  'use strict';

  var PAGE = window.PAGE || {};
  var T = PAGE.ui || {};
  var PREFIX = PAGE.prefix || './';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function storeGet(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function storeSet(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function tpl(str, map) {
    return String(str || '').replace(/\{(\w+)\}/g, function (_, k) {
      return map[k] != null ? map[k] : '';
    });
  }
  // 分类跳转不保留 #cat-* 锚点，否则刷新时会再次跳到该分类（底部几个分类看起来就像跳到了页底）
  function clearUrlHash() {
    if (!window.location.hash) return;
    try {
      history.replaceState(history.state, '', window.location.pathname + window.location.search);
    } catch (e) {}
  }

  /* ---------------- Toast ---------------- */
  var toastEl = $('#toast');
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.id = 'toast';
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2000);
  }

  /* ---------------- Theme ---------------- */
  var themeBtn = $('#themeBtn');
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeBtn) themeBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  }
  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }
  function toggleTheme() {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('wn_theme', next); } catch (e) {}
    applyTheme(next);
  }
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  /* ---------------- Header shadow ---------------- */
  var header = $('#siteHeader');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 4);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- file:// directory links -> explicit index.html ---------------- */
  function fixFileLinks() {
    if (location.protocol !== 'file:') return;
    $$('a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href || /^(https?:|mailto:|tel:|javascript:|#|\/\/|\/)/i.test(href)) return;
      var cut = href.search(/[?#]/);
      var pathPart = cut === -1 ? href : href.slice(0, cut);
      var rest = cut === -1 ? '' : href.slice(cut);
      if (/\/$/.test(pathPart)) a.setAttribute('href', pathPart + 'index.html' + rest);
    });
  }
  fixFileLinks();

  /* ---------------- Language links (header, footer, palette) ---------------- */
  function localizeDirHref(href) {
    if (location.protocol === 'file:' && /\/$/.test(href)) return href + 'index.html';
    return href;
  }
  $$('[data-set-lang]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = a.getAttribute('data-set-lang');
      if (target) { try { localStorage.setItem('wn_lang', target); } catch (err) {} }
      if (location.protocol === 'file:') {
        var href = a.getAttribute('href') || '';
        if (/\/$/.test(href)) {
          e.preventDefault();
          window.location.href = href + 'index.html' + window.location.search + window.location.hash;
        }
      }
    });
  });

  /* ---------------- Build site index from DOM ---------------- */
  var catNames = {};
  (PAGE.categories || []).forEach(function (c) { catNames[c.slug] = c.name; });

  var cards = $$('.site-card');
  var siteIndex = {};
  cards.forEach(function (card) {
    var main = $('.site-main', card);
    var logo = $('.site-logo img', card);
    var desc = $('.site-desc', card);
    var nameEl = $('.site-name', card);
    var slug = card.getAttribute('data-slug');
    siteIndex[slug] = {
      slug: slug,
      cat: card.getAttribute('data-cat'),
      catName: catNames[card.getAttribute('data-cat')] || '',
      name: nameEl ? nameEl.textContent : slug,
      desc: desc ? desc.textContent : '',
      url: main ? main.href : '#',
      icon: logo ? logo.getAttribute('src') : '',
      search: (card.getAttribute('data-search') || '').toLowerCase()
    };
  });

  /* ---------------- Search engines ---------------- */
  var engines = PAGE.engines || [];
  var engineMap = {};
  engines.forEach(function (e) { engineMap[e.id] = e; });
  var engineChips = $$('.engine-chip');
  var searchInput = $('#searchInput');
  var searchForm = $('#searchForm');
  var activeEngine = null;

  function setEngine(id, save) {
    if (!engineMap[id]) id = engines.length ? engines[0].id : null;
    if (!id) return;
    activeEngine = engineMap[id];
    engineChips.forEach(function (chip) {
      chip.setAttribute('aria-checked', chip.getAttribute('data-engine') === id ? 'true' : 'false');
    });
    if (searchInput) searchInput.placeholder = activeEngine.ph || '';
    if (save) { try { localStorage.setItem('wn_engine', id); } catch (e) {} }
  }
  engineChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      setEngine(chip.getAttribute('data-engine'), true);
      if (searchInput) searchInput.focus();
    });
  });
  var savedEngine = null;
  try { savedEngine = localStorage.getItem('wn_engine'); } catch (e) {}
  setEngine(savedEngine && engineMap[savedEngine] ? savedEngine : (PAGE.defaultEngine || (engines[0] && engines[0].id)), false);

  function runSearch(engine, query) {
    if (!engine || !query) return;
    window.open(engine.url + encodeURIComponent(query), '_blank', 'noopener');
  }
  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = (searchInput.value || '').trim();
      if (!q) { searchInput.focus(); return; }
      runSearch(activeEngine, q);
    });
  }

  /* ---------------- Filter ---------------- */
  var filterInput = $('#filterInput');
  var filterClear = $('#filterClear');
  var filterCount = $('#filterCount');
  var emptyState = $('#emptyState');
  var sections = $$('.cat-section');
  var countTpl = PAGE.countTpl || '{n}';
  var uniqTpl = PAGE.countOneTpl || countTpl;

  function isUserHidden(sec) { return sec.classList.contains('user-hidden'); }

  function applyFilter() {
    var raw = filterInput ? filterInput.value.trim() : '';
    var tokens = raw ? raw.toLowerCase().split(/\s+/).filter(Boolean) : [];
    var shown = 0;

    sections.forEach(function (sec) {
      if (isUserHidden(sec)) return;
      var secCards = $$('.site-card', sec);
      var visible = 0;
      secCards.forEach(function (card) {
        var match = true;
        if (tokens.length) {
          var hay = card.getAttribute('data-search') || '';
          for (var i = 0; i < tokens.length; i++) {
            if (hay.indexOf(tokens[i]) === -1) { match = false; break; }
          }
        }
        card.hidden = !match;
        if (match) visible++;
      });
      sec.hidden = visible === 0;
      shown += visible;
    });

    if (filterClear) filterClear.hidden = !raw;
    if (emptyState) emptyState.hidden = !(raw && shown === 0);
    if (filterCount) {
      filterCount.textContent = tpl(shown === 1 ? uniqTpl : countTpl, { n: shown });
    }
    syncQuery(raw);
  }

  var lastQuery = '';
  function syncQuery(raw) {
    if (raw === lastQuery) return;
    lastQuery = raw;
    try {
      var url = new URL(window.location.href);
      if (raw) url.searchParams.set('q', raw); else url.searchParams.delete('q');
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) {}
  }

  if (filterInput) {
    filterInput.addEventListener('input', applyFilter);
    filterInput.addEventListener('keydown', function (e) {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Escape') {
        if (filterInput.value) { e.preventDefault(); filterInput.value = ''; applyFilter(); }
        else filterInput.blur();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        var first = cards.filter(function (c) { return !c.hidden; })[0];
        if (first) {
          var link = $('.site-main', first);
          if (link) { recordRecent(first.getAttribute('data-slug')); window.open(link.href, '_blank', 'noopener'); }
        }
      }
    });
  }
  if (filterClear) filterClear.addEventListener('click', function () {
    if (filterInput) { filterInput.value = ''; applyFilter(); filterInput.focus(); }
  });
  var clearFiltersBtn = $('#clearFilters');
  if (clearFiltersBtn) clearFiltersBtn.addEventListener('click', function () {
    if (filterInput) { filterInput.value = ''; applyFilter(); filterInput.focus(); }
  });

  /* ---------------- Copy link ---------------- */
  var copyBtn = $('#copyLinkBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = window.location.href;
      function done() {
        copyBtn.classList.add('copied');
        var label = $('.copy-label', copyBtn);
        var old = label ? label.textContent : '';
        if (label) label.textContent = T.copied || 'Copied';
        setTimeout(function () { copyBtn.classList.remove('copied'); if (label) label.textContent = old; }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { toast(text); });
      } else {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { toast(text); }
        document.body.removeChild(ta);
      }
    });
  }

  /* ---------------- Pins & recent ---------------- */
  var quickEl = $('#quickAccess');
  var quickPins = $('#quickPins');
  var quickPinsRow = $('#quickPinsRow');
  var quickRecent = $('#quickRecent');
  var quickRecentRow = $('#quickRecentRow');
  var pins = storeGet('wn_pins', []);
  var recent = storeGet('wn_recent', []);
  if (!Array.isArray(pins)) pins = [];
  if (!Array.isArray(recent)) recent = [];

  function recordRecent(slug) {
    if (!slug || !siteIndex[slug]) return;
    recent = [slug].concat(recent.filter(function (s) { return s !== slug; })).slice(0, 12);
    storeSet('wn_recent', recent);
    renderQuick();
  }

  function quickItem(slug, withRemove) {
    var s = siteIndex[slug];
    if (!s) return null;
    var a = document.createElement('a');
    a.className = 'quick-item';
    a.href = s.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('data-visit-slug', slug);
    var img = document.createElement('img');
    img.src = s.icon; img.alt = ''; img.loading = 'lazy'; img.width = 20; img.height = 20;
    img.onerror = function () { this.style.display = 'none'; };
    var span = document.createElement('span');
    span.textContent = s.name;
    a.appendChild(img);
    a.appendChild(span);
    if (withRemove) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'q-rm';
      b.setAttribute('aria-label', T.card_unpin || 'Unpin');
      b.textContent = '×';
      b.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        pins = pins.filter(function (p) { return p !== slug; });
        storeSet('wn_pins', pins);
        syncPinButtons();
        renderQuick();
      });
      a.appendChild(b);
    }
    return a;
  }

  function renderQuick() {
    if (!quickEl) return;
    var pinSlugs = pins.filter(function (s) { return siteIndex[s]; });
    var recentSlugs = recent.filter(function (s) { return siteIndex[s]; });
    quickEl.hidden = !(pinSlugs.length || recentSlugs.length);
    if (quickPins && quickPinsRow) {
      quickPins.innerHTML = '';
      quickPinsRow.hidden = !pinSlugs.length;
      pinSlugs.forEach(function (slug) {
        var it = quickItem(slug, true);
        if (it) quickPins.appendChild(it);
      });
    }
    if (quickRecent && quickRecentRow) {
      quickRecent.innerHTML = '';
      quickRecentRow.hidden = !recentSlugs.length;
      recentSlugs.forEach(function (slug) {
        var it = quickItem(slug, false);
        if (it) quickRecent.appendChild(it);
      });
    }
  }

  function syncPinButtons() {
    $$('.pin-btn').forEach(function (btn) {
      var slug = btn.getAttribute('data-slug');
      var on = pins.indexOf(slug) !== -1;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', on ? (T.card_unpin || 'Unpin') : (T.card_pin || 'Pin'));
      btn.title = on ? (T.card_unpin || 'Unpin') : (T.card_pin || 'Pin');
    });
  }

  document.addEventListener('click', function (e) {
    var pinBtn = e.target.closest ? e.target.closest('.pin-btn') : null;
    if (pinBtn) {
      e.preventDefault();
      var slug = pinBtn.getAttribute('data-slug');
      if (pins.indexOf(slug) === -1) pins.push(slug);
      else pins = pins.filter(function (p) { return p !== slug; });
      storeSet('wn_pins', pins);
      syncPinButtons();
      renderQuick();
      return;
    }
    var visit = e.target.closest ? e.target.closest('[data-visit-slug]') : null;
    if (visit) recordRecent(visit.getAttribute('data-visit-slug'));
  });

  var clearRecentBtn = $('#clearRecent');
  if (clearRecentBtn) clearRecentBtn.addEventListener('click', function () {
    recent = [];
    storeSet('wn_recent', recent);
    renderQuick();
  });

  /* ---------------- Bookmarks import ---------------- */
  var bmSection = $('#bookmarksSection');
  var bmList = $('#bookmarkList');
  var bmImportBtns = $$('.bookmark-import-btn');
  var bmFile = $('#bookmarkFile');
  var bmClearBtn = $('#bookmarkClear');
  var bookmarks = storeGet('wn_bookmarks', null);
  if (bookmarks && !Array.isArray(bookmarks)) bookmarks = null;

  var AVATAR_COLORS = [
    ['#5B8CFF', '#2456E6'], ['#22C1DC', '#0E8FBA'], ['#8B5CF6', '#5B21B6'],
    ['#F59E0B', '#D97706'], ['#10B981', '#047857'], ['#EC4899', '#BE185D'],
    ['#EF4444', '#B91C1C'], ['#6366F1', '#3730A3'], ['#14B8A6', '#0F766E'], ['#F97316', '#C2410C']
  ];
  function colorFor(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return AVATAR_COLORS[h % AVATAR_COLORS.length];
  }
  function hostOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
  }
  function renderBookmarks() {
    if (!bmSection) return;
    if (!bookmarks) { bmSection.hidden = true; return; }
    bmSection.hidden = false;
    bmList.innerHTML = '';
    if (!bookmarks.length) {
      var p = document.createElement('p');
      p.className = 'modal-desc';
      p.style.margin = '0';
      p.textContent = T.bookmarks_empty || 'No bookmarks yet.';
      bmList.appendChild(p);
      return;
    }
    bookmarks.forEach(function (bm, idx) {
      var card = document.createElement('div');
      card.className = 'bm-card';
      var a = document.createElement('a');
      a.className = 'bm-card-link';
      a.href = bm.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.style.cssText = 'display:flex;align-items:center;gap:9px;min-width:0;flex:1;color:inherit';
      var av = document.createElement('span');
      av.className = 'bm-avatar';
      var colors = colorFor(bm.url);
      av.style.background = 'linear-gradient(135deg,' + colors[0] + ',' + colors[1] + ')';
      av.textContent = (bm.name || hostOf(bm.url) || '?').trim().charAt(0).toUpperCase();
      var txt = document.createElement('span');
      txt.className = 'bm-text';
      var nm = document.createElement('span'); nm.className = 'bm-name'; nm.textContent = bm.name || hostOf(bm.url);
      var hs = document.createElement('span'); hs.className = 'bm-host'; hs.textContent = hostOf(bm.url);
      txt.appendChild(nm); txt.appendChild(hs);
      a.appendChild(av); a.appendChild(txt);
      var rm = document.createElement('button');
      rm.type = 'button'; rm.className = 'bm-rm'; rm.textContent = '×';
      rm.setAttribute('aria-label', 'Remove');
      rm.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        bookmarks.splice(idx, 1);
        storeSet('wn_bookmarks', bookmarks);
        renderBookmarks();
      });
      card.appendChild(a); card.appendChild(rm);
      bmList.appendChild(card);
    });
  }
  function handleBookmarkFile(file) {
    if (!file) return;
    file.text().then(function (text) {
      var doc = new DOMParser().parseFromString(text, 'text/html');
      var links = Array.prototype.slice.call(doc.querySelectorAll('a[href]'));
      var seen = {};
      var out = [];
      links.forEach(function (a) {
        var href = a.getAttribute('href') || '';
        if (!/^https?:\/\//i.test(href)) return;
        if (seen[href]) return;
        seen[href] = true;
        out.push({ name: (a.textContent || '').trim().slice(0, 120) || hostOf(href), url: href });
      });
      if (!out.length) { toast(T.bookmarks_failed || 'Import failed'); return; }
      bookmarks = out.slice(0, 1000);
      storeSet('wn_bookmarks', bookmarks);
      renderBookmarks();
      toast(tpl(T.bookmarks_imported || 'Imported {n}', { n: bookmarks.length }));
      if (sessionStorage.getItem('wn_open_bm') === '1') {
        bmSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        sessionStorage.removeItem('wn_open_bm');
      }
    }).catch(function () {
      toast(T.bookmarks_failed || 'Import failed');
    });
  }
  bmImportBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      sessionStorage.setItem('wn_open_bm', '1');
      if (bmFile) bmFile.click();
    });
  });
  if (bmFile) bmFile.addEventListener('change', function () {
    if (bmFile.files && bmFile.files[0]) handleBookmarkFile(bmFile.files[0]);
    bmFile.value = '';
  });
  if (bmClearBtn) bmClearBtn.addEventListener('click', function () {
    if (!bookmarks || !bookmarks.length) return;
    if (!window.confirm(T.bookmarks_confirm_clear || 'Clear all bookmarks?')) return;
    bookmarks = null;
    try { localStorage.removeItem('wn_bookmarks'); } catch (e) {}
    renderBookmarks();
  });

  /* ---------------- Customize layout ---------------- */
  var customModal = $('#customizeModal');
  var layout = storeGet('wn_layout', null);
  function defaultOrder() { return (PAGE.categories || []).map(function (c) { return c.slug; }); }
  function normalizeLayout() {
    var order = defaultOrder();
    var hidden = [];
    if (layout && Array.isArray(layout.order)) {
      var saved = layout.order.filter(function (s) { return order.indexOf(s) !== -1; });
      order = saved.concat(order.filter(function (s) { return saved.indexOf(s) === -1; }));
    }
    if (layout && Array.isArray(layout.hidden)) {
      hidden = layout.hidden.filter(function (s) { return defaultOrder().indexOf(s) !== -1; });
    }
    return { order: order, hidden: hidden };
  }
  function applyLayout() {
    var L = normalizeLayout();
    if (!customModal) return;
    var secMap = {};
    sections.forEach(function (s) { secMap[s.getAttribute('data-cat')] = s; });
    var navMap = {}, chipMap = {};
    $$('.cat-nav .cat-link').forEach(function (a) { navMap[a.getAttribute('data-cat')] = a; });
    $$('.mobile-cats a').forEach(function (a) { chipMap[a.getAttribute('data-cat')] = a; });

    L.order.forEach(function (slug) {
      var sec = secMap[slug];
      var isHidden = L.hidden.indexOf(slug) !== -1;
      if (sec) {
        sec.classList.toggle('user-hidden', isHidden);
        sec.hidden = false;
        var container = sec.parentNode;
        if (container) container.appendChild(sec);
      }
      [navMap[slug], chipMap[slug]].forEach(function (el) {
        if (!el) return;
        el.hidden = isHidden;
        var parent = el.parentNode;
        if (parent) parent.appendChild(el);
      });
    });
    applyFilter();
  }
  function saveLayout(L) {
    layout = { order: L.order, hidden: L.hidden };
    storeSet('wn_layout', layout);
    applyLayout();
  }

  function renderCustomize() {
    if (!customModal) return;
    var L = normalizeLayout();
    var list = $('.custom-list', customModal);
    if (!list) return;
    list.innerHTML = '';
    var nameBySlug = {};
    (PAGE.categories || []).forEach(function (c) { nameBySlug[c.slug] = c.name; });
    L.order.forEach(function (slug, idx) {
      var row = document.createElement('div');
      row.className = 'custom-row' + (L.hidden.indexOf(slug) !== -1 ? ' is-hidden' : '');
      var nm = document.createElement('span');
      nm.className = 'cr-name';
      nm.textContent = nameBySlug[slug] || slug;
      row.appendChild(nm);

      var up = document.createElement('button');
      up.type = 'button'; up.textContent = '↑'; up.setAttribute('aria-label', T.customize_up || 'Move up');
      up.disabled = idx === 0;
      up.addEventListener('click', function () {
        L.order.splice(idx, 1); L.order.splice(idx - 1, 0, slug);
        saveLayout(L); renderCustomize();
      });
      var down = document.createElement('button');
      down.type = 'button'; down.textContent = '↓'; down.setAttribute('aria-label', T.customize_down || 'Move down');
      down.disabled = idx === L.order.length - 1;
      down.addEventListener('click', function () {
        L.order.splice(idx, 1); L.order.splice(idx + 1, 0, slug);
        saveLayout(L); renderCustomize();
      });
      var eye = document.createElement('button');
      eye.type = 'button'; eye.className = 'eye-btn';
      var hiddenNow = L.hidden.indexOf(slug) !== -1;
      eye.textContent = hiddenNow ? (T.customize_show || 'Show') : (T.customize_hide || 'Hide');
      eye.addEventListener('click', function () {
        if (hiddenNow) L.hidden = L.hidden.filter(function (s) { return s !== slug; });
        else L.hidden.push(slug);
        saveLayout(L); renderCustomize();
      });
      row.appendChild(up); row.appendChild(down); row.appendChild(eye);
      list.appendChild(row);
    });
  }
  function openCustomize() {
    if (!customModal) return;
    renderCustomize();
    customModal.hidden = false;
    var done = $('.btn-primary', customModal);
    if (done) done.focus();
  }
  function closeCustomize() { if (customModal) customModal.hidden = true; }
  $$('.customize-open').forEach(function (b) { b.addEventListener('click', openCustomize); });
  if (customModal) {
    customModal.addEventListener('click', function (e) {
      if (e.target === customModal) closeCustomize();
      var closeBtn = e.target.closest ? e.target.closest('.modal-close, .customize-close') : null;
      if (closeBtn) closeCustomize();
      var resetBtn = e.target.closest ? e.target.closest('.customize-reset') : null;
      if (resetBtn) {
        layout = null;
        try { localStorage.removeItem('wn_layout'); } catch (e) {}
        applyLayout(); renderCustomize();
      }
    });
  }

  /* ---------------- Command palette ---------------- */
  var palette = $('#palette');
  var paletteInput = $('#paletteInput');
  var paletteResults = $('#paletteResults');
  var paletteItems = [];
  var paletteActive = -1;

  var SVG = {
    site: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    tools: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-2.4 2.6-2.6z"/></svg>',
    theme: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    lang: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg>',
    customize: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
    import: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>'
  };
  function iconNode(name) {
    var span = document.createElement('span');
    span.className = 'pi-icon';
    span.innerHTML = SVG[name] || SVG.site;
    return span;
  }
  function addPaletteItem(parent, opts) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'palette-item';
    if (opts.icon && opts.iconSrc) {
      var img = document.createElement('img');
      img.src = opts.iconSrc; img.alt = ''; img.loading = 'lazy';
      img.onerror = function () { this.style.visibility = 'hidden'; };
      btn.appendChild(img);
    } else {
      btn.appendChild(iconNode(opts.icon || 'site'));
    }
    var main = document.createElement('span');
    main.className = 'pi-main';
    var title = document.createElement('span');
    title.className = 'pi-title';
    title.textContent = opts.title;
    main.appendChild(title);
    if (opts.sub) {
      var sub = document.createElement('span');
      sub.className = 'pi-sub';
      sub.textContent = opts.sub;
      main.appendChild(sub);
    }
    btn.appendChild(main);
    var enter = document.createElement('span');
    enter.className = 'pi-enter';
    enter.textContent = opts.keyHint || '↵';
    btn.appendChild(enter);
    btn.addEventListener('mousemove', function () {
      var idx = paletteItems.indexOf(btn);
      if (idx !== -1 && idx !== paletteActive) setPaletteActive(idx);
    });
    btn.addEventListener('click', function () { paletteRun(btn); });
    btn._run = opts.run;
    var list = opts.list;
    list.push(btn);
    parent.appendChild(btn);
    return btn;
  }

  function groupHeader(parent, text) {
    var h = document.createElement('div');
    h.className = 'palette-group';
    h.textContent = text;
    parent.appendChild(h);
  }

  function buildPaletteResults() {
    var q = (paletteInput.value || '').trim();
    var ql = q.toLowerCase();
    paletteResults.innerHTML = '';
    paletteItems = [];
    paletteActive = -1;

    if (q) {
      var tokens = ql.split(/\s+/).filter(Boolean);
      var matches = [];
      Object.keys(siteIndex).forEach(function (slug) {
        var s = siteIndex[slug];
        var ok = true;
        for (var i = 0; i < tokens.length; i++) {
          if (s.search.indexOf(tokens[i]) === -1) { ok = false; break; }
        }
        if (ok) matches.push(s);
      });
      matches.sort(function (a, b) {
        var an = a.name.toLowerCase().indexOf(ql) === 0 ? 0 : 1;
        var bn = b.name.toLowerCase().indexOf(ql) === 0 ? 0 : 1;
        return an - bn;
      });
      matches = matches.slice(0, 8);
      if (matches.length) {
        groupHeader(paletteResults, T.palette_sites || 'Sites');
        matches.forEach(function (s) {
          addPaletteItem(paletteResults, {
            list: paletteItems,
            iconSrc: s.icon,
            title: s.name,
            sub: s.catName + ' · ' + s.desc,
            run: function () {
              recordRecent(s.slug);
              window.open(s.url, '_blank', 'noopener');
            }
          });
        });
      }
    }

    groupHeader(paletteResults, T.palette_actions || 'Actions');
    if (q) {
      var eng = activeEngine;
      if (eng) {
        addPaletteItem(paletteResults, {
          list: paletteItems, icon: 'search',
          title: tpl(T.palette_action_search || 'Search {engine} for “{q}”', { engine: eng.name, q: q }),
          sub: eng.url + q,
          run: function () { runSearch(eng, q); }
        });
      }
      addPaletteItem(paletteResults, {
        list: paletteItems, icon: 'tools',
        title: tpl(T.palette_action_tools || 'Search tools for “{q}”', { q: q }),
        sub: 'html-tools/?q=' + q,
        run: function () { window.open(PREFIX + 'html-tools/?q=' + encodeURIComponent(q), '_blank', 'noopener'); }
      });
    }
    addPaletteItem(paletteResults, {
      list: paletteItems, icon: 'theme', title: T.palette_action_theme || 'Toggle dark mode',
      run: toggleTheme
    });
    addPaletteItem(paletteResults, {
      list: paletteItems, icon: 'lang', title: T.palette_action_lang || 'Switch language',
      run: function () {
        try { localStorage.setItem('wn_lang', PAGE.altLang || ''); } catch (e) {}
        window.location.href = localizeDirHref(PAGE.altHref) + window.location.search + window.location.hash;
      }
    });
    addPaletteItem(paletteResults, {
      list: paletteItems, icon: 'customize', title: T.palette_action_customize || 'Customize directory',
      run: openCustomize
    });
    addPaletteItem(paletteResults, {
      list: paletteItems, icon: 'import', title: T.palette_action_import || 'Import bookmarks',
      run: function () { sessionStorage.setItem('wn_open_bm', '1'); if (bmFile) bmFile.click(); }
    });

    if (!paletteItems.length) {
      var p = document.createElement('div');
      p.className = 'palette-empty';
      p.textContent = T.palette_no_results || 'No results';
      paletteResults.appendChild(p);
    } else {
      setPaletteActive(0);
    }
  }

  function setPaletteActive(idx) {
    if (idx < 0) idx = paletteItems.length - 1;
    if (idx >= paletteItems.length) idx = 0;
    paletteActive = idx;
    paletteItems.forEach(function (el, i) {
      el.classList.toggle('active', i === idx);
    });
    var el = paletteItems[idx];
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
  }
  function paletteRun(item) {
    if (!item || !item._run) return;
    closePalette();
    item._run();
  }
  function openPalette() {
    if (!palette) return;
    palette.hidden = false;
    if (paletteInput) { paletteInput.value = ''; paletteInput.focus(); }
    buildPaletteResults();
  }
  function closePalette() {
    if (!palette) return;
    palette.hidden = true;
    paletteItems = []; paletteActive = -1;
  }
  function togglePalette() {
    if (!palette) return;
    if (palette.hidden) openPalette(); else closePalette();
  }
  if (palette) {
    palette.addEventListener('click', function (e) {
      if (e.target === palette) closePalette();
    });
  }
  var paletteBtn = $('#paletteBtn');
  if (paletteBtn) paletteBtn.addEventListener('click', openPalette);
  if (paletteInput) {
    paletteInput.addEventListener('input', buildPaletteResults);
    paletteInput.addEventListener('keydown', function (e) {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); setPaletteActive(paletteActive + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setPaletteActive(paletteActive - 1); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        if (paletteItems[paletteActive]) paletteRun(paletteItems[paletteActive]);
      } else if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
    });
  }

  /* ---------------- Global keyboard ---------------- */
  document.addEventListener('keydown', function (e) {
    var mod = e.ctrlKey || e.metaKey;
    if (mod && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      togglePalette();
      return;
    }
    if (e.key === 'Escape') {
      if (palette && !palette.hidden) { closePalette(); return; }
      if (customModal && !customModal.hidden) { closeCustomize(); return; }
      return;
    }
    if (e.key === '/' && !mod && !e.altKey) {
      var target = e.target;
      var tag = target && target.tagName ? target.tagName : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (target && target.isContentEditable)) return;
      if ((palette && !palette.hidden) || (customModal && !customModal.hidden)) return;
      if (filterInput) { e.preventDefault(); filterInput.focus(); filterInput.select(); }
    }
  });

  /* ---------------- Active category in nav ---------------- */
  var navLinks = $$('.cat-nav .cat-link');
  var chipLinks = $$('.mobile-cats a');
  function setActiveCat(slug) {
    navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-cat') === slug); });
    chipLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-cat') === slug); });
    var chip = chipLinks.filter(function (a) { return a.getAttribute('data-cat') === slug; })[0];
    if (chip && chip.scrollIntoView && window.matchMedia('(max-width: 1024px)').matches) {
      chip.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }
  }
  $$('.cat-nav .cat-link, .mobile-cats a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href') || '';
      if (href.charAt(0) !== '#') return;
      var target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      clearUrlHash();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  if ('IntersectionObserver' in window) {
    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        visible[en.target.getAttribute('data-cat')] = en.isIntersecting;
      });
      var active = null;
      for (var i = 0; i < sections.length; i++) {
        var slug = sections[i].getAttribute('data-cat');
        if (visible[slug] && !sections[i].classList.contains('user-hidden')) { active = slug; break; }
      }
      if (!active) {
        for (var j = 0; j < sections.length; j++) {
          var s2 = sections[j];
          if (!s2.classList.contains('user-hidden')) {
            var top = s2.getBoundingClientRect().top;
            if (top < window.innerHeight * 0.6) active = s2.getAttribute('data-cat');
          }
        }
      }
      if (active) setActiveCat(active);
    }, { rootMargin: '-70px 0px -55% 0px', threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ---------------- Init ---------------- */
  var initQ = null;
  try { initQ = new URLSearchParams(window.location.search).get('q'); } catch (e) {}
  if (initQ && filterInput) filterInput.value = initQ;
  applyLayout();
  syncPinButtons();
  renderQuick();
  renderBookmarks();
  lastQuery = filterInput ? filterInput.value.trim() : '';
  applyFilter();
  if (window.location.hash) {
    var hashEl = document.getElementById(window.location.hash.slice(1));
    if (hashEl && hashEl.classList.contains('cat-section')) {
      setTimeout(function () {
        hashEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        clearUrlHash();
      }, 60);
    } else if (hashEl) {
      setTimeout(clearUrlHash, 200);
    }
  }

  /* ---------------- PWA manifest (http/https only; file:// blocks it via CORS) ---------------- */
  if ((location.protocol === 'https:' || location.protocol === 'http:') && !document.querySelector('link[rel="manifest"]')) {
    var manifestLink = document.createElement('link');
    manifestLink.rel = 'manifest';
    manifestLink.href = PREFIX + 'manifest.webmanifest';
    document.head.appendChild(manifestLink);
  }

  /* ---------------- Service worker ---------------- */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(PREFIX + 'sw.js', { scope: PREFIX }).catch(function () {});
    });
  }
})();