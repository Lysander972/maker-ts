# <img src="docs/maker-ts.svg" width="42" height="42" alt="" align="center"> maker-ts

[类型检查示例](https://lysander972.github.io/maker-ts/) · [游戏案例](https://lysander972.github.io/maker-ts/games.html) · [四个小游戏源码](https://github.com/Lysander972/maker-ts/tree/main/test/games)

**maker-ts 是面向 AI 编程的 TapTap Maker 游戏开发工具链。** 你描述玩法，AI 编写逻辑和界面，运行测试，再根据反馈调整。

maker-ts 内置 TapTap 官方 Maker CLI，在 TS 游戏工作区统一调度所需的 CLI 和 MCP 功能。运行游戏需另行安装官方 UrhoX 运行时。

## 编译与运行效率

maker-ts 用 TypeScriptToLua（TSTL）把 TypeScript 转译为 Lua，为产物补充 EmmyLua 类型注解，并将[运行时调用栈自动映射回 TypeScript](https://lysander972.github.io/maker-ts/#source-map)。在禁止动态修改原型等静态约束下，编译器可以提前确定继承方法（AOT 优化），避免每次调用都沿继承链逐层查找。

[继承方法调用实测](test/author-flow.test.ts)：同一份 TypeScript 在 Maker Web Runtime 中运行，继承 8 层，每轮调用 50 万次。预热后交替测试 6 轮，原版 TSTL 1.37.5 耗时中位数为 **44 ms**，maker-ts 0.1.13 为 **25.5 ms**，减少约 **42%**。这是该调用场景的收益，整款游戏的提速取决于这类调用占用的时间。

## 需求追踪与架构检查

用 `npm run requirements:build` 查看需求、实现与测试的关联。模板在 `docs/architecture/model.c4` 提供 LikeC4 架构图。将新文件加入 Git 后，用 `npm run architecture` 核对源码依赖是否符合设计。需求默认放在 `docs/requirements/`。如需调整，在仓库根目录的 `requirements-trace.toml` 中设置 `requirements` 或 `architecture`，路径相对仓库根目录。

模板默认关闭审计和 BDD。可按需在 `docs/requirements/ubproject.toml` 的 `[workflow]` 中设置 `audit = "required"` 或 `bdd = true`，用 `npx --yes=false requirements-trace verify --strict` 连同存量问题一起检查。审计、补证和维护行为用例都会增加治理成本，全部开启可能拖慢迭代。

## 安装与使用

需要 Node.js 24.11.1 或更高版本、npm 和 Git。支持 Windows x64、Linux x64 和 macOS arm64。在项目根目录运行初始化，工具只更新 AGENTS.md 中标记的模板段。

```sh
npx --yes maker-ts@latest init
npm install --save-dev --include=dev maker-ts@latest
npm run help
npm run check
npm test
npm run build
```

已有游戏仓库克隆后，用 `npm ci --include=dev` 代替前两步。

## 合规说明

maker-ts 自有代码采用 [LGPL-3.0-only](https://github.com/Lysander972/maker-ts/blob/main/LICENSE)，随附 [GPL v3 全文](https://lysander972.github.io/maker-ts/gpl-3.0.txt)。

maker-ts 内置了上游依赖 [Maker CLI · @taptap/maker 0.0.48](https://www.npmjs.com/package/@taptap/maker/v/0.0.48) 的修改版。上游 Maker CLI 代码采用 [MIT 许可](https://lysander972.github.io/maker-ts/maker-cli-license.txt)。

Copyright (c) 2025-2026 TapTap Team · [上游源码](https://github.com/taptap/instant-games-open-mcp/tree/main/packages/maker)

[Maker CLI 第三方声明（three.js、yoga-layout）](https://lysander972.github.io/maker-ts/maker-cli-third-party-notices.txt) · [TypeScriptToLua MIT 许可](https://lysander972.github.io/maker-ts/typescript-to-lua-license.txt) · [Maker Skills 许可](https://lysander972.github.io/maker-ts/maker-skills-license.txt) · [lua-ui-to-json 许可](https://lysander972.github.io/maker-ts/lua-ui-to-json-license.txt) · [urhox-libs 许可](https://lysander972.github.io/maker-ts/urhox-libs-license.txt)

maker-ts 调整了官方命令 `taptap-maker` 的启动、调度和预览方式，并针对 TS 游戏工作区改编了 [13 个上游 Skills](https://github.com/taptap/instant-games-open-mcp/tree/93b98894bdbe0b37e922756bf0c593bc4a26bdd1/skills)。

出于合规要求，maker-ts 并非完全自包含，运行游戏仍需官方 UrhoX 运行时。缺少引擎时，maker-ts 会自动安装并继续运行，结束后提示本次安装。离线使用前可提前安装。

- 桌面试玩用 `npm run maker -- runtime install` 安装原生引擎。
- 内存验收用 `npm run maker -- runtime install --target web` 安装 Web 引擎及验收资源。`npm run verify` 无需桌面引擎和项目绑定。

<!-- public:end -->
