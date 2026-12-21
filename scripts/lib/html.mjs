// Shared HTML partials for scripts/build.mjs
export const ORIGIN = 'https://tool25.com';
export const REPO = 'https://github.com/geeeeeeeek/web_tool';

export function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

const S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
export const ICONS = {
  sparkles: `<svg viewBox="0 0 24 24" ${S}><path d="M12 3l1.8 4.6L18.4 9.4l-4.6 1.8L12 15.8l-1.8-4.6L5.6 9.4l4.6-1.8z"/><path d="M19 15l.9 2.1 2.1.9-2.1.9L19 21l-.9-2.1-2.1-.9 2.1-.9z"/></svg>`,
  code: `<svg viewBox="0 0 24 24" ${S}><path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/></svg>`,
  palette: `<svg viewBox="0 0 24 24" ${S}><path d="M12 3a9 9 0 1 0 0 18c1.3 0 2.2-.9 2.2-2 0-.6-.2-1-.5-1.4-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4-4-7.5-9-7.5z"/><circle cx="7.5" cy="11.5" r="1" fill="currentColor" stroke="none"/><circle cx="10.5" cy="7.5" r="1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  image: `<svg viewBox="0 0 24 24" ${S}><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5.5-5.5 4 4L16 14l4 4"/></svg>`,
  briefcase: `<svg viewBox="0 0 24 24" ${S}><rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg>`,
  book: `<svg viewBox="0 0 24 24" ${S}><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>`,
  dna: `<svg viewBox="0 0 24 24" ${S}><path d="M7 3c0 5 10 6 10 11s0 5 0 7M17 3c0 5-10 6-10 11v7M8 6h8M8 18h8M9.5 9.5h5M9.5 14.5h5"/></svg>`,
  play: `<svg viewBox="0 0 24 24" ${S}><circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z" fill="currentColor"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" ${S}><path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/><path d="M8 11h8M8 15h5"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" ${S}><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" ${S}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" ${S}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" ${S}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" ${S}><path d="M12 17v5M9 3h6l-1 6 3 3v2H7v-2l3-3z"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" ${S}><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" ${S}><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24" ${S}><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`,
  external: `<svg viewBox="0 0 24 24" ${S}><path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/></svg>`,
  command: `<svg viewBox="0 0 24 24" ${S}><path d="M9 6V5a2 2 0 1 0-2 2h10a2 2 0 1 0-2-2v2M9 18v1a2 2 0 1 1-2-2h10a2 2 0 1 1-2 2v-1M9 6v12M15 6v12"/></svg>`,
  sliders: `<svg viewBox="0 0 24 24" ${S}><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>`,
  upload: `<svg viewBox="0 0 24 24" ${S}><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" ${S}><path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>`,
  tools: `<svg viewBox="0 0 24 24" ${S}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-2.4 2.6-2.6z"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" ${S}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg>`,
  chevronRight: `<svg viewBox="0 0 24 24" ${S}><path d="m9 6 6 6-6 6"/></svg>`
};

export function icon(name, attrs = '') {
  const svg = ICONS[name] || ICONS.compass;
  return attrs ? svg.replace('<svg ', `<svg ${attrs} `) : svg;
}

