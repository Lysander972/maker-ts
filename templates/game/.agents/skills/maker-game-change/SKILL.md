---
name: maker-game-change
description: 在本项目实现游戏行为、编写回归测试和追踪需求时使用。
---

按项目根目录 AGENTS.md 的分工，在 requirements/index.rst 找到行为 ID 或补录需求和验收条件。把实现和验证 ID 分别写到 src/ 和 test/ 的源码锚点。只在作者源码里改游戏行为，沿 src/main.ts 检查运行时依赖。运行 pnpm run check 和 pnpm test。按[行为验收](../taptap-maker-local/references/validation.md)用 pnpm run verify --expect "<业务标记>" 运行断言。涉及界面时用 pnpm run preview 记录视口、操作和截图。两条命令均先构建。出错按[调用栈](../taptap-maker-local/references/diagnostics.md)追到 TS，保留本次运行 ID。
