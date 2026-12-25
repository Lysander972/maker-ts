# maker-ts CLI 功能与交互手册

maker-ts 内置 TapTap Maker 0.0.48。用 `npx --yes=false maker-ts` 运行游戏的开发依赖，用 `npx --yes=false maker-ts maker` 调用官方操作。展示和隐藏依据见[逐项清单](requirements/sources/maker-commands.rst)。

**在 TS 游戏工作区根目录完成所有游戏操作。** maker-ts 自动读取绑定、检查配置和资源路径、管理运行产物。无需进入 `build-artifacts/`，本地无需单独调用 Maker MCP、安装另一套 CLI 或配置项目路径。

## 安装与使用

需要 Node.js 24.11.1 或更高版本、npm 和 Git。支持 Windows x64、Linux x64 和 macOS arm64。

**已有游戏仓库**

在目标 TS 游戏工作区根目录用 `npx --yes=false maker-ts <命令>`。例如，`npx --yes=false maker-ts build` 通过 `node_modules/.bin/` 运行本项目安装的 `maker-ts`，把 `build` 传给它。`--yes=false` 禁止临时安装。

克隆后用 `npm ci --include=dev` 按锁文件安装开发依赖。已安装时从第 2 行开始。用 `npm ls --include=dev maker-ts --depth=0` 查看本项目安装的版本，即使云端设置了 `NODE_ENV=production` 也会列出开发依赖。

```sh
npm ci --include=dev
npx --yes=false maker-ts --help
npx --yes=false maker-ts check
npm test
npx --yes=false maker-ts build
```

**新建游戏**

在空目录里用 npx 一次性运行脚手架，再把 `maker-ts` 安装到该游戏的 `devDependencies`。

```sh
npx --yes maker-ts@latest init
npm install --save-dev --include=dev maker-ts@latest
npx --yes=false maker-ts check
npm test
npx --yes=false maker-ts build
```

将 `package.json` 和 `package-lock.json` 一起提交。后续在游戏根目录用 `npx --yes=false maker-ts` 调用本地 CLI，无需全局安装。

运行 `npx --yes=false maker-ts verify` 做内存验收，`npx --yes=false maker-ts preview` 检查画面，`npx --yes=false maker-ts maker runtime start` 交互试玩。离线使用前可用 `npx --yes=false maker-ts maker runtime install --target web` 备齐内存验收资源，Windows 和 macOS 可用 `npx --yes=false maker-ts maker runtime install` 安装桌面引擎。缺少这些引擎时，运行命令会自动补装并在结束后提示。

Linux 图形预览优先使用 `--runtime` 指定的文件，默认检查游戏根目录的 `.cli/UrhoXRuntime`。文件缺失或没有执行权限时报告路径，不下载桌面引擎。截图使用 Mesa 软件渲染。内存验收仍使用 Web 引擎，可复用项目引擎目录中完整的资源包和字体。

## 追踪游戏需求

安装完成后，按 `AGENTS.md` 的「从需求到验收」修改 `requirements/index.rst`。从入口示例开始，保留已有 ID，用 `:implements:` 关联上游条目。

- `npm run requirements:audit` 执行 `requirements-trace check`，检查 ID 与关系目标。强制审计和 BDD 在 `requirements/ubproject.toml` 中关闭。
- `npm run requirements:build` 生成 `_build/requirements/local/graph/output/index.html` 和同目录的 `needs.json`。两条命令都按需执行。
- 已有游戏接入新版模板时，保留 `requirements/index.rst`、源码与测试。合并模板的开发依赖与两条需求脚本，移除旧版的包管理器限制，补入 `requirements/ubproject.toml`，将 `/_build/` 与 `/.cache/` 加入 `.gitignore`。首次运行 `npm install` 生成并提交 `package-lock.json`，后续用 `npm ci --include=dev` 安装。

