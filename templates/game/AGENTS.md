<!-- maker-ts:begin -->

# TS 游戏工作区协作指南

## 硬性禁令：禁止擅自兼容、回退和版本分叉

- **未经用户明确点名，禁止版本兼容。** 只有用户明确指定要兼容的版本和范围，才允许在该范围内实现兼容。历史代码、旧文档、旧依赖、已有测试或工具建议都不构成授权。
- **禁止以兼容为由添加或保留 fallback。** 当前入口、配置、依赖或 SDK 缺失、失效、版本不符时，直接报告实际来源和错误，修正源头。禁止静默切换到旧版、备用路径、旧命令、旧字段或内置副本，禁止用一次性补丁掩盖问题。
- **禁止新旧实现并存。** 同一工程的 SDK、命令、配置和实现各有唯一来源。升级时同步更新生成器、依赖清单、锁文件、调用方、测试和文档，删除被替代的实现、别名和读取路径。禁止为旧版本保留独立分支或另起一套实现。
- **架构测试必须验证实际来源。** 核对生成结果和运行时解析路径，覆盖当前来源缺失、旧版残留和多份副本。发现分叉直接失败并指出位置。禁止跳过检查、放宽断言或只比较两份可能一起过期的版本号。

**硬性禁止 NIH（Not Invented Here，重复造轮子）。** 设计玩法、界面、测试和工具流程前，先核对项目已有实现、Maker SDK、maker-ts CLI 和成熟外部依赖。已有能力能满足需求时，必须直接复用其公开接口，禁止自行重写、复制源码或另建并行实现。只有部分需求未覆盖时，说明具体缺口，只补足缺失部分。

**本地操作都在本目录用 `npm run` 查看脚本，用 `npm run check` 检查工程。** maker-ts 自动定位绑定、读写素材、检查配置、构建和运行。无需进入 `scripts/` 或 `built-assets/`、指定目标目录或手工搬运文件。云端服务按下方环境规则调用。用 `npm run maker -- doctor` 查看当前工作区。生成图片用 `npm run maker -- image generate`。

游戏逻辑、状态和事件处理只写 TypeScript，界面只写 TSX。Lua 只作为编译产物。禁止手写、复制或通过声明文件接入 Lua 玩法模块。

## 工作区与文件归属

术语见 `GLOSSARY.toml`。maker-ts 工作区是开发工具链的仓库，负责提供脚手架、编译器和 SDK。TS 游戏工作区与 Maker Lua 工作区共用仓库根目录。游戏逻辑和界面只写在 `src/`，测试只写在 `test/`，原始素材只放在 `assets/`。提交上传完整游戏仓库，包含绑定后生成的 `.maker-mcp/config.json`。运行包只从 `scripts/` 和 `built-assets/` 取文件。

`src/main.ts` 导出的 `Game.start()` 是默认启动点。

## 编译

在游戏根目录执行 **`npm run build`**，将 `src/` 与 `assets/` 编译到 `scripts/` 和 `built-assets/`。持续改码用 `npm run build:watch`（监听保存并重复调用 build）。`test:runtime`、`test:visual`、`maker runtime start` 等会在需要时自动 build，仍以该命令为唯一显式编译入口。

## 游戏配置

直接编辑根目录 `.project/` 下的 `project.json`、`settings.json`、`i18n.json`、`resources.json` 和 `assets.json`。编辑器按 `node_modules/maker-ts/src/compiler/schemas/` 中的 JSON Schema 提示字段。`npm run check`、`npm run check:types` 和 `npm run build` 都检查配置。检查时资源和界面声明只在内存中更新。运行 `build` 将最新声明和资源索引写入 `_build/types/`。`entry`、`entry@client`、`entry@server` 均相对于 `scripts/`，默认 `main.lua`。`build.asset_dirs` 使用 `../built-assets` 与 `../scripts`。构建只读取和校验配置。

资源策略保存在 `.project/assets.json`，路径相对 `assets/`。检查、构建和验收共用配置。`npm run build -- --assets '{"prune":{"enabled":true}}'` 仅替换当次构建的 `prune` 节，传入 `images` 时同样按整节替换。

