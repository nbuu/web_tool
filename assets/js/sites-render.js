/* 根据 window.SITES_DATA 渲染分类与站点卡片，并提供站内筛选 */
(function () {
    var data = window.SITES_DATA;
    if (!data || !data.categories) return;

    var container = document.getElementById('sites-container');
    if (!container) return;

    var filterInput = document.getElementById('site-filter-input');
    var filterClear = document.getElementById('site-filter-clear');
    var filterCount = document.getElementById('site-filter-count');
    var filterEmpty = document.getElementById('site-filter-empty');

    function escapeHtml(str) {
        return String(str == null ? '' : str).replace(/[&<>"']/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
        });
    }

    function currentLang() {
        if (window.getCurrentLang) return window.getCurrentLang();
        return localStorage.getItem('lang') || 'zh';
    }

    function dictFor(lang) {
        return (window.i18nData && window.i18nData[lang]) || {};
    }

    var enDict = dictFor('en');
    var zhDict = dictFor('zh');

    function buildSearchText(cat, site) {
        var parts = [cat.name, cat.key, site.name, site.desc, site.descZh || '', site.url, site.alt || ''];
        var key = site.key;
        if (key) {
            parts.push(key);
            if (enDict[key]) parts.push(enDict[key]);
            if (zhDict[key]) parts.push(zhDict[key]);
        }
        if (enDict[cat.key]) parts.push(enDict[cat.key]);
        parts.push(cat.id);
        return parts.join(' ').toLowerCase();
    }

    var total = 0;
    var html = [];

    data.categories.forEach(function (cat) {
        html.push('<section class="site-category" data-category="' + escapeHtml(cat.key) + '">');
        html.push('<div class="d-flex flex-fill"><h4 class="text-gray text-lg mb-4">');
        html.push('<i class="site-tag iconfont icon-tag icon-lg mr-1" id="' + escapeHtml(cat.id) + '"></i>');
        html.push('<span data-i18n="' + escapeHtml(cat.key) + '">' + escapeHtml(cat.name) + '</span>');
        html.push('</h4></div><div class="row">');

        cat.sites.forEach(function (site) {
            total++;
            var alt = site.alt || site.name;
            var zhDesc = site.descZh || site.desc;
            var desc = currentLang() === 'zh' ? zhDesc : site.desc;
            var strong = site.key
                ? '<strong data-i18n="' + escapeHtml(site.key) + '">' + escapeHtml(site.name) + '</strong>'
                : '<strong>' + escapeHtml(site.name) + '</strong>';
            var url = escapeHtml(site.url);
            var searchText = escapeHtml(buildSearchText(cat, site));

            html.push(
                '<div class="url-card col-6 col-sm-6 col-md-4 col-xl-5a col-xxl-6a" data-search="' + searchText + '"'
                + ' data-desc-en="' + escapeHtml(site.desc) + '" data-desc-zh="' + escapeHtml(zhDesc) + '">'
                + '<div class="url-body default">'
                + '<a href="' + url + '" target="_blank" rel="noopener noreferrer nofollow" data-id="" data-url="' + url + '"'
                + ' class="card no-c mb-4" data-toggle="tooltip" data-placement="bottom" data-original-title="' + escapeHtml(desc) + '">'
                + '<div class="card-body"><div class="url-content d-flex align-items-center">'
                + '<div class="url-img mr-2 d-flex align-items-center justify-content-center">'
                + '<img loading="lazy" decoding="async" src="' + escapeHtml(site.icon) + '"'
                + ' onerror="this.onerror=null;this.src=\'assets/images/logos/default.webp\'" alt="' + escapeHtml(alt) + '">'
                + '</div><div class="url-info flex-fill">'
                + '<div class="text-sm overflowClip_1">' + strong + '</div>'
                + '<p class="overflowClip_1 m-0 text-muted text-xs site-desc">' + escapeHtml(desc) + '</p>'
                + '</div></div></div></a>'
                + '<a href="' + url + '" class="togo text-center text-muted is-views" data-id="689"'
                + ' data-toggle="tooltip" data-placement="right" title="Go" rel="nofollow noopener">'
                + '<i class="iconfont icon-goto"></i></a>'
                + '</div></div>'
            );
        });

        html.push('</div><br /></section>');
    });

    container.innerHTML = html.join('');

    var sections = Array.prototype.slice.call(container.querySelectorAll('.site-category'));
    var cards = Array.prototype.slice.call(container.querySelectorAll('.url-card'));

    function updateCount(n, filtered) {
        if (!filterCount) return;
        var dict = dictFor(currentLang());
        var tpl = dict.filter_count || (filtered ? '{n} sites found' : '{n} sites');
        filterCount.textContent = tpl.replace('{n}', n);
    }

    function applyFilter() {
        var query = filterInput ? filterInput.value.trim().toLowerCase() : '';
        var shown = 0;

        sections.forEach(function (sec) {
            var visible = 0;
            var secCards = sec.querySelectorAll('.url-card');
            for (var i = 0; i < secCards.length; i++) {
                var card = secCards[i];
                var match = !query || card.getAttribute('data-search').indexOf(query) !== -1;
                card.style.display = match ? '' : 'none';
                if (match) visible++;
            }
            sec.style.display = visible ? '' : 'none';
            shown += visible;
        });

        if (filterClear) filterClear.hidden = !query;
        if (filterEmpty) filterEmpty.style.display = (query && shown === 0) ? '' : 'none';
        updateCount(shown, !!query);
    }

    function clearFilter() {
        if (!filterInput) return;
        filterInput.value = '';
        applyFilter();
        filterInput.focus();
    }

    if (filterInput) {
        filterInput.addEventListener('input', applyFilter);
        filterInput.addEventListener('keydown', function (e) {
            if (e.isComposing || e.keyCode === 229) return;
            if (e.keyCode === 27) {
                if (filterInput.value) {
                    e.preventDefault();
                    clearFilter();
                } else {
                    filterInput.blur();
                }
            } else if (e.keyCode === 13) {
                e.preventDefault();
                var first = cards.filter(function (c) { return c.style.display !== 'none'; })[0];
                if (first) {
                    var link = first.querySelector('a.card');
                    if (link) window.open(link.href, '_blank', 'noopener');
                }
            }
        });
    }

    if (filterClear) {
        filterClear.addEventListener('click', clearFilter);
    }

    document.addEventListener('keydown', function (e) {
        if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
        var tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
        if (document.querySelector('.modal.show')) return;
        e.preventDefault();
        if (filterInput) {
            filterInput.focus();
            filterInput.select();
        }
    });

    function refreshLocalizedContent() {
        var isZh = currentLang() === 'zh';
        var links = [];
        cards.forEach(function (card) {
            var desc = isZh
                ? (card.getAttribute('data-desc-zh') || card.getAttribute('data-desc-en'))
                : card.getAttribute('data-desc-en');
            var descEl = card.querySelector('.site-desc');
            if (descEl) descEl.textContent = desc;
            var link = card.querySelector('a.card');
            if (link) {
                link.setAttribute('data-original-title', desc);
                links.push(link);
            }
        });
        if (window.jQuery && jQuery.fn.tooltip && links.length) {
            var useTooltip = typeof isPC === 'function' ? isPC() : true;
            jQuery(links).tooltip('dispose');
            if (useTooltip) jQuery(links).tooltip({ trigger: 'hover' });
        }
    }

    document.addEventListener('languagechange', function () {
        refreshLocalizedContent();
        applyFilter();
    });

    applyFilter();
})();