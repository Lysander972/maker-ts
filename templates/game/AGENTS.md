# TS 游戏工作区协作指南

在本目录执行项目命令。游戏逻辑、状态和事件处理只写 TypeScript，界面只写 TSX。Lua 只作为编译产物。禁止手写、复制或通过声明文件接入 Lua 玩法模块。

## 工作区与文件归属

术语见 `GLOSSARY.toml`。maker-ts 工作区是开发工具链的仓库，负责提供脚手架、编译器和 SDK。当前游戏的源码与运行产物分属以下两个工作区。

| 工作区           | 位置                          | 职责                                                                               |
| ---------------- | ----------------------------- | ---------------------------------------------------------------------------------- |
| TS 游戏工作区    | 当前根目录                    | 维护 `src/`、`assets/`、`requirements/` 和 `test/`，在这里运行检查、构建和验证命令 |
| Maker Lua 工作区 | 固定子目录 `build-artifacts/` | 由官方 Maker CLI 初始化的标准 Maker 工程，接收构建产物并交给 Maker Runtime 运行    |

`src/main.ts` 中导出的 `Game.start()` 编译为 Maker 启动入口。其他 TS 模块随入口编译到 `build-artifacts/scripts/`。例如，`src/pages/shop.tsx` 编译为 `build-artifacts/assets/ui/pages/shop.ui.json`。外层 `assets/` 的资源按相对路径复制到内层 `assets/`。

`config/assets.ts` 是可编辑的支持文件。直接修改 `assetConfig` 常量，`pnpm run dev` 会重新构建。路径相对 `assets/`。两项优化默认关闭。

- `prune.enabled` 开启裁剪。TS、TSX 的静态引用及 `keep` 里的路径或 glob 作为根，递归保留 JSON、JSONC、FSM、BlendSpace、glTF、XML 和 Spine 图集依赖。动态加载或外部工具引用的文件用 `keep: ['effects/**', 'data/shop.json']` 登记。
- `images.enabled` 开启图片压缩，`format` 可用 `'original'`、`'png'`、`'jpeg'` 或 `'webp'`，`quality` 为 1 到 100 的整数。默认原格式、质量 80。用 `exclude` 排除路径或 glob。单文件可设 `files: [{ path: 'ui/home.png', format: 'jpeg', quality: 65 }, { path: 'ui/icon.png', enabled: false }]`。保留名单和间接依赖保留原路径。编码后体积未减小或目标 JPEG 会丢失透明通道时沿用原图。Maker Runtime 1.43.0 实测无法用 Texture2D 加载 WebP，使用该运行时请选原格式或 JPEG。
- `pnpm run build` 输出静态资源总量、裁剪和压缩节省的字节数。`.maker/asset-report.json` 列出源文件、输出路径与各自大小。`verify` 和 `preview` 从官方客户端清单统计项目文件大小，包含脚本和 UI，排除远端资源，并与同项目上一次验收比较。

排查 Lua 报错时，用同次构建的同名 `.lua.map` 查回 TS 源文件和行号。例如，`scripts/main.lua` 对应 `scripts/main.lua.map`，映射中的源路径相对于映射文件所在目录解析。

修改玩法和界面时编辑外层源码。构建会重写产物。发现独立 Lua 提示时，根据提示路径检查文件来源，将需要保留的逻辑写入 TS，移除独立脚本。保留 Maker 官方库。

## 首次准备

1. 运行 `pnpm install --frozen-lockfile`。克隆后运行 `pnpm run hooks:install`。
2. 确认 `maker.json` 中的绑定。首次绑定时按项目情况选择一条命令，替换尖括号中的内容。

```powershell
pnpm run maker:init -- "<官方 maker.js 绝对路径>" --create --name "<游戏名>"
pnpm run maker:init -- "<官方 maker.js 绝对路径>" --app-id "<项目 ID>"
```

初始化调用官方 Maker CLI，只在 `build-artifacts/` 内建立标准工程。成功后外层 `maker.json` 保存 CLI 路径和项目 ID。已有绑定时用 `pnpm run maker:init` 重放。日常构建使用 `pnpm run build`，需要重新初始化并构建时运行 `pnpm run build -- --reinit`。

## 从需求到验收

