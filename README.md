# <img src="docs/maker-ts.svg" width="42" height="42" alt="" align="center"> maker-ts

[类型检查示例](https://lysander972.github.io/maker-ts/) · [游戏案例](https://lysander972.github.io/maker-ts/games.html) · [四个小游戏源码](https://github.com/Lysander972/maker-ts/tree/public/test/games)

**maker-ts 是面向 AI 编程的 TapTap Maker 游戏开发工具链。** 你描述玩法，AI 编写逻辑和界面，运行测试，再根据反馈调整。

> 玩家掉下悬崖后，回到上一个点亮的存档点。如果还没点亮过存档点，就回到出生地。

AI 记录存档点，调用 Maker 的位置接口，分别测试玩家点亮存档点前后的复活位置。

## 为什么让 AI 用 TypeScript 开发

maker-ts 为 Maker API 和界面控件提供类型声明。每次构建都会检查属性名、事件绑定和参数类型。

以商店界面为例，下面两处错误都不影响页面打开，却会改变字号或让购买按钮失效。

| 改动                                                                  | Maker 加载 UI JSON 时                                                               | 用 TSX 和 TypeScript 开发时                                                                      |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 把余额标签的 `fontSize` 拼成 `fontSzie`                               | `Label` 读不到字号，沿用主题的正文字号                                              | 类型检查指出拼错的属性，并建议改为 `fontSize`                                                    |
| 页面把购买事件从 `purchase` 改为 `buyItem`，游戏逻辑仍传入 `purchase` | 展开模板时找不到 `$buyItem`，又没有默认值，加载器会跳过 `onClick`，按钮失去购买回调 | 类型检查在 `UI.LoadJSON` 调用处标出旧名称，构建失败 |

TSX 用 `onClick={purchase}` 引用购买函数，编辑器可以跨文件查找引用和重命名。

复活时，`SetWorldPosition` 要求传入 `Vector3`。只传横坐标会触发类型错误。出生地和存档点都是 `Vector3`，角色是否回到正确的位置要靠玩法测试验证。

## 从源码到 Maker 游戏

maker-ts 用于新建游戏项目。AI 在 TS 游戏工作区编写 TypeScript 和 TSX，构建后生成 Lua 脚本和 UI JSON，写入 `build-artifacts/` 下的 Maker Lua 工作区。类型声明和 API 手册来自内置 SDK 快照。项目自带 Maker 命令，AI 可以在游戏根目录完成绑定、界面检查、素材生成、验证、预览和上传。

运行报错时，CLI 自动把脚本栈映射回 TypeScript 文件和行号。运行目录中的 `typescript.log` 保留定位结果。反向转译仅用于验证界面。把商店的 `shop.ui.json` 导回 TSX 再构建，前后两份 JSON 逐字节一致。

## AI 编程与训练语料

**AI 会主动检查类型吗？** [Evil Martians 的实验（2026 年 11 月）](https://evilmartians.com/chronicles/type-errors-cost-our-coding-agents-under-one-percent-of-their-time)让 Claude Opus 5.5 修复 13 个 TypeScript 问题，每题运行 3 次。默认配置下，39 次运行中只有 5 次调用了 `tsc`。加装语言服务插件并限制编辑方式后，AI 在 23 次运行中看到了类型错误，任务解决率未提高。

**跨文件查找引用有什么用？** [Xu（2026，第 6.5 节）](https://arxiv.org/pdf/2608.13568#page=8)比较了文本搜索和语言服务。在同名函数较多的 Hono 中，改用语言服务后，查找引用的 F1 分数从 0.451 升至 0.697。在函数名区分度较高的 Remeda 中，两种方法均为 0.774。

**TypeScript 和 Lua 的训练语料有多大？** [Singhal 等人（2026 年 10 月，表 12）](https://arxiv.org/pdf/2610.22019#page=15)统计了 NVIDIA Nemotron 3.5 中期训练所用的代码仓库语料。TypeScript 有 132 亿个 token，Lua 有 5.1 亿个，前者约为后者的 26 倍。

**修改已有代码时，哪种语言更快？** 两组 MiniGit 实验都让 AI 为已有实现增加 6 条命令。两种语言均通过全部测试，平均耗时如下。

| 编程工具与模型 | 每种语言的重复次数 | TypeScript | Lua |
| --- | ---: | ---: | ---: |
| [Claude Code · Opus 4.6](https://github.com/mame/ai-coding-lang-bench/blob/main/results/report.md) | 20 | 63.1 ± 17.8 秒 | 47.2 ± 5.2 秒 |
| [Codex · GPT-5.4](https://github.com/banteg/minigit-bench/blob/main/results/report.md) | 3 | 51.1 ± 10.5 秒 | 69.9 ± 29.9 秒 |
