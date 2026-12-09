# BRIDGES 官网

悉像 Insimedge 产品系列官网。页面展示 THE BRIDGES 十个产品：经纶 Tagent、若存 Hydro、兰台 Exedra、星枢 Base、循真 Revera、谱澈 Ionvelis、华胥 Descartes、白圭 Graham、辨章 Eusebius、溯微 Sequi。溯微管理样本、监管链及实验方案与记录，谱澈是生物医学数据计算分析平台，两者分别列出。

页面以一张可点击的关系图统一展示产品与联动：点击节点打开详情，详情包含职责、输入、产出、上下游关系与适用团队；页面另有共同基础说明与邮件联系入口。关系图中实线箭头表示代码中已有接口的流转，虚线箭头（`planned-edge`）表示规划中或尚未接通的衔接；2026-12-10 各产品在 `improve-2026-12` 分支补齐衔接后，循真到白圭、循真到若存、兰台到谱澈改为实线，目前没有虚线边；各衔接验证到什么程度（本机联调、自动测试、尚未上线）写在产品详情的流转说明里。这些文案对应各产品工作分支的状态，须与产品分支一同合并后再发布。`data.mjs` 中 `products` 与 `exchanges` 按 THE BRIDGES 字母顺序排列，`index.html` 的 `data-product` 为该顺序的下标。

## 开发与构建

```sh
npm install
npm run dev -- --host 127.0.0.1 --port 4173
npm run build
npm run preview
```

构建产物位于 `dist/`，不入库。`package-lock.json` 入库，部署时用 `npm ci` 按锁定版本安装。

主要文件：`index.html`、`bridges.css`、`app.js`、`public/brand/`、`public/brand-vi/`。旧版样式 `styles.css` 已删除。

## PM2 部署

```sh
cd /path/to/website
npm ci
npm run build
pm2 start ecosystem.config.js
```

`ecosystem.config.js` 以 `serve dist -l 3000` 提供静态文件，`cwd` 取配置文件所在目录（`__dirname`），因此可以从任意目录执行 `pm2 start`。

## 页面图片与品牌资料

关系图各节点使用 `public/brand/` 下的图片：

| 产品 | 图片 |
|---|---|
| Base 星枢 | `base-fresh.png` |
| Revera 循真 | `revera-rws.png` |
| Ionvelis 谱澈 | `ionvelis-mark-refined.svg` |
| Descartes 华胥 | `descartes-world.png` |
| Graham 白圭 | `graham-flow.png` |
| Eusebius 辨章 | `eusebius-flow.png` |
| Sequi 溯微 | `sequi-flow-v2.png` |
| Exedra 兰台 | `stoa-colonnade.png`（沿用原门户图稿，文件名未改） |
| Hydro 若存、Tagent 经纶 | 暂用通用标识 `bridges.svg`，待出专属图形 |

`public/brand/` 中其余 `*-concept.png`、`*-modern.png`、`*-structured.png` 等为历次图稿，页面不再引用；图稿总览见 `/brand-concepts.html`、`/brand-modern.html`、`/brand-structured.html`，Base 方案对照见 `/base-options.html`、`/base-modular.html`、`/base-fresh.html`。

品牌与 VI 手册在 `/brand-vi/index.html`，页脚有入口；手册页提供 `/brand-vi.zip`（素材包）与 `/brand-vi.pdf`（PDF 手册）下载，两者随 `public/` 入库。

品牌源文件保存在 `branding/`：

- `branding/bridges/`：产品标识 SVG、`build.py` 绘制脚本、`image-design/` 图稿与生成简报、`vi/` 手册源文件（`build_vi.py` 生成 `public/brand-vi/`）。说明见 [品牌资料](<branding/bridges/README.md>)。
- `branding/00 Logo`、`10 Brand book`、`20 Element_Download`：悉像公司标识、品牌手册 Sketch 源文件与元素包。

以下内容不入库（见 `.gitignore`）：各版本 VI 发布包 `branding/**/*.zip`（含 `archive/releases/`，当前 v1.7 包与 `public/brand-vi.zip` 内容对应）、第三方 Sketch 插件 `branding/30 Tools/`、第三方 Inter 字体 `branding/20 Element_Download/06. Typography/`（可从 Inter 官方获取）。

