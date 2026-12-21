// Web Navigator static site generator
// Usage: node scripts/build.mjs   (run `node scripts/assemble-data.mjs` first if data changed)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { ORIGIN, REPO, esc, icon, monthToDate, ENGINES, head, header, footer, leaderboardAd, sidebarAd, nativeAd } from './lib/html.mjs';
import { categoryPage, sitePage } from './lib/pages.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUILD_DATE = new Date().toISOString().slice(0, 10);

function loadGlobals() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/js/sites-data.js'), 'utf8'), ctx);
  const ctx2 = { module: { exports: {} } };
  const src = fs.readFileSync(path.join(ROOT, 'assets/js/i18n.js'), 'utf8');
  vm.runInNewContext(src + '\nthis.__i18n = i18nData;', ctx2);
  const i18n = ctx2.__i18n || ctx2.module.exports;
  return { data: ctx.window.SITES_DATA, i18n };
}

const { data, i18n } = loadGlobals();
const updated = data.updated || '2026-12';
const TOTAL = data.categories.reduce((n, c) => n + c.sites.length, 0);

const siteName = (s, lang) => (s.key && i18n[lang][s.key]) || s.name;
const siteDesc = (s, lang) => (lang === 'zh' ? (s.descZh || s.desc || '') : (s.desc || ''));
const catName = (c, lang) => i18n[lang][c.key] || c.name;
const catDesc = (c, lang) => i18n[lang]['catdesc_' + c.key.replace(/^cat_/, '')] || '';

const allSites = [];
data.categories.forEach(c => c.sites.forEach(s => allSites.push({ ...s, catSlug: c.slug })));

function relatedSites(site, catSlug) {
  const tags = new Set(site.tags || []);
  return allSites
    .filter(s => s.slug !== site.slug && s.catSlug !== catSlug)
    .map(s => ({ s, score: (s.tags || []).filter(t => tags.has(t)).length }))
    .filter(x => x.score >= 2)
    .sort((a, b) => b.score - a.score || a.s.name.localeCompare(b.s.name))
    .slice(0, 6).map(x => x.s);
}

function write(rel, content) {
  const full = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}

/* ======================= Contexts ======================= */
function makeCtx(lang) {
  const T = i18n[lang];
  const zh = lang === 'zh';
  const prefix = zh ? '../../../' : '../../';
  const home = '../../';
  // Root-based paths so the same helpers work on both category and site pages of a language
  const catHref = zh ? (slug) => `${prefix}zh/category/${slug}/` : (slug) => `${prefix}category/${slug}/`;
  const siteHref = zh ? (slug) => `${prefix}zh/site/${slug}/` : (slug) => `${prefix}site/${slug}/`;
  const catPath = zh ? (slug) => `/zh/category/${slug}/` : (slug) => `/category/${slug}/`;
  const siteUrl = zh ? (slug) => `${ORIGIN}/zh/site/${slug}/` : (slug) => `${ORIGIN}/site/${slug}/`;
  return {
    lang, T, prefix, home,
    origin: ORIGIN,
    updated,
    altLang: zh ? 'en' : 'zh',
    altHref: zh ? '../../../' : '../../zh/',
    altHome: zh ? '../../../' : '../../zh/',
    catHref, siteHref, catPath, siteUrl,
    altSiteHref: (slug) => (zh ? `../../../site/${slug}/` : `../../zh/site/${slug}/`),
    altCatHref: (slug) => (zh ? `../../../category/${slug}/` : `../../zh/category/${slug}/`),
    catName: (c) => catName(c, lang),
    catDesc: (c) => catDesc(c, lang),
    siteName: (s) => siteName(s, lang),
    siteDesc: (s) => siteDesc(s, lang),
    allCats: data.categories
  };
}
const CTX = { en: makeCtx('en'), zh: makeCtx('zh') };

/* ======================= Home pages ======================= */
function pricingBadge(s, T) {
  const p = s.pricing || 'free';
  const k = p === 'paid' ? 'pricing_paid' : p === 'freemium' ? 'pricing_freemium' : 'pricing_free';
  return `<span class="badge badge-${p}">${esc(T[k])}</span>`;
}

