# <img src="docs/maker-ts.svg" width="42" height="42" alt="" align="center"> maker-ts

[类型检查示例](https://lysander972.github.io/maker-ts/) · [游戏案例](https://lysander972.github.io/maker-ts/games.html) · [四个小游戏源码](https://github.com/Lysander972/maker-ts/tree/main/test/games) · [命令手册](https://github.com/Lysander972/maker-ts/blob/main/CLI.md) · [LGPL-3.0-only](https://github.com/Lysander972/maker-ts/blob/main/LICENSE)

**maker-ts 是面向 AI 编程的 TapTap Maker 游戏开发工具链。** 你描述玩法，AI 编写逻辑和界面，运行测试，再根据反馈调整。

## maker-ts 和官方 maker-mcp 有什么区别？

maker-ts 内置官方 Maker CLI，沿用 Maker 的素材生成、预览和发布服务。AI 用 TypeScript（TS）写玩法，用 TSX 写界面，编译时就能发现接口、配置和资源引用中的错误。

| 开发环节       | 官方 `@taptap/maker-mcp` 1.0.1             | maker-ts                                                                                                                                                                   |
| -------------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 工作区         | 在 Maker 工程中维护 Lua 脚本、界面和资源。 | 日常改动集中在 `src/` 的 TS、TSX 和 `assets/` 的原始素材。构建自动生成 `scripts/` 和 `built-assets/`。                                                                     |
| 已有项目迁移   | 初始化或绑定 Maker 工程。                  | 一条 `init` 命令原地迁移工作区，本地复用已有绑定，云端沿用宿主项目。原有 Lua 玩法保留，需另行改写为 TS。                                                                   |
| SDK 与类型检查 | 按 Lua SDK 声明调用引擎接口。              | 按 TS 的类型系统重新设计 SDK 接口和声明。例如 `node.CreateComponent('Camera')` 的返回类型自动推断为 `Camera`，事件名决定回调参数类型。                                     |
| 代码约束       | 用 Lua 编写玩法。                          | 默认启用 `static-oop-for-aot` 全部规则，让 AI 按 Java 风格的 TS 子集编写代码。封闭世界规则限定可用语法和库接口，反射受限，每处空值回退都要说明理由。                       |
| 配置文件       | 用 JSON 配置 Maker 工程。                  | 模板为项目设置、多语言和资源等配置提供 JSON Schema。编辑器能提示字段名、类型和可选值，AI 写错配置时，检查和构建会指出错误。                                                |
| 界面           | 用 UI 编辑器或工具生成、编辑 `.ui.json`。  | 用 TSX 编写界面，编译前检查控件属性、资源引用和事件绑定，再生成 `.ui.json`。                                                                                               |
| 本地化         | Maker 按语言加载译文和资源。               | 用 TS 定义原文、译文和各语言的资源，检查翻译键、参数和资源引用。例如「第 `{0}` 关」的译文漏掉 `{0}` 时，编译器会指出具体条目。                                             |
| 资源压缩与转码 | 脚本和界面按路径引用素材。                 | 源码引用原图，构建时按配置压缩图片、按用途转码，自动改写 Lua 和 UI 产物中的路径。同一张 SVG 用作矢量图时保留原图，用作纹理时转成 PNG。                                     |
| 运行时防腐层   | Lua 直接接收引擎返回值。                   | SDK 将底层返回值转换为 TS 对象或 `Option` 等类型。若引擎返回值与声明不符，报错会指出哪个接口的第几个返回值出错，并列出声明位置、预期类型和实际类型。                       |
| 报错定位       | 从运行日志查看 Lua 调用栈。                | 本地将 [Lua 调用栈自动映射回 TS 源码](https://lysander972.github.io/maker-ts/#source-map)。云端报错自带 TS 调用栈，把整段日志一次粘贴给 AI，就能逐帧定位到源码文件和行号。 |
| 玩法验证       | 用 Maker Runtime 执行断言、截取画面。      | 测试也用 TS 编写。运行 `npm run test:runtime` 检查玩法逻辑，用 `npm run test:visual` 核对界面截图。                                                                        |

构建时，maker-ts 用 TypeScriptToLua（TSTL）将 TS 单向转译成 Lua，并为产物补充 EmmyLua 类型注解。运行游戏需另行安装官方 UrhoX 运行时。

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