export const ENGINES = {
  en: [
    { id: 'google', name: 'Google', url: 'https://www.google.com/search?q=', key: 'eng_google' },
    { id: 'bing', name: 'Bing', url: 'https://www.bing.com/search?q=', key: 'eng_bing' },
    { id: 'duckduckgo', name: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=', key: 'eng_duckduckgo' },
    { id: 'brave', name: 'Brave', url: 'https://search.brave.com/search?q=', key: 'eng_brave' },
    { id: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/results?search_query=', key: 'eng_youtube' },
    { id: 'github', name: 'GitHub', url: 'https://github.com/search?q=', key: 'eng_github' },
    { id: 'wikipedia', name: 'Wikipedia', url: 'https://en.wikipedia.org/w/index.php?search=', key: 'eng_wikipedia' },
    { id: 'reddit', name: 'Reddit', url: 'https://www.reddit.com/search/?q=', key: 'eng_reddit' },
    { id: 'stackoverflow', name: 'Stack Overflow', url: 'https://stackoverflow.com/search?q=', key: 'eng_stackoverflow' },
    { id: 'amazon', name: 'Amazon', url: 'https://www.amazon.com/s?k=', key: 'eng_amazon' }
  ],
  zh: [
    { id: 'baidu', name: '百度', url: 'https://www.baidu.com/s?wd=', key: 'eng_baidu' },
    { id: 'bing', name: 'Bing', url: 'https://www.bing.com/search?q=', key: 'eng_bing' },
    { id: 'google', name: 'Google', url: 'https://www.google.com/search?q=', key: 'eng_google' },
    { id: 'zhihu', name: '知乎', url: 'https://www.zhihu.com/search?q=', key: 'eng_zhihu' },
    { id: 'bilibili', name: 'Bilibili', url: 'https://search.bilibili.com/all?keyword=', key: 'eng_bilibili' },
    { id: 'weibo', name: '微博', url: 'https://s.weibo.com/weibo?q=', key: 'eng_weibo' },
    { id: 'github', name: 'GitHub', url: 'https://github.com/search?q=', key: 'eng_github' },
    { id: 'douban', name: '豆瓣', url: 'https://www.douban.com/search?q=', key: 'eng_douban' },
    { id: 'taobao', name: '淘宝', url: 'https://s.taobao.com/search?q=', key: 'eng_taobao' },
    { id: 'jd', name: '京东', url: 'https://search.jd.com/Search?keyword=', key: 'eng_jd' }
  ]
};

// Inline theme bootstrap (runs before CSS paint); identical on every page.
export const THEME_BOOT = `(function(){try{var t=localStorage.getItem('wn_theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

// "YYYY-MM" -> "YYYY-MM-01"; used for sitemap lastmod / schema dateModified
export function monthToDate(ym, fallback = '') {
  return /^\d{4}-\d{2}$/.test(ym || '') ? `${ym}-01` : fallback;
}

// Truncate to a max length at a word boundary where possible (CJK has no spaces)
export function truncate(text, max = 158) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const at = cut.lastIndexOf(' ');
  return (at > max * 0.6 ? cut.slice(0, at) : cut).replace(/[\s,.;:，。；：、-]+$/, '') + '…';
}

export function head(opts) {
  const {
    lang, title, desc, canonical, altEn, altZh, prefix,
    jsonLd = null, headScript = '', pagesCss = false, noindex = false, ogImage = null
  } = opts;
  const zh = lang === 'zh';
  const enUrl = ORIGIN + (altEn || '/');
  const zhUrl = ORIGIN + (altZh || '/zh/');
  const css = `${prefix}assets/css/app.css`;
  const pages = `${prefix}assets/css/pages.css`;
  const ogImg = ogImage || `${ORIGIN}/assets/images/og-cover-${zh ? 'zh' : 'en'}.png`;
  const ogImgAlt = zh
    ? 'Web Navigator — 精选全球好站与在线工具导航'
    : 'Web Navigator — curated websites and online tools';
  const parts = [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    noindex
      ? '<meta name="robots" content="noindex, nofollow">'
      : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">',
    `<link rel="canonical" href="${esc(canonical)}">`,
    `<link rel="alternate" hreflang="en" href="${esc(enUrl)}">`,
    `<link rel="alternate" hreflang="zh-CN" href="${esc(zhUrl)}">`,
    `<link rel="alternate" hreflang="x-default" href="${esc(enUrl)}">`,
    `<link rel="icon" type="image/svg+xml" href="${prefix}assets/images/favicon.svg">`,
    `<link rel="apple-touch-icon" sizes="180x180" href="${prefix}assets/images/apple-touch-icon.png">`,
    `<link rel="manifest" href="${prefix}manifest.webmanifest">`,
    '<meta name="theme-color" content="#3B6CF6">',
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Web Navigator">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${esc(canonical)}">`,
    `<meta property="og:locale" content="${zh ? 'zh_CN' : 'en_US'}">`,
    `<meta property="og:locale:alternate" content="${zh ? 'en_US' : 'zh_CN'}">`,
    `<meta property="og:image" content="${esc(ogImg)}">`,
    `<meta property="og:image:type" content="image/png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(ogImgAlt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(desc)}">`,
    `<meta name="twitter:image" content="${esc(ogImg)}">`,
    `<meta name="twitter:image:alt" content="${esc(ogImgAlt)}">`,
    `<link rel="stylesheet" href="${css}">`,
    pagesCss ? `<link rel="stylesheet" href="${pages}">` : '',
    `<script>${THEME_BOOT}</script>`,
    headScript,
    jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''
  ];
  return parts.filter(Boolean).join('\n');
}

export function brandLogo(prefix, home = prefix) {
  return `<a class="brand" href="${home}" aria-label="Web Navigator">
        <img class="brand-mark" src="${prefix}assets/images/logo-mark.svg" alt="" width="32" height="32">
        <span class="brand-name">Web<span>Navigator</span></span>
      </a>`;
}

export function header({ lang, prefix, home, altHref, altLang, T, active = '' }) {
  const homeHref = home || prefix;
  return `<a class="skip-link" href="#directory">${esc(T.skip_to_directory)}</a>
<header class="site-header" id="siteHeader">
  <div class="container header-inner">
    ${brandLogo(prefix, homeHref)}
    <nav class="main-nav" aria-label="Main">
      <a class="nav-link${active === 'directory' ? ' active' : ''}" href="${homeHref}#directory">${esc(T.nav_directory)}</a>
      <a class="nav-link" href="${prefix}html-tools/">${esc(T.nav_tools)}</a>
    </nav>
    <div class="header-actions">
      <button type="button" class="icon-btn" id="paletteBtn" aria-label="${esc(T.palette_open || 'Open')}">
        ${icon('search')}<span class="kbd-hint">Ctrl K</span>
      </button>
      <button type="button" class="icon-btn" id="themeBtn" aria-label="${esc(T.theme_toggle)}" aria-pressed="false">
        <span class="theme-moon">${icon('moon')}</span><span class="theme-sun">${icon('sun')}</span>
      </button>
      <a class="lang-link" href="${altHref}" data-set-lang="${altLang}" hreflang="${altLang === 'zh' ? 'zh-CN' : 'en'}" lang="${altLang === 'zh' ? 'zh-CN' : 'en'}">${esc(T.lang_switch)}</a>
    </div>
  </div>
</header>`;
}

