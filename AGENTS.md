# 工作区协作约定

- 提交直接运行仓库正常配置的 `git commit`，保留并执行提交钩子。禁止使用 `--no-verify`、覆盖 `core.hooksPath` 或其他方式绕过钩子。
- 避免重复、无效的检查和工具调用。每次操作都应直接推进当前目标，不重跑已通过且输入未变化的步骤。
- CI 只负责 npm 发布。提交前在当前工作区按变更范围运行本地检查和测试，禁止用推送、派发或重跑 CI 试错。发布失败先读完整日志，按根因修复并在本地验证。禁止用一次性补丁、跳过检查、放宽断言或反复重跑掩盖故障。
- **禁止擅自隔离（硬性禁令）** 未经用户明确点名要求隔离，严禁自行隔离。开发、排查、测试和 CI 修复必须复用现有工作区、工程、配置、依赖、SDK、运行时和验证入口。禁止另建临时工程、隔离目录、工作树、容器或环境，禁止复制工程、配置或依赖来另跑一套验证。禁止以“确有必要”“避免影响”“方便复现”或工具建议为由自行例外。
- 禁止重复建仓、重复安装、生成无关产物或额外跑无关流程。验证完成即清理本次临时产物，仅保留交付所需的结果，不积累重复截图、日志、缓存和构建副本。

## 硬性禁令：禁止擅自兼容、回退和版本分叉

- **未经用户明确点名，禁止版本兼容。** 只有用户明确指定要兼容的版本和范围，才允许在该范围内实现兼容。历史代码、旧文档、旧依赖、已有测试或工具建议都不构成授权。
- **禁止以兼容为由添加或保留 fallback。** 当前入口、配置、依赖或 SDK 缺失、失效、版本不符时，直接报告实际来源和错误，修正源头。禁止静默切换到旧版、备用路径、旧命令、旧字段或内置副本，禁止用一次性补丁掩盖问题。
- **禁止新旧实现并存。** 同一工程的 SDK、命令、配置和实现各有唯一来源。升级时同步更新生成器、依赖清单、锁文件、调用方、测试和文档，删除被替代的实现、别名和读取路径。禁止为旧版本保留独立分支或另起一套实现。
- **架构测试必须验证实际来源。** 核对生成结果和运行时解析路径，覆盖当前来源缺失、旧版残留和多份副本。发现分叉直接失败并指出位置。禁止跳过检查、放宽断言或只比较两份可能一起过期的版本号。

## 反复点名过的明确要求

- **硬性禁止 NIH（Not Invented Here，重复造轮子）。** 所有功能、检查、测试和工作流在设计前先核对已有工程能力、官方原生支持和成熟外部依赖。已有成熟实现能满足需求时，必须直接复用其公开接口，禁止自行重写、复制源码、另建并行实现或用私有封装替代。某项默认策略不符合需求时，复用其余能力，只实现有明确依据的项目差异。确有缺口时，在设计中写明核对过的接口、具体缺口和最小自有实现范围。评审和修复时删除被替代的重复实现及旁路。

- 工具对自身开发启用全部规则，使用者通过官方配置自行决定规则、选项、严重程度、插件和白名单。游戏模板只提供可修改的推荐起点。禁止将工具仓库自检要求强加给用户工程，禁止恢复或另行执行用户已经修改、关闭、删除的推荐配置。
- 已有官方入口、原生支持、通用规范和明确的标准配置文件位置时，必须直接采用。禁止自造私有配置字段、配置加载器、规则开关或其他旁路替代官方机制。ESLint 使用工程自己的 eslint.config.* 和官方执行入口，禁止在 package.json 的 maker 字段另设 ESLint 配置协议，禁止通过程序内追加规则覆盖用户选择。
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