function searchAttr(s, cname) {
  let host = '';
  try { host = new URL(s.url).hostname.replace(/^www\./, ''); } catch (e) {}
  return [s.name, s.desc, s.descZh, (s.tags || []).join(' '), cname, host]
    .join(' ').toLowerCase().replace(/"/g, '&quot;');
}

function homeCard(s, c, lang, prefix, siteHref) {
  const T = i18n[lang];
  const name = siteName(s, lang);
  const desc = siteDesc(s, lang);
  return `<article class="site-card" data-slug="${s.slug}" data-cat="${c.slug}" data-search="${searchAttr(s, catName(c, lang))}">
  <a class="site-main" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" data-visit-slug="${s.slug}">
    <span class="site-logo"><img src="${prefix}${s.icon}" alt="${esc(s.alt || name)}" loading="lazy" width="42" height="42"></span>
    <div class="site-body">
      <h3 class="site-name">${esc(name)}</h3>
      <span class="site-desc">${esc(desc)}</span>
    </div>
  </a>
  <div class="site-foot">
    <span class="site-meta">${pricingBadge(s, T)}</span>
    <a class="site-details" href="${siteHref(s.slug)}" aria-label="${esc(name)} — ${esc(T.card_details)}">${esc(T.card_details)}</a>
  </div>
  <button type="button" class="pin-btn" data-slug="${s.slug}" aria-pressed="false" aria-label="${esc(T.card_pin)}" title="${esc(T.card_pin)}">${icon('pin')}</button>
</article>`;
}

function buildHome(lang) {
  const zh = lang === 'zh';
  const T = i18n[lang];
  const prefix = zh ? '../' : './';
  const homeHref = './';
  const altHref = zh ? '../' : './zh/';
  const altLang = zh ? 'en' : 'zh';
  const pageBase = './';
  const catHref = (slug) => `${pageBase}category/${slug}/`;
  const siteHref = (slug) => `${pageBase}site/${slug}/`;
  const engines = ENGINES[lang].map(e => ({ ...e, ph: T[e.key] }));
  const defaultEngine = zh ? 'baidu' : 'google';
  const dataSearch = (c) => c.sites.map(s => searchAttr(s, catName(c, lang))).join(' ');

  const navLinks = data.categories.map(c =>
    `<a class="cat-link" href="#cat-${c.slug}" data-cat="${c.slug}">${icon(c.icon)}<span>${esc(catName(c, lang))}</span><i class="count">${c.sites.length}</i></a>`
  ).join('\n');
  const chips = data.categories.map(c =>
    `<a href="#cat-${c.slug}" data-cat="${c.slug}">${esc(catName(c, lang))}</a>`
  ).join('\n');
  const sections = data.categories.map(c => `<section class="cat-section" id="cat-${c.slug}" data-cat="${c.slug}">
  <div class="cat-head">
    <span class="cat-icon">${icon(c.icon)}</span>
    <h2>${esc(catName(c, lang))}</h2>
    <span class="cat-count">${esc(T.page_site_count.replace('{n}', String(c.sites.length)))}</span>
    <a class="cat-more" href="${catHref(c.slug)}">${esc(T.page_directory)} ${icon('chevronRight')}</a>
  </div>
  <div class="site-grid">
${c.sites.map(s => homeCard(s, c, lang, prefix, siteHref)).join('\n')}
  </div>
</section>`).join('\n');

  const engineChips = engines.map(e =>
    `<button type="button" class="engine-chip" role="radio" data-engine="${e.id}" aria-checked="${e.id === defaultEngine ? 'true' : 'false'}">${esc(e.name)}</button>`
  ).join('');

  const pageCfg = {
    lang, prefix, home: homeHref, altHref, altLang,
    defaultEngine,
    engines: engines.map(e => ({ id: e.id, name: e.name, url: e.url, ph: e.ph })),
    categories: data.categories.map(c => ({ slug: c.slug, name: catName(c, lang), icon: c.icon })),
    countTpl: T.filter_count,
    countOneTpl: T.filter_count_one,
    ui: T
  };

  const eyebrow = zh ? '少一点噪音，多一点好用' : 'The web, minus the noise';
  const title = zh
    ? `Web Navigator - 精选全球好站与在线工具导航`
    : `Web Navigator — Curated websites & online tools for the world`;
  const description = zh
    ? 'Web Navigator 人工精选 259 个全球优质网站与 1000+ 本地运行的在线工具：AI、开发、设计、生物信息、学习、影音与生活常用，无需登录，赞助广告位清晰标注。'
    : 'Web Navigator: 259 hand-picked websites and 1,000+ local-first online tools — AI, dev, design, bioinformatics, learning, media. No login required.';

  let redirectScript = '';
  if (!zh) {
    redirectScript = `<script>(function(){try{var l=localStorage.getItem('wn_lang');var z=l?l==='zh':/^zh/i.test(navigator.language||'');if(z){var t=location.protocol==='file:'?'./zh/index.html':'./zh/';location.replace(t+location.search+location.hash);}}catch(e){}})();</script>`;
  } else {
    redirectScript = `<script>(function(){try{if(localStorage.getItem('wn_lang')==='en'){var t=location.protocol==='file:'?'../index.html':'../';location.replace(t+location.search+location.hash);}}catch(e){}})();</script>`;
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORIGIN + '/#organization',
        name: 'Web Navigator',
        url: ORIGIN + '/',
        logo: { '@type': 'ImageObject', url: ORIGIN + '/assets/images/icon-512.png', width: 512, height: 512 },
        sameAs: [REPO]
      },
      {
        '@type': 'WebSite',
        '@id': ORIGIN + (zh ? '/zh/#website' : '/#website'),
        name: 'Web Navigator',
        url: ORIGIN + (zh ? '/zh/' : '/'),
        inLanguage: zh ? 'zh-CN' : 'en',
        description,
        publisher: { '@id': ORIGIN + '/#organization' },
        potentialAction: {
          '@type': 'SearchAction',
          target: { '@type': 'EntryPoint', urlTemplate: ORIGIN + (zh ? '/zh/?q={search_term_string}' : '/?q={search_term_string}') },
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@type': 'ItemList',
        name: T.nav_directory,
        numberOfItems: data.categories.length,
        itemListElement: data.categories.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: catName(c, lang),
          url: ORIGIN + (zh ? `/zh/category/${c.slug}/` : `/category/${c.slug}/`)
        }))
      }
    ]
  };

  const headScript = redirectScript;
  return `<!doctype html>
<html lang="${zh ? 'zh-CN' : 'en'}" data-theme="light">
<head>
${head({
    lang, title, desc: description,
    canonical: ORIGIN + (zh ? '/zh/' : '/'),
    altEn: '/',
    altZh: '/zh/',
    prefix, jsonLd, headScript
  })}
<script src="${prefix}assets/js/i18n.js" defer></script>
<script src="${prefix}assets/js/app.js" defer></script>
</head>
<body>
${header({ lang, prefix, home: homeHref, altHref, altLang, T, active: 'directory' })}

<section class="hero">
  <div class="container hero-inner">
    <p class="hero-eyebrow"><i></i>${esc(eyebrow)}</p>
    <h1 class="hero-title">${esc(T.hero_title)}</h1>
    <p class="hero-sub">${esc(T.hero_subtitle)}</p>
    <div class="search-box">
      <div class="search-engines" role="radiogroup" aria-label="${esc(T.search_engine_label)}">
        ${engineChips}
      </div>
      <form class="search-field" id="searchForm" role="search" autocomplete="off">
        ${icon('search')}
        <label class="sr-only" for="searchInput">${esc(T.search_submit)}</label>
        <input id="searchInput" name="q" type="search" placeholder="${esc(engines.find(e => e.id === defaultEngine).ph)}" enterkeyhint="search">
        <button class="search-submit" type="submit">${esc(T.search_submit)}</button>
      </form>
    </div>
    <ul class="hero-stats">
      <li>${icon('compass')}<span>${esc(T.hero_stat_sites.replace('{n}', String(TOTAL)))}</span></li>
      <li>${icon('tools')}<span>${esc(T.hero_stat_tools)}</span></li>
      <li>${icon('shield')}<span>${esc(T.hero_stat_privacy)}</span></li>
    </ul>
  </div>
</section>

<nav class="mobile-cats" aria-label="${esc(T.categories)}">
  ${chips}
</nav>

<div class="container layout">
  <aside class="sidebar">
    <div class="sidebar-card">
      <div class="sidebar-title">${esc(T.categories)}</div>
      <nav class="cat-nav" aria-label="${esc(T.categories)}">
${navLinks}
      </nav>
      <div class="sidebar-foot">
        <button type="button" class="customize-open">${icon('sliders')}${esc(T.customize)}</button>
      </div>
    </div>
    ${sidebarAd()}
  </aside>

  <main class="content-main" id="directory">
    <div class="toolbar">
      <div class="filter-wrap">
        ${icon('search')}
        <label class="sr-only" for="filterInput">${esc(T.filter_placeholder)}</label>
        <input id="filterInput" type="search" placeholder="${esc(T.filter_placeholder)}" autocomplete="off" spellcheck="false">
        <button type="button" class="filter-clear" id="filterClear" hidden aria-label="${esc(T.clear_filters)}">×</button>
      </div>
      <span class="filter-count" id="filterCount" aria-live="polite">${esc(T.filter_count.replace('{n}', String(TOTAL)))}</span>
      <button type="button" class="ghost-btn" id="copyLinkBtn">${icon('copy')}<span class="copy-label">${esc(T.copy_link)}</span></button>
    </div>

    ${leaderboardAd()}

    <section class="quick" id="quickAccess" hidden aria-label="${esc(T.quick_access)}">
      <div class="quick-row" id="quickPinsRow" hidden>
        <span class="quick-label">${esc(T.quick_pinned)}</span>
        <div class="quick-items" id="quickPins"></div>
      </div>
      <div class="quick-row" id="quickRecentRow" hidden>
        <span class="quick-label">${esc(T.quick_recent)} <button type="button" id="clearRecent">${esc(T.quick_clear_recent)}</button></span>
        <div class="quick-items" id="quickRecent"></div>
      </div>
    </section>

    <section class="bookmarks" id="bookmarksSection" hidden aria-label="${esc(T.bookmarks_title)}">
      <div class="bookmarks-head">
        <h2>${esc(T.bookmarks_title)}</h2>
        <button type="button" class="ghost-btn bookmark-import-btn">${icon('upload')}${esc(T.bookmarks_import)}</button>
        <button type="button" class="ghost-btn" id="bookmarkClear">${esc(T.bookmarks_clear)}</button>
      </div>
      <p class="bookmarks-desc">${esc(T.bookmarks_desc)} · ${esc(T.bookmarks_import_hint)}</p>
      <div class="bookmarks-list" id="bookmarkList"></div>
      <input type="file" id="bookmarkFile" accept=".html,.htm,text/html" hidden>
    </section>

    <div class="empty-state" id="emptyState" hidden>
      <strong>${esc(T.empty)}</strong>
      <span>${esc(T.empty_hint)}</span>
      <button type="button" id="clearFilters">${esc(T.clear_filters)}</button>
    </div>

${sections}
    ${nativeAd()}
  </main>
</div>

${footer({ lang, prefix, altHref, altLang, T, updated })}

<div class="palette" id="palette" hidden role="dialog" aria-modal="true" aria-label="${esc(T.palette_open)}">
  <div class="palette-box">
    <div class="palette-input-wrap">
      ${icon('search')}
      <input class="palette-input" id="paletteInput" type="text" placeholder="${esc(T.palette_placeholder)}" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="paletteResults">
    </div>
    <div class="palette-results" id="paletteResults" role="listbox"></div>
    <div class="palette-foot"><span>${esc(T.palette_hint)}</span><span>Esc</span></div>
  </div>
</div>

<div class="modal" id="customizeModal" hidden role="dialog" aria-modal="true" aria-labelledby="customizeTitle">
  <div class="modal-box">
    <div class="modal-head">
      <h2 id="customizeTitle">${esc(T.customize_title)}</h2>
      <button type="button" class="modal-close customize-close" aria-label="Close">×</button>
    </div>
    <p class="modal-desc">${esc(T.customize_desc)}</p>
    <div class="custom-list"></div>
    <div class="modal-foot">
      <button type="button" class="btn-ghost customize-reset">${esc(T.customize_reset)}</button>
      <button type="button" class="btn-primary customize-close">${esc(T.customize_done)}</button>
    </div>
  </div>
</div>

<div class="toast" id="toast" role="status" aria-live="polite"></div>

<script>window.PAGE = ${JSON.stringify(pageCfg)};</script>
</body>
</html>
`;
}

