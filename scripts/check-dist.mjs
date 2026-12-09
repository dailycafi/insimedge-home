// 构建产物检查：dist 里的首页引用的脚本、样式与图片都在，公开资料都被带上。
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { meta } from '../data.mjs';

const problems = [];
if (!existsSync('dist/index.html')) problems.push('没有 dist/index.html，先运行 npm run build');
else {
  const html = readFileSync('dist/index.html', 'utf8');
  for (const [, url] of html.matchAll(/\b(?:href|src)="(\/[^"#?]+)"/g)) {
    if (!existsSync(join('dist', decodeURIComponent(url)))) problems.push(`dist/index.html 引用的文件不在构建产物里：${url}`);
  }
  if (!/<script[^>]+src="\/assets\//.test(html)) problems.push('dist/index.html 里没有打包后的脚本');
}
for (const m of meta.materials) {
  if (m.url.startsWith('/') && !existsSync(join('dist', m.url.split('#')[0]))) problems.push(`公开资料没有进入构建产物：${m.url}`);
}
if (problems.length) { for (const p of problems) console.error(` - ${p}`); process.exit(1); }
console.log('构建产物检查通过');
