// 官网检查：数据一致性、页面与数据的对应、站内链接。不访问网络；加 --external 时另外检查外部链接。
// 用法：node scripts/check.mjs [--external]
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, normalize } from 'node:path';
import { meta, products, baseModules, exchanges } from '../data.mjs';

const problems = [];
const fail = message => problems.push(message);

// ---------- 一、数据 ----------
if (products.length !== exchanges.length) fail(`products 有 ${products.length} 项，exchanges 有 ${exchanges.length} 项，两者须一一对应`);
const required = ['id', 'letter', 'name', 'zh', 'role', 'intro', 'features', 'detail', 'audience', 'scope'];
const seen = { id: new Set(), name: new Set(), zh: new Set() };
products.forEach((p, i) => {
  for (const key of required) if (!p[key] || (Array.isArray(p[key]) && !p[key].length)) fail(`products[${i}]（${p.name ?? '?'}）缺 ${key}`);
  if (p.id !== String(p.name).toLowerCase()) fail(`${p.name} 的 id 应为 ${String(p.name).toLowerCase()}（固定链接用）`);
  for (const key of Object.keys(seen)) { if (seen[key].has(p[key])) fail(`产品的 ${key} 重复：${p[key]}`); seen[key].add(p[key]); }
});
exchanges.forEach((e, i) => {
  for (const key of ['input', 'output', 'links']) if (!e[key] || !e[key].length) fail(`exchanges[${i}]（${products[i]?.name}）缺 ${key}`);
});
const initials = products.map(p => p.letter).join('');
if (initials !== 'THEBRIDGES') fail(`产品首字母依次应为 THEBRIDGES，现为 ${initials}`);

// 流转说明里“甲 → 乙”的两端：须是已有产品；须写在这两个产品各自的条目里（兰台 → 谱澈 在兰台和谱澈下都要有）
const zhNames = new Map(products.map((p, i) => [p.zh, i]));
const aliases = new Map([['Base', '星枢'], ['各产品', null], ['其他产品', null]]);
const resolve = name => (aliases.has(name) ? aliases.get(name) : name);
const edges = new Map();  // "甲→乙" -> Set(出现在哪些产品的条目里)
exchanges.forEach((e, i) => (e.links ?? []).forEach(line => {
  const match = line.match(/^(\S+) → ([^：:]+)[：:]/);
  if (!match) return;  // 不带箭头的补充说明
  const [from, to] = [resolve(match[1].trim()), resolve(match[2].trim())];
  for (const end of [from, to]) if (end !== null && !zhNames.has(end)) fail(`${products[i].zh} 的流转说明提到不认识的产品“${end}”：${line}`);
  const mine = products[i].zh;
  if (from !== mine && to !== mine && from !== null && to !== null) fail(`${mine} 的条目里有一条与它无关的流转：${line}`);
  if (from && to && zhNames.has(from) && zhNames.has(to)) {
    const key = `${from} → ${to}`;
    if (!edges.has(key)) edges.set(key, new Set());
    edges.get(key).add(mine);
  }
}));
for (const [key, owners] of edges) {
  const [from, to] = key.split(' → ');
  for (const end of [from, to]) if (!owners.has(end)) fail(`流转“${key}”没有写在 ${end} 的条目里（两端产品的说明要一致）`);
}

if (baseModules.length !== 9) fail(`星枢模块应为 9 个，现为 ${baseModules.length} 个`);
baseModules.forEach(m => { if (m.length !== 4 || m.some(v => !v)) fail(`星枢模块“${m[0]}”须有名称、说明、状态、验证范围四项`); });

if (!/^\d{4}\.\d{2}(\.\d+)?$/.test(meta.version)) fail(`内容版本 ${meta.version} 应形如 2026.12 或 2026.12.1`);
if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.released) || Number.isNaN(Date.parse(meta.released))) fail(`发布日期 ${meta.released} 应形如 2026-12-10`);
for (const m of meta.materials) {
  if (!m.title || !m.url || !m.version || !/^\d{4}-\d{2}-\d{2}$/.test(m.released ?? '')) fail(`公开资料“${m.title ?? m.url}”须有标题、链接、版本和发布日期`);
}

