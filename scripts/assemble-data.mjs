// 将 scripts/data/*.mjs 中的分类/站点定义汇编为 assets/js/sites-data.js
// 用法: node scripts/assemble-data.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const oldMap = JSON.parse(fs.readFileSync(path.join(root, 'scripts/_old_sites.json'), 'utf8'));
const dataDir = path.join(root, 'scripts/data');
const partFiles = fs.readdirSync(dataDir).filter(f => f.endsWith('.mjs')).sort();

const PALETTE = [
  ['#5B8CFF', '#2456E6'], ['#22C1DC', '#0E8FBA'], ['#8B5CF6', '#5B21B6'],
  ['#F59E0B', '#D97706'], ['#10B981', '#047857'], ['#EC4899', '#BE185D'],
  ['#EF4444', '#B91C1C'], ['#6366F1', '#3730A3'], ['#14B8A6', '#0F766E'],
  ['#F97316', '#C2410C'], ['#0EA5E9', '#0369A1'], ['#A855F7', '#7E22CE']
];

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

function slugFromUrl(url) {
  const host = new URL(url).hostname.replace(/^www\./, '');
  const parts = host.split('.');
  let labels = parts.slice(0, -1);
  if (labels.length > 3) labels = labels.slice(-3);
  return labels.join('-').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function writeMonogram(slug, label) {
  const dir = path.join(root, 'assets/images/logos/generated');
  fs.mkdirSync(dir, { recursive: true });
  const [c1, c2] = PALETTE[hash(slug) % PALETTE.length];
  const text = (label || slug.replace(/[^a-z0-9]/gi, '').slice(0, 2) || '?').toUpperCase();
  const fs2 = text.length > 1 ? 25 : 32;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="${text}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/>
  </linearGradient></defs>
  <rect width="64" height="64" rx="15" fill="url(#g)"/>
  <text x="32" y="33.5" text-anchor="middle" dominant-baseline="central" fill="#FFFFFF"
    font-family="-apple-system,'Segoe UI',Arial,sans-serif" font-size="${fs2}" font-weight="700">${text}</text>
</svg>
`;
  fs.writeFileSync(path.join(dir, slug + '.svg'), svg, 'utf8');
  return 'assets/images/logos/generated/' + slug + '.svg';
}

const usedSlugs = new Set();
const seenUrls = new Map();
const usedKeys = new Set();
const categories = [];
const problems = [];

for (const file of partFiles) {
  const mod = await import(pathToFileURL(path.join(dataDir, file)).href);
  const cats = mod.default;
  for (const cat of cats) {
    const outSites = [];
    for (const raw of cat.sites) {
      let base;
      if (typeof raw === 'string') {
        base = oldMap[raw] ? { ...oldMap[raw] } : null;
        if (!base) { problems.push(`未找到旧站点: ${raw}`); continue; }
      } else if (Array.isArray(raw)) {
        const [oldName, ov = {}] = raw;
        base = oldMap[oldName] ? { ...oldMap[oldName], ...ov } : null;
        if (!base) { problems.push(`未找到旧站点: ${oldName}`); continue; }
      } else {
        base = { ...raw };
      }

      const url = base.url;
      let slug = base.slug || slugFromUrl(url);
      if (usedSlugs.has(slug)) {
        let i = 2;
        while (usedSlugs.has(slug + '-' + i)) i++;
        problems.push(`slug 冲突: ${slug} -> ${slug}-${i} (${base.name})`);
        slug += '-' + i;
      }
      usedSlugs.add(slug);

      const normUrl = url.replace(/\/+$/, '');
      if (seenUrls.has(normUrl)) {
        problems.push(`重复 URL: ${base.name} 与 ${seenUrls.get(normUrl)} -> ${url}`);
      } else {
        seenUrls.set(normUrl, base.name);
      }

      let icon = base.icon || '';
      if (icon && !fs.existsSync(path.join(root, icon))) {
        icon = '';
      }
      if (!icon) {
        icon = writeMonogram(slug, base.label || (base.name ? base.name.replace(/[^A-Za-z0-9]/g, '') : ''));
      } else if (base.mono) {
        icon = writeMonogram(slug, base.label || base.name);
      }

      if (base.key) usedKeys.add(base.key);
      const entry = {
        slug,
        name: base.name,
        ...(base.key ? { key: base.key } : {}),
        desc: base.desc,
        descZh: base.descZh || base.desc,
        url,
        icon,
        alt: base.alt || base.name,
        tags: Array.isArray(base.tags) ? base.tags : [],
        pricing: base.pricing || 'free',
        updated: base.updated || '2026-12'
      };
      outSites.push(entry);
    }
    categories.push({ slug: cat.slug, key: cat.key, name: cat.name, icon: cat.icon, sites: outSites });
  }
}

// 清理本脚本生成但未被引用的 monogram 图标
const genDir = path.join(root, 'assets/images/logos/generated');
if (fs.existsSync(genDir)) {
  const referenced = new Set();
  categories.forEach(c => c.sites.forEach(s => referenced.add(path.basename(s.icon))));
  for (const f of fs.readdirSync(genDir)) {
    if (!referenced.has(f)) fs.unlinkSync(path.join(genDir, f));
  }
}

const q = (s) => JSON.stringify(s);
const lines = [];
lines.push('/*');
lines.push(' * 站点数据（唯一数据源）：修改后运行 `node scripts/build.mjs` 重新生成页面');
lines.push(' * 分类: slug(锚点/URL), key(i18n 键), name(中文名), icon, sites[]');
lines.push(' * 站点: slug, name, key?(i18n 名称键), desc(英文), descZh(中文), url, icon, alt, tags[], pricing(free|freemium|paid), updated');
lines.push(' * 图标缺失或 mono:true 时自动生成 generated/<slug>.svg 字母图标');
lines.push(' */');
lines.push('window.SITES_DATA = {');
lines.push('  updated: "2026-12",');
lines.push('  categories: [');
categories.forEach((cat, ci) => {
  lines.push('    {');
  lines.push(`      slug: ${q(cat.slug)},`);
  lines.push(`      key: ${q(cat.key)},`);
  lines.push(`      name: ${q(cat.name)},`);
  lines.push(`      icon: ${q(cat.icon)},`);
  lines.push('      sites: [');
  cat.sites.forEach((s, si) => {
    const parts = [
      `slug: ${q(s.slug)}`,
      `name: ${q(s.name)}`,
      ...(s.key ? [`key: ${q(s.key)}`] : []),
      `desc: ${q(s.desc)}`,
      `descZh: ${q(s.descZh)}`,
      `url: ${q(s.url)}`,
      `icon: ${q(s.icon)}`,
      `alt: ${q(s.alt)}`,
      `tags: ${q(s.tags)}`,
      `pricing: ${q(s.pricing)}`,
      `updated: ${q(s.updated)}`
    ];
    lines.push(`        { ${parts.join(', ')} }${si < cat.sites.length - 1 ? ',' : ''}`);
  });
  lines.push('      ]');
  lines.push(`    }${ci < categories.length - 1 ? ',' : ''}`);
});
lines.push('  ]');
lines.push('};');
lines.push('');

fs.writeFileSync(path.join(root, 'assets/js/sites-data.js'), lines.join('\n'), 'utf8');

let total = 0;
console.log('分类数:', categories.length);
categories.forEach(c => { total += c.sites.length; console.log(`  ${c.slug} (${c.key}): ${c.sites.length}`); });
console.log('站点总数:', total);
console.log('使用的旧 i18n key:', usedKeys.size);
if (problems.length) {
  console.log('\n需要关注 (' + problems.length + '):');
  problems.forEach(p => console.log('  -', p));
}