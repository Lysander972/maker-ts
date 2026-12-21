# <img src="docs/maker-ts.svg" width="42" height="42" alt="" align="center"> maker-ts

[类型检查示例](https://lysander972.github.io/maker-ts/) · [游戏案例](https://lysander972.github.io/maker-ts/games.html) · [四个小游戏源码](https://github.com/Lysander972/maker-ts/tree/public/test/games)

**maker-ts 是面向 AI 编程的 TapTap Maker 游戏开发工具链。** 你描述玩法，AI 编写逻辑和界面，运行测试，再根据反馈调整。

> 玩家掉下悬崖后，回到上一个点亮的存档点。如果还没点亮过存档点，就回到出生地。

AI 记录存档点，调用 Maker 的位置接口，分别测试玩家点亮存档点前后的复活位置。

## 为什么让 AI 用 TypeScript 开发

maker-ts 为 Maker API 和界面控件提供类型声明。每次[构建](src/cli/BuildCommand.ts)都会检查属性名、事件绑定和参数类型。

以[商店界面](templates/game/examples/store/src/shop.tsx)为例，下面两处错误都不影响页面打开，却会改变字号或让购买按钮失效。

| 改动                                                                  | Maker 加载 UI JSON 时                                                               | 用 TSX 和 TypeScript 开发时                                                                      |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 把余额标签的 `fontSize` 拼成 `fontSzie`                               | `Label` 读不到字号，沿用主题的正文字号                                              | 类型检查指出拼错的属性，并建议改为 `fontSize`                                                    |
| 页面把购买事件从 `purchase` 改为 `buyItem`，游戏逻辑仍传入 `purchase` | 展开模板时找不到 `$buyItem`，又没有默认值，加载器会跳过 `onClick`，按钮失去购买回调 | 类型检查在 [`UI.LoadJSON` 调用处](templates/game/examples/store/src/main.ts)标出旧名称，构建失败 |

TSX 用 `onClick={purchase}` 引用购买函数，编辑器可以[跨文件查找引用和重命名](test/tsx-events.test.ts)。

复活时，`SetWorldPosition` 要求传入 `Vector3`。只传横坐标会触发类型错误。出生地和存档点都是 `Vector3`，角色是否回到正确的位置要靠玩法测试验证。

## 在一个项目里写、跑、查

AI 在 TS 游戏工作区编写玩法和界面，编辑器可以直接补全 Maker API、查找事件引用。项目自带 SDK 快照、API 手册、Skills 和验收规则。你可以让 AI 在同一项目里复现问题、改源码、跑断言，再给出修改前后的截图。

| 改动         | maker-ts 做什么                           | 你可以核对什么                     |
| ------------ | ----------------------------------------- | ---------------------------------- |
| 调整复活位置 | 检查 TypeScript 并编译为 Lua              | 存档点和出生地两种情况下的实际落点 |
| 调整商店按钮 | 把 TSX 编译为 Maker UI JSON，检查事件绑定 | 点击后的余额、按钮状态和窄屏截图   |
| 替换图片     | 按配置裁剪、压缩并复制资源                | 资源报告和实际画面                 |

只维护 TS、TSX 和原始资源。`build-artifacts/` 下的 Maker Lua 工作区接收编译产物。界面反向导入仅用于验证 TSX 和 UI JSON 往返一致。

**命令行和工作台共用一套命令。** maker-ts 构建时把 Maker CLI 中的项目、画布、云服务与预览函数打包为库，执行时在当前进程直接调用。游戏项目无需全局安装官方 CLI、启动独立 MCP 服务或向编辑器注册插件。绑定只记录项目 ID，Skills 和协作指南只在外层维护一份。

本地构建可离线完成。运行游戏时按需安装官方 Maker Runtime。桌面引擎读取编译目录，Web 引擎把相同产物装入内存。预览、刷新、提交远端构建和生成测试二维码都会先编译，出错就停在源码诊断处。使用云服务需要相应账号和权限。

## 从运行日志找到出错的 TypeScript

[方块消行的调用栈演示](https://lysander972.github.io/maker-ts/#source-map)用一次实际构建的行号组合了一段示例栈。画面刷新时，`paint` 调用 `Board.landing` 预判落点，后者逐行调用 `Board.fits` 判断能否继续下落。沿日志从上往下读，就能从判断条件追到调用它的画面代码。

```text
src/board.ts:38:5 [scripts/board.lua:320]
src/board.ts:45:12 [scripts/board.lua:327:11]
src/main.ts:111:13 [scripts/main.lua:172]
engine.lua:3
```

Source Map 将每个已记录的脚本位置换回源码文件、行、列，方括号里保留原始位置。引擎帧原样显示。先查最上面的业务帧，再沿调用者检查输入，修复 TS 后重跑相同场景。

## 上游组件与许可

maker-ts 使用 TapTap Team 的 [Maker CLI · @taptap/maker 0.0.47](https://www.npmjs.com/package/@taptap/maker/v/0.0.47)（官方命令 `taptap-maker`），并针对工作区调整了启动、调度和预览方式。[上游源码](https://github.com/taptap/instant-games-open-mcp/tree/main/packages/maker) · [MIT 许可原文](https://lysander972.github.io/maker-ts/maker-cli-license.txt)

Copyright (c) 2025-2026 TapTap Team。该许可适用于上游 Maker CLI 及其在项目中使用的代码。随库交付的 `.maker/vendor/LICENSE` 和 `.maker/vendor/THIRD_PARTY_NOTICES.md` 保留版权与第三方声明。改编的 [13 个上游 Skills](https://github.com/taptap/instant-games-open-mcp/tree/93b98894bdbe0b37e922756bf0c593bc4a26bdd1/skills) 随附各自的许可。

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

## 快速开始

需要 Node.js 24.11.1 或更高版本、pnpm 11.1.2 和 Git。

以下示例假设仓库目录名为 `maker-ts-private`。在仓库根目录打开 PowerShell，创建与仓库同级的游戏项目 `my-game`。

```powershell
pnpm install --frozen-lockfile
New-Item -ItemType Directory -Path ../my-game
Set-Location ../my-game
node ../maker-ts-private/bin/maker-ts.ts init
pnpm install --frozen-lockfile
pnpm run check
pnpm test
```

检查和入口测试通过后，用 AI 编程工具打开 `my-game`，描述你想实现的第一个玩法。项目已包含 Maker API 手册、类型声明和可运行的测试示例。

## 游戏项目命令

在游戏根目录运行 `pnpm run maker help`。`pnpm run maker help canvas` 与 `pnpm run maker canvas --help` 读取同一份声明，查询帮助无需绑定。`pnpm run maker version` 显示内置版本。

- **本地运行**　用 `pnpm run maker runtime status` 查看引擎，缺少时运行 `pnpm run maker runtime install`。交互试玩用 `pnpm run maker runtime start`、`runtime logs`、`runtime refresh`、`runtime stop`。刷新会丢失内存中的游戏进度。
- **绑定项目**　用 `pnpm run maker login --pat-stdin` 从标准输入登录。已有项目用 `pnpm run maker init --app-id "<项目 ID>"`，新建用 `pnpm run maker init --create --name "<游戏名>"`。之后 `pnpm run maker init` 复用 `maker.json` 的 `appId`，`pnpm run maker status` 核对项目。
- **项目操作**　查看已构建的页面用 `pnpm run maker ui list`。`pnpm run maker console open --page canvas` 输出工作台地址，保持托管服务的进程运行，结束时用 `pnpm run maker console stop`。`pnpm run maker submit` 提交远端构建，`pnpm run maker qrcode --help` 查看测试二维码参数。两者与外层 Git 提交独立。

| 命令                 | 用途                                                        |
| -------------------- | ----------------------------------------------------------- |
| `pnpm run typecheck` | 检查游戏源码与 Maker API 的类型是否匹配                     |
| `pnpm run check`     | 检查类型、代码格式、循环依赖以及游戏入口引入的 Node.js 模块 |
| `pnpm run build`     | 把 TS、TSX 和资源生成到 Maker 工程                          |
| `pnpm run dev`       | 修改源码或资源后自动重建                                    |
| `pnpm run preview`   | 在本地运行游戏并截图                                        |
| `pnpm run verify`    | 构建并在 Maker Runtime 中运行无头验证                       |
| `pnpm test`          | 运行 `test/` 下的测试                                       |
| `pnpm run sync-sdk`  | 从项目内置的 SDK 快照重新生成类型声明和 API 手册            |

## 按运行 ID 排查调用栈

1. 用 `pnpm run verify --expect "<断言标记>"` 或 `pnpm run preview` 复现。在命令打印的 `.maker/verification/<运行 ID>/` 中先看 `result.json` 与 `typescript.log`。`runtime.log` 逐行保存 JSON，取其中的 `text` 对照原始帧。生成了 `maker-evidence.json` 时，按 `locations` 查位置，用 `sourceHash` 和 `artifactHash` 确认源码与产物版本。
2. 交互试玩用 `pnpm run maker runtime logs` 看映射后的日志。手里只有原始栈时，构建产物仍与日志一致即可用 `trace`。单帧用 `pnpm run maker trace scripts/board.lua:327:11`。在 Windows 上，pnpm 脚本会转义多行参数中的换行。整段栈在游戏根目录直接传给同一个 CLI 入口。

```powershell
$stack = @'
scripts/board.lua:320
scripts/board.lua:327:11
scripts/main.lua:172
engine.lua:3
'@
node bin/maker-ts.ts trace "$stack"
```

3. `trace` 配对读取 `build-artifacts/scripts/` 下的 `.lua` 和 `.lua.map`。有列号就保留，没有列号时取该行首个非空白字符。只接受同一生成行上的映射。若一帧原样返回，先核对构建版本和原始列号，再查看相邻业务帧。Source Map 只定位日志已有的帧，调用顺序来自原始栈。
4. 旧运行优先查当次保存的日志与证据。重新构建会更新映射，不能用新文件解释旧位置。修复后复现同一场景，核对断言及截图。

## 内置 Maker 库如何交付

工具仓库锁定 `@taptap/maker`。安装依赖时 `bin/build-maker.ts` 校验发行包入口的 SHA-256，应用当前版本的补丁，去掉自动启动、遥测、IDE 注册和重复安装开发套件与 Skills 的流程。保留上游项目选择、工具声明、认证和会话处理。`bin/maker-meta.ts` 负责写入资源元数据，`bin/maker-web.ts` 将编译产物装入 Web 引擎。改动补丁后用 `pnpm run build:maker` 重建 `templates/game/.maker/vendor/maker.bundle` 和随附声明。

游戏模板中的 `.maker/maker.ts` 统一登记参数、项目绑定、构建前置条件和工作台动作。工作台按请求选择 TS 游戏工作区，复用与命令行相同的检查和编译流程。已交付的独立项目使用自己的内置库。引擎版本查 `pnpm run maker runtime status`，SDK 版本查 `.maker/sdk/src/sdk/maker-sdk.lock.json` 中的 `sourceVersion`。

## 构建 maker-ts 可执行文件

在完整仓库根目录使用全局安装的 [Bun 1.5](https://bun.com/docs/compiler/aot) 运行 `pnpm run build:aot`。Windows x64 的产物为 `_build/maker-ts.exe`。Bun 将工具代码提前编译为机器码，程序内置 Bun 运行时、Maker 库、游戏模板和 SDK 快照。官方游戏引擎按需安装。

将可执行文件加入 PATH 后，在空目录运行 `maker-ts.exe init` 创建项目，需要 Git。在游戏目录运行 `maker-ts.exe build` 生成 Lua 和 UI JSON。用 `maker-ts.exe maker help` 查询项目命令。在完整仓库根目录运行 `pnpm run test:aot` 验证二进制，或运行 `maker-ts.exe sync-sdk` 从 `workspaces/maker-empty-sdk/` 更新 `src/sdk/`。

## SDK 参考

可以直接浏览仓库中的 [Maker API 类型声明](src/sdk/maker-sdk.d.ts)、[Lua 运算符类型](src/sdk/maker-operators.d.ts) 和 [SDK 版本信息](src/sdk/maker-sdk.lock.json)。