- `docs/requirements/` 使用 `@lilysandros/requirements-trace` 治理的需求图作为唯一基线。需求记录用中性、分层的表达保留持续有效的目标、范围、条件、约束与验收语义；合并重复要求，情绪表达、催办和临时操作指令不进入需求正文。解读与设计分别登记为有稳定 ID 的 Need，并以 `:implements:` 关系字段连接。
- 每项需求按“需求记录 → 解读 → 架构/设计 → 实现 → 行为验证”追踪。需求记录保留有效目标、范围、条件、约束和验收语义；解读、设计、实现和测试通过稳定 ID、需求图关系及源码锚点双向定位。不得遗漏有效要求或把设计选择写成用户要求。
- 修改外部行为、CLI 契约或工作流前，先在需求图中更新对应需求记录、解读、设计及关系，再实现。需求只维护在 `docs/requirements/` 中。
- 行为验证使用普通 `node:test` 测试和 Maker Runtime 断言/截图。需求图报告核对链接完整性。
- TS、TSX 的需求锚点统一写在声明或语句前的一个多行 JSDoc 中。每行写一个 `@need implementation: ID` 或 `@need verification: ID`。已有 JSDoc 时将标签并入原块，保留说明和其他标签。
- 需求图构建与 `requirements-trace check` 作为可显式运行的治理工具。`docs/requirements/ubproject.toml` 中 `workflow.audit` 为 `off`、`bdd` 为 `false`。审计不属于提交门禁，不得接入 Git 提交钩子或默认提交检查。
- 整理需求时保留必要语境和完整语义，避免逐字照录过程性表达。解读逐项追踪需求记录中的目标、范围、条件与约束，明确区分用户要求和设计选择。用户纠正后，按新要求更新需求记录、解读、设计及关系。历史由 Git diff 保留。
- 遵循 fail-fast 和最小必要实现。只有实际输入边界才做校验，不增加无依据的空值防御、特判、fallback 或兼容分支。
- 工具执行使用后台原生入口，不操作桌面或浏览器界面，不弹出或切换终端窗口，不抢占用户焦点。文本与代码修改使用环境提供的原生文件工具，不使用 Python 或 sed。
- 已明确的目标和授权直接执行，不重复提问。Git 提交保留正常钩子,明确禁止空转提交钩子的预演行为；未经用户明确要求，不执行重置、恢复、清理等破坏性回滚。

## 文档分工

- 根目录 `README.md` 面向使用 AI 创作游戏的人。用玩法示例说明创作者表达意图、AI 实现和验证的分工。快速开始使用当前可用的入口，在新生成的项目中验证。
- 工具仓库的 AI 协作提示、需求追踪操作、工程维护和提交流程写在本文件。生成项目的协作约定放在 `templates/game/AGENTS.md`，专项操作指南放在模板的 `.agents/skills/` 下。

## 工具仓库维护

处理 `test/games/<游戏>/` 时，把该游戏目录作为 TS 游戏工作区根目录，先读该目录的 `AGENTS.md`。游戏项目使用开发依赖，安装用 `npm ci --include=dev`，命令用 `npm run <命令>`。用 `npm run maker -- doctor` 查看当前工作区。容器内生成图片直接调用宿主 `generate_image`，本地用 `npm run maker -- image generate`。本地即使会话列出了独立 Maker MCP 工具，也按项目 CLI 执行。maker-ts 自动定位绑定、转换路径、检查配置并管理产物，无需进入 `scripts/` 或 `built-assets/`、指定目标目录或改客户端配置。

**已在远端工作区开发**（Linux 且项目根目录存在 `.cli/UrhoXRuntime`）时，先用工作区 CLI 编译。编译成功后 CLI 自动调用 Maker 构建在线预览，默认参数为 `{"scriptsPath":"scripts","entry":"main.lua"}`。以本次成功回执和 `dist/latest.json` 核对在线预览。`maker submit` 只提交当前仓库，无需执行 `git push` 或额外同步。

云端云服务由 maker-ts CLI 调用官方 Maker 内置代理。代理从宿主注入的 PROXY_CONFIG 读取会话配置，在同一 CLI 进程内通过 TapTapMCPProxy 调用上游 MCP，复用官方参数、重试、进度和回执处理。Agent 不再额外调用工具，也不重复传输参数。缺少 PROXY_CONFIG 时立即报告配置错误。其他环境继续使用本地 CLI。

发布资料测试独立核对原图的存在、大小和尺寸。`assets.screenshots` 按预期原图数量和顺序逐槽验证。非空值必须等于对应的项目相对路径，使用 `/` 分隔，拒绝绝对路径、反斜杠、空段、`.` 和 `..` 段。空字符串只在 `assets.screenshot_urls[i]` 和 `dc_publish_sync.baseFields.screenshot_urls[i]` 相同且能解析为有主机名的 HTTPS 地址时成立。描述和视频 ID 有差异时先只读核对开发者中心草稿，保留本地待发布修改，禁止用同步基线直接覆盖。