/* ======================= Emit ======================= */
write('index.html', buildHome('en'));
write('zh/index.html', buildHome('zh'));

let pageCount = 0;
for (const lang of ['en', 'zh']) {
  const ec = CTX[lang];
  const base = lang === 'zh' ? 'zh/' : '';
  for (const cat of data.categories) {
    write(`${base}category/${cat.slug}/index.html`, categoryPage(cat, ec));
    pageCount++;
    for (const site of cat.sites) {
      const others = cat.sites.filter(s => s.slug !== site.slug);
      const shared = new Set(site.tags || []);
      const alts = others
        .map((s, i) => ({ s, i, score: (s.tags || []).filter(t => shared.has(t)).length }))
        .sort((a, b) => b.score - a.score || a.i - b.i)
        .slice(0, 6).map(x => x.s);
      const rel = relatedSites(site, cat.slug);
      write(`${base}site/${site.slug}/index.html`, sitePage(site, cat, ec, rel, alts));
      pageCount++;
    }
  }
}
console.log(`Home pages: 2, category pages: ${data.categories.length * 2}, site pages: ${allSites.length * 2}`);

/* ======================= sitemap.xml ======================= */
{
  const urls = [];
  const add = (loc, priority, changefreq = 'weekly', lastmod = BUILD_DATE) => { const u = { loc, priority, changefreq, lastmod, hreflang: [] }; urls.push(u); return u; };
  const homeLastmod = monthToDate(data.updated, BUILD_DATE);
  const home = add(ORIGIN + '/', '1.0', 'daily', homeLastmod);
  const zhHome = add(ORIGIN + '/zh/', '0.9', 'daily', homeLastmod);
  home.hreflang = [['en', home.loc], ['zh-CN', zhHome.loc], ['x-default', home.loc]];
  zhHome.hreflang = home.hreflang;
  for (const cat of data.categories) {
    const catLastmod = monthToDate(cat.sites.reduce((m, s) => (s.updated && s.updated > m ? s.updated : m), data.updated || ''), BUILD_DATE);
    const en = add(`${ORIGIN}/category/${cat.slug}/`, '0.8', 'weekly', catLastmod);
    const zh = add(`${ORIGIN}/zh/category/${cat.slug}/`, '0.7', 'weekly', catLastmod);
    en.hreflang = [['en', en.loc], ['zh-CN', zh.loc], ['x-default', en.loc]];
    zh.hreflang = en.hreflang;
    for (const s of cat.sites) {
      const lastmod = monthToDate(s.updated || data.updated, BUILD_DATE);
      const enSite = add(`${ORIGIN}/site/${s.slug}/`, '0.6', 'monthly', lastmod);
      const zhSite = add(`${ORIGIN}/zh/site/${s.slug}/`, '0.5', 'monthly', lastmod);
      enSite.hreflang = [['en', enSite.loc], ['zh-CN', zhSite.loc], ['x-default', enSite.loc]];
      zhSite.hreflang = enSite.hreflang;
    }
  }
  const tools = add(ORIGIN + '/html-tools/', '0.8', 'weekly');
  tools.hreflang = [['zh-CN', tools.loc]];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
${u.hreflang.map(([h, href]) => `    <xhtml:link rel="alternate" hreflang="${h}" href="${href}"/>`).join('\n')}
  </url>`).join('\n')}
</urlset>
`;
  write('sitemap.xml', xml);
}

