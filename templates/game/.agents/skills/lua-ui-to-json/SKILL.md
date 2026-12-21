---
name: lua-ui-to-json
description: 在 TS 游戏工作区分析已有 UrhoX Lua 界面或 UI JSON，迁移为 TSX 与 TS 事件并检查构建结果。
---

# 把已有界面迁到 TSX

把用户提供的旧界面当作只读参考。从入口与真实路由列出页面、弹窗、状态、组件和事件。限定在指定范围，保留节点 id、文字和加载关系。工作区中出现的 .lua 是编译输出时，用 pnpm run maker trace 加实际脚本行列，沿 .lua.map 定位现有 TS 实现。

1. 按[转换边界](references/conversion.md)把静态布局写在 src/ 下的 TSX，交互、条件、列表数据和状态写在 TS。自绘部分先看[NanoVG 核对](references/nanovg.md)。
2. 将资源放在外层 assets/，使用 maker/assets。运行 pnpm run build，从 build-artifacts/assets/ui/ 读取对应 .ui.json。源码和资源问题在外层修正。
3. 按[诊断](references/diagnostics.md)比较页面结构、资源引用和运行截图。需要往返验证时按[UI 工作流](../maker-ui-workflow/SKILL.md)用 pnpm run maker import assets/ui/shop.ui.json 写回对应 TSX，替换示例路径并核对重建前后的界面。