**已在远端工作区开发**（Linux 且项目根目录存在 `.cli/UrhoXRuntime`）时，先用工作区 CLI 编译。成功后按输出的 JSON 调用会话中宿主 Maker MCP 的 `build`，默认参数为 `{"scriptsPath":"build-artifacts/scripts","entry":"main.lua"}`。以本次成功回执和 `dist/latest.json` 核对在线预览。`maker submit` 只提交当前仓库，无需执行 `git push` 或额外同步。云端用 `npx --yes=false maker-ts maker --help` 查看宿主工具名，生成图片直接调用 `generate_image`。其他环境使用内置 CLI。

将 `.maker/image-lock.json` 与编译产物一起提交。构建按原图、压缩选项和输出摘要复用已有图片。

## 绑定 TapTap Maker 项目

容器沿用宿主项目和登录状态，`npx --yes=false maker-ts init` 可补齐工程文件。以下登录和绑定步骤用于本地开发。

在游戏仓库根目录 `Game/` 操作。新目录先按上面的步骤创建游戏。本地检查、构建和试玩可以先做，使用云服务时再绑定。

**1. 登录并查找项目**

首次登录时，在 PowerShell 7.1 或更高版本运行下面的命令。看到提示后粘贴 TapTap Maker 个人访问令牌（PAT），按回车。已登录可直接运行第二行。

```powershell
Read-Host "Maker PAT" -MaskInput | npx --yes=false maker-ts maker login --pat-stdin
npx --yes=false maker-ts maker apps
```

**2. 按项目情况选一种方式**

- **已有云端项目**　按名称找到游戏，把同一行的项目 ID 填入 `npx --yes=false maker-ts init --app-id "<项目 ID>"`。
- **新建云端项目**　运行 `npx --yes=false maker-ts init --create --name "我的游戏"`，创建成功后自动绑定。
- **已有 `Game/maker.json`**　直接运行 `npx --yes=false maker-ts init`，按已保存的 `appId` 复用或恢复绑定。

**3. 确认绑定**

```powershell
npx --yes=false maker-ts maker doctor
```

看到“已绑定”且项目 ID 一致，就绑定好了。绑定信息保存在 `Game/maker.json`。

若项目 ID 不一致，命令会列出两个 ID。用 `npx --yes=false maker-ts maker apps` 核对游戏名称、当前目录与 `maker.json` 的 appId。创建中断时先查已有项目，避免重复创建。

## 编辑游戏配置

游戏逻辑和界面只写在 `src/`，测试只写在 `test/`，原始素材只放在 `assets/`。提交上传完整游戏仓库。运行包只从 `build-artifacts/scripts/` 和 `build-artifacts/assets/` 取文件。

直接编辑根目录 `.project/` 下的 `project.json`、`settings.json`、`i18n.json` 和 `resources.json`。编辑器按 `.maker/schemas/` 中的 JSON Schema 提示字段。`npx --yes=false maker-ts check`、`npx --yes=false maker-ts typecheck` 和 `npx --yes=false maker-ts build` 都检查配置。检查时资源和界面声明只在内存中更新。运行 `build` 将最新声明和资源索引写入 `.maker/types/`。构建成功时将 `entry`、`entry@client`、`entry@server` 指向 `build-artifacts/scripts/` 下的实际脚本，将 `build.asset_dirs` 和已有平台覆盖项指向 `../build-artifacts/assets` 与 `../build-artifacts/scripts`，保留其余配置。

| 编辑位置                  | 用途                                                                       |
| ------------------------- | -------------------------------------------------------------------------- |
| `.project/project.json`   | 版本、项目资料、发布标题、分类和屏幕方向。项目、作者和发布 ID 由平台分配。 |
| `.project/settings.json`  | 引擎资源、构建、运行和多人设置。                                           |
| `.project/i18n.json`      | 源语言、目标语言与文本提取规则。                                           |
| `.project/resources.json` | 附加资源组和预加载组名。default 组按检索目录匹配。                         |
| `config/assets.ts`        | 资源保留、裁剪和图片编码。                                                 |

