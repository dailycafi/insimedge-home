# BRIDGES 官网

悉像 Insimedge 产品系列官网。页面展示 THE BRIDGES 十个产品：经纶 Tagent、若存 Hydro、兰台 Exedra、星枢 Base、循真 Revera、谱澈 Ionvelis、华胥 Descartes、白圭 Graham、辨章 Eusebius、溯微 Sequi。溯微管理样本、监管链及实验方案与记录，谱澈是生物医学数据计算分析平台，两者分别列出。

页面以一张可点击的关系图统一展示产品与联动：点击节点打开详情，详情包含职责、输入、产出、上下游关系与适用团队；页面另有共同基础说明与邮件联系入口。关系图中实线箭头表示代码中已有接口的流转，虚线箭头（`planned-edge`）表示规划中或尚未接通的衔接；2026-12-10 按代码核对后，循真到白圭、循真到若存、兰台到谱澈为虚线。兰台按 0.2.0 的已建与未建范围说明，白圭按第一版的完成情况说明。`app.js` 中 `products` 与 `exchanges` 按 THE BRIDGES 字母顺序排列，`index.html` 的 `data-product` 为该顺序的下标。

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

Base 详情展示九个模块：契约、身份与认证、动作稽查与签名、交换、脱敏与隐私评估、数据合成、PSI、模型网关、术语与编码。五项已有基础，四项新增规划；状态来自产品方案，尚未开展代码成熟度核查。华胥保留模型驱动的世界生成，Base 数据合成为数据驱动；关系图展示公共能力与带真值验证的双向衔接。

## 验证

2026-10-04：Vite 构建通过；Playwright 验证各产品详情打开与 Escape 关闭、移动导航展开与关闭、390 px 布局无水平溢出、产品图片加载成功、控制台无错误。截图为本机归档，不入库。

2026-12-10：十个产品上线后，Vite 构建通过；Playwright 在 1440、900、390 px 下验证 23 个节点均能打开对应产品详情、无水平溢出、图片加载成功、控制台无错误。

正文字号：主要正文 16–18 px，流转说明 14–15 px，产品名称 22 px；手机使用同样的阅读下限并调整布局。

## 文档

文档导航见[产品文档目录](<docs/README.md>)。产品介绍见[产品与协作说明](<docs/product-overview/2026-10-08/BRIDGES产品与协作说明.md>)，对应 PDF 位于 `docs/product-overview/pdf/`。
