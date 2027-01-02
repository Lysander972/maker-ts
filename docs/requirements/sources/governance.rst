治理工具迁移
============

需求记录
--------

.. source:: 官方配置入口与用户工程自主权
   :id: req-official-configuration
   :status: approved

   已有官方入口、原生支持、通用规范和明确的标准配置文件位置时，工具直接使用该机制。禁止以私有字段、加载器、开关或其他旁路替代。ESLint 通过用户工程自己的 eslint.config.* 与官方执行入口配置和运行。

   工具仓库对自身开发启用全部规则。用户工程的模板只提供可修改的推荐起点。用户自行决定规则、选项、严重程度、插件和白名单，也可关闭或删除推荐配置、命令及依赖。工具遵循用户选择，禁止强迫用户接受工具仓库自检策略，禁止另行恢复或执行用户已经关闭或删除的推荐检查。

   init 必须程序化生成游戏工程的 ESLint 配置。仅在 JSDoc 中引用的类型也算已使用。上游预设已整合的规则由模板直接继承，移除多余的运行依赖和重复设置。测试要验证实际生成的配置内容和诊断行为。

.. interpretation:: 用户配置通过标准工具生效
   :id: interpretation-official-configuration
   :status: active
   :implements: req-official-configuration, req-static-oop

   首次初始化没有 ESLint 配置的工程时，生成可编辑的 eslint.config.ts。游戏 TS 与 TSX 使用同一套未使用检查，JSDoc 中的 @throws 类型和普通代码引用都计入使用，同一条导入中的其他未使用名称仍需报告。模板保留游戏特有的配置，仓库自检和脚手架专用工具由开发依赖提供。

   游戏模板提供 eslint.config.ts 和 eslint 命令。Maker 选用的 ESLint 阶段调用 ESLint 官方 API，由 ESLint 自行发现和加载工程配置，执行规则合并、严重程度、文件范围和忽略设置。首次生成的游戏配置默认启用 static-oop-for-aot 完整预设，后续检查遵循项目自己的配置。

.. design:: ESLint 原生配置发现与推荐模板
   :id: design-official-configuration
   :status: active
   :implements: interpretation-official-configuration, interpretation-static-oop

   GameConfiguration 按规则选项和源码范围生成 ESLint flat config，ProjectScaffolder 与 tsconfig 一同交付。直接继承 staticOop 预设默认启用的 jsdoc/no-undefined-types、jsdoc/require-throws-type 和 @typescript-eslint/no-unused-vars。TypeScript 的 noUnusedLocals 和 noUnusedParameters 独立于 ESLint。游戏模板、四个示例和 Node 的 tsconfig 都不启用这两项，游戏源码由 ESLint 统一检查未使用声明。

   StyleInspection 使用 ESLint.findConfigFile 与 ESLint.lintText。生成配置通过解析器的 project 指向游戏 tsconfig.json。工程检查通过 typescript-eslint 的 parserOptions.programs 复用同一份 TypeScript Program，检查规则与严重程度由工程配置决定。工程 eslint.config.ts 直接导入 static-oop-for-aot 和 Native Method 插件，通过标准 flat config 声明推荐配置及 SDK 整包白名单。删除 package.json 中的 maker 静态规则配置协议和对应解析、插件加载代码。首次应用时保留已有的 eslint.config.*，无配置时交付可编辑的推荐文件。再次初始化 TS 工作区时保持用户修改或删除的结果。游戏提交钩子复用项目检查选择。ESLint 警告保留在报告中，退出码遵循 ESLint 对警告和错误的区分。

.. implementation:: 工程检查遵循官方 ESLint 配置
   :id: impl-official-configuration
   :status: active
   :implements: design-official-configuration

   GameConfiguration 生成 eslint.config.ts，显式选择完整预设并声明游戏所需的语法和 SDK 白名单，InitCommand 首次写入推荐配置，npm run check:eslint 运行工程的 ESLint。Maker 选用的 ESLint 阶段使用官方 API 读取项目的配置并保留 ESLint 严重程度。

.. source:: 首次提出的迁移要求
   :id: req-governance-migration-source
   :status: approved

   #. 将 Toolkit 治理工具主体迁移到独立工作区。
   #. 按当前场景迁移 AGENTS 中适用的协作约定。
   #. 需求审计作为显式治理工具运行，不作为提交门禁。

.. source:: 对需求记录方式与治理工具的纠正
   :id: req-governance-trace-source
   :status: approved

   #. 从 npm 引入 `@lilysandros/requirements-trace`，统一维护需求图和架构检查，删除重复实现。
   #. 需求追踪和架构文档的根目录均可配置，默认分别放在 docs 的子目录，避免与平台保留目录冲突。maker-ts 和游戏模板统一采用这套默认布局。工具仓库和游戏模板同步使用提供该能力的发行版。
   #. 关闭强制审计和 BDD，保留显式构建与检查。
   #. 建立从需求记录、解读到设计、实现和验证的可追踪关系。
   #. TS 和 TSX 源码用多行 JSDoc 标注需求锚点。同一对象的全部标签写在一个注释块中，每个标签独占一行。
   #. 需求记录写持续有效的需求和原则，用中性表达保留目标、范围、条件、约束和验收语义，不逐字照录会话原话、情绪或催办。

.. source:: 通过 ESLint 声明静态 OOP 检查
   :id: req-static-oop
   :status: approved

   静态 OOP 检查使用现成规则包，通过 ESLint 声明式配置接入。项目不另写同类检查或并行执行入口。移除 @typescript-eslint/no-extraneous-class，包括上游规则包预设、工具自检和游戏模板。

   静态风格包应禁止字段声明上的确定赋值断言，防止未初始化字段以非空类型泄漏。无法直接使用 @throws 的位置应推断并传递受检异常，包括匿名函数和回调，确保上游处理或声明逸出的异常。

   上述要求覆盖类的实例成员和静态成员，也覆盖只能写签名的位置。接口、抽象方法和重写链上的受检异常契约保持连续：签名给出可逸出范围，实现和重写不得扩大该范围，调用方按静态签名上的契约处理。全部可声明位置统一使用官方 JSDoc ``@throws {异常类}``，不使用方法装饰器。异常基类由 static-oop-for-aot 自包含提供。Option、Dict 和 Result 由同一库提供。异常类必须来自当前文件作用域中的普通导入或本地声明。``jsdoc/no-undefined-types`` 校验该类型已定义，并把该引用标为对应导入或声明的使用。``jsdoc/require-throws-type`` 要求 ``@throws`` 带类型。禁止在 JSDoc 里再写 ``import()`` 或 ``@import``。

   静态检查保留接收者、异常契约、实例布局和稠密数组等独立约束。游戏模板默认启用 static-oop-for-aot 的全部规则，包括封闭世界和反射限制，防止 AI 引入未经允许的接口、动态能力探测和缺乏依据的回退逻辑。

   只读函数成员跨函数传递后仍须保持只读。实例方法默认保留接收者，显式声明 ``this: void`` 或绑定后允许独立调用。集合传参、展开、遍历时须保留被调用元素的受检异常。数组长度以实际控制流和闭包执行时机为准。

   泛型和接口形参须保留方法、接收者及布局约束。批量写入经绑定和参数展开也受检查。集合操作只在执行回调时传播受检异常，按更新后的元素判定。检查循环、switch 和长度运算造成的数组空洞。

   迭代使用新组合验证批量写入、回调集合返回值、键覆盖和数组空洞，消除漏检与误拒。

   对跨文件传递、延迟调用、原地修改和短路遍历继续按实际执行语义验证，保持同一语法子集。

   对已发现的差异迭代修复并通过独立组合继续探测，覆盖集合携带的写入函数、遍历期间的更新、闭包读取时机与函数引用身份。

   集合操作组合后的受检异常与数组写入应符合各条可达路径的执行结果，合法和违规程序都要核对。

   回调经过解构、默认参数和函数返回后，仍按实际执行的函数检查受检异常。

   对互斥条件、短路求值、跨模块引用和集合间的连续操作进行组合探测，保留已知失败的输入与合法对照。

   在独立的 static-oop-for-aot 规则包中限制破坏静态编译、增加运行时查询的反射特性。工具仓库、游戏模板和四个小游戏的直接依赖统一使用 npm 发行版 0.18.0，清单与锁文件保持一致。统一使用主线检查契约，丢弃旧的可配置 Option 来源和异常根类，不为此维护另一套规则。规则检查遇到没有声明节点的隐式构造器时继续完成。规则执行异常退出时保留完整调用栈与原因链。

   按新增规则消除箭头函数捕获可变绑定的问题。移除无依据的默认值，确需保留的默认值逐处说明理由。

   static-oop-for-aot 支持逐条开关。工具仓库自检开启全部规则。游戏模板提供标准 ESLint flat config 推荐起点，使用者通过 ESLint 官方配置调整规则、选项、白名单及插件。检查读取工程自己的配置。风格包分层并在开发时自举，与 requirements-trace 互相使用对方的 npm 发行版作为开发依赖，共同检查架构与代码风格。maker-ts 与 Toolkit 开发时均使用这两个包。游戏模板另从 npm 直接引入 Native Method 插件，并将整个 Maker SDK 纳入库白名单，不逐项枚举 SDK 模块或成员；模板同时声明其他必要库的白名单。工具仓库声明实际使用的外部库白名单。