例如把 `.project/settings.json` 中的 `'@runtime'` 设为 `{ multiplayer: { enabled: true, max_players: 4 } }`。将 `enabled` 写成字符串会得到类型错误。命令选项只影响当次请求。

## 本库命令

| 命令                                                                               | 输入、结果与影响                                                                                                                              |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `npx --yes=false maker-ts --help`                                                  | 列出本库入口。使用 `npx --yes=false maker-ts preview --help` 等查看单项参数。                                                                 |
| `npx --yes=false maker-ts init`                                                    | 在空目录创建 TS 游戏工作区，初始化 Git、提交钩子和 build-artifacts 目录。已有绑定时复用或恢复。                                               |
| `npx --yes=false maker-ts init --app-id ID`                                        | 在已有 TS 游戏工作区绑定指定项目。成功后在 maker.json 保存 appId。                                                                            |
| `npx --yes=false maker-ts init --create --name 名称`                               | 在已有 TS 游戏工作区创建远端项目并绑定。已有绑定时使用无参 init。                                                                             |
| `npx --yes=false maker-ts check [--project 目录] [--game-entry 相对路径] [--json]` | 检查类型、格式、依赖、纹理用途、文本越界和界面约束。在游戏根目录默认从 src/main.ts 检查游戏依赖。                                             |
| `npx --yes=false maker-ts typecheck`                                               | 在内存中生成资源声明，检查类型、编译和界面诊断。                                                                                                      |
| `npx --yes=false maker-ts build [--reinit]`                                        | 编译 TS、TSX 和资源，输出 Lua、源码映射和 UI JSON。--reinit 先按已有绑定恢复内层项目。                                                        |
| `npx --yes=false maker-ts dev`                                                     | 立即构建并监听 src/、assets/、tsconfig.json、.project/ 和 config/。120 ms 内合并变化。构建失败后继续监听。Ctrl+C 停止。                       |
| `npx --yes=false maker-ts verify --built`                                          | 直接运行 Git 中的游戏入口、UI 和资源，跳过编译。                                                                                              |
| `npx --yes=false maker-ts verify`、`npx --yes=false maker-ts preview`              | 自动构建后运行验收。下节列出全部参数。                                                                                                        |
| `npx --yes=false maker-ts sync-sdk`                                                | 游戏中核对 .maker/sdk/ 的声明版本锁，使用当前工作区 maker-ts 内置数据重建类型声明。工具仓库中根据 workspaces/maker-empty-sdk/ 更新 src/sdk/。 |
| `pnpm run check:architecture`                                                      | 在工具仓库核对 `tools/architecture/` 与源码依赖（`@lilysandros/requirements-trace`）。                                                        |

UI 唯一编辑路径为 `src/**/*.tsx` → `npx --yes=false maker-ts build` → `build-artifacts/assets/ui/**/*.ui.json`。事件逻辑写在 TS 中。逆向转换只在测试内存中用于验证结构、事件和资源引用一致性。

`MK059` 检查静态文字的宽高、行数和父级裁剪。宽度按 ASCII 半个字号、其他字符一个字号估算，结合字间距、边框、内边距和最小字号计算折行。`MK060` 检查尺寸矛盾、无效透明度、九宫格缺少参数、Sprite 互斥属性和禁止点击却绑定 onClick 的按钮。纹理检查同时核对资源引用和转换目标。SVG 用于矢量图时使用 `Svg`，用作纹理时请转成 PNG。

从工具仓库检查已有游戏可运行 `pnpm run check --project ../Game --game-entry src/main.ts --json`。文本模式把每个问题按 `文件:行:列 规则 消息` 写到标准错误，文件数与问题数写到标准输出。JSON 模式输出一个对象，例如 `{"files":12,"diagnostics":[]}`。每项诊断包含 `file`、`line`、`column`、`rule`、`message`。

## 运行与调试

