# 工作区协作约定

- 提交直接运行仓库正常配置的 `git commit`，保留并执行提交钩子。禁止使用 `--no-verify`、覆盖 `core.hooksPath` 或其他方式绕过钩子。
- 避免重复、无效的检查和工具调用。每次操作都应直接推进当前目标，不重跑已通过且输入未变化的步骤。
- 优先复用已有工程、项目绑定、依赖、SDK、运行时和验证入口。禁止为同一任务重复建仓、复制整套工程或环境、重复安装、生成无关产物或额外跑无关流程。确需隔离时只临时放置有差异的文件，公共资源直接引用现有文件。验证完成即清理本次临时产物，仅保留交付所需的结果，不积累重复截图、日志、缓存和构建副本。

## 反复点名过的明确要求

- 从来没说过TS和Lua混写 没有任何混合!!!!!! 一直是非常明确地只写TS和TSX以利用其类型能力 没有任何歧义; 工具要做的事是把Lua当成转译产物,类似于TS编译器生成JS一样只是改成生成Lua
- 多项能力最终都会指向Maker本身的CLI,而不是已经有了还非得瞎发明.
- 很明确地是单向转译 而TSX和.ui.json文件之间的双向当中正向是业务需求 反向是为了验证一致才做的
- 本项目的治理工具的一部分会在TS工作区中出现 使得代码风格被约束 需求被追踪 起到辅助用户压制碎片化倾向的作用
- 禁止反复空转测试的行为 反复空转测试等同于恶意挥霍时间
- 需求在没有点名要什么"隔离"的时候 严禁挥霍磁盘和时间加戏!!!!! 恶意的拖延就是对抗!!!!!

## 语言风格

- 禁止长篇大论的企业模板套用行为,用户需要的是信息密度 能一句话说清楚的禁止车轱辘一整屏
- 禁止稻草人/煤气灯等等任何的歪曲用户需求的表述 用户的需求不需要被反复重新解释
- 禁止说教 尤其是拿着所谓"规范" 甚至把用户视为junior或者和Agent同等然后用"规范"去压迫的行为 用户是owner!!! 用户的需求是需求追踪的起点 解读和设计和最终的"规范"都是衍生物,衍生则有偷换风险 偷换的稻草人行为绝不能反向约束用户本身 更不能拿着幻觉产物说教
- 必须使用术语表 若缺乏规范可以在明确要求的前提下修订术语表条目 禁止生造垃圾词汇故意增加阅读难度以及滥用不知道从哪块源码里面随便挖出来的词就瞎扯而假设用户能看懂 拿着一个根本不是用户自己写的细枝末节去卡用户纯属是故意不让看懂的对抗行为
- 禁止凭空捏造环境不可用 尤其是什么所谓没有编辑工具之类的话 甚至借此提前停止的行为 这些都被视为对抗
- 禁止无端的防御性表达 这不是写学术论文 禁止无依据的限定语 以及任何基于幻觉的提前反驳

## 需求与验证追踪

