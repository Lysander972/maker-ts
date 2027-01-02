# maker-ts CLI 功能与交互手册

maker-ts 内置 TapTap Maker MCP 1.0.1。用 `npm run` 运行游戏的开发依赖，用 `npm run maker --` 调用官方操作。展示和隐藏依据见[逐项清单](docs/requirements/sources/maker-commands.rst)。

**在 TS 游戏工作区根目录完成所有游戏操作。** maker-ts 自动读取绑定、检查配置和资源路径、管理运行产物。无需进入 `scripts/` 或 `built-assets/`，本地无需单独调用 Maker MCP、安装另一套 CLI 或配置项目路径。

## 安装与使用

需要 Node.js 24.11.1 或更高版本、npm 和 Git。支持 Windows x64、Linux x64 和 macOS arm64。

**已有游戏仓库**

在目标 TS 游戏工作区根目录用 `npm run <命令>`。例如，`npm run build` 通过 `node_modules/.bin/` 运行本项目安装的 `maker-ts`，把 `build` 传给它。命令选项放在 `--` 后面。

克隆后用 `npm ci --include=dev` 按锁文件安装开发依赖。已安装时从第 2 行开始。用 `npm ls --include=dev maker-ts --depth=0` 查看本项目安装的版本，即使云端设置了 `NODE_ENV=production` 也会列出开发依赖。

```sh
npm ci --include=dev
npm run
npm run check
npm test
npm run build
```

**迁入已有工程**

已有原版 Maker 工程，在根目录运行一次 `npx --yes maker-ts@latest init`。本地复用已有绑定，云端沿用宿主项目，自动清理旧指南并安装开发依赖。已安装的 TS 游戏工作区用 `npm run init` 补齐文件，用 `npm run maker -- doctor` 查看接管状态。原有 Lua 玩法保留在 `scripts/`，迁入时将玩法改写到 `src/`。

**新建游戏**

在空目录里用 npx 运行脚手架。init 自动安装当前版本的 maker-ts 和游戏开发依赖，并生成 package-lock.json。

```sh
npx --yes maker-ts@latest init
npm run check
npm test
npm run build
```

将 `package.json` 和 `package-lock.json` 一起提交。后续在游戏根目录用 `npm run` 调用本地 CLI，无需全局安装。

运行 `npm run test:runtime` 做内存验收，`npm run test:visual` 检查画面，`npm run maker -- runtime start` 交互试玩。离线使用前可用 `npm run maker -- runtime install --target web` 备齐内存验收资源，Windows 和 macOS 可用 `npm run maker -- runtime install` 安装桌面引擎。缺少这些引擎时，运行命令会自动补装并在结束后提示。

Linux 图形预览优先使用 `--runtime` 指定的文件，默认检查游戏根目录的 `.cli/UrhoXRuntime`。文件缺失或没有执行权限时报告路径，不下载桌面引擎。截图使用 Mesa 软件渲染。内存验收仍使用 Web 引擎，可复用项目引擎目录中完整的资源包和字体。

## 追踪游戏需求

安装完成后，按 `AGENTS.md` 的「从需求到验收」修改 `docs/requirements/index.rst`。从入口示例开始，保留已有 ID，用 `:implements:` 关联上游条目。

- `npm run requirements:audit` 执行 `requirements-trace check`，检查 ID 与关系目标。强制审计和 BDD 在 `docs/requirements/ubproject.toml` 中关闭。
- `npm run requirements:build` 生成 `_build/requirements/local/graph/output/index.html` 和同目录的 `needs.json`。两条命令都按需执行。
- 重复运行 `npm run init` 会保留源码、测试和项目配置。

**已在远端工作区开发**（Linux 且项目根目录存在 `.cli/UrhoXRuntime`）时，先用工作区 CLI 编译。编译成功后 CLI 自动调用 Maker 构建在线预览，默认参数为 `{"scriptsPath":"scripts","entry":"main.lua"}`。以本次成功回执和 `dist/latest.json` 核对在线预览。`maker submit` 只提交当前仓库，无需执行 `git push` 或额外同步。使用 `npm run maker -- --help` 查看当前环境可用的命令。

将 `config/image-lock.json` 与编译产物一起提交。构建按原图、压缩选项和输出摘要复用已有图片。

## 绑定 TapTap Maker 项目

容器沿用宿主项目和登录状态，`npm run init` 可补齐工程文件。以下登录和绑定步骤用于本地开发。

