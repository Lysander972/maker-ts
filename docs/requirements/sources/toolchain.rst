maker-ts 工具链需求基线
=======================

以下条目以中性需求记录保留目标、范围、条件、约束和验收语义，用 Need 字段和关系表达。

.. feature:: maker-ts 工具链
   :id: feat-maker-toolchain-1
   :status: approved

   maker-ts 工具链提供基于 TypeScript 的游戏开发环境，具备项目脚手架、静态检查、编译和原生预览能力。

   Comment:
   这同时也是一个工程实践项目。有关效率和质量的结论以实际 Maker 任务的测量结果及留存证据为依据。

.. source:: CLI 诊断
   :id: req-cli-check-diagnostics-1
   :status: approved
   :implements: feat-maker-toolchain-1

   `check` 命令发现违规时，应返回相对于项目的文件路径、行号和列号、规则标识符、诊断消息，并以失败状态码退出。

   检查过程异常退出时，应在标准错误中保留原始堆栈与异常原因链。npm 发行版本应能将工具自身的堆栈映射至 TypeScript 源码。使用 ``--json`` 时，标准输出仍提供可解析的失败对象。

   Rationale:
   Agent 和开发者需要通过 CLI 与结构化输出，从同一检查服务获取可直接采取行动的诊断信息。

.. source:: 常规检查阶段可选
   :id: req-check-stages
   :status: approved
   :implements: feat-maker-toolchain-1

   检查命令应允许配置或通过参数选择检查阶段，使常规检查可避开耗时过长的全量 ESLint 与 Prettier 遍历，并能按需单独运行这些阶段。推荐检查应使用对应工具的标准配置和执行入口，可由模板提供默认配置。项目可自行修改、关闭规则，或删除配置、命令和依赖。Maker 不得在检查、编译、验收或提交中另行强制执行已关闭的推荐检查，也不得恢复项目删除的配置。

.. interpretation:: 逐文件风格检查由显式阶段选择
   :id: interpretation-check-stages
   :status: active
   :implements: req-check-stages

   常规检查保留类型、入口及编译契约诊断。ESLint、Prettier、重复代码和布局建议由项目选择。check 默认合并项目选择的 ESLint 和 Prettier，参数可单独选取或跳过两项。重复代码与架构检查按需单独运行。

.. design:: check 阶段参数
   :id: design-check-stages
   :status: approved
   :implements: interpretation-check-stages

   ``maker-ts check --stages`` 接受 ``eslint``、``prettier``、``all`` 或 ``none``，也接受以逗号分隔的 ESLint 和 Prettier 阶段。未指定时按游戏工程声明的 check:eslint 和 check:prettier 及开发依赖选择阶段，读取工程已有配置。移除或替换推荐脚本后不再隐式执行原检查。``--chunk-size`` 默认每批 16 个文件，逐批并行检查并在批次间等待完成。ESLint 通过标准 flat config 执行，Prettier 读取项目自身配置与忽略文件。缺少对应项目配置时跳过该阶段。模板提供独立检查命令，提交钩子复用常规检查。

.. source:: 收敛正式编译和运行验收入口
   :id: req-unified-transpile
   :status: approved
   :implements: feat-maker-toolchain-1

   正式编译和运行验收使用统一的工程与产物路径。删除重复的编译、拼装和输出文本补丁，保留 i18n 与 TSX 各自的插件职责。

.. interpretation:: 编译器产物直接交给验收和写盘
   :id: interpretation-unified-transpile
   :status: active
   :implements: req-unified-transpile

   组件注册、调用栈捕获及类型注解在正式 TSTL 访问器和打印器内完成。游戏脚本和共享运行库生成后保持原样。测试直接消费正式编译产物，不能自行拼装待测脚本、页面、翻译表和资源。

.. source:: 游戏转译使用标准 TSTL
   :id: req-standard-tstl
   :status: approved
   :implements: req-typescript-lua-runtime-contract-1

   游戏脚本应采用标准 TSTL 的调用和继承分派行为。AOT 专用调用绑定、类分派和运行库性能改写不参与常规编译，运行时 TypeScript 调用栈还原、Maker Lua LSP 所需注解与注释位置映射、静态约束下的实验性 AOT 优化分别由独立插件承担。

.. interpretation:: 保留项目解析插件并停用 AOT 改写
   :id: interpretation-standard-tstl
   :status: active
   :implements: req-standard-tstl

   TypeScriptToLuaCompiler 不注册 LuaDirectCalls 和 LuaDispatch，也不执行 LuaDispatch 的静态分派诊断。调用栈和注解可以分别装配。调用栈使用 TSTL 打印节点的源码位置，注解与栈映射共用一次打印。

.. design:: 标准 TSTL 编译链
   :id: design-standard-tstl
   :status: approved
   :implements: interpretation-standard-tstl, interpretation-unified-transpile

   LuaProject 管理工程模块和游戏入口。UiTsxPlugin 用 Lua AST 注册客户端组件并处理页面导入、事件绑定和 UI.LoadJSON。I18nPlugin 处理语言类和调用。LuaStack 保留调用帧和运行时错误边界。TSTL 只允许一个打印器，打印时复用 SourceNode 的原始行列生成内联映射，最终 Lua 与源码映射由同一棵树生成。RequireMinimal 原样生成共享库，EmmyLua 类型信息放在游戏调用侧。AOT 实验只从专用测试入口装配。

.. implementation:: 标准 TSTL 与可选检查阶段
   :id: impl-standard-tstl
   :status: active
   :implements: design-standard-tstl

   TypeScriptToLuaCompiler 统一装配 LuaProject、I18nPlugin、UiTsxPlugin、LuaStack 和 LuaAnnotations。BuildCommand.validation 与磁盘构建共用编译结果和资源清单。CheckCommand 解析 ``--stages``，CheckService 将 ESLint 与 Prettier 阶段传递给 StyleInspection。

.. source:: 游戏脚本的 JSON 编解码与 JavaScript 一致
   :id: req-json-stringify
   :status: approved
   :implements: req-standard-tstl

   游戏脚本对相同输入执行 JSON.stringify 和 JSON.parse 时，Lua 与 JavaScript 的可观察行为一致，两个方向的往返也要一致。只为保持 JSON 语义保留必要的信息。先调查成熟依赖，缺失的转换合入已有主插件。模糊测试应生成多类数据、表达式、连续修改操作、回调和异常组合，并验证实际覆盖范围。

.. interpretation:: 沿用 TypeScript 标准库的调用方式
   :id: int-json-stringify
   :status: active
   :implements: req-json-stringify

   游戏代码直接调用 JSON.stringify 和 JSON.parse，包括替换函数、字段列表、缩进和还原函数。同名局部对象保留自己的方法。区分空数组、空对象、null 和缺省字段，按实际值处理长度与键顺序。类型注解、函数传递和展开不应改变结果。JSON 不负责恢复 TS 类型或校验业务字段。

   同一对象的新增、覆盖、删除和重新插入，以及数组的空槽、越界写入、删除、长度调整和追加都可能改变序列化结果。按操作顺序逐步与 Node 比较。生成回调时也核对访问顺序、返回值和异常传播。

.. design:: 在 LuaProject 中接入 Maker JSON 编码
   :id: dsn-json-stringify
   :status: approved
   :implements: int-json-stringify, design-standard-tstl

   TSTL 上游议题 #624 和当前内建转换均未提供 JSON.stringify。@gamely/tstl-json-gly 固定调用 Gly 的 std.json，tstl-json-lua 与 @inklesspen1rus/tstl-json 依赖独立 Lua 实现。复用 LuaProject 访问器、TSTL 参数转换和 JsonCodec 的 cjson 编码。按 TypeScript 标准库声明识别调用，在 Lua 表丢失数组、字段顺序和 null 信息前保留字面量结构。替换、缩进和循环引用处理集中在 JsonCodec。

   复用引擎 cjson 解析 JSON，补足 Lua 空表、nil 和无序键丢失的信息。按值记录容器元数据，避免依赖接口字段顺序或写入私有 JSON 字段。使用 fast-check 同时变化数据、声明方式和产生值的表达式，按种子和序号定位输入。共用正式编译和运行入口，分别比较编码、解析结果、双向往返、回调和异常。

   TSTL 的普通表赋值和 Delete 负责更新值，ArraySetLength 处理长度校验与截断。Lua 的表遍历不保证插入顺序，长度运算也无法确定末尾空槽。复用上述操作，只为 JSON 容器维护缺少的顺序和长度信息。测试在 Node 和 Maker Runtime 中执行同一段 TS 操作，按步骤比较快照，检查每类操作和关键组合均被执行。

   复用 TSTL 数组运行库。对有空槽的数组补齐移动、排序和截断后的长度与返回值，按 JS 数组范围限制 fill，保留 splice 移动的 false 和空槽。JSON 的 null 需要与 Lua 的 nil 分开表示，条件判断和短路求值按实际值判定。仅当工程调用标准 JSON 时启用这些转换。

   引擎 cjson 编码 1e21 会截为 9223372036854775807，编码 -1960464.2509765625 时末位变化。字符串及键名保留 cjson 编码。数值复用 Lua 5.4 的 string.format 和 tonumber 确定可往返的十进制精度，按 ECMAScript 的指数范围输出。

.. implementation:: 转换标准库 JSON 调用
   :id: impl-json-stringify
   :status: active
   :implements: dsn-json-stringify

   GameLibraries 提供运行所需的 SDK，LuaProject 将标准 JSON 调用转到 JsonCodec 的内部入口，复用现有标量和键名编解码。

.. verification:: 比对游戏脚本与 Node 的 JSON 编解码
   :id: ver-json-stringify
   :status: active
   :implements: impl-json-stringify, dsn-json-stringify

   node:test 通过正式编译链在 Maker Runtime 执行生成的输入，对照 Node 的 JSON.stringify 和 JSON.parse，覆盖具名存档、嵌套数组、空容器、双向往返、可选参数、同名对象、求值次数、非法输入与循环引用。失败时给出种子、序号、输入和差异。

   多个固定种子生成对象修改、稀疏数组修改以及回调序列，逐步比较键顺序、数组长度、编码文本、回调轨迹和异常。失败报告包含操作前缀，缺失操作类别或关键序列时测试失败。

   生成重复键、不同数字写法、空白和转义字符，随机截断、替换、插入字符，由 Node 判定是否合法。存档构造和写入分属两个模块，验证数组标记跨模块保留。仅使用局部同名对象的脚本应保持原生转译。

.. source:: 游戏模板提供 Lua 基础功能类型
   :id: req-lua-types
   :status: approved
   :implements: req-game-install

   模板引入 lua-types，游戏开发需要 Lua 基础功能时可直接使用相应声明。

.. interpretation:: Lua 类型与正式编译目标一致
   :id: int-lua-types
   :status: active
   :implements: req-lua-types

   TS 游戏工作区的源码和测试使用相同的 Lua 标准库版本，从工程的 npm 依赖解析，无需作者添加声明。

.. design:: 用 Lua 5.4 公开声明配置游戏工程
   :id: dsn-lua-types
   :status: approved
   :implements: int-lua-types, dsn-game-install

   对应 TSTL 的 Lua54 目标，沿用 GameConfiguration 的 types 和 MakerPackage 的开发依赖清单，使用 lua-types/5.4。该入口引用 @typescript-to-lua/language-extensions，游戏工程显式安装同一版本。栈帧捕获专用的类型只在运行时模块内生效。

   四个游戏案例的验收脚本继承游戏配置。Node 测试由 tsconfig.node.json 覆盖，避免在游戏的声明检查中混入 Node 对 module 和 require 的全局定义。分别验证两份配置收录的源码和类型诊断。

.. implementation:: 模板和游戏案例加载 Lua 5.4 类型
   :id: impl-lua-types
   :status: active
   :implements: dsn-lua-types

   游戏清单版本从根清单选取，初始化、迁移和测试工程采用同一类型入口。

.. verification:: 验证游戏工程解析和运行 Lua 基础函数
   :id: ver-lua-types
   :status: active
   :implements: impl-lua-types, dsn-lua-types

   检查模板依赖、类型配置和实际声明位置，在 Maker Runtime 中执行标准库函数及多返回值调用。

.. implementation:: Check 命令选择风格检查阶段
   :id: impl-check-stages
   :status: active
   :implements: design-check-stages, impl-governance-checker

   CheckCommand 将项目默认阶段或参数选择传递给 CheckService 和 StyleInspection。StyleInspection 只运行项目已有配置的标准工具。移除独立的风格、词表、循环依赖与全目录 JavaScript 扫描。

.. verification:: 检查阶段选择与默认耗时路径
   :id: verification-check-stages
   :status: active
   :implements: impl-check-stages, design-check-stages

   node:test 验证未指定阶段时遵循项目脚本和依赖选择，单独选择 ESLint、单独选择 Prettier 及选择 all 时分别运行预期阶段。以不同 chunk size 检查相同文件集并核对诊断一致。核对实际项目规则与关闭设置，删除配置后风格诊断消失且类型诊断保留。

.. verification:: 标准 TSTL 输出与项目插件回归
   :id: verification-standard-tstl
   :status: active
   :implements: impl-standard-tstl, design-standard-tstl

   node:test 验证继承、实例与静态方法调用、instanceof 和集合、数组操作采用标准 TSTL 输出，分别装配调用栈、注解和实验插件，核对注释前后的源码位置、栈帧和实验改写边界。

.. source:: maker-ts init
   :id: req-cli-init-1
   :status: approved
   :implements: feat-maker-toolchain-1

   `maker-ts init` 应创建一个游戏工作区，其中包含严格的 TypeScript 检查、Maker API 类型声明和原始说明、规范驱动的工作流和 Agent Skills，然后退出。游戏工作区模板不交付 CI 工作流。模板 Git 忽略清单收录根目录 ``/.cache/``。

.. source:: maker-ts build
   :id: req-cli-build-1
   :status: approved
   :implements: feat-maker-toolchain-1

   maker-ts build 将游戏编译为 Lua 和 Maker UI JSON，保留行为及引擎调用语义。远端和本地共用完整游戏仓库。配置放在根目录 .project/，以支持文件中的 JSON Schema 约束，在类型检查时验证。逻辑、测试、资产必须分别位于 src/、test/、assets/。脚本和资源产物分别直接写入工作区顶层的 scripts/ 与独立于原始 assets/ 的目录。入口遵循云端默认行为，移除构建后自动修正入口与资源目录的补丁。新版工作区不创建旧产物目录，也不迁移或清理旧版产物。构建不再注入 Markdown。游戏构建产物纳入版本管理，远端取得仓库后无需手动构建即可运行。游戏工作区各命令必须遵循同一份产物布局。通过工作区的 npm 脚本演练构建和已有产物验收，覆盖命令与实际产物目录不一致的回归。

.. interpretation:: 统一游戏工作区
   :id: interpretation-build-artifact-agents
   :status: active
   :implements: req-cli-build-1

   远端 Agent 能在同一仓库安装工作区开发依赖、修改源码、检查和构建。上传包含开发文件和产物，运行包只使用产物。提交应完整保留启动所需的 Lua、UI JSON、资源和元数据。配置直接使用相对 scripts/ 的入口，构建只读取并校验作者配置。工作区安装的 maker-ts 应与锁文件一致，构建与验收使用同一个本地 CLI。已有产物验收应独立于当下源码是否可编译。

.. source:: 接管已有 Maker 工程
   :id: req-maker-takeover
   :status: approved
   :implements: req-cli-init-1

   云端初始化跳过宿主禁止删除的原版内容。无参数 init 可重跑修复未完成的工作区。

   已绑定的本地原版工程和由宿主管理的云端工程通过同一 init 迁入。保留绑定、配置、资源、旧玩法和用户指南正文，铺设 TS 工作区并移除原版 Agent 托管内容。重复初始化清除残留，doctor 报告接管状态。新项目与已有工程共用简短指令，迁入时自动补齐缺失的开发依赖。

.. interpretation:: 通过工作区和绑定识别入口
   :id: int-maker-takeover
   :status: active
   :implements: req-maker-takeover

   云端逐项清理，遇到权限限制时继续处理其余内容并完成初始化。缺少工作区标记时，已有模板文件也应保留并补齐缺项。

   空目录交付完整模板。已有工程保留作者文件，补齐缺失的模板文件。云端复用宿主绑定并沿用无参数约定，本地已有原版绑定复用其项目 ID。

.. design:: 本地与云端共用接管步骤
   :id: dsn-maker-takeover
   :status: approved
   :implements: int-maker-takeover

   沿用云端判定，仅在云端清理原版内容时跳过 fs.promises.rm 返回的 EPERM、EACCES 和 EROFS。取消整批路径冲突检查，复用逐文件写入和配置迁移。

   init 使用模板清单写入工作区。更新指南时移除原版托管段。接管前后以同一清单识别原版技能、开发套件目录和忽略规则，保留运行时及用户 tools 内容。根目录 tools 不作为游戏素材或源码扫描。接管时按模板更新内置技能，保留用户配置和自写文件。迁移 package.json 和 TypeScript 配置时按字段保留自定义内容，移除旧版工具的同步命令、依赖和 SDK 引用，重复迁移不重写已生效的配置。通过 npm 按合并后的清单复用和修复项目依赖。游戏命令和帮助移除工具仓库专用的 sync-sdk。

.. implementation:: 工作区初始化与原版残留清理
   :id: impl-maker-takeover
   :status: active
   :implements: dsn-maker-takeover

   ProjectScaffolder 用 Zod 校验迁移输入，通过 Map 合并脚本和依赖，沿用 TypeScript 的配置文件解析器。ProjectScaffolder 负责模板及原版内容识别，InitCommand 写入工作区，MakerInitializer 复用现有绑定。

.. verification:: 验证本地和云端工作区接管
   :id: ver-maker-takeover
   :status: active
   :implements: impl-maker-takeover

   验证项目初始化和素材落地后均无 .maker/。验证云端删除受限时继续清理，本地权限错误和其他删除错误仍抛出。验证仅有部分钩子和 TypeScript 配置时可重跑并保留自定义内容。

   使用原版绑定和托管内容的工作区验证本地与云端 init、绑定复用、用户内容保留、旧内容清除、依赖安装、诊断、重复执行和编译入口。

.. design:: 工作区根目录与运行包边界
   :id: design-build-artifact-agents
   :status: approved
   :implements: interpretation-build-artifact-agents

   .project/ 下 project、settings、i18n、resources 的 JSON 引用 node_modules/maker-ts/src/compiler/schemas/ 下同名 schema。检查和构建共用校验及目录规则。目录规则跳过任意深度的 node_modules、bower_components、jspm_packages、.git，以及根目录的 scripts/ 和 built-assets/，以及除 .project 以外的隐藏目录和隐藏文件；package.json、锁文件、maker.json 与 tsconfig/jsconfig 视为工程配置，不判为游戏资产。入口定位 scripts/ 中的 Lua 并回查 src/，asset_dirs 只列产物脚本与资源。初始化单一 Git 仓库，绑定、预览和提交从根目录运行。游戏仓库和工具主仓库均跟踪 scripts/ 与 built-assets/。工作区的 npm 命令在进入平台实现前核对本地 maker-ts 与 package-lock.json 的版本。版本冲突时指出实际版本、锁定版本和重新安装命令。已有产物验收只读当前布局，缺少入口时报告 scripts/ 下的相对路径。

.. implementation:: 根目录配置和产物检查
   :id: impl-build-artifact-agents
   :status: active
   :implements: design-build-artifact-agents, dsn-pnpm

   src/bootstrap/npm-cli.ts 从工程已有的开发依赖声明和已安装的 maker-ts 识别安装检查范围，核对锁文件和实际版本。普通包清单不要求自定义 maker 字段。MakerConfiguration 读取 JSON 参与构建分析。AuthorProject 约束输入，按目录名跳过依赖目录、构建产物区、隐藏工具目录与隐藏文件。BuildCommand 写入脚本和处理后的资源，仅同步 scripts/ 和 built-assets/。MakerProject 定位仓库根目录，提交沿用官方 Git 入口。test:runtime --built 从上述两个目录和根目录配置读取已提交产物，复用无头引擎验收。

.. verification:: 验证统一工作区
   :id: verification-build-artifact-agents
   :status: active
   :implements: impl-build-artifact-agents

   验证配置原文、入口越界、目录错误、资源白名单、产物无额外说明文件和本地 Git 远端收到的源码与产物。核对隐藏配置、tsconfig、Maker .luarc.json、依赖目录与构建产物区中的 json、png 不报告 MKASSET，根目录误放的资产仍报告。核对远端提交中入口、白名单和运行文件清单，直接使用已提交产物运行。独立游戏工程使用打包安装的 CLI 执行 npm run build 和 npm run test:runtime -- --built，覆盖安装版本错位、源码失效和已编译入口缺失。逐个检查已有小游戏的本地安装与各自锁文件是否一致。

.. source:: 游戏工作区的依赖与检查一致
   :id: req-game-install
   :status: approved
   :implements: feat-maker-toolchain-1

   云端和本地的实际安装与锁文件不一致时应明确报错。语法检查应能在按锁安装的游戏工程运行，检查规则要求使用的受检异常和 Option 应能通过游戏编译并保持行为。在已有游戏的玩法代码中直接引用这两个包，提供实际运行证据。

.. interpretation:: 安装、检查与编译采用相同依赖
   :id: interpretation-game-install
   :status: active
   :implements: req-game-install

   工具自身版本一致时仍须识别检查依赖缺失、版本错位和被嵌套副本替代。合法的插件依赖布局应能完成检查。游戏源码从 static-oop-for-aot 使用 CheckedException 和 Option。该包是游戏源码访问这些类型和值的统一入口。异常契约使用官方 JSDoc ``@throws {异常类}`` 声明契约。在玩家实际操作触发的代码中验证有值、空值、抛出和捕获。

.. design:: 从游戏根目录核对安装并编译规则使用的值
   :id: dsn-game-install
   :status: approved
   :implements: interpretation-game-install, dsn-pnpm, design-static-oop, design-standard-tstl

   npm 入口读取当前工程的锁和实际包清单。按安装位置比较版本，允许未安装的可选依赖。ESLint 使用同一份 TypeScript 插件与解析器。保留 npm 类型声明，通过 TSTL 的模块解析将值导入指向共享的 TypeScript 运行实现，保留异常类身份和 Option 分支。static-oop-for-aot 运行模块提供 CheckedException 和 Option，未实现的运行值在编译时按源码位置报错，纯类型导入仍由 npm 声明解析。检查 Option 成员时比对编译器类型检查器解析的成员符号，使用 static-oop-for-aot 的公开导出定位 Option。数独用 Option 表示玩家填入或擦除的数字，受检异常传递行、列或宫的填数冲突。

.. implementation:: 校验游戏依赖并连接静态检查和游戏编译
   :id: impl-game-install
   :status: active
   :implements: dsn-game-install

   npm-cli 只装配自带的安装检查和平台入口。Main 读取一次参数，除用于修复安装的 init 外，先核对安装，再加载平台业务依赖。CodebaseConfiguration 统一插件注册。LuaProject 解析游戏运行依赖。数独的 Board.enter 处理数字键和擦除操作。

.. verification:: 核对错位安装与规则涉及的游戏代码
   :id: verification-game-install
   :status: active
   :implements: impl-game-install, dsn-game-install, req-game-install

   同一 CLI 下改变规则包安装版本、移除必需包和引入嵌套副本，检查错误位置和修复提示。核对 ESLint 预设合并以及游戏代码中的异常继承、JSDoc ``@throws``、Option 和对应的 Lua 产物。验证不支持的 static-oop-for-aot 值引用不会生成无效脚本。数独通过 Maker Runtime 触发棋盘和数字键事件，核对冲突、修改、擦除、解题完成及重开。

.. source:: 云端开发与本地开发共用工作流
   :id: req-cloud-workflow
   :status: approved
   :implements: feat-maker-toolchain-1

   Linux 游戏工作区存在 .cli/UrhoXRuntime 时采用云端流程。游戏工作区指南应说明 maker-ts 自动适配本地和远端。在远端直接提交当前仓库，无需推送。在本地开发时提交并推送以同步远端。云端构建更新在线预览，按平台默认的脚本目录与入口运行，保留项目配置原文。使用独立 TS 验收入口截图和模拟触摸。受限网络可补装验收资源，中断后可再次执行。运行时路径错误需可定位，软渲染和无头运行中的慢帧不掩盖功能结果。帮助查询及时退出，可查版本，参数错误返回非零。仅改 TS、TSX 或升级工具时避免无关图片改动。本地离线构建和正式交付继续可用。云端没有本地 PAT，只有识别为云端工作区时才由 Agent 通过宿主提供的 Maker MCP 使用云服务，编译、检查和提交使用工作区 CLI。减少冷启动和全量检查开销。两份 AGENTS.md 说明按设备实测能力、串行依赖、并发和 I/O 等待分配时间。发布资料测试要能识别平台同步后的截图槽位。容器内的命令、帮助和工作区指引按宿主鉴权方式分流，本地环境保留完整 CLI 工作流。

.. interpretation:: 云端工作区的构建与验收
   :id: interpretation-cloud-workflow
   :status: active
   :implements: req-cloud-workflow, req-cli-build-1, req-case-run, req-asset-build-source, req-author-types-source

   云端编译和平台打包使用一致的工程入口，开发预览不提交代码。游戏作者统一使用 maker-ts，由工具根据运行环境处理提交和同步。检查与构建接受平台回写的相对入口，保留双端与子目录。图形验收独立选择测试与截图帧，保留原始报告。代理、安装锁和声明由工具维护。跨环境复用有效图片产物。平台打包凭据由宿主管理，编译完成和在线预览更新分别确认。测试区分原图路径与平台同步状态，编译保留发布资料和同步基线。检查保持用户源码和改动过的支持文件的诊断。容器已接入宿主会话。以当前项目为操作对象，本地初始化和状态检查无需个人登录或本地绑定文件。容器分流与构建参数的验证使用内存输入和输出。

.. design:: 构建配置、运行模式与验收报告
   :id: design-cloud-workflow
   :status: approved
   :implements: interpretation-cloud-workflow

   模板将资源目录设为 ../built-assets 和 ../scripts，所有构建均只读配置。云端编译成功后用项目入口生成宿主 MCP build 参数，脚本目录为 scripts，入口相对于该目录。Agent 按回执核对 dist/latest.json。云端服务在绑定检查和网络请求前提示宿主工具，其他环境沿用内置 CLI。云端 submit 复用工作区的 Git 提交钩子，跳过远端同步。Git 忽略清单收录 ``.cli`` 路径本身，不带尾部斜杠，使目录和指向平台运行时的符号链接均被忽略。本次提交命令附带作者信息，不写入仓库 Git 配置。统一解析参数后按模式选择引擎，图形测试使用本次编译结果。仅将可完全归因于慢帧的失败作为性能警告。按源图、处理选项和输出摘要复用图片。以 UI 源码核对触摸与布局类型。平台截图逐槽匹配本地相对路径或空字符串与同索引一致的 HTTPS 地址，原图独立验证。按实测串行耗时、可并行工作量与有效并发、关键路径上的 I/O 估算等待，超出单次等待窗口时继续同一进程。容器复用 Agent 已连接的 stdio MCP 会话，CLI 不接管会话管道。帮助按环境列出操作，容器云服务按工具名指向宿主，在本地参数解析之前结束。双端构建直接使用上游 build 的 entry_client、entry_server。

.. implementation:: 云端开发命令与编译产物
   :id: impl-cloud-workflow
   :status: active
   :implements: design-cloud-workflow

   MakerConfiguration 统一入口，AssetBuild 维护图片清单。工作区 CLI 调度打包、Web 引擎安装和图形验收，统一报告判定。模板 ``.gitignore`` 写 ``/.cli``。commitWorkspace 把已有 ``/.cli/`` 规范为 ``/.cli``，缺失则写入，再 ``git add -A``；提交时传入 ``user.name`` 与 ``user.email``。模板交付 UI 类型和命令说明。AGENTS.md 分别列出远端只提交、本地提交并推送的操作和适用条件。src/application/cloud.ts 从工程入口给出宿主构建参数，MakerCommand 在云端区分服务与本地操作。两份 AGENTS.md 记录云端调用顺序、发布资料校验与时间预算。新游戏的 test/project.test.ts 在 npm test 中按索引校验发布截图，项目自行指定原图清单和尺寸。MakerInitializer 在容器内只补齐工作区文件。MakerCommand 共用云服务目录生成容器帮助和执行提示，doctor 报告宿主模式。服务测试注入运行环境并在内存接收命令输出，双端参数测试直接传入配置。