.. source:: 纠正面向对象风格与结构诊断
   :id: req-oop-diagnostics
   :status: approved

   纠正显式缺值比较的误报。构造器参数属性不作为名义屏障；检查须识别这类写法，并提醒实例状态必须写成成员，不支持参数属性语法糖。``super()`` 与 ``new`` 解析到隐式构造器时，检查须识别该构造器并继续完成。

   逐项消除诊断。其他项目也会普遍遇到的误报应修正检查规则。其余问题清理冗余，对已核实且相互独立的实现说明不重复的依据。

.. source:: 自有适配代码收敛与 Maker MCP 上游边界
   :id: req-maker-upstream-check-boundary
   :status: approved

   自有 Maker MCP 适配代码属于工具仓库，启用完整自检规则并修正实现。Maker MCP 作为上游依赖使用，不为通过自检而旁路重写整个上游包。

需求解读
--------

.. interpretation:: 在自有适配层完成规则收敛
   :id: interpretation-maker-upstream-check-boundary
   :status: active
   :implements: req-maker-upstream-check-boundary

   Maker 适配代码使用本仓库的完整检查配置。规则适配在本库声明、调用和构建入口内完成，上游 Maker MCP 保持普通依赖的加载方式。

.. interpretation:: 建立 Maker 工程检查与需求追踪
   :id: interpretation-governance-migration
   :status: active
   :implements: req-governance-migration-source, req-governance-trace-source

   Maker 在本仓库维护工程检查与工作区协作约定。需求记录保留持续有效的目标、范围、条件、约束和验收语义，并追踪到解读、架构/设计、实现和行为验证。审计可以作为治理工具显式运行，但不作为提交门禁。

.. interpretation:: 统一需求基线与检查入口
   :id: interpretation-trace-baseline
   :status: active
   :implements: req-governance-trace-source

   工具仓库与生成的 TS 游戏工作区各自以 docs/requirements/ 中的 Need 为唯一需求基线，复用同一个 npm 包解析和检查。需求记录写需求和原则：用中性、分层表达保留持续有效的目标、范围、条件、约束和验收语义，合并重复要求。不逐字照录会话原话，不把情绪表达、催办或临时操作指令写入需求正文。解读、设计、实现和测试分别使用带稳定 ID 的 Need，并使用图关系和源码锚点连接。需求图检查可独立执行，不得作为提交门禁。

   maker-ts 工作区与 TS 游戏工作区的实现和测试采用相同的标注方式。单个标签也使用多行 JSDoc。追加锚点时复用对象已有的 JSDoc，保留说明和其他标签。

   TapTap Maker 保留仓库根目录的 tools 入口。工具仓库和游戏模板都在 docs 下分开管理需求与架构，目录迁移后原有构建和检查命令继续可用。

.. interpretation:: 统一静态 OOP 诊断来源
   :id: interpretation-static-oop
   :status: active
   :implements: req-static-oop

   工具和游戏工作区共享规则实现。移除规则时同步清理上游预设及公开规则名，并核对其他预设是否重新启用该规则。工具仓库对 `src/` 自检开启完整预设，游戏逻辑、TSX 页面和本地化源码默认启用完整预设，保留各自的导出契约。每处空值回退都要说明依据。游戏工程通过自身 ESLint 配置调整规则。Node 执行入口文件与其余实现文件使用同一份完整预设；入口调用具名类静态方法。工具仓库的 check 脚本与提交检查均运行 ESLint 和 Prettier。两个治理包使用当前构建自检，跨仓库依赖使用 npm 发行版。检查服务、CLI 和测试沿用 ESLint 的规则名、位置和消息。采用规则包固定的 Option 和受检异常声明，源码使用受规则检查的真实声明，避免只更新依赖和测试。

   maker-ts 的运行依赖和游戏模板的开发依赖均固定为 0.18.0。游戏项目中的 CLI 与游戏源码使用同一份规则包。模板以库级白名单覆盖完整 SDK，新增 SDK 模块和成员自动沿用该声明；static-oop-for-aot 与 Node.js 类型所需的库也整体登记。游戏模板不再依赖 @bloodyowl/boxed 和 @lilysandros/checked-exceptions。

   字段声明中的 ``field!: T`` 会跳过初始化检查，实例字段、静态字段和自动访问器都应拒绝这种写法。创建或保存函数时不执行函数体。调用时，未被局部捕获的受检异常沿调用链传递，直至调用者捕获、所属声明上的 JSDoc ``@throws``，或到达必须处理的执行入口。

   受检异常声明统一写在官方 JSDoc ``@throws {异常类}``，方法装饰器不参与异常契约。实例方法、静态方法、接口方法、抽象方法、构造器、访问器和重载签名使用同一声明。重载签名复用实现上的声明。未写该标签时，接口方法和抽象方法不逸出受检异常，构造器和访问器仍按执行位置推断。``jsdoc/require-throws-type`` 要求标签带类型。``jsdoc/no-undefined-types`` 要求类型能在当前文件解析，并把该引用计入导入和本地声明的使用。JSDoc 内禁止 ``import()`` 与 ``@import``。CheckedException 由 static-oop-for-aot 定义。Option、Dict 和 Result 从 static-oop-for-aot 导入。

   不允许经只读视图、嵌套容器或批量写入替换方法、向类实例追加未声明字段或丢失方法依赖的接收者。重写方法和接口实现不得扩大基类、抽象方法或接口签名已给出的受检异常范围。调用接口或抽象方法时，按该签名的契约传递异常。集合取出的回调仍传递异常。保留普通数据字段赋值、显式绑定、合法重写和列表追加。

   接口形参即使丢失构造来源也不能将只读函数成员转为可写成员。按实例方法的声明约束接收者，避免基类实现未使用 this 而派生实现依赖 this 时发生误判。保存回调和执行回调分别分析。分支互不污染，合流后检查任一可达路径上的空洞。

   泛型沿约束比较成员权限。只读接口可由实例方法实现，提取时须保留接收者或有独立调用的明确契约。已知独立函数值仍可直接使用。集合存入、复制与覆盖只影响以后的调用，遍历使用调用点可达的元素。循环检查重复执行，switch 合并可达分支。

   方法经容器或返回值传递后仍保持身份，显式提供的接收者须满足所属方法要求。按调用时可达的集合内容判断异常。稠密写入和安全收缩应保留，产生空洞的写入应定位到实际操作。

   写法是否允许由静态契约决定。允许的动态分派与能否优化为直接调用分开判定。函数类型标注不改变标准库操作的身份，同名用户方法按各自声明处理。集合副本与原集合独立；局部闭包、参数转交、工厂返回、循环更新和互斥分支按实际执行路径判定。

   批量写入经形参、字段及可变别名仍受约束。集合操作的返回值和对源集合的修改同时生效。取出回调和调用回调分开判断。已覆盖或已由条件排除的键不应继续传播旧异常。常量运算和复制所得数组同样适用稠密写入限制。

   跨模块对象传参、解构和闭包转发应追踪到实际批量写入。仅存储闭包和未进入的分支不产生写入。原地操作返回的引用共享长度和元素，独立副本互不影响。短路遍历按方向和停止条件检查实际访问的元素。

   闭包访问的外部集合取调用时的状态，提前取出的函数保留取值时的身份。每次 bind 产生独立函数，同一结果的别名指向同一函数。数组遍历方法按开始时的长度和访问时的元素执行，for...of 按迭代时的长度执行。Map 解构保留键和值的关联。

   只有可达路径上执行的调用产生受检异常。嵌套集合操作按求值次序分别更新源与目标；循环下一次读取本次更新后的内容、长度和下标。对照写入函数经模块导出与重新命名后的身份。

   基类和方法分派应能在编译时确定。禁止暴露或修改类原型、动态选择基类、运行时装饰类或成员和改写 instanceof；保留正常继承、重写、访问器、集合迭代和类型判断。

.. interpretation:: 区分实例身份、值判断与结构探测
   :id: interpretation-oop-diagnostics
   :status: active
   :implements: req-oop-diagnostics

   名义屏障只承认写出的私有实例字段或私有构造器。构造器参数属性即使带 private，也不算已写出的实例成员；检查识别该语法糖，并提醒必须写成成员。隐式构造器没有独立声明节点时，仍按所属类识别该构造调用。与 undefined 比较只能判定当前值，无法判定属性是否存在。动态取键、属性存在性探测和反射仍受约束。游戏的可变状态归属相应对象，配置、节点与资源保留可检查的类型。

   同一段源码与自身错位匹配时，重叠部分不能算作两份独立实现。按不同字段名逐项读取数据时，不能仅因读取形式相同就要求提取公共实现。外部 JSON 和云回调的数据在读取时收窄，玩法代码按具名字段或集合访问。

