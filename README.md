# <img src="docs/maker-ts.svg" width="42" height="42" alt="" align="center"> maker-ts

[类型检查示例](https://lysander972.github.io/maker-ts/) · [游戏案例](https://lysander972.github.io/maker-ts/games.html) · [四个小游戏源码](https://github.com/Lysander972/maker-ts/tree/main/test/games)

**maker-ts 是面向 AI 编程的 TapTap Maker 游戏开发工具链。** 你描述玩法，AI 编写逻辑和界面，运行测试，再根据反馈调整。

maker-ts 内置 TapTap 官方 Maker CLI，在 TS 游戏工作区统一调度所需的 CLI 和 MCP 功能。运行游戏需另行安装官方 UrhoX 运行时。

> 玩家掉下悬崖后，回到上一个点亮的存档点。如果还没点亮过存档点，就回到出生地。

AI 记录存档点，调用 Maker 的位置接口，分别测试玩家点亮存档点前后的复活位置。

## 安装与使用

需要 Node.js 24.11.1 或更高版本、npm 和 Git。支持 Windows x64、Linux x64 和 macOS arm64。

**已有游戏仓库**

**在游戏仓库根目录用 `npx --yes=false maker-ts <命令>` 调用本项目的开发依赖。** 例如，检查用 `npx --yes=false maker-ts check`，构建用 `npx --yes=false maker-ts build`。

克隆后先运行一次 `npm ci --include=dev`。npm 按 `package-lock.json` 安装 `devDependencies` 中的 `maker-ts`，并在 `node_modules/.bin/` 创建命令入口。`npx` 优先查找该入口，`--yes=false` 禁止临时安装。云端和本地用法相同，已安装依赖时直接运行下面的第 2 行及后续命令。

```sh
npm ci --include=dev
npx --yes=false maker-ts --help
npx --yes=false maker-ts check
npm test
npx --yes=false maker-ts build
```

**新建游戏**

在空目录里用 npx 一次性运行脚手架，再把 `maker-ts` 安装到该游戏的 `devDependencies`。

```sh
npx --yes maker-ts@latest init
npm install --save-dev --include=dev maker-ts@latest
npx --yes=false maker-ts check
npm test
npx --yes=false maker-ts build
```

将 `package.json` 和 `package-lock.json` 一起提交。云端克隆后按上面的步骤运行，无需全局安装。

## 合规说明

[maker-ts 完整源码](https://github.com/Lysander972/maker-ts)中的自有代码采用 [LGPL-3.0-only](https://github.com/Lysander972/maker-ts/blob/main/LICENSE)，随附该许可引用的 [GPL v3 全文](https://lysander972.github.io/maker-ts/gpl-3.0.txt)。上游组件保留各自的许可。

maker-ts 内置了上游依赖 [Maker CLI · @taptap/maker 0.0.48](https://www.npmjs.com/package/@taptap/maker/v/0.0.48) 的修改版。上游 Maker CLI 代码采用 [MIT 许可](https://lysander972.github.io/maker-ts/maker-cli-license.txt)。

Copyright (c) 2025-2026 TapTap Team · [上游源码](https://github.com/taptap/instant-games-open-mcp/tree/main/packages/maker)

[Maker CLI 第三方声明（three.js、yoga-layout）](https://lysander972.github.io/maker-ts/maker-cli-third-party-notices.txt) · [TypeScriptToLua MIT 许可](https://lysander972.github.io/maker-ts/typescript-to-lua-license.txt) · [Maker Skills 许可](https://lysander972.github.io/maker-ts/maker-skills-license.txt) · [lua-ui-to-json 许可](https://lysander972.github.io/maker-ts/lua-ui-to-json-license.txt) · [urhox-libs 许可](https://lysander972.github.io/maker-ts/urhox-libs-license.txt)

maker-ts 调整了官方命令 `taptap-maker` 的启动、调度和预览方式，并针对 TS 游戏工作区改编了 [13 个上游 Skills](https://github.com/taptap/instant-games-open-mcp/tree/93b98894bdbe0b37e922756bf0c593bc4a26bdd1/skills)。

出于合规要求，maker-ts 并非完全自包含，运行游戏仍需官方 UrhoX 运行时。缺少引擎时，maker-ts 会自动安装并继续运行，结束后提示本次安装。离线使用前可提前安装。

- Windows 和 macOS 桌面试玩用 `npx --yes=false maker-ts maker runtime install` 安装原生引擎。Linux 上的 `npx --yes=false maker-ts preview` 直接复用游戏根目录下可执行的 `.cli/UrhoXRuntime` 截图。
- 内存验收用 `npx --yes=false maker-ts maker runtime install --target web` 安装 Web 引擎及验收资源。`npx --yes=false maker-ts verify` 无需桌面引擎和项目绑定。

## 为什么让 AI 用 TypeScript 开发

maker-ts 为 Maker API 和界面控件提供类型声明。每次[构建](src/cli/BuildCommand.ts)都会检查属性名、事件绑定和参数类型。

以[商店界面](templates/game/.maker/examples/store/src/shop.tsx)为例，下面两处错误都不影响页面打开，却会改变字号或让购买按钮失效。

| 改动                                                                  | Maker 加载 UI JSON 时                                                               | 用 TSX 和 TypeScript 开发时                                                                             |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 把余额标签的 `fontSize` 拼成 `fontSzie`                               | `Label` 读不到字号，沿用主题的正文字号                                              | 类型检查指出拼错的属性，并建议改为 `fontSize`                                                           |
| 页面把购买事件从 `purchase` 改为 `buyItem`，游戏逻辑仍传入 `purchase` | 展开模板时找不到 `$buyItem`，又没有默认值，加载器会跳过 `onClick`，按钮失去购买回调 | 类型检查在 [`UI.LoadJSON` 调用处](templates/game/.maker/examples/store/src/main.ts)标出旧名称，构建失败 |

TSX 用 `onClick={purchase}` 引用购买函数，编辑器可以[跨文件查找引用和重命名](test/tsx-events.test.ts)。

复活时，`SetWorldPosition` 要求传入 `Vector3`。只传横坐标会触发类型错误。出生地和存档点都是 `Vector3`，角色是否回到正确的位置要靠玩法测试验证。

## 在一个项目里写、跑、查

AI 在 TS 游戏工作区编写玩法和界面，编辑器可以直接补全 Maker API、查找事件引用。项目自带 SDK 快照、Skills 和验收规则。你可以让 AI 在同一项目里复现问题、改源码、跑断言，再给出修改前后的截图。

| 改动         | maker-ts 做什么                        | 你可以核对什么                     |
| ------------ | -------------------------------------- | ---------------------------------- |
| 调整复活位置 | 检查 TypeScript 并编译为 Lua           | 存档点和出生地两种情况下的实际落点 |
| 调整商店按钮 | 检查事件绑定和文字越界，编译为 UI JSON | 点击后的余额、按钮状态和窄屏截图   |
| 替换图片     | 按配置裁剪、压缩并复制资源             | 资源报告和实际画面                 |

在游戏仓库根目录运行命令。游戏逻辑和界面只写在 `src/`，测试只写在 `test/`，原始素材只放在 `assets/`。提交上传完整游戏仓库。运行包只从 `build-artifacts/scripts/` 和 `build-artifacts/assets/` 取文件。

直接编辑根目录 `.project/` 下的 `project.json`、`settings.json`、`i18n.json` 和 `resources.json`。编辑器按 `.maker/schemas/` 中的 JSON Schema 提示字段。`npx --yes=false maker-ts check`、`npx --yes=false maker-ts typecheck` 和 `npx --yes=false maker-ts build` 都检查配置。检查与构建自动对齐入口和资源目录。构建成功时将 `entry`、`entry@client`、`entry@server` 指向 `build-artifacts/scripts/` 下的实际脚本，将 `build.asset_dirs` 和已有平台覆盖项指向 `../build-artifacts/assets` 与 `../build-artifacts/scripts`，保留其余配置。将 `build-artifacts/scripts/` 和 `build-artifacts/assets/` 一起提交，远端可直接运行。已安装引擎时可用 `npx --yes=false maker-ts verify --built` 直接验收这些文件。

本库命令在工作区根目录执行，例如 `npx --yes=false maker-ts build`。选用的官方能力使用 `npx --yes=false maker-ts maker`，例如 `npx --yes=false maker-ts maker runtime install`。

例如，AI 在 `test/purchase.ts` 里检查扣款后的余额，通过后输出 `PASS_purchase`。用 `npx --yes=false maker-ts verify --case purchase --expect PASS_purchase` 在内存中运行这条测试，再用 `npx --yes=false maker-ts preview --mode both --case purchase --screenshot-frame 40` 截取测试触发购买后的画面。

本地构建可离线完成。图形预览使用原生引擎读取编译目录，内存验收使用 Web 引擎把相同产物装入内存。预览、刷新、提交远端构建和生成测试二维码都会先编译，出错就停在源码诊断处。使用云服务需要相应账号和权限。

**已在远端工作区开发**（Linux 且项目根目录存在 `.cli/UrhoXRuntime`）时，先用工作区 CLI 编译。成功后按输出的 JSON 调用会话中宿主 Maker MCP 的 `build`，默认参数为 `{"scriptsPath":"build-artifacts/scripts","entry":"main.lua"}`。以本次成功回执和 `dist/latest.json` 核对在线预览。`maker submit` 只提交当前仓库，无需执行 `git push` 或额外同步。云端用 `npx --yes=false maker-ts maker --help` 查看宿主工具名，生成图片直接调用 `generate_image`。其他环境使用内置 CLI。

将 `.maker/image-lock.json` 与编译产物一起提交。构建按原图、压缩选项和输出摘要复用已有图片。

## 绑定 TapTap Maker 项目

容器沿用宿主项目和登录状态，`npx --yes=false maker-ts init` 可补齐工程文件。以下登录和绑定步骤用于本地开发。

在游戏仓库根目录 `Game/` 操作。新目录先按上面的步骤创建游戏。本地检查、构建和试玩可以先做，使用云服务时再绑定。

**1. 登录并查找项目**

首次登录时，在 PowerShell 7.1 或更高版本运行下面的命令。看到提示后粘贴 TapTap Maker 个人访问令牌（PAT），按回车。已登录可直接运行第二行。

```powershell
Read-Host "Maker PAT" -MaskInput | npx --yes=false maker-ts maker login --pat-stdin
npx --yes=false maker-ts maker apps
```

**2. 按项目情况选一种方式**

- **已有云端项目**　按名称找到游戏，把同一行的项目 ID 填入 `npx --yes=false maker-ts init --app-id "<项目 ID>"`。
- **新建云端项目**　运行 `npx --yes=false maker-ts init --create --name "我的游戏"`，创建成功后自动绑定。
- **已有 `Game/maker.json`**　直接运行 `npx --yes=false maker-ts init`，按已保存的 `appId` 复用或恢复绑定。

**3. 确认绑定**

```powershell
npx --yes=false maker-ts maker doctor
```

看到“已绑定”且项目 ID 一致，就绑定好了。绑定信息保存在 `Game/maker.json`。

## 从运行日志找到出错的 TypeScript

[方块消行的调用栈演示](https://lysander972.github.io/maker-ts/#source-map)用一次实际构建的行号组合了一段示例栈。画面刷新时，`paint` 调用 `Board.landing` 预判落点，后者逐行调用 `Board.fits` 判断能否继续下落。沿日志从上往下读，就能从判断条件追到调用它的画面代码。

```text
src/board.ts:40:5 [scripts/board.lua:323]
src/board.ts:47:12 [scripts/board.lua:331:11]
src/main.ts:115:13 [scripts/main.lua:190]
engine.lua:3
```

Source Map 将每个已记录的脚本位置换回源码文件、行、列，方括号里保留原始位置。引擎帧原样显示。先查最上面的业务帧，再沿调用者检查输入，修复 TS 后重跑相同场景。

## AI 编程与训练语料

**AI 会主动检查类型吗？** [Evil Martians 的实验（2026 年 11 月）](https://evilmartians.com/chronicles/type-errors-cost-our-coding-agents-under-one-percent-of-their-time)让 Claude Opus 5.5 修复 13 个 TypeScript 问题，每题运行 3 次。默认配置下，39 次运行中只有 5 次调用了 `tsc`。加装语言服务插件并限制编辑方式后，AI 在 23 次运行中看到了类型错误，任务解决率未提高。

**跨文件查找引用有什么用？** [Xu（2026，第 6.5 节）](https://arxiv.org/pdf/2608.13568#page=8)比较了文本搜索和语言服务。在同名函数较多的 Hono 中，改用语言服务后，查找引用的 F1 分数从 0.451 升至 0.697。在函数名区分度较高的 Remeda 中，两种方法均为 0.774。

**TypeScript 和 Lua 的训练语料有多大？** [Singhal 等人（2026 年 10 月，表 12）](https://arxiv.org/pdf/2610.22019#page=15)统计了 NVIDIA Nemotron 3.5 中期训练所用的代码仓库语料。TypeScript 有 132 亿个 token，Lua 有 5.1 亿个，前者约为后者的 26 倍。

**修改已有代码时，哪种语言更快？** 两组 MiniGit 实验都让 AI 为已有实现增加 6 条命令。两种语言均通过全部测试，平均耗时如下。

| 编程工具与模型                                                                                     | 每种语言的重复次数 |     TypeScript |            Lua |
| -------------------------------------------------------------------------------------------------- | -----------------: | -------------: | -------------: |
| [Claude Code · Opus 4.6](https://github.com/mame/ai-coding-lang-bench/blob/main/results/report.md) |                 20 | 63.1 ± 17.8 秒 |  47.2 ± 5.2 秒 |
| [Codex · GPT-5.4](https://github.com/banteg/minigit-bench/blob/main/results/report.md)             |                  3 | 51.1 ± 10.5 秒 | 69.9 ± 29.9 秒 |

<!-- public:end -->

## 开始创作

检查和入口测试通过后，用 AI 编程工具打开游戏根目录，描述你想实现的第一个玩法。项目已包含 Maker API 类型声明和可运行的测试示例。

例如，告诉 AI「连吃三颗星星加 10 分，碰到障碍就中断连击」。AI 会在 `requirements/index.rst` 记录计分与中断条件，关联实现和测试。想看每条规则对应的代码和验收条件时，在游戏根目录运行 `npm run requirements:build`，打开 `_build/requirements/local/graph/output/index.html`。

## 游戏项目命令

在游戏根目录用 `npx --yes=false maker-ts --help` 查看本库命令，`npx --yes=false maker-ts maker help` 查看选用的官方命令。`npx --yes=false maker-ts maker help runtime` 与 `npx --yes=false maker-ts maker runtime --help` 读取同一份声明，查询帮助无需绑定。`npx --yes=false maker-ts maker doctor` 显示内置版本。

- **本地运行**　用 `npx --yes=false maker-ts maker runtime status` 查看引擎。交互试玩用 `npx --yes=false maker-ts maker runtime start`、`runtime logs`、`runtime refresh`、`runtime stop`。刷新会丢失内存中的游戏进度。
- **绑定项目**　参见[绑定 TapTap Maker 项目](#绑定-taptap-maker-项目)，按已有项目、新建项目或恢复绑定选择命令。
- **素材**　用 `npx --yes=false maker-ts maker image generate --prompt "金色硬币" --size 256x256 --output assets/ui/coin.png` 生成图片。已绑定项目在构建时自动补齐产物元数据。
- **交付**　用 `npx --yes=false maker-ts maker submit` 自检并补齐元数据，在游戏根目录同步完整仓库并触发远端构建。遇到冲突时先手动解决并提交。`npx --yes=false maker-ts maker qrcode --help` 查看测试二维码参数。

| 命令                                 | 用途                                                          |
| ------------------------------------ | ------------------------------------------------------------- |
| `npx --yes=false maker-ts typecheck` | 检查游戏源码与 Maker API 的类型是否匹配                       |
| `npx --yes=false maker-ts check`     | 检查类型、格式、依赖、纹理用途、文字越界和界面约束            |
| `npx --yes=false maker-ts build`     | 把 TS、TSX 和资源生成到 Maker 工程                            |
| `npx --yes=false maker-ts dev`       | 修改源码或资源后自动重建                                      |
| `npx --yes=false maker-ts preview`   | 在本地运行游戏并截图                                          |
| `npx --yes=false maker-ts verify`    | 在内存中编译并运行无头验收，默认运行 120 帧                   |
| `npm test`                           | 运行 `test/` 下的测试                                         |
| `npx --yes=false maker-ts sync-sdk`  | 从与当前工作区 maker-ts 版本锁一致的 SDK 快照重新生成类型声明 |

## 按运行 ID 排查调用栈

`npx --yes=false maker-ts verify` 和 `npx --yes=false maker-ts preview` 当场输出 TS 文件、行、列，方括号里保留原始脚本位置。交互试玩的 `npx --yes=false maker-ts maker runtime logs` 也自动映射。直接从第一个相关业务帧排查。引擎帧和没有同一生成行映射的帧保持原样。

复查内存验收时，`npx --yes=false maker-ts verify --json` 的标准输出是结果，标准错误是日志和调用栈。需要留档时重定向这两路输出。

复查图形预览时，用当次 `.maker/verification/<运行 ID>/` 下的 `typescript.log` 和 `result.json`。`runtime.log` 保存原始消息，`maker-evidence.json` 中的 `locations`、`sourceHash` 和 `artifactHash` 可用于核对位置和版本。修复后用原场景复验。

## 内置 Maker 库如何交付

工具仓库锁定 `@taptap/maker`。安装依赖时 `bin/build-maker.ts` 校验发行包入口的 SHA-256，应用当前版本的补丁，去掉自动启动、遥测、IDE 注册和重复安装开发套件与 Skills 的流程。保留上游项目选择、工具声明、认证和会话处理。`bin/maker-meta.ts` 用纯 TypeScript 实现该版本的资源元数据规则，在已绑定游戏的最终构建阶段自动补齐和修复，`bin/maker-web.ts` 将编译产物装入 Web 引擎。改动补丁后用 `pnpm run build:maker` 重建 `templates/game/.maker/vendor/maker.bundle` 和随附声明。

各游戏通过工作区安装的 maker-ts 使用内置 Maker 库。引擎版本查 `npx --yes=false maker-ts maker runtime status`，游戏 SDK 版本查 `.maker/sdk/src/sdk/maker-sdk.lock.json` 中的 `sourceVersion`。

## 构建 maker-ts 可执行文件

在完整仓库根目录使用全局安装的 [Bun 1.5](https://bun.com/docs/compiler/aot) 运行 `pnpm run build:aot`。Windows x64 的产物为 `_build/maker-ts.exe`。Bun 将工具代码提前编译为机器码，程序内置 Bun 运行时、Maker 库、游戏模板和 SDK 快照。官方游戏引擎按需安装。

在完整仓库根目录运行 `pnpm run test:aot` 验证二进制，或运行 `pnpm run sync-sdk` 从 `workspaces/maker-empty-sdk/` 更新 `src/sdk/`。

### 手动制作 npm 发行包

| 本机平台    | 编译命令                     |
| ----------- | ---------------------------- |
| Windows x64 | `pnpm run build:aot:windows` |
| Linux x64   | `pnpm run build:aot:linux`   |
| macOS arm64 | `pnpm run build:aot:macos`   |

在完整仓库运行 `pnpm run build:npm`，一次生成 Windows x64、Linux x64、macOS arm64 三个系统的入口，打成一个 maker-ts 包，随包附上本文件的公开部分。npm 版使用 Node.js 24.11.1 或更高版本，按平台安装原生依赖。执行 `pnpm run publish:npm` 自动查重、构建并发布。后台使用普通 npm 登录时先上传待批准包，再在交互终端运行同一命令批准。复用已检查的当前版本压缩包时使用 `pnpm run publish:npm --archive`。用 `npm view maker-ts version --registry=https://registry.npmjs.org/` 核对发布版本。

## SDK 参考

可以直接浏览仓库中的 [Maker API 类型声明](src/sdk/maker-sdk.d.ts)、[Lua 运算符类型](src/sdk/maker-operators.d.ts) 和 [SDK 版本信息](src/sdk/maker-sdk.lock.json)。