.. verification:: 云端工作流回归
   :id: verification-cloud-workflow
   :status: active
   :implements: impl-cloud-workflow

   验证相对入口、配置原文保留和无效目录拒绝、重复构建稳定、云端打包参数、指南中的环境识别与提交规则、云端提交不推送、忽略清单含 .cli 且目录或符号链接均不入库、未配置 Git 作者时仍可提交、无缓存图片复用和损坏修复。验证帮助、版本、参数错误、运行资源检查、安装中断恢复、慢帧与混合错误，以及独立测试入口的触摸和截图。覆盖子目录、双端参数、服务分派前阻断、平台截图占位和发布字段保留。验证混合槽位、路径越界、缺少地址、地址错位与非 HTTPS 地址。在相同 Linux 环境切换项目运行时标志，验证容器使用宿主工具、登录不读取标准输入、查询不走本地绑定、编译失败不提示打包、本地分支行为保持原样。容器分流和构建参数用例在禁写权限下执行。

.. source:: TypeScript 服务端事务
   :id: req-server-entry
   :status: approved
   :implements: feat-maker-toolchain-1

   游戏作者可以在 TS 游戏工作区用 TypeScript 编辑并构建服务端逻辑和云事务。

.. interpretation:: 客户端和服务端独立启动
   :id: interpretation-server-entry
   :status: active
   :implements: req-server-entry

   在同一个工程声明两个入口。构建应使服务端可独立运行，保留 SDK 的事务方法和回调类型。

.. design:: 按项目配置生成启动函数
   :id: design-server-entry
   :status: approved
   :implements: interpretation-server-entry

   使用 .project/project.json 的 entry@server 和 entry@client 定位源码。客户端注册 UI，独立服务端只调用自己的 Game.start。缺失的入口或启动方法在构建时报告。场景验收仍只启动选定用例。

.. implementation:: 入口选择与转译
   :id: impl-server-entry
   :status: approved
   :implements: design-server-entry

   MakerConfiguration 提取入口，TypeScriptToLuaCompiler 验证并生成各自的 Start。

.. verification:: 双入口与事务调用
   :id: verification-server-entry
   :status: approved
   :implements: impl-server-entry

   检查独立入口、事务调用接收者、UI 注册范围和错误配置诊断。

.. source:: maker-ts test:visual
   :id: req-cli-preview-1
   :status: approved
   :implements: feat-maker-toolchain-1

   `maker-ts test:visual` 应在 Maker Runtime 中运行编译产物，渲染一次预览，然后退出。

.. interpretation:: 联机工程的本地图形预览
   :id: interpretation-cli-network-preview
   :status: active
   :implements: req-cli-preview-1

   联机或服务端工程的本地图形预览需要使用一次性测试服务运行在线客户端。该预览应保留现有的运行报告与截图流程，不修改游戏的正式运行配置。

.. source:: 复用预览所需的运行时
   :id: req-cli-preview-runtime
   :status: approved
   :implements: feat-maker-toolchain-1

   按官方 ``taptap-maker preview validate`` 的实际依赖准备图形预览，避免额外安装。Linux 云端优先检查并复用项目根目录的 ``.cli/UrhoXRuntime``，本阶段只实现检查与复用。Windows 和 macOS 参照官方实现。

.. interpretation:: Linux 本地预览复用项目 Runtime
   :id: interpretation-cli-linux-runtime
   :status: active
   :implements: req-cli-preview-runtime, req-cli-preview-1, req-maker-workspace-commands

   官方验收启动原生引擎。图形预览保留显式指定的运行时，Linux 默认使用项目内可执行文件，缺失或不可执行时报告路径。Windows 和 macOS 复用官方登记，缺失时沿用现有补装流程。内存验收仍使用 Web 引擎，复用已有完整资源。

.. design:: 按平台选择官方或项目 Runtime
   :id: dsn-cli-runtime-platform-selection
   :status: approved
   :implements: interpretation-cli-linux-runtime

   内置库按游戏根目录查询 Linux 运行时，供状态查询、图形预览与验收资源检查共用。仅在一次性验收中接入 Linux，按官方开发套件的工具模式启动，截图使用 Mesa 离屏渲染。保留官方进程管理、日志、报告和截图检查。Windows 和 macOS 沿用官方平台检查、运行参数及安装登记。

.. source:: maker-ts build:watch
   :id: req-cli-dev-1
   :status: approved
   :implements: feat-maker-toolchain-1

   `maker-ts build:watch` 应持续监视工作区文件，并在停止前自动重新构建发生变化的游戏源码。单次执行命令应能独立于此会话运行。

.. source:: SDK 同步
   :id: req-cli-sync-sdk-1
   :status: approved
   :implements: feat-maker-toolchain-1

   `maker-ts sync-sdk` 应从当前可用的 Maker Lua 声明中提取带版本的事实快照和 TypeScript 声明。

.. source:: UI 只通过 TSX 编辑
   :id: req-cli-import-ui-1
   :status: approved
   :implements: feat-maker-toolchain-1

   游戏界面只通过 TSX 编辑。反向转换只用于验证布局、节点标识与引用的一致性，不写回源码或提供另一条编辑路径。

.. source:: 运行时验证
   :id: req-cli-verify-1
   :status: approved
   :implements: feat-maker-toolchain-1

   `maker-ts test:runtime` 应运行指定的 Maker 工作区，返回运行时断言和带源码位置的失败信息，需要截图和版本证据时使用 `maker-ts test:visual`。

.. source:: 分层工具链
   :id: req-layered-toolchain-1
   :status: approved
   :implements: feat-maker-toolchain-1

   开发工具链应使用严格的 TypeScript，并通过明确的模块边界划分启动装配、CLI 展示、应用工作流、领域与编译器规则，以及基础设施。

.. source:: Agent 变更周期
   :id: req-agent-change-cycle-1
   :status: approved
   :implements: feat-maker-toolchain-1

   Agent 应能遵循一个可重复的周期，从确认行为和发现项目 API 开始，依次完成编辑、静态检查、产物生成、Maker 运行时验证、修正和可复现交付。

   提交前在当前工作区完成受影响路径的检查和回归验证。发布失败时先读取完整日志，定位根因。

.. interpretation:: 按失败原因修复并验证交付
   :id: interpretation-ci-repair
   :status: active
   :implements: req-agent-change-cycle-1

   根据失败步骤和日志区分工具缺陷、产物漂移和外部依赖故障。同一原因影响多条路径时，在负责该行为的模块修复并验证受影响路径。保留检查范围和失败语义，发布时按目标提交核对发布结果。

.. source:: Maker UI 与 SDK 契约
   :id: req-maker-ui-sdk-contracts-1
   :status: approved
   :implements: feat-maker-toolchain-1

   Maker 组件属性、子节点规则、TSX 组件事件及其参数契约和 SDK 声明应以带版本的平台事实为依据，并支持编写时检查和生成产物验证。

.. source:: TSX 编写体验评估
   :id: req-ui-author-format-evaluation-1
   :status: approved
   :implements: feat-maker-toolchain-1

   UI 作者文件采用 TSX。基于 Maker 评估本地编辑准确性、可读性、诊断能力、Lua 集成成本和渲染反馈时间。

.. source:: TypeScript 到 Lua 的运行时契约
   :id: req-typescript-lua-runtime-contract-1
   :status: approved
   :implements: feat-maker-toolchain-1

   游戏源码只允许使用 TypeScript 和 TSX。全部玩法逻辑、状态和事件处理用 TypeScript 编写，界面用 TSX 描述。Lua 仅为单向编译产物。严禁 TS 与 Lua 混写，严禁假设存在或需要手写 Lua 玩法模块。此要求同样适用于示例、测试和验收。任何模拟用户工作区的用例只要出现独立 Lua 文件就必须断言失败，包括未引用的文件和放入产物目录的文件。

   游戏代码应通过精确的 API 声明调用真实 Maker API，生成符合目标 Lua 语法的代码。编译器应采用从 TypeScript 到 Lua 的单向编译，并保持运行时行为、方法接收者约定、参数与返回值语义，以及 Maker 支持的模块加载方式。

   保持 TypeScript 语义的模块拆分应保持游戏行为。集合跨模块传递后，复制、遍历、成员查询和类型判断应与在同一模块执行时一致。

   转译应保持 TypeScript 的可观察行为、接收者与模块语义。当前转译采用标准 TSTL 输出，AOT 优化仅保留在内部实验中。

.. source:: 仅保留内部 AOT 实验
   :id: req-tstl-aot
   :status: active
   :implements: feat-maker-toolchain-1

   暂停游戏 Lua 的 AOT 优化开发。正式编译使用标准 TSTL 语义，不提供用户开关。保留独立实验和对照基准，撤下公开优化承诺和性能宣传。

.. interpretation:: 区分正式转译和实验
   :id: interpretation-tstl-aot
   :status: active
   :implements: req-tstl-aot, req-typescript-lua-runtime-contract-1

   静态方法初始化时调用 nil、控制流偏差属于正确性问题。固定模板的参数组合无法衡量模糊测试覆盖率。仅在真实游戏定位到 TSTL 性能瓶颈、有差分测试、模糊测试和失败用例缩减能力，且能逐项验证正确性与收益时重新评估。

.. design:: 限制实验插件的装配范围
   :id: dsn-tstl-aot
   :status: active
   :implements: interpretation-tstl-aot, dsn-typescript-lua-translation

   正式编译保留项目解析、Lua 注解、词法绑定、调用栈和源码映射。RequireMinimal 生成的运行库保持原样。实验入口按编译任务注册专用访问器和运行库改写，禁止修改依赖源码或污染读取缓存。

.. implementation:: 在独立测试中装配实验插件
   :id: impl-tstl-aot
   :status: active
   :implements: dsn-tstl-aot

   test/tstl-aot.ts 通过 TSTL 插件接口装配实验组。常规编译、脚手架和 CLI 均无实验开关。

.. verification:: 独立运行差分实验
   :id: verification-tstl-aot
   :status: active
   :implements: impl-tstl-aot

   pnpm run test:tstl-aot 按程序编号对照 Node、原版 TSTL 和实验产物，记录调用点及产物大小。正式编译另行核对共享运行库和分派行为。

.. source:: 暂停静态分派优化
   :id: req-static-dispatch-optimization
   :status: active
   :implements: req-tstl-aot

   保留继承方法复制实验，正式编译不依赖方法不可替换的假设。

.. interpretation:: 区分规则检查与转译
   :id: interpretation-static-dispatch-optimization
   :status: active
   :implements: req-static-dispatch-optimization

   工程自选 ESLint 规则，转译器不额外执行实验所需的分派诊断。

.. design:: 在实验中观察继承分派
   :id: dsn-static-dispatch-optimization
   :status: active
   :implements: interpretation-static-dispatch-optimization, dsn-tstl-aot

   仅在实验组装配 LuaDispatch，原版继承链作为对照。

.. implementation:: 保留继承实验访问器
   :id: impl-static-dispatch-optimization
   :status: active
   :implements: dsn-static-dispatch-optimization

   LuaDispatch 在实验组生成继承方法赋值。

.. verification:: 对照继承行为
   :id: verification-static-dispatch-optimization
   :status: active
   :implements: impl-static-dispatch-optimization

   实验用例比较继承、重写和接收者的运行结果与原型赋值数量。

.. source:: 暂停方法提前绑定和类树优化
   :id: req-aot-class-calls
   :status: active
   :implements: req-tstl-aot

   直接调用、类编号区间和接收者推断仅保留为内部实验。

.. interpretation:: 保留运行时方法查找
   :id: interpretation-aot-class-calls
   :status: active
   :implements: req-aot-class-calls, req-static-dispatch-optimization

   正式编译遵循标准 TSTL 的求值顺序、方法查找与类型判断。

.. design:: 仅在实验组绑定方法和编码类树
   :id: dsn-aot-class-calls
   :status: active
   :implements: interpretation-aot-class-calls, dsn-static-dispatch-optimization

   实验组组合 LuaDirectCalls、ReceiverFlow、LuaClassRanges 和相应的共享运行库改写。

.. implementation:: 保留实验调用与区间编码
   :id: impl-aot-class-calls
   :status: active
   :implements: dsn-aot-class-calls

   实验访问器登记已绑定的调用节点，实验打印器输出相应调用，实验运行库处理类区间。

.. verification:: 对照直接调用与区间判断
   :id: verification-aot-class-calls
   :status: active
   :implements: impl-aot-class-calls

   独立实验按生成程序类别核对调用、继承和类型判断的结果。

.. source:: 云端 Lua 诊断的可信度
   :id: req-lua-lsp
   :status: approved
   :implements: feat-maker-toolchain-1

   编译产物应携带类型注解和说明注释，避免云端 Agent 在常见语法下频繁误报。自动生成多种语法的编译产物并运行 Lua 语言服务诊断，覆盖数组索引、枚举初始化、对象字段等场景，保留对真实错误的发现能力。

   按实际赋值和调用路径核对空值警告。对不可空的值消除误报，对确实可能为空的值保留错误发现能力。

   保持运行行为，消除编译产物中的局部变量重名、未使用和优先使用局部别名提示。编译时记录上下文并动态避让重名，生成映射注释。测试覆盖这些提示、警告和错误。

.. source:: Lua 产物的行号映射
   :id: req-lua-source-map
   :status: approved
   :implements: feat-maker-toolchain-1

   编译时应生成行号映射，支持从 Lua 文件和行号追溯到 TypeScript 源文件和行号。部署的 Lua 脚本携带行号映射。引擎进入游戏时由运行时壳在 Lua 栈展开前捕获错误，生成逐帧换行的 TypeScript 调用栈，再用单层 Lua 调用栈重抛。运行时壳使用 TypeScript 编写，由 TSTL 随游戏编译。

   对编译时改名的标识符，声明和各处引用均可通过 source map 还原 TypeScript 文件、原名、行和列。

.. interpretation:: 按实际运行的脚本行号定位源码
   :id: interpretation-lua-source-map
   :status: active
   :implements: req-lua-source-map, req-cli-build-1

   映射覆盖入口和其他游戏模块。组件注册和运行库导入占用的行数应计入最终位置，自动生成的前导代码不指向游戏源码。启动、客户端、服务端和引擎回调共用运行时壳。预览和无头验收读取已映射的错误；CLI 可以继续定位未覆盖的旧日志帧。已有工程再次构建和提交时应移除旧映射文件。

.. design:: 在 Lua 中捕获和映射运行时堆栈
   :id: dsn-lua-source-map
   :status: approved
   :implements: interpretation-lua-source-map

   TSTL 打印时将行映射内联到对应 Lua 模块。运行时共用 xpcall 错误处理器，使用 debug.getinfo 收集栈帧并映射源码位置。游戏返回表达式保留调用帧和原有返回值位置。内部错误被边界截获，处理完成后调用 error(message, 0)。工具仍使用完整 Source Map 来定位带列号的 Lua 诊断。构建清理 scripts 下旧版生成的 ``.lua.map`` 及其元数据。

.. implementation:: 内联映射和运行时错误壳
   :id: impl-lua-stack
   :status: active
   :implements: dsn-lua-source-map

   GameLibraries 将运行时壳的 TS 源码注册在本次编译的 rootDir，并加载 Lua 原生声明。常规入口和测试入口都从 scripts/__maker_stack.lua 加载同一运行时壳。运行时壳只依赖 Lua 原生接口和 TSTL 运行库。LuaStack 加载壳模块导出的 RuntimeStack，按无接收者的约定传递回调，保留同步重入、回调标识和多返回值中的空位。LuaStack 按原始声明区分引擎实例方法与回调字段，保留引擎对象接收者。在入口和平台回调处接入同一个错误边界，发射时嵌入各游戏脚本的行号映射。壳自身不参与行号映射。

.. verification:: Maker Runtime 显示逐帧 TypeScript 错误
   :id: ver-lua-runtime-stack
   :status: active
   :implements: impl-lua-stack

   从启动、双端入口、事件、UI 和 SDK 异步回调触发异常，核对原始错误、换行分隔的 TypeScript 位置和外部 Lua 错误边界。验证回调包装保持函数身份、重入和多返回值的数量与次序。在真实游戏的测试入口核对运行时壳可加载，单独装配注解与调用栈核对同一表达式的 TS 行号。

.. source:: 编译时提示独立 Lua
   :id: req-independent-lua-warning
   :status: approved
   :implements: feat-maker-toolchain-1

   编译时若工作区出现独立 Lua 文件，应提示“工具不支持Lua与TS的混合 因此建议移除Lua以消除歧义和干扰”。

.. interpretation:: 区分游戏源码和标准 Maker 工程内容
   :id: interpretation-independent-lua-warning
   :status: active
   :implements: req-independent-lua-warning, req-typescript-lua-runtime-contract-1

   提示用于指出独立脚本，不自动删除文件，不引入混合编译。正常编译产物和 Maker 官方库不触发提示。临时目录内另行绑定的 Maker 工程有独立的脚本和开发包，归属该工程。模拟工作区的独立 Lua 失败断言继续生效。

.. design:: 构建报告独立脚本路径
   :id: dsn-independent-lua-warning
   :status: approved
   :implements: interpretation-independent-lua-warning

   构建扫描游戏仓库中的脚本，排除依赖、版本库和当前编译输出。仅在工程根目录的 ``.tmp/`` 下，用 ``.maker-mcp/config.json`` 和 ``.maker/ai-dev-kit-version.json`` 识别另行绑定的 Maker 工程，扫描到该工程根时停止下探。普通临时目录继续扫描。向标准错误流报告提示与相对路径。提示本身不改变退出码。迁入时保留 scripts 中的手写 Lua 和配套元数据，若与编译目标重名，报告输出冲突并在写入前停止。资源投影排除 Lua。

.. source:: 存量 Maker 项目一次性迁移到 TypeScript
   :id: req-existing-maker-to-ts
   :status: pending
   :implements: feat-maker-toolchain-1

   未来可选任务。初始化存量项目时，将已有 Lua 一次性反向转译为 TypeScript。生成的 TS 再正向编译后，游戏行为必须与原项目一致，不要求 Lua 文件逐字相同。

.. interpretation:: 一次性迁移的验收边界
   :id: interpretation-existing-maker-to-ts
   :status: pending
   :implements: req-existing-maker-to-ts, req-typescript-lua-runtime-contract-1

   迁移仅发生在初始化阶段。迁移后仍只维护 TS 和 TSX，沿用单向构建。验收比较相同输入下原项目与重新编译项目的可观察行为。

.. source:: 作者工作区与 Maker 工作区的归属
   :id: req-workspace-mapping-ownership-1
   :status: approved
   :implements: feat-maker-toolchain-1

   作者源码工作区和 Maker 运行时工作区应明确各自的归属和路径映射。生成产物应可重复；映射文件出现冲突修改时，应在导入或重新构建前报告可处理的差异。

.. source:: 预览证据
   :id: req-preview-evidence-1
   :status: approved
   :implements: feat-maker-toolchain-1

   每项运行时验证结果都应标明用于评估变更的源码与产物版本、目标平台、视口、输入状态、断言、日志和截图。

.. source:: 持久化真实 TypeScript 小游戏案例
   :id: req-ts-game-examples
   :status: approved
   :implements: feat-maker-toolchain-1

   maker-ts 仓库应长期保存一组真实的 TypeScript 小游戏工程，作为本项目的测试数据。优先通过这些工程证明游戏能从源码构建并在 Maker Runtime 中跑通，同时证明编译产物正确访问底层 Maker API。

   首批交付 2048、贪吃蛇、俄罗斯方块玩法和数独四个可实际运行的简易示例。每个示例都应有完整玩法和可操作的完整界面。

.. interpretation:: 分别验证玩法运行与编译后的 API 调用
   :id: interpretation-ts-game-examples
   :status: active
   :implements: req-ts-game-examples, req-typescript-lua-runtime-contract-1, req-maker-api-coverage-1, req-author-flow-source

   每个案例都应能从仓库检出的工程独立重建。玩法、状态和输入处理使用 TS，界面使用 TSX。测试从这些源码生成 Lua，并在 Maker Runtime 中实际执行关键玩法操作，核对状态变化及界面反馈。

   对案例实际使用的底层 API，逐项关联 TS 调用位置、生成的 Lua 调用和运行时结果。核对目标 API、接收者、参数顺序与取值，以及用到的返回值和回调语义。

.. design:: 小游戏工程与可重复验收场景
   :id: dsn-ts-game-examples
   :status: proposed
   :implements: interpretation-ts-game-examples, dsn-typescript-lua-translation, dsn-maker-api-coverage-1, dsn-maker-runtime-evidence-1

   在 maker-ts 工作区的 test/games/ 下按游戏保存独立的 TS 游戏工程、必要资源、初始状态、操作序列与预期结果。测试在游戏目录内存编译，核对生成的 Lua 调用，通过 TS 验收入口在 Maker Runtime 中操作游戏。按案例输出源码和产物版本、断言及日志。仓库中的案例不依赖预置 Lua 玩法脚本。

   首批候选场景：

   - 2048：一行四个 2 向左滑动后，核对两个 4 和本次增加的 8 分，在新方块生成前检查合并结果。
   - 贪吃蛇：转向吃到食物后核对长度和得分，再触发自身碰撞并核对结束状态。
   - 俄罗斯方块：移动、旋转并落定方块，核对满行消除和上方方块下移。
   - 数独：在固定题面填入冲突数字，核对冲突反馈，修正并填完后核对完成状态。

.. source:: 小游戏案例的工作区和类型声明
   :id: req-ts-game-cases
   :status: approved
   :implements: feat-maker-toolchain-1

   测试目录里的每个小游戏应具备标准 TS 游戏工作区结构。共用内容通过链接复用，避免重复保存 SDK。仓库内的工具和游戏只使用当前 SDK，删除旧版兼容与回退路径，架构测试验证来源唯一。静态资源索引按游戏独立维护。四个游戏均以完整游戏仓库重新推送，在远端终端也能独立运行工具链。直接打开案例的 TS、TSX 文件时即可解析 Maker API、UI 组件、页面节点和事件类型。

.. interpretation:: 小游戏工程的可复现性与验收范围
   :id: interpretation-ts-game-cases
   :status: active
   :implements: req-ts-game-cases, req-ts-game-examples, req-typescript-lua-runtime-contract-1, req-maker-api-coverage-1, req-author-flow-source

   每个案例都应能从仓库中保存的工程重新构建，在 Maker Runtime 中接受操作并完成可验证的核心玩法。玩法、状态和事件处理只写 TS，界面用 TSX。游戏 Lua 全部由构建生成。逐个案例核对其实际使用的 Maker API，从 TS 调用点追踪到生成的 Lua 调用和运行结果。

.. design:: 小游戏案例的构建与行为验证
   :id: dsn-ts-game-cases
   :status: approved
   :implements: interpretation-ts-game-cases, req-ts-game-cases, dsn-author-flow, dsn-typescript-lua-runtime-1, dsn-maker-api-coverage-1, dsn-maker-runtime-evidence-1

   各案例使用独立 tsconfig.json 和模板的 JSX 保留模式。仓库内四个案例通过 npm 本地文件依赖直接引用仓库根包。CLI、游戏源码、Node 测试和 ESLint 只使用当前工作区的同一个 SDK。缺少当前包或类型时直接报告具体路径，禁止回退到旧发行版或工程副本。资源与页面类型由 StaticResources 按游戏生成。脚手架公共文件只装配一份，逐文件硬链接到各游戏根目录。Git 检出后保留内容相同的普通文件，内容冲突时报错。复用各自绑定的项目和 Git 历史。games:prepare 使用工具清单生成案例依赖，npm 在各游戏原目录维护本地链接与锁文件。保留云端合并后的 .gitignore。验收在原目录检查类型及声明来源，再对照标准工程执行构建。

   仓库保存各工程的源码、资源、构建配置、测试输入与预期结果。在各游戏原目录用仓库当前编译器执行检查和构建，逐文件核对已保存的 Lua 与本次编译结果。对照 Maker SDK 和运行时约定，检查生成脚本中的 API 符号、方法接收者、参数顺序和返回值使用方式。运行同一批产物，记录输入、业务断言及对应的运行报告，分别判定编译结果与游戏行为。

   每个案例提供棋盘、操作、状态反馈、结束判定和重新开始。数字合并和数独按操作推进，贪吃蛇与原创落块游戏使用 Maker 帧更新。玩法输入走棋盘指针与键盘，重开和暂停等元操作可以保留按钮。验证以下场景。

   - 2048：在固定棋盘上执行一次移动，核对合并位置、每个方块的合并次数和得分。
   - 贪吃蛇：按给定方向移动，核对吃到食物后的长度和发生碰撞后的游戏状态。
   - 俄罗斯方块：在指定棋盘上旋转并落定方块，核对消行及上方方块下移的结果。
   - 数独：在给定题面上填数，核对固定格保护、行列及宫内冲突和完成判定。

.. source:: 小游戏案例的真实操作
   :id: req-ts-game-controls
   :status: approved
   :implements: feat-maker-toolchain-1

   四个小游戏案例必须在真实移动端和 PC 上可直接操作，并符合各玩法既有惯例。方向类玩法使用棋盘滑动和键盘，点选类玩法使用点击。不得用屏幕方向键按钮代替滑动或键盘。重开、暂停等元操作可以保留按钮。

.. source:: 操作状态按真实可缺建模
   :id: req-ts-game-input-presence
   :status: approved
   :implements: feat-maker-toolchain-1

   值域按是否真实可缺建模。始终存在的操作状态必须是实值，不得写成可空，也不得用空值兜底代替真实输入边界。只有实际输入边界才做校验。

.. source:: 案例画面全屏适配
   :id: req-ts-game-layout
   :status: approved
   :implements: feat-maker-toolchain-1

   四个小游戏案例的画面按当前视口全屏适配，棋盘占据主体，格子等大对齐。数独的棋盘和全部操作须在屏幕内。2048 展示移动、合并和出现动效。为落块玩法更名并精修界面。

.. interpretation:: 按玩法惯例选择指针、点击和键盘
   :id: interpretation-ts-game-controls
   :status: active
   :implements: req-ts-game-controls, req-ts-game-input-presence, req-ts-game-examples

   2048 与贪吃蛇一次滑动对应一次方向。落块只在按住拖动时响应鼠标平移与下滑，点按旋转，悬停、释放和取消后移动均不触发。数独点格后点数字或按键盘填入。PC 保留键盘操作。运行时验收走同一套指针或点击入口。

   指针手势的起点、步进计数和已经创建的棋盘格子、数字键在读取时都有值，因此必须是实值。把非空状态写成可空或用空值兜底迁就检查，违反操作状态按真实可缺建模。

.. interpretation:: 棋盘区按视口缩放且保持格网比例
   :id: interpretation-ts-game-layout
   :status: active
   :implements: req-ts-game-layout, req-ts-game-examples

   棋盘在扣除标题、提示与操作区的可用空间内保持正方格。视口变化后重新分配空间。2048 文本长度不影响格宽，动效保留移动方向、合并位置和新增格子。落块名称在游戏、案例页和发行配置中统一。

.. design:: 四案例输入与元操作分工
   :id: dsn-ts-game-controls
   :status: approved
   :implements: interpretation-ts-game-controls, dsn-ts-game-cases

   棋盘覆盖透明 pad。2048 与贪吃蛇按起点和终点判定方向。方块消行跟踪按下的指针及主键状态，按实际格距步进平移或软降，释放和取消时结束追踪。未发生拖动的轻点旋转。

   - 2048：棋盘滑动一次移动一次；方向键和 WASD 同步；重开保留按钮，R 键同效。
   - 贪吃蛇：滑动或方向键转向并可开局；空格或 P 暂停；重开保留按钮。
   - 方块消行：按住左右拖动平移，点按旋转，按住下拖软降，空格直落。保留方向键、WASD、X、暂停与重开。
   - 数独：点格后点数字键盘或按 1-9；方向键改选区；退格或 0 擦除。数字键盘保留，因为移动端没有物理数字键。

