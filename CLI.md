# maker-ts CLI 功能与交互手册

maker-ts 0.1.0 内置 TapTap Maker 0.0.47。所有游戏共享 PATH 中的 **maker-ts**。本库命令直接跟在它后面，筛选后的 28 项官方操作使用 **maker-ts maker**。展示和隐藏依据见[逐项清单](requirements/maker-commands.rst)。

**在 TS 游戏工作区根目录完成所有游戏操作。** maker-ts 自动读取绑定、转换配置和资源路径、管理运行产物。无需进入 `build-artifacts/`，无需单独调用 Maker MCP、安装另一套 CLI 或配置项目路径。

## 安装与使用

Windows x64 的 `maker-ts` npm 包尚未发布。发布后可用 `npm install -g maker-ts` 全局安装，运行 `maker-ts --help` 查看命令。也可直接运行 `npx maker-ts --help`，例如 `npx maker-ts init` 和 `npx maker-ts maker runtime status`。

## 从空目录到试玩

在新建的 Game 目录运行以下命令。项目测试使用 Node.js ≥ 24.11.1 和 pnpm 11.1.2，初始化需要 Git。

```powershell
maker-ts init
pnpm install --frozen-lockfile
maker-ts check
pnpm test
maker-ts build
maker-ts maker runtime status
```

引擎缺失时运行 `maker-ts maker runtime install`。检查画面用 `maker-ts preview`，交互试玩用 `maker-ts maker runtime start`。仅在需要访问远端项目时登录和绑定。

## 绑定 TapTap Maker 项目

在游戏仓库根目录 `Game/` 操作。新目录先运行一次 `maker-ts init` 创建本地工程。本地检查、构建和试玩可以先做，使用云服务时再绑定。

**1. 登录并查找项目**

首次登录时，在 PowerShell 7.1 或更高版本运行下面的命令。看到提示后粘贴 TapTap Maker 个人访问令牌（PAT），按回车。已登录可直接运行第二行。

```powershell
Read-Host "Maker PAT" -MaskInput | maker-ts maker login --pat-stdin
maker-ts maker apps | ConvertFrom-Json | Select-Object name, id
```

**2. 按项目情况选一种方式**

- **已有云端项目**　按 `name` 找到游戏，把同一行的 `id` 填入 `maker-ts init --app-id "<项目 ID>"`。
- **新建云端项目**　运行 `maker-ts init --create --name "我的游戏"`，创建成功后自动绑定。
- **已有 `Game/maker.json`**　直接运行 `maker-ts init`，按已保存的 `appId` 复用或恢复绑定。

**3. 确认绑定**

```powershell
maker-ts maker doctor | ConvertFrom-Json | Select-Object bound, appId
```

`bound` 为 `True` 且 `appId` 与目标项目的 `id` 一致，就绑定好了。绑定信息保存在 `Game/maker.json`。

若项目 ID 不一致，命令会列出两个 ID。用 `maker-ts maker apps` 核对游戏名称、当前目录与 `maker.json` 的 appId。创建中断时先查已有项目，避免重复创建。

## 编辑游戏配置

`maker-ts init` 在 `config/` 中准备可编辑的 TS 常量。已有游戏在根目录执行同一命令即可补齐文件。绑定时导入平台资料，保留作者修改。保留类型导入和常量的类型标注，只填写静态数据。编辑器按 `MakerOptions.d.ts` 补全字段，`maker-ts check`、`typecheck` 和 `build` 都检查类型。构建成功后，maker-ts 用这些配置重新生成对应的 Maker JSON。

| 编辑位置 | 用途 |
| --- | --- |
| `config/project.ts` | 版本、项目资料、发布标题、分类和屏幕方向。项目、作者和发布 ID 由平台分配。 |
| `config/settings.ts` | 引擎资源、构建、运行和多人设置。 |
| `config/i18n.ts` | 源语言、目标语言与文本提取规则。 |
| `config/resources.ts` | 附加资源组和预加载组名。构建自动生成 default 组。 |
| `config/assets.ts` | 资源保留、裁剪和图片编码。 |