/* ---------------- Ads ---------------- */
const AD_NET = 'https://bauval.org/22/';
const AD_KEYS = {
  leaderboard: { key: '07f9e307e2dc42533d99aff6b426da58', w: 728, h: 90 },
  mobileBanner: { key: 'f1e75704252527905313483d939a544b', w: 320, h: 50 },
  rect: { key: '4bd13ce7b46ca2d03fd065b60f3cb1f4', w: 300, h: 250 },
  sidebar: { key: '70553100254b1992c8923f08918c02c0', w: 160, h: 300 }
};
const atTag = (key, w, h) => `atOptions = {"key":"${key}","format":"iframe","height":${h},"width":${w},"params":{}};`;

// 728x90 on desktop, 320x50 on mobile; only the matching size is injected.
export function leaderboardAd() {
  const d = AD_KEYS.leaderboard, m = AD_KEYS.mobileBanner;
  return `<div class="ad-slot ad-slot--leaderboard" aria-label="Advertisement">
<script>
(function(){
  var isMobile = window.matchMedia('(max-width: 720px)').matches;
  var k = isMobile ? '${m.key}' : '${d.key}', w = isMobile ? ${m.w} : ${d.w}, h = isMobile ? ${m.h} : ${d.h};
  document.write('<scr'+'ipt>atOptions = {"key":"' + k + '","format":"iframe","height":' + h + ',"width":' + w + ',"params":{}};<\\/scr'+'ipt><scr'+'ipt data-cfasync="false" src="${AD_NET}' + k + '"><\\/scr'+'ipt>');
})();
</script>
</div>`;
}

export function rectAd() {
  const a = AD_KEYS.rect;
  return `<div class="ad-slot ad-slot--rect" aria-label="Advertisement">
<script>${atTag(a.key, a.w, a.h)}</script>
<script data-cfasync="false" src="${AD_NET}${a.key}"></script>
</div>`;
}

export function sidebarAd() {
  const a = AD_KEYS.sidebar;
  return `<div class="ad-slot ad-slot--sidebar" aria-label="Advertisement">
<script>
(function(){
  if (!window.matchMedia('(min-width: 1025px) and (min-height: 920px)').matches) return;
  document.write('<scr'+'ipt>${atTag(a.key, a.w, a.h)}<\\/scr'+'ipt><scr'+'ipt data-cfasync="false" src="${AD_NET}${a.key}"><\\/scr'+'ipt>');
})();
</script>
</div>`;
}

export function nativeAd() {
  return `<div class="ad-slot ad-slot--native" aria-label="Advertisement">
<script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/d6e430823544b963be3c73ffd5fb6cbd"></script>
<div id="container-d6e430823544b963be3c73ffd5fb6cbd"></div>
</div>`;
}

export function footer({ lang, prefix, altHref, altLang, T, updated }) {
  const submitUrl = `${REPO}/issues/new?template=site-submission.yml&title=${encodeURIComponent('Site submission: ')}`;
  const reportUrl = `${REPO}/issues/new?title=${encodeURIComponent('Broken link report: ')}`;
  return `<footer class="site-footer">
  <div class="container footer-inner">
    <div class="footer-brand">
      <img src="${prefix}assets/images/logo-mark.svg" alt="" width="24" height="24">
      <span>${esc(T.footer_privacy)}</span>
    </div>
    <nav class="footer-links" aria-label="Footer">
      <span>${esc(T.footer_updated.replace('{date}', updated))}</span>
      <a href="${prefix}html-tools/">${esc(T.footer_tools)}</a>
      <a href="${submitUrl}" target="_blank" rel="noopener noreferrer">${esc(T.footer_submit)}</a>
      <a href="${reportUrl}" target="_blank" rel="noopener noreferrer">${esc(T.footer_report)}</a>
      <a href="${REPO}" target="_blank" rel="noopener noreferrer">${esc(T.footer_github)}</a>
      <a href="${altHref}" data-set-lang="${altLang}" hreflang="${altLang === 'zh' ? 'zh-CN' : 'en'}">${esc(T.lang_switch)}</a>
      <a class="footer-sponsored" href="https://araplhn.org/4/76d8cfe55e9fd394c2a3293c6d5eb4dc" target="_blank" rel="sponsored nofollow noopener noreferrer">${lang === 'zh' ? '赞助链接' : 'Sponsored'}</a>
    </nav>
  </div>
</footer>`;
}