架构与设计
------------

.. design:: 直接加载 Maker MCP 原生模块产物
   :id: design-maker-upstream-check-boundary
   :status: approved
   :implements: interpretation-maker-upstream-check-boundary

   CodebaseConfiguration 删除针对 Maker 适配代码的局部预设排除。构建脚本沿用上游 ESM 格式输出 src/infrastructure/maker/maker.bundle，模板只交付上游许可文件，static-oop-for-aot 使用正常外部依赖。makerLibrary 通过 Node 原生加载器直接读取模块导出，移除整个上游包的工厂包装和治理运行时注入。

.. design:: 需求图与源码锚点
   :id: design-governance-trace
   :status: approved
   :implements: interpretation-governance-migration, interpretation-trace-baseline

   仓库根目录可用 ``requirements-trace.toml`` 分别设置 ``requirements`` 与 ``architecture``，路径相对仓库根。默认使用 ``docs/requirements`` 和 ``docs/architecture``。工作区、暂存区和历史提交各自从同一份快照读取配置与文档。

   `docs/requirements/` 是唯一需求存放位置，`@lilysandros/requirements-trace` 解析 reStructuredText Need、验证 ID 与链接并生成关系图。Need ID 使用小写字母开头的小写字母、数字和连字符，在 `docs/requirements/ubproject.toml` 配置。解读 Need 通过 implements 指向需求记录，设计 Need 指向解读，设计与实现及行为测试通过 Need ID 和源码锚点相互关联。需求记录允许在不改变有效语义的前提下归纳表达，后续纠正通过更新需求记录及关系落实，历史由 Git diff 保留。工程检查以 Maker 的入口和目录为准。

   在对应声明或语句前的多行 JSDoc 中，使用 ``@need implementation: ID`` 关联实现，使用 ``@need verification: ID`` 关联验证。验收矩阵读取同一块中的每条验证标签，按测试文件核对 ID 集合。

.. design:: 审计运行边界
   :id: design-audit-boundary
   :status: approved
   :implements: interpretation-governance-migration, interpretation-trace-baseline

   需求图构建与结构检查由显式命令运行，关闭审计与 BDD 后仍检查 ID 和关系目标。提交钩子直接检查当前工作区，不调用需求审计或需求图构建作为提交条件。

.. design:: 通过 ESLint 预设检查实现文件
   :id: design-static-oop
   :status: approved
   :implements: interpretation-static-oop, interpretation-game-native-method-policy-1

   开发检查使用同一份 ESLint 配置。static-oop-for-aot 不再注册 @typescript-eslint/no-extraneous-class。工具仓库关闭 strictTypeChecked 引入的该规则，游戏模板直接沿用上游预设。游戏工程从自身安装的 npm 依赖加载 Native Method 规则，Maker CLI 保留运行时直接加载的包。仓库自检使用的 eslint-plugin-sonarjs、ts-api-utils、@types/esquery 和用于开发与模板的 jscpd、typescript-eslint 放入开发依赖。游戏清单继续声明独立命令所需的 jscpd 和预设所需的 typescript-eslint。风格包分开预设、ESLint 接入和 TypeScript 语义分析，以 LikeC4 模型核对依赖方向。

   static-oop/no-mutable-arrow-capture 要求创建箭头函数前各路径均已初始化捕获的绑定，后续不再改写。遍历中的状态通过明确参数、返回值或稳定引用维护。

   static-oop/no-type-assertion 通过字段的 definite 标记识别确定赋值断言。static-oop/checked-exceptions 按实际调用、构造、属性读写和回调执行位置汇总异常。普通函数和对象字面量方法使用推断结果。类方法、接口方法、抽象方法、构造器、访问器和重载签名读取同一份官方 JSDoc ``@throws {异常类}``。缺失声明和冗余声明共用同一组逸出异常。未声明时接口方法和抽象方法为空契约。预设启用 eslint-plugin-jsdoc 的 ``jsdoc/require-throws-type`` 与 ``jsdoc/no-undefined-types``。后者把 JSDoc 类型引用标为已使用。仓库通过 ESLint 的未使用声明规则检查导入、局部声明及参数，JSDoc 类型引用由同一检查识别。TypeScript 按工程的原有编译选项返回诊断。

   使用 TypeScript Program 的声明身份关联签名与实现。优先按具体值解析调用目标。调用接口或抽象方法时使用该签名的契约。实现和重写对照基类、抽象方法和所实现接口的契约，禁止扩大。静态字段和静态块在定义类时检查，实例初始化随 new 和 super 传递。函数值作为标签模板或 JSX 组件执行时也检查对应实现。

   函数值经过普通字段赋值、变量重赋值或解构改名时，应追踪实际调用的值。对同一顺序执行路径上的覆盖赋值使用新值，对可能经过的分支合并候选值。构造器保存的回调按接收实例解析。

   在独立包的静态分派判定中跟踪成员类型、常量别名与 Object.assign 的实际参数。按标准库声明识别反射和动态函数构造。检查尖括号和局部确定赋值断言、any 值的使用、可确定的负数或跳跃下标与长度扩张。比较基类、抽象方法、接口和派生实现上的异常声明，追踪元组取值和数组遍历调用。

   静态分派检查沿类型成员比较函数的写权限并检查实例方法提取。受检异常分析随形参传递集合元素，按下标、展开和遍历解析调用。稠密数组检查分别计算各分支可达长度，跟踪本地闭包调用、尾部弹出和长度复合赋值。

   通过 TypeChecker 解析类型参数约束和标准库调用，恢复 Object.assign 的绑定参数和展开元组。集合异常按使用位置解析条件值、切片及存储操作，区分调用元素的遍历和仅保存函数的容器方法。数组长度按循环迭代和 switch 的分支出口计算。

   递归比较可观察的类型参数、调用及构造签名，按类型对终止递归。将标准库调用和元组的实际参数统一解析。按更新顺序分析集合元素与数组长度。用独立生成的执行结果核对异常与数组空洞，静态分派同时核对 ESLint 和编译器共用入口。

   在独立包文档中列明语法、类型前提、接受及拒绝示例与对应规则。按符号解析标准库别名和不可变条件。先按路径执行可见的集合写入，再按使用位置合并结果。条件相同、取反或提前返回时排除不可达写入。

   分支长度不同时，负偏移以所在路径的数组末尾为基准。切片和拼接后的下标相对于新数组，空分支仍参与后续追加与缺值判断。

   数组解构按解构时的内容取值，剩余元素形成独立数组。缺项或传入 undefined 时才执行对应的默认初始化器。返回函数时排除不可达返回值。

   对使用批量写入函数的调用点绑定实参，再按接收者和写入键检查。共享数组编辑区间，按编辑前的元素计算返回值，按编辑后的元素分析后续调用。按查询键和执行顺序处理 Map 更新；长度分析保留可确定的拷贝长度和算术表达式结果。

   共享标准库数组接收者的身份解析，区分原地方法和复制方法。对可确定的谓词结果按元素顺序判断是否继续。沿跨文件声明绑定对象属性、解构和闭包捕获的参数，按调用位置检查。

   跨作用域读取以调用位置重放可达写入，区分声明身份与绑定后函数的身份。按迭代顺序将本次写入应用于下一次读取；集合内的批量写入按实际调用时的参数和目标检查。

   用稳定条件和分支局部已知值约束调用与数组编辑。展开操作按实际取出元素数量和位置分析，分别跟踪原数组、返回数组与目标数组。按静态可知的循环范围处理跨次更新。

   长度敏感的读取和复制在各路径上计算区间、结果长度及元素位置。对后续可能改变长度顺序的操作保留分支条件。

   局部解构与参数解构按路径绑定对应位置和剩余元素。返回值分析复用调用时的条件与实参，分开处理默认表达式求值和调用已保存函数。

   CodebaseConfiguration 通过 static-oop-for-aot 的 staticOop 预设共享工程的 TypeScript Program 和边界标签。工具仓库自检显式传入 rules=all，实现文件包括 `src/`。StyleInspection 用 ESLint 原生配置发现选择检查工程根目录的 flat config，嵌套的模板配置只在该模板作为检查工程时生效。Node 执行入口文件与其余实现文件使用同一份完整预设；入口调用具名类静态方法。Node 加载 TypeScript 源码入口时使用官方 `--import tsx`，入口静态导入具名类。`src/maintenance/test.ts` 在 tsx 已注册后配置编译缓存。入口文件通过 staticOop 官方 `topLevelExceptions` 允许顶层调用具名类静态方法。游戏模板在 eslint.config.ts 中提供推荐预设，使用者直接编辑 ESLint 配置。冗余可空字段检查识别 static-oop-for-aot 提供的 Option。SDK 返回契约异常继承 static-oop-for-aot 的 UncheckedException。受检异常以同一包的 CheckedException 为根类，使用官方 JSDoc ``@throws {异常类}`` 声明。编译异常继承 CheckedException，受检初始化使用工厂方法。普通 Error 不产生受检异常诊断。按 req-sdk-option-boundary 排除 SDK 第一层生成物和 tsc 输出的公开声明的静态 OOP 和 strictTypeChecked 预设检查，保留基础 ESLint 规则和 TypeScript 编译检查。手写第二层 src/sdk/facade/ 整目录排除静态 OOP 规则，保留基础 ESLint 规则、strictTypeChecked 与 TypeScript 编译检查。生成器继续启用完整预设。公开导出的类型约束由 SDK 架构测试核对。认知复杂度由同一份 ESLint 配置中的 sonarjs/cognitive-complexity 检查，阈值为 15。测试与脚本也检查空值兜底。TSX 页面和可编辑配置文件按各自的导出契约配置。

   GameConfiguration 在游戏模板与四个示例的源码配置中使用 staticOop 的 rules: 'all'。本地化常量使用 satisfies 校验类型，按语法白名单允许 typeof source 的类型查询，保留常量导出约束。通过 ESLint 核对 TS、TSX 和本地化源码的生效规则，并验证未登记的库接口、反射和无理由回退触发对应诊断。直接编译不追加分派诊断。工具仓库通过 pnpm-lock.yaml 锁定规则包，新建游戏由 npm 在 package-lock.json 锁定同一版本。游戏可独立更新或移除规则包开发依赖。验收检查安装后的实际解析路径，防止 CLI 使用嵌套旧版。两端核对实际生效的规则集合，验证受检异常、冗余声明和可空字段的诊断。完整预设同时检查封闭世界白名单、布尔运算的操作数和可空读取的收敛。可空检查按联合类型的成员和泛型约束区分缺值来源。含 null 的读取用 Option.fromNullable，仅含 undefined 的读取用 Option.fromUndefined。0.10.2 的语法白名单允许默认导出，资源配置和 TSX 页面继续按各自的导出契约检查。游戏模板在 eslint.config.ts 的 staticOop 配置中按整包登记 maker 和 maker-ts，覆盖整个 SDK 及新增模块，不逐项枚举模块或成员。同时按整包登记 static-oop-for-aot 及 Node.js 声明。为已验证的 Lua 标准库调用 math.floor 登记 lua-types 的 math 和 floor 声明。对该包从 @bloodyowl/boxed 重导出的 Option 和 Dict，仅列出实际使用的成员。源码检查将该配置交给上游预设。工具仓库在自身 ESLint 配置中登记 Node.js、TypeScriptToLua 及实际使用的 npm 库。Option、Dict、Result 从 static-oop-for-aot 导入。

