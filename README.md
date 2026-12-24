# <img src="docs/maker-ts.svg" width="42" height="42" alt="" align="center"> maker-ts

[类型检查示例](https://lysander972.github.io/maker-ts/) · [游戏案例](https://lysander972.github.io/maker-ts/games.html) · [四个小游戏源码](https://github.com/Lysander972/maker-ts/tree/public/test/games)

**maker-ts 是面向 AI 编程的 TapTap Maker 游戏开发工具链。** 你描述玩法，AI 编写逻辑和界面，运行测试，再根据反馈调整。

maker-ts 内置 TapTap 官方 Maker CLI，在 TS 游戏工作区统一调度所需的 CLI 和 MCP 功能。运行游戏需另行安装官方 UrhoX 运行时。

> 玩家掉下悬崖后，回到上一个点亮的存档点。如果还没点亮过存档点，就回到出生地。

AI 记录存档点，调用 Maker 的位置接口，分别测试玩家点亮存档点前后的复活位置。

## 安装与使用

`maker-ts` 提供 Windows x64、Linux x64 和 macOS arm64 编译预设。在终端中全局安装一次，所有游戏共用同一个 CLI。

```powershell
npm install -g maker-ts
maker-ts --help
```

也可以直接运行 `npx maker-ts --help`。例如，在空的游戏仓库 `Game/` 里运行 `npx maker-ts init` 创建项目，再用 `npx maker-ts build` 构建。下文的 `maker-ts` 命令都可以加上 `npx` 前缀。

初始化需要 Git。游戏工程使用 Node.js 24.11.1 或更高版本和随附的 npm。在新项目根目录运行 `npm ci` 安装锁定依赖，再运行 `npm test` 验证入口。

## 合规说明

maker-ts 内置了上游依赖 [Maker CLI · @taptap/maker 0.0.48](https://www.npmjs.com/package/@taptap/maker/v/0.0.48) 的修改版。上游 Maker CLI 代码采用 [MIT 许可](https://lysander972.github.io/maker-ts/maker-cli-license.txt)。

Copyright (c) 2025-2026 TapTap Team · [上游源码](https://github.com/taptap/instant-games-open-mcp/tree/main/packages/maker)

[Maker CLI 第三方声明（three.js、yoga-layout）](https://lysander972.github.io/maker-ts/maker-cli-third-party-notices.txt) · [TypeScriptToLua MIT 许可](https://lysander972.github.io/maker-ts/typescript-to-lua-license.txt) · [Maker Skills 许可](https://lysander972.github.io/maker-ts/maker-skills-license.txt) · [lua-ui-to-json 许可](https://lysander972.github.io/maker-ts/lua-ui-to-json-license.txt) · [urhox-libs 许可](https://lysander972.github.io/maker-ts/urhox-libs-license.txt)

maker-ts 调整了官方命令 `taptap-maker` 的启动、调度和预览方式，并针对 TS 游戏工作区改编了 [13 个上游 Skills](https://github.com/taptap/instant-games-open-mcp/tree/93b98894bdbe0b37e922756bf0c593bc4a26bdd1/skills)。

出于合规要求，maker-ts 并非完全自包含，运行游戏仍需官方 UrhoX 运行时。缺少引擎时，maker-ts 会自动安装并继续运行，结束后提示本次安装。离线使用前可提前安装。

- Windows 和 macOS 桌面试玩用 `maker-ts maker runtime install` 安装原生引擎。Linux 上的 `maker-ts preview` 直接复用游戏根目录下可执行的 `.cli/UrhoXRuntime` 截图。
- 内存验收用 `maker-ts maker runtime install --target web` 安装 Web 引擎及验收资源。`maker-ts verify` 无需桌面引擎和项目绑定。

## 为什么让 AI 用 TypeScript 开发

maker-ts 为 Maker API 和界面控件提供类型声明。每次构建都会检查属性名、事件绑定和参数类型。

以商店界面为例，下面两处错误都不影响页面打开，却会改变字号或让购买按钮失效。

| 改动                                                                  | Maker 加载 UI JSON 时                                                               | 用 TSX 和 TypeScript 开发时                                                                             |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 把余额标签的 `fontSize` 拼成 `fontSzie`                               | `Label` 读不到字号，沿用主题的正文字号                                              | 类型检查指出拼错的属性，并建议改为 `fontSize`                                                           |
| 页面把购买事件从 `purchase` 改为 `buyItem`，游戏逻辑仍传入 `purchase` | 展开模板时找不到 `$buyItem`，又没有默认值，加载器会跳过 `onClick`，按钮失去购买回调 | 类型检查在 `UI.LoadJSON` 调用处标出旧名称，构建失败 |

TSX 用 `onClick={purchase}` 引用购买函数，编辑器可以跨文件查找引用和重命名。

复活时，`SetWorldPosition` 要求传入 `Vector3`。只传横坐标会触发类型错误。出生地和存档点都是 `Vector3`，角色是否回到正确的位置要靠玩法测试验证。

## 在一个项目里写、跑、查

AI 在 TS 游戏工作区编写玩法和界面，编辑器可以直接补全 Maker API、查找事件引用。项目自带 SDK 快照、Skills 和验收规则。你可以让 AI 在同一项目里复现问题、改源码、跑断言，再给出修改前后的截图。

| 改动         | maker-ts 做什么                        | 你可以核对什么                     |
| ------------ | -------------------------------------- | ---------------------------------- |
| 调整复活位置 | 检查 TypeScript 并编译为 Lua           | 存档点和出生地两种情况下的实际落点 |
| 调整商店按钮 | 检查事件绑定和文字越界，编译为 UI JSON | 点击后的余额、按钮状态和窄屏截图   |
| 替换图片     | 按配置裁剪、压缩并复制资源             | 资源报告和实际画面                 |

在游戏仓库根目录运行命令。游戏逻辑和界面只写在 `src/`，测试只写在 `test/`，原始素材只放在 `assets/`。提交上传完整游戏仓库。运行包只从 `build-artifacts/scripts/` 和 `build-artifacts/assets/` 取文件。

直接编辑根目录 `.project/` 下的 `project.json`、`settings.json`、`i18n.json` 和 `resources.json`。编辑器按 `.maker/schemas/` 中的 JSON Schema 提示字段。`maker-ts check`、`maker-ts typecheck` 和 `maker-ts build` 都检查配置。入口写成 `build-artifacts/scripts/main.lua`，双入口的 `entry@client` 和 `entry@server` 也必须指向该目录。构建保留 JSON 原文。将 `build-artifacts/scripts/` 和 `build-artifacts/assets/` 一起提交，远端可直接运行。已安装引擎时可用 `maker-ts verify --built` 直接验收这些文件。

本库命令直接使用 `maker-ts`，例如 `maker-ts build`。选用的官方能力使用 `maker-ts maker`，例如 `maker-ts maker runtime install`。所有游戏共享同一个全局 CLI。

例如，AI 在 `test/purchase.ts` 里检查扣款后的余额，通过后输出 `PASS_purchase`。用 `maker-ts verify --case purchase --expect PASS_purchase` 在内存中运行这条测试，再用 `maker-ts preview` 从游戏入口启动并截图。

本地构建可离线完成。图形预览使用原生引擎读取编译目录，内存验收使用 Web 引擎把相同产物装入内存。预览、刷新、提交远端构建和生成测试二维码都会先编译，出错就停在源码诊断处。使用云服务需要相应账号和权限。

## 绑定 TapTap Maker 项目

在游戏仓库根目录 `Game/` 操作。新目录先运行一次 `maker-ts init` 创建本地工程。本地检查、构建和试玩可以先做，使用云服务时再绑定。

**1. 登录并查找项目**

首次登录时，在 PowerShell 7.1 或更高版本运行下面的命令。看到提示后粘贴 TapTap Maker 个人访问令牌（PAT），按回车。已登录可直接运行第二行。

```powershell
Read-Host "Maker PAT" -MaskInput | maker-ts maker login --pat-stdin
maker-ts maker apps
```

**2. 按项目情况选一种方式**

- **已有云端项目**　按名称找到游戏，把同一行的项目 ID 填入 `maker-ts init --app-id "<项目 ID>"`。
- **新建云端项目**　运行 `maker-ts init --create --name "我的游戏"`，创建成功后自动绑定。
- **已有 `Game/maker.json`**　直接运行 `maker-ts init`，按已保存的 `appId` 复用或恢复绑定。

**3. 确认绑定**

```powershell
maker-ts maker doctor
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