例如把 `config/settings.ts` 中的 `'@runtime'` 设为 `{ multiplayer: { enabled: true, max_players: 4 } }`。将 `enabled` 写成字符串会得到类型错误。服务的 `--input-file` 是一次性请求参数，和上表的工程配置分开。

## 本库命令

| 命令 | 输入、结果与影响 |
| --- | --- |
| `maker-ts --help` | 列出本库入口。使用 `maker-ts preview --help` 等查看单项参数。 |
| `maker-ts init` | 在空目录创建 TS 游戏工作区，初始化 Git、提交钩子和 build-artifacts 子模块。已有绑定时复用或恢复。 |
| `maker-ts init --app-id ID` | 在已有 TS 游戏工作区绑定指定项目。成功后在 maker.json 保存 appId。 |
| `maker-ts init --create --name 名称` | 在已有 TS 游戏工作区创建远端项目并绑定。已有绑定时使用无参 init。 |
| `maker-ts check [--project 目录] [--game-entry 相对路径] [--json]` | 检查类型、格式、依赖循环与重复代码等。在游戏根目录默认从 src/main.ts 检查游戏依赖。 |
| `maker-ts typecheck` | 同步资源信息，检查类型、编译和界面诊断。 |
| `maker-ts build [--reinit]` | 编译 TS、TSX 和资源，输出 Lua、源码映射和 UI JSON。--reinit 先按已有绑定恢复内层项目。 |
| `maker-ts dev` | 立即构建并监听 src/、assets/、tsconfig.json 和 config/。120 ms 内合并变化。构建失败后继续监听。Ctrl+C 停止。 |
| `maker-ts verify`、`maker-ts preview` | 自动构建后运行验收。下节列出全部参数。 |
| `maker-ts sync-sdk` | 游戏中核对 .maker/sdk/ 的声明版本锁，使用全局 CLI 内置数据重建类型和 API 手册。工具仓库中根据 workspaces/maker-empty-sdk/ 更新 src/sdk/。 |
| `maker-ts architecture` | 在工具仓库核对 architecture/model.c4 与源码依赖。 |

UI 唯一编辑路径为 `src/**/*.tsx` → `maker-ts build` → `build-artifacts/assets/ui/**/*.ui.json`。事件逻辑写在 TS 中。逆向转换只在测试内存中用于验证结构、事件和资源引用一致性。

从工具仓库检查已有游戏可运行 `maker-ts check --project ../Game --game-entry src/main.ts --json`。文本模式把每个问题按 `文件:行:列 规则 消息` 写到标准错误，文件数与问题数写到标准输出。JSON 模式输出一个对象，例如 `{"files":12,"diagnostics":[]}`。每项诊断包含 `file`、`line`、`column`、`rule`、`message`。

## 运行与调试

### 自动验收与堆栈映射

`verify`、`preview` 和交互预览在本次调用中自动映射可定位的 Lua 帧。直接使用输出中的 TS 位置，例如 `src/board.ts:45:12 [scripts/board.lua:327:11]`。引擎帧和没有对应源码的帧保持原样。

| 命令 | 默认行为和结果 |
| --- | --- |
| `maker-ts verify` | 先构建，运行 60 帧无头验证，关闭声音，入口为 `scripts/main.lua`。 |
| `maker-ts preview` | 先构建，默认 `--mode both`，第 60 帧截图，运行帧数为截图帧加 80。传 `--mode validate` 时按 60 帧验证。 |

`verify` 和 `preview` 均接受 `--runtime 文件`、`--scenario 名称`、可重复的 `--expect 标记`、`--width 宽` 和 `--height 高`。宽高各为 100 至 4096 的整数。场景名记入验收证据。每个标记须在日志中精确匹配一条 `[lua] INFO: 标记`。只有 `preview` 接受 `--mode both|validate` 和正整数 `--screenshot-frame 帧`。

```powershell
maker-ts verify --scenario start --expect READY --expect MENU_VISIBLE
maker-ts preview --width 1280 --height 720 --screenshot-frame 90
```

