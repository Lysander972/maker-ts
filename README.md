# <img src="docs/maker-ts.svg" width="42" height="42" alt="" align="center"> maker-ts

[类型检查示例](https://lysander972.github.io/maker-ts/) · [游戏案例](https://lysander972.github.io/maker-ts/games.html) · [四个小游戏源码](https://github.com/Lysander972/maker-ts/tree/main/test/games)

**maker-ts 是面向 AI 编程的 TapTap Maker 游戏开发工具链。** 你描述玩法，AI 编写逻辑和界面，运行测试，再根据反馈调整。

maker-ts 内置 TapTap 官方 Maker CLI，在 TS 游戏工作区统一调度所需的 CLI 和 MCP 功能。运行游戏需另行安装官方 UrhoX 运行时。

## 编译与运行效率

maker-ts 用 TypeScriptToLua（TSTL）把 TypeScript 转译为 Lua，为产物补充 EmmyLua 类型注解，并将[运行时调用栈自动映射回 TypeScript](https://lysander972.github.io/maker-ts/#source-map)。在禁止动态替换方法等静态约束下，编译器能提前保存继承方法、直接调用唯一确定的实现，用类编号区间判断 `instanceof`。数组追加、前插和拼接还会用 Lua 5.4 的 `table.move` 批量搬移元素。

[继承方法调用实测](test/author-flow.test.ts)在 Maker Web Runtime 中对照同一份 TypeScript。继承 8 层，每轮调用 50 万次，预热后交替测试 6 轮。原版 TSTL 1.37.5 耗时中位数为 **44 ms**，maker-ts 0.1.18 为 **25 ms**，这段循环耗时减少约 **43%**。

[AOT 优化程度报告](https://github.com/Lysander972/maker-ts/blob/main/docs/aot.md)对照了 1,022 个生成程序。4,019 个方法调用点中有 1,501 处改为直接调用，1,003 处 `instanceof` 中有 848 处写入区间常量。含注解的 Lua 比原版大 26.7%，比为所有派生类展开继承赋值的对照组小 3.5%。[用商店背包看编译前后的代码](https://lysander972.github.io/maker-ts/#aot)

## 需求追踪与架构检查

用 `npm run requirements:build` 查看需求、实现与测试的关联。模板在 `docs/architecture/model.c4` 提供 LikeC4 架构图。将新文件加入 Git 后，用 `npm run architecture` 核对源码依赖是否符合设计。需求默认放在 `docs/requirements/`。如需调整，在仓库根目录的 `requirements-trace.toml` 中设置 `requirements` 或 `architecture`，路径相对仓库根目录。

模板默认关闭审计和 BDD。可按需在 `docs/requirements/ubproject.toml` 的 `[workflow]` 中设置 `audit = "required"` 或 `bdd = true`，用 `npx --yes=false requirements-trace verify --strict` 连同存量问题一起检查。审计、补证和维护行为用例都会增加治理成本，全部开启可能拖慢迭代。

## 安装与使用

需要 Node.js 24.11.1 或更高版本、npm 和 Git。支持 Windows x64、Linux x64 和 macOS arm64。

已有原版 Maker 工程，在根目录运行一次 `npx --yes maker-ts@latest init`。本地复用已有绑定，云端沿用宿主项目，自动清理旧指南并安装开发依赖。已安装的 TS 游戏工作区用 `npm run init` 补齐文件，用 `npm run doctor` 查看接管状态。原有 Lua 玩法保留在 `scripts/`，迁入时将玩法改写到 `src/`。

新建游戏时，在空目录运行以下命令。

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

maker-ts 内置了上游依赖 [Maker CLI · @taptap/maker-mcp 1.0.1](https://www.npmjs.com/package/@taptap/maker-mcp/v/1.0.1) 的修改版。上游 Maker CLI 代码采用 [MIT 许可](https://lysander972.github.io/maker-ts/maker-cli-license.txt)。

Copyright (c) 2025-2026 TapTap Team · [上游源码](https://github.com/taptap/instant-games-open-mcp/tree/main/packages/maker)

[Maker CLI 第三方声明（three.js、yoga-layout）](https://lysander972.github.io/maker-ts/maker-cli-third-party-notices.txt) · [TypeScriptToLua MIT 许可](https://lysander972.github.io/maker-ts/typescript-to-lua-license.txt) · [Maker Skills 许可](https://lysander972.github.io/maker-ts/maker-skills-license.txt) · [lua-ui-to-json 许可](https://lysander972.github.io/maker-ts/lua-ui-to-json-license.txt) · [urhox-libs 许可](https://lysander972.github.io/maker-ts/urhox-libs-license.txt)

maker-ts 调整了官方命令 `taptap-maker` 的启动、调度和预览方式，并针对 TS 游戏工作区改编了 [13 个上游 Skills](https://github.com/taptap/instant-games-open-mcp/tree/93b98894bdbe0b37e922756bf0c593bc4a26bdd1/skills)。

出于合规要求，maker-ts 并非完全自包含，运行游戏仍需官方 UrhoX 运行时。缺少引擎时，maker-ts 会自动安装并继续运行，结束后提示本次安装。离线使用前可提前安装。

- 桌面试玩用 `npm run maker -- runtime install` 安装原生引擎。
- 内存验收用 `npm run maker -- runtime install --target web` 安装 Web 引擎及验收资源。`npm run verify` 无需桌面引擎和项目绑定。

<!-- public:end -->