### 自动验收与堆栈映射

`verify`、`preview` 和交互预览在本次调用中自动映射可定位的 Lua 帧。直接使用输出中的 TS 位置，例如 `src/board.ts:47:12 [scripts/board.lua:331:11]`。引擎帧和没有对应源码的帧保持原样。

| 命令                               | 默认行为和结果                                                                                                                                                            |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npx --yes=false maker-ts verify`  | 内存编译和无头验证，默认运行 120 帧。省略 `--case` 时使用正式游戏入口。                                                                                                   |
| `npx --yes=false maker-ts preview` | 默认原生图形预览，截图帧加 80 帧。联网或服务端工程在预览时加 `--network`，为本次运行分配测试服务。`--mode both --case buy` 截取测试画面，`--mode validate` 选择内存验收。 |

仅指定 `--case` 默认内存验收，追加 `--screenshot-frame` 启用图形预览。查看工具版本用 `npx --yes=false maker-ts --version`。

用 `--case buy` 执行 `test/buy.ts` 导出的 `Game.start()`。支持子目录。每个实例独立编译、读写内存存档并收集断言。用 `--frames` 设置帧数，`--scenario` 只命名报告。可重复给出 `--expect`，要求每条 INFO 消息完全匹配。宽高各为 100 至 4096 的整数。

内存验收使用 Node 24、Maker Web Runtime 的单线程 WebAssembly 引擎和验收资源包。`--runtime` 指定资源包所在安装目录中的可执行文件。stdout 返回结果，`--json` 返回一份 JSON，stderr 输出该实例的日志与映射后的错误。参数错误返回 2，编译或验收失败返回 1，成功返回 0。Web 无头验收和 Linux 软渲染仅有慢帧时记录性能警告，原始引擎报告保留在结果中。持久化由调用者重定向输出。

```powershell
npx --yes=false maker-ts verify --scenario start --expect READY --expect MENU_VISIBLE
npx --yes=false maker-ts verify --case buy --expect PASS_buy --json
npx --yes=false maker-ts verify --case sell --frames 120 --expect PASS_sell
npx --yes=false maker-ts preview --mode both --case buy --width 1280 --height 720 --screenshot-frame 90
```

图形预览默认启动项目入口，用 `--case buy` 选择 `test/buy.ts`，使用 `npx --yes=false maker-ts preview --mode both` 和 `--screenshot-frame`，保留原生截图与证据目录 `.maker/verification/<运行 ID>/`。

| 文件                             | 用途                                                                                                                                |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `invocation.json`、`result.json` | 核对实际引擎调用、运行阶段及结果。                                                                                                  |
| `runtime.log`、`typescript.log`  | 前者逐行记录 JSON，取 `text` 查看原始消息。后者包含映射后的 TS 堆栈。                                                               |
| `maker-evidence.json`            | 有运行报告时生成。查看 `missingMarkers`、`locations`、`screenshots`，再按 `sourceHash`、`artifactHash`、`runtimeVersion` 核对版本。 |

## 官方能力

下方命令表均省略 `npx --yes=false maker-ts maker`。例如 `runtime install` 的完整写法为 `npx --yes=false maker-ts maker runtime install`。无参数、help、--help 和 -h 均可查询帮助。`npx --yes=false maker-ts maker runtime --help` 列出分组，`npx --yes=false maker-ts maker image generate --help` 列出字段类型、必填项和取值约束。未列出的操作不透传给上游。

- **目录与绑定**　用 `npx --yes=false maker-ts maker doctor` 查看当前游戏目录、项目 ID 和配置状态。maker-ts 自动校验绑定并指定 Maker 工程。参考图、源素材和 `--output` 路径以游戏根目录为准。生成素材在 `assets/`，反馈附件在 `logs/`，云端日志在 `.maker/logs/runtime/`。
- **自动构建**　`verify`、`preview`、`runtime start`、`runtime refresh`、`submit`、`qrcode` 先执行本地 TS 构建。失败时停止后续操作。需要绑定的命令先校验绑定。首次构建前即可生成、编辑素材。已绑定项目在构建收尾时自动补齐产物元数据，保留有效 UUID 并修复同名配置关联。
- **输出与退出码**　命令按操作展示结果、任务 ID、下一步和文件路径。自动构建会先输出构建摘要。显式返回码优先，否则成功为 0、执行失败为 1。未知命令、无参命令多传参数及明确的用法错误通常为 2。工作区捕获的解析异常、绑定错误等为 1，错误写入标准错误。
- **符号**　`<…>` 表示需替换的值，方括号表示可选，竖线表示择一，省略号表示可重复。

### 账号与诊断

| 命令                                                                                                                             | 使用方式                                                          |
| -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `login --pat-stdin`                                                                                                              | 从标准输入读取个人访问令牌。                                      |
| `apps [--all]`                                                                                                                   | 查询账号可用的项目 ID。                                           |
| `doctor`                                                                                                                         | 返回版本、绑定状态、项目 ID、健康状态、初始化状态和引擎安装状态。 |
| `canvas audio-characters [--q 名称] [--with-lines]`                                                                              | 在绑定项目中查询角色和音色路由。试音、确认、合成对白前先核对。    |
| `logs watch [--interval 时长] [--timeout-ms 毫秒] [--max-polls 次数] [--max-consecutive-failures 次数] [--limit 条数] [--reset]` | 轮询绑定项目的云端日志。默认间隔 5 秒，超时 3600000 毫秒。        |

### 交互试玩

| 命令                                                           | 交互                                                                         |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `runtime status`                                               | 查询引擎安装和运行状态。                                                     |
| `runtime install [--target desktop\|web]`                      | 安装指定目标的引擎。                                                         |
| `runtime update [--target desktop\|web]`                       | 使用更新模式执行安装。                                                       |
| `runtime start [--target desktop\|web] [--auth guest\|player]` | 构建后以游客或玩家身份启动。进程存活时保留托管会话，Ctrl+C 或 SIGTERM 关闭。 |
| `runtime logs`                                                 | 读取日志末尾，使用构建映射还原错误位置。                                     |
| `runtime refresh`                                              | 重新构建并刷新，丢失当前内存中的游戏进度。                                   |
| `runtime stop`                                                 | 停止试玩会话。                                                               |

常见顺序为 `runtime status` → 缺少引擎时 `runtime install` → `runtime start` → 修改源码 → `runtime refresh` → `runtime logs` → `runtime stop`。需要重复检查同一条件时，用 `npx --yes=false maker-ts verify --expect` 记录可判定的结果。

## 服务命令

容器中由 Agent 直接调用会话已连接的宿主 Maker MCP。用 `npx --yes=false maker-ts maker --help` 查看工作区命令和对应的宿主工具名，按会话中的工具声明传参。实时日志用 `query_runtime_logs`。容器里 `maker submit` 只接受 `--message` 并提交当前仓库。下列 CLI 服务示例用于本地工作区。

`npx --yes=false maker-ts maker submit` 直接在游戏根目录与远端同步。提交前检查项目配置，为素材、生成的 UI 和脚本补齐缺失的 `.meta`，保留已有 UUID。沿用官方快进、分叉合并和普通推送。发生冲突时手动解决并提交后再继续。推送被拒时保留本地提交并报告原因。

若云端工作区有未提交改动，用 `npx --yes=false maker-ts maker doctor --cloud-diff .project/project.json` 查看拒推路径的差异。将需要保留的发布资料写入 `.project/project.json` 后，运行 `npx --yes=false maker-ts maker submit --commit-cloud .project/project.json`。命令先构建，随后只提交指定路径的云端改动，打印云端提交号，再同步完整游戏仓库。其他路径按拒推提示替换。

以下命令需要项目绑定。命令示例中的选项可以直接输入。用对应命令的 `--help` 查看操作指引、选项和示例。回执会给出当前步骤需要的确认、等待时间或恢复方法。请求中断时先核对任务、结果和用量，避免重复计费。

### 保存素材

用 `--output` 指定游戏根目录下的 `assets/` 路径。图片用 PNG，成片用 MP4，音频扩展名要和服务返回的格式一致。模型指定目录。省略时按服务默认目录保存。已有文件请换用新名称。生成阶段不在源素材目录写入 `.meta`。

```powershell
npx --yes=false maker-ts maker image generate --prompt "金色硬币图标" --size 256x256 --output assets/ui/coin.png
npx --yes=false maker-ts maker image edit --image assets/ui/coin.png --prompt "换成银色" --size 256x256 --output assets/ui/silver.png
npx --yes=false maker-ts maker video create --first assets/ui/coin.png --prompt "金币旋转" --duration 5
npx --yes=false maker-ts maker video query --task-id 123 --output assets/video/opening.mp4
npx --yes=false maker-ts maker dialogue --line "店主:欢迎！" --line "玩家:你好" --output assets/audio/shop.mp3
```

| 命令                           | 常用选项                                                                                                                                           |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `image generate`、`image edit` | `--prompt`、`--size`，用 `--output` 或 `--name` 命名。编辑时用 `--image` 指定原图，多张参考图重复传 `--reference`                                  |
| `model`                        | `--action start --front assets/ui/coin.png`，查询时用 `--action query --asset-id ID --output assets/props/coin`。高级选项可重复传 `--option 键=值` |
| `music`                        | `--prompt "轻快的商店配乐"`，自定义配乐同时给出 `--style` 和 `--title`                                                                             |
| `video create`                 | 文字用 `--prompt`，首尾帧用 `--first`、`--last`，多媒体参考用可重复的 `--image`、`--video`、`--audio`。按服务估价获得确认后才用 `--confirmed`      |
| `video query`                  | `--task-id ID` 查询原任务，完成后按 `--output` 保存视频                                                                                            |
| `sound generate`               | `--prompt "拾取金币" --duration 1`，循环音效加 `--loop`                                                                                            |
| `voice audition`               | `--character 角色 --description 音色 --line 试音台词`，台词至少 100 字符                                                                           |
| `voice confirm`                | `--character 角色 --index 1`，省略编号时使用推荐候选                                                                                               |
| `dialogue`                     | 每句一个 `--line "角色:台词"`，按输入顺序合成                                                                                                      |

### 项目交付和反馈

| 命令        | 常用选项                                                                                                         |
| ----------- | ---------------------------------------------------------------------------------------------------------------- |
| `submit`    | `--entry src/main.ts --message "更新关卡"`。多人项目可用 `--multiplayer --max-players 4 --match free_match`      |
| `qrcode`    | `--orientation portrait` 或 `--orientation landscape`                                                            |
| `whitelist` | `--user-id 123`                                                                                                  |
| `ads`       | 查询当前游戏的广告配置，无参数                                                                                   |
| `feedback`  | 默认只读。用 `--status unread` 查未处理反馈，`--session-id ID` 查游戏局日志，明确要求标记时用 `--mark-processed` |

## 工程入口

游戏工程的 `npm test` 运行 Node 测试，`npm run hooks:install` 在克隆后配置 Git 钩子。暂存树检查调用工作区 `node node_modules/maker-ts/npm-cli.mjs check`。

工具仓库的 [CLI 入口](bin/maker-ts.ts) 调用[项目命令](src/bootstrap/ProjectCommand.ts)及[官方操作](templates/game/.maker/maker.ts)。[项目绑定](templates/game/.maker/initialize.ts)、[监听](templates/game/.maker/dev.ts)、[图形预览](templates/game/.maker/runtime.ts)和[内存验收](bin/validation.ts)随 npm 依赖安装的 maker-ts 运行。构建安装见 [README](README.md)。