.. design:: 实例成员识别与游戏对象边界
   :id: design-oop-diagnostics
   :status: approved
   :implements: interpretation-oop-diagnostics

   static-oop/nominal-class 检查写出的私有实例字段或私有构造器。构造器参数属性单独报告，提示实例状态必须写成成员，不把该语法糖计为名义屏障。调用签名没有声明节点时，按 ``new`` 或 ``super`` 解析到的类识别隐式构造器。规则执行抛错时，诊断保留完整调用栈与 cause。static-oop/no-reflection 检查缺值比较、in、typeof 成员能力探测、反射及计算键。用结构规则正反例和游戏行为验证这些边界。

   带来源说明的外部输入方法可接收 unknown 参数。资源组在入口用 schema 校验后转换为具名集合。外部输入标签不放行 Object.entries、动态下标或其他反射操作。

实现与验证
----------

.. implementation:: Maker 治理检查器承载迁移后的通用规则
   :id: impl-governance-checker
   :status: approved
   :implements: design-governance-trace, design-oop-diagnostics, design-static-oop, design-maker-upstream-check-boundary

   推荐风格检查在项目的标准 ESLint、Prettier 与 jscpd 配置中声明，见 req-check-stages。游戏模板通过 ESLint 配置引用已安装的 Native Method 插件和静态 OOP 预设。项目可按规则调整严重程度或删除配置。Maker 常规检查保留类型、入口和编译契约诊断。

   CodebaseConfiguration 用 files 和 ignores 划分实现和 TSX 页面，分别启用完整预设。工具仓库实现文件包括 `src/`。Node ESM、独立引导程序和上游 Maker 接口必须保留的调用形式按文件和具体规则说明原因。普通工具实现、用户工程不继承入口例外。StyleInspection 对工具仓库检查加载 ESLint 在仓库根目录发现的 flat config。共享规则使用的插件注册范围覆盖脚本与测试。箭头函数已显式标注参数和返回类型时，保留函数上的类型，移除变量或字段上重复的签名。TypeScriptToLuaCompiler 在生成产物前复用 StaticDispatch。脚手架测试检查两端的依赖和锁文件，诊断用例核对规则编号、位置和正常继承对照。

   独立包的 StaticOop、StaticOopPlugin 和 CheckedExceptionRules 承载字段检查与受检异常推断。包内 test/rules.test.mjs 验证字段断言与正常初始化、匿名函数与跨文件调用、回调保存与执行、捕获与重抛、初始化与访问器，以及未处理和冗余声明的诊断位置。

   包内编译用例验证官方 JSDoc ``@throws {异常类}`` 对各种类成员的适用性。调用用例区分静态和实例、签名和实现、成员引用和执行，并验证同名无关成员及已处理异常不产生额外诊断。继承、抽象和接口用例核对契约连续、实现不得扩大，以及按静态签名传递异常。外层导入只为该声明服务时仍视为已使用。缺少类型的 ``@throws`` 和未定义类型被 jsdoc 规则拒绝，JSDoc ``import()`` 被拒绝。

   包内回归用例核对构造器普通赋值和参数属性、别名解构、顺序覆盖与条件赋值后的异常传播。

   独立包使用同一组类型正确的反例与合法对照验证完整预设和静态分派判定，覆盖嵌套别名、间接批量写入、接收者、重写和集合异常、数组布局、动态类型与反射。

   回归同时覆盖跨函数的只读接口、派生类重写、多态接收者、回调集合传参与展开、forEach、分支合流与闭包调用前后的数组下标。

   增补泛型、接口提取、绑定与展开写入、集合回调更新、仅存储、重复弹出、switch 和长度乘法的正反例。

   规则包按容器、接收者、调用方式和集合操作组合生成严格类型检查通过的程序，记录可复现用例名并比较诊断位置。对照执行按输入区分回调是否被调用、数组是否存在空洞。

   独立包的语法子集样例在完整预设下逐项比较全部诊断的规则、行和列。合法样例期望零诊断，拒绝样例不允许错位、遗漏或重复。共享分派检查与编译器判定入口核对同一组方法写入。

   在同一批测试中交叉组合写入函数来源、写入键、数组编辑及取值方式、条件排除和覆盖次序。动态键至少执行相等和不相等两组输入。

   用双文件程序核对跨模块写入和合法对照。按数组操作、读写引用、前后遍历方向和布尔输入生成程序，比较实际回调调用及数组空洞与规则诊断。

   用固定种子和枚举组合交叉验证调用前后修改、短路和动态遍历、键值解构、绑定引用比较及写入函数存取。每轮保留可复现用例，复核全部诊断位置与合法对照。

   通过不同输入分别执行短路表达式、双集合转移、重复操作和跨文件调用，验证结果与 TypeScript 类型程序、ESLint 诊断及共享分派判断一致。

   分别执行长短分支及空数组分支，对照连续切片、反转、拼接、取尾和复制后写入的诊断。

   对照解构前后修改、不同位置缺项、显式传入 undefined、默认初始化器和工厂函数的多个返回位置。

   对照每次迭代中的增删、停止条件、循环退出位置和遍历后下标写入，同时核对引用相等、共享数组与独立副本。完整预设在 TS 和 TSX 下核对调用点列号，Maker 生成输入逐文件核对可运行样例和应拒绝的写入。

.. implementation:: 需求图显式构建入口
   :id: impl-requirements-trace
   :status: approved
   :implements: design-governance-trace, design-audit-boundary

   ``templates/game/AGENTS.md`` 和模板入口、测试示范源码锚点写法。``test/acceptance-matrix.test.ts`` 通过 TypeScript 读取 JSDoc 标签。

   需求图由 npm 依赖 `@lilysandros/requirements-trace` 构建与检查。`docs/requirements/ubproject.toml` 配置 Need 类型与 `workflow.audit = off`、`bdd = false`；`docs/requirements/index.rst` 装配需求图。工具仓库和游戏模板 `package.json` 的 `requirements:build` 与 `requirements:audit` 调用 `requirements-trace`，不接入 `.githooks/`。工具仓库和 ProjectScaffolder 生成的游戏工作区均使用 `docs/architecture/`。