.. design:: 四案例棋盘视口缩放
   :id: dsn-ts-game-layout
   :status: approved
   :implements: interpretation-ts-game-layout, dsn-ts-game-cases

   选择“方块消行”作为落块玩法名称。四款游戏以逻辑短边为基准，横屏棋盘与操作区并排，竖屏上下排列。格距由可用宽高与行列数共同决定，触控层和格子共用坐标。数独计入宫线与数字键尺寸。2048 保留每个数字的起点与终点，在固定底格上插值和缩放。方块消行显示落点。

.. source:: 可由玩家直接体验的 Maker 版本
   :id: req-playable-maker-builds
   :status: approved
   :implements: feat-maker-toolchain-1

   四个小游戏要从实际源码编译，使用 Maker 运行和发布，提供玩家可打开的体验入口。

.. interpretation:: 正常游戏入口交付
   :id: interpretation-playable-maker-builds
   :status: active
   :implements: req-playable-maker-builds

   交付使用游戏自身的 Game.start，记录每个项目的远端构建结果和可玩地址。区分远端试玩和正式上架状态。

.. design:: Maker 远端构建入口
   :id: dsn-playable-maker-builds
   :status: approved
   :implements: interpretation-playable-maker-builds

   转译器用全局 function Start() 声明满足 Maker 远端入口检查。初始化直接读取官方项目选择函数返回的项目 ID。

.. implementation:: 四个 TS 游戏案例
   :id: impl-ts-game-cases
   :status: active
   :implements: dsn-ts-game-cases, dsn-ts-game-controls, dsn-ts-game-layout, dsn-playable-maker-builds

   test/games 下分别保存四套 TS 源码和静态 TSX 页面。游戏工程由脚手架生成。src/maintenance/prepare-games.ts 保留各游戏已有的独立配置，Maker 回写的 scripts/.luarc.json 留在游戏仓库。棋盘使用 Maker 组件的 SetBackgroundColor 更新颜色。玩法输入走棋盘指针与键盘，起点和步进用数字字段，元操作按钮走页面事件。棋盘区按 dsn-ts-game-layout 在视口内缩放。

.. verification:: 小游戏行为和 Maker 运行
   :id: verification-ts-game-cases
   :status: active
   :implements: impl-ts-game-cases

   云端合并后执行 games:prepare，核对各游戏的 .gitignore 与提交内容一致。使用 node:test 验证玩法规则、合并路径和落点。通过 Maker Runtime 核对横竖屏格子尺寸、屏幕边界和截图。验证 2048 动效，落块悬停、按下、移动、释放、取消和重开，核对 PASS_merge、PASS_snake、PASS_blocks、PASS_sudoku。以 maker-ts maker submit 上传四个 Maker 工程，核对源码、配置、脚本及远端构建结果。

.. implementation:: 生成工程运行工作流 CLI
   :id: impl-cli-runtime-workflows
   :status: active
   :implements: dsn-maker-runtime-evidence-1, dsn-cli-network-preview, dsn-maker-workspace-mapping-1, dsn-author-flow, dsn-cli-runtime-platform-selection, dsn-maker-agent-change-cycle-1

   工作区 CLI 提供 test:visual、test:runtime、build:watch。预览可选运行报告、截图帧及视口，`--network` 将联机模式及按本地构建版本生成的测试服务清单传递给 Maker Runtime；验证要求运行标记并保留来源/产物哈希；开发命令监听源码和资源变化后重建。产品工作流验收矩阵唯一位于 test/acceptance-matrix.json。

.. verification:: 运行工作流及默认测试覆盖矩阵
   :id: verification-cli-runtime-workflows
   :status: active
   :implements: impl-cli-runtime-workflows

   test/architecture.test.ts 验证安装检查先于依赖加载，以及首次绑定失败时保留原错误且不写入绑定。test/games.test.ts 在四个游戏目录内核对当前编译器生成的 Lua。

   test/acceptance-matrix.test.ts 确认矩阵中的套件均由默认 pnpm test glob 包含，并核对 npm 发布工作流的触发事件和分支条件。生成工程运行三个工作流，验证监听重建和错误恢复。工作区集成测试检查单机工程会拒绝 `--network`，并核对按编译项目版本生成的测试服务清单；联机工程通过 Maker Runtime 生成实际运行证据。

.. verification:: 唯一默认验收矩阵
   :id: verification-acceptance-matrix
   :status: active
   :implements: impl-author-flow, impl-cli-runtime-workflows, impl-requirements-trace, impl-npm-publish

   验证同一多行 JSDoc 中的多个验证 ID 均被收录，单行注释不作为锚点。核对仓库工作流清单只包含 npm.yml，且只执行发布准备和发布作业。

   test/acceptance-matrix.json 是项目工作流的唯一验收索引，逐项列出需求 ID、测试文件、默认命令和行为案例，并登记 npm 发布作业。pnpm test 运行索引中的全部套件。编译入口与转译用例、资源构建与 TSX 事件用例分别在独立 Node 测试进程运行，避免同一进程累积多组 SDK 编译上下文。GitHub Actions 仅使用托管 ubuntu-latest runner；全部测试在本地执行。需 Maker Runtime 的 author-flow 套件，由 `pnpm run test:author-flow` 在已安装运行时的环境执行，不进入 CI。

.. source:: 对比评估
   :id: req-maker-agent-comparative-evaluation-1
   :status: approved
   :implements: feat-maker-toolchain-1

   应使用相同的模型、任务、初始修订版本、资源和验收标准，将该工具链与 Maker 工作流基线进行评估，并报告实测改进、无明显变化、回退和失败情况。

.. source:: 工具链自检
   :id: req-toolchain-self-hosting-1
   :status: approved
   :implements: feat-maker-toolchain-1

   工具链应对自身的 TypeScript 和 JavaScript 实现运行适用的架构、风格和测试质量检查，并通过成功与失败示例验证规则标识符和源码位置。

.. source:: Maker 事实溯源
   :id: req-maker-facts-provenance-1
   :status: approved
   :implements: feat-maker-toolchain-1

   生成的 Maker API 事实应保留来源路径、源码位置、平台版本和可用状态，以便审查变更和未解决的声明。

.. source:: SDK 快照可复现性
   :id: req-maker-sdk-snapshot-reproducibility-1
   :status: approved
   :implements: feat-maker-toolchain-1

   SDK 同步应根据锁定的声明输入生成确定性快照；使用相同输入重复同步时不应产生任何变更。

.. source:: 直接从 Maker 上游取得 SDK 输入
   :id: req-sdk-upstream
   :status: approved
   :implements: feat-maker-toolchain-1

   去掉冗余的参考工程和原文副本。原先依赖它们的功能直接通过上游 Maker 获取所需内容，并能识别上游更新。一般读取在内存中处理，避免重复获取和计算，按需输出供查阅。

.. interpretation:: SDK 维护共用一个可核验的来源
   :id: int-sdk-upstream
   :status: active
   :implements: req-sdk-upstream, req-maker-sdk-snapshot-reproducibility-1

   SDK 生成、UI 同步、诊断和测试共用锁定版本的声明、库和引擎文档。同步时查询上游当前版本并报告差异。同一进程的并发读取和重复读取共用结果。游戏使用发行包中的生成结果。

.. design:: 按 SDK 锁获取官方开发包
   :id: dsn-sdk-upstream
   :status: approved
   :implements: int-sdk-upstream

   maker-mcp 的项目安装流程会初始化工程并安装技能。内置库复用其版本查询、版本地址、开发包下载及 yauzl 的 fromBufferPromise。按 maker-sdk.lock.json 的 sourceVersion 获取归档并核验 SHA-256。声明、库与文档在内存中读取，按进程共享加载任务和补丁结果。仅显式同步输出生效声明，Lua 语言服务通过 didOpen 接收内存文档。同步查询上游版本，普通编译和检查直接使用已生成的类型与事实。

.. implementation:: 使用官方开发包原文
   :id: impl-sdk-upstream
   :status: active
   :implements: dsn-sdk-upstream

   内置库提供上游接口，维护命令和验证入口共用开发包，UI 分析直接读取实际文件。

.. verification:: 核对 SDK 来源与版本差异
   :id: ver-sdk-upstream
   :status: active
   :implements: impl-sdk-upstream

   核验真实开发包、版本与文件内容、失败的获取、并发复用、旧副本残留、补丁差异、UI 和文档检查结果。

.. source:: 运行时依赖审计
   :id: req-maker-runtime-dependency-audit-1
   :status: approved
   :implements: feat-maker-toolchain-1

   工具链应从游戏入口追踪可达的运行时依赖，覆盖 TypeScript 导入以及由 TypeScript 生成的 Lua 模块；区分仅供开发使用的依赖，并附带证据报告尚未解析的动态或原生依赖。

.. source:: 游戏本地方法禁令
   :id: req-game-native-method-policy-1
   :status: approved
   :implements: feat-maker-toolchain-1

   游戏工程禁止触达本地二进制实现的 Native Method。规则不能按 Node 方法名整体禁用；某个 Node 方法的递归调用闭包没有到达本地二进制实现时允许使用。规则以独立、可开源和可发布到 npm 的 ESLint 包提供，Maker 主项目不依赖该包，游戏模板直接依赖并启用该包。实现应缓存模块分析结果，并通过闭包扩展避免对同一调用图重复计算。

.. interpretation:: 游戏工程按实现可达性判定 Native Method
   :id: interpretation-game-native-method-policy-1
   :status: active
   :implements: req-game-native-method-policy-1

   Native Method 指最终能沿 Node 核心模块实现调用到本地二进制绑定的调用点。Node 模块中仅由 JavaScript 实现且调用闭包没有触达该绑定的方法保留可用。判断放在游戏工作区的 ESLint 声明式规则中，不再由 Maker 的 TypeScript 项目依赖图把所有 Node 内置模块统一判禁。

.. design:: ESLint Native Method 插件
   :id: dsn-game-native-method-eslint-1
   :status: approved
   :implements: interpretation-game-native-method-policy-1

   独立 npm 包读取当前 Node 版本提供的核心模块源码，建立函数调用图，以触达 `internalBinding()` 或 `process.binding()` 的函数作为闭包初始集合，循环扩展其调用者集合，并缓存每个核心模块的分析结果。ESLint 规则解析游戏源码中的静态导入、命名导入、命名空间属性访问和静态 `require`，只报告能映射到该闭包的调用点。游戏模板的 ESLint 配置启用该规则，Maker 主项目不引入该包。

.. source:: Maker API 覆盖率
   :id: req-maker-api-coverage-1
   :status: approved
   :implements: feat-maker-toolchain-1

   API 覆盖率报告应分别列出声明覆盖率、成功编译覆盖率，以及在 Maker Runtime 中实际调用过的 API，并包含尚未解决的签名和调用约定。

.. source:: 分阶段交付
   :id: req-maker-toolchain-staged-delivery-1
   :status: approved
   :implements: feat-maker-toolchain-1

   工具链应分阶段交付自检、TypeScript 到 Lua 的运行时验证、SDK 同步、类型化 UI 与视觉反馈、项目工作区集成和实证评估；每个阶段都应能独立验证。

.. design:: 架构与模块边界
   :id: dsn-maker-modular-architecture-1
   :status: approved
   :implements: req-layered-toolchain-1, req-cli-init-1, req-cli-sync-sdk-1

   该工具链采用 Node.js 和严格 TypeScript 构建为模块化单体。作者在工具工作区中使用 TypeScript 和 TSX，构建生成 Lua 与 `.ui.json`。TSX 与 `.ui.json` 的双向转换用于验证固定契约内的信息保持，不作为游戏业务主线。Maker 项目与 TS 游戏工作区共用根目录，产物目录不作为编译输入。单一 CLI 服务于开发者、Agent 和 Git 钩子。启动层加载项目配置并装配依赖。CLI 解析参数并呈现服务返回的结构化结果。应用服务编排用例。领域规则和编译器规则保持可独立测试。基础设施层负责文件系统、原生引擎和 Maker 库适配。

   保留构造器注入、按职责划分模块、公开服务与类型边界，以及明确的依赖方向。反射扫描、动态代理、AOP 和新增 IoC 容器不在范围内。使用 TypeScript Compiler API 分析作者源码。工具本身的 TypeScript 与作者工作区的 TypeScript/TSX 保持项目边界，但作者只通过 TypeScript/TSX 表达游戏逻辑和 UI；Lua 与 `.ui.json` 是编译产物。

   模块职责映射：
   - `application`、`workspace` 和 `infrastructure` 通过 `init` 管理项目映射、规则安装和 Git 配置。
   - `sdk` 通过 `sync-sdk` 提取 Lua 声明、生成事实与类型，并测量覆盖率。
   - `inspection` 通过 `check` 执行类型、OOP、架构和代码异味检查。
   - `application` 与 `compiler` 通过 `build` 生成 Lua 和 UI JSON，反向转换仅在内存中验证一致性。
   - `application` 与 `infrastructure` 通过 `test:runtime` 记录运行时断言，通过 `test:visual` 保存截图。

   内部 `sync-sdk` 无需参数，读取库内固定的 Maker 声明，生成可直接静态解析的 `maker-facts.ts`、声明和版本锁。项目内同步命令从随项目交付的静态事实重建类型声明。

.. design:: Agent 工作流与诊断
   :id: dsn-maker-agent-change-cycle-1
   :status: approved
   :implements: req-agent-change-cycle-1, interpretation-ci-repair, req-cli-check-diagnostics-1, req-cli-verify-1

   任务流程如下：确认行为和证据条件，发现 API 与示例，编辑源码，检查类型和架构，确定性地生成产物，在 Maker Runtime 中执行断言并渲染，根据诊断信息或截图修正源码，最后检查暂存的改动并提交。

   在现有工程通过对应入口验证已知失败。编译器输出改变时，用当前编译器重建受控案例并逐文件比较。启动依赖和首次绑定的回归在发起外部操作前验证。修复汇总后按正常提交、推送和检查流程验收。

   诊断信息应标明相对于项目的文件、行、列、规则、出错字段、预期类型和修复方法。使用相同输入调用服务和 CLI 时，应返回相同的结构化诊断。`test:visual` 结果应将截图和运行时失败关联到源码及生成产物的修订版本。

.. design:: UI 编写与组件契约
   :id: dsn-maker-ui-authoring-1
   :status: approved
   :implements: req-maker-ui-sdk-contracts-1, req-ui-author-format-evaluation-1, req-typescript-lua-runtime-contract-1

   以完整的 TSX 页面模块和引用它的 TS 玩法代码构建跨 UI 与玩法原型。以 Maker 实际消费的 ``.ui.json`` 和渲染结果核对模块引用、类型诊断及布局变更。

   组件和 API 声明应基于当前 Maker 编辑器、运行时加载规则、SDK 资料和已验证资源生成，并记录来源版本与目标版本。根据同一份组件规范生成作者侧类型和产物验证规则，涵盖组件专属属性、必填字段、枚举、支持的子节点、节点 ID、资源、事件引用和跨文件约束。稳定声明直接生成到工作区；只有测得声明体量或语言服务延迟确有需要时，才考虑虚拟文件系统。

   页面契约定义稳定的节点 ID、事件及参数、可写状态和节点引用。生成的 TypeScript 声明支持编辑时检查，生成的 Lua 负责处理运行时事件。状态和游戏行为全部定义在 TypeScript 源码中。

.. design:: 单向编译与对象行为
   :id: dsn-typescript-lua-runtime-1
   :status: approved
   :implements: req-cli-build-1, req-cli-preview-1, req-typescript-lua-runtime-contract-1, interpretation-typescript-lua-translation

   使用现有编译器将 TypeScript 游戏逻辑单向编译为 Lua。类型注解、注释和源码结构可能会丢失。生成的 Lua 必须保持原有行为，并遵循 Maker 实际采用的 Lua API 接收者、参数、返回值、数组索引、模块加载和回调约定。UI 布局依据 `dsn-tsx-ui-json-lossless` 定义的固定契约双向转换，用往返测试验证信息保持。

   首个运行时验证应将 TypeScript 类及其依赖一同编译，加载生成的模块。运行两个实例并验证状态隔离、继承、方法重写、回调接收者和可见的页面状态更新。应根据真实运行时断言确定支持的编译器子集，不能只检查 Lua 语法是否有效。

.. design:: 工作区映射与产物归属
   :id: dsn-maker-workspace-mapping-1
   :status: approved
   :implements: req-cli-init-1, req-cli-build-1, req-cli-import-ui-1, req-workspace-mapping-ownership-1, interpretation-tsx-ui-json-lossless

   游戏工程在根目录绑定 Maker，scripts/ 与 built-assets/ 为普通产物目录。构建从配置枚举和模块加载两个环节排除产物树。

   构建应确定性地生成 `.ui.json` 和 Lua 文件。目标位置遵循 Maker 官方规范；未规定时按 TSX 源文件相对位置映射。UI 双向转译遵循 `dsn-tsx-ui-json-lossless`，往返验证固定契约内的信息无损。所有玩法脚本均从 TypeScript 重新生成，产物目录不得提供玩法源码。工具仓库 CI 应使用锁定版本重新构建并检测生成产物是否发生偏移；只有 Maker 构建要求时，提交中才包含生成产物。

.. design:: 运行时预览与证据
   :id: dsn-maker-runtime-evidence-1
   :status: approved
   :implements: interpretation-author-flow, req-cli-preview-1, req-cli-verify-1, req-preview-evidence-1

   直接在当前项目目录运行已安装的原生引擎。图形测试使用后台桌面，复用本机安装。分别测量类型检查、编译、运行时启动和截图耗时。只有在测量确认重复解析是主要成本时，才复用编译器进程。build:watch 持续监听源码、配置和资源，在修复错误后自动重新构建。

   每次预览都应记录源码和产物修订版本、页面、目标平台、视口、输入状态、运行时版本、断言结果、日志和截图路径。源码报错后，只有在标明截图对应的源码修订版本和当前检查状态时，才可继续显示此前有效的截图。使用固定输入对比常规和窄屏视口，以及两种文本状态。在本地执行无头断言和固定帧截图。截图用于证明渲染状态，断言和引擎结果则应单独报告。

.. design:: 联机工程的 Maker Runtime 预览
   :id: dsn-cli-network-preview
   :status: active
   :implements: interpretation-cli-network-preview, req-cli-preview-1

   图形预览命令以显式 `--network` 向 Maker Runtime 提交联机模式，并从编译项目版本生成 ``dist/latest.json`` 供测试服务读取。Maker Runtime 据工程网络配置分配本次预览的测试服务；单机工程拒绝网络选项。预览仍使用原有截图帧、视口和运行证据目录。

.. design:: 对比评估
   :id: dsn-maker-workflow-evaluation-1
   :status: approved
   :implements: req-maker-agent-comparative-evaluation-1

   使用相同的模型、任务、初始修订版本、资源和验收规则，将官方 Maker Agent 工作流与该工具链进行比较。分别重复新建界面、调整布局和修改玩法行为三类任务。比较不同格式时应使用同一后端和渲染器。

   记录包含工具启动、诊断、编译和渲染时间在内的完成耗时；行为断言通过率和固定清单中的视觉缺陷；有效编辑轮次、首次发现错误的阶段和人工介入情况；以及干净工作区中的可复现性，并附带关联源码的截图和日志。保留每项任务的原始证据及重复测量结果。报告改进、无明显变化和回退。演示内容包括捕获类型错误、根据截图修正，以及干净检出后的重新构建。

.. design:: 工具链自检的工程约束
   :id: dsn-toolchain-self-hosting-1
   :status: approved
   :implements: req-toolchain-self-hosting-1

   CLI、声明生成器、编译器适配器和工作区模板共用 Maker 工程规则。通过正反例验证依赖边界、资源、并发、缓存、临时文件、CI、语言风格和失败处理。按需运行需求审计。生成的 SDK 数据通过结构和覆盖率测试验证。

.. design:: Maker 事实与 SDK 同步
   :id: dsn-maker-facts-and-sdk-1
   :status: approved
   :implements: req-cli-sync-sdk-1, req-maker-facts-provenance-1, req-maker-sdk-snapshot-reproducibility-1

   以 Maker MCP、带版本的 CLI、已安装的 Lua 声明、编辑器/运行时加载规则、官方平台文档以及真实项目/运行时反馈作为依据。记录 Maker CLI 和 dev-kit 版本、声明路径及内容哈希、源码位置、目标平台和 API 可用性。不能仅凭声明推断平台是否支持某项 API。

   生成稳定的 `maker-facts.ts`，记录符号、重载、调用约定、参数、返回值、来源和源码位置；根据同一份事实生成 `maker-sdk.d.ts`；并在 `maker-sdk.lock.json` 中记录声明哈希和生成器版本。使用相同的锁定输入重复同步时，不应产生差异。本地根据锁文件重新构建；平台升级时生成可供审查的差异。


   Comment:
   2026-12-24 核对的本机版本为 Maker CLI / MCP 0.0.48、dev-kit 20261211-031648 和 Lua LSP 0.22.2。在运行时需求依赖平台特定事实前，应重新核实这些事实。