/* ======================= llms.txt ======================= */
{
  const lines = [];
  lines.push('# Web Navigator');
  lines.push('');
  lines.push('> Hand-picked directory of quality websites plus 1,000+ local-first online tools. Bilingual (English / 简体中文), static, no login. Sponsored slots are clearly labeled. Curated by a bioinformatics researcher.');
  lines.push('');
  lines.push(`Canonical: ${ORIGIN}/`);
  lines.push(`Chinese: ${ORIGIN}/zh/`);
  lines.push(`Tools: ${ORIGIN}/html-tools/`);
  lines.push(`Source: ${REPO}`);
  lines.push('');
  lines.push('## Categories');
  lines.push('');
  for (const c of data.categories) {
    lines.push(`- [${catName(c, 'en')}](${ORIGIN}/category/${c.slug}/): ${catDesc(c, 'en')} (${c.sites.length} sites)`);
  }
  lines.push('');
  lines.push('## 中文分类');
  lines.push('');
  for (const c of data.categories) {
    lines.push(`- [${catName(c, 'zh')}](${ORIGIN}/zh/category/${c.slug}/): ${catDesc(c, 'zh')}（${c.sites.length} 个站点）`);
  }
  lines.push('');
  lines.push('## Representative sites');
  lines.push('');
  for (const c of data.categories) {
    const picks = c.sites.slice(0, 5).map(s => `[${siteName(s, 'en')}](${ORIGIN}/site/${s.slug}/)`).join(', ');
    lines.push(`- ${catName(c, 'en')}: ${picks}`);
  }
  lines.push('');
  lines.push('## Key pages');
  lines.push('');
  lines.push(`- [Online tools collection](${ORIGIN}/html-tools/): 1,000+ browser-side utilities (encoders, converters, calculators, developer helpers) that work offline.`);
  lines.push(`- [Submit a site](${REPO}/issues/new): public GitHub issue form.`);
  lines.push(`- [Sitemap](${ORIGIN}/sitemap.xml)`);
  lines.push('');
  write('llms.txt', lines.join('\n'));
}

