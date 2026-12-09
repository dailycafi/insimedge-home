// 由 data.mjs 生成供外部引用的产品数据：public/products.json（当前版本）与 public/releases/<版本>.json（该版本存档）。
// 用法：node scripts/build-data.mjs        写文件
//       node scripts/build-data.mjs --check 只比对，不一致时以非零状态退出
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { meta, products, baseModules, exchanges } from '../data.mjs';

export function publicData() {
  return {
    version: meta.version,
    released: meta.released,
    basis: meta.basis,
    note: '“scope”说明能力在什么数据和环境下验证过；标为未建成、规划或尚未接通的内容不属于已有能力。',
    products: products.map((p, i) => ({
      id: p.id, name: p.name, name_zh: p.zh, role: p.role, status: p.status ?? null,
      url: `/#product-${p.id}`, summary: p.intro, features: p.features, scope: p.scope, audience: p.audience,
      input: exchanges[i].input, output: exchanges[i].output, relations: exchanges[i].links,
    })),
    base_modules: baseModules.map(([name, description, status, scope]) => ({ name, description, status, scope })),
    materials: meta.materials,
  };
}

const targets = ['public/products.json', `public/releases/${meta.version}.json`];
const text = JSON.stringify(publicData(), null, 2) + '\n';

if (process.argv[1]?.endsWith('build-data.mjs')) {
  if (process.argv.includes('--check')) {
    const stale = targets.filter(file => !existsSync(file) || readFileSync(file, 'utf8') !== text);
    if (stale.length) { console.error(`与 data.mjs 不一致，请运行 npm run data：${stale.join('、')}`); process.exit(1); }
    console.log(`产品数据文件与 data.mjs 一致（版本 ${meta.version}）`);
  } else {
    mkdirSync('public/releases', { recursive: true });
    for (const file of targets) writeFileSync(file, text);
    console.log(`已写入 ${targets.join('、')}`);
  }
}
