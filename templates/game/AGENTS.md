# 游戏工作区

在 `requirements/index.rst` 记录行为、稳定 ID、实现和验收关系。保留用户原话。修改前先明确可观察的验收结果。

- 从 `src/main.ts` 进入游戏代码。作者文件放在 `src/`，运行时产物归 `build-artifacts/` 子模块。
- 在 `docs/maker-api.md` 查找 API 和来源，类型从 `maker` 导入。项目 SDK 快照位于 `.maker/sdk/`。
- 首次安装执行 `pnpm install --frozen-lockfile`。克隆后执行 `pnpm run hooks:install`。提交前执行 `pnpm run check` 和 `pnpm test`，根据需求 ID 附上运行时断言或界面截图。
