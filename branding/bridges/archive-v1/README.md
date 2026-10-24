# BRIDGES 产品标识

打开 `index.html` 查看全套图形、颜色版本、应用图标和小尺寸效果。

## 现有资产核查

- Ionvelis：已有专属 SVG，来源 `ionvelis/frontend/public/brand/ionvelis-mark.svg`。
- Revera：已有专属 SVG，来源 `tervia/web/public/brand/tervia-mark.svg`。保留原图形，以现产品名整理文件名。
- Descartes：现有界面使用 Activity 图标，favicon 为绿色心电线；本目录新增 D 与坐标图形。
- Graham：方案阶段，产品目录未发现专属 logo；本目录新增 G 与研判折线。
- Eusebius：核对界面使用字母 E；本目录新增 E 与时间节点。核对抽取与编年统一使用辨章产品标识。
- Sequi：前端品牌目录使用悉像公司图形；本目录新增连续 S 路径与追溯节点。

核查日期：2026-10-04。核查范围为本机产品目录与品牌目录，排除依赖、编译产物和真实病历数据。

## 文件

每个产品包含四个 SVG：

- `*-mark.svg`：透明背景彩色图形。
- `*-mark-white.svg`：透明背景白色图形，适合深色背景。
- `*-mark-mono.svg`：透明背景深色单色图形。
- `*-app-icon.svg`：浅紫圆角底应用图标。

图形采用 64 × 64 坐标，应用图标采用 80 × 80 坐标。色值沿用 Ionvelis 的 #4038FF 与 #7770FF。SVG 可直接用于网页，并可导入矢量编辑工具。

`build.py` 保存绘制规则与预览生成逻辑，运行 `python3 branding/bridges/build.py` 可重新生成。本次使用原生 SVG 绘制，保留已有 Revera 与 Ionvelis 图形。新增图形为首版设计；产品界面仍使用其当前资产。

所有 SVG 已通过 XML 解析检查。预览包含 16、24、32、48 px 图形；当前会话的浏览器工具不可用，视觉验收待浏览器打开预览完成。
