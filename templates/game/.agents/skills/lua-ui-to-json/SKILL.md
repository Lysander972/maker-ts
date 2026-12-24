---
name: lua-ui-to-json
description: 在 TS 游戏工作区分析已有 UrhoX Lua 界面或 UI JSON，迁移为 TSX 与 TS 事件并检查构建结果。
---

# 把已有界面迁到 TSX

把用户提供的旧界面当作只读参考。从入口与真实路由列出页面、弹窗、状态、组件和事件。限定在指定范围，保留节点 id、文字和加载关系。CLI 使用同次构建的源码映射还原运行位置，直接查返回的 TS 源码位置。

1. 按[转换边界](references/conversion.md)把静态布局写在 src/ 下的 TSX，交互、条件、列表数据和状态写在 TS。自绘部分先看[NanoVG 核对](references/nanovg.md)。
2. 将资源放在 assets/，使用 maker/assets。运行 npx --yes=false maker-ts build，按诊断和资源报告修正 TSX 与源资源。
3. 按[诊断](references/diagnostics.md)比较页面结构、资源引用与运行截图。只改 src/ 下的 TSX。
