# 游戏工作区

在 `src/main.ts` 导出 `Game` 类并实现 `public static start(): void`。编译器生成 Maker 的 `Start` 入口。使用 `import { UI } from 'maker/ui'` 调用 UrhoX UI，先 `UI.Init({ theme: 'default-dark' })`，再用 `UI.LoadJSON(shop)` 读取导入的页面，通过 `UI.SetRoot(page.GetRoot())` 显示。运行 `pnpm run typecheck` 刷新类型并检查引用。页面资源引用位置保存在 `.maker/ui-references/`，随工程保留。

在 `requirements/index.rst` 记录行为、稳定 ID、实现和验收关系。保留用户原话。修改前先明确可观察的验收结果。

- 从 `src/main.ts` 进入游戏代码。作者文件放在 `src/`，运行时产物归 `build-artifacts/` 子模块。
- UI 页面使用有类型的 TSX 模块。例如在 `src/pages/shop.tsx` 中写 `export default <Panel><Label text="商店" /></Panel>`，在 `src/main.ts` 中用 `import shop from './pages/shop.jsx'` 引用。NodeNext 将该导入解析到 TSX 源文件。构建时 `shop` 对应 Maker 资源路径 `ui/pages/shop.ui.json`，文件写入 `build-artifacts/assets/ui/pages/shop.ui.json`。节点可显式提供唯一 `id` 供事件和逻辑绑定。
- 支持文件集中在 `.maker/`。API 声明和 TSX 组件类型位于 `.maker/types/`，SDK 事实和生成入口位于 `.maker/sdk/`。通过项目的 `sync-sdk` 脚本重建 API 声明。组件类型随工具模板更新。禁止直接篡改支持文件、添加同名声明或放宽类型绕过检查。
- 将文件放在外层 `assets/` 中。例如 `import { assets } from 'maker/assets'` 后用 `assets['image/coin.png']` 引用 `assets/image/coin.png`。构建前生成 `.maker/types/maker-resources.d.ts` 和 `maker-registry.json`，资源按原相对路径复制并预加载。禁止在游戏代码中调用 Node 文件系统。
- 在 `src/components/ItemRow.tsx` 默认导出组件模板，其他页面可以直接使用 `<ItemRow />`。模块名须是唯一的组件名。编译器为主入口生成注册调用。内置组件定义按组件存放在 `.maker/types/ui/`，API 声明按来源存放在 `.maker/types/api/`，原文见 `.maker/sdk/src/sdk/facts/`。
- 首次使用运行 `pnpm run maker:init -- <Maker CLI 绝对路径> --create --name <项目名>`，或用 `--app-id <ID>` 绑定已有项目。首次成功后根目录 `maker.json` 保存 CLI 绝对路径和 appId。`pnpm run maker:init` 重放绑定，`pnpm run build -- --reinit` 先重建绑定再编译。普通 build 离线运行。初始化仅在 build-artifacts 内静默执行。
- `pnpm run import -- assets/ui/<路径>.ui.json` 将 Maker 布局按同一路径导回 `src/<路径>.tsx`。
- 在 `docs/maker-api.md` 查找 API 和来源，类型从 `maker` 导入。项目 SDK 快照位于 `.maker/sdk/`。
- 首次安装执行 `pnpm install --frozen-lockfile`。克隆后执行 `pnpm run hooks:install`。提交前执行 `pnpm run check` 和 `pnpm test`，根据需求 ID 附上运行时断言或界面截图。

## 运行与验收

- `pnpm run typecheck`、`pnpm run check` 和 `pnpm run build` 共用 TS、TSX、API 和资源分析。check 追加工程检查，build 写入产物。
- `pnpm run dev` 监视源码、资源和 tsconfig，修复错误后自动重建。按 Ctrl+C 停止。
- 绑定 Maker 后使用 `pnpm run verify --expect 断言标记` 进行无头验证。游戏用 `log.Write(LOG_INFO, '断言标记')` 单独记录成功断言。使用 `pnpm run preview --width 320 --height 568 --screenshot-frame 60` 获取截图。两者都先构建，支持 `--scenario` 标记输入和 `--runtime` 指定运行程序。
- 在 `.maker/verification/<运行 ID>/` 查看版本、哈希、日志、断言和截图。商店示例见 [examples/store](examples/store/README.md)。

环境变量统一在 `.maker/environment.mjs` 注册，工具脚本按用途调用。禁止在其他文件直接读写环境变量或自行拼装子进程环境。

## TSX 事件

在 TSX 中写 `<Button id="buy" onClick="$purchase" />`。运行 `pnpm run typecheck` 后，使用生成的 `MakerPageEvents['ui/shop.ui.json']` 为处理器对象标注类型，将它作为 `UI.LoadJSON(shop, handlers)` 的第二个参数。Maker 会将静态引用展开为同名函数。回调参数按各组件的声明检查，按钮收到自身和可选指针事件，滑块变化收到自身和数值。完整示例见 `examples/store/src/`。
