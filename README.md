# <img src="docs/maker-ts.svg" width="42" height="42" alt="" align="center"> maker-ts

[类型检查示例](https://lysander972.github.io/maker-ts/) · [游戏案例](https://lysander972.github.io/maker-ts/games.html) · [四个小游戏源码](https://github.com/Lysander972/maker-ts/tree/main/test/games) · [命令手册](https://github.com/Lysander972/maker-ts/blob/main/CLI.md) · [LGPL-3.0-only](https://github.com/Lysander972/maker-ts/blob/main/LICENSE)

**maker-ts 是面向 AI 编程的 TapTap Maker 游戏开发工具链。** 你描述玩法，AI 编写逻辑和界面，运行测试，再根据反馈调整。

例如，你可以告诉 AI「背包售价 30 金币，余额不足时禁用购买按钮」。AI 在 TypeScript 里写扣款规则，用 TSX 绑定按钮，再分别用 100 和 29 金币测试。你可以核对购买后是否剩下 70 金币，以及余额不足时的按钮截图。[查看购买按钮排错示例](https://lysander972.github.io/maker-ts/#binding)

maker-ts 内置 TapTap 官方 Maker CLI，在 TS 游戏工作区统一调度所需的 CLI 和 MCP 功能。运行游戏需另行安装官方 UrhoX 运行时。

## 编译与调试

maker-ts 用 TypeScriptToLua（TSTL）把 TypeScript 转译为 Lua，为产物补充 EmmyLua 类型注解，并将[运行时调用栈自动映射回 TypeScript](https://lysander972.github.io/maker-ts/#source-map)。

## 需求追踪与架构检查

用 `npm run requirements:build` 查看需求、实现与测试的关联。模板在 `docs/architecture/model.c4` 提供 LikeC4 架构图。将新文件加入 Git 后，用 `npm run check:architecture` 核对源码依赖是否符合设计。需求默认放在 `docs/requirements/`。如需调整，在仓库根目录的 `requirements-trace.toml` 中设置 `requirements` 或 `architecture`，路径相对仓库根目录。

模板默认关闭审计和 BDD。可按需在 `docs/requirements/ubproject.toml` 的 `[workflow]` 中设置 `audit = "required"` 或 `bdd = true`，用 `npx --yes=false requirements-trace verify --strict` 连同存量问题一起检查。审计、补证和维护行为用例都会增加治理成本，全部开启可能拖慢迭代。

## 安装与使用

需要 Node.js 24.11.1 或更高版本、npm 和 Git。支持 Windows x64、Linux x64 和 macOS arm64。

已有原版 Maker 工程，在根目录运行一次 `npx --yes maker-ts@latest init`。本地复用已有绑定，云端沿用宿主项目，自动清理旧指南并安装开发依赖。已安装的 TS 游戏工作区用 `npm run init` 补齐文件，用 `npm run maker -- doctor` 查看接管状态。原有 Lua 玩法保留在 `scripts/`，迁入时将玩法改写到 `src/`。

新建游戏时，在空目录运行以下命令。init 会安装开发依赖并生成 package-lock.json。

```sh
npx --yes maker-ts@latest init
npm run
npm run check
npm test
npm run build
```

已有游戏仓库克隆后，用 `npm ci --include=dev` 代替第一步。

新游戏可以先在本地开发。用 `npm run test:runtime` 在 Web 引擎里验证玩法，用 `npm run test:visual` 截图。需要云服务时再[绑定 TapTap Maker 项目](https://github.com/Lysander972/maker-ts/blob/main/CLI.md#绑定-taptap-maker-项目)，用 `npm run maker -- doctor` 核对项目 ID。

## 合规说明

maker-ts 自有代码采用 [LGPL-3.0-only](https://github.com/Lysander972/maker-ts/blob/main/LICENSE)，随附 [GPL v3 全文](https://lysander972.github.io/maker-ts/gpl-3.0.txt)。

maker-ts 内置了上游依赖 [Maker CLI · @taptap/maker-mcp 1.0.1](https://www.npmjs.com/package/@taptap/maker-mcp/v/1.0.1) 的修改版。上游 Maker CLI 代码采用 [MIT 许可](https://lysander972.github.io/maker-ts/maker-cli-license.txt)。

Copyright (c) 2025-2026 TapTap Team · [上游源码](https://github.com/taptap/instant-games-open-mcp/tree/main/packages/maker)

[Maker CLI 第三方声明（three.js、yoga-layout）](https://lysander972.github.io/maker-ts/maker-cli-third-party-notices.txt) · [TypeScriptToLua MIT 许可](https://lysander972.github.io/maker-ts/typescript-to-lua-license.txt) · [Maker Skills 许可](https://lysander972.github.io/maker-ts/maker-skills-license.txt) · [lua-ui-to-json 许可](https://lysander972.github.io/maker-ts/lua-ui-to-json-license.txt) · [urhox-libs 许可](https://lysander972.github.io/maker-ts/urhox-libs-license.txt)

maker-ts 调整了官方命令 `taptap-maker` 的启动、调度和预览方式，并针对 TS 游戏工作区改编了 [13 个上游 Skills](https://github.com/taptap/instant-games-open-mcp/tree/93b98894bdbe0b37e922756bf0c593bc4a26bdd1/skills)。

出于合规要求，maker-ts 并非完全自包含，运行游戏仍需官方 UrhoX 运行时。Web 引擎和 Windows、macOS 桌面引擎会按需安装，也可在离线使用前提前安装。

- Windows 和 macOS 用 `npm run maker -- runtime install` 安装桌面引擎。
- Linux 图形预览默认使用游戏根目录下可执行的 `.cli/UrhoXRuntime`。
- 内存验收用 `npm run maker -- runtime install --target web` 安装 Web 引擎及验收资源。`npm run test:runtime` 无需桌面引擎和项目绑定。

<!-- public:end -->
