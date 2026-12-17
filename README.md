# Maker Tool

按 [Sphinx-Needs 需求基线](requirements/index.rst) 交付 Maker 工具链。通用风格检查、CLI、暂存区钩子和 CI 已落地。

TapTap Maker MCP 初始化的游戏项目集中放在 [`workspaces/`](workspaces/README.md)，与工具链源码隔离。

需求、原话、解读、设计、实现与行为验证统一维护在 [`requirements/`](requirements/index.rst)，使用 Sphinx-Needs 建立关系图。行为验证使用普通 `node:test` 测试。

## 本地运行

使用 Node.js 24.11.1、npm 11.6.2 和 uv。在仓库根目录执行以下命令。

```powershell
npm ci
npm run check
npm test
npm run hooks:install
```

`npm run check -- --json` 输出文件数和诊断数组。诊断包含项目相对路径、从 1 开始的行列、规则编号和修正建议。正常退出码为 0，发现问题时为 1。

`npm run check -- --project ./author --game-entry src/main.ts` 会读取指定目录的 tsconfig.json，游戏入口相对于该目录解析。省略入口时仅执行工程检查。工具本身的源码在 `src`，Maker 的 `scripts` 和 `assets` 由项目单独管理。

`npm run requirements:build` 显式构建 Sphinx-Needs 需求关系图，`npm run requirements:audit` 显式审计需求与链接。两项命令均独立运行，不属于提交门禁。`npm test` 运行普通 `node:test` 套件。`hooks:install` 将当前仓库的 core.hooksPath 设为 .githooks。提交前从 Git 暂存树提取 src、package.json 和 tsconfig.json，使用本地已安装的依赖运行同一个 check。

## 通用规则检查

| 编号                                      | 检查内容                                                            |
| ----------------------------------------- | ------------------------------------------------------------------- |
| MK023、MK026、MK032、MK033、MK038、MK039  | 联合类型及投影、内联对象类型、字典类型、类型别名、any、动态类型计算 |
| MK027、MK030、MK056                       | 类私有成员、纯转发方法、缺少理由的空值兜底                          |
| MK001、MK002                              | 工具链跨层运行时引用、循环依赖                                      |
| MK003、MK004                              | 游戏入口可达的 Node 内置模块、入口未纳入工程                        |
| ESLint、SonarJS、Unicorn、Prettier、jscpd | 语法、类型、坏味道、认知复杂度、测试证据、后台进程、格式和重复代码  |

`bootstrap` 负责装配。检查服务通过 ProjectReader 读取项目。inspection 禁止运行时依赖 cli、bootstrap 和 infrastructure，cli 和 infrastructure 之间禁止互相引用及回引 bootstrap。依赖图保留传递路径，跳过显式类型导入和导出。

当前依赖图使用 TypeScript Program 内有实现源码的模块及 Node 内置模块。仅提供声明的第三方包、动态计算模块名和生成 Lua 的依赖分析留给后续编译阶段。

## SDK 和游戏脚手架

在工具仓库执行 `npm run sync-sdk`，从 `workspaces/maker-empty-sdk/` 生成静态事实、类型声明和版本锁。进入新项目目录执行 `maker-tool init`，用内置数据创建作者工程、检查器、API 手册和本地产物子模块。

在生成的游戏项目中执行 `npm ci` 安装依赖，执行 `npm run check` 和 `npm test` 检查源码与行为。项目内的 `npm run sync-sdk` 使用随项目交付的静态事实重建声明和手册。

## 检查回归

`npm test` 使用 [结构规则样本](test/fixtures/structural-rules.json) 核对 107 组诊断编号与次数，并验证依赖图最短路径、CLI 诊断和脚手架提交钩子。
