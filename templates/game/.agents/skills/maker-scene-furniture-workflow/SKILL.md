---
name: maker-scene-furniture-workflow
description: 在 TS 游戏工作区拆分固定镜头家具，输出摆放与动画配置，并按需用 TS 播放独立入场动画。
---

# 场景家具独立入场

1. 通过[画布](../taptap-maker-local/references/canvas.md)定位 build-artifacts/ 中的原场景、空场景和素材。两张参考图保持同一镜头、分辨率、建筑与光照。模板演练可查[示例配方](assets/royal-room-recipe.json)。
2. 区分唯一素材与摆放实例。重复椅子共用图像、各有位置和起始时间。按[配方](references/recipe.md)记录 bbox、遮挡层级、支撑物、旋转中心和时长，并检查透明边与被遮住的轮廓。
3. 以空场景为首帧、完整场景为终帧，按物件制作动画。逐帧检查支撑关系、抖动、透明边、末帧与静态图的对齐。按交付约定整理背景、唯一物件、scene.json 和 animation.json，记录资源 ID 与 maker/assets 成员的对应关系。
4. 需要游戏接入时，将选定资源归档到外层 assets/。在 src/ 按[播放规则](references/game-integration.md)实现 TS 时间轴。用 pnpm test 验证起始、跨帧、暂停与结束。用 pnpm run preview 构建并检查入场前、中途和全场摆放完成的画面。
