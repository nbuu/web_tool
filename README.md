# Web Navigator — 精选全球好站与在线工具导航

[English Doc](./Readme-en.md)

面向全球用户的静态网址导航：人工精选 10 大分类、259 个优质站点 + 1000+ 本地运行的在线工具（`html-tools/`）。中英双语独立静态页面、无框架、无需登录（赞助广告位清晰标注）。

在线预览：https://web.gitapp.cn/ （中文：https://web.gitapp.cn/zh/）

## 功能特点

- **零依赖前端**：纯 HTML + CSS + 原生 JS，不再使用 jQuery / Bootstrap / FontAwesome
- **双语静态页面**：英文在根路径，中文在 `/zh/`，带 `hreflang` 与自动语言跳转
- **SEO 友好**：首页、分类页、站点详情页全部预渲染，含 JSON-LD、`sitemap.xml`、`llms.txt`
- **站内筛选**：多关键词过滤（`/` 聚焦，`Enter` 打开首个结果，URL 同步 `?q=`）
- **多引擎搜索**：Google / Bing / DuckDuckGo / GitHub … 中文版含百度、知乎、B 站等
- **快捷访问**：固定站点 + 最近访问（仅保存在 `localStorage`）
- **书签导入**：导入浏览器导出的 HTML 书签文件，本地保存
- **自定义布局**：拖拽顺序（上移/下移）、隐藏分类，本地保存
- **命令面板**：`Ctrl / Cmd + K` 搜索站点、搜索网页、执行操作
- **PWA / 离线**：`manifest.webmanifest` + Service Worker 缓存应用外壳
- **深浅主题**：跟随系统或手动切换，无闪烁

## 本地预览

```bash
git clone https://github.com/geeeeeeeek/web_tool.git
cd web_tool
python -m http.server 8000
# 或 npx http-server -p 8000
```

访问 `http://localhost:8000/`（中文：`http://localhost:8000/zh/`）。

## 开发与构建

数据与页面分离，两步生成：

```bash
# 1. 根据 scripts/data/*.mjs 生成数据文件 assets/js/sites-data.js 与字母图标
node scripts/assemble-data.mjs

# 2. 生成全部静态页面与 SEO 文件（首页、zh/、分类页、站点详情页、sitemap、llms.txt、sw.js 等）
node scripts/build.mjs
```

### 修改站点数据

数据源位于 `scripts/data/` 下的三个文件，按任务域拆分：

- `01-ai-dev-design.mjs`：AI 工具、开发工具、设计与创意
- `02-assets-productivity-learning.mjs`：素材与灵感、效率办公、学习与参考
- `03-bio-media-community-utilities.mjs`：生物信息、影音娱乐、社区与资讯、生活与常用

站点条目字段：

```js
{
  slug: 'chat-openai',            // 可选，默认由域名推导
  name: 'ChatGPT',                // 英文名
  key: 'site_xxx',                // 可选：中文名取自 assets/js/i18n.js
  desc: 'English description.',
  descZh: '中文描述。',
  url: 'https://chat.openai.com/',
  icon: 'assets/images/logos/chatgpt.png', // 缺失时自动生成字母图标
  alt: 'ChatGPT',
  tags: ['ai', 'chatbot'],        // 用于筛选、相关推荐
  pricing: 'freemium',            // free | freemium | paid
  updated: '2026-12'
}
```

分类定义包含 `slug`（URL/锚点）、`key`（i18n 键）、`icon`（内置线性图标名）、`sites`。新增分类时需在 `assets/js/i18n.js` 中补充 `cat_<name>`（分类名）与 `catdesc_<name>`（分类介绍）的中英文文案。

`scripts/_old_sites.json` 保存旧版站点清单，供数据文件以 `'旧站点名'` 或 `['旧站点名', { 覆盖字段 }]` 形式复用，请勿删除。

### 页面与脚本

| 路径 | 说明 |
| --- | --- |
| `index.html` / `zh/index.html` | 中英文首页（构建生成） |
| `category/<slug>/`、`site/<slug>/` | 英文分类页、站点详情页（构建生成） |
| `zh/category/<slug>/`、`zh/site/<slug>/` | 中文分类页、站点详情页（构建生成） |
| `assets/css/app.css` | 首页设计系统（CSS 变量、浅/深色主题） |
| `assets/css/pages.css` | 静态分类页/详情页样式 |
| `assets/js/app.js` | 首页全部交互（原生 JS） |
| `assets/js/pages.js` | 静态页辅助（主题、语言记忆） |
| `assets/js/i18n.js` | 中英文文案唯一数据源（注入页面，非运行时切换） |
| `scripts/build.mjs` | 静态站点生成器 |
| `scripts/lib/html.mjs`、`scripts/lib/pages.mjs` | 模板与图标 |
| `html-tools/` | WebUtils 纯前端工具子站（独立维护） |
| `404.html` | 404 页 |
| `resources.html` | 旧网盘页（已 `noindex`，不在导航与 sitemap 中） |

## 部署

所有产物均为静态文件，任意静态托管均可直接部署，构建命令留空即可：

- **Cloudflare Workers / Pages**：`wrangler.jsonc` 已配置；`.assetsignore` 会排除 `.git`、`scripts`、`node_modules`、README 等
- **GitHub Pages**：启用 Pages 并选择根目录
- **Vercel / Netlify / Nginx**：发布目录为仓库根目录；Nginx 可用 `try_files $uri $uri/ /index.html;`，并设置 `error_page 404 /404.html;`

`scripts/build.mjs` 中的 `ORIGIN` 为站点正式域名（当前 `https://web.gitapp.cn`），更换域名时修改该常量后重新构建即可更新 canonical、hreflang、sitemap 与 llms.txt。

## 反馈与贡献

- 提交站点 / 反馈失效链接：通过页脚的 GitHub Issue 链接
- 欢迎 Issue 与 Pull Request

## 技术栈

- HTML5 + CSS3（CSS 变量、`color-mix`、响应式网格）
- 原生 JavaScript（无框架、无构建依赖）
- Node.js 静态生成脚本（仅开发时使用）

## 许可证

MIT License