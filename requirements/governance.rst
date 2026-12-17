治理工具迁移
============

用户原话
--------

.. source:: 首次提出的迁移要求
   :id: req-governance-migration-source
   :status: approved

   | 我的需求正在被反复地 恶意对抗 在独立的工作区中 迁移Toolkit的治理工具主体过来 但是明确不要求把审计作为提交的门禁
   | AGENTS当中的纪律也按照当前场景需求迁移
   | 失控的对抗又在反复出现

.. source:: 对需求记录方式与治理工具的纠正
   :id: req-governance-sphinx-needs-source
   :status: approved

   | 谁他妈让你恶意篡改我的需求的啊? 我说 把现在仓库的这套脆弱垃圾扔了 全面采用sphinx-needs 且记录我的原话
   | 原话 原话到解读直到实现 锚定

需求解读
--------

.. interpretation:: 在独立工作区迁移 Toolkit 治理主体并保留原话追踪
   :id: interpretation-governance-migration
   :status: active
   :implements: req-governance-migration-source, req-governance-sphinx-needs-source

   在当前独立 Maker 工作区迁移 Toolkit 的通用治理工具主体，并将适用于当前工作区的 AGENTS 纪律一并迁入。需求记录必须保留用户原话，并从原话追踪到解读、架构/设计、实现和行为验证。审计可以作为治理工具显式运行，但不作为提交门禁。

.. interpretation:: 使用 Sphinx-Needs 作为唯一需求基线
   :id: interpretation-sphinx-needs-baseline
   :status: active
   :implements: req-governance-sphinx-needs-source

   本仓库需求以 Sphinx-Needs 原生 Need 为唯一基线。废止 OpenFastTrace Markdown 格式、`Covers`/`Needs` 文本标签和以其生成的追踪报告。每条需求来源保留用户原话。解读、设计、实现和测试分别使用带稳定 ID 的 Need，并使用图关系和源码锚点连接。需求图检查可独立执行，不得作为提交门禁。

架构与设计
------------

.. design:: Sphinx-Needs 需求与证据图
   :id: design-governance-trace
   :status: approved
   :implements: interpretation-governance-migration, interpretation-sphinx-needs-baseline

   `requirements/` 是唯一需求存放位置，Sphinx-Needs 负责解析原生 reStructuredText Need、验证 ID 与链接并生成关系图。原话 Need 链接到解读 Need，解读链接到设计 Need，设计与实现及行为测试通过 Need ID 和源码锚点相互关联。治理纪律以当前 Maker 项目的实际入口和目录为准，迁移 Toolkit 的通用原则，不引入 Toolkit 专属工作流、路径或门禁。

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

   Sphinx 与 Sphinx-Needs 由 `requirements/pyproject.toml` 锁定。`requirements/conf.py` 配置扩展和 Need 类型，`requirements/index.rst` 装配需求图。需求图命令由根 `package.json` 提供显式入口，不接入 `.githooks/`。

.. verification:: Sphinx-Needs 关系图可从实现和验证回溯到原话
   :id: test-governance-trace
   :status: planned
   :implements: req-governance-migration-source, req-governance-sphinx-needs-source, interpretation-governance-migration, interpretation-sphinx-needs-baseline, design-governance-trace, design-audit-boundary, impl-governance-checker, impl-sphinx-needs

   显式构建 Sphinx-Needs 关系图，确认每项用户原话均保留，所有 Need ID 唯一，关系目标有效，并且实现与行为验证能够沿图关系回溯至原话。

.. verification:: CLI 与检查服务返回相同的结构化诊断
   :id: verification-check-diagnostics
   :status: approved
   :implements: interpretation-governance-migration, design-governance-trace, impl-governance-checker

   `test/check.test.mjs` 验证 CLI 与检查服务对文件、规则、行列、修复建议和退出状态给出一致结果。

.. verification:: 提交钩子不运行需求审计
   :id: test-audit-not-commit-gate
   :status: approved
   :implements: interpretation-governance-migration, design-audit-boundary

   `.githooks/check-index.mjs` 只从暂存树运行 `maker-tool check`。根 `package.json` 的 `npm test` 和 CI 工作流不调用 Sphinx-Needs 构建或审计命令。
