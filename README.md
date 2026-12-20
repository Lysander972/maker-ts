# <img src="docs/maker-ts.svg" width="42" height="42" alt="" align="center"> maker-ts

[类型检查示例](https://lysander972.github.io/maker-ts/) · [游戏案例](https://lysander972.github.io/maker-ts/games.html) · [四个小游戏源码](https://github.com/Lysander972/maker-ts/tree/public/test/games)

**maker-ts 是一套以 AI 为一等公民的 TapTap Maker 游戏开发工具链。** 你用自然语言描述玩法，AI 负责编写代码、验证游戏规则，并根据你的反馈调整实现。

> 玩家掉下悬崖后，回到上一个点亮的存档点。如果还没点亮过存档点，就回到出生地。

这就是一个完整的玩法需求。你决定玩家在哪里复活，AI 负责记录存档点、调用 Maker 的位置接口，并测试两种复活情形。

## 为什么让 AI 用 TypeScript 开发

界面和游戏逻辑分散在不同文件中。给按钮的事件改名时，怎么知道哪些代码也要跟着改？maker-ts 为 Maker API 和界面组件提供 TypeScript 类型声明，让 AI 用 TSX 描述界面，用 TypeScript 编写逻辑。**原本靠人或 AI 自觉保持一致的属性名、事件名和参数类型，现在每次构建都会自动检查。**

以[商店界面](templates/game/examples/store/src/shop.tsx)为例，直接编辑 Maker UI JSON 时，有些错误会触发**静默回退**。页面仍能打开，往往要看到画面或点击按钮才会发现问题。以下两例分别对应 Maker 的 `Label:Init` 和 `UILoader` 的模板展开逻辑。

| 改动                                                                  | Maker 加载 UI JSON 时                                                               | 用 TSX 和 TypeScript 开发时                                                                      |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 把余额标签的 `fontSize` 拼成 `fontSzie`                               | `Label` 读不到字号，沿用主题的正文字号                                              | 类型检查指出拼错的属性，并建议改为 `fontSize`                                                    |
| 页面把购买事件从 `purchase` 改为 `buyItem`，游戏逻辑仍传入 `purchase` | 展开模板时找不到 `$buyItem`，又没有默认值，加载器会跳过 `onClick`，按钮失去购买回调 | 类型检查在 [`UI.LoadJSON` 调用处](templates/game/examples/store/src/main.ts)标出旧名称，构建失败 |

TSX 用 `onClick={purchase}` 引用有类型的事件处理函数。编辑器可以[跨文件查找引用和重命名](test/tsx-events.test.ts)，编译器还会核对回调参数类型。这样，AI 改动一个页面后就能找到需要同步修改的代码，减少逐个页面排查的工作。

回到复活的例子，`SetWorldPosition` 要求传入一个 `Vector3`，只传横坐标就会触发类型错误。出生地和存档点的坐标都是 `Vector3`，角色是否回到正确的地点仍要靠玩法测试验证。

### 公开训练语料与相关研究

**AI 会主动检查类型吗？** [Evil Martians 的实验报告（2026 年 11 月）](https://evilmartians.com/chronicles/type-errors-cost-our-coding-agents-under-one-percent-of-their-time)记录了 Claude Opus 5.5 在 SWE-bench Multilingual 上修复 13 个 TypeScript 问题的过程。每题运行 3 次。在默认配置下，39 次运行中只有 5 次调用了 `tsc`。加装语言服务插件并限制编辑方式后，AI 在 23 次运行中看到了类型错误，任务解决率却没有提高。

maker-ts 把类型检查放进[构建流程](src/cli/BuildCommand.ts)。即使 AI 忘了单独运行 `typecheck`，构建也会指出上例中遗漏的事件绑定。

**跨文件查找引用有什么用？** [Xu 的预印本（2026，第 6.5 节）](https://arxiv.org/pdf/2608.13568#page=8)比较了 AI 用文本搜索和语言服务查找函数引用的效果。在容易遇到同名干扰的 TypeScript 项目 Hono 中，综合衡量误报和漏报的 F1 分数从 0.451 升至 0.697。在函数名区分度较高的 Remeda 中，两种方法均为 0.774。

**TypeScript 和 Lua 的公开语料有多大？** [Singhal 等人的预印本（2026 年 10 月，表 12）](https://arxiv.org/pdf/2610.22019#page=15)披露了 NVIDIA 在 Nemotron 3.5 中期训练中使用的代码仓库语料。按该模型的分词器统计，TypeScript 有 132 亿个 token，Lua 有 5.1 亿个，前者约为后者的 26 倍。这个比例只描述这批仓库数据。

**修改已有代码时，哪种语言更快？** 2026 年的两组 MiniGit 公开实验让 AI 先实现一个简化版 Git，再为已有代码增加 6 条命令。下表只比较第二阶段的平均耗时，两种语言在两组实验中均通过了全部测试。

| 编程工具与模型 | 每种语言的重复次数 | TypeScript | Lua |
| --- | ---: | ---: | ---: |
| [Claude Code · Opus 4.6](https://github.com/mame/ai-coding-lang-bench/blob/main/results/report.md) | 20 | 63.1 ± 17.8 秒 | 47.2 ± 5.2 秒 |
| [Codex · GPT-5.4](https://github.com/banteg/minigit-bench/blob/main/results/report.md) | 3 | 51.1 ± 10.5 秒 | 69.9 ± 29.9 秒 |

两组实验中速度领先的语言恰好相反。对 maker-ts 来说，可以直接验证的收益是构建时能发现哪些遗漏。要比较整体开发效率，还需要让同一模型完成相同的游戏改动，把运行验证和排错的时间也计入结果。

## 从源码到 Maker 游戏

工具链采用确定性的单向编译设计。AI 用 TypeScript 编写游戏逻辑，用 TSX 描述界面。编译器将两者分别转换为 Lua 脚本和 UI JSON 文件，写入 `build-artifacts/` 下的 Maker Lua 工作区。相同的工具链版本、源码、资源和构建配置会生成一致的结果。

TSX 与 `.ui.json` 已支持双向转译，日常开发仍采用单向构建。反向转译仅用于验证界面信息在往返过程中是否完整保留。以商店示例为例，将生成的 `shop.ui.json` 导回 TSX 并重新构建，前后两份 JSON 文件逐字节一致。

## 架构局限性与未来计划

1. 工具链仍在开发中（WIP）。现阶段只支持从一开始就使用本工具链的新项目，暂不支持接入已用 Lua 编写游戏逻辑的存量项目。这是当前阶段的明确取舍。
2. 转译为 Lua 后，TypeScript 的类型信息会丢失，代码结构和行号也会变化。相比直接编写 Lua，排查运行时错误更困难。为方便定位，编译器会为每个脚本生成同名的 `.lua.map` 文件，用于查找对应的 TypeScript 源文件和行号。
3. AI 直接编辑的是外层的 TS 游戏工作区。标准的 Maker Lua 工作区位于 `build-artifacts/` 下，接收构建产物。Maker CLI 提供的 Skills 集成没有原样保留，Agent 可能需要明确的路径指引才能找到官方 Skills 文档。
4. 按照单向数据流的设计，maker-ts 调用官方 Maker CLI 初始化 Maker Lua 工作区、验证和预览游戏，上传等操作也交由官方工具完成。外层工作区的类型声明和 API 手册来自内置 SDK 快照，目前也没有迁移官方 Skills 的计划。
5. Maker 的基准测试（Benchmark）未公开，自建评测又需要投入额外的时间和专业知识，并在指标选择上作出取舍。因此，目前还没有量化评估 AI 使用本工具链与直接编辑 Lua 时的表现差异。待工具链完善后，希望能用 Maker 的同一套基准测试对比两种开发方式，评估 TypeScript 和 TSX 的类型约束带来的收益能否抵消运行时排错成本的增加，进而检验 TypeScript 更适合 AI 开发这一假设。如果评测需要修改或迁移相关 Skills，可能还需征得作者同意。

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

| 命令                 | 用途                                                        |
| -------------------- | ----------------------------------------------------------- |
| `pnpm run typecheck` | 检查游戏源码与 Maker API 的类型是否匹配                     |
| `pnpm run check`     | 检查类型、代码格式、循环依赖以及游戏入口引入的 Node.js 模块 |
| `pnpm run build`     | 把 TS、TSX 和资源生成到 Maker 工程                          |
| `pnpm run dev`       | 修改源码或资源后自动重建                                    |
| `pnpm run preview`   | 在已绑定的 Maker 工程中运行并截图                           |
| `pnpm run verify`    | 构建并在 Maker Runtime 中运行无头验证                       |
| `pnpm test`          | 运行 `test/` 下的测试                                       |
| `pnpm run sync-sdk`  | 从项目内置的 SDK 快照重新生成类型声明和 API 手册            |

## 构建 maker-ts 可执行文件

在完整仓库根目录使用全局安装的 [Bun 1.5](https://bun.com/docs/compiler/aot) 运行 `pnpm run build:aot`。Windows x64 的产物为 `_build/maker-ts.exe`。Bun 将工具代码提前编译为机器码，程序内置运行时、游戏模板和 SDK 快照。

将可执行文件加入 PATH 后，在空目录运行 `maker-ts.exe init` 创建项目，需要 Git。在游戏目录运行 `maker-ts.exe build` 生成 Lua 和 UI JSON。在完整仓库根目录运行 `pnpm run test:aot` 验证二进制，或运行 `maker-ts.exe sync-sdk` 从 `workspaces/maker-empty-sdk/` 更新 `src/sdk/`。

## SDK 参考

可以直接浏览仓库中的 [Maker API 类型声明](src/sdk/maker-sdk.d.ts)、[Lua 运算符类型](src/sdk/maker-operators.d.ts) 和 [SDK 版本信息](src/sdk/maker-sdk.lock.json)。