### 按设备与任务分配时间

- 先用 `node -p "require('node:os').availableParallelism()"` 读取进程可用并行度。Linux 再看当前 cgroup 的 `cpu.max`，有限额时用配额除以周期，和可用并行度取小值，保留小数。按可用内存和单任务峰值限制同时运行的任务数。单核或不足一核时 CPU 任务串行。
- 复用同一设备、相近输入的正常执行记录，分开记录冷启动、CPU 秒和墙钟耗时。单线程检查、依赖前一步输出的构建按顺序累加，单线程 CPU 秒除以 `min(1, 可用核数)`。只有独立任务才并发。并行阶段用 `max(最长依赖链耗时, 总 CPU 秒 / 有效并行度)` 估算下界。有效并行度取可用核数、实际工作线程数、独立任务数和内存容许并发数的最小值，按实际吞吐修正。已有墙钟样本直接使用，避免重复除以核数或重复计算启动。
- I/O 按实测排队和首字节等待、剩余字节数除以持续吞吐量、服务端处理时间估算。共享带宽按总量算，独立重叠阶段取最长，只累加关键路径上未重叠的等待。按同类记录的慢端耗时或实测波动留余量，遵守服务和宿主硬上限。
- 缺少记录时直接在后台运行本次任务，按进度更新剩余时间。单次等待窗口到期继续等待同一进程。宿主有单命令硬上限时从开始就用可续等的后台执行入口。长时间无进度时核对 CPU、I/O、日志和退出状态，避免用固定秒数判定失败或重跑。

### maker-ts 开源仓库

- GitHub 仓库 `Lysander972/maker-ts` 的 `main` 分支保存完整工具链源码。GitHub Pages 从 `/docs` 发布。本机 `maker` 远端可继续保留 TapTap 游戏项目绑定。根目录 `LICENSE` 和 `docs/gpl-3.0.txt` 随 npm 包一起交付。
- README 在 `<!-- public:end -->` 之前的内容进入 npm 发行包和对外文案；之后保留进一步的操作和维护说明。`src/maintenance/publication.ts` 提取 npm 文案并将源码链接指向 GitHub main。
- 官方仓库 `main` 的 package.json 或 npm.yml 更新时，`.github/workflows/npm.yml` 检查版本。已公开的版本只查询 registry。新版本由 prepare 保存归档，publish 通过 npm Trusted Publishing（OIDC）运行 `pnpm run publish:npm --archive`。本地使用 `pnpm run build:npm` 打包，手动发布从 GitHub Actions 派发该工作流。公开页面随附上游 Maker CLI 的 MIT 许可原文，更新依赖时从发行包 LICENSE 同步到 `docs/maker-cli-license.txt` 并核对版本和署名。自有代码采用 LGPL-3.0-only，仓库和 npm 包随附根目录 LICENSE，不建立标签或 Release。
- 在完整仓库运行 `pnpm run games:prepare` 生成四个小游戏共享的脚手架与类型索引。各游戏目录通过 `npm run check`、`npm test`、`npm run build` 检查和构建。运行 `npm run test:visual` 后，按输出路径查看 `maker-evidence.json` 内的截图。在根目录运行 `pnpm run test:author-flow`，各独立工程的截图位于 `.tmp/maker-evidence-<随机后缀>/<运行 ID>/`。

### 工具与检查

- 引擎 Lua SDK 的上游可能随时变更。任何以 Lua SDK 声明缺陷或不可靠行为为依据的手工补丁，都必须登记对应的真实引擎复现用例。测试须在当前引擎复现原声明的具体缺陷，并验证修正后的行为，才能证明该补丁仍然合法。用例缺失、证据缺失、缺陷无法复现、修正验证失败或用例与补丁失配均须使测试失败。不得用注释、历史日志、模拟对象、静态声明检查或跳过测试替代本次真实引擎执行。上游修复后同步删除失效补丁及其用例，重新生成 SDK。

- 正式编译按 `design-standard-tstl` 保留 TSTL 的调用、继承和运行库行为。游戏 Lua 的 AOT 优化暂停开发，仅在 `pnpm run test:tstl-aot` 中按 `dsn-tstl-aot` 装配实验插件，不接入常规编译、默认测试或用户配置。禁止修改依赖源码或在文件读写回调中打补丁。新增基准输入在 `test/tstl-cases.ts` 按参数生成。