在游戏仓库根目录 `Game/` 操作。新目录先按上面的步骤创建游戏。本地检查、构建和试玩可以先做，使用云服务时再绑定。

**1. 登录并查找项目**

首次登录时，在 PowerShell 7.1 或更高版本运行下面的命令。看到提示后粘贴 TapTap Maker 个人访问令牌（PAT），按回车。已登录可直接运行第二行。

```powershell
Read-Host "Maker PAT" -MaskInput | npm run maker -- login --pat-stdin
npm run maker -- apps
```

**2. 按项目情况选一种方式**

- **已有云端项目**　按名称找到游戏，把同一行的项目 ID 填入 `npm run init -- --app-id "<项目 ID>"`。
- **新建云端项目**　运行 `npm run init -- --create --name "我的游戏"`，创建成功后自动绑定。
- **已有 `Game/maker.json`**　直接运行 `npm run init`，按已保存的 `appId` 复用或恢复绑定。

**3. 确认绑定**

```powershell
npm run maker -- doctor
```

看到“已绑定”且项目 ID 一致，就绑定好了。绑定信息保存在 `Game/maker.json`。

若项目 ID 不一致，命令会列出两个 ID。用 `npm run maker -- apps` 核对游戏名称、当前目录与 `maker.json` 的 appId。创建中断时先查已有项目，避免重复创建。

## 编辑游戏配置

游戏逻辑和界面只写在 `src/`，测试只写在 `test/`，原始素材只放在 `assets/`。提交上传完整游戏仓库。运行包只从 `scripts/` 和 `built-assets/` 取文件。

直接编辑根目录 `.project/` 下的 `project.json`、`settings.json`、`i18n.json`、`resources.json` 和 `assets.json`。编辑器按 `node_modules/maker-ts/src/compiler/schemas/` 中的 JSON Schema 提示字段。`npm run check`、`npm run check:types` 和 `npm run build` 都检查配置。检查时资源和界面声明只在内存中更新。运行 `build` 将最新声明和资源索引写入 `_build/types/`。`entry`、`entry@client`、`entry@server` 均相对于 `scripts/`，默认 `main.lua`。`build.asset_dirs` 使用 `../built-assets` 与 `../scripts`。构建只读取和校验配置。

| 编辑位置                  | 用途                                                                       |
| ------------------------- | -------------------------------------------------------------------------- |
| `.project/project.json`   | 版本、项目资料、发布标题、分类和屏幕方向。项目、作者和发布 ID 由平台分配。 |
| `.project/settings.json`  | 引擎资源、构建、运行和多人设置。                                           |
| `.project/i18n.json`      | 源语言、目标语言与文本提取规则。                                           |
| `.project/resources.json` | 附加资源组和预加载组名。default 组按检索目录匹配。                         |
| `.project/assets.json`    | maker-ts 的资源裁剪、图片转码与压缩策略。                                  |

例如把 `.project/settings.json` 中的 `'@runtime'` 设为 `{ multiplayer: { enabled: true, max_players: 4 } }`。将 `enabled` 写成字符串会得到类型错误。命令选项只影响当次请求。

## 图片转码

在 TS 和 TSX 中按原图引用，例如 `assets.icons.home$svg`。默认策略根据加载方式选择产物。

| 引用位置                                                                  | 产物                           |
| ------------------------------------------------------------------------- | ------------------------------ |
| `<Svg src={assets.icons.home$svg} />`                                     | `icons/home.svg`，保留矢量文档 |
| `<Panel backgroundImage={assets.icons.home$svg} />`                       | `icons/home.png`，静态位图     |
| `ResourceCache.instance.GetResource('Texture2D', assets.tiles.wall$webp)` | `tiles/wall.png`               |

Maker 的 Svg 控件可以读取 SVG。Texture2D 无法直接加载 SVG、WebP。编译器根据能静态确定的纹理引用自动转 PNG，保留透明通道。两种用途共用一份 SVG 时会同时输出 SVG 和 PNG。转换只替换扩展名，JPEG 使用 `.jpg`。若目标路径与其他文件冲突，构建报 `MKOUTPUT` 并列出双方来源。

在游戏工程的 `.project/assets.json` 中设置全局策略。下面的配置默认输出 PNG，单独将不透明的背景转成 JPEG，矢量图标按用途处理。

```json
{
  "images": {
    "enabled": true,
    "format": "png",
    "quality": 80,
    "files": [
      { "path": "scene/sky.webp", "format": "jpeg", "quality": 90 },
      { "path": "icons/home.svg", "format": "auto" }
    ]
  }
}
```

