# Web Navigator — Curated websites & online tools for the world

[中文文档](./README.md)

A static, bilingual web directory: 10 curated categories, 259 hand-picked sites and 1,000+ local-first online tools (`html-tools/`). No framework, no login required; sponsored slots are clearly labeled.

Live: https://web.gitapp.cn/ (Chinese: https://web.gitapp.cn/zh/)

## Features

- **Zero-dependency frontend**: plain HTML, CSS and vanilla JS — no jQuery, Bootstrap or FontAwesome
- **Bilingual static pages**: English at the root, Chinese under `/zh/`, with `hreflang` and automatic language redirect
- **SEO ready**: pre-rendered home, category and site pages with JSON-LD, `sitemap.xml` and `llms.txt`
- **Instant filtering**: multi-keyword filter (`/` to focus, `Enter` opens the first match, synced to `?q=`)
- **Multi-engine search**: Google, Bing, DuckDuckGo, GitHub and more; Chinese version adds Baidu, Zhihu, Bilibili…
- **Quick access**: pinned sites and recently visited, stored in `localStorage` only
- **Bookmark import**: import a browser HTML bookmarks export, kept on-device
- **Custom layout**: reorder or hide categories, saved locally
- **Command palette**: `Ctrl / Cmd + K` to jump to a site, search the web or run actions
- **PWA / offline**: `manifest.webmanifest` + Service Worker app-shell cache
- **Light & dark themes**: follows system or manual toggle, no flash

## Local preview

```bash
git clone https://github.com/geeeeeeeek/web_tool.git
cd web_tool
python -m http.server 8000
# or npx http-server -p 8000
```

Open `http://localhost:8000/` (Chinese: `http://localhost:8000/zh/`).

## Development & build

Data is separated from pages; two steps generate everything:

```bash
# 1. Compile scripts/data/*.mjs into assets/js/sites-data.js (plus monogram icons)
node scripts/assemble-data.mjs

# 2. Generate all static pages and SEO files (home, zh/, category & site pages, sitemap, llms.txt, sw.js…)
node scripts/build.mjs
```

### Editing site data

Sources live in `scripts/data/`, split by task domain:

- `01-ai-dev-design.mjs`: AI tools, developer tools, design & creative
- `02-assets-productivity-learning.mjs`: assets & inspiration, productivity, learning & reference
- `03-bio-media-community-utilities.mjs`: bioinformatics, media, communities, utilities

Site entry fields:

```js
{
  slug: 'chat-openai',            // optional; derived from the domain by default
  name: 'ChatGPT',                // English display name
  key: 'site_xxx',                // optional: Chinese name from assets/js/i18n.js
  desc: 'English description.',
  descZh: '中文描述。',
  url: 'https://chat.openai.com/',
  icon: 'assets/images/logos/chatgpt.png', // monogram is generated if missing
  alt: 'ChatGPT',
  tags: ['ai', 'chatbot'],        // used for filtering and related sites
  pricing: 'freemium',            // free | freemium | paid
  updated: '2026-12'
}
```

Each category defines `slug` (URL/anchor), `key` (i18n key), `icon` (built-in line icon name) and `sites`. When adding a category, add both `cat_<name>` (name) and `catdesc_<name>` (intro) to `assets/js/i18n.js` in English and Chinese.

`scripts/_old_sites.json` keeps the legacy site list so data files can reference entries as `'Old name'` or `['Old name', { overrides }]`; do not delete it.

### Pages & scripts

| Path | Purpose |
| --- | --- |
| `index.html` / `zh/index.html` | English / Chinese home (generated) |
| `category/<slug>/`, `site/<slug>/` | English category & site detail pages (generated) |
| `zh/category/<slug>/`, `zh/site/<slug>/` | Chinese category & site detail pages (generated) |
| `assets/css/app.css` | Home design system (tokens, light/dark themes) |
| `assets/css/pages.css` | Static category / detail page styles |
| `assets/js/app.js` | All home interactions (vanilla JS) |
| `assets/js/pages.js` | Static page helper (theme, language memory) |
| `assets/js/i18n.js` | Single source of EN/ZH copy (injected at build time) |
| `scripts/build.mjs` | Static site generator |
| `scripts/lib/html.mjs`, `scripts/lib/pages.mjs` | Templates and icons |
| `html-tools/` | WebUtils local-first tools sub-site (maintained separately) |
| `404.html` | 404 page |
| `resources.html` | Legacy cloud-drive page (`noindex`, unlinked, not in sitemap) |

## Deployment

Everything is static — deploy the repository root with an empty build command on any host:

- **Cloudflare Workers / Pages**: `wrangler.jsonc` is configured; `.assetsignore` excludes `.git`, `scripts`, `node_modules`, READMEs, etc.
- **GitHub Pages**: enable Pages on the root directory
- **Vercel / Netlify / Nginx**: publish the repository root; for Nginx use `try_files $uri $uri/ /index.html;` and `error_page 404 /404.html;`

`ORIGIN` in `scripts/build.mjs` is the production domain (`https://web.gitapp.cn`). Change it and rebuild to update canonical URLs, hreflang, the sitemap and `llms.txt`.

## Contributing

- Submit a site or report a broken link via the GitHub Issue links in the footer
- Issues and Pull Requests are welcome

## Tech stack

- HTML5 + CSS3 (CSS variables, `color-mix`, responsive grid)
- Vanilla JavaScript (no framework, no runtime dependencies)
- Node.js static generation scripts (development only)

## License

MIT License