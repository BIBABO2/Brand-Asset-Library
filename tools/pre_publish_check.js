'use strict';

/**
 * 发布前审核脚本：
 * 检查 data/brands.json 中的每个品牌是否都已在 Git 中追踪（或已暂存）
 * 对应的 reports/<slug>.html 与 data/search/<slug>.js，防止将未发布品牌写入线上索引。
 */

const fs = require('fs');
const { execSync } = require('child_process');

const tracked = new Set(
  execSync('git ls-files', { encoding: 'utf8' })
    .split(/\r?\n/)
    .filter(Boolean)
);
const staged = new Set(
  execSync('git diff --cached --name-only', { encoding: 'utf8' })
    .split(/\r?\n/)
    .filter(Boolean)
);
const inGit = new Set([...tracked, ...staged]);

const brandsData = JSON.parse(fs.readFileSync('data/brands.json', 'utf8'));
const missing = [];

for (const b of brandsData.brands) {
  const html = `reports/${b.slug}.html`;
  const search = `data/search/${b.slug}.js`;
  if (!inGit.has(html) || !inGit.has(search)) {
    missing.push({ slug: b.slug, html: inGit.has(html), search: inGit.has(search) });
  }
}

if (missing.length > 0) {
  console.error('✗ 发布审核未通过：以下品牌在全局索引中存在，但未纳入 Git 提交：');
  for (const m of missing) {
    console.error(`  - ${m.slug} (html: ${m.html}, search: ${m.search})`);
  }
  process.exit(1);
}

const libWin = {};
new Function('window', fs.readFileSync('data/library.js', 'utf8'))(libWin);
const libData = libWin.BAL_DATA || {};
if ((libData.brands || []).length !== brandsData.brands.length || (libData.stats && libData.stats.brands !== brandsData.brands.length)) {
  console.error(`✗ 发布审核未通过：data/library.js 品牌数 (${(libData.brands || []).length}) 或 stats.brands (${libData.stats && libData.stats.brands}) 与 data/brands.json (${brandsData.brands.length}) 不一致！`);
  process.exit(1);
}

console.log(`✓ 发布审核通过：${brandsData.brands.length} 个索引品牌均已纳入 Git 追踪，且 library.js 统计一致。`);