- `images.enabled` 默认关闭可选压缩和批量转换。默认 `auto` 仍会转换纹理所需的 SVG、WebP。运行时动态决定用途时，用 `files` 对源文件显式指定格式并开启处理。
- `files` 按相对 `assets/` 的完整路径覆盖 `enabled`、`format` 和 `quality`。质量为 1 到 100 的整数。`exclude` 接受路径或 glob。显式保留不适用的纹理格式会产生诊断。
- `original` 保持原格式。`png`、`jpeg`、`webp` 指定输出格式。跨格式转换即使体积增加也使用目标文件，同格式压缩只保留更小的结果。JPEG 会丢失透明通道，带透明通道的源图转 JPEG 时构建报错。
- `check`、`check:types`、`build` 和运行验收共用工程配置。`build --assets` 只在本次构建替换传入的 `images` 或 `prune` 整节。构建后可在 `_build/asset-report.json` 核对源文件、目标和字节变化。

## 类型化多语言

在 `.project/i18n.json` 中设置 `enabled: true`、`source_lang: "zh_CN"` 和 `target_langs: ["en"]`。配置文件使用 JSON。下面的例子使用 `assets/title.png` 和 `assets/en/art.png`。

在 `src/i18n.ts` 导出共享原文和默认资源。

```ts
import type { LanguageSource } from 'maker'
import { assets } from 'maker/assets'

export const source = {
  text: { start: '开始', level: '第 {0} 关' },
  resources: { title: assets.title$png },
} satisfies LanguageSource
```

maker-ts 根据目标语言从通用基类 `Language` 派生语言抽象类。英文实现可放在 `src/i18n/English.ts`。

```ts
import { Language_en, type TextTranslations, type ResourceTranslations } from 'maker'
import { assets } from 'maker/assets'
import type { source } from '../i18n'

export class English extends Language_en<typeof source> {
  private constructor() {
    super()
  }
  public override readonly text: TextTranslations<typeof source> = {
    start: 'Start',
    level: 'Level {0}',
  }
  public override readonly resources: ResourceTranslations<typeof source> = {
    title: assets.en.art$png,
  }
}
```

同一语言最多一个具体实现类。各模块可以导出静态对象，在唯一实现类里用对象展开汇总。重复键会同时报告两处位置。只覆盖有差异的条目，空组写 `{}`。仅使用自动翻译的目标语言可以省略实现类。

游戏从 `maker` 导入 `I18n`。TS 里用 `I18n.text('level', 3)` 传入位置参数。静态 TSX 属性可用 `text={I18n.text('start')}` 和 `backgroundImage={I18n.resource('title')}`。使用字面量键，位置参数从 `{0}` 起依次编号，译文可以调整编号出现的顺序。

运行 `npm run check:types` 检查语言类、参数和资源引用。运行 `npm run build` 将原文到译文的映射合并进 `i18n/en.json`，把英文标题图输出为 `built-assets/title@en.png`。同样的映射适用于配音和字体。默认文件和变体使用相同扩展名。出现已有人工译文冲突时，按报告的原文和文件位置处理。Maker 在多语言构建时完成翻译键替换，运行时按语言加载变体。

## 本库命令

运行 `npm run` 列出当前工程脚本。查看单项参数用 `npm run test:visual -- --help`，查看 Maker 子命令用 `npm run maker -- --help`。

<!-- game-commands:begin -->

| 命令                         | 用途                                                |
| ---------------------------- | --------------------------------------------------- |
| `npm run init`               | 初始化工程、新建或绑定项目。                        |
| `npm run check`              | 检查工程及项目启用的 ESLint、Prettier 阶段。        |
| `npm run check:types`        | 在内存中检查类型、编译契约和界面。                  |
| `npm run check:eslint`       | 按工程 ESLint 配置检查源码。                        |
| `npm run check:prettier`     | 检查游戏源码、测试和 ESLint 配置的排版。            |
| `npm run check:duplicates`   | 按 .jscpd.json 检查 src/ 下的 TypeScript 重复代码。 |
| `npm run check:architecture` | 核对架构图与实际依赖。                              |
| `npm run build`              | 编译 TS、TSX 和资源，写入构建产物。                 |
| `npm run build:watch`        | 立即构建，随后监听文件变化并重新构建。              |
| `npm test`                   | 运行 Node 单元测试。                                |
| `npm run test:runtime`       | 在内存中运行游戏断言。                              |
| `npm run test:visual`        | 运行图形预览，保存截图和报告。                      |
| `npm run requirements:build` | 构建需求图。                                        |
| `npm run requirements:audit` | 核对需求 ID 和追踪关系。                            |
| `npm run maker`              | 调用 Maker 服务，使用 -- 传递子命令。               |

