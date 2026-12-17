# 工作区协作约定

- 提交直接运行仓库正常配置的 `git commit`，保留并执行提交钩子。禁止使用 `--no-verify`、覆盖 `core.hooksPath` 或其他方式绕过钩子。
- 避免重复、无效的检查和工具调用。每次操作都应直接推进当前目标，不重跑已通过且输入未变化的步骤。

## 需求与验证追踪

- `requirements/requirements.md` 是本仓库唯一的需求基线，使用 OpenFastTrace 原生 Markdown 格式。以 `feat`、`req` 等稳定 ID 和 `Covers`/`Needs` 维护双向追踪。
- 修改外部行为、CLI 契约或工作流时，先更新对应需求及追踪关系，再实现。不要为同一能力另建分散的需求文档。
- 行为验证继续使用普通 `node:test` 测试和 Maker Runtime 断言/截图。通过 OpenFastTrace 源码标签把实现与普通测试链接到需求。
- `npm test` 先运行 OpenFastTrace 追踪报告，再运行现有 `node:test` 套件。保持追踪报告无缺项、无重复 ID。
