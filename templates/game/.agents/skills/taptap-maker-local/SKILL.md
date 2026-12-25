---
name: taptap-maker-local
description: 在 TS 游戏工作区绑定或恢复 Maker 工程，通过内置库管理预览、验证、追踪运行栈和交付游戏产物。
---

# 在 TS 游戏工作区使用 Maker

从根目录 AGENTS.md 和 requirements/index.rst 确认目标。本地构建、验证、预览和查帮助可在绑定前使用。交互预览见 npx --yes=false maker-ts maker runtime --help。运行命令自动映射 Lua 堆栈，直接使用返回的 TS 位置。详见[调用栈排查](references/diagnostics.md)。首次绑定、恢复和变更项目时先读[初始化](references/initialize.md)。

## 命令和目录

克隆后在游戏根目录运行 `npm ci --include=dev`，用 `npx --yes=false maker-ts --help` 确认工作区 CLI。在 TS 游戏工作区根目录运行 npx --yes=false maker-ts maker help。容器中由 Agent 直接调用会话已连接的宿主 Maker MCP。用 `npx --yes=false maker-ts maker --help` 查看工作区命令和对应的宿主工具名，按会话中的工具声明传参。本地绑定后 maker.json 记录 appId。游戏界面只在 TSX 中编辑。首次安装和恢复见[初始化](references/initialize.md)，资源路径与参数见[项目上下文](references/project.md)。

    npx --yes=false maker-ts maker doctor
    npx --yes=false maker-ts maker --help

## 按任务读取

| 任务           | 操作                                                                                                                       |
| -------------- | -------------------------------------------------------------------------------------------------------------------------- |
| 改玩法、查 API | [需求与实现](../maker-game-change/SKILL.md)和[类型查询](../maker-sdk-lookup/SKILL.md)                                      |
| 截图和断言     | [画面预览](references/preview.md)、[行为验证](references/validation.md)、[Windows 启动排查](references/preview-windows.md) |
| 素材           | [素材和元数据](references/assets.md)                                                                                       |
| 界面           | [UI 设计](../maker-ui-workflow/SKILL.md)、[动效](references/ui-motion.md)                                                  |
| 维护           | [开发套件](references/dev-kit.md)、[源码与交付](references/git.md)                                                         |

本地验收使用 npx --yes=false maker-ts verify 和 npx --yes=false maker-ts preview。只有创作者明确要求远端构建时运行 npx --yes=false maker-ts maker submit。查看[提交说明](references/git.md)核对项目和结果。