<!-- game-commands:end -->

`npm run check` 合并工程诊断和项目启用的风格检查。只检查工程用 `npm run check -- --stages none`。显式指定 `--stages eslint`、`--stages prettier` 或 `--stages all` 可以选择风格阶段。用 `--chunk-size` 调整每批文件数，默认为 16。重复代码、架构检查和需求审计单独运行。

`npm run build -- --reinit` 先恢复绑定再编译。`npm run build:watch` 遇到构建错误后继续监听，用 Ctrl+C 停止。`npm run test:runtime -- --built` 直接验收已构建的正式入口。

UI 唯一编辑路径为 `src/**/*.tsx` → `npm run build` → `built-assets/ui/**/*.ui.json`。事件逻辑写在 TS 中。逆向转换只在测试内存中用于验证结构、事件和资源引用一致性。

`MK059` 检查静态文字的宽高、行数和父级裁剪。宽度按 ASCII 半个字号、其他字符一个字号估算，结合字间距、边框、内边距和最小字号计算折行。`MK060` 检查尺寸矛盾、无效透明度、九宫格缺少参数、Sprite 互斥属性和禁止点击却绑定 onClick 的按钮。纹理检查同时核对资源引用和转换目标。SVG 用于矢量图时使用 `Svg`，用作纹理时请转成 PNG。

从工具仓库检查已有游戏可运行 `pnpm run check -- --project ../Game --game-entry src/main.ts --json`。文本模式把每个问题按 `文件:行:列 规则 消息` 写到标准错误，文件数与问题数写到标准输出。JSON 模式输出一个对象，例如 `{"files":12,"diagnostics":[]}`。每项诊断包含 `file`、`line`、`column`、`rule`、`message`。

## 运行与调试

### 自动验收与堆栈映射

