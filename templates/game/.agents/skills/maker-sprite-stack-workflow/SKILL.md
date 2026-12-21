---
name: maker-sprite-stack-workflow
description: 在 TS 游戏工作区制作四视图精灵切片、俯视堆叠或横版载具，核对层序、方向和轮轴动画。
---

# 从正交四视图到切片

1. 核对顶视、侧视、正视、后视的顺序。顶视车头朝下，侧视朝右。四图使用同一比例、地平线和轮轴基准，排除标题、边框和阴影。通过[画布任务](../taptap-maker-local/references/canvas.md)处理 build-artifacts/ 中的模板素材。
2. 按宽 W、长 L、高 H 对齐栅格。俯视沿高度取 H 个 W×L 切片，水平条带宽 W×H、高 L。横版沿宽度取景深切片，轮胎和肢体单独分层。非凸结构检查重影，炮管、手臂等突出部件必要时单独切片。
3. 核对层数与有效像素，若附有 manifest.json，逐项对照清单和 warnings。逐层校验 Alpha、轮拱、车体空洞和方向。分别保留要交付的切片与预览图。游戏用图放到外层 assets/SpriteStack/，在 TS 中通过 maker/assets 索引。
4. 实时俯视按同一中心旋转后按层高偏移。大量远景车辆可使用预烘焙方向帧。横版将车身按深度排布，轮胎按行驶距离除以半径计算转角。按 docs/maker-api.md 核对采样和摄像机参数。
5. 运行 pnpm test 验证方向索引回绕、静止与倒车。用 pnpm run preview 构建并截取转弯前后的预览帧，核对遮挡顺序、像素锐度和轮胎接地。