- `requirements/` 使用 `@lilysandros/requirements-trace` 治理的需求图作为唯一基线。需求记录用中性、分层的表达保留持续有效的目标、范围、条件、约束与验收语义；合并重复要求，情绪表达、催办和临时操作指令不进入需求正文。解读与设计分别登记为有稳定 ID 的 Need，并以 `:implements:` 关系字段连接。
- 每项需求按“需求记录 → 解读 → 架构/设计 → 实现 → 行为验证”追踪。需求记录保留有效目标、范围、条件、约束和验收语义；解读、设计、实现和测试通过稳定 ID、需求图关系及源码锚点双向定位。不得遗漏有效要求或把设计选择写成用户要求。
- 修改外部行为、CLI 契约或工作流前，先在需求图中更新对应需求记录、解读、设计及关系，再实现。需求只维护在 `requirements/` 中。
- 行为验证使用普通 `node:test` 测试和 Maker Runtime 断言/截图。需求图报告核对链接完整性。
- TS、TSX 的需求锚点统一写在声明或语句前的一个多行 JSDoc 中。每行写一个 `@need implementation: ID` 或 `@need verification: ID`。已有 JSDoc 时将标签并入原块，保留说明和其他标签。
- 需求图构建与 `requirements-trace check` 作为可显式运行的治理工具。`requirements/ubproject.toml` 中 `workflow.audit` 为 `off`、`bdd` 为 `false`。审计不属于提交门禁，不得接入 Git 提交钩子或默认提交检查。
- 整理需求时保留必要语境和完整语义，避免逐字照录过程性表达。解读逐项追踪需求记录中的目标、范围、条件与约束，明确区分用户要求和设计选择。用户纠正后，按新要求更新需求记录、解读、设计及关系。历史由 Git diff 保留。
- 遵循 fail-fast 和最小必要实现。只有实际输入边界才做校验，不增加无依据的空值防御、特判、fallback 或兼容分支。
- 工具执行使用后台原生入口，不操作桌面或浏览器界面，不弹出或切换终端窗口，不抢占用户焦点。文本与代码修改使用环境提供的原生文件工具，不使用 Python 或 sed。
- 已明确的目标和授权直接执行，不重复提问。Git 提交保留正常钩子,明确禁止空转提交钩子的预演行为；未经用户明确要求，不执行重置、恢复、清理等破坏性回滚。

## 文档分工

- 根目录 `README.md` 面向使用 AI 创作游戏的人。用玩法示例说明创作者表达意图、AI 实现和验证的分工。快速开始使用当前可用的入口，在新生成的项目中验证。
- 工具仓库的 AI 协作提示、需求追踪操作、工程维护和提交流程写在本文件。生成项目的协作约定放在 `templates/game/AGENTS.md`，专项操作指南放在模板的 `.agents/skills/` 下。

## 工具仓库维护

处理 `test/games/<游戏>/` 时，把该游戏目录作为 TS 游戏工作区根目录，先读该目录的 `AGENTS.md`。所有项目操作都用 `maker-ts`。查绑定用 `maker-ts maker doctor`，生成图片用 `maker-ts maker image generate`。即使会话列出了独立 Maker MCP 工具，也按项目 CLI 执行。maker-ts 自动定位绑定、转换路径、检查配置并管理产物，无需进入 `build-artifacts/`、指定目标目录或改客户端配置。

### maker-ts 公开展示

- `origin/main` 指向私有仓库 `Lysander972/maker-ts-private`。本机 `maker` 保留原 TapTap 游戏远端。公开仓库 `Lysander972/maker-ts` 的唯一分支为 `public`，从 `/docs` 发布 GitHub Pages。
- 新克隆在安装依赖后运行 `pnpm run hooks:install`，再运行 `git remote add -t public --no-tags public git@github.com:Lysander972/maker-ts.git` 和 `git fetch public`，先获取已有公开历史。
- 在 `main` 维护根 README、网站及小游戏。提交后，`post-commit` 按 `.githooks/publication.ts` 的文件清单从提交更新独立的公开工作树。README 只取 `<!-- public:end -->` 之前的内容，内部源码链接保留文字。公开内容相同时不创建提交。手动同步入口为 `pnpm run public:sync`。
- 用 `git push origin main` 推送完整工程。用 `git push public public` 发布展示内容。`pre-push` 核对目标、分支、历史文件和当前发布内容。公开仓库保留 README、页面以及 blocks、merge、snake、sudoku 的源文件和测试。
- 在完整仓库运行 `pnpm run games:prepare` 生成四个小游戏共享的脚手架与类型索引。各游戏目录通过 `maker-ts check`、`npm test`、`maker-ts build` 检查和构建。运行 `maker-ts preview` 后，按输出路径查看 `maker-evidence.json` 内的截图。在根目录运行 `pnpm run test:author-flow`，各独立工程的截图位于 `.tmp/maker-evidence-<随机后缀>/<运行 ID>/`。