.. design:: 运行时依赖与原生能力审计
   :id: dsn-maker-runtime-dependency-audit-1
   :status: approved
   :implements: req-maker-runtime-dependency-audit-1

   将开发用 CLI/编译器依赖与从游戏入口可达的运行时依赖、交付文件分别评估。解析运行时 TypeScript 导入、重新导出、包、生成的 Lua `require` 调用、编译器运行库和原生入口。跳过仅用于类型的导入，对节点去重但保留依赖路径，并终止循环遍历。报告类似 `main.ts → ShopService → library A → library B → node:fs` 的路径。

   编译后，检查 Lua 模块是否缺少打包模块或外部运行库，检查引擎提供的模块、`package.loadlib` 和外部进程。报告动态模块表达式的源码位置和未解析原因。对比最终构建的输入与输出，以发现缺失模块和意外包含的可执行文件。单独归类仅供开发使用的依赖。确认缺少运行时实现时，将其作为构建失败；对于未知的原生支持情况和动态引用，应报告为尚未解决的证据，不应据此认定平台禁止使用。

   截至 2026-12-17 的事实审查，Maker 在 Android、iOS 和 PC 平台使用基于 C++ 的引擎、Lua 5.4 和原生引擎绑定。公开资料没有说明游戏提供的 C 模块如何跨平台交付，也未记载对此类模块的一概禁止。本次审查使用的桌面和 Web Runtime 未包含此类模块。


   Comment:
   证据来源包括 [UrhoX 适配指南](https://developer.taptap.cn/minigameapidoc/dev/engine/urhox-adaptation/guide/)、[客户端 API 概览](https://developer.taptap.cn/minigameapidoc/dev/api/overview/)、[Maker 本地预览指南](https://github.com/taptap/instant-games-open-mcp/blob/main/docs/MAKER_LOCAL_PREVIEW.md)，以及 [Lua 5.4 模块规范](https://www.lua.org/manual/5.4/manual.html#6.3)。

.. design:: 公共 API 覆盖率
   :id: dsn-maker-api-coverage-1
   :status: approved
   :implements: req-maker-api-coverage-1

   分母取自锁定的原始声明中的所有公共符号和签名，包括尚未解决的条目。分别报告三项指标。声明覆盖率对比源声明中的每个符号、重载和类型与生成的 TypeScript 事实。编译覆盖率生成有效的调用和属性访问示例，对其进行类型检查与编译，再检查 Lua 符号、接收者语法、参数位置、回调和多个返回值；无效参数和缺少必填项时必须给出诊断。运行时覆盖率使用有代表性的 Maker 调用，并将实际执行过的符号与已编译签名分别报告。

   例如，`obj.method(x)` 可能被编译为 `obj:method(x)` 或 `obj.method(x)`。两者都是有效的 Lua 语法，但传入的接收者/参数位置不同。应在 Maker Runtime 中验证其行为。

.. design:: CLI、钩子与工具仓库 CI
   :id: dsn-maker-cli-ci-workflow-1
   :status: approved
   :implements: req-cli-init-1, req-cli-sync-sdk-1, req-cli-check-diagnostics-1, req-cli-build-1, req-cli-verify-1, req-cli-import-ui-1, interpretation-release-only-ci

   共享命令包括 `init`、`sync-sdk`、`check`、`build` 和 `test:runtime`。Git 钩子直接检查当前工作区。构建会明确更新映射的 Maker 产物，供开发者审查差异。提交前按变更范围在本地运行源码检查、架构检查、静态测试或运行时验收。仓库仅保留 npm.yml 的 prepare 和 publish 作业。

.. source:: CI 只负责发布
   :id: req-release-only-ci
   :status: approved
   :implements: feat-maker-toolchain-1

   CI 仅执行发布流程。示例游戏的内容和依赖不属于工具发行包，安装工具依赖和发布时不得准备示例游戏。开发检查和测试在本地完成，禁止通过推送或重跑 CI 调试。

.. interpretation:: 本地验证与 npm 发布分工
   :id: interpretation-release-only-ci
   :status: active
   :implements: req-release-only-ci

   普通推送和拉取请求不触发检查。仅按 npm 发布条件执行版本核对、构建、打包和发布。游戏准备由开发者显式调用，不能由依赖安装或发布命令间接触发。

.. source:: TS 游戏工作区统一提供 Maker 能力
   :id: req-maker-workspace-commands
   :status: approved
   :implements: feat-maker-toolchain-1

   官方 MCP 依赖平移到 @taptap/maker-mcp 1.0.1。使用目标 TS 游戏工作区开发依赖中的 maker-ts CLI，移除游戏仓库的重复启动脚本。本库命令使用 maker-ts，Maker 官方能力经选择后使用 maker-ts maker 前缀，只保留当前任务不可替代的操作，清单见《逐项公开与拒绝调用的命令清单》。初始化只使用顶层 init，Maker 分组不再提供初始化入口。按当前场景复核既有入口，接入 Maker CLI 和 MCP 提供的能力时，不额外定义冗余 CLI 命令。命令执行时能定位到 TS 源码的 Lua 堆栈应当场翻译，减少模型交互次数。禁止要求模型摘抄堆栈或另发命令完成本次运行的定位。

   作者和 AI 在 TS 游戏工作区根目录完成全部游戏操作。游戏模板提供简短的命令别名，工作区指引直接给出可执行的短命令。maker-ts 自动处理 Maker 所需的目录、文件和绑定，提示、文档与模板给出一致的操作方法。逐项核对本库命令和转发的 Maker 命令。标准 Maker 工程中影响命令正常使用的必要文件由 init 补齐。

   配置和目录约束见《maker-ts build》。

   由本项目 CLI 统一调度 Maker 功能，构建时自包含，消除隐性外部依赖。把上游 Maker 作为库直接调用，复用必要的官方能力，避免另起 Maker 进程、无依据的重复实现以及侵入性的项目和 Agent 配置。允许对上游依赖打补丁。运行时由 CLI 代理，错误通过源码映射回到 TS。集中命令声明与执行控制，官方操作遵循同一工作区规则，帮助与技能反映实际可执行的命令。

   提交 Maker 产物前应复用官方能力自检并补齐缺失的 .meta 等必要文件。在游戏仓库根目录直接与远端交互，沿用官方同步策略，保留远端编辑，发生冲突时由用户手动处理。

   云端工作区有未提交改动导致拒推时，准确说明原因和受影响的路径，能处理阻塞并完成本次上传。区分云端拒推与登录失败。

   为保持技术栈统一、避免技术栈分叉，明确选择受控重复实现。对官方实现中依赖 Python 等其他语言且能稳定复现的行为，必须用纯 TypeScript 实现，禁止跨语言旁路。可直接复用的官方能力继续复用。

   公开复用的官方 CLI 和 MCP 方法必须集中注册请求与结果翻译。输入和输出按各自任务重排，压平复杂 JSON，去掉噪声并重写有干扰的提示，终端显示可读文本。各方法可以独立实现翻译。面向 AI 的操作引导必须保留。足够精简的提示沿用原文，冗长提示按终端输出惯例精简重写。

   游戏工作区的 Git 忽略规则移除 .maker-mcp/，项目绑定配置应可随仓库追踪。

   远端游戏工作区缺少本机绑定时仍能查询、安装运行时并完成单人场景验收。

   所有依赖 Maker Runtime 的操作均在执行前检查所需引擎。官方支持安装的目标缺失时自动转发官方安装命令，继续原操作，结束后给出警告。游戏仓库携带已有的项目绑定。

   开发者能指定生成素材的保存位置。生成素材属于 TS 游戏工作区，不能误入产物区。源素材旁不留 .meta 等生成文件，最终编译阶段自动补齐、修复元数据，移除手动 meta 操作。

.. interpretation:: 工作区负责选择调用方式
   :id: interpretation-maker-workspace-commands
   :status: active
   :implements: req-maker-workspace-commands, req-game-workspace-guide

   游戏工程通过 ``npm ci --include=dev`` 安装 maker-ts，通过 package.json 的 scripts 直接调用本地开发依赖，常用操作使用 ``npm run build``、``npm run check``、``npm run test:visual``，平台操作通过 ``npm run maker --`` 传参。新工程声明当前 CLI 的确切版本。官方依赖使用 @taptap/maker-mcp 1.0.1，按新版发行入口核对现有适配。项目内不维护 @taptap/maker-mcp、MCP 服务或其他启动脚本。只公开适用于 TS 游戏工作区的官方操作。按接入前已有的游戏工作区操作和上游提供的功能核对命令来源。已有结果中的字段和执行中可完成的处理不再拆成单独的命令。CLI 和工作台在同一次调用中返回对应的 TS 文件、行、列及原始帧。无法定位的帧原样保留。协作指引直接使用当次结果。

   直接在现有工作区更新和清理冗余文件，共享已安装的依赖和运行环境。用户使用同一项目命令入口，无需配置本机脚本绝对路径、选择传输协议或重复指定内层目录。技能给出可在项目根目录执行的步骤。普通本地构建保持离线，远端提交由独立命令触发。远端和本地均可编辑同一游戏，不另存云端副本，禁止强推覆盖远端历史。游戏工作区通过项目依赖获得 maker-ts，无需另外安装官方 Maker CLI、IDE 注册或单独运行的 MCP 服务。原生引擎是运行目标，工具负责选择和启动它。运行结果保留原始信息与对应源码位置。工作台按任务指向的 TS 游戏工作区执行，构建失败时不启动预览、提交或生成二维码。帮助查询无需绑定，不执行命令。

   调用者只处理源码工作区的路径。项目身份、产物提交和引擎执行由命令自动定位。原始素材、生成结果、反馈与日志在根目录可用。初始化区分可离线准备的配置和平台分配的真实身份。重复初始化保留作者修改，普通构建直接读取配置，不读取产物决定配置。

   项目和发布字段在 JSON 中维护，初始化补齐平台身份，检查时按各文件的 schema 诊断。

   已核对的发布文案、图标、宣传图与封面由项目配置保存，构建时保留平台分配的素材路径和地址。

   首次绑定和复用绑定后，Git 均能发现 .maker-mcp/config.json。首次绑定时已有的作者配置继续生效。init 从绑定资料补齐缺失的身份字段。明确确认的二维码发布选项保存在项目配置中，后续构建继续使用。项目诊断指向可修改的 JSON 文件。

   引擎管理和内存验收使用本机资源。Linux 远端也能独立准备验收所需资源。依赖平台身份的操作保留绑定检查。

   按实际运行目标检查引擎和验收资源。已有安装直接复用。补装发生在运行之前，完成后通知调用者，保持原操作的结果与退出状态。查询、停止和读取日志不启动引擎。

   云端拒推说明中的请求头示例不代表鉴权失败。保留本地提交，允许查看绑定项目的云端差异，显式指定路径后才提交该路径的云端改动并继续交付本地产物。

   远端构建和已确认提交的二维码操作共用产物提交策略。自检或补齐失败时阻止提交和推送。受控重复实现仅覆盖需要跨语言执行且可稳定复现的部分。元数据由最终构建阶段统一以纯 TS 生成，以锁定的官方版本和行为用例验证一致性。构建期和运行期均不调用或转译其他语言的生成器。普通构建和外层 Git 提交保持本地操作。各命令从同一注册表取得用法、参数转换和结果处理。帮助说明作者需要填写的字段。回执保留文件路径、任务 ID、诊断、下一步和退出状态，去掉重复回显、传输包装和内部调试说明。去噪应保留调用前提、用户确认、费用、等待时间、结果使用和失败恢复指引。已有结果摘要时仍显示适用的引导，同一提示只显示一次。

.. design:: 工作区命令与官方适配
   :id: dsn-maker-workspace-commands
   :status: approved
   :implements: interpretation-maker-workspace-commands, dsn-maker-cli-ci-workflow-1, dsn-lua-source-map, interpretation-cli-linux-runtime

   将引擎状态和安装操作按游戏根目录调度。Web 安装复用本机原生引擎的资源。缺少原生引擎时，从校验过的官方发行包只提取 Autoload 资源，从 Web 引擎资源清单按路径选择 MiSans-Regular.ttf，只校验该字体的下载元数据与大小。发行版本查询允许 30 秒，并保留调用方取消信号。内存验收只读 Web 引擎和资源。

   内存验收选择 Web，图形预览选择桌面，交互启动与刷新使用指定目标或当前会话目标。显式运行时路径保留优先级。安装走同一官方 install 操作，失败时返回安装错误。补装警告走标准错误流或工作台输出，保留 JSON 结果。

   本库通过 check、check:types、build、build:watch、test:runtime、test:visual 执行各项操作。UI 仅从 TSX 生成，反向测试不写源码。maker-ts init 创建游戏并管理项目绑定。官方动作使用明确清单，新增声明不会自动公开。沿用 Maker 的 doctor 入口一次返回内置版本、项目绑定和工程诊断。RuntimeStack 按本次运行的工程解析栈帧。验收与交互预览在输出日志、转发工作台消息和报告异常时共用这一映射。

   工具仓库锁定 @taptap/maker-mcp 1.0.1 并按发行包摘要核对补丁输入。构建期去掉应用入口及全局监听，导出原有项目、工具、云连接和验证函数。库随工作区 CLI 交付，保留上游许可。复用上游 generateResourceMeta 的参数检查和写锁，用纯 TS 复现该版本的 UUID 编码、文件筛选、路径引用和同名配置关联。去掉上游解释器的检测、安装和资源生成脚本。3D 素材归档直接复用官方进程内解压函数。无头验收由内存文件系统与输出流承载，图形预览直接使用原生引擎的本地目录模式。项目目录为游戏根目录，maker.json 记录 appId。移除模板和案例的 .maker-mcp 忽略项，构建内置库时移除上游保存绑定时写入的通配忽略规则。按项目注入参数和工作目录，帮助只展示选定的能力。初始化统一使用 maker-ts init。工作台按请求在当前进程提供服务，遵循工具仓库的版本锁，按需安装或更新引擎，检查 TS 源码时无需独立 Lua 语言服务。命令表登记执行函数、参数、绑定、构建前置条件及工作台动作，复用上游本地选项和服务输入声明。公开命令由 TS 游戏工作区根目录解析项目上下文，在根目录执行服务调用。工作台回调按实际项目根目录调度，不改进程工作目录。引擎按 scripts/ 的相对路径启动。Web 和无头验收将 built-assets/ 挂载到内存文件系统的 assets/。原生预览在 _build/verification/ 下通过目录链接提供引擎固定的 scripts/ 和 assets/，只引用编译产物，状态与日志保留原始位置及 TS 回映。Web 预览复用已安装的 Web 引擎与官方资源服务，在引擎启动前将同一份产物加载到内存文件系统。远端调用保留上游认证、授权检查和资源落地，提交前先完成本地构建。运行错误以同次构建的源码映射 解析脚本位置，保留原始证据。

   上游 1.0.1 使用固定的项目目录名，未提供统一路径选项。构建内置库时在已有路径适配步骤将服务工作文件、索引、锁和日志定位到 _build/，同步路径引用与校验规则。配置 schema 由已安装的 maker-ts 提供，远端与本地使用同一份文件。统一工作区按 《工作区根目录与运行包边界》 组织。build:watch 监听 .project/。绑定时只补齐平台资料。

   构建读取配置并写入脚本、UI 和资源后，已绑定项目在编译产物区生成 .meta，保留有效 UUID，重建损坏或缺少 UUID 的产物元数据并修复同名关联。重复有效 UUID 涉及引用歧义，提交前报告对应路径并停止。未绑定项目在平台分配身份前可离线构建。提交复用最终构建结果并执行官方工程检查。复用上游鉴权、暂存、提交和网络重试。在游戏仓库直接使用官方快进、分叉合并、普通推送及云端工作区阻塞处理。合并冲突保留现场，由用户手动解决后继续。

   官方 Git 失败分类优先识别云端工作区阻塞，再匹配鉴权信息。doctor --cloud-diff <路径> 读取云端状态和指定路径的差异。submit --commit-cloud <路径> 在本地构建成功后复用官方按路径提交接口，带上云端当前 HEAD，报告云端提交号后继续原有推送和构建。提交失败时停止交付。默认拒推处理沿用官方云端提交、拉取和合并流程。

   .project/project.json 的 assets 保留平台宣传图及封面的路径和地址。

   模板的 npm scripts 直接转发给 maker-ts 的同名子命令，透传参数使用双连字符。使用命名选项、布尔开关和可重复的列表项。注册表按命令定义工作区参数、服务字段、组合约束、结果摘要与示例。提交使用 scripts 作为 scriptsPath，传递相对于脚本目录的 Lua 路径，使云端写回入口后仍可运行，同时映射多人设置，素材命令分开处理参考图、模型视角、首尾帧及对白。视频查询指定成片路径，模型指定目录。反馈默认只读，显式指定 --mark-processed 才标记处理。--output 相对于游戏根目录，限制在 assets/ 下，在官方保存和登记前确定最终路径，不上传本地输出选项。

   项目诊断展示绑定和可处理的问题，预览展示会话和源码位置，提交展示版本和构建结果，素材展示文件和任务，角色展示候选及绑定，二维码提取测试图片链接并提示缺少的配置，反馈展示内容与本地附件。保留诊断信息和授权条件。多层编码在展示时解开，工作台内部保留结构化结果。按命令注册调用前指引，在详细帮助中分行展示。回执按当前状态保留短提示，将上游长说明和内部调用名改写为工作区命令、参数与后续动作。

.. implementation:: 生成项目的统一命令分发
   :id: impl-maker-workspace-commands
   :status: active
   :implements: dsn-maker-workspace-commands, dsn-scaffold-complete, dsn-cli-runtime-platform-selection, design-maker-upstream-check-boundary

   src/maintenance/build-maker.ts 在引擎管理入口保留目录检查并复用官方安装锁与下载。src/infrastructure/web-install.ts 按具名契约解析锁文件的进程 ID，仅回收确认已退出进程的锁。src/infrastructure/maker-web.ts 根据实际文件选择原生或 Web 验收资源，并验证下载清单。src/infrastructure/maker/library.ts 读取上游预览会话和安装记录，将其转换为工作区预览状态。src/application/validation.ts 校验构建产物中的脚本入口，src/infrastructure/validation-worker.ts 将资源装入内存文件系统。

   MakerRuntime 在图形预览前选择显式路径、Linux 项目运行时或官方托管引擎。MakerCommand 和内存验收共用安装状态与补装入口。

   MakerCommand 按选定的动作读取声明，初始化由工作区入口调度。MakerCommand 合并版本与状态查询到 doctor。MakerCommand 和 MakerRuntime 在本次调用中使用 RuntimeStack 处理运行输出和异常。

   Main 登记顶层命令，MakerCommand 处理 maker 子命令，ProjectCommand 提供构建和检查操作。应用层的项目绑定、验收与基础设施层的 Maker 适配器随工具交付，游戏模板只提供脚手架文件及其支持模块。工作区技能和 AGENTS.md 按来源使用 maker-ts 或 maker-ts maker。src/maintenance/build-maker.ts 将工作台执行器接到 MakerCommand 并提供上游进程内函数。本地命令分派由 src/infrastructure/maker/library.ts 按请求类型调用上游函数。远端预览、工具请求及二维码调用通过同一代理生命周期管理逻辑，在调用完成或抛错后关闭连接。

   MakerConfiguration 由初始化、构建与绑定服务共用。按官方 schema 校验 JSON。内置库将本次调用的 TS 游戏工作区路径用于本地文件操作，绑定与远端提交仍使用 Maker 工程。构建按资源清单管理产物和对应的元数据，源资源索引排除 .meta。

   构建工作流通过 Maker 调用 src/infrastructure/maker-meta.ts 的纯 TS 实现。src/maintenance/build-maker.ts 保留官方写锁、素材登记和官方同步。templates/game/.gitignore 与 test/games/.gitignore 允许 Git 追踪项目绑定。MakerCommand 统一注册命令并在本地和服务操作中使用相应的请求与回执翻译。

   src/maintenance/build-maker.ts 调整 Git 错误分类顺序并导出官方云端 Git 接口。MakerCommand 通过当前绑定执行诊断和显式路径提交。

.. verification:: 工作区命令和官方调用边界
   :id: verification-maker-workspace-commands
   :status: active
   :implements: impl-maker-workspace-commands

   test/sdk.test.ts 验证包含 Authorization 示例的拒推、实际鉴权失败、云端差异查询、限定路径提交及失败阻断。

   直接加载 Maker MCP 的 ESM 构建产物并调用其参数解析操作，验证普通模块导出可用，无需整包工厂与治理运行时注入。

   在无绑定的游戏目录执行 runtime status 和 Web 安装，验证缓存复用、单人场景断言及云服务的绑定边界。

   验证首次调用自动安装后继续原命令、再次调用复用、安装失败阻断运行、运行结束后提示、工作台运行目标和 JSON 输出。

   验证 Linux 项目运行时的选择、缺失、执行权限、离屏截图参数和资源复用，以及显式路径优先和桌面平台的安装行为。

   test/sdk.test.ts 按来源核对命令分组和未选中的上游操作，确认游戏内没有启动脚本和工具副本。test/sdk.test.ts 核对帮助中无额外的版本、状态和堆栈查询入口，单次诊断返回版本和绑定状态。test/compiler.test.ts 用真实编译产生的多模块映射核对一次调用中的实时消息、返回结果及异常，确认保留引擎帧且无需二次查询。

   test/sdk.test.ts 验证 Git 能发现 .maker-mcp/config.json，在生成项目中逐项检查帮助和路由，核对素材读写、反馈、元数据、配置类型诊断、配置原文保留、提交前构建与技能示例。test/ui-transpiler.test.ts 验证初始化补齐、绑定复用与作者修改保留。test/tsx-events.test.ts 检查裁剪和转码时的元数据。test/compiler.test.ts 验证堆栈中多个脚本的行号、未映射帧和源码位置。检查交付后的库加载无需另起 Maker 进程。Maker 库使用 ESM 导出，产物不打包 ESLint 规则依赖。验证工作台回调、构建失败阻断、预览日志映射和绑定范围。以固定身份、时间和随机值验证 UUID 编码，检查同名配置、路径引用和忽略规则。核对内置库移除解释器脚本和安装入口，并在本地验证模型归档解压。核对构建自动补齐、源目录无旁文件、重复构建保留 UUID、异常阻断、远端快进、冲突时停止推送和被拒后保留本地内容。核对逐命令选项、上游请求、指定素材落点、重复参考、越界拒绝、多层转义、多个内容块、帮助、错误及普通路径显示。验证短提示原文、长提示改写、确认条件、等待间隔、失败恢复及多处返回同一提示时的去重。

.. design:: 分阶段路线图
   :id: dsn-maker-staged-roadmap-1
   :status: approved
   :implements: req-cli-init-1, req-cli-build-1, req-cli-preview-1, req-cli-dev-1, req-cli-sync-sdk-1, req-cli-import-ui-1, req-cli-verify-1, req-maker-toolchain-staged-delivery-1

   **阶段 0 — 工具链自检。** 提取并固定通用检查，构建严格 TypeScript CLI 和诊断服务，将其接入仓库钩子，然后使用正例/反例验证迁移后的规则。验收标准：干净环境中的自检通过，违规项能标明对应规则和源码位置。

   **阶段 A — 正向编译与原生运行时。** 将 TypeScript/TSX 分别编译为 Lua 和 Maker `.ui.json`，并在目标工作区子目录调用内置 Maker 库初始化项目。验收标准：子目录内文件均不参与源码输入；Maker 规范规定产物位置时遵循规范，否则按源文件相对位置映射；锁定编译器后产物确定；Lua 模块能加载；类、方法和回调断言通过；UI 状态更新可见；截图关联到对应版本。

   **阶段 B — SDK 同步与覆盖率。** 根据锁定的 Lua 声明生成事实和类型声明，对每个公共签名进行编译检查，并保留升级差异。验收标准：相同输入不产生变更；签名变更能定位受影响的调用；报告分别列出声明、编译和运行时覆盖率。

   **阶段 C — 类型化 UI 与视觉反馈。** 核对 TSX 生成的 .ui.json、事件回调、源码诊断和运行时截图。两种文本状态分别在两个视口验证。

   **阶段 D — Maker 工作区交付。** 使用 `init` 将经过验证的命令、声明、检查和钩子交付到示例项目。验收标准：干净检出后可以完成初始化、构建和验证，并能检测声明/产物偏移。

   **阶段 E — 评估与演示。** 将 Maker 基线工作流与该工具链进行比较，并发布可复现的任务证据，包括负面结果。验收标准：第三方能够重新运行任务，并根据关联源码的证据判断效率和质量。

.. design:: 来源参考
   :id: dsn-maker-platform-reference-sources-1
   :status: approved
   :implements: req-maker-ui-sdk-contracts-1, req-typescript-lua-runtime-contract-1, req-maker-facts-provenance-1, req-maker-runtime-dependency-audit-1, req-maker-api-coverage-1

   Maker 运行时、编辑器、SDK、加载器和目标平台行为应以已配置的 Maker MCP、本地 CLI、官方平台资料、声明和真实运行时输出为依据。TypeScriptToLua 的接收者配置和 Lua 5.4 模块行为也属于编译器/平台证据。


   Comment:
   参考资料包括 [TypeScriptToLua `this` 参数指南](https://typescripttolua.github.io/docs/the-self-parameter/) 和[配置参考](https://typescripttolua.github.io/docs/configuration/)。

强制可空检查
------------

.. source:: 清除所有赋值路径均有值的强制可空
   :id: req-field-presence-source-maker
   :status: approved
   :implements: feat-maker-toolchain-1

   工具仓库升级静态规则包并开启全部检查。字段或变量的所有赋值路径都有值时，移除冗余的可空声明和包装。

.. interpretation:: 按符号汇总字段与变量的所有赋值
   :id: interpretation-field-presence-maker
   :status: active
   :implements: req-field-presence-source-maker

   汇总字段或变量的初始化和后续赋值。所有路径都产生 ``Some`` 时报告冗余的 ``Option`` 包装，所有路径都排除 ``null`` 和 ``undefined`` 时报告冗余的可空标注。任一路径可为空或来源不明时保留可空类型。按 TypeScript 符号区分同名声明。

.. design:: 使用项目类型检查器分析写入
   :id: design-field-presence-maker
   :status: approved
   :implements: interpretation-field-presence-maker

   使用 static-oop-for-aot 的全部规则。static-oop/no-redundant-option 和 static-oop/no-redundant-nullable 共享工程的 TypeScript Program，合并变量与字段初始化、跨文件赋值和有上下文类型的对象字面量。前者识别 static-oop-for-aot 提供的 Option，后者检查原生可空类型。

.. implementation:: 类型化检查服务报告冗余可空声明
   :id: impl-field-presence
   :status: approved
   :implements: design-field-presence-maker, impl-governance-checker

   CodebaseConfiguration 以 rules=all 启用两项检查。检查服务在声明处报告规则名、文件、行和列。

.. verification:: 检查服务验证字段和变量的全路径有值规则
   :id: verification-field-presence
   :status: approved
   :implements: impl-field-presence, design-field-presence-maker

   通过 maker-ts check 核对两项规则的诊断位置和失败状态码，覆盖字段、跨文件写入、条件表达式、常量、对象字面量和变量重赋值。以真正可空的写入与未知来源作为对照。

复用工具缓存
------------

.. source:: 日常操作复用已有计算结果
   :id: req-tool-cache
   :status: approved
   :implements: feat-maker-toolchain-1

   检查、构建和测试应直接使用工具原生缓存及其默认位置。输入未变时复用已有结果，局部修改按影响范围重算。同一工作流禁止另设缓存位置、命名规则或并行实现绕开原生机制。

.. interpretation:: 区分工具缓存与交付内容
   :id: interpretation-tool-cache
   :status: active
   :implements: req-tool-cache, req-case-run, req-build-output-sync

   检查不改写作者文件、测试状态独立、构建产物完整，这些要求允许复用工具缓存。依赖变化时仍须更新受影响文件的诊断。只在执行环境明确禁止写入时限制缓存写入。

.. design:: 模块加载和类型检查复用原生缓存
   :id: dsn-tool-cache
   :status: approved
   :implements: interpretation-tool-cache

   CLI 与测试入口保留 tsx 默认缓存，启用 Node 模块编译缓存。TypeScript 从 tsconfig 推导原生构建信息位置，内存声明和磁盘源码都参与版本判定。格式化使用 Prettier 的原生缓存及默认位置。

.. implementation:: 共享加载配置与增量类型诊断
   :id: impl-tool-cache
   :status: active
   :implements: dsn-tool-cache

   environment 在加载 tsx 前按进程写权限设置缓存。工具、游戏和 Node 测试通过 AuthorProject.typeCheck 复用 TypeScript 增量构建信息。游戏检查和构建共享类型诊断，保留转译器自己的诊断。仓库 format 脚本启用 Prettier 的 --cache。

.. verification:: 缓存复用和依赖变更
   :id: verification-tool-cache
   :status: active
   :implements: impl-tool-cache

   验证普通入口和禁写进程的缓存行为。检查未改动时复用构建信息、修改导出类型后更新使用方诊断，以及内存声明变化后旧引用失效。

独立运行验收场景
----------------

.. source:: 测试无侵入且可以独立并发
   :id: req-case-run
   :status: approved
   :implements: req-cli-verify-1, req-cli-preview-1

   测试不改写游戏源码、正式构建和玩家进度。各测试可以单独运行或并发执行，结果和运行状态互不干扰。测试输出通过可重定向的流交付，调用者决定是否持久化。测试本身不写磁盘，包括临时文件、日志和报告。

.. interpretation:: 验收的输入与可写状态
   :id: interpretation-case-run
   :status: active
   :implements: req-case-run

   共用只读源码、资源和 SDK。每次运行独立选择入口及其依赖，编译输出、存档、日志和报告留在实例内存中，失败也不污染其他运行。

.. design:: 以 TypeScript 文件作为验收入口
   :id: design-case-run
   :status: approved
   :implements: interpretation-case-run, dsn-tool-cache

   test:runtime 在禁写的独立 Node 进程中使用单线程 Maker WebAssembly Runtime。--case 选择 test/ 下同名 TS 文件，仅为选定入口生成 Start。TypeScript 编译器从内存读取声明，通过管道传输编译结果。运行时通过独立的 MEMFS 访问脚本、配置、资源、日志、报告和存档。stdout 输出结果，stderr 接收引擎日志。--json 输出结构化结果。显式图形预览保留原生截图流程。文件与 Git 行为回归使用各自的测试目录。

.. implementation:: 编译并运行独立场景
   :id: impl-case-run
   :status: approved
   :implements: design-case-run, dsn-lua-source-map

   BuildCommand 在内存中编译场景。CLI 保留映射用于解析日志，从编译输入获取测试依赖。独立的引擎实例接收游戏文件、入口与帧数，在报告完成时返回断言和日志。

.. verification:: 独立运行和并发运行
   :id: verification-case-run
   :status: approved
   :implements: impl-case-run, design-case-run

   同一工作区并发运行不同入口，核对各自标记、入口与结果，检查成功和失败路径都没有写入宿主文件系统。通过禁写进程执行容器命令与模板测试，覆盖 tsx 首次加载。

界面文本溢出检查
----------------

.. source:: 静态检查覆盖文本高度超出文本框
   :id: req-text-overflow-lint
   :status: approved
   :implements: feat-maker-toolchain-1, req-cli-check-diagnostics-1

   类型检查不能证明控件在画面上是否被裁切。对 TSX 中可静态确定字号与高度的文本控件，当估算文字高度超过文本框内高时，模板可通过标准 ESLint 规则给出可定位的警告，项目可关闭或删除该规则。

   在预览前拦截不可用资源，补齐文本框越界漏报，诊断可静态确定的其他界面问题。

.. interpretation:: 静态界面和资源使用位置
   :id: interpretation-text-overflow-lint
   :status: active
   :implements: req-text-overflow-lint, req-ui-author-format-evaluation-1

   覆盖 Label、RichText、TextField 和带文字的 Button。检查静态宽高、可解析的百分比、内边距、边框、字号、显式换行和折行。识别受裁剪的绝对定位文本与矛盾尺寸约束。纹理加载按实际用途检查，保留 Svg 控件和普通文件读取。

.. design:: 文本溢出通过项目 ESLint 配置启用
   :id: design-text-overflow-lint
   :status: approved
   :implements: interpretation-text-overflow-lint

   估算高度为字号 × 行高 × 行数。行数按显式换行和内宽折行估算，另核对 ``maxLines``。内宽和内高扣除边框和内边距。诊断不可点击的按钮、无效透明度、尺寸冲突和九宫格缺失项。估算高度大于内高时报告 MK059，定位到高度属性或标签，由项目配置决定严重程度。上游 ``ui check`` 将 ``layout-and-fonts`` 列为跳过项；工作台适配检查中的“文字比控件高”依赖编辑器字体与视口，不替代本命令。

.. implementation:: 模板 ESLint 规则检查 TSX 文本控件
   :id: impl-text-overflow-lint
   :status: approved
   :implements: design-text-overflow-lint, impl-governance-checker

   TextOverflow 根据可确定的父级尺寸、内框和行数检查文字，报告 MK059。静态布局错误报告 MK060。StaticResources 对资源索引及转换目标按使用位置诊断。模板的 ESLint 配置启用文本溢出警告。check:types、build 和运行验收继续验证可编译性与资源契约。

.. verification:: 正反例核对 MK059
   :id: verification-text-overflow-lint
   :status: approved
   :implements: impl-text-overflow-lint, design-text-overflow-lint

   核对文字高度、宽度、折行、百分比、自动缩小、父级裁剪、非法尺寸和合法反例。核对 SVG、WebP 纹理和普通文件读取在不同使用位置的结果，核对诊断位置与关闭规则后的构建行为。

正则滥用检查
------------

.. source:: 将滥用正则纳入禁止项
   :id: req-regex-prohibition-source-maker
   :status: approved
   :implements: feat-maker-toolchain-1

   | 继续强化检查 把滥用正则计入禁止项

.. interpretation:: 正则默认禁止并按需登记
   :id: interpretation-regex-prohibition-maker
   :status: active
   :implements: req-regex-prohibition-source-maker

   沿用 MK035 和 MK036。产品实现与工具脚本中的正则字面量和 RegExp 构造默认报告违规。确有外部单行格式校验需求时，按 ``@format-exempt`` 规则在所属声明逐处说明理由。测试源码沿用专门的正则使用规则。

.. design:: 统一检查 TypeScript 与 JavaScript 实现
   :id: design-regex-scripts-maker
   :status: approved
   :implements: interpretation-regex-prohibition-maker

   TypeScript 沿用根静态结构检查，JavaScript 实现脚本调用同一组 MK035/MK036 语法规则。正则与构造器各自输出规则编号、路径、行列，豁免仅覆盖所属声明。

.. implementation:: JavaScript 实现脚本执行 MK035 与 MK036
   :id: impl-regex-scripts
   :status: approved
   :implements: design-regex-scripts-maker, impl-governance-checker

   StyleInspection 对非测试脚本调用 StructuralRules.regexViolations，按所属声明核对格式豁免。

.. verification:: 脚本正则违规可定位且豁免只覆盖所属声明
   :id: verification-regex-scripts
   :status: approved
   :implements: impl-regex-scripts, design-regex-scripts-maker

   CLI 回归验证 JavaScript 脚本中的正则字面量和 RegExp 构造分别触发 MK035/MK036，字符串和注释不触发，带理由的所属声明豁免有效。

Maker 声明与自包含初始化
------------------------

.. source:: 内部 CLI、脚手架与自包含来源
   :id: req-sdk-init-source-maker
   :status: approved
   :implements: feat-maker-toolchain-1

   内部 CLI 从 Maker 声明提取可静态解析的 TypeScript 字面量，生成完整的 API 声明。发行包自包含所需声明，不要求用户提供来源地址。init 建立类型配置、Git 钩子和编译目录。测试核对条目、路径、语法、格式和迁移白名单，拒绝遗漏及多余文件。

.. interpretation:: 声明和初始化共享仓库内的参考数据
   :id: interpretation-sdk-init-maker
   :status: active
   :implements: req-sdk-init-source-maker

   init 可零参数创建工程或按参数绑定，首次绑定和创建项目均可从空目录发起，sync-sdk 为零参数命令，在当前目录使用固定布局。内部命令直接生成 TypeScript 源码中的 JSON 形状字面量，按条目归属生成声明。初始化引用 maker-ts 发行包的 SDK 声明并建立产物目录。

.. design:: SDK 快照、声明序列化与项目文件清单
   :id: dsn-sdk-init-maker
   :status: approved
   :implements: interpretation-sdk-init-maker, interpretation-maker-workspace-commands, dsn-maker-facts-and-sdk-1, dsn-maker-workspace-mapping-1

   依据 Timer.d.lua 和 Runtime 的调用验证，Time 全局对象公开 GetTimeSinceEpochMs，沿用原方法签名和接收者。time 实例继续用于逐帧时间。

   使用锁定版本的上游开发包原文。sync-sdk 按来源生成只含对象、数组及基本字面量的静态 TS 分块，由 maker-facts.ts 汇总。raw.d.ts 索引同源分块，原始声明共享 maker/internal 模块。发行包交付该索引、API 声明分块、手写封装、公开签名和 Lua 运算符声明。游戏通过 maker 模块读取手写 ESM 的公开导出。游戏 tsconfig 通过 maker-ts 的类型入口加载 API 和 UI 声明。工作区仅生成项目资源和页面节点声明。SDK 事实、版本锁和生成器由工具维护。分析器保留在工具仓库。游戏根目录由本地 Git 初始化。测试对照原始行和声明语法树，核对完整路径和文件内容。

.. source:: 识别 Lua 实际返回值与声明范围的偏差
   :id: req-sdk-return-contract
   :status: approved
   :implements: feat-maker-toolchain-1

   上层封装必须对底层返回值调用统一检查函数才计入覆盖。函数接受任意输入，凡实际值超出声明范围，包括声明非空却返回 nil，均抛出继承 static-oop-for-aot 专用非受检异常基类的异常，指出 Lua 原文位置、声明范围和实际值。检查与异常不受静态 OOP 规则约束，不向上游传播受检异常声明。

.. interpretation:: 按调用和返回位置核对声明范围
   :id: int-sdk-return-contract
   :status: active
   :implements: req-sdk-return-contract

   Node 与 Maker Runtime 使用同一非受检异常类型层次。按实际命中的重载验证，每个声明的返回位置单独检查。可空声明允许 nil，其余值仍须满足声明类型。保持符合声明的 false、零和空字符串。漏检、检查其他值、放宽范围、错误的原文位置或同名伪实现均不能获得覆盖。

.. design:: 将返回值检查绑定到原始签名
   :id: dsn-sdk-return-contract
   :status: approved
   :implements: int-sdk-return-contract, dsn-sdk-option-boundary

   由叠加手工修正后生效的 SDK 事实、原文及 TypeScript 签名确定方法、重载、返回位置和范围，保留 Lua 的 integer 与 number 区别。原生对象类型按类名及派生类型检查，tolua 的 const 限定符表示只读，诊断保留原始类型名。覆盖报告列出所需原文坐标和范围。按解析后的检查函数声明和实参逐项核对。SdkReturnTypeError 继承 static-oop-for-aot 的 UncheckedException。GameLibraries 在游戏运行库中提供对应基类，TS 封装随游戏转译。声明该异常和检查函数的文件随手写第二层一并排除静态 OOP 规则。

.. implementation:: SDK 返回值检查和非受检异常
   :id: impl-sdk-return-contract
   :status: active
   :implements: dsn-sdk-return-contract

   checkSdkReturn 返回原值或抛出 SdkReturnTypeError。SdkArchitecture 对每处调用核对原始结果、声明坐标和预期范围。

.. verification:: 验证 Lua 返回值与声明的一致性
   :id: ver-sdk-return-contract
   :status: active
   :implements: impl-sdk-return-contract

   小样例验证实际值、漏检、错位、伪实现、错误范围、重载、可空值和多返回值。在 Node 和 Maker Runtime 中验证该异常属于 UncheckedException 且不属于 CheckedException，并核对错误消息及调用栈。同一检查函数用于真实 SDK。

.. source:: 逐层验证 SDK 类型和实际调用
   :id: req-sdk-probe
   :status: approved
   :implements: feat-maker-toolchain-1

   SDK 原始声明和手写封装必须类型完整。分别检查第一层直接转译的 Lua 与应用手工修正的原版声明、第二层与第一层的 TypeScript 类型，以及第二层模糊测试级联转译后的 Lua 诊断与实际行为。按签名自动构造用例，验证接收者、继承、调用顺序、返回类型及可变性、宿主能力、对象身份、存档往返、静态初始化与回调语义。报告各层覆盖、失败和未覆盖原因，发现矛盾时阻止通过。

.. interpretation:: 声明覆盖与调用正确性分别计数
   :id: int-sdk-probe
   :status: active
   :implements: req-sdk-probe

   从生效签名推导调用和继承关系。使用实际编译结果、原版语言服务器和 Maker Runtime 独立判定。无宿主时可查询能力和可选信息，脚本表按声明验证，原生只读引用只公开读取，重复取得同一声音可比较身份。存档保留嵌套对象、数组和标量。验证逻辑不按类名维护修补名单。

.. design:: 分层编译、诊断与运行对照
   :id: dsn-sdk-probe
   :status: approved
   :implements: int-sdk-probe, dsn-sdk-option-boundary, dsn-sdk-return-contract, design-standard-tstl

   复用 TypeScript 类型检查器、LuaSignatures、AuthorProject 内存源码、正式 TSTL 编译链、EmmyLua 和 WebEngine。原有覆盖只核实引用和检查位置，增加按签名生成的调用、Lua 接收者与参数核对、LSP 反例及可复现的数据变异。运行验证使用有构造条件的只读查询和受控场景，单列其余签名。标准 TSTL 对静态字段展开和作为值的内建转换函数缺少正确求值，保留其余原生转译。使用 cjson 处理标量及转义，补足 Lua 空表与 nil 丢失的容器信息。检查接入本地 SDK 测试，CI 仍只发布 npm。

.. implementation:: SDK 边界与转译语义
   :id: impl-sdk-probe
   :status: active
   :implements: dsn-sdk-probe

   公开入口区分接收者与读写能力，按底层对象比较身份。编译器在静态字段求值位置生成前置语句，保持回调参数位置。

.. verification:: 原始调用、手写层和级联运行
   :id: ver-sdk-probe
   :status: active
   :implements: impl-sdk-probe

   分层检查正反例，按签名核对实际生成 Lua，通过运行日志比较 Node 与 Maker Runtime 的可观察值，失败时保留来源及复现输入。

.. source:: EmmyLua 全级别零诊断
   :id: req-sdk-clean-lua
   :status: approved
   :implements: feat-maker-toolchain-1

   第一层直编与第二层级联编译的最终 Lua 必须清零 EmmyLua 的错误、警告和提示。

.. interpretation:: 全部实际诊断进入门禁
   :id: int-sdk-clean-lua
   :status: active
   :implements: req-sdk-clean-lua

   保留语言服务器的原始诊断级别和规则。检查第一层、手写封装、公开调用、运行库和验收入口。负例单独验证。

.. design:: 从类型与生成来源消除诊断
   :id: dsn-sdk-clean-lua
   :status: approved
   :implements: int-sdk-clean-lua, dsn-sdk-probe

   保留厂商原文中的废弃标记，生效签名只提供现行入口。按 TypeScript 的实际绑定给解构和重载保留类型。复用 TSTL 的插件和 luaparse 对 Lua 5.4 产物核对，不改依赖源码，不降低诊断级别。所有正例按完整诊断数组断言。

.. implementation:: SDK 全级别 Lua 检查
   :id: impl-sdk-clean-lua
   :status: active
   :implements: dsn-sdk-clean-lua

   类型生成器与正式编译器保留可供语言服务器检查的绑定和调用。运行时包装回调字段时复制原表，保留其他字段和原参数的类型。用所有带回调字段的原生接口核对包装后的参数类型。

.. verification:: EmmyLua 正反例
   :id: ver-sdk-clean-lua
   :status: active
   :implements: impl-sdk-clean-lua

   错误成员必须触发诊断，正常用例逐文件验证零诊断。

.. source:: SDK 手工补丁与 Lua 原文逐条对应
   :id: req-sdk-patches
   :status: approved
   :implements: feat-maker-toolchain-1

   手工修正集中登记。生成应用补丁后的 Lua 声明源码供检查。对照原版的差异与补丁逐条对应。

.. interpretation:: 原文与补丁共同确定生效版本
   :id: int-sdk-patches
   :status: active
   :implements: req-sdk-patches

   以同一开发包的原文核对补丁。补丁原文失配、重复登记、额外改动、遗漏或过期产物均使检查失败。

.. design:: 按文件和原文行号登记替换
   :id: dsn-sdk-patches
   :status: approved
   :implements: int-sdk-patches, dsn-sdk-probe

   SdkPatches 以原文坐标和替换前后行登记项目修正。sync-sdk 将生效源码写入 _build/sdk/.emmylua，保留原始行号，类型事实及 LSP 共用生效内容。在内存中逐行比较全部声明并与注册表双向核对，显式同步时核对写入结果。上游随附的 manual 文件属于原版输入。

.. implementation:: 集中应用 SDK 声明修正
   :id: impl-sdk-patches
   :status: active
   :implements: dsn-sdk-patches

   同步时校验每项原文和唯一位置，从生效源码生成事实、哈希和声明。

.. verification:: 核对原版和生效源码差异
   :id: ver-sdk-patches
   :status: active
   :implements: impl-sdk-patches

   比较文件集合及所有差异行，验证缺失、重复、失配和未登记改动。

.. source:: SDK 补丁须有持续有效的真实引擎复现凭证
   :id: req-sdk-patch-evidence
   :status: approved
   :implements: feat-maker-toolchain-1

   引擎 Lua SDK 的上游可能随时变更。任何以 Lua SDK 声明缺陷或不可靠行为为依据的手工补丁，必须有真实引擎中复现该用例的 case 作为存在凭证。保鲜和验证工具作为测试的一部分。找不到证据或缺陷无法复现时测试必须失败。AGENTS.md 明确这项约束。

.. interpretation:: 逐条证明原声明缺陷与修正行为
   :id: int-sdk-patch-evidence
   :status: active
   :implements: req-sdk-patch-evidence, int-sdk-patches

   每条补丁与可执行用例双向关联。本次测试直接调用当前真实引擎的原始 Lua API，核对原声明所述契约的具体矛盾及补丁所述行为。静态检查、历史日志和模拟调用均不能作为真实复现凭证。缺少、重复、失配、未执行的凭证和过期补丁均失败。

.. design:: 在现有无头运行入口执行补丁用例
   :id: dsn-sdk-patch-evidence
   :status: approved
   :implements: int-sdk-patch-evidence, dsn-sdk-patches

   复用 node:test、SdkPatches、WebEngine、MakerAdapter 和 RuntimeReport。用例保存补丁原文及替换内容，独立核对当前注册表，避免补丁改变而沿用旧凭证。已安装的原版声明与 SDK 快照逐文件比对，复现输入须匹配实际接收者与重载。原始 Lua API 的调用输入和断言直接送入现有引擎内存文件系统，不创建额外工程。每次记录当前 SDK 原文哈希、引擎版本和文件哈希、逐条用例结果及实际复现输入。默认测试与 test:sdk 均执行真实引擎用例。证据写入 _build/sdk/patch-evidence.json，失败时保留诊断，历史证据不参与本次通过判定。

.. implementation:: SDK 补丁用例与证据核对
   :id: impl-sdk-patch-evidence
   :status: active
   :implements: dsn-sdk-patch-evidence

   test/sdk-patch-evidence.ts 登记逐条凭证，核对补丁与用例的一一对应并生成引擎断言。test/sdk-patches.test.ts 执行当前引擎并核对完整结果，输出本次报告。AGENTS.md 登记持续复现要求。

.. verification:: 缺失、失配与过期补丁均失败
   :id: ver-sdk-patch-evidence
   :status: active
   :implements: impl-sdk-patch-evidence

   node:test 覆盖缺少用例、重复或多余用例、补丁原文或修正失配、未执行或失败结果。真实引擎逐条验证当前补丁，原缺陷消失或正例失败均拒绝通过，报告定位到补丁文件、行号与用例输入。

.. source:: SDK 对外声明提供 JSDoc
   :id: req-sdk-jsdoc
   :status: approved
   :implements: feat-maker-toolchain-1

   游戏使用的 SDK 公开声明和手写封装都要提供 JSDoc。核对原版 API 的说明覆盖情况，补齐缺失的说明。用程序逐项检查全量声明，保证上游有说明的 API 在下游也有说明，任何一项缺失都要报错。

.. interpretation:: 从游戏调用处查看接口说明
   :id: int-sdk-jsdoc
   :status: active
   :implements: req-sdk-jsdoc

   说明跟随类型、成员、常量和各个调用签名。区分原版已有的说明和只有类型标注的条目。封装的参数、可缺失结果及回调以游戏实际使用的接口为准。上游已提供说明时，生成声明、封装和公开声明中的说明均不得丢失。

.. design:: 在声明来源维护说明
   :id: dsn-sdk-jsdoc
   :status: approved
   :implements: int-sdk-jsdoc, dsn-sdk-option-boundary, dsn-support-files

   第一层复用生效声明、原有说明和 EmmyLua 类型解析结果，从标注中分离说明并输出 JSDoc。手写层在声明处维护游戏侧说明，复用 TypeScript 声明输出保留注释。UI 属性和事件在类型声明处保留原文并提供可悬停查看的说明。沿用 SDK 架构检查的原始声明与发布文件一致性检查。按生效顺序逐个核对重载、字段、参数和返回说明。以 tsc 实际输出和 UI 文件清单为范围，用 TypeScript 逐条检查声明，覆盖改名和一对多封装。

.. implementation:: SDK 声明与封装的 JSDoc
   :id: impl-sdk-jsdoc
   :status: active
   :implements: dsn-sdk-jsdoc

   TypeScriptDeclarationSerializer 输出原版说明、参数和返回值文档。src/sdk/facade/ 的说明由 tsc 写入 src/sdk/public/，与公开入口一起交付。

.. verification:: 检查公开声明的文档
   :id: ver-sdk-jsdoc
   :status: active
   :implements: impl-sdk-jsdoc

   通过 TypeScript 核对公开声明及重载的说明正文，检查原版的行尾说明、参数约束、返回值和封装特有的语义。分别统计应有和已覆盖的声明数，缺少说明时报告声明位置。用缺失重载说明和仅含标签的反例验证静态检查。需求标签和类型标注不计为说明。

.. source:: SDK 二次封装类型化
   :id: req-sdk-typed-facade
   :status: approved
   :implements: feat-maker-toolchain-1

   二次封装要类型化。以 Material 为例，创建入口应归属于对应的类型，公开声明不再把它拆成同名类型别名和独立函数。其他顶层入口同样必须类型化。

.. interpretation:: 以类型组织游戏调用
   :id: int-sdk-typed-facade
   :status: active
   :implements: req-sdk-typed-facade

   游戏通过类名引用实例类型并访问构造方法。将原本独立导出的操作归入对象类型或相应服务，保留原始签名的覆盖、参数组合、返回类型和使用说明。

.. design:: 用类的静态方法承载构造和服务操作
   :id: dsn-sdk-typed-facade
   :status: approved
   :implements: int-sdk-typed-facade, dsn-sdk-option-boundary, dsn-sdk-jsdoc

   复用手写封装类，使用公开类型名，去除指向实现类的别名。原版可调用对象使用 create，原版 new 使用 construct，保留原有重载和返回检查。全局操作按用途归入服务类型。跨模块的操作沿现有单向依赖在上层按领域归类，避免 Lua 模块循环加载。常量按原版枚举或所属模块组织为静态只读成员，单例由所属类型提供，保留回调类型。二次封装的内部共享操作也使用类成员。UI 运行时通过 UI 类型提供静态方法，TSX 标签以具名组件类型声明调用签名。

.. implementation:: 游戏侧 SDK 类型和调用
   :id: impl-sdk-typed-facade
   :status: active
   :implements: dsn-sdk-typed-facade

   在 src/sdk/facade/ 定义类和静态方法，由 TypeScript 生成公开声明。同步游戏、模板及资源路径检查使用的类型和入口。架构测试核对四个游戏的清单、锁文件、CLI 和 TypeScript 实际解析到的 SDK 路径，覆盖缺失、错版和其他副本。

.. verification:: 检查二次封装的导出形式
   :id: ver-sdk-typed-facade
   :status: active
   :implements: impl-sdk-typed-facade

   通过包入口解析真实类型和值，拒绝二次封装中的顶层函数和变量、指向实现类的重复别名。核对 Material 的两种构造入口、向量重载、事件回调、原版签名覆盖及 JSDoc，并验证游戏转译。

.. source:: SDK 两层声明与运行边界
   :id: req-sdk-option-boundary
   :status: approved
   :implements: feat-maker-toolchain-1

   第一层按旧版方式正确映射 Lua 声明，程序生成的第一层不纳入静态 OOP 检查。手写第二层封装 Lua 边界，同样不纳入静态 OOP 检查。生成器继续受静态 OOP 规则约束。上层统一使用 ESM，逐项封装原始声明中的宽泛联合类型和可空值，原始声明叠加手工修正后只产生一份生效声明。SDK 要提供足够的功能。程序逐项核对第二层对生效声明的完整覆盖，禁止遗漏和重复封装。第二层可以增加能通过编译的功能，额外公开成员必须通过显式白名单集中登记，避免冗余。游戏只使用上层导出。手写 TypeScript 封装与游戏一起转译为 Lua，取消针对第一层的 TSTL 转换插件。

   程序化测试要覆盖整个 SDK，发现同类缺口并补齐，禁止按单个调用或文件特判。

   下游调用者应能在类型边界内正确使用 SDK。通过严格的随机化测试验证正常用法和错误输入，保持类型安全。

.. interpretation:: 区分原始声明和游戏接口
   :id: int-sdk-option-boundary
   :status: active
   :implements: req-sdk-option-boundary

   原文保留完整来源，手工修正覆盖对应成员，新增成员及独立重载一并生效。每个生效签名只对应一处底层封装，已被覆盖的旧签名不得另设入口。第一层生成物和手写第二层保留 TypeScript 检查，排除静态 OOP 规则。生成器继续受静态 OOP 规则约束。公开导出的类型约束由架构测试核对。第二层提供实际可调用的 TS 实现，由游戏使用公开导出。无返回值、可省略的输入和确实可能缺失的结果分别建模。参数按重载区分，按类型名选择的调用保留与返回类型的对应关系。读写、回调和多个返回位置的转换保留接收者、布尔值和顺序。

   完整覆盖是基础要求。额外能力可以组合已有封装，也可以把引擎的调用约定转换成游戏可直接使用的类型化接口。白名单只授权登记的扩展，不能抵消缺失、重复封装或编译错误。

   游戏只用公开导入、构造入口、返回值和回调完成操作，无需访问原始句柄、动态补成员、类型断言或关闭检查。无关包装类型、原始值、仿造公开结构的普通对象和错误回调应被拒绝。保留明确声明的继承关系和只读视图。

.. design:: 原始声明、公开签名和手写封装
   :id: dsn-sdk-option-boundary
   :status: approved
   :implements: int-sdk-option-boundary, dsn-sdk-init-maker

   先建立架构测试。src/sdk/api/ 与 src/sdk/raw.d.ts 保存自动生成的第一层。仓库 ESLint 配置将生成的原始声明、运算符、UI 声明、事实分片及其索引和 tsc 生成的 src/sdk/public/ 公开声明从静态 OOP 预设、单独启用的 OOP 规则及 typescript-eslint 的 strictTypeChecked 预设中排除，保留基础 ESLint 规则与 TypeScript 编译检查。手写 ESM 放在 src/sdk/facade/，整目录从静态 OOP 预设和单独启用的 OOP 规则中排除，保留基础 ESLint 规则、strictTypeChecked 与 TypeScript 编译检查。生成器继续启用完整预设。统一从 index.ts 导出。按原始声明文件名给出建议落点，允许同一模块集中实现同类接口。云存档区分玩家、世界目标，客户端与服务端都按原文分别检查任务标识与同步错误，并转换异步回调的场景和归档信息。平台服务转换回调数据，场景和资源对象封装底层实例，构造参数和实例方法保持游戏侧的类型关系。组件与资源按第一层接受的名称提供具体重载，场景、相机和视口通过封装对象串联。事件按名称映射负载，读取对象、向量与标量时校验对应的 Lua 返回声明。事件订阅提供值快照和按字段读取两种入口。字段接口保留原文对整数、浮点数和指针的取值方法。计分接口区分事务、查询和回调，保留计分值类型与可省略参数。数学、资源和场景构造器按参数数量和类型选择重载。以实际调用和字段读写覆盖底层接口，空类表提供绑定可用性查询，类型别名按签名及对外值域映射验证。生成器和覆盖检查共用按接收者、成员和签名合并的生效声明。结构相容的重载按实参的声明身份核对。按生效签名定位返回检查，按实现位置检出重复封装，同一实现的分支共享一个位置。数值别名沿实际读取的常量追踪，空接口按实际绑定核对。脚本事件保留发送者和原生方法接收者，场景归档分别核对场景、附加数据和错误槽位。SVG 样式保留字面量枚举，文件选择器返回具体控件。带可省略对象的重载按实参数量拆分。商店查询在回调内转换订单、游标及可缺失字段。平台启动和设备接口保留异步结果与取消监听语义。公开声明不暴露底层句柄。平台无返回值的原生调用保留 Lua 接收者。MK030 依据实际解析的 maker/internal 声明识别这类封装，普通转发仍受检。逐项检查可从公开导出到达的真实引用，按声明区分同名成员和重载。对名称分派的联合函数，仅将实参字面量与返回类型均匹配且已完成返回值检查的分支计入覆盖。保留字面量枚举和配置输入的省略语义。无返回值使用 void。显式声明 nil 的方法保留一个 Lua 返回槽，手写层解构该槽并校验实际值。无接收者的 Lua 回调显式声明 this: void，重载用具名参数元组保留各自的参数组合。真实缺值在封装内部与 Option 双向转换，多返回值使用 TSTL 的 LuaMultiReturn。

   复用 SdkArchitecture 对真实底层调用和字段读写的追踪，以及现有父类视图检查。对没有直接映射的公开实现，按导出类型、静态或实例成员和名称与集中白名单双向核对。重载共用一个实现，逐签名转译。控件属性与事件沿用 UiContract 对全部组件的检查。用 luaparse 枚举 UI.lua 逐帧遍历控件树时传递时间、绘制上下文和递归绘制函数的调用。UI 提供单个控件的更新、绘制、子控件绘制回调。复用 NVGContextWrapper.wrap 包装引擎本次传入的上下文，子控件沿用引擎绘制顺序和递归函数。

   TypeScript 的私有构造器只限制构造，stripInternal 移除原生字段后，结构类型可能失去区分。复用已有私有实例字段，缺少身份的包装类以 declare 声明私有成员，由 tsc 输出到公开声明，不生成 Lua 字段。使用 TypeScript 类型检查器对照实际公开导出与继承图。复用 fast-check 生成带种子的调用组合和错误替换，沿用 SDK 契约测试的正式转译与引擎执行入口。

.. implementation:: SDK 声明生成和运行库
   :id: impl-sdk-option-boundary
   :status: active
   :implements: dsn-sdk-option-boundary

   TypeScriptDeclarationSerializer 从完整事实计算并输出生效声明，LuaSignatures 使用相同的声明和原文位置。工具仓库在 tsconfig.json 的 paths 中将 maker/internal 指向 src/sdk/raw.d.ts，依赖检查按同一入口解析第一层。手写封装与生成目录分开，sync-sdk 不写入 facade/。TypeScript 按 src/sdk/tsconfig.json 将手写层的声明输出到 src/sdk/public/。发行包通过 src/sdk/index.d.ts 发布该目录的签名。编译器通过 GameLibraries 接入 ESM 实现，产物位于 TS 游戏工作区的 scripts/。

   test/sdk-architecture.ts 依据注册的底层访问定位所属公开成员，并核对扩展白名单。src/sdk/facade/widgets.ts 实现控件更新和绘制回调。

   src/sdk/facade/ 中包装类的私有实例成员在 src/sdk/public/ 保留各自的声明身份。公开 API 继续使用实际包装类型作为入参和返回值。

.. verification:: 核对 SDK 全覆盖和 Lua 行为
   :id: ver-sdk-option-boundary
   :status: active
   :implements: impl-sdk-option-boundary

   核对生成物、生成器和手写封装的生效规则。先用小规模模拟 API 验证覆盖检查函数的正确性，再将同一函数用于当前 SDK。pnpm run test:sdk 核对锁定来源、公开入口、手写实现与编译器边界。通过公开入口编译和运行真实游戏调用，验证方法接收者、组件和资源的具名重载、视口及相机、事件负载和字段、向量构造、计分值、资源路径与异常。用模拟原文和手工修正验证覆盖顺序、独立重载、重复实现和过期入口。漏项、冗余和过期封装均使测试失败，由 pnpm run test:sdk 的 node:test 报告器统一输出 _build/sdk/coverage.json，标出来源、签名、缺失原因和建议实现路径。测试用例只提交诊断数据。用故意遗漏重载、未导出实现、直接透传原始类型与裸可空值等反例验证检查本身。运行时行为另由编译测试验证。

   验证登记的扩展能随游戏编译，未登记、重复、失效的登记均报错，登记不能绕过原始签名检查。核对上游逐帧调用与公开绑定入口，使用 Maker Runtime 验证回调替换、更新时间、NanoVG 绘制和子控件递归绘制。

   对包入口的包装类成对验证赋值关系，逐类检查普通对象不能凭公开结构伪造。随机调用测试逐行核对预期诊断位置和编号。正例用公开接口创建并传递真实值，经正式编译后在 Maker Runtime 中核对结果，失败可按种子和样本定位。

.. implementation:: 内部 SDK 命令与工作区创建
   :id: impl-sdk-init-maker
   :status: approved
   :implements: dsn-sdk-init-maker, req-cli-init-1, req-cli-sync-sdk-1

   src/sdk、src/application/SyncSdkCommand.ts、src/application/InitCommand.ts、src/workspace/ProjectScaffolder.ts 和 src/infrastructure/GitWorkspaceAdapter.ts。

.. verification:: SDK 全量对照与初始化验证
   :id: verification-sdk-init-maker
   :status: approved
   :implements: impl-sdk-init-maker, dsn-sdk-init-maker, req-cli-init-1, req-cli-sync-sdk-1

   test/sdk.test.ts 校验 TS 字面量静态读取和逐条比对、DTS 归属、白名单、格式、类型检查、Git 索引和迁移后命令。

   校验 Time 的纪元毫秒方法沿用 SDK 中的函数签名。

完整脚手架交付
--------------

.. source:: 核对并落实整体脚手架
   :id: req-scaffold-complete-source
   :status: approved
   :implements: feat-maker-toolchain-1

   | 我的需求被落实了吗 脚手架生成整体被落实了吗
   |
   | 我要求完全落实
   |
   | 提交 合并进main 并且把main的未提交整理好 完全对齐我的需求 消除歪曲行为

   在真实 TS 开发环境中核查游戏工作区的编辑器报错，以回归测试复现，检查全仓 TS 和 TSX 文件并修复断裂的引用。

   新建和刷新游戏工作区时，项目自有的 .githooks 目录下的 TypeScript 脚本应能解析 Node 内置模块和全局变量。

.. source:: 游戏项目文件归属
   :id: req-maker-project-files
   :status: approved
   :implements: feat-maker-toolchain-1

   maker-ts 统一通过工作区命令提供能力，游戏工作区根目录禁止存在 .maker/ 和 config/。初始化、更新、编译、验证及内置 Maker 服务均不得创建或恢复这些目录。整个游戏工作区禁止下发独立工具脚本，包括改名或改放到其他目录的实现。通用工具由 maker-ts 提供，模板只声明调用命令。初始化只允许 Maker 标准项目必需的绑定与标识、标准 TypeScript 工程、ESLint 和 jscpd 配置、协作提示和技能。保留用于创作的源码、测试、素材、需求和编译产物预留位。禁止交付商店示例及其实现和依赖，禁止附加工具脚本。初始化交付范围必须由需求白名单决定。范围外的文件、目录和命令一律拒绝，禁止从已有产物反推允许项。仅初始化得到的工程必须通过完整诊断，架构测试防止工具实现散落到游戏工作区。已有项目保留用户文件。删除随工作区复制的商店示例及其源目录。游戏工作区不接收工具自测文件。

.. source:: 当前工作区的提交检查
   :id: req-staged-check-workspace
   :status: approved
   :implements: feat-maker-toolchain-1

   工具仓库和游戏项目的提交检查直接复用当前工作区、配置和已安装的依赖。禁止另建检查目录或复制工程。

.. source:: 游戏工作区协作指南和术语
   :id: req-game-workspace-guide
   :status: approved
   :implements: feat-maker-toolchain-1

   脚手架应引导创作者和 AI 在目标工作区使用需求追踪工具。交付根目录 AGENTS.md 和术语表，说明需求追踪、游戏源码、配置和编译产物的归属，以及云端在无全局安装权限时从目标工作区的开发依赖运行 maker-ts 的流程。

   游戏工作区的 AGENTS.md 应指明视觉反馈的位置和查看方法，现有小游戏案例同步使用这份指南。模板以开始和结束标签界定。文件不存在时创建，有完整标签时仅替换模板段，标签缺失或不闭合时保留原文并在文末追加模板。游戏模板提供架构图，启用需求追踪和强制锚定，关闭审计。上游需求追踪只处理 Git 已跟踪文件。

   移除游戏工作区 docs/ 内重复的 Maker API 手册。

   TS 游戏工作区应直接提供 Maker 官方开源仓库的 Skills。保留上游原文基线，逐项按 TS 游戏工作区的使用场景调整。调用 Maker 时避免重复生成 Skills 和 Agent 配置。随命令和设计变化复核技能，从 Maker CLI 初始化指南选取适用内容纳入游戏协作指南，说明调用栈定位方法并保留上游许可。

   更新 i18n 和 UI 的专项技能。缺少对应技能时，初始化应提供可直接使用的技能模板。

.. interpretation:: 补齐初始化交付与验收
   :id: interpretation-scaffold-complete
   :status: active
   :implements: req-scaffold-complete-source, req-sdk-init-source-maker, req-cli-init-1, req-game-workspace-guide, req-staged-check-workspace, req-maker-project-files

   初始化、接管和重新初始化共用交付清单。工具验收直接构造所需的控件和资源，不复制示例工程。项目直接使用已安装的工具和标准配置，检查、构建、预览和提交钩子不依赖 .maker/ 识别项目。内置服务、示例准备与脚手架遵守同一目录约束。没有自定义资源策略的项目直接使用工具默认值。完整诊断直接检查空白游戏入口、测试、标准项目配置、TS 配置、ESLint 和 Prettier。空白入口可直接启动，不含商店业务。新增交付内容必须先有对应需求，改名、隐藏目录、非脚本扩展名和额外命令都不能扩大范围。

   提交时检查工作区现有文件，直接读取项目配置、锁文件和依赖。检查不依赖平台的临时目录。

   编辑器和工程检查应把 .githooks 下的 TypeScript 脚本归入同一个 Node 工程。游戏源码保持独立的类型环境。

   沿用本地初始化与库内静态数据要求。落实已列出的作者目录、API 类型和原始说明、通用工程检查、提交检查、规范工作流、Agent Skills 和完整白名单验收。游戏工作区在本地检查和验证，模板移除 CI。模板忽略根目录 ``/.cache/``。游戏指南应让使用者在 TS 游戏工作区中安装开发依赖、核对实际版本并调用本地 CLI、关联需求与代码、查看需求图，并独立完成Maker 项目绑定、开发、构建与验证。

   Agent 应能从本次预览定位对应的截图，识别截图场景和视口，分别报告画面观察与行为断言结果。

   新建项目和示例从同一模板获得官方技能。技能在外层发现，游戏源码和资源由外层维护，本 CLI 在外层调度，内置库在根目录执行项目操作。重复使用已有绑定时避免重复安装。保留已有项目和用户配置。

   从游戏工作区能分别找到多语言和界面开发指引。示例覆盖原文与译文、静态页面、动态文本和事件，并说明如何验证多语言界面。示例留在技能文档内，初始化沿用项目语言配置。

   模板和初始化后的项目都要检查编辑器自动发现的配置，覆盖 SDK、工具、测试和示例。游戏源码保持独立的 Maker 类型环境。

.. design:: 游戏项目自检与 SDK 交付
   :id: dsn-scaffold-complete
   :status: approved
   :implements: interpretation-scaffold-complete, interpretation-maker-workspace-commands, design-governance-trace, dsn-sdk-init-maker, dsn-toolchain-self-hosting-1, dsn-maker-cli-ci-workflow-1, dsn-maker-agent-change-cycle-1, interpretation-maker-no-nih, dsn-typed-i18n, dsn-tsx-event-references

   通过 tsconfig.json 和 tsconfig.node.json 识别游戏工作区。Schema 随 npm 包提供，验收数据保留在测试目录，测试直接加载 tsx，项目自有 .jscpd.json 保留在版本库。派生文件统一使用 _build/，图片复用信息并入已有的资源报告。

   .githooks/tsconfig.json 与 test/tsconfig.json 共同继承 tsconfig.node.json。刷新时为已有 Node 工程的显式 include 补齐 .githooks 下的 TypeScript 文件，保留项目自有脚本和配置。

   pre-commit 在工程根目录直接执行 check，工具仓库指定 --stages all，游戏项目沿用自己的配置。Git 使用检查进程的退出码。

   从 templates/game/AGENTS.md 交付独立的游戏操作指南，并复制工具仓库的 GLOSSARY.toml，使三个工作区的名称和含义一致。需求记录与设计分别追踪。游戏项目初始化保留用户自行编写的指南内容，检查已跟踪的实现和验证锚点。init 接受绑定选项，sync-sdk 拒绝额外参数。

   在游戏指南的托管段开头明确禁止 NIH，要求优先复用现有项目、Maker SDK、CLI 和成熟依赖的公开接口。

   测试目录以 tsconfig.json 引用统一的 Node 配置。游戏项目保留配置、测试和 SDK 声明，使用工作区开发依赖。ProjectScaffolder 在返回交付清单前拒绝指向游戏 .maker/、config/ 和 examples/ 的路径。架构测试同时检查模板源目录与初始化交付的全部路径，核对源码、测试、标准配置和命令清单。工具环境与测试加载器由工具仓库维护，禁止存放在模板中，在构建前对原样产物执行完整检查。

   从固定模板交付 src/main.ts、需求示例、docs/requirements/ubproject.toml、项目技能和锁定依赖。模板的 devDependencies 使用当前 maker-ts 版本，由 npm 记录实际解析结果。模板在项目根目录提供 requirements:build 与 requirements:audit，示范从需求记录到行为验证的关联。需求图输出到 _build/，不纳入作者资产检查和 Git 提交。模板 ``.gitignore`` 写 ``/.cache/``，该目录不纳入 Git 提交。提交钩子通过 ``node --run check`` 运行工作区的检查命令。签名从已安装的 maker-ts/src/sdk/api 查阅，原始说明与声明分块同属已安装的 maker-ts 包。Lua 运算符用类型描述操作数和结果，不生成运行时成员。源声明未限定的值保留为 unknown。

   指南以预览命令输出的运行目录为入口，按 maker-evidence.json 的 screenshots 相对路径查看截图，说明无头验证和截图预览的区别。

   以 taptap/instant-games-open-mcp 提交 93b98894bdbe0b37e922756bf0c593bc4a26bdd1 的 skills/ 为基线。将 13 个技能的说明、参考文档、配置数据与许可按原目录交付到 .agents/skills/。可执行工具使用官方发行物，游戏工程不引入独立 Lua 示例和第三方实现脚本。逐项核对项目入口、资源归属、构建与验证步骤。从官方 AGENTS.md 选取运行时事件、界面、资源、预览和云操作指引，按 TS 源码、同次构建的映射和运行证据改写。

   在上游初始化逻辑中保留鉴权、项目选择和绑定，裁去开发套件安装器、工作台自动启动、IDE 注册和全局工程登记。已有项目按 《工作区命令与官方适配》 补齐配置，保留其余用户文件。

   项目、开发套件、插件和升级四项分别处理绑定、内置声明查询、注册和版本切换。项目检查从产物定位 TS 源码。UI 设计、框选复核、图层分离、素材切分与已有 Lua 界面迁移最终交付外层资源或 TSX。家具、精灵堆叠和景深场景使用外层资源与 TS 播放逻辑。原文引用的独立脚本改用已绑定的官方能力或本工程构建与验证入口。

   新增 ``maker-i18n-workflow`` 说明语言配置、翻译类和资源变体。扩展 ``maker-ui-workflow`` 说明 TSX 页面和 TS 事件绑定。两份技能在静态属性和运行时更新处互相引用，沿用工作区的运行时断言与截图命令。

   Maker 在启动前拒绝预览时，保留本次运行目录，显示 result.json 中的原始错误和证据位置，避免读取未生成的运行时信息。

   初始化白名单见同目录 initialization.json。templates 和 generated 按需求 ID 分别列出模板原文和生成文件。skills 限定技能和随附参考资料，scripts 对应 req-maker-c4-architecture-source 的命令分组。directories 仅保留素材和编译产物目录。根目录 .jscpd.json 由 req-game-jscpd-source 规定，独立命令读取该文件，重复初始化保留项目的修改和删除。源码和测试区保留空白入口及行为验证，需求和架构只描述实际交付内容。提交钩子限于调用 maker-ts check。Git 和 npm 自行管理 .git、node_modules 和 package-lock.json。绑定时由 Maker 写入 maker.json 和 .maker-mcp/config.json。接管保留已有用户内容，只核对新增项。

.. implementation:: 作者项目模板及生成流水线
   :id: impl-scaffold-complete
   :status: approved
   :implements: dsn-scaffold-complete, req-cli-init-1

   工具仓库的 .githooks/pre-commit 调用 src/bootstrap/main.ts，游戏模板的同名文件通过 ``node --run check`` 执行工程的检查命令。

   GameConfiguration 定义 Node 文件范围，ProjectScaffolder 生成子目录配置并在重新初始化时补齐缺失的范围。

   ProjectScaffolder 与示例准备共用清单，默认资源选项由构建命令提供。src/workspace/ProjectScaffolder.ts 与 templates/game 交付作者文件、LikeC4 模型和类型配置。用独占行的 maker-ts 开始与结束标签定位模板段。检查未闭合、重复更新和前后内容保留。templates/game/.gitignore 收录 ``/.cache/``。模板与独立验收清单均移除游戏 CI 工作流。src/sdk 生成签名与运算符类型。初始化在游戏根目录写入专用 AGENTS.md 和同源 GLOSSARY.toml，在 docs/requirements/ 写入需求示例与配置。src/maintenance/prepare-games.ts 共享模板配置，保留各游戏的需求正文。

   ProjectScaffolder 交付 .agents/skills/ 下的技能与资料及上游许可。游戏 AGENTS.md 与技能索引指向 maker-i18n-workflow 和 maker-ui-workflow。src/application/MakerInitializer.ts 管理绑定复用并调用裁剪后的官方初始化函数。

.. verification:: 独立清单及真实项目检查
   :id: verification-scaffold-complete
   :status: approved
   :implements: impl-scaffold-complete, dsn-scaffold-complete, req-cli-init-1

   逐字核对工具仓库与生成项目的提交钩子。验证正常项目通过检查，工作区中的 JavaScript 文件和测试类型错误被检出。

   核对生成的 .githooks/tsconfig.json、Node 文件范围和游戏类型边界。重复刷新后验证脚本范围只出现一次，保留项目的额外配置。

   独立读取需求白名单，对照模板源目录、初始化文件清单与落盘增量。对隐藏目录、改名工具、伪装成数据文件的额外文件及命令旁路设置反例。初始化完成后，在写入任何验收数据和构建之前运行 check --stages all --json，核对检查文件数和空诊断列表。核对交付文件、命令与初始化后的目录，阻止额外的工具入口和目录。

   test/sdk.test.ts 独立对照虚拟文件及实际项目树，编译类型用例，核对声明、原始注释、白名单和脚本，确认初始化和同步均不生成重复 API 手册，执行工程检查正反例、同步与偏移检测。 核对游戏指南与工具仓库指南相互独立，检查三个工作区术语、固定输出目录和操作入口。

   脚手架测试核对生成的 AGENTS.md 托管段包含禁止 NIH 和复用公开接口的要求。核对模板的 npm 版本、两条需求命令、审计与 BDD 设置、需求图输出目录，忽略清单含 ``/.cache/`` 且该目录不入库，以及视觉反馈指引中的预览命令、运行目录和截图索引。

   test/sdk.test.ts 独立核对技能清单、命令示例、许可和场景指引，检查初始化交付的 i18n 与 UI 技能入口、相互引用和示例。test/ui-transpiler.test.ts 检查初始化参数、绑定复用、根目录配置补齐以及用户文件保留。

   按源码所在目录自动查找 TypeScript 项目，检查模板和新建项目的文件归属、语法及类型诊断，核对全仓 TS、TSX 文件覆盖范围。

转译阶段
---------------------

.. interpretation:: 校验 Lua 语法、Maker API 接收者和参数类型
   :id: interpretation-typescript-lua-mapping
   :status: active
   :implements: req-typescript-lua-runtime-contract-1, req-cli-build-1

   转译应保留 TypeScript 表达的行为。产物必须符合 Maker 运行时使用的 Lua 5.4 语义，尤其是标准库函数及语言特性的版本差异。针对 Maker API 的实例方法调用应把 `this` 对象作为 Lua 方法接收者，并依据 SDK 声明检查参数及返回类型。类型导入和运行时值导入分别验证。值导入应解析到 Maker 实际提供的符号，调用不得引入虚构的运行时模块或额外接收者。

.. interpretation:: 推进阶段 A 的 TypeScript 到 Lua 编译
   :id: interpretation-typescript-lua-translation
   :status: active
   :implements: req-typescript-lua-runtime-contract-1, req-cli-build-1

   标准库调用以 Maker 的 Lua 5.4 为准。静态语法检查覆盖生成代码使用的语法，标准库行为在 Maker Runtime 中执行验证。

   保持同一运行环境中标准库对象的身份。跨模块传递 Set 和 Map 后，构造复制、for...of、展开、Array.from、forEach、Symbol.iterator 和 instanceof 的结果应与 Node 执行同一份 TypeScript 一致。

   保留重写、父类调用、接收者、访问器、类型判断及数组操作的标准行为。

   按分阶段路线图实现正向编译，将 TypeScript 游戏逻辑转译为 Lua，并以固定输入、确定性产物和可执行测试验证编译行为。游戏模块必须有 TypeScript 实现。不得通过声明文件、特殊导入、预置脚本或测试注入接入手写 Lua 玩法。Maker SDK 的类型声明仅用于调用平台 API。

.. interpretation:: 区分转译丢失的类型和真实的 Lua 错误
   :id: interpretation-lua-lsp
   :status: active
   :implements: req-lua-lsp

   检查显式和推断类型、跨模块取值及控制流收窄。局部枚举初始化不得意外读取全局，字符串拆分结果应可按 Lua 下标访问，条件取值经非空判断后应能访问实际定义的成员。用错误对照核实诊断有效，不能按文件、行号或变量名消音。

   追踪必填解构参数和穷举分支的返回值。区分类型信息丢失与外部资源加载失败，避免同一次失败在后续每个使用点重复报告。

   依据作用域和符号区分同名声明，保留接收者参数位置、初始化副作用、嵌套函数各自的绑定和箭头函数对外层接收者的捕获。映射指向每次使用的位置。

.. design:: 在打印 Lua 前保留类型信息
   :id: dsn-lua-lsp
   :status: approved
   :implements: interpretation-lua-lsp, req-lua-lsp, dsn-typescript-lua-translation, dsn-lua-source-map

   在 TypeScriptToLua 转换和打印阶段按符号、类型及运行库签名生成 EmmyLua 注解和注释。局部枚举使用新表，保留声明合并、导出及数字反查。注释行进入源码映射。使用 Maker 随附的原生 EmmyLua 服务对自动组合的 TS 用例及真实游戏模块执行诊断。

   为解构绑定和返回非空对象的穷举分支保留类型。Maker UI.LoadJSON 在加载失败时返回 nil 和错误消息，TS 工作区声明返回页面实例。编译器在该调用处用 Lua assert 传递加载错误，正常返回时只交付页面实例。

   保留条件表达式和 switch 各次比较的布尔类型，避免把前一次判断的结果沿用到重新赋值之后。运行库错误栈按目标 Lua 5.4 生成。

   打印前记录 Lua 作用域、声明、引用及可用的导出别名。为重名绑定分配空闲名称，未使用绑定保留位置并加下划线前缀。声明改名附映射注释，打印节点携带原名和原始坐标。运行库集合迭代器区分集合与迭代器，错误工厂保留未使用的首参数位置。

.. implementation:: Lua 注解生成
   :id: impl-lua-lsp
   :status: approved
   :implements: dsn-lua-lsp

   TypeScriptToLuaCompiler 装配 LuaAnnotations。转换时按 TypeScript 符号识别局部枚举、数组、对象和回调，在打印前补充提升声明、事件参数和异常分支的类型。将运行库导入声明送入同一轮词法绑定分析，保留入口组件注册和映射，按实际引用处理未使用的导入。在运行库导入的 AST 节点上补充调用签名，展开使用 Lua 5.4 的 table.unpack。

   LuaBindings 分析模块内的词法绑定，AnnotatedPrinter 在生成 source map 前输出改名和局部别名。共享运行库交给 TSTL 原生输出。

.. verification:: 生成多种语法并运行 Lua 诊断
   :id: verification-lua-lsp
   :status: approved
   :implements: impl-lua-lsp

   pnpm run test:lua-lsp 使用 node:test 组合声明、集合、对象、控制流、调用及模块语法，按编译器输出逐文件请求诊断。合成用例和四个游戏的实际产物都要求零错误和零警告。复查源码映射，使用内存中的错误对照检验未知全局、对象和数组的错误字段及未收窄的可空访问仍会被报告。服务不可用或未返回预期诊断时检查失败。

   检查所有级别的诊断。覆盖嵌套函数、同名参数、闭包、局部枚举、集合迭代器和错误构造器，按生成位置逐个核对改名声明和引用的原名、行列与源文件。

.. design:: 基于 TypeScriptToLua 的 Lua 编译
   :id: dsn-typescript-lua-translation
   :status: approved
   :implements: interpretation-typescript-lua-translation, interpretation-typescript-lua-mapping, dsn-typescript-lua-runtime-1, dsn-maker-staged-roadmap-1

   使用锁定的 TypeScriptToLua 编译器完成 TypeScript 源码到 Lua 的转换，避免维护自制语法转换器。编译目标为 Lua 5.4，使用 ESM 源模块，编译结果包含 TypeScriptToLua 解析和类型诊断。阶段 A 以类、构造器、实例状态、继承、方法重写和方法接收者调用验证生成结果。使用 Maker SDK 声明编译真实 API 调用，检查 TypeScript 的 `this` 接收者转换为 Lua 的冒号方法调用、参数和返回类型符合 SDK 契约，并使用支持 Lua 5.4 标准库语义的验证方式检查产物。使用生成项目的公开导入路径验证 ``Vector3(1, 2, 3)`` 等值调用，核对 Lua 的符号来源、实参数量和顺序，并在 Maker Runtime 验证返回值。NodeNext 相对导入按 TypeScript 解析到实现文件。转译器只接收有 TS 实现来源的游戏脚本输出。

   使用 TypeScriptToLua 的 RequireMinimal 按需生成一份共享运行库。各模块通过 require 加载同一个 lualib_bundle，复用标准库构造器、原型和迭代符号。仅接收编译器在输出计划中生成的运行库，保留独立 Lua 来源检查与同名输出冲突诊断。

   继承、类型判断和数组复制采用 TSTL 原生实现。

.. implementation:: TypeScriptToLua 集成与 build 命令
   :id: impl-typescript-lua-translation
   :status: approved
   :implements: dsn-typescript-lua-translation, req-cli-build-1, dsn-independent-lua-warning, dsn-lua-source-map

   LuaProject 在入口脚本的前导文本中加入组件注册。TypeScriptToLuaCompiler 从输出计划收集共享运行库，按 TS 来源收集游戏脚本和源码映射。正常构建与验收均使用本次编译生成的 scripts/lualib_bundle.lua。BuildCommand 只将脚本写入 scripts 目录并清理旧映射。RuntimeStack 按脚本路径查询本次命令的内存索引。

   src/compiler/TypeScriptToLuaCompiler.ts 使用锁定的 TypeScriptToLua 依赖按项目 tsconfig 编译游戏工作区，收集 Lua 产物及带源码位置的诊断。src/application/BuildCommand.ts 提供零参数 maker-ts build，并把产物写入 scripts/ 与 built-assets/。src/workspace/ProjectScaffolder.ts 将编译器和命令迁移至生成项目，模板 package.json 锁定编译器依赖。 BuildCommand 报告独立 Lua，StaticResources 从资源表和资源复制中排除 Lua。

.. verification:: 从 Lua 产物行号追溯 TypeScript
   :id: verification-lua-source-map
   :status: approved
   :implements: impl-typescript-lua-translation, impl-case-run, impl-maker-workspace-commands

   node:test 按 Lua 语句的实际行号查回入口和子目录模块的 TS 文件及行号，覆盖组件注册、共享运行库导入、独立读取日志、无头验收、重复构建和编译失败。核对引擎输入没有映射，使用本地裸仓库验证旧映射随提交移除。

.. verification:: TypeScript 到 Lua 转译回归
   :id: verification-typescript-lua-translation
   :status: approved
   :implements: impl-typescript-lua-translation

   node:test 编译真实 TypeScript 工作区，检查类、构造器、实例状态、继承、方法重写和接收者调用对应的 Lua 输出，验证重复编译结果一致，并核对类型错误的源码位置。派生类 ``super()`` 调用没有声明节点的隐式基类构造器时，检查和编译继续完成。使用 `src/sdk/maker-sdk.d.ts` 验证 `Node.SetPosition(Vector3)` 的接收者和参数类型。对 ``[...frame.shade]`` 编译输入检查 Lua 5.4 目标生成 ``table.unpack(frame.shade)``。验证类型错误和 TypeScript 语法错误均不会生成 Lua。通过生成项目 CLI 验证 build 输出写入 scripts/ 与 built-assets/。验证重复构建及临时目录中另行绑定的 Maker 工程不产生混写提示，根目录、普通临时目录、资源目录及内层脚本目录中的独立 Lua 均触发指定提示并列出相对路径。

   核对构建与验收各生成一份共享运行库，运行库没有游戏源码映射，同名模块冲突与独立 Lua 依赖均被拒绝。使用同一组 TypeScript 模块在 Node 和 Maker Runtime 对照集合内容、迭代顺序、符号身份和类型判断。 语言服务行为测试复用本次编译产生的虚拟声明文件，避免缺失模块触发无界重复解析。

   跨模块多层继承在 Node 和 Maker Runtime 对照构造、重写、父类调用、读写访问器、类型判断和数组操作结果。

单一 CLI 与 C4 自检
-------------------------

.. source:: 禁止 NIH，复用成熟工具与依赖
   :id: req-maker-no-nih
   :status: approved
   :implements: feat-maker-toolchain-1

   整个工程禁止 NIH。官方能力、已有工程能力或成熟外部工具能够满足的功能，直接复用其公开接口。实现、测试和治理工具均受此约束。

   游戏项目的 AI 协作提示词模板也必须明确禁止 NIH。

.. interpretation:: 以实际能力缺口限定自有实现
   :id: interpretation-maker-no-nih
   :status: active
   :implements: req-maker-no-nih

   设计前核对可复用接口。局部策略不适用时只补足明确缺口，保留其余可复用能力。移除已被成熟实现覆盖的重复代码。

   新建游戏和更新工作区指南时，均通过模板交付同一禁令。

.. source:: 明确单一 CLI 入口与 C4 架构自检要求
   :id: req-maker-c4-architecture-source
   :status: approved
   :implements: feat-maker-toolchain-1

   整个项目只有一个 CLI 启动入口。命令定义和执行逻辑各维护一份，保持架构简单、统一，避免多处维护同一决定造成行为不一致。按 C4 架构图自检源码分层。

   游戏模板命令按用途分层，删除同一操作的重复名字。命令定义、CLI、脚手架、帮助和文档保持一致。通过架构测试拦截内部命令分叉和文档过期。

   架构检查覆盖顶层入口和模块内部。检查分层、依赖方向、扇入扇出、模块内聚程度和职责边界，识别同一职责的分散实现和越界调用。统计判断依据实际分布，避免用固定数值划线导致针对检查规则调整代码。

.. interpretation:: 所有 CLI 命令共用一个启动入口并以 C4 模型自检源码分层
   :id: interpretation-maker-c4-architecture
   :status: active
   :implements: req-maker-c4-architecture-source, req-layered-toolchain-1

   同一命令在开发、发行和测试时使用相同的定义和执行路径。新增或修改命令时，帮助和执行同步生效。工作区绑定与运行环境只影响对应操作。依赖方向与模块归属由 LikeC4 描述。

   初始化、检查、构建、测试、需求与 Maker 服务按职责组织。检查默认执行工程检查与项目选择的风格阶段，可单独执行各项检查。构建区分一次构建和监听，运行验收区分内存和图形，选择用例不改变验收方式。

   核对实际调用与职责归属，覆盖启动层直接执行业务、展示层直接操作进程、内部调用重新解析命令参数，以及同类操作各自决定执行规则的情况。

   依赖方向和装配职责由显式契约约束。统计检查展示每个模块在同类样本中的位置及具体依赖，区分复用、依赖集中和跨职责耦合。固定上限、固定分位线、固定淘汰比例和加权总分均不作为判据。

.. design:: LikeC4 源码分层图与依赖边自检
   :id: dsn-maker-c4-architecture
   :status: approved
   :implements: interpretation-maker-c4-architecture, dsn-maker-modular-architecture-1, req-maker-c4-architecture-source, interpretation-maker-no-nih

   `docs/architecture/` 下的 LikeC4 模型是源码模块归属与允许跨层依赖的基线。图中分别声明启动装配、CLI 命令、编译器、检查服务、SDK、工作区和基础设施等容器。`check:architecture` 与 `maker-ts check:architecture` 委托 `@lilysandros/requirements-trace`，核对 src/ 下每个 TypeScript 文件恰好归属一个容器，并要求模型依赖边与 dependency-cruiser 报告的真实导入边一致。独立游戏按各自工作区检查。

   GameCommands 统一登记命令名、用途及执行入口，生成 npm scripts 和手册命令表。自有命令由 Main 绑定执行方法，第三方工具沿用项目原生 npm 脚本，直接使用 CLI 时通过 Node --run 调用同名脚本。npm run 列出脚本，--help 查看帮助。Maker 操作仅从 maker 分组进入。需求图构建和审计分别使用 requirements:build 与 requirements:audit。

   package.json 的 bin 字段指向 src/bootstrap/main.ts。Main 按名称登记帮助和执行方法，一次查找确定操作。内部调用直接使用构建、检查等方法。npm 平台加载器和 Bun 构建复用该入口。入口静态依赖只含 Node 内置模块、包清单和编译后消除的类型，安装检查通过后才加载命令所需的模块。全部工具源码纳入 src，由 C4 描述职责。

   启动层构造命令并注入实现。CLI 负责解析、帮助和输出。应用层复用 MakerLibrary、GitWorkspace 和构建服务，编排初始化、构建、提交流程与验收。基础设施层实现 Maker 加载、代理、Git、npm 和引擎进程。工作台按项目目录直接检查，与 CLI 共用同一份默认阶段选择。图形和内存验收共用脚本入口选择和报告判定。C4 约束跨容器导入，TypeScript 和 dependency-cruiser 检查容器内部的进程调用与反向依赖，包含动态引用。

   手写 TypeScript 文件间按有向文件对去重。按 LikeC4 容器归组，防止遗漏旁路。生成的 SDK 事实分片和索引不参与手写代码的分布。文件扇入、扇出在各组内比较，容器扇入、扇出按不同相邻容器计数。容器内聚度按内部依赖端点占全部依赖端点的比例计算。无依赖时内聚度未定义。各指标按经验分布给出中秩，保留并列和完整样本。

   职责边界按文件的实际入边和出边与各组的关联分析。用保持入度、出度期望的有向配置模型扣除组规模影响，比较文件归入各组时的模块度贡献，排除自身。其他组贡献严格高于本组时列出对应文件与依赖供审查。统计信号不改写 C4 允许的方向，也不单独判定业务职责错误。

.. implementation:: 单一 CLI 分发和 C4 架构检查
   :id: impl-maker-c4-architecture
   :status: approved
   :implements: dsn-maker-c4-architecture, interpretation-maker-c4-architecture

   `src/bootstrap/main.ts` 统一处理参数、帮助、执行和退出状态，将 `check:architecture` 命令委托给 `@lilysandros/requirements-trace` 的 `RequirementsCli`。LikeC4 模型放在 `docs/architecture/`，由该包解析并与 dependency-cruiser 核对容器归属和依赖边。

   requirements-trace 的 ArchitectureSolver.compare 需要固定扇入扇出预算。统计检查复用其 C4 模型和文件匹配接口，用 dependency-cruiser 解析依赖，Graphology 处理有向图和模块度，统计库计算排名。TypeScript 负责源码位置和命令装配判定。项目保留样本选择、按 C4 归组、比较策略和诊断输出。

.. verification:: C4 分层与唯一 CLI 入口验证
   :id: verification-maker-c4-architecture
   :status: approved
   :implements: impl-maker-c4-architecture, dsn-maker-c4-architecture, req-maker-c4-architecture-source

   `pnpm run check:architecture` 检查 LikeC4 模型、文件归属与容器依赖边。`test/architecture.test.ts` 核对清单、启动文件、装配边界与实际依赖，按文件和行列报告违规。用违规样例验证动态导入、类型引用和别名构造。另行验证 Main 将 check:architecture 委托给 requirements-trace。

   test/architecture.test.ts 独立断言游戏命令集合、目标、帮助与分组。逐项比对 CLI.md 的命令表，扫描 README、站点、游戏指南、Maker 子命令和技能示例，拒绝已移除的脚本、错误的命令名与旧模式参数。

   验证进程操作归属、工作台检查参数、构建失败阻断后续操作和验收入口一致性。

   用有向依赖样例验证扇入和扇出方向、内聚度、并列排名、无依赖、跨组关联与样本顺序无关性。分布报告与契约断言独立执行，确保出现架构违规时仍能定位关联模块。

UI 双向转换
-----------------------

.. source:: TSX 与 .ui.json 的双向无损转换契约
   :id: req-tsx-ui-json-lossless-source
   :status: approved
   :implements: feat-maker-toolchain-1

   #. 作者使用有精确类型的完整 ``.tsx`` 页面模块。TS 以原生模块语法引用页面，编译后 Lua 引用对应的静态 ``.ui.json``。
   #. TSX 与 ``.ui.json`` 按固定契约双向转换，使用往返结果验证信息无损；此能力用于验证，不是业务主线。
   #. 仅接受符合契约的 TSX 语法、静态标签层级与内容，以及符合 Maker 规范的 ``.ui.json``；不符合时拒绝。
   #. 产物位置遵循 Maker 规范；没有位置规范时按源文件相对位置映射。
   #. Maker 项目作为目标工作区的子目录，通过内置 Maker 库在该目录初始化。其顶层之下所有内容在编译时均不作为输入。
   #. 外层 TS 项目保存新建、绑定及编译投影所需信息。新建和绑定使用同一个固定目标，初始化和构建均抑制额外端口监听与浏览器启动。 外层配置必须足以在单向编译流程中重建初始化参数。初始化只在指定区域执行，禁止越界写入、弹窗、抢占焦点或干扰用户操作。

.. interpretation:: 在固定契约内完整接受并往返转换
   :id: interpretation-tsx-ui-json-lossless
   :status: active
   :implements: req-tsx-ui-json-lossless-source, req-ui-author-format-evaluation-1, req-cli-import-ui-1

   项目身份与布局均由外层工程确定。初始化显式选择新建或绑定，构建无需交互、联网或读取目标中的配置。编译采用单向数据流，将外层 TSX 项目中可静态表达的页面和节点信息投影为 Maker `.ui.json`。反向转换作为独立验证能力，证明固定契约涵盖的信息往返不丢失，不承载游戏业务主线。TSX 输入仅接受语法正确且符合规定元素类型、嵌套层级及静态内容形式的结构；超出契约或畸形输入均拒绝。`.ui.json` 输入按同一契约和 Maker 规范判断，符合规范的内容生成有层次的 TSX，不符合规范的内容拒绝。 验收覆盖 TS 导入、TSX 导出、页面类型与目标文件的一致性。双向转换保留页面契约信息，反向输出应可被原 TS 代码继续导入并通过类型检查。

.. design:: 以合法模式定义双向 schema 和转换
   :id: dsn-tsx-ui-json-lossless
   :status: approved
   :implements: interpretation-tsx-ui-json-lossless, interpretation-maker-command-selection

   使用上游项目选择函数处理互斥的 --create --name 和 --app-id，使用游戏根目录。首次成功后仅保存 appId，已有绑定直接复用，缺失时按记录的 ID 重建。初始化拒绝目录重定向及项目 ID 冲突，不启动工作台、安装环境或改写 Agent 配置。普通 build 仅做本地投影。

   为受支持的 TSX 静态标签层级和 `.ui.json` 结构固定字段、元素、层级及静态内容映射。按 UI 1.1.0 的 UILoader.lua 将标签对应 type，支持合法标识符表示的自定义组件，静态属性平铺，成对标签保留有序 children 数组，自闭合省略 children。根据 TypeScript 解析出的页面模块生成静态 UI 引用，引用路径与产物路径共用同一映射。反向生成可导入的 TSX 模块。验证两个方向的往返，比较节点类型、属性值及类型、层级、顺序和空子节点列表的存在性。文档内显式 ID 唯一。反向转换在内存中按源码路径构造 TSX，往返验证检查契约内信息无损保留。输入按语法及结构规则判定，非法输入拒绝。

.. implementation:: TSX 与 Maker UI JSON 编译器
   :id: impl-tsx-ui-json-transpiler
   :status: active
   :implements: dsn-tsx-ui-json-lossless, dsn-maker-workspace-mapping-1

   ``src/compiler/UiTsxCompiler.ts`` 双向转换静态节点。``src/sdk/maker-ui.d.ts`` 提供外层 TSX 的 JSX 类型声明。``BuildCommand`` 将源码根下的 TSX 映射到 ``built-assets/ui/``，Lua 写入 ``scripts/``。往返测试在内存里验证逆向结果，不提供写回入口。

.. verification:: UI 转译往返保持契约信息
   :id: verification-tsx-ui-json-roundtrip
   :status: active
   :implements: impl-tsx-ui-json-transpiler, dsn-tsx-ui-json-lossless

   `test/ui-transpiler.test.ts` 使用嵌套节点与自定义组件验证 TSX → `.ui.json` → TSX → `.ui.json` 的结构一致性，并验证非法组件名、动态属性、spread、畸形 TSX 与非法 JSON 节点均被拒绝。`test/sdk.test.ts` 验证模板声明支持嵌套 TSX 类型检查。构建集成验证 Maker 子目录中的 `.ts`/`.tsx` 不进入编译输入，UI 产物固定映射到 Maker `assets/ui/`。

.. source:: TS 与 TSX 共用精确类型契约
   :id: req-author-types-source
   :status: approved
   :implements: feat-maker-toolchain-1

   TS 与 TSX 文件均须通过 TypeScript 原生语法引用精确的 API 和组件 schema 定义。TSX 页面导出及其在 TS 中的引用必须具有可检查的类型。

   通过自动化测试持续核对 Maker 与作者侧声明的同步和正确性，主动发现没有被案例使用或由用户点出的差异。

   全面扫描 Maker 公开接口资料，交叉检查声明、实现和文档。在工作区根目录用 Markdown 记录官方 Lua 接口声明缺陷和依据。

   临时修复集中登记和管理，官方修复后程序应直接指出可以淘汰的补丁。

.. interpretation:: 对完整的作者工程执行类型检查
   :id: interpretation-author-types
   :status: active
   :implements: req-author-types-source, req-tsx-ui-json-lossless-source, req-typescript-lua-runtime-contract-1, req-maker-ui-sdk-contracts-1

   独立从 Maker 获取组件、属性、枚举和事件。既检查缺失，也检查多余定义和错误类型。输入版本变化、提取遗漏、类型退化或组件测试脱离默认套件都应使验证失败。

   从公开文件清单发现检查对象，按成员定位声明内部矛盾和不同来源的差异。区分直接矛盾与待复核项。

   补丁按原始输入定位到组件和成员，核对修复前提并区分仍需要、已修复和原始定义变化三种情况。

   引擎声明的形参顺序由函数签名确定，参数类型按名称关联。校验遍历每个公开函数的生成声明，登记的错序修复随上游变化接受复核。

   类型约束贯穿模块解析、页面导出、组件属性和 API 调用。组件事件引用须在 TSX 中可检查，页面加载时按该页面引用核对处理器及参数。只有标签语法解析或全组件共用任意属性字典时，拼错属性、错误值和不匹配的页面引用会逃过检查。

.. source:: TSX 事件使用有类型的引用
   :id: req-tsx-event-references
   :status: approved
   :implements: feat-maker-toolchain-1

   TSX 用函数组件和解构参数引用事件。编辑时提供名称补全、参数推断与类型检查，专门验证引用约束和转换结果。

.. source:: 游戏源码采用常用 TypeScript 和 TSX 写法
   :id: req-native-tsx
   :status: approved
   :implements: feat-maker-toolchain-1

   降低 AI 编写游戏时需要掌握的专用语法。使用函数组件、具名事件类型或直接函数签名、模块化 UI 类型、局部及回调类型推断。相对导入 TS 和 TSX 时可省略扩展名。

.. interpretation:: 由编译器处理 Maker 专有表示
   :id: interpretation-native-tsx
   :status: active
   :implements: req-native-tsx, req-tsx-event-references, req-static-tables-source

   让源码、类型提示、工程检查、生成模板和导回页面使用相同写法。保留静态页面、按页事件检查和资源白名单约束。玩法逻辑和闭包在 TS 绑定，资源引用和页面函数在构建时解析。

.. design:: 函数组件、模块类型与静态资源表引用
   :id: dsn-native-tsx
   :status: approved
   :implements: interpretation-native-tsx, dsn-static-tables

   游戏采用 Bundler 模块解析。maker/ui 提供控件、页面和处理器类型。页面函数只返回一个静态根节点，UI.LoadJSON 从参数类型推断处理器并保持 Lua 回调参数顺序。游戏检查允许局部变量和上下文回调推断。TS 和 TSX 从 maker/assets 引用静态资源表。页面导回根据构建记录恢复表引用，保留同值的普通文本。

.. interpretation:: 由页面类型约束事件绑定
   :id: interpretation-tsx-event-references
   :status: active
   :implements: req-tsx-event-references, interpretation-author-types

   页面声明所需处理器，控件仅接受签名相符的静态引用，逻辑在 TS 加载页面时绑定。动态选页应满足所有候选页面。保持现有 Maker 资源路径、事件展开行为和静态页面往返。

.. design:: 静态事件引用与页面处理器推断
   :id: dsn-tsx-event-references
   :status: approved
   :implements: interpretation-tsx-event-references, dsn-tsx-ui-json-lossless

   页面函数的 Props 声明回调签名。静态转换只接受解构参数中的事件引用，直接属性和嵌套属性均输出为 UI JSON 的 $name，反向按组件和事件签名重建引用。无事件页面可直接导出静态根节点。TSX 不生成运行时代码。

.. design:: 以工程类型检查结果约束两类产物
   :id: dsn-author-types
   :status: approved
   :implements: interpretation-author-types, dsn-maker-ui-authoring-1, dsn-tsx-ui-json-lossless, dsn-typescript-lua-translation

   页面按节点 ID 查找 Spine、或按组件名批量查找 Spine 时，返回类型保留控件的动画与轨道接口。通用控件查询仍使用基础控件类型。

   静态测试从锁定开发包读取 UI 输入，按组件合并 Inspector 属性与运行时 Props 注解，按运行时实现补充 Inspector 未列出的能力。用 TypeScript 检查最终标签的属性及事件。从同一来源核对组件、文档、使用情况和参数差异。测试期间只读基线，差异按来源和成员报告。

   对 .emmylua、urhox-libs、engine-docs 递归枚举，核对参数注解、定义、属性读写、枚举、调用和文档签名。按版本输出 MAKER_LUA_ISSUES.md，测试比较完整报告，故障注入独立于案例数据。

   在同一注册表维护修复前后的声明与来源。测试先用未修正的输入判断补丁状态，再对副本应用有效补丁并验证交付声明；不写回官方文件。官方已修复、前提变化和重复登记均由测试报告。

   按 UI 1.1.0 的 UILoader.expandPropValue 与 UI.LoadJSON 从第二参数取得同名处理器。事件字段从组件回调签名派生，按 dsn-tsx-event-references 转换静态引用。

   在同一 TypeScript 工程中解析 TS 和 TSX，按组件 schema 生成精确的属性、必填项、枚举、事件和子节点类型。对完整工程执行语义诊断后分别生成 Lua 和静态 UI。验收使用真实模块导入，合法页面应可供 TS 使用，错误 API 参数、未知组件属性、属性值类型错误及错误页面引用应在生成前定位到源码。

.. implementation:: 作者工程类型检查和静态导入
   :id: impl-author-types
   :status: active
   :implements: dsn-author-types, dsn-tsx-event-references, dsn-native-tsx

   maker-ui.d.ts 声明 MakerRuntimeSpine 和 FindAll 的 Spine 重载，并声明 MakerRuntimeWidget.Destroy 的递归销毁接口。StaticResources 将 Spine 节点登记为同一类型。

   AuthorProject 统一解析页面路径。TypeScriptToLuaCompiler 对 TS 和 TSX 联合检查，仅转译逻辑文件，按声明来源处理 Maker 值和页面默认导入。maker-ui.d.ts 和 Events.d.ts 按页面推断处理器。UiTsxCompiler 双向转换页面函数和事件引用，StaticResources 收集节点与资源。CodebaseConfiguration 在工具和游戏源码上使用完整预设。页面函数显式声明 JSX.Element，事件绑定保留上下文类型检查。

.. verification:: TSX 事件引用专项回归
   :id: verification-tsx-event-references
   :status: active
   :implements: impl-author-types

   test/tsx-events.test.ts 使用 TypeScript 语言服务和项目编译入口核对函数组件、补全、跨文件重命名、动态选页、参数类型、非法绑定、嵌套引用和 UI JSON 往返，检查 Lua 只加载静态页面。验证无扩展名模块导入、静态资源表引用、错误路径和导回。运行时断言核对按钮回调接收者和调用次数。LoadJSON 指针处理器的 Lua 形参以 event 开头，不得插入隐式 self。

.. source:: 运行时指针回调按点号调用转译
   :id: req-runtime-pointer-handlers-source
   :status: approved
   :implements: feat-maker-toolchain-1

   在已构造的控件上绑定指针回调时，编译产物以 PointerEvent 为第一个形参。运行时按点号传入事件对象后，IsPrimaryAction 必须落在该事件对象上，不得因插入隐式 self 而把控件当成事件。方法简写和独立回调同样受此约束。保留 Button 点击回调的按钮类型，不改变普通对象同名成员的调用方式。

   无需接收者时尽量避免使用 this。使用 this 时须明确它指向的对象，并用测试验证转译后的接收者身份和其余参数的位置。

.. interpretation:: 运行时绑定与页面绑定共用 this: void
   :id: interpretation-runtime-pointer-handlers
   :status: active
   :implements: req-runtime-pointer-handlers-source, interpretation-tsx-event-references, interpretation-native-tsx

   LoadJSON、构造参数、实例 OnEvent 与 Object.assign 写入控件 props 共用 this: void 调用约定。无法按该约定调用的回调必须在构建前报告。Button 点击处理器可使用按钮实例方法，也可直接传入 ButtonClickHandler。仅凭属性名或方法名不能判定为控件事件。

   this: void 表示调用方不传接收者，不限制箭头函数捕获外层实例。普通实例方法的 this 指向调用该方法的对象，转译后由 self 接收，其余参数顺序不变。

.. design:: 运行时事件签名与控件属性写入检查
   :id: dsn-runtime-pointer-handlers
   :status: approved
   :implements: interpretation-runtime-pointer-handlers, dsn-author-types

   OnEvent 与 OffEvent 按实际分发的事件名共用签名表。指针回调参数为 event、widget；click 为当前控件、可选 event。仅为运行时控件的 props 提供 Object.assign 重载，按事件字段推断回调签名。转译时检查源对象中各事件回调的实际调用约定，拒绝需要 self 的写入，不改写函数形参。

   控件构造参数保留只读声明。实例 props 上可重新绑定的事件字段沿用控件自己的参数类型，允许更新回调，保留 props 引用及其他字段的原有权限。

.. implementation:: 运行时控件事件绑定声明
   :id: impl-runtime-pointer-handlers
   :status: active
   :implements: dsn-runtime-pointer-handlers, dsn-author-types

   maker-ui.d.ts 从 MakerWidgetEvents 映射事件名和回调类型，点击处理器使用实例类型。运行时 props 由类型标记区分。LuaAnnotations 在控件构造、页面加载、事件绑定与 Object.assign 调用处使用 TSTL 的函数上下文判定，向 check、check:types 和 build 报告不安全的写入。

.. verification:: 指针回调无隐式 self
   :id: verification-runtime-pointer-handlers
   :status: active
   :implements: impl-runtime-pointer-handlers

   test/tsx-events.test.ts 核对落盘 Lua 中构造参数、Object.assign、OnEvent 的参数顺序，覆盖方法简写、函数表达式、独立回调、Button 专属方法及已有 ButtonClickHandler。显式或隐式需要 self 的控件回调写入失败。普通对象同名字段、同名方法和数组 forEach 保留原调用约定。显式声明接收者的多参数方法须保留 self 和后续形参顺序，调用端按原顺序传入实参。

   test/author-flow.test.ts 在 Maker Runtime 中向 Panel 发送触摸输入，核对指针回调中的 IsPrimaryAction、控件身份、点击参数顺序与移除监听器后的调用次数。指针与点击箭头函数须通过捕获的 this 更新绑定时的控制器实例。

.. verification:: 真实工作区的页面和 API 导入
   :id: verification-author-types
   :status: active
   :implements: impl-author-types

   类型测试检查 Spine 和通用控件查询的返回类型。

   本地默认测试检查组件声明并用故意损坏的声明验证报错。本地运行时验收核对官方输入。

   在生成项目配置下检查嵌套页面的资源路径、API 值调用与实例方法。使用 ``MakerRuntimeWidget.Destroy`` 验证声明可供 UI 所有权管理器释放节点树。错误属性和错误类型应产生带位置的诊断并阻止产物写入。反向生成的页面须能再次导入。验证事件字段、无效引用、缺失处理器、参数顺序和类型，并在运行时断言实际回调接收者和调用次数。

.. source:: 支持文件的位置、组织与维护
   :id: req-support-files-source
   :status: approved
   :implements: feat-maker-toolchain-1

   API 定义、TSX schema、静态注册信息和资源表统称支持文件，集中存放于专用位置。文档明确位置、维护入口并禁止旁路篡改。API 和 schema 等按原 Lua 参考的组织方式合理分块，控制单文件体积。原 Lua 中用于说明的文本注释须原样保留，语法标注与说明文字分开处理。

.. interpretation:: 集中管理分块定义并保留原文
   :id: interpretation-support-files
   :status: active
   :implements: req-support-files-source

   作者能从统一入口找到分块定义和对应原文。核对每个模块的来源、文件体积、注释文本、顺序和归属。同步时解析语法标注，保留其中附带的说明文字。

.. design:: 按来源模块生成支持文件
   :id: dsn-support-files
   :status: approved
   :implements: interpretation-support-files, dsn-maker-facts-and-sdk-1, dsn-author-types

   在 maker-ts 包内按职责存放支持文件，按 Lua 来源模块和组件拆分事实、类型与 schema。公共入口引用各分块。用来源清单逐项核对生成内容与注释原文。项目协作指南列明各目录、权威输入、重新生成命令及禁止直接修改生成物或另建同名声明绕过契约的规则。

.. source:: 生成静态注册信息与文件资源引用
   :id: req-static-tables-source
   :status: approved
   :implements: feat-maker-toolchain-1

   静态注册信息由程序生成，避免手工维护重复的注册实现。根据工程资源生成静态资源表并纳入支持文件。静态索引是文件资源白名单，必须优先按白名单约束引用。游戏 TS 和 TSX 通过资源表的静态成员引用文件，避免使用文件路径下标。文件名中的点与下划线，以及同名文件与目录必须可区分。产物路径因大小写、Unicode 规范等价或静态资源与生成页面重名发生冲突时，明确报告冲突并建议重命名。禁止借助 Node 的 ``fs`` 等旁路读取。编译后 Lua 使用符合 Maker 规范的文件资源引用。

.. interpretation:: 区分生成期资源扫描与游戏运行时引用
   :id: interpretation-static-tables
   :status: active
   :implements: req-static-tables-source, req-support-files-source

   静态注册项和资源表分别从权威输入派生。工具先枚举工程资源。作者源码不能通过导入文件扩大白名单，也不能靠手写或拼接路径绕过索引。按目录和文件逐级提供成员补全，成员只由原始路径和文件或目录的身份确定。重命名、删除或同一路径改换文件与目录后，旧引用报错，不能转指另一项。运行时从已登记的资源中选择。生成的 Lua 不依赖 Node 文件系统。构建写入产物前核对路径，指出冲突双方的源码、目标路径和原因，建议作者重命名后更新引用。禁止自动改名或互相覆盖。

.. design:: 从工程输入重建注册项和资源表
   :id: dsn-static-tables
   :status: approved
   :implements: interpretation-static-tables, dsn-support-files

   从注册定义和作者资源清单生成类型化静态数据，按 Maker 文件定位规则翻译引用。验收覆盖增删、改名、失效引用、重复生成一致性、游戏入口间接依赖文件系统，以及 Maker Runtime 按生成引用加载对应文件。

.. design:: 作者资源、组件注册与受限重建
   :id: dsn-author-projection
   :status: approved
   :implements: dsn-static-tables, dsn-tsx-ui-json-lossless, dsn-support-files, interpretation-case-run

   只从工程根目录 assets/ 扫描打包文件。同一清单生成 maker/assets 的只读成员和 Asset 类型、Lua 资源值及复制清单。目录逐级映射为成员。文件在主名与扩展名之间使用单个 ``$``，无扩展名也保留分隔符。原名中的 ``$``、非标识符字符和非法首字符编码为 ``$$``、十六进制码点和下划线。只有文件带分隔符，成员不依赖扫描顺序。增量构建清理旧清单中的失效文件及其空目录。检查期间在内存中生成资源、组件和界面声明，游戏与 Node 测试使用同一份声明内容。check、check:types 不回写声明、注册表或编译产物，build 同步声明及注册表。

   对静态资源、TSX 生成的 UI JSON 和 Lua 的实际目标路径做 NFC 规范化并忽略大小写，仅用于冲突比较。相同文件目标或文件占用另一产物的父目录均拒绝写入。保留 ui/ 下页面文件由 TSX 生成的约束。build、check:types 和 check 使用 MKOUTPUT 报告首个冲突。TS 静态成员直接编译为清单中的路径常量，TSX 导回恢复成员访问。缓存加载和 UI 文件属性使用 Asset，TSX 静态引用在转换时核对清单。运行时可通过业务数据选择索引值。玩家存档独立读写。src/components 下的 TSX 按模块名生成组件注册与类型，入口调用官方注册接口。构建从作者清单生成 .project/resources.json，预加载启动时同步使用的文件。普通构建保持离线。显式重建调用内置初始化函数，从 maker.json 恢复 appId，固定工作目录和目标，拒绝符号链接及目录联接越界，关闭交互与窗口。

.. implementation:: 支持文件与工程投影
   :id: impl-author-projection
   :status: active
   :implements: dsn-author-projection, dsn-native-tsx

   SyncSdkCommand 和 ProjectScaffolder 交付来源分块、原文与类型索引。StaticResources 按文件和目录分别编码，生成资源白名单及静态成员映射，TypeScriptToLuaCompiler 与 UiTsxCompiler 共用该清单。StaticResources 与 TypeScriptToLuaCompiler 用 OutputPaths 核对产物路径，BuildCommand 将冲突转换为诊断。工程构建同步资源及注册表，导入页面先用工程声明检查完整 TSX 模块，初始化入口管理绑定与目录边界。BuildCommand.read 将虚拟声明传给 TypeScriptProject，由 Node 编译器宿主按文件路径读取。

.. verification:: 支持文件与投影回归
   :id: verification-author-projection
   :status: active
   :implements: impl-author-projection

   对照 SDK 来源和分块清单，验证生成项目同步、资源增删改名、注册调用、类型错误、初始化参数重放及目录重定向拒绝。核对检查前后的工作区文件，覆盖缺失及过期资源声明，并检查 Node 测试可引用当次新增资源。

.. verification:: 静态资源白名单
   :id: verification-asset-whitelist
   :status: active
   :implements: impl-author-projection

   验证成员补全、别名和下标拒绝。构建在报告失效引用前更新资源索引，检查仅更新内存声明。覆盖点与下划线、原始转义字符、数字开头、多点文件、无扩展名、目录同名及文件与目录双向替换。核对旧引用失效、其他成员稳定且增量构建保留无关文件。验证相同目标、大小写、Unicode 规范等价、文件与目录占用以及 Lua 输出重名。检查诊断中的来源、目标、重命名建议、失败状态和既有产物保持不变。验证源码目录的文件及相对导入不能扩充索引，拒绝手写和拼接路径。核对已登记资源的动态选择、Lua 加载参数、UI JSON、复制结果和导回引用，保留同值文本。

.. source:: 构建产物保持完整，按差异落盘
   :id: req-build-output-sync
   :status: approved
   :implements: feat-maker-toolchain-1

   每次编译成功后，目标区域应与本次完整编译结果一致。只对实际变化的文件执行写入和删除，内容未变的文件保持原状。

.. interpretation:: 由构建统一维护产物
   :id: interpretation-build-output-sync
   :status: active
   :implements: req-build-output-sync

   新增、删除、重命名和内容变化均由构建处理。已删源码对应的产物和元数据不得残留。相同输入再次构建不改写相同字节的文件，目标内容被改动后可以修复。

.. design:: 对照目标目录和当前输出集合
   :id: dsn-build-output-sync
   :status: approved
   :implements: interpretation-build-output-sync, dsn-author-projection

   编译和诊断成功后，按当前脚本、界面、资源、提审文件和配置确定目标，先核对路径边界。清理失效文件及空目录，保留有效文件的元数据及 Maker 工程管理文件。写入前比较目标内容，普通构建与恢复绑定后的构建共用同一流程。

.. implementation:: 构建输出同步
   :id: impl-build-output-sync
   :status: active
   :implements: dsn-build-output-sync

   BuildCommand 汇集编译结果，StaticResources 同步目标树，MakerConfiguration 初始化和构建按内容写入。

.. verification:: 目标集合与文件修改时间
   :id: verification-build-output-sync
   :status: active
   :implements: impl-build-output-sync

   删除服务端脚本和页面后重建，验证脚本、页面和对应元数据清理。验证同内容不写、同长度变化能修复、编译失败不清理、工程管理文件保留。

.. source:: 可配置的资源裁剪、图片压缩与构建体积报告
   :id: req-asset-build-source
   :status: approved
   :implements: feat-maker-toolchain-1

   资源构建由 maker-ts 统一提供，禁止向游戏工作区下发或要求新增资源配置脚本。按 Maker 官方引用策略和文件格式裁剪未引用资源，允许手动登记额外保留项。开启有损压缩后可替换图片格式（包括 PNG 转 WebP），支持默认质量与逐文件调整。构建报告说明包体体积变化。

   游戏模板为配置文件提供 JSON Schema，减少 AI 填错字段和取值的情况。工程持久保存全局图片策略和逐文件覆盖。TS、TSX 可以引用 SVG、WebP 原图。明确区分引擎能直接加载的用途和需要转换的用途，对后者在编译期自动转换。路径映射保持简单，发生冲突时报告错误。通过测试模拟实际加载并核对最终产物。

.. interpretation:: 区分作者资源和实际交付文件
   :id: interpretation-asset-build
   :status: active
   :implements: req-asset-build-source, req-static-tables-source, req-support-files-source

   模板中的项目、设置、多语言、资源组和资源处理配置均关联随包交付的 Schema。编辑器提供字段和取值提示，检查与构建按同一约束报告错误。默认关闭裁剪和有损压缩。纹理所需的格式转换独立于压缩，转换增大体积也要使用目标格式。保留完整的作者资源和类型索引。游戏根目录的提审文件随发布配置保留原图，与运行时资源分开。引用与额外保留项均覆盖间接依赖，转换后的文件名与加载路径一致。报告区分裁剪和图片转换各自的字节变化，说明统计范围。

.. design:: 根据静态引用生成资源输出清单
   :id: dsn-asset-build
   :status: approved
   :implements: interpretation-asset-build, dsn-author-projection, design-static-oop

   资源组沿用 Maker 的 .project/resources.json。其 schema 不提供转码选项。将 maker-ts 的资源选项放在 .project/assets.json，复用现有 Zod 校验和 --assets 构建参数。由 Zod 按输入类型生成 assets.schema.json，随其他配置 Schema 发布。模板通过 $schema 引用它。检查、构建、内存验收读取同一工程策略，逐文件覆盖全局值。

   Svg 控件使用原始矢量文档。Texture2D 和纹理属性使用 SVG、WebP 时默认转 PNG。同一 SVG 的两种用途各自引用对应文件。复用 Sharp 的 SVG 栅格化和图片编码，保持目录与主文件名，仅替换扩展名。复用 OutputPaths 检查冲突。规划后编码不得改变目标路径，格式不适用或转换失败时报错。仅同格式压缩比较体积。

   两项优化独立开启。提审原图保存在 assets/submission/，配置从 .project/ 相对引用。以 TS、TSX 的静态资源引用和手动保留模式为根，遍历结构化文件、图集和配套文件，交给 Maker 资源组构建。保留依赖文件内部使用的路径。仅对保留的图片编码，按源内容和编码参数复用结果。转换路径参与冲突检查、Lua 和 UI JSON 生成、页面导回与旧产物清理。按实际写入大小报告本次优化前后差额。

.. implementation:: 构建配置和资源处理
   :id: impl-asset-build
   :status: active
   :implements: dsn-asset-build

   AssetConfig 校验工程选项，build:maker 从文件配置声明生成 JSON Schema。StaticResources 收集纹理引用和原图用途，AssetBuild 规划并编码，BuildCommand 在发射 Lua 和 UI JSON 前完成转换。StaticResources 按白名单复制提审文件。无头验收从内存统计脚本和资源字节数，排除源码映射和元数据。原生图形预览与上一次通过预览的同一项目比较。发布包体以发布清单为准。

.. verification:: 资源构建配置与产物一致性
   :id: verification-asset-build
   :status: active
   :implements: impl-asset-build

   node:test 核对模板配置的 Schema 引用、资源配置 Schema 与实际校验定义的一致性、提审原图和配置引用的一致性，核对构建选项诊断、越界脚本拒绝、传递引用、资源保留清单、编码格式与质量、路径改写与导回、增量清理和字节统计。

   核对全局与逐文件配置、SVG 双重用途、WebP 转 PNG 增大体积、无效输入与同名冲突。用 Maker Runtime 读取纹理，断言加载结果和尺寸，核对矢量文档直接加载。

.. source:: 类型化语言继承体系与实现类门禁
   :id: req-typed-i18n
   :status: approved
   :implements: feat-maker-toolchain-1

   maker-ts 提供通用语言基类和具体语言抽象类。用户继承对应语言的抽象类，实现该语言的标准文本翻译和其他资源的翻译映射。游戏代码与翻译表共享类型约束。

   同一 TS 游戏工作区内，每种语言至多有一个具体实现类。即使翻译内容互补，门禁也必须拒绝同一语言的第二个具体实现类。翻译数据可以分文件维护，由该语言唯一的具体实现类汇总，汇总时拒绝重复键。

.. interpretation:: 由语言抽象类确定身份，由用户实现翻译
   :id: interpretation-typed-i18n
   :status: active
   :implements: req-typed-i18n

   通用基类定义文本和资源映射的共同约束。具体语言抽象类绑定唯一语言码，用户实现类只提供该语言的数据。所有语言共享游戏的原文和默认资源定义。TS 和 TSX 按同一组键引用文本和资源，切换语言无需在业务代码中逐处判断。

   门禁在整个 TS 游戏工作区内按语言码检查具体实现类的唯一性。只使用 Maker 自动翻译和原生资源变体的语言可以没有具体实现类。分文件维护的翻译数据由同一个类汇总，按语言、分组和业务键检查重复定义。

.. design:: 通用语言基类、具体语言抽象类与游戏实现类
   :id: dsn-typed-i18n
   :status: proposed
   :implements: interpretation-typed-i18n, dsn-author-projection, design-build-artifact-agents

   通过 satisfies LanguageSource 保留原文中的占位符字面量和资源类型。完整预设下无需类型断言，本地化文件使用 TypeQuery 表达 typeof source。

   **三层公开契约**

   1. maker-ts 提供抽象基类 ``Language<Code, S>``。Code 表示语言码，S 表示游戏共享的原文和默认资源。基类声明只读的 ``text`` 与 ``resources``，分别由 ``TextTranslations<S>`` 和 ``ResourceTranslations<S>`` 约束。
   2. maker-ts 按 ``.project/i18n.json`` 的 ``target_langs`` 生成具体语言抽象类声明。例如 ``abstract class Language_en<S> extends Language<'en', S>`` 将英文固定为 ``en``。沿用工程声明生成流程和静态成员标识符编码，类名只用于引用，语言码取自基类的字面量类型。
   3. 游戏作者继承对应的具体语言抽象类，填写该语言的文本和资源映射。各语言共享 ``src/i18n.ts`` 导出的 ``source``，其中 ``text`` 的值是原文字面量，``resources`` 的值是 ``maker/assets`` 静态成员。源语言由 ``source_lang`` 指定，直接使用原文和默认资源。

   推荐 ESLint 配置对 ``src/i18n.ts`` 和 ``src/i18n/`` 的静态数据声明允许导出的常量对象及字面量推断。使用 TypeScript 解析测试和配置脚本。游戏工作区保留自己的 ESLint 配置。

   .. code-block:: typescript

      // src/i18n.ts
      import type { LanguageSource } from 'maker'
      import { assets } from 'maker/assets'

      export const source = {
        text: { start: '开始', level: '第 {0} 关' },
        resources: { title: assets.ui.title$png, voice: assets.audio.intro$ogg },
      } satisfies LanguageSource

   .. code-block:: typescript

      // src/i18n/English.ts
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
          title: assets.ui.english$png,
          voice: assets.audio.welcome$ogg,
        }
      }

   两组映射均允许只填写有差异的项，空组用 ``{}`` 表示。文本只接受已声明文本键和字符串译文，资源只接受已声明资源键和对应类型的静态资源。保留具体键名和文件类型。目标语言可沿用标准 Maker 自动翻译和已有资源变体，无需为此创建空实现类。

   **消费方式**

   游戏从 ``maker`` 使用 ``I18n.text('start')``、``I18n.text('level', 3)`` 和 ``I18n.resource('title')``。工程声明从 S 推导键、位置参数元组和默认资源的具体 Asset 类型。静态 TSX 属性支持无参文本及资源引用，带运行时参数的文本在 TS 更新界面时求值。类型化语言声明和翻译表只供构建使用。源码重命名或删除条目时，同时定位实现类和调用点的失效引用。

