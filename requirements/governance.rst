治理工具迁移
============

需求记录
--------

.. source:: 首次提出的迁移要求
   :id: req-governance-migration-source
   :status: approved

   #. 将 Toolkit 治理工具主体迁移到独立工作区。
   #. 按当前场景迁移 AGENTS 中适用的协作约定。
   #. 需求审计作为显式治理工具运行，不作为提交门禁。

.. source:: 对需求记录方式与治理工具的纠正
   :id: req-governance-sphinx-needs-source
   :status: approved

   #. 采用 Sphinx-Needs 作为唯一需求追踪基线。
   #. 建立从需求记录、解读到设计、实现和验证的可追踪关系。
   #. 需求记录写持续有效的需求和原则，用中性表达保留目标、范围、条件、约束和验收语义，不逐字照录会话原话、情绪或催办。

需求解读
--------

.. interpretation:: 建立 Maker 工程检查与需求追踪
   :id: interpretation-governance-migration
   :status: active
   :implements: req-governance-migration-source, req-governance-sphinx-needs-source

   Maker 在本仓库维护工程检查与工作区协作约定。需求记录保留持续有效的目标、范围、条件、约束和验收语义，并追踪到解读、架构/设计、实现和行为验证。审计可以作为治理工具显式运行，但不作为提交门禁。

.. interpretation:: 使用 Sphinx-Needs 作为唯一需求基线
   :id: interpretation-sphinx-needs-baseline
   :status: active
   :implements: req-governance-sphinx-needs-source

   本仓库需求以 Sphinx-Needs 原生 Need 为唯一基线。需求记录写需求和原则：用中性、分层表达保留持续有效的目标、范围、条件、约束和验收语义，合并重复要求。不逐字照录会话原话，不把情绪表达、催办或临时操作指令写入需求正文。解读、设计、实现和测试分别使用带稳定 ID 的 Need，并使用图关系和源码锚点连接。需求图检查可独立执行，不得作为提交门禁。

架构与设计
------------

.. design:: Sphinx-Needs 需求与证据图
   :id: design-governance-trace
   :status: approved
   :implements: interpretation-governance-migration, interpretation-sphinx-needs-baseline

   `requirements/` 是唯一需求存放位置，Sphinx-Needs 负责解析原生 reStructuredText Need、验证 ID 与链接并生成关系图。Need ID 使用小写字母开头的小写字母、数字和连字符，`requirements/conf.py` 配置对应校验表达式。中性需求记录链接到解读 Need，解读 Need 链接到设计 Need，设计与实现及行为测试通过 Need ID 和源码锚点相互关联。需求记录允许在不改变有效语义的前提下归纳表达，后续纠正通过更新需求记录及关系落实，历史由 Git diff 保留。工程检查以 Maker 的入口和目录为准。

.. design:: 审计运行边界
   :id: design-audit-boundary
   :status: approved
   :implements: interpretation-governance-migration, interpretation-sphinx-needs-baseline

   需求图构建与审计由显式命令运行。提交钩子保持仓库现有暂存内容检查，不调用需求审计或需求图构建作为提交条件。

实现与验证
----------

.. implementation:: Maker 治理检查器承载迁移后的通用规则
   :id: impl-governance-checker
   :status: approved
   :implements: design-governance-trace

   治理检查实现位于 `src/inspection/`、`src/inspection/rules/` 和 `src/infrastructure/CloneScanner.ts`，通过 `maker-tool check` 运行。迁移与补充规则前核对现有实现，保留单一实现入口。具体规则的修改需以对应需求 Need 链接到实现。

.. implementation:: Sphinx-Needs 显式构建入口
   :id: impl-sphinx-needs
   :status: approved
   :implements: design-governance-trace, design-audit-boundary

   Sphinx 与 Sphinx-Needs 由 `requirements/pyproject.toml` 锁定。`requirements/conf.py` 配置扩展、Need 类型和仓库稳定 ID 格式，`requirements/index.rst` 装配需求图。需求图命令由根 `package.json` 提供显式入口，不接入 `.githooks/`。

