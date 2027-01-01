# 一次性任务

本文只记录这一次工具链改动的事务清单。做完即结束，不作为长期协作约定，也不进入游戏模板。

当前基线：工具仓库与游戏模板锁定 `static-oop-for-aot@0.10.4`；`src/`、`bin/`、模板 `.maker/`、测试仍从 `@bloodyowl/boxed` 和 `@lilysandros/checked-exceptions` 导入；`GameLibraries` 为游戏编译内嵌这两份 Lua 实现；SDK 声明复制到游戏工作区 `.maker/types/`，facts 复制到 `.maker/sdk/`；npm 发行包未带 `src/sdk/api`；Lua 入口是编译产物里插入的 `Start()`。`init` 仅在已有 `.maker/types` 时走 TS 工作区补齐；原版 Maker 工程会落到空目录脚手架并因已有文件失败。原版 `@taptap/maker-mcp` 会写入托管 `AGENTS.md` 块、原版技能和开发套件文档。云端 `init` 只补配置和指南，不清除这些侵入物。

目标：SDK 声明成为 `maker-ts` 库内定义；可空在声明侧收成 Option，编译侧生成 Lua 防腐层；code map 固化进 Lua；最外层运行时壳无条件吞掉内部全部错误，映射加工成带换行的 TS 调用栈字符串，再以单层调用栈重抛；静态 OOP 换到新包并去掉 boxed / throws。进一步提高 AI Native：仓库内只留一套协作文档和一套命令。进一步降低迁入摩擦：新用户除从头用 TS 写项目外不再承担额外步骤；本地原版工程和云端已有侵入污染的工作区，一句话迁移都能正确处理。

## 顺序

1. 静态 OOP 新版本、JSDoc、Java 控制流
2. 去掉 boxed / throws，改用新包导出
3. 库内生成 SDK 声明并自举收敛
4. TSTL 插件：SDK 转译防腐层
5. TSTL 插件：code map；最外层运行时壳吞错、映射、单层重抛；回调包裹
6. 游戏示例对齐
7. 精简游戏模板和 CLI
8. 识别原版工程并一次接管
9. 清除原版 maker-mcp 侵入污染
10. 仓库内只留一套 Agent 文档和命令
11. 云端一句话迁移
12. 新用户路径去掉额外要求
13. 需求图、架构图、检查链路、发行与验证

第 3 项是第 4、5 项的前提。第 5 项包含启动壳和回调包裹，不只写 map。第 8 至 12 项构成迁入与 AI Native 入口，云端和本地走同一套接管。

## 1. 静态 OOP 新版本 + JSDoc + Java 控制流

- 工具仓库、模板、四个小游戏、锁文件改到新版本
- `src/`、`bin/`、`templates/game/.maker/` 按新规则改 JSDoc、`@throws`、控制流，修到 `pnpm run check` 通过
- 游戏模板 `eslint.config.ts` 白名单：去掉 boxed / checked-exceptions，改为新包自包含导出
- 更新 `test/check.test.ts`、`test/sdk.test.ts` 里对旧包名和旧诊断的断言

体量：中。文件面大，以替换和修诊断为主。

## 2. 去掉 boxed / throws，改用新包导出

- 全仓改 import：`src/`、`bin/`、模板 `.maker/*.ts`、测试
- `src/compiler/GameLibraries.ts`：模块名、内嵌 Lua 实现、缺运行实现的诊断，全部改到新包
- 模板和游戏 `package.json` / lock 删除 `@bloodyowl/boxed`、`@lilysandros/checked-exceptions`
- `test/compiler.test.ts` 里 boxed 运行值用例改到新包

体量：中。机械替换为主，`GameLibraries` 要重做运行库注入。

## 3. 库内生成 SDK 声明并自举收敛

- `src/sdk/TypeScriptDeclarationSerializer.ts`：Lua `nil` / `?` / `|nil` 改成新包 `Option`，不再写 `| undefined`
- UI 声明 `maker-ui.d.ts`、`ui/*.d.ts` 一并作为库内定义
- 工具仓库 `check` 直接类型检查这些声明
- `bin/package-npm.ts` 的 `files`、`package.json` 的 AOT `--asset` 带上 `src/sdk/api`、UI 声明、facts
- 包增加 `types` / `exports`，游戏能解析 `maker`、`maker/ui`
- 游戏 / 模板 / 案例 `tsconfig.json` 改为从包读取平台声明
- 编译器、`src/infrastructure/TypeScriptProject.ts` 不再从 `.maker/types` 读 API / UI 平台声明
- `.maker/types` 只留项目生成物：`maker-resources.d.ts`、registry
- `src/workspace/ProjectScaffolder.ts` 停止写入 `.maker/types/api`、`.maker/sdk`
- `bin/prepare-games.ts` 硬链接清单去掉这些复制文件
- 游戏侧 `sync-sdk`：删掉或改成核对已安装包版本；工具侧 `sync-sdk` 仍用于从 Lua 声明重生库内 SDK
- `maker/assets` 与页面节点类型继续由构建按项目生成，tsconfig 仍要能读到这些 `.d.ts`