.. design:: 每种语言至多一个具体实现类
   :id: dsn-i18n-implementation-gate
   :status: approved
   :implements: interpretation-typed-i18n, dsn-typed-i18n

   采用单一实现类方案。允许将大表拆为多个 TS 数据文件，由该语言唯一的具体实现类汇总。即使两个类的键完全不相交，同一语言的第二个具体实现类也触发门禁。

   * 复用 TypeScript Program 和类型检查器遍历游戏源码中的类声明，沿继承关系解析到 maker-ts 提供的具体语言抽象类。直接绕过该层、改绑语言码或使用与共享定义不一致的契约均报错。抽象类不占用实现名额。按声明身份去重，别名导入和重复导出只计一次。未被游戏入口导入的实现类同样受检。
   * 按语言码汇总具体类，包含间接继承得到的具体子类。发现重复时列出语言码、类名及各声明的文件和行列，阻止构建。检查在写入译文和资源前完成，不执行用户代码。
   * 汇总数据文件时，在对象展开覆盖发生前按语言、分组、业务键检查重复定义，值相同也报出双方位置。不同语言可使用相同键。同一语言下不同键最终指向同一原文或同一变体路径时，分别执行文本与资源的产物冲突规则。

.. design:: 标准 Maker 文本翻译与译文归属
   :id: dsn-i18n-text
   :status: proposed
   :implements: dsn-i18n-implementation-gate

   依据标准工程 ``engine-docs/recipes/i18n-translation.md``、``skills/i18n-edit/SKILL.md`` 和 ``urhox-libs/Engine/i18n.lua``。Maker 以原文查重，负责提取、生成翻译键、合并待翻译项和运行时查表。maker-ts 只补足 TS 键、参数检查与标准输入的生成。业务键仅供 TS 引用，构建将示例的 ``level`` 输出为 ``"第 {0} 关": "Level {0}"``。脚本调用交给官方 ``_tr`` 处理，静态界面写入原文供 Maker 提取。无需手写 ``t_xxx`` 或维护另一套运行时字典。

   * ``{0}``、``{1}`` 等从零起按编号绑定位置参数，重复编号复用实参，译文可调整顺序。按原文推导所需参数个数，每项接受字符串或数字。检查编号及出现次数，缺参、多参、错号或漏译占位符均定位到对应表达式。原文中的 ``{name}``、``%d``、``%s`` 等保留原有格式化语义，分别核对命名标记与顺序格式符，避免把它们当成 ``_tr`` 的位置参数。
   * 本地 Maker Runtime 在资源目录寻找 ``i18n.json`` 与 ``i18n/{lang}.json``。启用类型化翻译时，内存验收和磁盘构建共享同一组运行资源，按原文查表。配置包含源语言和支持语言，源语言表保留原文，目标语言表采用本次合并的完整内容。关闭时不生成这些运行资源。运行时验收须断言实际显示文本及替换后的参数值。
   * 按官方 ``translations_dir`` 相对 ``.project/`` 解析目录，默认写入工程根目录 ``i18n/{lang}.json``。同一语言下相同原文的相同译文合并，不同译文报告双方位置。保留原文空白和转义语义。未指定译文交给 Maker 的自动翻译和项目配置处理。
   * 与现有表逐项合并。保留语言实现类未接管的条目。已有非空译文与首次生成值不同，或上次由语言实现类写入的值又被外部改动且与本次不一致时，报告语言、原文、表路径和语言实现类位置，写入前停止。沿用增量构建清单记录实际新增或更新的条目及上次写入值。撤销映射时仅移除仍与上次写入值一致的自有条目。已有同值条目不因首次匹配而转移归属。``{lang}.pending.json``、``registry.json`` 及提取缓存由 Maker 管理。