.. verification:: 从实现和验证回溯到需求记录
   :id: test-governance-trace
   :status: planned
   :implements: req-governance-migration-source, req-governance-trace-source, interpretation-governance-migration, interpretation-trace-baseline, design-governance-trace, design-audit-boundary, impl-governance-checker, impl-requirements-trace

   显式构建需求图并执行结构检查，确认需求记录语义完整，所有 Need ID 唯一，关系目标有效，并且实现与行为验证能够沿图关系回溯至需求记录。

   工具仓库和新生成的游戏应从 `docs/requirements/` 加载需求，在 `docs/architecture/` 包含模型，通过架构检查且不跟踪根目录 `tools/`。核对工具与游戏模板锁定同一发行版。

.. verification:: CLI 与检查服务返回相同的结构化诊断
   :id: verification-check-diagnostics
   :status: approved
   :implements: interpretation-governance-migration, design-governance-trace, design-oop-diagnostics, impl-governance-checker, impl-official-configuration

   test/sdk.test.ts 验证初始无 ESLint 配置时 init 写出的内容。确认模板没有重复登记上游默认规则，独立核对 TS、TSX 和多语言文件的完整预设与严重程度，验证封闭世界、反射和无理由空值回退诊断，验证只在 @throws 中引用的类型、真正未使用的导入和未定义的异常类型。test/aot.ts 核对独立程序初始化写出的配置。

   `test/check.test.ts` 验证 CLI 与检查服务对文件、规则、行列、修复建议和退出状态给出一致结果。用联合类型收窄前后的 typeof 比较验证 0.9.0 只报告收窄后多余的比较。名义类用例核对构造器参数属性的提醒，以及仅含该语法糖的类仍缺少名义屏障。隐式构造器与指向隐式基类的 ``super()`` 不使检查中断。游戏检查逐条核对预设规则，并用原生绑定与纯 JavaScript 方法验证插件生效。

   用无返回值的 SDK 原生方法、同名本地方法和有返回值的方法核对 MK030。用工具仓库的 ESLint 配置检查重导出成员和未登记的库成员，确认白名单按成员生效。比较 Maker MCP 自有适配代码和工具实现的实际 ESLint 配置，确认两者启用相同的完整规则。核对工具、模板 TS 和 TSX 文件均不启用 @typescript-eslint/no-extraneous-class。

.. verification:: 提交钩子不运行需求审计
   :id: test-audit-not-commit-gate
   :status: approved
   :implements: interpretation-governance-migration, design-audit-boundary

   两个提交钩子直接在各自的工作区执行 `check`。根 `package.json` 的 `pnpm test` 和 CI 工作流不调用需求图构建或审计命令。

空值兜底检查
------------

.. source:: 加强空值兜底检查
   :id: req-fallback-source
   :status: approved

   fallback 必须显式登记。测试使用 TypeScript，禁止将实现或测试拆成 mjs 脚本绕过类型约束，检查与提交门禁必须拦截此类旁路。只有证实某处必须使用 .mjs 时，才将该文件列入白名单。

.. interpretation:: 受管实现与测试逐处登记空值兜底
   :id: interpretation-fallback
   :status: active
   :implements: req-fallback-source

   实现、测试、辅助模块与工程入口均使用 TypeScript 并接受类型检查，目录和文件名不产生豁免。static-oop/require-fallback-reason 检查空值兜底。每个 ``??``、``??=`` 或 ``getOr(...)`` 都需要所属函数声明、方法、构造器或访问器上的一条带理由的 ``@fallback``。空理由、错位登记和未登记的运算符均报告违规。嵌套函数不能借用外层登记。

   .mjs 例外须有可复现的技术依据，仅适用于已证实无法改用 TypeScript 的文件。

.. design:: 检查登记和工程源码语言
   :id: design-fallback
   :status: approved
   :implements: interpretation-fallback

   static-oop/require-fallback-reason 按所属函数核对每个 ``??``、``??=`` 和 ``getOr(...)`` 的登记。理由写明缺值条件和默认值的用途。MK058 在当前工程中拒绝 JavaScript 源文件，包括任意子目录中的 mjs、cjs、js、jsx。工具和生成工程对 Node 端测试与脚本执行严格类型检查，保持游戏编译范围独立。构建与检查直接使用已安装的 maker-ts。

   出现首个必要例外时，在 MK058 中按工程相对路径逐文件登记并注明依据。禁止按目录或通配符放行。例外仍接受 static-oop/require-fallback-reason 检查。

.. implementation:: 检查服务统一调度 static-oop/require-fallback-reason
   :id: impl-fallback
   :status: approved
   :implements: design-fallback

   TypeScriptProject 枚举脚本并检查类型，CheckService 报告语言违规，两个提交钩子复用相同的工程检查，StyleInspection 通过 ESLint 运行空值兜底检查。

.. verification:: 通过检查服务和 CLI 验证 static-oop/require-fallback-reason
   :id: verification-fallback
   :status: approved
   :implements: impl-fallback, design-fallback

   验证嵌套脚本、测试类型错误、未登记的 getOr 调用及空值运算符被拦截。对照可变捕获和赋值后的常量快照，检查诊断所属行。在混合工程中核对未登记运算符的文件和行列、登记次数及作用域，验证脚本文本中的示例不触发诊断，CLI 对违规返回退出码 1。

Maker 检查器命名与代码归属
--------------------------

.. source:: 清理旧项目名称及第三方归属说明
   :id: req-maker-naming-source
   :status: approved
   :implements: feat-maker-toolchain-1

   | 接着消除QuillKit和Toolkit痕迹 扯什么防御性的脑残"授权"啊?作者都是我自己!!! 授权个屁啊 我自己写的!!!!!!!

.. interpretation:: 作者自有代码由 Maker 工程直接维护
   :id: interpretation-maker-naming
   :status: active
   :implements: req-maker-naming-source

   清除旧项目的命名、路径、对照命令和误列的第三方代码说明。保留检查行为和测试覆盖。

.. design:: 统一项目诊断及本地回归
   :id: design-maker-naming
   :status: approved
   :implements: interpretation-maker-naming, design-governance-trace

   Maker 自有诊断使用 MK 编号或 maker 插件前缀，外部 ESLint 规则保留包提供的标识符。使用本地结构规则样本和含环依赖图验证检查行为。

.. implementation:: 统一检查服务和脚手架的规则命名
   :id: impl-maker-naming
   :status: approved
   :implements: design-maker-naming

   src/inspection 实现并注册规则。作者工作区的检查器按白名单使用同一份源码。

.. verification:: 本地样本、依赖图和生成项目验证
   :id: verification-maker-naming
   :status: approved
   :implements: impl-maker-naming, design-maker-naming

   test/check.test.ts 对照 107 组样本的诊断编号与数量，验证含环依赖图的最短路径。test/sdk.test.ts 核对两个提交钩子的命令和工程检查的诊断。

.. source:: 环境变量集中管理
   :id: req-environment-registry
   :status: approved

   环境变量必须集中注册和管理，禁止分散读取、修改或在各处拼装子进程环境。

.. interpretation:: 环境读写边界
   :id: interpretation-environment-registry
   :status: active
   :implements: req-environment-registry

   工具、测试和生成工程共享声明与用途。调用方按用途使用，新增变量在同一处登记。子进程配置不得修改父进程环境。

.. design:: 按用途提供环境配置
   :id: design-environment-registry
   :status: approved
   :implements: interpretation-environment-registry

   模板中的环境模块作为单一来源，随脚手架交付。工具通过 Node 的 package.json imports 引用同一模块，生成项目按相对路径加载本地副本。以具名方法读取 Windows 系统目录，构造静默初始化与独立测试的子进程环境。每次生成子进程环境都创建独立的只读快照，独立测试子进程不继承 Node 测试运行器上下文。tsx 的缓存开关在 Node 环境类型中显式声明。工程检查和提交钩子识别注册模块提供的具名方法，拒绝绕过注册入口。

.. implementation:: 共享注册模块与检查规则
   :id: impl-environment-registry
   :status: active
   :implements: design-environment-registry

   src/infrastructure/environment.ts 统一环境变量和子进程策略。maker-process/environment 定位未授权访问。

.. verification:: 环境隔离与旁路诊断
   :id: verification-environment-registry
   :status: active
   :implements: impl-environment-registry

   验证具名配置、父进程隔离、静默初始化和独立测试进程，检查 TS、TSX、脚本中的直接访问、解构、别名和子进程覆盖。

静态页面与支持文件的重复检测范围
------------------------------------

.. source:: 排除静态页面与支持文件
   :id: req-tsx-duplicate-exclusion-source
   :status: approved
   :implements: feat-maker-toolchain-1

   TSX 页面是静态 UI 布局。重复检查不得把 TSX 页面结构当成玩法或工具逻辑重复。模板工程和 maker-ts 本身都必须排除 TSX 文件，和 reference、import 等支持文件边界保持一致。

   支持文件本身不参与重复代码判定，消除声明、静态注册和资源表造成的误报。