`test:runtime`、`test:visual` 和交互预览在本次调用中自动映射可定位的 Lua 帧。例如，[方块消行的调用栈](https://lysander972.github.io/maker-ts/#source-map)中，`src/board.ts:66:12 [scripts/board.lua:123:11]` 指向 `Board.landing` 计算落点的循环。方括号内保留原始 Lua 位置。引擎帧和没有对应源码的帧保持原样。

`npm run test:runtime` 在内存中编译并执行断言，默认运行 120 帧。`npm run test:visual` 启动原生图形预览，默认在第 60 帧截图，再运行 80 帧。联网或服务端工程可加 `--network`。

两种命令都可用 `--case` 选择用例，省略时使用正式入口。用例选择不改变验收方式。查看版本用 `npx --no-install maker-ts --version`。

用 `--case buy` 执行 `test/buy.ts` 导出的 `Game.start()`。支持子目录。每个实例独立编译、读写内存存档并收集断言。用 `--frames` 设置帧数，`--scenario` 只命名报告。可重复给出 `--expect`，要求每条 INFO 消息完全匹配。宽高各为 100 至 4096 的整数。

内存验收使用 Node 24、Maker Web Runtime 的单线程 WebAssembly 引擎和验收资源包。`--runtime` 指定资源包所在安装目录中的可执行文件。stdout 返回结果，`--json` 返回一份 JSON，stderr 输出该实例的日志与映射后的错误。参数错误返回 2，编译或验收失败返回 1，成功返回 0。Web 无头验收和 Linux 软渲染仅有慢帧时记录性能警告，原始引擎报告保留在结果中。持久化由调用者重定向输出。

```powershell
npm run test:runtime -- --scenario start --expect READY --expect MENU_VISIBLE
npm run test:runtime -- --case buy --expect PASS_buy --json
npm run test:runtime -- --case sell --frames 120 --expect PASS_sell
npm run test:visual -- --case buy --width 1280 --height 720 --screenshot-frame 90
```

图形预览默认启动项目入口，用 `--case buy` 选择 `test/buy.ts`，使用 `npm run test:visual` 和 `--screenshot-frame`，保留原生截图与证据目录 `_build/verification/<运行 ID>/`。

| 文件                             | 用途                                                                                                                                |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `invocation.json`、`result.json` | 核对实际引擎调用、运行阶段及结果。                                                                                                  |
| `runtime.log`、`typescript.log`  | 前者逐行记录 JSON，取 `text` 查看原始消息。后者包含映射后的 TS 堆栈。                                                               |
| `maker-evidence.json`            | 有运行报告时生成。查看 `missingMarkers`、`locations`、`screenshots`，再按 `sourceHash`、`artifactHash`、`runtimeVersion` 核对版本。 |

## 官方能力

下方命令表均省略 `npm run maker --`。例如 `runtime install` 的完整写法为 `npm run maker -- runtime install`。无参数、help、--help 和 -h 均可查询帮助。`npm run maker -- runtime --help` 列出分组，`npm run maker -- image generate --help` 列出字段类型、必填项和取值约束。未列出的操作不透传给上游。

- **目录与绑定**　用 `npm run maker -- doctor` 查看当前游戏目录、项目 ID 和配置状态。maker-ts 自动校验绑定并指定 Maker 工程。参考图、源素材和 `--output` 路径以游戏根目录为准。生成素材在 `assets/`，反馈附件在 `logs/`，云端日志在 `_build/logs/runtime/`。
- **自动构建**　`test:runtime`、`test:visual`、`runtime start`、`runtime refresh`、`submit`、`qrcode` 先执行本地 TS 构建。失败时停止后续操作。需要绑定的命令先校验绑定。首次构建前即可生成、编辑素材。已绑定项目在构建收尾时自动补齐产物元数据，保留有效 UUID 并修复同名配置关联。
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

常见顺序为 `runtime status` → 缺少引擎时 `runtime install` → `runtime start` → 修改源码 → `runtime refresh` → `runtime logs` → `runtime stop`。需要重复检查同一条件时，用 `npm run test:runtime -- --expect` 记录可判定的结果。

## 服务命令

用 `npm run maker -- --help` 查看当前环境可用的服务命令。实时日志用 `npm run maker -- logs watch`。容器里 `maker submit` 只接受 `--message` 并提交当前仓库。

`npm run maker -- submit` 直接在游戏根目录与远端同步。提交前检查项目配置，为素材、生成的 UI 和脚本补齐缺失的 `.meta`，保留已有 UUID。沿用官方快进、分叉合并和普通推送。发生冲突时手动解决并提交后再继续。推送被拒时保留本地提交并报告原因。

若云端工作区有未提交改动，用 `npm run maker -- doctor --cloud-diff .project/project.json` 查看拒推路径的差异。将需要保留的发布资料写入 `.project/project.json` 后，运行 `npm run maker -- submit --commit-cloud .project/project.json`。命令先构建，随后只提交指定路径的云端改动，打印云端提交号，再同步完整游戏仓库。其他路径按拒推提示替换。

以下命令需要项目绑定。命令示例中的选项可以直接输入。用对应命令的 `--help` 查看操作指引、选项和示例。回执会给出当前步骤需要的确认、等待时间或恢复方法。请求中断时先核对任务、结果和用量，避免重复计费。

### 保存素材

用 `--output` 指定游戏根目录下的 `assets/` 路径。图片用 PNG，成片用 MP4，音频扩展名要和服务返回的格式一致。模型指定目录。省略时按服务默认目录保存。已有文件请换用新名称。生成阶段不在源素材目录写入 `.meta`。

```powershell
npm run maker -- image generate --prompt "金色硬币图标" --size 256x256 --output assets/ui/coin.png
npm run maker -- image edit --image assets/ui/coin.png --prompt "换成银色" --size 256x256 --output assets/ui/silver.png
npm run maker -- video create --first assets/ui/coin.png --prompt "金币旋转" --duration 5
npm run maker -- video query --task-id 123 --output assets/video/opening.mp4
npm run maker -- dialogue --line "店主:欢迎！" --line "玩家:你好" --output assets/audio/shop.mp3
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

游戏工程的 `npm test` 运行 `test/*.test.ts` 中的 Node 测试。克隆后运行 `git config --local core.hooksPath .githooks` 启用提交钩子。

工具仓库的 [唯一 CLI 入口](src/bootstrap/main.ts) 登记命令与帮助，调用[项目操作](src/bootstrap/ProjectCommand.ts)及[官方操作](src/cli/maker/maker.ts)。[项目绑定](src/application/MakerInitializer.ts)、[监听](src/infrastructure/dev.ts)、[图形预览](src/application/maker/runtime.ts)和[内存验收](src/application/validation.ts)随 npm 依赖安装的 maker-ts 运行。构建安装见 [README](README.md)。
