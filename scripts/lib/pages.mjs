// Category & site detail page builders
import { head, header, footer, icon, esc, ORIGIN, leaderboardAd, rectAd, nativeAd } from './html.mjs';

function logoSrc(prefix, site) {
  return prefix + site.icon;
}

function pricingBadge(site, T) {
  const p = site.pricing || 'free';
  const key = p === 'paid' ? 'pricing_paid' : p === 'freemium' ? 'pricing_freemium' : 'pricing_free';
  return `<span class="badge badge-${p}">${esc(T[key])}</span>`;
}

function card(prefix, site, href, ec) {
  const name = ec.siteName(site);
  const desc = ec.siteDesc(site);
  return `<article class="site-card">
  <a class="site-main" href="${href}">
    <span class="site-logo"><img src="${logoSrc(prefix, site)}" alt="${esc(site.alt || name)}" loading="lazy" width="42" height="42"></span>
    <span class="site-body">
      <span class="site-name">${esc(name)}</span>
      <span class="site-desc">${esc(desc)}</span>
      <span class="site-meta">${pricingBadge(site, ec.T)}</span>
    </span>
  </a>
</article>`;
}

function altCard(prefix, site, href, ec) {
  const name = ec.siteName(site);
  const desc = ec.siteDesc(site);
  return `<a class="alt-card" href="${href}">
  <img src="${logoSrc(prefix, site)}" alt="" loading="lazy" width="34" height="34">
  <span class="alt-card-body">
    <span class="alt-card-name">${esc(name)}</span>
    <span class="alt-card-desc">${esc(desc)}</span>
  </span>
</a>`;
}

