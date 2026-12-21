---
name: taptap-maker-local
description: 在 TS 游戏工作区绑定或恢复 Maker 工程，定位 CLI、预览、验证、管理画布和提交游戏产物。
---

# 在 TS 游戏工作区使用 Maker

从根目录 AGENTS.md 和 requirements/index.rst 确认目标。日常构建只需 pnpm run build。首次绑定、恢复和变更项目时先读[初始化](references/initialize.md)。

## 命令和目录

在 TS 游戏工作区运行 pnpm run maker help。maker.json 记录 appId，命令自动检查绑定与目录。首次安装和恢复见[初始化](references/initialize.md)，资源路径与参数见[项目上下文](references/project.md)。

    pnpm run maker status
    pnpm run maker ui list
    pnpm run maker ui inspect --file assets/ui/shop.ui.json
    pnpm run maker canvas pages
    pnpm run maker image generate --help

## 按任务读取

| 任务           | 操作                                                                                                                                  |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 改玩法、查 API | [需求与实现](../maker-game-change/SKILL.md)和[类型查询](../maker-sdk-lookup/SKILL.md)                                                 |
| 截图和断言     | [画面预览](references/preview.md)、[行为验证](references/validation.md)、[Windows 启动排查](references/preview-windows.md)            |
| 工作台与素材   | [连接](references/console.md)、[画布](references/canvas.md)、[视频](references/canvas-video.md)、[素材和元数据](references/assets.md) |
| 界面           | [UI 设计](../maker-ui-workflow/SKILL.md)、[动效](references/ui-motion.md)、[SVG](references/svg-editor.md)                            |
| 维护           | [开发套件](references/dev-kit.md)、[连接诊断](references/diagnostics.md)、[两个 Git 仓库](references/git.md)                          |

本地验收使用 pnpm run verify 和 pnpm run preview。只有创作者明确要求提交或远端构建时运行 pnpm run maker submit。查看[提交说明](references/git.md)核对项目和结果。