1. **记录行为。** 在 `requirements/index.rst` 查找已有需求，记录创作者提出的目标、条件及可观察结果。给需求、实现和验证分别分配稳定 ID，用 `:implements:` 从验证关联到实现，再从实现关联到需求。例如 `GAME_ENTRY_TEST → GAME_ENTRY_IMPL → GAME_ENTRY`。在源码和测试中分别标注 `// @need implementation: GAME_ENTRY_IMPL` 与 `// @need verification: GAME_ENTRY_TEST`，新功能换用对应 ID。
2. **实现玩法。** 从 `src/main.ts` 进入。查阅 `docs/maker-api.md`，从 `maker` 导入 API。相对导入 TS 和 TSX 时省略扩展名，如 `import Shop from './pages/Shop'`。从 `maker/ui` 导入 `UI` 和类型，如 `ButtonClickHandler`、`Page`、`PointerEvent`。TSX 默认导出只返回静态 JSX 的函数组件，参考 `examples/store/src/shop.tsx`。用 `UI.LoadJSON(Shop, { purchase: button => button.SetDisabled(true) })` 绑定处理器，局部变量和回调使用类型推断。文件资源放进 `assets/`，构建生成静态索引白名单。TS 和 TSX 用 `import { assets } from 'maker/assets'` 和 `assets.ui.icon$png` 引用。文件主名与扩展名用单个 `$` 分隔，无扩展名以 `$` 结尾。目录按原名逐级访问。原名中的 `$`、非法标识符字符和非法首字符用 `$$` 加十六进制码点及下划线转义，按编辑器补全选择成员。动态选择从表中取值，传递资源用 `Asset` 类型。禁止直接导入文件、手写或拼接加载路径。遇到 MKOUTPUT 时，按报告中的来源和目标路径重命名冲突的源文件或目录，更新引用后重建。仅改变大小写或 Unicode 规范形式不能消除冲突。
3. **检查和构建。** 运行 `pnpm run typecheck`、`pnpm run check` 和 `pnpm test`，再运行 `pnpm run build`。持续开发可用 `pnpm run dev`。检查页面往返一致性时，用 `pnpm run import -- assets/ui/pages/shop.ui.json` 导回对应 TSX，核对差异并重建。该命令会写入源码，保留 `.maker/ui-references/` 中的资源引用信息。
4. **验证行为。** 在绑定的工程中运行 `pnpm run verify --expect <业务断言标记>`，标记须由游戏在行为验证成功后输出。涉及画面变化时，按下节检查实际截图。

## 视觉反馈在哪里

截图保存在 **TS 游戏工作区根目录** 下的 `.maker/verification/<运行 ID>/`。每次运行都有独立目录，以本次命令打印的“证据位于”路径为准。

1. 在游戏根目录运行 `pnpm run preview --mode both --scenario opening --width 390 --height 844 --screenshot-frame 60`。按验收目标选择视口和帧。要检查购买成功、游戏结束等状态，先让游戏或验收入口实际触发该状态。`--scenario` 只给报告命名。
2. 打开该目录的 `maker-evidence.json`，核对 `scenario`、`viewport`、`screenshotFrame`。将 `screenshots` 中的每条相对路径拼到该目录下，例如 `.maker/verification/<运行 ID>/screenshot.png`。用图片查看工具逐张检查文字是否截断、控件是否重叠或出界、操作后的画面是否符合预期。布局改动再用 320×568 窄屏复查。
3. 若没有截图，先核对运行模式。`verify` 和 `preview --mode validate` 只做无头验证。若启动失败、没有 `maker-evidence.json`，先看同目录 `result.json` 的 `error` 和 `next_step`，再查 `runtime.log`。若正在运行的 Web 试玩占用项目，保留试玩会话，用独立验收工程截图或等会话结束后再预览。按新运行 ID 复查。
4. 回复创作者时附上可直接打开的截图链接、场景、视口和实际观察结果，另列业务断言结果。对比多次运行时，用 `sourceHash` 和 `artifactHash` 核对源码和产物版本。

## 类型与资源

`.maker/types/` 保存 API 声明、组件类型和资源表。`.maker/sdk/` 保存 SDK 快照。用 `pnpm run sync-sdk` 重建 API 声明和手册。将可复用的 TSX 组件放入 `src/components/`，构建时自动注册。禁止改写生成的声明或添加同名声明绕过检查。
