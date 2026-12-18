# 游戏工作区

在 `requirements/index.rst` 记录行为、稳定 ID、实现和验收关系。保留用户原话。修改前先明确可观察的验收结果。

- 从 `src/main.ts` 进入游戏代码。作者文件放在 `src/`，运行时产物归 `build-artifacts/` 子模块。
- UI 作者文件使用静态 TSX，`pnpm run build` 固定投影到 `build-artifacts/assets/ui/` 的同相对路径。节点可显式提供唯一 `id` 供事件和逻辑绑定。
- 首次使用运行 `pnpm run maker:init -- <Maker CLI 绝对路径> --create --name <项目名>`，或用 `--app-id <ID>` 绑定已有项目。选择记录在根目录 `maker.json`。重复运行 `pnpm run maker:init -- <Maker CLI 绝对路径>` 使用原绑定。初始化不打开工作台。
- `pnpm run import -- assets/ui/<路径>.ui.json` 将 Maker 布局按同一路径导回 `src/<路径>.tsx`。
- 在 `docs/maker-api.md` 查找 API 和来源，类型从 `maker` 导入。项目 SDK 快照位于 `.maker/sdk/`。
- 首次安装执行 `pnpm install --frozen-lockfile`。克隆后执行 `pnpm run hooks:install`。提交前执行 `pnpm run check` 和 `pnpm test`，根据需求 ID 附上运行时断言或界面截图。