.. design:: 资源映射到 Maker 语言变体
   :id: dsn-i18n-resources
   :status: proposed
   :implements: dsn-i18n-implementation-gate, dsn-asset-build

   依据标准工程 ``engine-docs/recipes/i18n-resource.md``。原生引擎按默认路径和语言标签选择同目录变体。已有标准命名直接复用。语言实现类可选取其他目录、其他文件名的已登记资源，复用静态资源表、资源裁剪和产物路径检查，将选择结果写成标准变体。

   * 示例中 ``assets/ui/english.png`` 对应 ``built-assets/ui/title@en.png``，``assets/audio/welcome.ogg`` 对应 ``built-assets/audio/intro@en.ogg``。字体同理。游戏始终引用默认资源，默认文件必须存在。缺少显式映射时保留原生变体。缺少变体时由 Maker 使用默认资源。语言切换、审核和画质等标签优先级沿用引擎。
   * 复用 ``Asset`` 与路径字面量检查引用。按构建转换后的默认资源主名、语言码和扩展名确定变体路径，核对资源种类与实际格式。图片不能映射到音频，也不能只改扩展名伪装格式。多个来源占用同一变体路径时，同一来源复用，不同来源按既有产物冲突规则报错。
   * 裁剪时从保留的默认资源追踪原生变体、语言实现类选中的资源和传递依赖。仅用作变体的文件只需输出变体路径，另有独立引用时保留其原路径。资源转换、元数据、增量清理及体积统计使用同一产物清单，保留作者原始文件。