function breadcrumb(items) {
  const li = items.map((it, i) => {
    const cur = i === items.length - 1;
    if (cur) return `<li aria-current="page">${esc(it.name)}</li>`;
    return `<li><a href="${it.href}">${esc(it.name)}</a></li>`;
  }).join('');
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${li}</ol></nav>`;
}

function shell({ headOpts, ec, active, body, canonicalPath, altPageHref }) {
  const { lang, T, home, altLang } = ec;
  const altHref = altPageHref || `${ec.prefix}${altLang === 'zh' ? 'zh/' : ''}`;
  return `<!doctype html>
<html lang="${lang === 'zh' ? 'zh-CN' : 'en'}" data-theme="light">
<head>
${head(headOpts)}
<script src="${ec.prefix}assets/js/pages.js" defer></script>
</head>
<body>
${header({ lang, prefix: ec.prefix, home, altHref, altLang, T, active })}
<main class="page-main" id="directory">
  <div class="page-shell">
${body}
  </div>
</main>
${footer({ lang, prefix: ec.prefix, altHref, altLang, T, updated: ec.updated })}
</body>
</html>
`;
}

export function categoryPage(cat, ec) {
  const { lang, T, prefix, origin, home, altHref, altLang } = ec;
  const catName = ec.catName(cat);
  const catDesc = ec.catDesc(cat);
  const sites = cat.sites;
  const canonicalPath = lang === 'zh' ? `/zh/category/${cat.slug}/` : `/category/${cat.slug}/`;
  const altPath = lang === 'zh' ? `/category/${cat.slug}/` : `/zh/category/${cat.slug}/`;
  const title = lang === 'zh'
    ? `${catName} - 精选${sites.length}个网站 | Web Navigator`
    : `${catName} — ${sites.length} curated sites | Web Navigator`;
  const desc = catDesc;

  const cards = sites.map(s => card(prefix, s, ec.siteHref(s.slug), ec)).join('\n');
  const chips = ec.allCats.map(c =>
    `<a class="cat-chip" href="${ec.catHref(c.slug)}">${icon(c.icon, 'width="15" height="15"')}${esc(ec.catName(c))}<i class="count">${c.sites.length}</i></a>`
  ).join('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: catName,
        description: catDesc,
        url: origin + canonicalPath,
        inLanguage: lang === 'zh' ? 'zh-CN' : 'en',
        isPartOf: { '@type': 'WebSite', name: 'Web Navigator', url: origin + '/' },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: sites.length,
          itemListElement: sites.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: ec.siteName(s),
            url: ec.siteUrl(s.slug)
          }))
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: T.page_home, item: origin + (lang === 'zh' ? '/zh/' : '/') },
          { '@type': 'ListItem', position: 2, name: catName, item: origin + canonicalPath }
        ]
      }
    ]
  };

  const body = `${breadcrumb([
    { name: T.page_home, href: home },
    { name: catName }
  ])}
  <div class="page-head">
    <span class="cat-icon">${icon(cat.icon)}</span>
    <div class="page-head-text">
      <h1>${esc(catName)}</h1>
      <p class="page-lead">${esc(catDesc)}</p>
      <div class="page-meta">
        <span class="badge badge-freemium">${esc(T.page_site_count.replace('{n}', String(sites.length)))}</span>
        <span class="badge">${esc(T.footer_updated.replace('{date}', ec.updated))}</span>
      </div>
    </div>
  </div>

  ${leaderboardAd()}

  <section class="page-section" aria-label="${esc(catName)}">
    <div class="site-grid">
${cards}
    </div>
  </section>

  ${nativeAd()}

  <section class="page-section">
    <div class="page-section-head">
      <h2>${esc(T.page_all_categories)}</h2>
      <a class="cat-more" href="${lang === 'zh' ? home : home}#directory">${esc(T.page_directory)} ${icon('chevronRight')}</a>
    </div>
    <div class="cat-chips">
${chips}
    </div>
  </section>`;

  return shell({
    headOpts: {
      lang, title, desc,
      canonical: origin + canonicalPath,
      altEn: lang === 'zh' ? altPath : canonicalPath,
      altZh: lang === 'zh' ? canonicalPath : altPath,
      prefix, pagesCss: true, jsonLd
    },
    ec, active: 'directory', body,
    altPageHref: ec.altCatHref(cat.slug)
  });
}

export function sitePage(site, cat, ec, related, alternatives) {
  const { lang, T, prefix, origin, home, altHref } = ec;
  const name = ec.siteName(site);
  const desc = ec.siteDesc(site);
  const catName = ec.catName(cat);
  const canonicalPath = lang === 'zh' ? `/zh/site/${site.slug}/` : `/site/${site.slug}/`;
  const altPath = lang === 'zh' ? `/site/${site.slug}/` : `/zh/site/${site.slug}/`;
  const title = lang === 'zh' ? `${name} - ${catName} | Web Navigator` : `${name} — ${catName} | Web Navigator`;
  const metaDesc = `${name}: ${desc}`.slice(0, 158);
  const pricing = site.pricing || 'free';
  const pricingLabel = T[pricing === 'paid' ? 'pricing_paid' : pricing === 'freemium' ? 'pricing_freemium' : 'pricing_free'];
  const tags = site.tags || [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: title,
        description: metaDesc,
        url: origin + canonicalPath,
        inLanguage: lang === 'zh' ? 'zh-CN' : 'en',
        isPartOf: { '@type': 'WebSite', name: 'Web Navigator', url: origin + '/' },
        about: { '@type': 'WebSite', name, url: site.url }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: T.page_home, item: origin + (lang === 'zh' ? '/zh/' : '/') },
          { '@type': 'ListItem', position: 2, name: catName, item: origin + ec.catPath(cat.slug) },
          { '@type': 'ListItem', position: 3, name, item: origin + canonicalPath }
        ]
      }
    ]
  };

  const altCards = alternatives.map(s =>
    altCard(prefix, s, ec.siteHref(s.slug), ec)
  ).join('\n');
  const relCards = related.map(s =>
    altCard(prefix, s, ec.siteHref(s.slug), ec)
  ).join('\n');

  const body = `${breadcrumb([
    { name: T.page_home, href: home },
    { name: catName, href: ec.catHref(cat.slug) },
    { name }
  ])}

  <div class="site-detail">
    <section class="detail-card">
      <div class="site-big">
        <span class="site-big-logo"><img src="${logoSrc(prefix, site)}" alt="${esc(site.alt || name)}" width="72" height="72"></span>
        <div class="site-big-body">
          <h1>${esc(name)}</h1>
          <p class="site-big-desc">${esc(desc)}</p>
          <div class="site-tags">
            <span class="badge badge-${pricing}">${esc(pricingLabel)}</span>
            ${tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}
          </div>
        </div>
      </div>
      <div class="site-actions">
        <a class="visit-btn" href="${esc(site.url)}" target="_blank" rel="noopener noreferrer">${esc(T.page_visit)} ${icon('external')}</a>
        <a class="back-link" href="${ec.catHref(cat.slug)}">${icon('arrowLeft', 'width="14" height="14"')}${esc(T.page_back_to_category.replace('{category}', catName))}</a>
      </div>
      <p class="visit-url">${esc(site.url)}</p>
    </section>

    <aside class="detail-card info-card">
      <h2>${esc(T.page_about_site)}</h2>
      <dl class="info-list">
        <dt>${esc(T.categories)}</dt><dd><a href="${ec.catHref(cat.slug)}">${esc(catName)}</a></dd>
        <dt>${lang === 'zh' ? '价格' : 'Pricing'}</dt><dd><span class="badge badge-${pricing}">${esc(pricingLabel)}</span></dd>
        <dt>${lang === 'zh' ? '更新' : 'Updated'}</dt><dd>${esc(site.updated || ec.updated)}</dd>
        <dt>${lang === 'zh' ? '网址' : 'Website'}</dt><dd><a href="${esc(site.url)}" target="_blank" rel="noopener noreferrer">${esc(site.url.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</a></dd>
        <dt>${esc(T.lang_switch === 'English' ? 'English' : '中文')}</dt><dd><a href="${ec.altSiteHref(site.slug)}" hreflang="${lang === 'zh' ? 'en' : 'zh-CN'}">${esc(T.page_lang_note)}</a></dd>
      </dl>
      ${rectAd()}
    </aside>
  </div>

  <section class="page-section">
    <div class="page-section-head">
      <span class="cat-icon">${icon(cat.icon)}</span>
      <h2>${esc(T.page_alternatives.replace('{category}', catName))}</h2>
      <span class="cat-count">${easCount(cat, ec)}</span>
      <a class="cat-more" href="${ec.catHref(cat.slug)}">${esc(T.page_directory)} ${icon('chevronRight')}</a>
    </div>
    <div class="alt-grid">
${altCards}
    </div>
    <p class="related-more"><a class="back-link" href="${ec.catHref(cat.slug)}">${esc(T.page_alternatives.replace('{category}', catName))} ${icon('arrowRight', 'width="14" height="14"')}</a></p>
  </section>
${related.length ? `
  <section class="page-section">
    <div class="page-section-head">
      <h2>${esc(T.page_related)}</h2>
    </div>
    <div class="alt-grid">
${relCards}
    </div>
  </section>` : ''}

  ${nativeAd()}`;

  return shell({
    headOpts: {
      lang, title, desc: metaDesc,
      canonical: origin + canonicalPath,
      altEn: lang === 'zh' ? altPath : canonicalPath,
      altZh: lang === 'zh' ? canonicalPath : altPath,
      prefix, pagesCss: true, jsonLd
    },
    ec, active: 'directory', body,
    altPageHref: ec.altSiteHref(site.slug)
  });
}

function easCount(cat, ec) {
  const tpl = ec.lang === 'zh' ? '{n} 个站点' : '{n} sites';
  return esc(tpl.replace('{n}', String(cat.sites.length)));
}