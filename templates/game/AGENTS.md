# TS 游戏工作区协作指南

在本目录执行项目命令。游戏逻辑、状态和事件处理只写 TypeScript，界面只写 TSX。Lua 只作为编译产物。禁止手写、复制或通过声明文件接入 Lua 玩法模块。

## 工作区与文件归属

术语见 `GLOSSARY.toml`。maker-ts 工作区是开发工具链的仓库，负责提供脚手架、编译器和 SDK。当前游戏的源码与运行产物分属以下两个工作区。

| 工作区           | 位置                          | 职责                                                                               |
| ---------------- | ----------------------------- | ---------------------------------------------------------------------------------- |
| TS 游戏工作区    | 当前根目录                    | 维护 `src/`、`assets/`、`requirements/` 和 `test/`，在这里运行检查、构建和验证命令 |
| Maker Lua 工作区 | 固定子目录 `build-artifacts/` | 由内置 Maker 库初始化的标准 Maker 工程，接收构建产物并交给 Maker Runtime 运行      |

`src/main.ts` 中导出的 `Game.start()` 编译为 Maker 启动入口。其他 TS 模块随入口编译到 `build-artifacts/scripts/`。例如，`src/pages/shop.tsx` 编译为 `build-artifacts/assets/ui/pages/shop.ui.json`。外层 `assets/` 的资源按相对路径复制到内层 `assets/`。

`config/assets.ts` 是可编辑的支持文件。直接修改 `assetConfig` 常量，`pnpm run dev` 会重新构建。路径相对 `assets/`。两项优化默认关闭。

- `prune.enabled` 开启裁剪。TS、TSX 的静态引用及 `keep` 里的路径或 glob 作为根，递归保留 JSON、JSONC、FSM、BlendSpace、glTF、XML 和 Spine 图集依赖。动态加载或外部工具引用的文件用 `keep: ['effects/**', 'data/shop.json']` 登记。
- `images.enabled` 开启图片压缩，`format` 可用 `'original'`、`'png'`、`'jpeg'` 或 `'webp'`，`quality` 为 1 到 100 的整数。默认原格式、质量 80。用 `exclude` 排除路径或 glob。单文件可设 `files: [{ path: 'ui/home.png', format: 'jpeg', quality: 65 }, { path: 'ui/icon.png', enabled: false }]`。保留名单和间接依赖保留原路径。编码后体积未减小或目标 JPEG 会丢失透明通道时沿用原图。Maker Runtime 1.43.0 实测无法用 Texture2D 加载 WebP，使用该运行时请选原格式或 JPEG。
- `pnpm run build` 输出静态资源总量、裁剪和压缩节省的字节数。`.maker/asset-report.json` 列出源文件、输出路径与各自大小。`verify` 和 `preview` 按本地运行目录统计脚本和资源，排除 .map 和 .meta，与同项目上一次验收比较。发布包体看发布清单。

修改玩法和界面时编辑外层源码。构建会重写产物。发现独立 Lua 提示时，根据提示路径检查文件来源，将需要保留的逻辑写入 TS，移除独立脚本。保留 Maker 官方库。

## 选择技能

从 [.agents/skills/README.md](.agents/skills/README.md) 按任务选用技能。改玩法先看 maker-game-change，查类型用 maker-sdk-lookup，绑定、预览和定位项目命令用 taptap-maker-local。画布生成的候选资源经核对后放回外层 assets/，通过 TS 或 TSX 引用并重建。

## 首次准备

1. 运行 `pnpm install --frozen-lockfile`。克隆后运行 `pnpm run hooks:install`。
2. 本地构建和运行可直接使用。用 `pnpm run maker runtime status` 查原生引擎，缺少时运行 `pnpm run maker runtime install`。需要云端项目时按实际目标绑定。

```powershell
pnpm run maker init --app-id "<项目 ID>"
pnpm run maker init --create --name "<游戏名>"
```

新建与绑定二选一。需要登录时通过标准输入向 `pnpm run maker login --pat-stdin` 提供 PAT，禁止把凭据写进参数、文件或日志。`maker.json` 只保存 appId。已有绑定用 `pnpm run maker init` 复用或恢复，恢复后立即构建用 `pnpm run maker build --reinit`。