.. interpretation:: 重复检查只比较可执行 TypeScript
   :id: interpretation-tsx-duplicate-exclusion
   :status: active
   :implements: req-tsx-duplicate-exclusion-source, req-support-files-source

   API 定义、TSX schema、静态注册信息和资源表按支持文件管理。生成和使用这些数据的工具、玩法代码仍参与重复检查。静态页面和支持文件继续接受原有类型、资源和契约检查。

.. design:: 按文件职责与声明结构确定扫描范围
   :id: design-tsx-duplicate-exclusion
   :status: approved
   :implements: interpretation-tsx-duplicate-exclusion, interpretation-oop-diagnostics

   工具仓库与 TS 游戏工作区共用支持文件边界。独立 jscpd 命令的扫描范围跳过支持目录中的声明、事实和索引。

   重复代码扫描由独立 jscpd 命令及项目配置决定。常规工程检查不内置重复代码或重复词表扫描。

.. implementation:: 统一重复检测范围
   :id: impl-tsx-duplicate-exclusion
   :status: active
   :implements: design-tsx-duplicate-exclusion

   独立重复代码检查配置由模板交付。

.. verification:: 验证 maker-ts 与模板检查器
   :id: verification-tsx-duplicate-exclusion
   :status: active
   :implements: impl-tsx-duplicate-exclusion, design-tsx-duplicate-exclusion

   test/check.test.ts 用 DuplicateKnowledge.scan 验证词表范围规则排除静态页面和支持文件，并验证删除 jscpd 后 check 不产生 jscpd 诊断。test/sdk.test.ts 验证模板独立 jscpd 命令的检测范围。

工具与游戏模板的独立重复检查
--------------------------------

.. source:: 工具和游戏模板提供同等的独立 jscpd 命令
   :id: req-game-jscpd-source
   :status: approved
   :implements: feat-maker-toolchain-1

   maker-ts 和游戏模板都提供可单独运行的 jscpd，使用同等配置，比官方默认值更宽松。初始化保留项目根目录的 .jscpd.json，check:duplicates 直接读取该文件。生成项目可以修改或删除 jscpd 配置、命令和依赖。工程检查、构建和提交不得强制运行 jscpd，也不得恢复用户已删除的配置。

.. interpretation:: 单独检查较长的重复片段
   :id: interpretation-game-jscpd
   :status: active
   :implements: req-game-jscpd-source

   maker-ts 工作区和 TS 游戏工作区可分别按需检查工具源码和玩法源码。两端使用相同的扫描规则，提高判定重复所需的最少行数和 token 数，减少短片段报告。jscpd 仅通过独立命令按需运行，check 及调用 check 的流程不内置重复代码扫描。

.. design:: 显式加载独立扫描配置
   :id: design-game-jscpd
   :status: approved
   :implements: interpretation-game-jscpd, interpretation-tsx-duplicate-exclusion

   模板直接依赖工具仓库锁定的 jscpd。工具仓库通过 pnpm run jscpd 扫描 src/，游戏通过 npm run check:duplicates 扫描 src/。工具使用 templates/game/.jscpd.json，游戏使用初始化交付的根目录 .jscpd.json。两者扫描 src/，排除 TSX、类型声明和 SDK 支持文件。最少行数从 5 提到 10，最少 token 数从 50 提到 100。结果输出到控制台。CheckService 不装配或调用 jscpd 扫描器，配置、脚本与依赖由项目自行维护。

.. implementation:: 脚手架交付独立检查命令与配置
   :id: impl-game-jscpd
   :status: active
   :implements: design-game-jscpd

   根目录 package.json 直接引用 templates/game/.jscpd.json。ProjectScaffolder 在新建工程时交付 .jscpd.json、npm 脚本、开发依赖、锁文件和 AGENTS.md 操作说明。移除 CheckService 的 CloneInspection 依赖和 CloneScanner 实现。

.. verification:: 验证独立检查的交付和检测范围
   :id: verification-game-jscpd
   :status: active
   :implements: impl-game-jscpd, design-game-jscpd

   test/sdk.test.ts 核对工具与生成项目的命令、依赖和共用配置。用重复的短片段和长片段对照默认扫描与模板扫描，验证后者只报告长片段并排除静态页面和声明文件。test/check.test.ts 验证项目删除 jscpd 配置、命令和依赖后，check 不产生 jscpd 诊断，类型诊断继续生效。

产品名称与公开展示
------------------

.. source:: 公开完整工具链与游戏示例
   :id: req-public-site
   :status: approved
   :implements: feat-maker-toolchain-1

   仓库用简短的名称表达 Maker 和 TypeScript 的关联。GitHub Pages 增加 roblox-ts 的同类开发案例。

   项目标志以 TS 字样为前景，背景采用渐变色和一颗十字星。提取 TapTap Maker 标志的视觉元素独立绘制，十字星可偏离中心。

   使用能体现游戏开发场景的统一名称。本地仓库只保留 `main` 分支。将 `public` 中的网站、文档、LGPL 许可证和其他公开内容整合到 `main`，与完整工具链源码和示例游戏一起维护，不发布 Release。页面用两个简短的代码片段对照 TypeScript 语言服务诊断和 Lua 实际行为，展示类型约束的必要性，优先用 Maker 本地运行截图佐证。

   公开文案保持简洁，去掉重复解释。README 和 Pages 介绍统一调度提供的 TS 开发环境，展示如何用 Source Map 还原调用栈中的源码位置。

   精简版 README 说明 TSTL 转译、生成注解和调用栈映射。说明需求追踪和架构检查、默认严格程度、可选设置及过度治理的时间成本。

   README、npm 文案和 GitHub Pages 只介绍正式编译行为，撤下实验优化报告、示例和性能对照。

   README 和 Pages 的合规说明标明上游 Maker CLI 依赖、来源、版本、版权和 MIT 许可。说明出于合规要求，maker-ts 并非完全自包含，运行游戏仍需官方 UrhoX 运行时，并给出安装命令。Pages 各页在页面最底部展示相同内容，随页面滚动。

   README、Pages 和 npm CLI 发行包还应随附核心依赖 TypeScriptToLua 的 MIT 许可原文。

   maker-ts 自有代码采用 LGPL-3.0-only 开源。公开仓库随附工程中全部上游许可证和第三方声明原文。

   GitHub Pages 提供夜间模式。工具行为变化时，核对公开页面与相关文档中的操作说明。

   高资源语言章节引用近期论文对照 TypeScript 与 Lua 的语法通过率和语义正确性，重点关注修改已有代码的场景。选择小模型配小案例或大模型配大规模工程任务，直接采用论文报告的结果。核对论文和模型的发布时间，撤下过时的模型评测数据。

   工具仓库仅保留 2048、贪吃蛇、方块消行、数独四个小游戏的源码。独立游戏的源码、素材和提交历史在游戏仓库维护。

   通过连贯的游戏场景逐步说明 TSX、TypeScript、面向对象和类型约束如何影响维护时的认知负担。使用跨语言工具比较等价的 TypeScript 和 Lua 代码，给出实测差异，并引用研究说明高资源语言的优势。设计与产品名一致的统一标志。

   页面先介绍工具用途和原理，再从简单的商店按钮案例展开。用点击前后截图、日志或计数器回答函数是否执行，追查布局拼写和绑定不一致，展示标准 UI JSON 与 TSX 的布局、语言服务诊断与静默失效的差异。说明 AI 修改代码可能引入不一致及玩家发现问题的风险。

   案例代码应提供理解调用和运行结果所需的上下文。通过更复杂的改动，比较 AI 直接编写的 TypeScript 和原生 Lua，验证自定义类型、类型推导与面向对象设计能否减少代码量和认知复杂度。不得用编译后的 Lua 替代手写 Lua 作为开发成本对照。

   正文依次讲述简单案例、复杂案例、使用 TypeScript 的好处和选用高资源语言的原因。最后以“更多的扩展”介绍编译输出 Maker Lua 工作区时的未引用资源裁剪和图片压缩，说明包体与运行时内存收益。导航区分章节层级与主题，页面一侧提供便于上下切换章节的索引。