.. verification:: Sphinx-Needs 关系图可从实现和验证回溯到需求记录
   :id: test-governance-trace
   :status: planned
   :implements: req-governance-migration-source, req-governance-sphinx-needs-source, interpretation-governance-migration, interpretation-sphinx-needs-baseline, design-governance-trace, design-audit-boundary, impl-governance-checker, impl-sphinx-needs

   显式构建 Sphinx-Needs 关系图，确认需求记录语义完整，所有 Need ID 唯一，关系目标有效，并且实现与行为验证能够沿图关系回溯至需求记录。

.. verification:: CLI 与检查服务返回相同的结构化诊断
   :id: verification-check-diagnostics
   :status: approved
   :implements: interpretation-governance-migration, design-governance-trace, impl-governance-checker

   `test/check.test.ts` 验证 CLI 与检查服务对文件、规则、行列、修复建议和退出状态给出一致结果。

.. verification:: 提交钩子不运行需求审计
   :id: test-audit-not-commit-gate
   :status: approved
   :implements: interpretation-governance-migration, design-audit-boundary

   `.githooks/check-index.ts` 只从暂存树运行 `maker-tool check`。根 `package.json` 的 `pnpm test` 和 CI 工作流不调用 Sphinx-Needs 构建或审计命令。

空值兜底检查
------------

.. source:: 加强空值兜底检查
   :id: req-fallback-source
   :status: approved

   fallback 必须显式登记。测试使用 TypeScript，禁止将实现或测试拆成 mjs 脚本绕过类型约束，检查与提交门禁必须拦截此类旁路。只有证实某处必须使用 .mjs 时，才将该文件列入白名单。

.. interpretation:: 受管实现与测试逐处登记空值兜底
   :id: interpretation-fallback
   :status: active
   :implements: req-fallback-source

   实现、测试、辅助模块与工程入口均使用 TypeScript 并接受类型检查，目录和文件名不产生豁免。MK056 检查空值兜底。每个 ``??``、``??=`` 或 ``Option.getOrElse`` 都需要所属函数声明、方法、构造器或访问器上的一条带理由的 ``@fallback``。空理由、错位登记和未登记的运算符均报告违规。嵌套函数不能借用外层登记。

   .mjs 例外须有可复现的技术依据，仅适用于已证实无法改用 TypeScript 的文件。

.. design:: 检查登记和工程源码语言
   :id: design-fallback
   :status: approved
   :implements: interpretation-fallback

   MK056 按所属函数核对登记，拒绝多余登记。MK058 在工程树与暂存树中拒绝 JavaScript 源文件，包括任意子目录中的 mjs、cjs、js、jsx。工具和生成工程对 Node 端测试与脚本执行严格类型检查，保持游戏编译范围独立。生成工程的构建与检查模块共享 .maker/tool/src 目录以保留相对类型导入。

   出现首个必要例外时，在 MK058 中按工程相对路径逐文件登记并注明依据。禁止按目录或通配符放行。例外仍接受 MK056 检查。

.. implementation:: 检查服务统一调度 MK056
   :id: impl-fallback
   :status: approved
   :implements: design-fallback

   TypeScriptProject 枚举脚本并检查类型，CheckService 报告语言违规，两个提交钩子提取暂存脚本，StyleInspection 调用 StructuralRules 中的空值兜底检查。

.. verification:: 通过检查服务和 CLI 验证 MK056
   :id: verification-fallback
   :status: approved
   :implements: impl-fallback, design-fallback

   验证嵌套脚本、测试类型错误和多余登记被拦截。在混合工程中核对未登记运算符的文件和行列、登记次数及作用域，验证脚本文本中的示例不触发诊断，CLI 对违规返回退出码 1。

Maker 检查器命名与代码归属
--------------------------

.. source:: 清理旧项目名称及第三方归属说明
   :id: req-maker-naming-source
   :status: approved
   :implements: feat-maker-toolchain-1

   | 接着消除QuillKit和Toolkit痕迹 扯什么防御性的脑残"授权"啊?作者都是我自己!!! 授权个屁啊 我自己写的!!!!!!!

.. interpretation:: 作者自有代码由 Maker 工程直接维护
   :id: interpretation-maker-naming
   :status: active
   :implements: req-maker-naming-source

   清除旧项目的命名、路径、对照命令和误列的第三方代码说明。保留检查行为和测试覆盖。