上例的两个标记需要游戏实际打印。运行结果须为 `PASS`、调用成功、标记全部出现，且 `both` 模式恰好生成一张 PNG。失败时先查命令打印的证据目录，通常为 `.maker/verification/<运行 ID>/`。

| 文件 | 用途 |
| --- | --- |
| `invocation.json`、`result.json` | 核对实际引擎调用、运行阶段及结果。 |
| `runtime.log`、`typescript.log` | 前者逐行记录 JSON，取 `text` 查看原始消息。后者包含映射后的 TS 堆栈。 |
| `maker-evidence.json` | 有运行报告时生成。查看 `missingMarkers`、`locations`、`screenshots`，再按 `sourceHash`、`artifactHash`、`runtimeVersion` 核对版本。 |

## 官方能力

下方命令表均省略 `maker-ts maker`。例如 `runtime install` 的完整写法为 `maker-ts maker runtime install`。无参数、help、--help 和 -h 均可查询帮助。`maker-ts maker runtime --help` 列出分组，`maker-ts maker image generate --help` 返回 JSON Schema。未列出的操作不透传给上游。

- **目录与绑定**　用 `maker-ts maker doctor` 查看当前游戏目录、项目 ID 和配置状态。maker-ts 自动校验绑定并指定 Maker 工程。参考图、源素材和 `meta` 路径以游戏根目录为准。生成素材在 `assets/`，反馈附件在 `logs/`，云端日志在 `.maker/logs/runtime/`。
- **自动构建**　`verify`、`preview`、`runtime start`、`runtime refresh`、`submit`、`qrcode` 先执行本地 TS 构建。失败时停止后续操作。需要绑定的命令先校验绑定。素材生成、编辑和元数据操作可在首次构建前使用。
- **输出与退出码**　字符串直接打印，对象序列化为 JSON。本地 Maker 操作默认使用 JSON。自动构建会先输出构建摘要，脚本处理时要区分摘要和结果。显式返回码优先，否则成功为 0、执行失败为 1。未知命令、无参命令多传参数及明确的用法错误通常为 2。工作区捕获的解析异常、绑定错误等为 1，错误写入标准错误。
- **符号**　`<…>` 表示需替换的值，方括号表示可选，竖线表示择一，省略号表示可重复。

### 账号与诊断

| 命令 | 使用方式 |
| --- | --- |
| `login --pat-stdin` | 从标准输入读取个人访问令牌。 |
| `apps [--all]` | 查询账号可用的项目 ID。 |
| `doctor` | 返回版本、绑定状态、项目 ID、健康状态、初始化状态和引擎安装状态。 |
| `canvas audio-characters [--q 名称] [--with-lines]` | 在绑定项目中查询角色和音色路由。试音、确认、合成对白前先核对。 |
| `logs watch [--interval 时长] [--timeout-ms 毫秒] [--max-polls 次数] [--max-consecutive-failures 次数] [--limit 条数] [--reset]` | 轮询绑定项目的云端日志。默认间隔 5 秒，超时 3600000 毫秒。 |

### 交互试玩

| 命令 | 交互 |
| --- | --- |
| `runtime status` | 查询引擎安装和运行状态。 |
| `runtime install [--target desktop\|web]` | 安装指定目标的引擎。 |
| `runtime update [--target desktop\|web]` | 使用更新模式执行安装。 |
| `runtime start [--target desktop\|web] [--auth guest\|player]` | 构建后以游客或玩家身份启动。进程存活时保留托管会话，Ctrl+C 或 SIGTERM 关闭。 |
| `runtime logs` | 读取日志末尾，使用构建映射还原错误位置。 |
| `runtime refresh` | 重新构建并刷新，丢失当前内存中的游戏进度。 |
| `runtime stop` | 停止试玩会话。 |

常见顺序为 `runtime status` → 缺少引擎时 `runtime install` → `runtime start` → 修改源码 → `runtime refresh` → `runtime logs` → `runtime stop`。需要重复检查同一条件时，用 `maker-ts verify --expect` 记录可判定的结果。

## 服务命令