// ---------- 二、页面与数据的对应 ----------
const html = readFileSync('index.html', 'utf8');
const nodes = [...html.matchAll(/<button([^>]*)data-product="(\d+)"[^>]*>([\s\S]*?)<\/button>/g)];
const shown = new Set();
for (const [, , index, inner] of nodes) {
  const p = products[Number(index)];
  if (!p) { fail(`index.html 有 data-product="${index}"，没有对应的产品`); continue; }
  shown.add(p.id);
  const label = inner.replace(/<small>.*?<\/small>/g, '').replace(/<[^>]+>/g, ' ');
  if (!label.includes(p.zh)) fail(`index.html 的 data-product="${index}" 指向${p.zh}，按钮上写的是“${label.replace(/\s+/g, ' ').trim()}”`);
}
for (const p of products) if (!shown.has(p.id)) fail(`${p.zh} ${p.name} 没有出现在关系图里`);
const counts = [...html.matchAll(/(\d+) 个产品/g)].map(m => Number(m[1]));
for (const n of counts) if (n !== products.length) fail(`index.html 写的是“${n} 个产品”，数据里有 ${products.length} 个`);
for (const id of ['product-dialog', 'detail-content', 'content-version', 'materials-list', 'navigation', 'year']) {
  if (!new RegExp(`id="${id}"`).test(html)) fail(`index.html 缺少 app.js 用到的 id="${id}"`);
}

// 产品图片：与 app.js 的 logoSource 同一规则
const app = readFileSync('app.js', 'utf8');
const logoRule = app.match(/const logoSource = (name => .*?);\n/);
if (!logoRule) fail('app.js 里找不到 logoSource');
else {
  const logoSource = new Function(`return ${logoRule[1]}`)();
  for (const p of products) if (!existsSync(join('public', logoSource(p.name)))) fail(`${p.zh} 的图片不存在：public${logoSource(p.name)}`);
}

// ---------- 三、站内链接 ----------
const walk = dir => readdirSync(dir).flatMap(name => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? walk(path) : [path];
});
const pages = ['index.html', ...walk('public').filter(f => f.endsWith('.html'))];
const external = new Map();
const localTarget = (page, url) => {
  const clean = decodeURIComponent(url.split('#')[0].split('?')[0]);
  if (!clean) return page;
  if (clean.startsWith('/')) return clean.slice(1);
  const base = page === 'index.html' ? '' : dirname(page).replace(/^public\/?/, '');
  return normalize(join(base, clean));
};
const resolveFile = target => {
  if (target === 'index.html' || target === '') return 'index.html';
  for (const candidate of [join('public', target), target, join('public', target, 'index.html')]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
};
for (const page of pages) {
  const text = readFileSync(page, 'utf8');
  const refs = [...text.matchAll(/\b(?:href|src)\s*=\s*"([^"]*)"/g)].map(m => m[1])
    .concat([...text.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)].map(m => m[1]));
  for (const url of refs) {
    if (!url || /^(mailto:|tel:|data:|javascript:)/.test(url) || url.includes('${')) continue;
    if (/^https?:\/\//.test(url)) { if (!external.has(url)) external.set(url, page); continue; }
    if (url.startsWith('//')) continue;
    const target = localTarget(page, url);
    const file = resolveFile(page === target ? page.replace(/^public\//, '') : target);
    if (!file) { fail(`${page} 的链接找不到文件：${url}`); continue; }
    const anchor = url.includes('#') ? url.split('#')[1] : '';
    if (anchor && file.endsWith('.html') && !/^product-[a-z]+$/.test(anchor)) {
      if (!new RegExp(`id="${anchor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(readFileSync(file, 'utf8'))) fail(`${page} 的链接 ${url} 指向不存在的位置 #${anchor}`);
    }
  }
}
// data.mjs 里的公开资料链接与固定链接
for (const m of meta.materials) {
  if (/^https?:/.test(m.url)) { external.set(m.url, 'data.mjs'); continue; }
  if (!resolveFile(localTarget('index.html', m.url))) fail(`公开资料“${m.title}”的链接找不到文件：${m.url}`);
}

if (process.argv.includes('--external')) {
  for (const [url, page] of external) {
    try {
      const response = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'link-check' } });
      if (response.status >= 400) fail(`${page} 的外部链接返回 ${response.status}：${url}`);
    } catch (error) { fail(`${page} 的外部链接打不开（${error.name}）：${url}`); }
  }
}

if (problems.length) {
  console.error(`发现 ${problems.length} 个问题：`);
  for (const p of problems) console.error(` - ${p}`);
  process.exit(1);
}
console.log(`检查通过：${products.length} 个产品、${edges.size} 条产品间流转、${nodes.length} 个图上节点、${pages.length} 个页面的站内链接${process.argv.includes('--external') ? `、${external.size} 个外部链接` : `（另有 ${external.size} 个外部链接未检查，加 --external 检查）`}`);
