# 工作区协作约定

- 提交直接运行仓库正常配置的 `git commit`，保留并执行提交钩子。禁止使用 `--no-verify`、覆盖 `core.hooksPath` 或其他方式绕过钩子。
- 避免重复、无效的检查和工具调用。每次操作都应直接推进当前目标，不重跑已通过且输入未变化的步骤。

## 需求与验证追踪

- `requirements/` 使用 Sphinx-Needs 作为唯一需求基线。需求记录用中性、分层的表达保留持续有效的目标、范围、条件、约束与验收语义；合并重复要求，情绪表达、催办和临时操作指令不进入需求正文。解读与设计分别登记为有稳定 ID 的 Need，并以 Sphinx-Needs 关系字段连接。
- 每项需求按“需求记录 → 解读 → 架构/设计 → 实现 → 行为验证”追踪。需求记录保留有效目标、范围、条件、约束和验收语义；解读、设计、实现和测试通过稳定 ID、Sphinx-Needs 关系及源码锚点双向定位。不得遗漏有效要求或把设计选择写成用户要求。
- 修改外部行为、CLI 契约或工作流前，先在 Sphinx-Needs 图中更新对应原话、解读、设计及关系，再实现。需求只维护在 `requirements/` 中。
- 行为验证使用普通 `node:test` 测试和 Maker Runtime 断言/截图。实现与测试源码标注对应 Need ID，需求图报告核对链接完整性。
- Sphinx-Needs 图构建和审计作为可显式运行的治理工具。审计不属于提交门禁，不得接入 Git 提交钩子或默认提交检查。
- 整理需求时保留必要语境和完整语义，避免逐字照录过程性表达。解读逐项追踪需求记录中的目标、范围、条件与约束，明确区分用户要求和设计选择。用户纠正后，按新要求更新需求记录、解读、设计及关系。历史由 Git diff 保留。
- 遵循 fail-fast 和最小必要实现。只有实际输入边界才做校验，不增加无依据的空值防御、特判、fallback 或兼容分支。
- 工具执行使用后台原生入口，不操作桌面或浏览器界面，不弹出或切换终端窗口，不抢占用户焦点。文本与代码修改使用平台原生文件工具，不使用 Python 或 sed。
- 已明确的目标和授权直接执行，不重复提问。Git 提交保留正常钩子；未经用户明确要求，不执行重置、恢复、清理等破坏性回滚。

## 文档分工

- 根目录 `README.md` 面向使用 AI 创作游戏的人。用玩法示例说明创作者表达意图、AI 实现和验证的分工。快速开始使用当前可用的入口，在新生成的项目中验证。
- 工具仓库的 AI 协作提示、需求追踪操作、工程维护和提交流程写在本文件。生成项目的协作约定放在 `templates/game/AGENTS.md`，专项操作指南放在模板的 `.agents/skills/` 下。

## 工具仓库维护

- 在仓库根目录执行 `pnpm install --frozen-lockfile` 安装锁定依赖。修改源码后使用项目格式化入口 `pnpm run format -- <文件或目录>`，由锁定的 Prettier 按 `package.json` 配置格式化。禁止直接调用 `node_modules` 内部路径或其他临时旁路运行格式化工具。`pnpm run check` 检查工具源码，`pnpm run check:architecture` 根据 `architecture/model.c4` 自检源码分层和实际模块依赖，`pnpm test` 验证工程规则、SDK 生成和脚手架。`pnpm run check --json` 返回诊断数组，包含相对路径、行列、规则编号和修正建议。
- 检查独立游戏工程时，使用 `pnpm run check --project ../my-game --game-entry src/main.ts`。入口相对于项目目录解析。诊断 MK003 会给出从游戏入口到 Node 内置模块的依赖路径。
- `src/bootstrap` 负责装配。`inspection` 通过接口读取项目，运行时依赖不得指向 `cli`、`bootstrap` 和 `infrastructure`。`cli` 与 `infrastructure` 不互相引入，也不回引 `bootstrap`。
- 更新 SDK 输入时，在工具仓库运行 `pnpm run sync-sdk`。核对 `workspaces/maker-empty-sdk/` 与 `src/sdk/` 中的静态事实、声明和版本锁。修改脚手架时，同步核对 `src/workspace/ProjectScaffolder.ts` 的迁移白名单和 `test/sdk.test.mjs` 的独立预期清单。
- 需要检查需求图时使用 uv 和 `pnpm run requirements:build` 或 `pnpm run requirements:audit`。需求入口为 `requirements/index.rst`。
- `pnpm run hooks:install` 配置当前仓库的 `.githooks`。提交钩子从 Git 暂存树提取检查输入，使用本地依赖运行 `check`。排查工作区通过而提交失败的情况时，先核对暂存内容。