16 项均要求绑定。带参数时从 `--input 'JSON对象'` 与 `--input-file 文件` 中选一种，文件相对游戏根目录解析，使用 UTF-8。maker-ts 管理项目路径、绑定、提交方式和脚本目录。表中字段名区分大小写。各动作的枚举、嵌套对象与条件约束可通过对应命令的 `--help` 查询。

| 命令 | 功能 | 必填字段 | 可选字段 |
| --- | --- | --- | --- |
| `submit` | 本地构建通过后请求远端构建。入口用 `src/main.ts` 等 TS 源路径，脚本目录和提交范围由工具管理 | — | `entry`、`entry_client`、`entry_server`、`multiplayer`、`timeout_ms`、`message`、`confirm_remote_build_without_submit` |
| `qrcode` | 构建并生成测试二维码 | — | `confirmed_screen_orientation` |
| `whitelist` | 添加测试白名单用户 | `user_id` | — |
| `ads` | 查询广告配置 | — | — |
| `feedback` | 查询调试反馈，按选项标记已处理 | — | `developer_id`、`limit`、`status`、`fetch_and_mark_processed`、`moment_id`、`user_id`、`game_session_id` |
| `meta` | 生成资源元数据 | `paths`，1 至 100 个字符串 | 也可直接传多个路径 |
| `image generate` | 生成图片 | `prompt`、`name`、`target_size` | 下方图片公共字段和 `reference_image` |
| `image edit` | 按提示修改图片 | `image`、`prompt`、`name`、`target_size` | 下方图片公共字段 |
| `model` | 创建或继续处理 3D 资产任务 | `action` | `asset_id`、`task_id`、`step_id`、`payload` |
| `music` | 生成音乐 | `prompt` | `customMode`、`instrumental`、`style`、`title`、`negativeTags`、`vocalGender`、`imageUrls`、`videoUrls`、`audioUrls` |
| `video create` | 创建视频任务 | `mode` | `model`、`prompt`、`images`、`videos`、`audios`、`generate_audio`、`resolution`、`ratio`、`duration`、`user_confirmed`、`return_last_frame`、`suppress_preview_links`、`enable_web_search`、`execution_expires_after` |
| `video query` | 按创建时返回的任务 ID 查询 | `task_id` | `suppress_preview_links` |
| `sound generate` | 生成音效 | `text` | `duration_seconds`、`loop`、`output_name`、`reference_image` |
| `dialogue` | 合成对白 | `inputs` | `language_code`、`stability`、`output_name` |
| `voice audition` | 生成角色试音候选 | `character_name`、`character_description`、`audition_line` | `candidate_count` |
| `voice confirm` | 确认角色音色 | `character_name` | `selected_index` |

图片公共字段为 `aspect_ratio`、`transparent`、`reference_images`、`seed`、`thinking_level`、`resolution`、`model`、`quality`。一般服务返回 JSON，读取 `content` 中的文本并查看 `isError`。`meta` 用返回对象的 `success` 判定。生成视频后用任务 ID 查询，角色配音先试音再按候选确认。

```powershell
maker-ts maker image generate --input '{"name":"金币","prompt":"金色硬币图标","target_size":"256x256"}'
maker-ts maker meta assets/images/icon.png assets/images/logo.png
maker-ts maker video query --input '{"task_id":"替换为创建结果中的任务ID"}'
```

## 工程入口

游戏工程的 `pnpm test` 运行 Node 测试，`pnpm run hooks:install` 在克隆后配置 Git 钩子。暂存树检查和游戏 CI 都调用全局 maker-ts，CI 使用预装此命令并带有 maker-ts 标签的自托管运行器。

工具仓库的 [CLI 入口](bin/maker-ts.ts) 调用[项目命令](src/bootstrap/ProjectCommand.ts)及[官方操作](templates/game/.maker/maker.ts)。[项目绑定](templates/game/.maker/initialize.ts)、[监听](templates/game/.maker/dev.ts)和[验收](templates/game/.maker/runtime.ts)随全局工具运行。构建安装见 [README](README.md)。