- `prune.enabled` 开启裁剪。TS、TSX 的静态引用及 `keep` 里的路径或 glob 作为根，递归保留 JSON、JSONC、FSM、BlendSpace、glTF、XML 和 Spine 图集依赖。动态加载或外部工具引用的文件用 `keep: ['effects/**', 'data/shop.json']` 登记。
- 源码始终引用原图，例如 `assets.ui.icon$svg`。Svg 控件直接使用 SVG。Texture2D、背景图和按钮图标等纹理位置默认将 SVG、WebP 转为 PNG，同一 SVG 可同时用于两种位置。产物仅替换扩展名，JPEG 使用 `.jpg`。路径冲突时报 `MKOUTPUT`。
- `images.enabled` 默认关闭可选压缩和批量转换，纹理必需的转换仍执行。开启后用 `format` 选择 `auto`（默认）、`original`、`png`、`jpeg` 或 `webp`，`quality` 为 1 到 100 的整数，默认 80。用 `exclude` 排除路径或 glob。单文件覆盖示例为 `"files": [{"path":"ui/home.webp","format":"jpeg","quality":65}]`。动态选择用途时显式配置目标格式。仅同格式压缩比较大小。透明图片转 JPEG 或纹理目标不可加载时构建报错。
- `npm run build` 输出静态资源总量、裁剪和压缩节省的字节数。`_build/asset-report.json` 列出源文件、输出路径与各自大小。构建按原图、压缩选项和输出摘要复用已有图片。`test:runtime` 按内存编译结果统计脚本和资源，排除 .map 和 .meta。图形预览与同项目上一次图形预览比较。发布包体看发布清单。

修改玩法和界面时编辑外层源码。构建会重写产物。发现独立 Lua 提示时，根据提示路径检查文件来源，将需要保留的逻辑写入 TS，移除独立脚本。保留 Maker 官方库。

## 选择技能

从 [.agents/skills/README.md](.agents/skills/README.md) 按任务选用技能。改玩法先看 maker-game-change，查类型用 maker-sdk-lookup，绑定、素材、预览和交付用 taptap-maker-local。生成素材按返回的 `assets/` 路径核对，在 TS 或 TSX 引用后重建。

多语言文案、占位符和资源变体见 [maker-i18n-workflow](.agents/skills/maker-i18n-workflow/SKILL.md)。新建或修改 TSX 页面、绑定交互和检查布局见 [maker-ui-workflow](.agents/skills/maker-ui-workflow/SKILL.md)。

## 在云端和本地使用游戏仓库的 maker-ts

maker-ts 自动识别并适配远端和本地开发环境。两种环境都在游戏根目录使用 `npm run build` 构建，需要提交时使用 `npm run maker -- submit --message "说明"`。

- **已在远端工作区开发**（Linux 且项目根目录存在 `.cli/UrhoXRuntime`）时，先用工作区 CLI 编译。编译成功后 CLI 自动调用 Maker 构建在线预览，默认参数为 `{"scriptsPath":"scripts","entry":"main.lua"}`。以本次成功回执和 `dist/latest.json` 核对在线预览。`maker submit` 只提交当前仓库，无需执行 `git push` 或额外同步。
- **在本地开发**时，`build` 只生成本地编译产物。要把改动同步到远端，需要提交并推送。`maker submit` 会自动完成提交、同步、推送和远端构建，无需再手动推送。

云端和本地统一使用 `npm run maker -- <命令>`。云端由 CLI 复用宿主会话。

发布资料测试独立核对原图的存在、大小和尺寸。`assets.screenshots` 按预期原图数量和顺序逐槽验证。非空值必须等于对应的项目相对路径，使用 `/` 分隔，拒绝绝对路径、反斜杠、空段、`.` 和 `..` 段。空字符串只在 `assets.screenshot_urls[i]` 和 `dc_publish_sync.baseFields.screenshot_urls[i]` 相同且能解析为有主机名的 HTTPS 地址时成立。描述和视频 ID 有差异时先只读核对开发者中心草稿，保留本地待发布修改，禁止用同步基线直接覆盖。

## 按设备与任务分配时间

- 先用 `node -p "require('node:os').availableParallelism()"` 读取进程可用并行度。Linux 再看当前 cgroup 的 `cpu.max`，有限额时用配额除以周期，和可用并行度取小值，保留小数。按可用内存和单任务峰值限制同时运行的任务数。单核或不足一核时 CPU 任务串行。
- 复用同一设备、相近输入的正常执行记录，分开记录冷启动、CPU 秒和墙钟耗时。单线程检查、依赖前一步输出的构建按顺序累加，单线程 CPU 秒除以 `min(1, 可用核数)`。只有独立任务才并发。并行阶段用 `max(最长依赖链耗时, 总 CPU 秒 / 有效并行度)` 估算下界。有效并行度取可用核数、实际工作线程数、独立任务数和内存容许并发数的最小值，按实际吞吐修正。已有墙钟样本直接使用，避免重复除以核数或重复计算启动。
- I/O 按实测排队和首字节等待、剩余字节数除以持续吞吐量、服务端处理时间估算。共享带宽按总量算，独立重叠阶段取最长，只累加关键路径上未重叠的等待。按同类记录的慢端耗时或实测波动留余量，遵守服务和宿主硬上限。
- 缺少记录时直接在后台运行本次任务，按进度更新剩余时间。单次等待窗口到期继续等待同一进程。宿主有单命令硬上限时从开始就用可续等的后台执行入口。长时间无进度时核对 CPU、I/O、日志和退出状态，避免用固定秒数判定失败或重跑。

