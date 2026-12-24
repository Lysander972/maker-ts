---
name: maker-ui-bbox-workflow
description: 在 TS 游戏工作区核对切图和原稿坐标，用 TSX 实现布局。
---

# 对照设计稿复核素材

1. 比较原稿、切图和位置清单的尺寸与坐标单位。逐层检查透明边、漏图、粘连和文字残留。
2. 按父级原点把设计像素换算成页面逻辑单位。可复用图标共享素材，各实例保留自己的位置。
3. 仅切图时交付 PNG。需要界面时将素材放入 assets/，按[TSX 流程](../maker-ui-workflow/SKILL.md)编写页面，使用 npx --yes=false maker-ts preview 对照目标视口截图。