.. interpretation:: 单仓库开源与可核对的示例
   :id: interpretation-public-site
   :status: active
   :implements: req-public-site

   网页、文档和示例与完整工具链源码使用同一分支，命令和许可说明随源码更新。页面通过具体玩法说明类型检查和转译如何用于不同游戏平台。

   性能数据标注基线版本、运行环境和测试负载，区分局部开销与整款游戏性能。README 保留简短说明和详细示例链接，完整演示由 Pages 承载。

   网站与 npm 用的公开 README 聚焦玩法、源码、操作和实测依据；维护者协作说明留在 `<!-- public:end -->` 之后。说明工具、游戏引擎和云服务各自的职责。仓库、网站和 npm 包标明自有代码许可，并区分各上游组件的许可范围。区分内置的 Maker CLI 与另行安装的 UrhoX 运行时，分别说明本地试玩和验收所需的引擎。

   按组件标注 Maker CLI、其第三方依赖、上游 Skills、UI 转换技能和 urhox-libs 的许可。库的许可与官方运行时的安装说明分开。

   首页和游戏案例页均可在夜间阅读。导航、代码与交互状态保持可辨，实机截图保留原色。文档区分内存验收和图形预览，说明各自的运行条件和结果位置。

   对照同一论文中相同模型、同类任务和相同指标的结果。区分语法检查、编译和功能测试，标明模型版本、发布时间、论文日期和任务规模。相对指标给出基准，读图近似值标明来源。

   TS 应在网页导航和标签页的小尺寸下可辨认。渐变和单颗十字星体现 Maker 的平台特色。

   `docs/`、四个小游戏源码与网站资源随 `main` 一并推送。GitHub Actions 在官方仓库通过 npm Trusted Publishing（OIDC） 运行 `pnpm run publish:npm --archive`；Bun AOT 二进制和 `_build/` 产物不提交。公开读者可直接理解相同错误在 UI JSON 和 TSX 中被发现的时机。工具名称覆盖工作区术语、命令入口、脚手架及项目说明。

   将控制流的认知复杂度、类型检查能发现的错误和人的实际理解成本分开描述。保留工具版本、行为对照、测量范围和文献适用条件。公开标志属于页面资源。

   比较相同游戏行为和相同错误发现目标下的作者源码，区分购买逻辑、配置检查与实际维护负担。复杂度和长度按相同范围统计，保留真实差异和未覆盖的业务错误。原生 Lua 仅作独立实验材料。

   用独立章节归纳前两个案例中的维护收益，并引出语言资源的影响。章节标题、导航和索引使用一致的顺序，读者可直接跳转或逐章阅读。

   末章从创作者替换素材的场景说明哪些文件进入构建输出，区分客户端项目资源大小、加载时的临时内存与解码后的纹理占用。

.. design:: maker-ts 开源仓库与 Pages
   :id: design-public-site
   :status: approved
   :implements: interpretation-public-site, dsn-asset-build, dsn-maker-workspace-commands, dsn-lua-source-map, design-case-run, design-text-overflow-lint, design-standard-tstl

   两页共用配色和页头开关。首次按系统偏好选择明暗，手动切换后在本站保存选择，打开另一页或刷新时在正文显示前应用。深蓝底配浅色文字，保留金色选中标记和红绿诊断色。

   README 公开区与各页页脚按组件链接 docs 下的许可和第三方声明原文，列出原生引擎与 Web 引擎安装命令。合规说明放在页脚导航之后，沿用正常文档流。

   文档给出模板的工作流开关和架构检查入口。

   官方仓库 `Lysander972/maker-ts` 的 `main` 保存全量源码。GitHub Pages 从该分支的 `/docs` 发布。根目录 LICENSE 收录 LGPL v3，docs/gpl-3.0.txt 收录其引用的 GPL v3 全文，仓库与 npm 包元数据声明 LGPL-3.0-only。README 和页面中的仓库文件及示例目录分别链接到 `blob/main` 和 `tree/main`。首页引用 roblox-ts 官网的熔岩伤害案例，区分 Roblox 的 Luau 和 TapTap Maker 的 Lua 与 UI JSON。

   产品名为 maker-ts，命令为 maker-ts。以同一购买回调的绑定名拼写错误对照 TypeScript 语言服务诊断和 Maker Lua 运行行为，用实际截图与运行结果展示修正前后的差异。

   从点击、回调计数到布局诊断，再展示商店对象、等价实现的指标及高资源语言的编辑实测。网页、标签页与 README 引用同一份 docs/maker-ts.svg。测试逐文件核对页面资源。用方块消行同一构建中的脚本和源码演示逐帧定位，保留引擎帧与原始位置。

   引用 Neupane 和 Sharma 2026 年 12 月预印本图 1 对照 Qwen3.5-9B 在相同 HumanEval 题目上的相对功能通过率，按图 2 说明公开代码量与生成表现的关系。用 Singhal 等人 2026 年 10 月论文表 12 说明 Nemotron 3.5 仓库语料规模。商店示例单独说明语法、事件绑定和玩法测试的分工。

   圆角方形底色从青绿过渡到蓝紫，左上方的四角星与下方白色 TS 字标分开。字母使用矢量轮廓，保持不同环境中的字形一致。

   四种购买方式共用库存。TypeScript 用自定义价格类型和映射类型约束价格、限购和提示，Lua 用原生表和加载时检查表达相同要求。用 Knots 分别测量交易方法、检查和完整模块。标准 UI JSON 和 TSX 各自编写，验证其布局和运行时事件引用一致。

   顶部导航分两行显示章节类别和主题。宽屏右侧固定索引跟随阅读位置，窄屏用底部导航，均可跳转相邻章节。布局排查归入简单案例，复杂度实测归入复杂案例，保留各自的页内链接。

   独立游戏案例页列出四个小游戏的源码与测试，测试核对清单与仓库路径一致。

   首页用截图、诊断和交易表格说明结果，正文解释原因，测量细节放在折叠区。游戏案例页直接给出玩法和源码入口。

   末章沿用商店背包案例，说明如何核对构建前后的资源体积。以静态资源报告解释裁剪和压缩的贡献，内存收益按加载条件说明。

.. implementation:: 公开文案提取与静态页面
   :id: impl-public-site
   :status: active
   :implements: design-public-site

   `src/maintenance/publication.ts` 提取 README 公开区并列出网站资源清单。docs/ 收录 Maker CLI 发行包的 LICENSE 和 THIRD_PARTY_NOTICES.md、TypeScriptToLua 的 LICENSE、模板上游 Skills 和 lua-ui-to-json 的 LICENSE，以及 urhox-libs 的 LICENSE。npm CLI 发行包包含 LICENSE、gpl-3.0.txt、Maker CLI 和 TypeScriptToLua 许可原文。docs/index.html 提供源码映射和双片段示例，docs/games.html 展示四个小游戏的源码入口。README 和页面链接到 CLI.md 的项目绑定说明。package.json 和 src/bootstrap/main.ts 定义命令入口。

   docs/theme.css 提供两页共用的配色、开关与合规说明样式，随源码发布。两页在页头加载前读取主题选择，开关状态与浏览器主题色同步更新。

   Publication.assets 与页面导航只收录正式功能资料。

.. verification:: 检查公开资料与片段诊断
   :id: verification-public-site
   :status: active
   :implements: impl-public-site

   test/publication.test.ts 核对公开文档边界、发行包版本、Maker CLI 与 TypeScriptToLua 许可原文、npm 文件清单、调用栈示例与页面诊断、网站资源清单、npm CI 工作流和源码树链接。
   核对本地分支列表及合并历史，确认 main 保留公开内容和提交记录。
   核对两页主题文件的引用、系统偏好、手动切换和跨页保留，以及验收命令与结果位置。
   检查 npm 文案保留治理说明和源码映射链接，排除实验性能宣传。
   核对 README 公开区与各页合规说明中的上游署名、全部许可和第三方声明链接、UrhoX 安装命令，检查各页说明位于页脚末尾且内容一致。核对自有代码许可标识、完整条款和第三方声明。
   对照购买结果和剩余余额，验证页面引用的复杂度数值、标志和公开文件列表。
   核对 README 和两个页面的标志引用，按标签页、页脚和导航栏尺寸渲染，检查十字星与 TS 字形。
   test/store-evolution.test.ts 验证新增购买方式的类型诊断、价格错误和交易状态。独立 Lua 实验在 Maker Runtime 中使用相同输入逐笔对照。核对页面所示计数、截图和诊断位置。
   解析发布页面，核对五章顺序、链接目标、长章节内的高亮、相邻章节跳转与首尾边界。核对 README 和网页不包含实验报告或优化宣传。核对末章的资源处理阶段、构建报告和内存说明。
   对照公开树逐文件核实四组游戏源文件，运行初始局面测试，检查案例页图像与公开入口。
   核对 roblox-ts 案例的来源及两种转译目标。
   test/publication.test.ts 核对研究章节的模型与论文日期、任务、相对基准、语言对应值和原图链接。按原文核对样本量与指标含义。
   通读公开 README、首页、游戏案例页和小游戏说明，核对公开文案、页内链接、源码与截图。

.. source:: 使用 Bun AOT 编译工具链
   :id: req-bun-aot
   :status: approved
   :implements: feat-maker-toolchain-1

   使用 Bun 的提前编译能力将当前工具链编译为二进制可执行文件。

.. interpretation:: 工具链可直接执行
   :id: interpretation-bun-aot
   :status: active
   :implements: req-bun-aot

   二进制执行现有 CLI 命令，游戏项目仍由 TypeScript 和 TSX 生成 Lua 与 UI JSON。