## 检查配置由项目决定

首次 `init` 在项目没有 ESLint 配置时生成 `eslint.config.ts`。`npm run check` 默认执行工程检查和项目启用的风格检查，`--stages none` 跳过风格检查。单项检查用 `npm run check:types`、`npm run check:eslint`、`npm run check:prettier`、`npm run check:duplicates` 和 `npm run check:architecture`。默认由 ESLint 检查未使用声明，JSDoc 的 `@throws {异常类}` 会计入该类型的引用。直接编辑配置即可调整规则、严重程度、文件范围、忽略项、插件和 SDK 整包白名单。项目可修改、关闭或删除推荐配置、命令与依赖。禁止另设私有配置或恢复已关闭的检查。模板默认启用 `static-oop-for-aot` 全部规则。处理未登记的调用时先核对 SDK 声明。禁止无依据的回退，每处 `??`、`??=` 或 `getOr(...)` 都要在所属声明中用 `@fallback` 写明具体理由。

## 安装和检查

克隆后在游戏根目录执行一次。即使云端设置了 `NODE_ENV=production`，`--include=dev` 也会安装和列出开发依赖。版本由 `package-lock.json` 锁定。

```sh
npm ci --include=dev
npm ls --include=dev maker-ts --depth=0
git config --local core.hooksPath .githooks
```

已安装依赖后，直接用 `npm run <命令>`。带选项时在脚本名后加 `--`，如 `npm run test:runtime -- --json`。

```sh
npm run
npm run check
npm test
npm run build
```

## 运行时与项目绑定

Linux 图形预览复用游戏根目录下可执行的 `.cli/UrhoXRuntime`，缺失时报告路径。Windows 和 macOS 使用官方托管引擎。内存验收使用 Web 引擎。Web 引擎和官方托管引擎缺失时会自动补装，完成后给出警告。离线使用前可通过 `npm run maker -- runtime install --target web` 备齐验收资源，Windows 和 macOS 可通过 `npm run maker -- runtime install` 安装桌面引擎。引擎安装和内存验收无需绑定。

容器沿用宿主当前项目。`npm run init` 补齐工程文件，`build --reinit` 补齐后编译。

### 本地新建或绑定

```powershell
npm run init -- --app-id "<项目 ID>"
npm run init -- --create --name "<游戏名>"
```

新建与绑定二选一。本地需要登录时通过标准输入向 `npm run maker -- login --pat-stdin` 提供 PAT，禁止把凭据写进参数、文件或日志。`maker.json` 只保存 appId。已有绑定用 `npm run init` 复用或恢复，恢复后立即构建用 `npm run build -- --reinit`。