.. design:: 类型化翻译的检查、构建与验收
   :id: dsn-i18n-acceptance
   :status: proposed
   :implements: dsn-i18n-text, dsn-i18n-resources

   ``check:types``、``check``、``build`` 共用当次工程声明和映射分析，均执行实现类门禁。检查仅在内存中进行。构建在所有冲突检查通过后写入。``enabled: false`` 时保留源语言显示、位置参数替换和默认资源，跳过译文与映射变体生成，保留既有翻译表。沿用项目配置和现有命令。

   * 用 ``node:test`` 验证英文和日文各一个实现类通过，英文只有自动翻译时通过。验证英文出现两个具体类时，无论内容相同、互补或冲突均失败，诊断同时定位两处声明。覆盖未导入的类、间接继承、绕过语言抽象类、重复导出和抽象中间类。核对单类汇总多个数据文件时互补条目通过、重复键失败，失败时保留原产物。
   * 用 ``node:test`` 核对示例的类型推导、TS 与 TSX 产物、原文改名、语言增删、占位符重排和错误参数。覆盖部分翻译、相同原文冲突、已有人工译文、外部修改、映射删除、重复构建及失败前后文件一致性。
   * 核对图片、配音和字体在裁剪及图片转换后的路径、默认文件保留、原生变体复用、错误类型、目标冲突、源文件删除与失效产物清理。
   * 在 Maker Runtime 以源语言和目标语言核对同一界面的文本、参数值与实际加载的资源。示例应分别显示“第 3 关”和“Level 3”，英文加载对应标题图和配音。再核对无变体资源、语言切换后重新加载及关闭多语言的结果。

