# BRIDGES 产品标识

打开 `index.html` 查看全套图形、颜色版本、应用图标和小尺寸效果。

## 现有资产核查

- Ionvelis：已有专属 SVG，来源 `ionvelis/frontend/public/brand/ionvelis-mark.svg`。
- Revera：已有专属 SVG，来源 `revera/web/public/brand/revera-mark.svg`（原 tervia-mark.svg）。精修版保留路径意象，改为开放圆环与曲线，以统一视觉重量。
- Descartes：现有界面使用 Activity 图标，favicon 为绿色心电线；精修版采用开放 D 与一条坐标基线。
- Graham：方案阶段，产品目录未发现专属 logo；精修版采用开放 G，简化内部结构。
- Eusebius：核对界面使用字母 E；精修版采用三层 E 与独立圆点。核对抽取与编年统一使用辨章产品标识。
- Sequi：前端品牌目录使用悉像公司图形；本目录新增连续 S 路径与追溯节点。

核查日期：2026-10-04。核查范围为本机产品目录与品牌目录，排除依赖、编译产物和真实病历数据。

## 文件

每个产品包含四个 SVG：

- `*-mark.svg`：透明背景彩色图形。
- `*-mark-white.svg`：透明背景白色图形，适合深色背景。
- `*-mark-mono.svg`：透明背景深色单色图形。
- `*-app-icon.svg`：浅紫圆角底应用图标。

图形采用 64 × 64 坐标，应用图标采用 80 × 80 坐标。色值沿用 Ionvelis 的 #4038FF 与 #7770FF。SVG 可直接用于网页，并可导入矢量编辑工具。

`build.py` 保存绘制规则与预览生成逻辑，运行 `python3 branding/bridges/build.py` 可重新生成。本次使用原生 SVG 绘制，Ionvelis 保留原图形，其余五款完成一轮精修。统一采用紫色渐变、圆角线条与右上方独立圆点，主体线宽 6.5，辅助线宽 4，圆点半径 3.5。首版保存在 `archive-v1`。产品界面仍使用其当前资产。

所有 SVG 已通过 XML 解析检查。已通过本机 Quick Look 渲染总览并检查整套图形与 16、24、32、48 px 效果。`overview.svg` 为矢量总览，`overview.svg.png` 为已渲染总览；`index.html` 包含彩色、单色、白色与应用图标预览。

## 职责图形修订

华胥采用叠层空间，Graham 采用证据天平，辨章采用篇章与核对，溯微采用节点与连接。循真保留研究路径意象，谱澈保留现有质谱图形。通过一致的紫色、圆角和几何比例形成系列感。此前字母图形已保存至 `archive-v2`。