- Windows x64、Linux x64、macOS arm64 分别在本机运行 `pnpm run build:aot:windows`、`pnpm run build:aot:linux`、`pnpm run build:aot:macos`。独立程序用 `pnpm run test:aot` 验证。CI 先按 package.json 版本查重，使用 esbuild 打包三平台入口。锁定的 npm CLI 在 dry-run 中明确确认 OIDC 交换成功后才直接发布。认证失败时核对 npm 的 maker-ts 绑定为 Lysander972/maker-ts、npm.yml、环境 npm、允许 npm publish。修复后仅重跑失败的 publish 作业，复用 prepare 的同一归档。只需本地打包时用 `pnpm run build:npm`。发行说明从根 README 提取公开部分，将图标替换为 Pages 绝对地址。Bun AOT 二进制和 npm 压缩包只留在 `_build/`，不提交到 Git。
- 自动发布只用 GitHub Actions 的 `npm` 环境和 `id-token: write` 直接执行 npm publish。官方仓库为 `Lysander972/maker-ts`，工作流为 `npm.yml`。认证失败停止上传。已获回执的版本只核对 registry 与归档完整性。升级时同步 package.json 与 SDK 的 generatorVersion。游戏依赖从工具清单生成，锁文件由目标工程的 npm 生成。

- 在仓库根目录执行 `pnpm install --frozen-lockfile` 安装锁定依赖。首次从源码调用 Maker 或更新内置库后运行 `pnpm run build:maker`。npm 归档构建会自行生成内置库。修改源码后使用项目格式化入口 `pnpm run format -- <文件或目录>`，由锁定的 Prettier 按 `package.json` 配置格式化。禁止直接调用 `node_modules` 内部路径或其他临时旁路运行格式化工具。`pnpm run check` 检查工具源码，`pnpm run check:architecture` 根据 `docs/architecture/` 自检源码分层和实际模块依赖，`pnpm test` 验证工程规则、SDK 生成和脚手架。`pnpm run check -- --json` 返回诊断数组，包含相对路径、行列、规则编号和修正建议。
- 用 `pnpm run jscpd` 检查 `src/` 的重复代码，与游戏模板的 `npm run check:duplicates` 共用 `templates/game/.jscpd.json`。
- 检查独立游戏工程时，使用 `pnpm run check -- --project ../Game --game-entry src/main.ts`。入口相对于项目目录解析。Native Method 由 Packages 中的独立 ESLint 包判定；maker-ts 不按 Node 模块名整表禁用。
- `src/bootstrap` 负责装配。`inspection` 通过接口读取项目，运行时依赖不得指向 `cli`、`bootstrap` 和 `infrastructure`。`cli` 与 `infrastructure` 不互相引入，也不回引 `bootstrap`。
- 运行 `pnpm run sync-sdk` 和 `pnpm run sync-ui` 时，通过内置 Maker 查询上游版本。按 `src/sdk/maker-sdk.lock.json` 的 sourceVersion 获取官方开发包，核验归档 SHA-256 和包内版本。同一进程在内存中共享开发包和已修正声明。`sync-sdk` 将供查阅的生效声明输出到 `_build/sdk/.emmylua/`。升级时核对官方版本、归档、声明、库和文档，更新版本锁并复核补丁、UI 扫描结果和生成物。TS 游戏工作区使用 npm，模板依赖由 MakerPackage.gameManifest 从根清单选取。修改脚手架时，同步核对 `src/workspace/ProjectScaffolder.ts` 的迁移白名单和 `test/sdk.test.ts` 的独立预期清单。
- 需要检查需求图时使用 `pnpm run requirements:build` 或 `pnpm run requirements:audit`（`requirements-trace` CLI）。需求入口为 `docs/requirements/index.rst`，正文位于 `docs/requirements/sources/`，配置为 `docs/requirements/ubproject.toml`。构建后查看 `_build/requirements/local/graph/output/index.html` 和同目录的 `needs.json`。工具仓库与模板锁定同一 npm 发行版。
- `pnpm run hooks:install` 配置当前仓库的 `.githooks`。提交钩子直接在当前工作区执行 `check --stages all`，复用工程配置和本地依赖。