.. design:: 统一项目诊断及本地回归
   :id: design-maker-naming
   :status: approved
   :implements: interpretation-maker-naming, design-governance-trace

   通用诊断统一以 MK 开头并保留数字，ESLint 插件使用 maker 前缀。使用本地结构规则样本和含环依赖图验证检查行为。

.. implementation:: 统一检查服务和脚手架的规则命名
   :id: impl-maker-naming
   :status: approved
   :implements: design-maker-naming

   src/inspection 实现并注册规则。作者工作区的检查器按白名单使用同一份源码。

.. verification:: 本地样本、依赖图和生成项目验证
   :id: verification-maker-naming
   :status: approved
   :implements: impl-maker-naming, design-maker-naming

   test/check.test.ts 对照 107 组样本的诊断编号与数量，验证含环依赖图的最短路径。test/sdk.test.ts 核对项目检查器和提交钩子的诊断。

.. source:: 环境变量集中管理
   :id: req-environment-registry
   :status: approved

   环境变量必须集中注册和管理，禁止分散读取、修改或在各处拼装子进程环境。

.. interpretation:: 环境读写边界
   :id: interpretation-environment-registry
   :status: active
   :implements: req-environment-registry

   工具、测试和生成工程共享声明与用途。调用方按用途使用，新增变量在同一处登记。子进程配置不得修改父进程环境。

.. design:: 按用途提供环境配置
   :id: design-environment-registry
   :status: approved
   :implements: interpretation-environment-registry

   模板中的环境模块作为单一来源，随脚手架交付。以具名方法读取 Windows 系统目录，构造静默初始化与独立测试的子进程环境。工程检查和提交钩子拒绝绕过注册入口。

.. implementation:: 共享注册模块与检查规则
   :id: impl-environment-registry
   :status: active
   :implements: design-environment-registry

   .maker/environment.ts 统一环境变量和子进程策略。maker-process/environment 定位未授权访问。

.. verification:: 环境隔离与旁路诊断
   :id: verification-environment-registry
   :status: active
   :implements: impl-environment-registry

   验证具名配置、父进程隔离、静默初始化和独立测试进程，检查 TS、TSX、脚本中的直接访问、解构、别名和子进程覆盖。

TSX 静态页面不参与代码重复扫描
------------------------------

.. source:: TSX 重复扫描排除
   :id: req-tsx-duplicate-exclusion-source
   :status: approved
   :implements: feat-maker-toolchain-1

   TSX 页面是静态 UI 布局。重复检查不得把 TSX 页面结构当成玩法或工具逻辑重复。模板工程和 Toolkit 库本身都必须排除 TSX 文件，和 reference、import 等支持文件边界保持一致。

.. interpretation:: 重复检查只比较可执行 TypeScript
   :id: interpretation-tsx-duplicate-exclusion
   :status: active
   :implements: req-tsx-duplicate-exclusion-source

   jscpd 只检查参与工具和玩法逻辑的 TypeScript 文件。TSX 仍接受语法、类型、资源和 UI 契约检查，不进入代码重复扫描。

.. design:: CloneScanner 的 TSX 文件边界
   :id: design-tsx-duplicate-exclusion
   :status: approved
   :implements: interpretation-tsx-duplicate-exclusion

   CloneScanner 在调用 jscpd 前过滤 .tsx 文件，并将扫描格式限定为 TypeScript。Toolkit 源码和 ProjectScaffolder 交付给模板工程的同一份检查器采用相同规则。

.. implementation:: 实现 TSX 重复排除
   :id: impl-tsx-duplicate-exclusion
   :status: active
   :implements: design-tsx-duplicate-exclusion

   src/infrastructure/CloneScanner.ts 过滤 .tsx 文件并使用 TypeScript 扫描格式。ProjectScaffolder 将该检查器复制到新建工程的 .maker/tool/src/infrastructure/CloneScanner.ts。

.. verification:: 验证 Toolkit 与模板检查器
   :id: verification-tsx-duplicate-exclusion
   :status: active
   :implements: impl-tsx-duplicate-exclusion, design-tsx-duplicate-exclusion

   test/check.test.ts 验证 TSX 静态页面不产生 jscpd 诊断，TypeScript 重复仍产生诊断。test/sdk.test.ts 核对脚手架交付的 CloneScanner 保留相同的 TSX 排除规则。
