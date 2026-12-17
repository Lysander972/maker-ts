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
| TK023、TK026、TK032、TK033、TK038、TK039  | 联合类型及投影、内联对象类型、字典类型、类型别名、any、动态类型计算 |
| TK027、TK030、TK056                       | 类私有成员、纯转发方法、缺少理由的空值兜底                          |
| MK001、MK002                              | 工具链跨层运行时引用、循环依赖                                      |
| MK003、MK004                              | 游戏入口可达的 Node 内置模块、入口未纳入工程                        |
| ESLint、SonarJS、Unicorn、Prettier、jscpd | 语法、类型、坏味道、认知复杂度、测试证据、后台进程、格式和重复代码  |

`bootstrap` 负责装配。检查服务通过 ProjectReader 读取项目。inspection 禁止运行时依赖 cli、bootstrap 和 infrastructure，cli 和 infrastructure 之间禁止互相引用及回引 bootstrap。依赖图保留传递路径，跳过显式类型导入和导出。

当前依赖图使用 TypeScript Program 内有实现源码的模块及 Node 内置模块。仅提供声明的第三方包、动态计算模块名和生成 Lua 的依赖分析留给后续编译阶段。

## 迁移基线与复跑

来源为 QuillKit 提交 `44de4074191318acadf07af92f8838a93292f03e`。

- 从 `tools/governance/coding/eslint/StructuralRules.ts` 提取通用结构、联合类型、正则和测试证据检查，沿用 TK 编号。缓存生命周期、生成器、Wasm、文件代、宿主渲染器和 QuillKit 组合根规则不迁入 Maker，新工程从空基线检查全部源码。
- 从 `tools/governance/architecture/derive-rules.ts` 提取 ArchitectureReachability，保留遍历前驱以输出路径。Maker 的分层约束单独使用 MK 编号。
- 样本取自 `test/modules/tools/style_rules.test.ts`、`static_oop.test.ts` 以及补充的边界用例。原检查器输出的编号及次数固定在 `test/fixtures/quillkit.json`。
- 运行依赖为 TypeScript 6.0.3。类型检查使用 @types/node 24.11.1 和传递依赖 undici-types 7.16.0。锁定依赖均无本项目额外原生扩展和安装脚本。Node 直接运行可擦除的 TypeScript 语法。

常规测试独立运行。需要重新核对基线时，在已装好依赖的对应版本 Toolkit 旁执行以下命令。

```powershell
npm run compare:quillkit -- ../Toolkit
npm test
```

2026-12-17 本地验收通过。107 个样本的通用规则编号及次数、含环图可达集合与原仓一致。独立目录完成 npm ci、自检和 6 组测试。提交钩子通过暂存区与工作区分离试验，暂存违规时报告 `src/inspection/probe.ts:1:17 TK038`，只在工作区违规时放行。

阶段 A 使用 `workspaces/maker-empty/` 作为 Maker 项目目录。在该目录准备最小项目和 Runtime，将 TS 类单向编译为 Lua。编译允许丢失类型标注、注释等源码信息。生成的 Lua 调用引擎的 Lua API，运行断言验证页面状态并保存截图。