.. source:: 独立的 i18n 和 TSX 编译职责
   :id: req-i18n-tsx-plugins
   :status: approved
   :implements: feat-maker-toolchain-1

   使用独立 TSTL 插件承载 i18n 继承类型的翻译。TSX 编译单独抽象，经过 TSTL 的部分也使用专门插件。

.. interpretation:: 分离语言类型、页面和通用 Lua 转译
   :id: interpretation-i18n-tsx-plugins
   :status: active
   :implements: req-i18n-tsx-plugins

   语言继承关系和实现类门禁在同一 TypeScript Program 上分析。语言与页面各自处理所属的声明、引用和调用，其余节点交给后续访问器。页面内容沿用 TSX 到 .ui.json 的单向编译，页面引用和脚本 UI 调用通过 TSTL 翻译。

.. design:: 在现有编译管线注册两个独立 TSTL 插件
   :id: dsn-i18n-tsx-plugins
   :status: approved
   :implements: interpretation-i18n-tsx-plugins, dsn-i18n-implementation-gate, design-standard-tstl, dsn-tsx-ui-json-lossless

   TypeScriptToLuaCompiler 使用 TSTL 的 Plugin 和 visitors 注册 I18nPlugin 与 UiTsxPlugin。检查和翻译共用一次工程分析。I18nPlugin 解析语言继承关系，检查实现类唯一性，去除仅用于翻译的数据和导入，把文本与资源调用转换为 Lua 表达式。LanguageCatalog 提供原文、语言表和资源映射。UiTsxCompiler 从 TypeScript AST 直接生成 UI JSON。UiTsxPlugin 处理脚本引用页面、UI 库绑定、客户端组件注册、事件类型和 LoadJSON。普通模块、资源和游戏入口继续由 LuaProject 处理。

   同一用例验证页面导入、语言调用、原文与资源引用、混合业务模块、无重复 Lua 页面以及非目标调用的传递。在 Maker Runtime 中通过原生 i18n.SetLanguage 切换语言并重新加载页面，保留支持语言清单并核对实际文本。

.. implementation:: 类型化语言声明、翻译表与资源变体构建
   :id: impl-typed-i18n
   :status: active
   :implements: dsn-typed-i18n, dsn-i18n-implementation-gate, dsn-i18n-text, dsn-i18n-resources, dsn-i18n-tsx-plugins

   MakerConfiguration 使用现有配置与 schema。StaticResources 生成对应工程的声明。I18nPlugin 复用 TypeScript 类型检查器解析继承并检查唯一性。LanguageCatalog 提供静态数据，UiTsxPlugin 与 UiTsxCompiler 分别处理脚本对页面的引用和页面内容。TranslationTable 合并标准译文并记录写入归属，AssetBuild 处理语言变体。普通检查在内存中完成，构建统一写入。

.. verification:: 类型化语言与唯一实现回归
   :id: verification-typed-i18n
   :status: active
   :implements: impl-typed-i18n, dsn-i18n-acceptance

   test/i18n.test.ts 通过 BuildCommand.validation 读取现有游戏工程与正式产物，检查语言绑定、未引用类与重复实现、分文件汇总、参数与键、TS 和 TSX 输出、译文合并和资源变体。WebEngine 使用 Maker Runtime 执行编译结果，分别断言关闭多语言、启用源语言和启用目标语言时的实际文本和参数值。核对运行资源与合并后的翻译表内容一致。

.. source:: 以同一作者工程的实际行为确认全流程
   :id: req-author-flow-source
   :status: approved
   :implements: feat-maker-toolchain-1

   全流程的 TS 表达能力须用实际测试确认。验收从作者源码持续追踪到运行结果，保留失败路径与复现条件。统一追踪 TypeScript 到 Lua 的单向编译、UI、Maker 初始化、预览、开发、验证要求，默认测试须实际运行 Maker 并提供统一验收索引。

.. interpretation:: 以交付给作者的入口执行验收
   :id: interpretation-author-flow
   :status: active
   :implements: req-author-flow-source, req-cli-dev-1, req-cli-preview-1, req-cli-verify-1, req-author-types-source, req-static-tables-source, req-support-files-source, req-tsx-ui-json-lossless-source, req-typescript-lua-runtime-contract-1

   只提供 TS、TSX 和数据资源，不预置任何玩法脚本。在同一新工程中检查类型、构建、在内存中验证往返、再构建并运行原产物。验证器不得代写启动、加载页面或绑定业务。删除资源、改错参数和节点引用应能暴露错误。此前分散的需求和验收通过 Need 关系汇入同一默认验收矩阵。 验收按文件来源判断，目录名、同名 TS 或类型声明都不能证明 Lua 来自编译。

.. design:: TS 作者入口与运行证据
   :id: dsn-author-flow
   :status: approved
   :implements: interpretation-author-flow, req-cli-preview-1, req-cli-verify-1, req-cli-dev-1, dsn-author-projection, dsn-author-types

   将模板 Game.start 映射到 Maker Start。通过 maker/ui 声明实际 UrhoX UI 库，编译到官方模块。check:types、check 和 build 共享同一工程分析，每次调用用同一 TypeScript Program 检查 API、页面和资源，生成 Lua 和 UI。check 追加工程规则，build 写入产物。导入共用资源及页面信息。反向转换按已有资源清单恢复静态引用。运行时测试只提供官方依赖和配置，执行原始 main.lua，要求运行报告和业务结果同时成功。测试递归核对工作区内的 Lua 路径和内容。首次构建前，ESLint 与编译器使用同一份内存资源和界面声明。首次构建的脚本、资源和项目配置按相对路径保存在内存中，同一工程恢复原始 TSX 并重建后逐文件比较。游戏脚本必须与 TS 重新编译的输出一致，平台库必须与 Maker 官方输入逐文件一致。

.. implementation:: 作者工程与运行时对接
   :id: impl-author-flow
   :status: active
   :implements: dsn-author-flow

   编译器导出生命周期入口并映射 UI 库。生成项目在检查前刷新支持文件。UI 往返测试在内存中恢复资源引用。转译器拒绝缺少 TypeScript 实现来源的独立 Lua 输出。

.. verification:: 同工程正反例与无头运行
   :id: verification-author-flow
   :status: active
   :implements: impl-author-flow

   在新生成工程运行工作区 CLI。比较内存往返前后的布局及资源引用，并核对原地重建的全部文件路径和内容，检查错误输入被拒绝。以 Maker Runtime 的分阶段结果及 TS 业务断言核对运行行为。所有模拟工作区共用独立 Lua 断言，覆盖未引用脚本、产物目录额外脚本和同名产物替换。

.. source:: 包管理工具
   :id: req-pnpm
   :status: approved
   :implements: feat-maker-toolchain-1

   maker-ts 工具仓库使用 pnpm。面向游戏开发者的示例和远端工作区指引使用 npm。

.. source:: 移除 pnpm 旁路
   :id: req-pnpm-only
   :status: approved
   :implements: feat-maker-toolchain-1

   工具仓库的维护命令统一由 pnpm 调用。

.. source:: 应用模板时建立可用的 Node 环境
   :id: req-template-node
   :status: approved
   :implements: feat-maker-toolchain-1

   应用游戏模板时，根据实际项目生成 npm 锁文件并安装开发依赖。模板保留固定的项目配置，maker-ts 版本及共用依赖版本从工具自身的包配置取得。程序化生成游戏和 Node 的 TypeScript 配置，按用途区分仓库与交付工程所需的配置。

.. interpretation:: 区分工具仓库和游戏工作区的包管理
   :id: interpretation-pnpm
   :status: active
   :implements: req-pnpm, req-pnpm-only, req-template-node

   工具仓库继续使用 pnpm。生成的 TS 游戏工作区使用 npm 安装依赖、运行测试和检查需求图，远端只需 Node.js 自带的 npm。游戏源码只加载游戏 SDK，工具脚本与测试还需要 Node 类型。新建、迁移和再次初始化都以最终清单为准，已有工程保留用户选择。克隆后使用 ``npm ci --include=dev`` 还原。

.. design:: 按工作区交付依赖锁
   :id: dsn-pnpm
   :status: approved
   :implements: interpretation-pnpm

   工具仓库通过 devEngines.packageManager 固定 pnpm 版本，CI 使用 pnpm-lock.yaml 冻结安装。游戏与 Node 配置共享严格检查选项，分别指定目标版本、类型和输入范围。迁移保留已有类型，游戏配置补齐 maker-ts，Node 配置和小游戏测试使用 node 与 maker-ts。模板固定脚本与依赖名单，从根清单读取 Node 约束、当前版本和共用依赖版本。init 写入或合并清单后运行 npm install --include=dev，由 npm 更新目标工程的 package-lock.json 和 node_modules。克隆后使用 npm ci --include=dev，云端和本地通过 npm ls --include=dev maker-ts --depth=0 核对安装版本，模板指南、技能和示例使用 npm test、npm run。

   根包不设安装生命周期脚本。四个示例游戏的脚手架和 npm 依赖只由显式 ``pnpm run games:prepare`` 准备。直接运行源码中的 Maker 功能前使用 ``pnpm run build:maker`` 生成内置库。

.. implementation:: 交付游戏工程的 npm 锁文件
   :id: impl-pnpm
   :status: approved
   :implements: dsn-pnpm

   ProjectScaffolder 生成 package.json、tsconfig.json 和 tsconfig.node.json，子目录通过 extends 使用 Node 配置。模板源码在工具仓库使用 templates/tsconfig.json。InitCommand 统一调用 npm 生成项目锁文件。AuthorProject 将它作为工程配置。

.. verification:: 独立项目安装与检查
   :id: verification-pnpm
   :status: approved
   :implements: impl-pnpm, dsn-pnpm, req-pnpm, req-template-node

   test/sdk.test.ts 核对两份工程清单、npm 分层命令、依赖锁和协作指南。在独立游戏工程执行 npm ci --include=dev、npm test、需求图命令和 npm run 检查与构建。

CLI 错误保留完整调用栈
----------------------

.. source:: 错误报告必须带全调用栈
   :id: req-cli-error-stack
   :status: approved
   :implements: feat-maker-toolchain-1

   CLI 与工作区命令捕获并报告错误时，必须输出完整调用栈。禁止只打印 ``error.message`` 而丢弃栈。包装后再抛出的错误必须保留 ``cause``。

.. interpretation:: 捕获错误的对外报告保留栈与 cause
   :id: interpretation-cli-error-stack
   :status: active
   :implements: req-cli-error-stack

   命令入口、Maker 命令和工作流在向标准错误或任务结果报告捕获错误时，输出该错误及其 cause 链上的完整调用栈。内部包装异常时把原错误写入 cause。

.. design:: 统一错误文本带栈
   :id: dsn-cli-error-stack
   :status: approved
   :implements: interpretation-cli-error-stack

   npm 发行包随附 CLI 入口和分块的源码映射，启动时启用 Node 源码映射支持。发行包资源位置与版本由工具模块的 URL 和内置清单确定，调用者的启动脚本与工作目录不参与定位。Node 通过 package.json 的 imports 定位包清单和模板忽略文件，Bun 独立程序使用内嵌资源路径。esbuild 直接编译源码。

   ``MakerOutput.errorText`` 输出 Error 的 stack，并沿 cause 链继续输出。``src/bootstrap/main.ts`` 的失败出口、Maker 命令和工作流报告捕获错误时调用它。架构测试扫描 catch 子句：报告错误却只取 message、包装时丢掉 cause、且未重抛原错误的写法失败。

.. implementation:: 错误文本与失败出口输出完整栈
   :id: impl-cli-error-stack
   :status: active
   :implements: dsn-cli-error-stack

   ``src/application/maker/output.ts`` 的 ``MakerOutput.errorText`` 提供错误文本。CLI 失败出口、Maker 命令、运行时与开发监视使用该文本。StyleInspection 在 ESLint 执行抛错时把完整栈与 cause 写入诊断。配置解析等包装异常补上 cause。src/maintenance/package-npm.ts 交付源码映射，src/bootstrap/npm-cli.ts 启用 Node 源码映射。

.. verification:: 架构测试禁止吞掉调用栈
   :id: verification-cli-error-stack
   :status: active
   :implements: impl-cli-error-stack, dsn-cli-error-stack, req-cli-error-stack

   ``test/architecture.test.ts`` 扫描 ``src/`` 的 catch 子句，并核对 ``MakerOutput.errorText`` 含栈帧与 cause。test/check.test.ts 验证带原因链的 ESLint 配置异常保留失败退出码、可解析 JSON、堆栈及 cause。