项目已内置 [Maker CLI](https://www.npmjs.com/package/@taptap/maker/v/0.0.47) 的库，许可见 [.maker/vendor/LICENSE](.maker/vendor/LICENSE) 和[第三方声明](.maker/vendor/THIRD_PARTY_NOTICES.md)。技能和协作指南只在外层维护。无需全局安装、启动 MCP 服务或修改 IDE 注册。

## 项目命令

在 TS 游戏工作区根目录运行 pnpm run maker help。项目命令自动选择工具、校验绑定并传入项目目录。用 pnpm run maker status 确认项目状态。查询能力和输入格式可以在绑定前运行。`pnpm run maker <命令> --help` 和 `pnpm run maker help <命令>` 读取同一份声明。工作台构建、二维码、交互预览启动与刷新都先在所属 TS 游戏工作区编译。编译报错时先修复 TS 或 TSX。

| 任务                 | 命令                                                  |
| -------------------- | ----------------------------------------------------- |
| 查看画布和已构建界面 | pnpm run maker canvas pages 或 pnpm run maker ui list |
| 核对素材和项目结构   | pnpm run maker project-check collect                  |
| 查看图片生成参数     | pnpm run maker image generate --help                  |
| 生成素材元数据       | pnpm run maker meta assets/ui/shop.png                |
| 查看反馈             | pnpm run maker feedback --help                        |
| 明确要求提交远端构建 | pnpm run maker submit                                 |

服务参数使用 --input-file 指向相对外层的 JSON 对象文件，或用 --input 传 JSON。界面文档、元数据等项目内资源路径相对 build-artifacts/。本地 build 保持离线。下列操作按创作者授权的目标执行。

- **素材。** 先查 `pnpm run maker canvas model-settings`，沿用当前模型和供应商。核对费用授权、规格和目标卡片，记录 operation ID。中断后按原操作查询，保留已引用素材的 UUID 和 .meta。
- **云服务。** 查广告配置用 `pnpm run maker ads --help` 核对输入和当前项目。外层 Git 提交、`pnpm run maker git push` 同步游戏产物、`pnpm run maker submit` 提交远端构建、`pnpm run maker qrcode` 生成测试二维码各自独立。本地验收无需上传。
- **交互预览。** `pnpm run maker runtime status` 查当前状态，`pnpm run maker runtime start` 启动。刷新会重置内存进度，仅按当前任务对活跃会话执行 `pnpm run maker runtime refresh`。收到停止要求优先执行 `pnpm run maker runtime stop`，保留停止状态。

## Maker 运行时约定

- 先查 `docs/maker-api.md` 和 `.maker/types/` 中的签名、枚举与重载，再用目标 Maker Runtime 验证。用枚举成员表达含义。其他平台的同名接口不能作为依据。
- 同一全局事件后一次订阅会覆盖前一次。集中调用 `SubscribeToEvent('Update', …)`，由一个入口分发更新。按 `time.GetTimeStep()` 累计秒数，业务帧从场景开始自行计数。
- 持有正在使用的 `Scene` 的强引用。坐标等值类型修改后将整个向量写回节点。读取存档失败时保留原数据，先定位失败原因。
- UI 先 `UI.Init`，再 `UI.LoadJSON` 绑定页面和回调，用 `UI.SetRoot` 挂载。布局按 `UI.GetWidth()` 和 `UI.GetHeight()` 给出的逻辑尺寸计算，截图按实际像素核对。

## 从需求到验收

1. **记录行为。** 在 `requirements/index.rst` 查找已有需求，记录创作者提出的目标、条件及可观察结果。给需求、实现和验证分别分配稳定 ID，用 `:implements:` 从验证关联到实现，再从实现关联到需求。例如 `GAME_ENTRY_TEST → GAME_ENTRY_IMPL → GAME_ENTRY`。在源码和测试中分别标注 `// @need implementation: GAME_ENTRY_IMPL` 与 `// @need verification: GAME_ENTRY_TEST`，新功能换用对应 ID。
2. **实现玩法。** 从 `src/main.ts` 进入。查阅 `docs/maker-api.md`，从 `maker` 导入 API。相对导入 TS 和 TSX 时省略扩展名，如 `import Shop from './pages/Shop'`。从 `maker/ui` 导入 `UI` 和类型，如 `ButtonClickHandler`、`Page`、`PointerEvent`。TSX 默认导出只返回静态 JSX 的函数组件，参考 `examples/store/src/shop.tsx`。用 `UI.LoadJSON(Shop, { purchase: button => button.SetDisabled(true) })` 绑定处理器，局部变量和回调使用类型推断。文件资源放进 `assets/`，构建生成静态索引白名单。TS 和 TSX 用 `import { assets } from 'maker/assets'` 和 `assets.ui.icon$png` 引用。文件主名与扩展名用单个 `$` 分隔，无扩展名以 `$` 结尾。目录按原名逐级访问。原名中的 `$`、非法标识符字符和非法首字符用 `$$` 加十六进制码点及下划线转义，按编辑器补全选择成员。动态选择从表中取值，传递资源用 `Asset` 类型。禁止直接导入文件、手写或拼接加载路径。遇到 MKOUTPUT 时，按报告中的来源和目标路径重命名冲突的源文件或目录，更新引用后重建。仅改变大小写或 Unicode 规范形式不能消除冲突。
3. **检查和构建。** 运行 `pnpm run check` 和 `pnpm test`。只需查看产物时运行 `pnpm run build`，verify 和 preview 自带构建。持续开发可用 `pnpm run dev`。检查页面往返一致性时，用 `pnpm run maker import assets/ui/pages/shop.ui.json` 导回对应 TSX，核对差异并重建。该命令会写入源码，保留 `.maker/ui-references/` 中的资源引用信息。
4. **验证行为。** 从当前工程运行 `pnpm run verify --expect <业务断言标记>`，标记须由游戏在行为验证成功后输出。涉及画面变化时，按下节检查实际截图。

## 视觉反馈在哪里

截图保存在 **TS 游戏工作区根目录** 下的 `.maker/verification/<运行 ID>/`。每次运行都有独立目录，以本次命令打印的“证据位于”路径为准。

1. 在游戏根目录运行 `pnpm run preview --mode both --scenario opening --width 390 --height 844 --screenshot-frame 60`。按验收目标选择视口和帧。要检查购买成功、游戏结束等状态，先让游戏或验收入口实际触发该状态。`--scenario` 只给报告命名。
2. 打开该目录的 `maker-evidence.json`，核对 `scenario`、`viewport`、`screenshotFrame`。将 `screenshots` 中的每条相对路径拼到该目录下，例如 `.maker/verification/<运行 ID>/screenshot.png`。用图片查看工具逐张检查文字是否截断、控件是否重叠或出界、操作后的画面是否符合预期。布局改动再用 320×568 窄屏复查。
3. 若没有截图，先核对运行模式。`verify` 和 `preview --mode validate` 只做无头验证。若启动失败、没有 `maker-evidence.json`，先看同目录 `result.json` 的 `error` 和 `next_step`，再查 `runtime.log`。复用当前项目和已安装的引擎。按新运行 ID 复查。
4. 回复创作者时附上可直接打开的截图链接、场景、视口和实际观察结果，另列业务断言结果。对比多次运行时，用 `sourceHash` 和 `artifactHash` 核对源码和产物版本。

## 从运行栈定位源码

先定位第一个相关业务帧和复现条件。验收时从本次 `typescript.log` 查 TS 行列，对照 `runtime.log` 中的原始消息和 `maker-evidence.json` 的 `locations`。交互预览用 `pnpm run maker runtime logs`。向外报告错误时保留命令、版本、位置和错误原因，移除令牌和账号隐私。

在产物仍匹配时，用 `pnpm run maker trace scripts/main.lua:46` 查询实际脚本位置，多行栈用 `node bin/maker-ts.ts trace "$stack"` 保留换行。Source Map 使用同次生成的 `.lua` 与 `.lua.map`，保留原始列号。未匹配的帧照原样输出。重建后查旧问题用当次记录。详见[调用栈排查](.agents/skills/taptap-maker-local/references/diagnostics.md)。

## 类型与资源

`.maker/types/` 保存 API 声明、组件类型和资源表。`.maker/sdk/` 保存 SDK 快照。用 `pnpm run sync-sdk` 重建 API 声明和手册。将可复用的 TSX 组件放入 `src/components/`，构建时自动注册。禁止改写生成的声明或添加同名声明绕过检查。