## Base 详情

Base 详情展示九个模块：契约、身份与认证、动作稽查与签名、交换、脱敏与隐私评估、数据合成、PSI、模型网关、术语与编码。2026-12-10 按星枢 1.10.0 的代码、测试文件和 `capabilities.json`、`docs/product/Base当前状态.md` 核对（未运行星枢测试）：九个模块均有代码与自动测试；契约、动作稽查与签名、模型网关三项标为“已实现”，其余六项标为“已实现”并注明尚待的验证（生产验收、真实联调、真实数据、跨机构、资料更新）。每个模块另有一行验证范围。华胥保留模型驱动的世界生成，Base 数据合成为数据驱动；关系图展示公共能力与带真值验证的双向衔接。

## 内容数据、版本与固定链接

- 产品、星枢模块、产品间流转和内容版本都在 `data.mjs`，`app.js` 只负责显示。
- 每个产品有 `scope`（验证范围）：能力在什么数据和环境下验证过。产品详情和 `products.json` 都显示它。
- 每个产品的固定链接是 `/#product-<英文名小写>`，如 `/#product-revera`；打开详情时地址栏同步更新。
- 内容版本写在 `data.mjs` 的 `meta`（`version`、`released`、`basis`），页面“资料与版本”一节和每个产品详情底部显示。公开内容有实质变化时递增版本并更新发布日期。
- `npm run data` 由 `data.mjs` 生成 `public/products.json`（当前版本）和 `public/releases/<版本>.json`（该版本存档）。版本发布后，它的存档文件不再改动；新内容用新版本号。
- 页面列出的公开资料（`meta.materials`）都须有标题、链接、版本和发布日期。`docs/product-overview/` 下 2026-10-08 的《产品与协作说明》按七个产品写成，已与现状不符，不在页面上公开。

## 检查

```bash
npm run check           # 数据一致性、页面与数据的对应、站内链接、产品数据文件是否最新
npm run check:external  # 另外检查外部链接（需要联网）
npm run verify          # check + 构建 + 构建产物检查；提交前运行
```

`npm run check` 检查的内容：

- `products` 与 `exchanges` 数量一致、必填项齐全、名称不重复、首字母依次为 THEBRIDGES；
- 流转说明里“甲 → 乙”的两端都是已有产品，并且同一条流转在两端产品的条目里都写了；
- `index.html` 每个 `data-product` 下标指向的产品与按钮上的名称一致，十个产品都出现在关系图里，“N 个产品”的数字与数据一致；
- 每个产品的图片存在；
- `index.html` 与 `public/` 下各页面的站内链接和锚点都能找到；
- `public/products.json` 与当前版本的存档和 `data.mjs` 一致。

GitHub Actions（`.github/workflows/ci.yml`）在推送到 main 和拉取请求时运行同样的检查与构建，不做部署。

## 验证

2026-10-04：Vite 构建通过；Playwright 验证各产品详情打开与 Escape 关闭、移动导航展开与关闭、390 px 布局无水平溢出、产品图片加载成功、控制台无错误。截图为本机归档，不入库。

2026-12-10：十个产品上线后，Vite 构建通过；Playwright 在 1440、900、390 px 下验证 23 个节点均能打开对应产品详情、无水平溢出、图片加载成功、控制台无错误。

2026-12-10（改进分支）：`npm run verify` 通过；Playwright 在 1440、900、390 px 下逐个点击 23 个节点均能打开详情，无水平溢出，控制台无错误；`/#product-base` 可直接打开星枢详情。此前 390 px 下有 11 个节点的中心被相邻箭头压住、点不开，已让连线不接收点击。

正文字号：主要正文 16–18 px，流转说明 14–15 px，产品名称 22 px；手机使用同样的阅读下限并调整布局。

## 文档

文档导航见[产品文档目录](<docs/README.md>)。产品介绍见[产品与协作说明](<docs/product-overview/2026-10-08/BRIDGES产品与协作说明.md>)，对应 PDF 位于 `docs/product-overview/pdf/`。