### 工具与检查

- Windows x64、Linux x64、macOS arm64 分别在本机运行 `pnpm run build:aot:windows`、`pnpm run build:aot:linux`、`pnpm run build:aot:macos`。独立程序用 `pnpm run test:aot` 验证。发布 npm 版直接执行 `pnpm run publish:npm`。命令按 package.json 的版本查重、构建、打包并一次上传三个平台共用的 maker-ts 包。只需本地打包时用 `pnpm run build:npm`。两个入口都从根 README 提取公开部分，将图标替换为 Pages 绝对地址并写入包根目录的 README.md。闭源程序和压缩包只留在 `_build/`，不进公开仓库或 CI。
- 无交互发布时，在发布机的凭据管理器里配置仅限 maker-ts 的 npm 细粒度写入令牌，开启 npm 的 `Bypass 2FA` 发布权限，通过环境变量 `NPM_TOKEN` 注入。未设置时复用用户 npm 登录。发布使用项目锁定的 npm CLI。交互终端可直接完成验证，后台没有令牌时通过 npm stage publish 上传待批准包。在交互终端再次运行 `pnpm run publish:npm`，脚本核对本地压缩包与待批准记录后调用 npm stage approve。后台重跑只报告已有记录。用 `pnpm run publish:npm --archive` 可复用已检查的当前版本压缩包。认证失败停止，禁止自动重复申请验证。已获 npm 成功回执的版本在 `_build/npm/` 保存 `.published.json`，重跑只查询公开状态。

- 在仓库根目录执行 `pnpm install --frozen-lockfile` 安装锁定依赖。修改源码后使用项目格式化入口 `pnpm run format -- <文件或目录>`，由锁定的 Prettier 按 `package.json` 配置格式化。禁止直接调用 `node_modules` 内部路径或其他临时旁路运行格式化工具。`pnpm run check` 检查工具源码，`pnpm run check:architecture` 或 `maker-ts architecture` 根据 `tools/architecture/` 自检源码分层和实际模块依赖，`pnpm test` 验证工程规则、SDK 生成和脚手架。`pnpm run check --json` 返回诊断数组，包含相对路径、行列、规则编号和修正建议。
- 检查独立游戏工程时，使用 `maker-ts check --project ../Game --game-entry src/main.ts`。入口相对于项目目录解析。诊断 MK003 会给出从游戏入口到 Node 内置模块的依赖路径。
- `src/bootstrap` 负责装配。`inspection` 通过接口读取项目，运行时依赖不得指向 `cli`、`bootstrap` 和 `infrastructure`。`cli` 与 `infrastructure` 不互相引入，也不回引 `bootstrap`。
- 更新 SDK 输入时，在工具仓库运行 `pnpm run sync-sdk`。核对 `workspaces/maker-empty-sdk/` 与 `src/sdk/` 中的静态事实、声明和版本锁。TS 游戏工作区使用 npm，模板依赖变动时在 `templates/game/` 运行 `npm install --package-lock-only`。修改脚手架时，同步核对 `src/workspace/ProjectScaffolder.ts` 的迁移白名单和 `test/sdk.test.ts` 的独立预期清单。
- 需要检查需求图时使用 `pnpm run requirements:build` 或 `pnpm run requirements:audit`（`requirements-trace` CLI）。需求入口为 `requirements/index.rst`，正文位于 `requirements/sources/`，配置为 `requirements/ubproject.toml`。构建后查看 `_build/requirements/local/graph/output/index.html` 和同目录的 `needs.json`。工具仓库与模板锁定同一 npm 发行版。
- `pnpm run hooks:install` 配置当前仓库的 `.githooks`。提交钩子从 Git 暂存树提取检查输入，使用本地依赖运行 `check`。排查工作区通过而提交失败的情况时，先核对暂存内容。