工作区依赖的 maker-ts 已集成 [Maker CLI](https://www.npmjs.com/package/@taptap/maker-mcp/v/1.0.1)，许可见 [node_modules/maker-ts/maker-cli-license.txt](node_modules/maker-ts/maker-cli-license.txt) 和[第三方声明](node_modules/maker-ts/THIRD_PARTY_NOTICES.md)。游戏仓库不需要另一套 CLI 或 MCP 服务。

## 项目命令

在游戏根目录运行 npm run 查看项目脚本，npm run maker -- --help 查看选用的官方命令。用 npm run maker -- doctor 查看版本和项目状态。交付前自动构建，错误直接定位到源码。

用 `npm run check:duplicates` 单独检查 `src/` 下的 TypeScript 重复代码，默认只报告至少 10 行且达到 100 个 token 的重复片段。在根目录 `.jscpd.json` 中调整阈值和排除项，默认跳过 TSX、类型声明和 SDK 支持文件。项目可自行修改或删除配置、npm 脚本和依赖；`check`、构建和提交不强制运行 jscpd。

用 `npm run maker -- feedback` 查反馈，`npm run maker -- ads` 查广告配置，`npm run maker -- logs watch` 看日志。扫码测试用 `npm run maker -- qrcode`。

### 本地服务命令

| 任务                 | 命令                                                                                     |
| -------------------- | ---------------------------------------------------------------------------------------- |
| 查看图片生成参数     | npm run maker -- image generate --help                                                   |
| 指定生成图片保存位置 | npm run maker -- image generate --prompt 金币 --size 256x256 --output assets/ui/coin.png |
| 查看反馈             | npm run maker -- feedback --help                                                         |
| 提交当前游戏改动     | npm run maker -- submit                                                                  |

服务用命名选项，参考图和 --output 路径相对游戏根目录。新素材直接保存到 assets/，可立即用于下一次编辑。已绑定项目由 npm run build 在产物区生成并修复元数据。

- **素材。** 通过 npm run maker -- image generate --help 等查询输入。根据授权生成素材，保留任务 ID 和返回的源路径。
- **云服务。** 查广告配置用 `npm run maker -- ads --help` 核对输入和当前项目。按上面的环境说明提交。遇到合并冲突时保留现场，解决冲突并提交后再继续同步。需要测试二维码时单独运行 `npm run maker -- qrcode`。用 `npm run test:runtime -- --built` 直接验收仓库内的构建产物。本地验收无需上传。
- **交互预览。** `npm run maker -- runtime status` 查当前状态，`npm run maker -- runtime start` 启动。刷新会重置内存进度，仅按当前任务对活跃会话执行 `npm run maker -- runtime refresh`。收到停止要求优先执行 `npm run maker -- runtime stop`，保留停止状态。

## Maker 运行时约定

- 先查 `node_modules/maker-ts/src/sdk/public/` 中的签名、枚举与重载，再用目标 Maker Runtime 验证。用枚举成员表达含义。其他平台的同名接口不能作为依据。
- 同一全局事件后一次订阅会覆盖前一次。集中调用 `Events.SubscribeToEvent('Update', …)`，由一个入口分发更新。按 `Time.instance.GetTimeStep()` 累计秒数，业务帧从场景开始自行计数。
- 持有正在使用的 `Scene` 的强引用。坐标等值类型修改后将整个向量写回节点。读取存档失败时保留原数据，先定位失败原因。
- UI 先 `UI.Init`，再 `UI.LoadJSON` 绑定页面和回调，用 `UI.SetRoot` 挂载。布局按 `UI.GetWidth()` 和 `UI.GetHeight()` 给出的逻辑尺寸计算，截图按实际像素核对。

## 从需求到验收

安装依赖后，在游戏根目录操作。`docs/requirements/index.rst` 是需求入口。新项目用 `docs/requirements/sources/game.rst` 中的游戏入口示例走通一次追踪流程。修改玩法时先查现有记录，保留已有 ID。新增条目用字母开头，后接字母、数字、下划线或连字符。

1. **记录行为。** 在 `docs/requirements/sources/game.rst` 写清目标、触发条件和可观察结果。依次补充解读、设计、实现、验证，每项有独立的 `:id:`，用 `:implements:` 指向上一层。入口示例可从 `GAME_ENTRY_TEST → GAME_ENTRY_IMPL → GAME_ENTRY_DESIGN → GAME_ENTRY_SCOPE → GAME_ENTRY` 回溯。在实现和测试前分别用多行 JSDoc 标注 `@need implementation: GAME_ENTRY_IMPL` 与 `@need verification: GAME_ENTRY_TEST`，新功能换用对应 ID。同一对象的标签写在一个 JSDoc 中，每行一个，保留已有说明和标签。
2. **实现玩法。** 从 `src/main.ts` 进入。从 `maker` 导入 API。相对导入 TS 和 TSX 时省略扩展名，如 `import Shop from './pages/Shop'`。从 `maker/ui` 导入 `UI` 和类型，如 `ButtonClickHandler`、`Page`、`PointerEvent`。TSX 默认导出只返回静态 JSX 的函数组件。页面函数显式返回 `JSX.Element`。用 `UI.LoadJSON(Shop, { purchase: (button: Button): void => button.SetDisabled(true) })` 绑定处理器。实现代码显式标注局部变量、参数和返回类型。文件资源放进 `assets/`，构建生成静态索引白名单。TS 和 TSX 用 `import { assets } from 'maker/assets'` 和 `assets.ui.icon$png` 引用。文件主名与扩展名用单个 `$` 分隔，无扩展名以 `$` 结尾。目录按原名逐级访问。原名中的 `$`、非法标识符字符和非法首字符用 `$$` 加十六进制码点及下划线转义，按编辑器补全选择成员。动态选择从表中取值，传递资源用 `Asset` 类型。禁止直接导入文件、手写或拼接加载路径。遇到 MKOUTPUT 时，按报告中的来源和目标路径重命名冲突的源文件或目录，更新引用后重建。仅改变大小写或 Unicode 规范形式不能消除冲突。
3. **检查和构建。** 运行 `npm run check` 和 `npm test`。需要落盘产物时在游戏根目录运行 **`npm run build`**；持续开发用 `npm run build:watch`。test:runtime 在内存中编译，test:visual 构建后截图。界面只改 TSX，禁止编辑生成的 UI JSON 或将其写回源码。
4. **验证行为。** 从当前工程运行 `npm run test:runtime -- --expect <业务断言标记>`。独立验收入口写在 `test/` 中，`--case purchase` 选择 `test/purchase.ts` 导出的 `Game.start()`。各实例独立编译到内存，存档和日志互不共享。`--frames` 设置运行帧数，`--json` 将结果送到 stdout，日志送到 stderr。涉及画面变化时，按下节检查实际截图。

需求与架构文档默认放在 `docs/requirements/` 和 `docs/architecture/`。如需调整，在仓库根目录的 `requirements-trace.toml` 指定 `requirements` 和 `architecture`。根目录的 `tools/` 由 TapTap Maker 保留。将新增文件加入 Git 后，用 `npm run check:architecture` 检查 `docs/architecture/model.c4` 与源码依赖，用 `npm run requirements:audit` 检查条目 ID、关联目标和必填的实现、验证锚点。用 `npm run requirements:build` 生成需求图，打开 `_build/requirements/local/graph/output/index.html` 查看条目，读取同目录的 `needs.json` 核对正反向关系。审计和 BDD 默认关闭，检查与构建命令按需运行。

## 视觉反馈在哪里

截图保存在 **TS 游戏工作区根目录** 下的 `_build/verification/<运行 ID>/`。每次图形预览都有独立目录，以本次命令打印的“证据位于”路径为准。

1. 在游戏根目录运行 `npm run test:visual -- --scenario opening --width 390 --height 844 --screenshot-frame 60`。按验收目标选择视口和帧。要检查购买成功、游戏结束等状态，加 `--case purchase`，在 `test/purchase.ts` 中触发交互。`--scenario` 只给报告命名。联网或服务端工程在预览命令中加 `--network`，为本次运行分配测试服务。
2. 打开该目录的 `maker-evidence.json`，核对 `scenario`、`viewport`、`screenshotFrame`。将 `screenshots` 中的每条相对路径拼到该目录下，例如 `_build/verification/<运行 ID>/screenshot.png`。用图片查看工具逐张检查文字是否截断、控件是否重叠或出界、操作后的画面是否符合预期。布局改动再用 320×568 窄屏复查。
3. 若没有截图，先核对运行模式。`test:runtime` 只返回运行结果。`test:visual` 即使指定 `--case` 也会截图。图形预览启动失败、没有 `maker-evidence.json` 时，先看同目录 `result.json` 的 `error` 和 `next_step`，再查 `runtime.log`。复用当前项目和已安装的引擎。按新运行 ID 复查。
4. 回复创作者时附上可直接打开的截图链接、场景、视口和实际观察结果，另列业务断言结果。对比多次运行时，用 `sourceHash` 和 `artifactHash` 核对源码和产物版本。

## 从运行栈定位源码

运行命令自动映射 Lua 堆栈。直接使用返回的 TS 文件、行、列定位第一个相关业务帧，禁止抄录堆栈或另发映射命令。方括号内保留原始帧，未匹配的引擎帧原样显示。

复查图形预览用当次 `typescript.log` 和 `maker-evidence.json` 的 `locations`，原始消息保存在 `runtime.log`。交互试玩需要更多日志时用 `npm run maker -- runtime logs`。向外报告错误时保留命令、版本、位置和原因，移除令牌和账号隐私。详见[调用栈排查](.agents/skills/taptap-maker-local/references/diagnostics.md)。

## 类型与资源

`_build/types/` 保存项目资源和页面节点声明。SDK 和 UI 声明由已安装的 maker-ts 提供。将可复用的 TSX 组件放入 `src/components/`，构建时自动注册。禁止改写生成的声明或添加同名声明绕过检查。
<!-- maker-ts:end -->