体量：中到大。生成器规则清楚，牵动脚手架、编译、打包、四个游戏的 tsconfig。

## 4. TSTL 插件：SDK 转译防腐层

- 新插件挂到 `src/compiler/TypeScriptToLuaCompiler.ts` 的现有插件列表
- 按 facts 改写 SDK 调用：返回值、字段、多返回值，Lua `nil` 收成 Option
- 回调参数反向包装
- 可选参数与真实缺值分开处理
- 运行时使用第 2 项注入的 Option 实现
- 对照测试：声明是 Option，Lua 产物有包装，Maker Runtime 上可缺 API 行为正确

体量：大。按 API 类穷尽。

## 5. TSTL 插件：code map、启动壳、回调包裹

- 编译期写出 Lua 位置到 TS 位置
- 内联或固定外置文件，按产物体积定一种
- 固定启动壳：`main.lua` 以及 `entry@client` / `entry@server` 先进入最外层运行时壳，再调游戏 `Game.start()`
- 壳不映射到游戏 TS
- 最外层运行时壳无条件吞掉内部全部错误
- `xpcall` 消息处理函数在栈展开前收栈，按 code map 映射加工成 TS 调用栈字符串，栈帧之间带换行
- 加工完成后以单层调用栈的形式重抛：对外只露出这一层壳，内容是完整的 TS 调用栈字符串
- 引擎再次进入 Lua 的入口走同一层壳：`SubscribeToEvent`、UI 回调、SDK 异步回调
- 现有 CLI `RuntimeStack`：改为读壳重抛后的 TS 调用栈字符串，或留作未覆盖帧的后备
- 更新源码映射测试、验收 stderr、预览日志

体量：大。启动壳本身不大；回调全覆盖和双端入口是主要工作量。

## 6. 游戏示例对齐

- 商店示例、四个小游戏：依赖、tsconfig、SDK 可空调用改 Option
- 数独 `src/board.ts` 的 boxed 导入
- 案例 `.maker/environment.ts` 等共享文件随模板更新
- `pnpm run games:prepare` 后各游戏 `check` / `test` / `build`

体量：小到中。

## 7. 精简游戏模板和 CLI

- 模板去掉 `.maker/sdk`、平台 API 声明副本；若第 3 项取消游戏侧 `sync-sdk`，同步删脚本
- 模板 `package.json` 依赖与 scripts
- `templates/game/AGENTS.md`、技能里 `.maker/types/api`、`.maker/sdk`、`sync-sdk` 路径
- CLI：游戏目录中 `sync-sdk` 的行为；帮助文本
- `CLI.md`、README 公开段、模板安装说明里的依赖字段
- `test/sdk.test.ts` 的独立文件清单

体量：小到中。

## 8. 识别原版工程并一次接管

当前：`bin/maker-ts.ts` 仅在存在 `.maker/types` 时把 `init` 交给工作区补齐；否则走空目录脚手架，已有 `.project/`、`scripts/` 会报「目标已存在」。

- `init` 识别原版 Maker 工程：`.maker-mcp/config.json`、原版 `AGENTS.md` 托管块、原版 `.agents/skills/`、`engine-docs/`、`urhox-libs/`、`.emmylua`、`.maker/ai-dev-kit-version.json`
- 已有 `.maker/types` 的继续走现在的 TS 工作区补齐
- 原版工程不再要求空目录，也不再要求先手工删文件
- 接管时保留 `.maker-mcp/config.json`、`.project/`、`assets/`、`maker.json`、用户写在 `AGENTS.md` 标记外的内容
- 已有绑定则复用 `appId`，不必再传 `--app-id`
- 按模板补齐 `package.json`、tsconfig、`src/main.ts`、`.maker/`、需求目录、钩子
- 空目录新建仍走现在的脚手架
- `scripts/` 里残留的手写 Lua 玩法继续由构建报告；玩法改写到 `src/` 是使用者唯一必须自己做的事

体量：中。改 `init` 分流和脚手架写入策略。

## 9. 清除原版 maker-mcp 侵入污染

- 删除 `AGENTS.md` 中 `<!-- >>> TapTap Maker managed AGENTS policy` 托管块
- 用模板技能覆盖原版 `.agents/skills/` 中与 maker-ts 同名或仍指向 MCP 工具的技能
- 删除或移出 Agent 可见范围：`engine-docs/`、`examples/`、`templates/`、`urhox-libs/`、`.emmylua`、开发套件 `tools/` 安装脚本
- 根目录 `tools/` 仍按现有约定留给 TapTap Maker，不整目录删除
- 修正 `.gitignore` 中原版写入的忽略项，保证 `.maker-mcp/config.json` 可跟踪
- 不改用户机器上的客户端 maker-mcp 插件
- 项目内不再安装 `@taptap/maker-mcp`，不再注册独立 MCP 服务
- `doctor` 报告残留的原版托管块、原版技能、开发套件文档路径；再次 `init` 清掉