/* ======================= robots.txt ======================= */
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\nSitemap: ${ORIGIN}/html-tools/sitemap.xml\n`);

/* ======================= manifest.webmanifest ======================= */
write('manifest.webmanifest', JSON.stringify({
  name: 'Web Navigator',
  short_name: 'Web Navigator',
  description: 'Curated websites and 1,000+ local-first online tools. No login required.',
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: '#F4F6FA',
  theme_color: '#3B6CF6',
  icons: [
    { src: 'assets/images/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'assets/images/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'assets/images/favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
    { src: 'assets/images/logo-mark.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }
  ]
}, null, 2) + '\n');

/* ======================= sw.js ======================= */
write('sw.js', `/* Web Navigator service worker — app shell + runtime cache */
const VERSION = 'wn-v5';
const SHELL = [
  './',
  './zh/',
  './assets/css/app.css',
  './assets/js/app.js',
  './assets/js/pages.js',
  './assets/js/i18n.js',
  './assets/images/favicon.svg',
  './assets/images/logo-mark.svg',
  './assets/images/og-cover-en.png',
  './assets/images/og-cover-zh.png',
  './manifest.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) =>
      Promise.all(SHELL.map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => {})))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((cache) => cache.put(req, copy)).catch(() => {});
        return res;
      }).catch(() =>
        caches.match(req).then((hit) => hit || caches.match('./'))
      )
    );
    return;
  }

  // Stale-while-revalidate: serve cached assets instantly, refresh them in the background
  event.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
`);
console.log('Wrote: index.html, zh/, category/site pages, sitemap.xml, llms.txt, robots.txt, manifest.webmanifest, sw.js');