.. design:: 从统一入口编译本机程序
   :id: design-bun-aot
   :status: approved
   :implements: interpretation-bun-aot

   用 Bun 1.5 的 bun compile 将 src/bootstrap/main.ts 和导入的工具代码提前编译为机器码。构建产物存放在 _build 下，沿用 Main 分派和既有脚手架清单。

.. implementation:: maker-ts 二进制构建
   :id: impl-bun-aot
   :status: active
   :implements: design-bun-aot

   package.json 提供 build:aot，src/bootstrap/main.ts 共用源码入口。

.. verification:: 运行编译后的 CLI
   :id: verification-bun-aot
   :status: active
   :implements: impl-bun-aot

   test/aot.ts 通过 pnpm run test:aot 执行，核对参数错误、每个脚手架文件的内容、Lua 和 UI JSON 产物。

.. source:: 通过 CI 发布 CLI 到 npm
   :id: req-npm-publish
   :status: approved
   :implements: feat-maker-toolchain-1

   npm 发行包随附仓库 README 公开区。将 maker-ts 正式发布到 npm 官方仓库，云端从目标 TS 游戏工作区的开发依赖运行 CLI。官方仓库 `main` 推送后由 GitHub Actions 调用同一发布脚本；也可从本地手动派发该工作流。同一版本已发布时只查询 registry。提供 Windows、Linux 和 macOS 三种编译预设。引导文档和技能应适用于无全局安装权限的环境。Git 不提交 Bun 二进制或 npm 压缩包。升级时同步 SDK 生成器、游戏模板的 CLI 和静态规则包，自动发布不得依赖交互验证或长期凭据。上传前确认发布身份可用，认证问题应能定位，修复后沿用原版本和归档。

   发布要能跨运行恢复。npm 接受上传后，即使版本延迟公开、查询暂时失败或执行器更换，同一版本也只核验发布结果。发布流程不得把短暂的不可见当成上传失败，也不得把尚未核验的版本报告为已公开。

.. interpretation:: 分发已编译的统一入口
   :id: interpretation-npm-publish
   :status: active
   :implements: req-npm-publish, req-cloud-workflow, req-release-only-ci

   npm 用户在包页面和下载的压缩包中都能读到仓库公开的安装说明、使用示例与许可信息。三个平台共用工作区内的 maker-ts 命令，安装时按平台选择程序。保留单独打包入口。发布相关变更触发 CI 完成构建、打包、身份验证、上传和查询。普通源码提交不触发发布。同一版本已公开或已获得 npm 成功回执时，仅核对状态。模板锁定本次 CLI 和同一版本的静态 OOP 规则包，验证从两个入口解析到同一份规则。发布结果以官方 registry 可查询并可下载安装为准。查询帮助、版本与编译时按命令加载依赖，游戏检查避免重复格式化随包交付的原样 SDK 快照。

   上传回执与公开版本是两个不同的证据。收到回执就结束上传，独立核对公开版本的包名、版本和归档完整性。重跑失败作业和新触发的同版本运行都要读取已保存的回执。认证失败、回执损坏和内容不匹配应直接报告。

.. design:: 三平台入口与工作区命令
   :id: design-npm-publish
   :status: approved
   :implements: interpretation-npm-publish, design-bun-aot, design-public-site

   两个发布作业均使用 ``pnpm install --frozen-lockfile`` 安装工具依赖。版本查重后，只有构建新归档时才生成 Maker 内置库。上传只读取已保存的归档，缺失时直接失败。发行包交付游戏模板，排除 ``test/games/`` 下的示例工程。

   打包清单从工程依赖中选取发行所需的运行依赖。注册表响应和本地上传回执按实际使用的字段校验，保留包名、版本和完整性比对。npm 命令显式指定打包或发布目录，避免上传时继承工具仓库的 pnpm 限制。CLI 脚本按命令动态加载工具入口，受静态子集治理的工具源码使用静态模块导入。生成的 SDK 环境模块在声明块顶部集中导入所用类型。发行包位置与版本由 src/workspace/MakerPackage.ts 的 Node ESM 入口提供，模板和 SDK 以包根目录解析。游戏规则插件在工程 eslint.config.ts 中通过标准 ESM 导入已安装的发行包。原样 SDK 文件保留 TypeScript 检查，按字节比对随包源文件后复用工具仓库的风格检查，新增及变更文件走完整检查。

   本机独立程序使用 Bun AOT。npm 发行包使用 esbuild 编译压缩工具代码，复用 Node 运行时和对应平台的原生依赖，避免整包超过官方上传限制。一个 maker-ts 包包含三个编译入口，按系统和 CPU 分派，模板和 SDK 共用一份。空目录通过 npx 一次性运行初始化，初始化时自动在游戏根目录安装开发依赖，已有锁文件的云端工作区用 npm ci --include=dev 还原。用 npm run 调用项目命令。打包复用 README 公开区提取逻辑，将相对图标地址转换为 GitHub Pages 地址，写入包根目录。官方主分支以 npm 环境的 OIDC 身份直接发布。先查询官方 registry，已发布则跳过。上传成功后保存回执并核对公开压缩包的完整性。构建作业保存归档，发布作业使用同一归档。通过锁定版本的 npm 在 dry-run 中确认 OIDC 交换成功，缺少成功记录或交换失败时停止并报告绑定信息。修复绑定后仅重跑失败作业。

   npm publish 受理成功时 registry 仍可能返回 404。GitHub 托管执行器的本地文件不跨作业保存。复用 Actions 的不可变归档和官方 REST 接口，按包名和版本查找本仓库 main 发布工作流的回执，下载后直接进入只读核验。上传成功即保存回执，再等待可见性。对延迟公开、限流、服务端暂时失败和网络中断采用有上限的退避，超过等待预算明确标记为已受理、待核验，保留回执。上传命令不参与重试。

.. implementation:: 本地打包与 CI 发布 npm 包
   :id: impl-npm-publish
   :status: active
   :implements: design-npm-publish, dsn-maker-cli-ci-workflow-1

   `.github/workflows/npm.yml` 在官方仓库 `main` 更新包清单、发布工作流或手动派发时准备归档，发布作业下载同一次运行的归档并运行 `pnpm run publish:npm --archive`。发布作业授予 `id-token: write`，执行 npm publish。src/maintenance/package-npm.ts 保留命令入口和工作区安装使用的命名导出。src/maintenance/npm-environment.ts 负责 Node ESM 路径和构建期加载，src/maintenance/npm-package.ts 执行归档、身份校验与发布。打包时用 `src/maintenance/publication.ts` 的 publicReadme 生成 README.md。build:aot 选择目标，build:npm 准备本地压缩包，publish:npm 使用项目锁定的 npm CLI，--archive 是上传必需参数，复用本版本已检查的压缩包。publishOnce 收到回执后只轮询版本，超时明确报告。README、CLI 手册和模板指南给出工作区安装和调用命令。新工程使用当前 maker-ts 版本，npm 在目标工程生成锁文件。发布前用本地归档验证安装和完整性摘要。npm 归档和三平台独立程序携带库内 Maker SDK 平台声明、UI 声明和生成所用的事实数据。ProjectCommand 装配检查器，TypeScriptProject 对比 SDK 快照。

   npm.yml 的 prepare 和 publish 在执行前用 actions/github-script 查找同版本回执，actions/download-artifact 按来源运行恢复，actions/upload-artifact 在核验前保存新回执。package-npm.ts verify 只读取回执与官方 registry，核对 SHA-512。核验等待上限为一小时，轮询间隔从十秒递增到一分钟。

   GitHub 推送事件提供变更前的提交。通过仓库 Contents API 对照该提交的包名和版本，避免改工作流或依赖时把 registry 的 404 当作新发布请求。没有回执时，同版本推送执行 status 查询并明确记录可见性。版本变更和手动派发才进入归档准备。

.. verification:: 验证 npm 交付内容和两种调用方式
   :id: verification-npm-publish
   :status: active
   :implements: impl-npm-publish

   test/publication.test.ts 核对根包与发布清单没有安装生命周期脚本、示例准备只有显式入口，且上传缺少归档参数时在访问 registry 前失败。

   用连续超过五分钟的 404、临时查询错误、最终可见和持续不可见验证等待策略。分别验证新执行器恢复回执、拒绝错误来源、损坏回执、归档摘要冲突和认证失败，检查核验过程不会触发第二次上传。

   核对压缩包根目录 README.md 和 npm 公示的 README 与公开内容一致，核对图标地址、三平台清单、命令分派、第三方许可、OIDC 交换成功与失败、缺少发布身份时禁止上传、同一归档复用、安装本次构建的 CLI、模板与 CLI 的依赖一致性、发布延迟可见时只查询不重传、超时保留回执、npm CI 工作流与验收矩阵。核对新建项目和克隆项目的操作步骤，在没有全局 maker-ts 的游戏仓库执行本地命令。验证三平台分块随包交付，帮助命令可独立启动，改动的 SDK 仍报告诊断。