体量：中。清单固定，按路径处理。

## 10. 仓库内只留一套 Agent 文档和命令

- 接管后 `AGENTS.md` 只保留 `maker-ts:begin/end` 段和用户自写内容
- `updateGuide` 写入 maker-ts 段之前先剥掉原版托管块
- `.agents/skills/` 只保留模板清单，不与原版技能并存
- 技能和指南只给出 `npm run`、`maker-ts`、`maker-ts maker`
- 去掉仍指向 `.maker/types/api`、`.maker/sdk`、原版 MCP 工具名、`maker_build_current_directory` 的句子
- 云端容器里宿主 Maker MCP 仍可由 CLI 代理；项目内文档不把宿主工具写成第二套作者入口
- 模板 `AGENTS.md`、技能 README、各 `SKILL.md` 与上述入口一致

体量：中。文档面大，规则单一。

## 11. 云端一句话迁移

当前：容器 `init` 走 `MakerInitializer.hosted`，只调用 `MakerProject.initialize` 补 `.project/`、schema 和指南，不铺 TS 工作区，不清原版污染。云端新建项目通常已被原版 maker-mcp 写过托管文档。

- 云端无参数 `init` 与本地接管走同一套：识别、清污染、单套文档、补齐 TS 工作区、复用宿主当前项目绑定
- 云端 `init` 不接受 `--app-id` / `--create` 的现规则保留
- Agent 只需执行一句：在游戏根目录运行 `npm run init`；若依赖未装，同一流程内完成安装后再 `init`
- 迁移后 `npm run doctor`、`npm run check`、`npm run build` 可直接用
- 云端已污染工作区、本地原版已绑定工程、空目录新建，三条入口最终落到同一种 TS 游戏工作区
- 验证：构造带原版托管 `AGENTS.md`、原版技能、开发套件目录、`.maker-mcp/config.json` 的云端目录，无参数 `init` 后只剩 maker-ts 文档，绑定仍在，构建入口可用

体量：中到大。云端与本地必须共用接管，不能各写一套。

## 12. 新用户路径去掉额外要求

新用户除从头用 TS / TSX 写项目外，不再要求：

- 手工清理原版 `AGENTS.md`、技能、开发套件
- 分辨 MCP 工具和 `npm run`
- 单独安装官方 Maker CLI 或再配 MCP
- 先有 `.maker/types` 才能 `init`
- 为查 SDK 再跑一遍工作区复制声明
- 从 Lua 栈手工对应 TS 位置

对应事务：

- 空目录：`npx --yes maker-ts@latest init` 自动安装依赖后即可写 `src/`
- 原版已绑定本地仓库：同一条 `init` 完成接管
- 云端已污染工作区：一句 `init` 完成接管
- 安装说明、README 公开段、模板指南只保留上述入口
- 帮助和 `doctor` 用同一套状态词：未接管、已接管、仍有残留

体量：小到中。入口收口，说明跟着改。

## 13. 配套改动

- 先改 `docs/requirements/sources/toolchain.rst`、`governance.rst` 中开发依赖、SDK 复制交付、`sync-sdk`、boxed、源码映射、init 接管、原版污染清理、云端一句话迁移的条目和关系，再改实现
- 新增 TSTL 插件文件归入 `docs/architecture/compiler/compiler.c4`
- `check` / `typecheck` / 暂存钩子改为从包解析 SDK；缺包或缺声明时报错
- npm 包、三平台 AOT 重新纳入声明文件；`test/publication.test.ts`；版本号、`src/sdk/maker-sdk.lock.json` 的 `generatorVersion`、模板锁文件
- 改过的文件走 `pnpm run format -- <文件或目录>`
- 验证：`pnpm run check`、`pnpm run check:architecture`、`pnpm test`、`pnpm run test:tstl-aot`、`pnpm run test:lua-lsp`、`pnpm run games:prepare` 后四游戏；必要时 `pnpm run test:author-flow`
- 增补接管测试：本地原版工程、云端污染工作区、空目录新建、重复 `init`、残留检测

## 体量

| 块 | 体量 |
|---|---|
| 1、2 | 中 |
| 3 | 中到大 |
| 4 | 大 |
| 5 | 大 |
| 6、7 | 中 |
| 8、9、10、12 | 中 |
| 11 | 中到大 |
| 13 | 中 |

机械替换集中在 1、2、6、7。编译重的是 4 和 5。迁入重的是 8 至 11。
