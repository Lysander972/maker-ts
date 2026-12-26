# <img src="docs/maker-ts.svg" width="42" height="42" alt="" align="center"> maker-ts

[类型检查示例](https://lysander972.github.io/maker-ts/) · [游戏案例](https://lysander972.github.io/maker-ts/games.html) · [四个小游戏源码](https://github.com/Lysander972/maker-ts/tree/public/test/games)

**maker-ts 是面向 AI 编程的 TapTap Maker 游戏开发工具链。** 你描述玩法，AI 编写逻辑和界面，运行测试，再根据反馈调整。

maker-ts 内置 TapTap 官方 Maker CLI，在 TS 游戏工作区统一调度所需的 CLI 和 MCP 功能。运行游戏需另行安装官方 UrhoX 运行时。

## 安装与使用

`maker-ts` 提供 Windows x64、Linux x64 和 macOS arm64 编译预设。在终端中全局安装一次，所有游戏共用同一个 CLI。

```powershell
npm install -g maker-ts
maker-ts --help
```

也可以直接运行 `npx maker-ts --help`。例如，在空的游戏仓库 `Game/` 里运行 `npx maker-ts init` 创建项目，再用 `npx maker-ts build` 构建。下文的 `maker-ts` 命令都可以加上 `npx` 前缀。

初始化需要 Git。游戏工程使用 Node.js 24.11.1 或更高版本和随附的 npm。在新项目根目录运行 `npm ci` 安装锁定依赖，再运行 `npm test` 验证入口。

在使用maker-ts创建新项目时建议先本地创建再绑定云端,而不是先在云端创建新项目后拉取到本地,以避免原版中的文档与TS特化版本的互相冲突

## 合规说明

maker-ts 内置了上游依赖 [Maker CLI · @taptap/maker 0.0.48](https://www.npmjs.com/package/@taptap/maker/v/0.0.48) 的修改版。上游 Maker CLI 代码采用 [MIT 许可](https://lysander972.github.io/maker-ts/maker-cli-license.txt)。

Copyright (c) 2025-2026 TapTap Team · [上游源码](https://github.com/taptap/instant-games-open-mcp/tree/main/packages/maker)

[Maker CLI 第三方声明（three.js、yoga-layout）](https://lysander972.github.io/maker-ts/maker-cli-third-party-notices.txt) · [TypeScriptToLua MIT 许可](https://lysander972.github.io/maker-ts/typescript-to-lua-license.txt) · [Maker Skills 许可](https://lysander972.github.io/maker-ts/maker-skills-license.txt) · [lua-ui-to-json 许可](https://lysander972.github.io/maker-ts/lua-ui-to-json-license.txt) · [urhox-libs 许可](https://lysander972.github.io/maker-ts/urhox-libs-license.txt)

maker-ts 调整了官方命令 `taptap-maker` 的启动、调度和预览方式，并针对 TS 游戏工作区改编了 [13 个上游 Skills](https://github.com/taptap/instant-games-open-mcp/tree/93b98894bdbe0b37e922756bf0c593bc4a26bdd1/skills)。

出于合规要求，maker-ts 并非完全自包含，运行游戏仍需官方 UrhoX 运行时。缺少引擎时，maker-ts 会自动安装并继续运行，结束后提示本次安装。离线使用前可提前安装。

- 桌面试玩用 `maker-ts maker runtime install` 安装原生引擎。
- 内存验收用 `maker-ts maker runtime install --target web` 安装 Web 引擎及验收资源。`maker-ts verify` 无需桌面引擎和项目绑定。
