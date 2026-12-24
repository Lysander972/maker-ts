Maker 命令的展示与隐藏
=========================

.. source:: 按 TS 游戏工作区的实际需要选择 Maker 命令
   :id: req-maker-command-selection
   :status: approved
   :implements: req-maker-workspace-commands

   保留 maker-ts maker 以区分官方能力与本库命令。逐条判断具体命令对当前工作场景是否合理、是否必要，决定是否保留。只有具备不可替代的必要性时才保留。禁止整组透传和堆砌入口。UI 只有 TSX 一条编辑路径，禁止引入编辑旁路。展示和隐藏清单均纳入需求追踪。已有本库初始化流程，不提供 maker-ts maker init。

.. interpretation:: 以具体任务和操作对象判断必要性
   :id: interpretation-maker-command-selection
   :status: active
   :implements: req-maker-command-selection

   从创作、构建、验收、素材制作和交付任务出发，明确命令操作的是源码、构建产物、创作会话还是平台项目。已有本库命令承接的操作、直接修改可再生成产物的编辑流程、与游戏无关的客户端配置和重复别名不另开入口。移除后仍能通过现有路径完成的动作、仅缩短操作的包装和不属于当前游戏开发流程的动作都隐藏。判断粒度为具体动作。同一分组的读取、写入和交付可有不同结论。

.. design:: 逐项公开与拒绝调用的命令清单
   :id: dsn-maker-command-selection
   :status: active
   :implements: interpretation-maker-command-selection, dsn-maker-workspace-commands

   下方展示清单和隐藏清单是本设计的规范，以 @taptap/maker 0.0.48 和当前工作区为基线。具体取舍是设计决定。名称省略 maker-ts maker 前缀。展示项才可在帮助、参数查询、示例和执行入口出现。以下只统计完整动作名，分组名称与帮助语法均不算独立动作。隐藏项不注册，显式调用返回未知命令。工作台内部调用不会自动产生公开命令。新增上游动作默认不公开，先登记任务、必要性和结论，再同步实现与测试。

工作区与文件归属
----------------

顶层 init 准备标准配置并管理绑定。check、typecheck、sync-sdk 读取 TS 游戏工作区，architecture 检查工具仓库。build、dev 统一投影源码、配置与资源，verify、preview 在构建后运行并将证据写回 TS 游戏工作区。所有帮助均可离线查询。

下列官方命令从同一个根目录调用。login、apps 使用账号。doctor 返回当前游戏的绑定及配置诊断。runtime 分组管理引擎和运行会话，start、refresh、submit 和 qrcode 先构建。提交范围与脚本目录由工具确定。最终构建自动管理产物元数据。图像、模型、音乐、视频、音效、对白、试音和音色确认使用当前游戏的素材与映射。canvas audio-characters 查询同一角色配置。ads、whitelist 使用已绑定的项目身份。feedback 和 logs watch 将附件和日志交给当前游戏。

展示清单
--------

.. list-table:: 保留的官方能力及移除后的功能缺口
   :header-rows: 1
   :widths: 32 68

   * - 命令
     - 场景与取舍依据
   * - ``login``
     - 向官方账号服务提交登录凭据，供绑定和云服务鉴权。
   * - ``apps``
     - 由账号服务列出可绑定的项目 ID，本地尚无绑定时无法从工程推断。
   * - ``doctor``
     - 读取项目健康检查、绑定一致性和初始化状态。用 --cloud-diff 查看阻塞推送的云端路径差异。
   * - ``runtime status``
     - 读取引擎安装状态和活跃会话，区分运行目标和实际进程。
   * - ``runtime install``
     - 获取官方桌面或 Web 引擎，游戏构建不包含引擎。
   * - ``runtime update``
     - 通过官方更新流程替换已安装引擎，普通安装复用已有版本。
   * - ``runtime start``
     - 建立持续交互试玩会话，自动截图验收会自行结束。
   * - ``runtime stop``
     - 释放活跃运行进程及会话资源。
   * - ``runtime refresh``
     - 在已有试玩会话内重载新构建，保留会话连接。
   * - ``runtime logs``
     - 读取活跃引擎的日志和错误位置，验收证据属于另一次运行。
   * - ``submit``
     - 自检并补齐本地构建产物，按官方流程与绑定项目同步，冲突时停止并等待手动处理，同步成功后触发远端构建。显式传入 --commit-cloud 时先提交指定路径的云端改动。
   * - ``image generate``
     - 通过 Maker 图像服务由描述生成新素材。
   * - ``image edit``
     - 将指定的原图交给编辑服务，保留原有主体和构图。
   * - ``model``
     - 创建、推进、查询和取回平台 3D 资产任务。
   * - ``music``
     - 调用平台配乐及歌曲生成服务，音效接口不提供该能力。
   * - ``video create``
     - 启动平台异步视频生成并取得任务 ID。
   * - ``video query``
     - 凭原任务 ID 取回未完成任务的结果，重新创建会重复计费。
   * - ``sound generate``
     - 调用游戏音效合成服务，支持音效时长和循环。
   * - ``canvas audio-characters``
     - 读取项目角色的音色绑定和路由，是官方试音、确认和对白服务的前置查询。
   * - ``voice audition``
     - 为角色生成可供选择的试音候选。
   * - ``voice confirm``
     - 将所选音色登记到项目角色，试音不会保存绑定。
   * - ``dialogue``
     - 按角色音色合成对白，普通音效没有角色绑定语义。
   * - ``qrcode``
     - 由平台签发手机测试二维码，远端构建本身不签发测试入口。
   * - ``whitelist``
     - 给指定 TapTap 用户授予该项目测试权限。
   * - ``ads``
     - 查询绑定项目真实的广告位与平台配置。
   * - ``feedback``
     - 读取线上玩家反馈和指定游戏会话的历史记录。
   * - ``logs watch``
     - 持续拉取云端增量日志，覆盖本地引擎与单次历史查询取不到的实时记录。

隐藏清单
--------

.. list-table:: 逐项评估的官方候选动作
   :header-rows: 1
   :widths: 32 68

   * - 命令
     - 场景与取舍依据
   * - ``init``
     - 本库 init 同时管理 TS 工程、绑定和恢复，统一由游戏仓库根目录执行。
   * - ``image batch``
     - 多张图逐项调用 image generate 即可，批量仅改变并发方式。
   * - ``sound batch``
     - 音效可逐项用 sound generate 生成。
   * - ``image compress``
     - 构建按 config/assets.ts 统一完成压缩。
   * - ``meta``
     - 构建统一生成产物元数据，创作者无需维护源素材的旁文件。
   * - ``git status``
     - 作者在 TS 游戏工作区查看源码变更，产物提交状态由 submit 报告。
   * - ``git sync``
     - 提交采用本地仓库的完整内容，云端差异通过显式命令处理。
   * - ``git push``
     - 游戏交付由 submit 负责，单独传输仓库使用 Git。
   * - ``git cloud-status``
     - doctor --cloud-diff 一并返回云端状态。
   * - ``git cloud-diff``
     - 由 doctor --cloud-diff 查看指定路径的云端差异。
   * - ``git cloud-commit``
     - 由 submit --commit-cloud 在本地构建成功后按路径处理。
   * - ``settings get``
     - 项目按显式命令执行，无需独立工作台偏好。
   * - ``settings set``
     - 避免用工作台偏好另选 UI 制作流程。
   * - ``console open``
     - 不开放可切换至 UI 编辑器的工作台入口。
   * - ``console status``
     - 不提供独立工作台服务，无需查询其状态。
   * - ``console stop``
     - 没有 CLI 托管的编辑器会话需要终止。
   * - ``plugin inspect``
     - 客户端注册状态不决定全局 CLI 的项目绑定，工程状态由 doctor 提供。
   * - ``plugin migrate``
     - 修改客户端注册与游戏交付无关，内置调用无需另装 MCP。
   * - ``plugin restore``
     - 游戏工程不接管客户端安装历史或备份恢复。
   * - ``ui capabilities``
     - UI 契约由 TSX 类型声明与编译器提供。
   * - ``ui nanovg-adapter``
     - 自绘属性和调用以项目 SDK 类型为准。
   * - ``ui list``
     - 页面以 src 下的 TSX 和本次构建页面清单为准。
   * - ``ui inspect``
     - 从源码和构建文件可直接核对节点。
   * - ``ui create``
     - 页面从 TSX 构建，直接新建 UI JSON 会产生无源码的页面。
   * - ``ui patch``
     - 修改生成文件会被下次构建覆盖，修改 TSX 后再检查产物。
   * - ``ui check``
     - 本库 check 已校验 TSX 属性、事件与静态文本框高度。上游 ui check 跳过 layout-and-fonts，且会把编译后的回调引用误报。
   * - ``ui preview``
     - 依赖独立 UI 编辑页，使用顶层 preview 验收真实游戏。
   * - ``ui layout``
     - 依赖编辑页，布局以 TSX 和实际视口截图核对。
   * - ``ui open``
     - 会打开可修改生成物的编辑器。
   * - ``project-check capabilities``
     - 不提供额外检查报告工作流。
   * - ``project-check collect``
     - 本地 check、构建资源报告与验收证据已覆盖当前检查任务。
   * - ``project-check show``
     - 直接读取本次检查报告和证据。
   * - ``project-check publish``
     - 不另向工作台发布一份检查报告。
   * - ``canvas capabilities``
     - 不维护画布节点和会话，查询可用的画布节点和操作契约不参与直接素材服务和 TS 构建。
   * - ``canvas model-settings``
     - 不维护画布节点和会话，查询模型设置不参与直接素材服务和 TS 构建。
   * - ``canvas recognition-input``
     - UI 只在 TSX 中维护，取消画布的“查询 UI 识别输入”环节。
   * - ``canvas recognition-result``
     - UI 只在 TSX 中维护，取消画布的“处理 UI 识别结果”环节。
   * - ``canvas assemble-ui``
     - UI 只在 TSX 中维护，取消画布的“组装 UI，可创建新版本”环节。
   * - ``canvas ui-delivery``
     - UI 只在 TSX 中维护，取消画布的“查询 UI 交付结果”环节。
   * - ``canvas ui-archives``
     - UI 只在 TSX 中维护，取消画布的“列出 UI 归档”环节。
   * - ``canvas archive-ui``
     - UI 只在 TSX 中维护，取消画布的“归档 UI”环节。
   * - ``canvas list``
     - 不维护画布节点和会话，列出画布不参与直接素材服务和 TS 构建。
   * - ``canvas templates``
     - 不维护画布节点和会话，搜索模板不参与直接素材服务和 TS 构建。
   * - ``canvas export-template``
     - 不维护画布节点和会话，导出指定版本模板不参与直接素材服务和 TS 构建。
   * - ``canvas import-template``
     - 不维护画布节点和会话，导入模板文件不参与直接素材服务和 TS 构建。
   * - ``canvas pages``
     - 不维护画布节点和会话，列出连接的页面不参与直接素材服务和 TS 构建。
   * - ``canvas sessions``
     - 不维护画布节点和会话，列出会话不参与直接素材服务和 TS 构建。
   * - ``canvas status``
     - 不维护画布节点和会话，查询操作状态不参与直接素材服务和 TS 构建。
   * - ``canvas wait``
     - 不维护画布节点和会话，等待操作完成不参与直接素材服务和 TS 构建。
   * - ``canvas download``
     - 不维护画布节点和会话，下载操作结果不参与直接素材服务和 TS 构建。
   * - ``canvas models``
     - 不维护画布节点和会话，列出画布可用模型不参与直接素材服务和 TS 构建。
   * - ``canvas audio-character-route``
     - 不维护画布音频工程，查询角色路由不属于项目角色绑定查询或对白合成。
   * - ``canvas audio-request-status``
     - 不维护画布音频工程，查询音频请求不属于项目角色绑定查询或对白合成。
   * - ``canvas audio-presets``
     - 不维护画布音频工程，列出预设不属于项目角色绑定查询或对白合成。
   * - ``canvas audio-import``
     - 不维护画布音频工程，导入音频文件不属于项目角色绑定查询或对白合成。
   * - ``canvas audio-probe``
     - 不维护画布音频工程，读取音频属性不属于项目角色绑定查询或对白合成。
   * - ``canvas audio-analyze-segments``
     - 不维护画布音频工程，分析音频片段不属于项目角色绑定查询或对白合成。
   * - ``canvas audio-apply-edit``
     - 不维护画布音频工程，应用音频编辑不属于项目角色绑定查询或对白合成。
   * - ``canvas audio-generate``
     - 不维护画布音频工程，生成音频不属于项目角色绑定查询或对白合成。
   * - ``canvas audio-separate``
     - 不维护画布音频工程，分离音轨不属于项目角色绑定查询或对白合成。
   * - ``canvas audio-register-voice``
     - 不维护画布音频工程，登记音色不属于项目角色绑定查询或对白合成。
   * - ``canvas audio-delete-voice``
     - 不维护画布音频工程，删除音色不属于项目角色绑定查询或对白合成。
   * - ``canvas audio-export``
     - 不维护画布音频工程，导出音频不属于项目角色绑定查询或对白合成。
   * - ``canvas inspect``
     - 不维护画布节点和会话，读取当前或已保存版本及节点不参与直接素材服务和 TS 构建。
   * - ``canvas save``
     - 不维护画布节点和会话，保存画布不参与直接素材服务和 TS 构建。
   * - ``canvas audio-create-draft``
     - 不维护画布音频工程，建立音频草稿不属于项目角色绑定查询或对白合成。
   * - ``canvas audio-create-audition-set``
     - 不维护画布音频工程，建立试音候选集不属于项目角色绑定查询或对白合成。
   * - ``canvas audio-apply-result``
     - 不维护画布音频工程，将结果应用到页面不属于项目角色绑定查询或对白合成。
   * - ``canvas recognize-ui``
     - UI 只在 TSX 中维护，取消画布的“发起 UI 识别”环节。
   * - ``canvas create``
     - 不维护画布节点和会话，创建画布不参与直接素材服务和 TS 构建。
   * - ``canvas open``
     - 不维护画布节点和会话，打开指定画布不参与直接素材服务和 TS 构建。
   * - ``canvas rename``
     - 不维护画布节点和会话，重命名不参与直接素材服务和 TS 构建。
   * - ``canvas add-template``
     - 不维护画布节点和会话，向画布添加模板不参与直接素材服务和 TS 构建。
   * - ``canvas add-node``
     - 不维护画布节点和会话，添加节点不参与直接素材服务和 TS 构建。
   * - ``canvas sync-ui-batches``
     - UI 只在 TSX 中维护，取消画布的“同步 UI 批次”环节。
   * - ``canvas update-nodes``
     - 不维护画布节点和会话，批量修改节点不参与直接素材服务和 TS 构建。
   * - ``canvas delete-nodes``
     - 不维护画布节点和会话，批量删除节点不参与直接素材服务和 TS 构建。
   * - ``canvas duplicate``
     - 不维护画布节点和会话，复制对象不参与直接素材服务和 TS 构建。
   * - ``canvas group``
     - 不维护画布节点和会话，编组对象不参与直接素材服务和 TS 构建。
   * - ``canvas connect``
     - 不维护画布节点和会话，建立连线不参与直接素材服务和 TS 构建。
   * - ``canvas disconnect``
     - 不维护画布节点和会话，移除连线不参与直接素材服务和 TS 构建。
   * - ``canvas run``
     - 不维护画布节点和会话，运行生成任务不参与直接素材服务和 TS 构建。
   * - ``canvas retry-changed-image``
     - 不维护画布节点和会话，重试变更后的图片不参与直接素材服务和 TS 构建。
   * - ``canvas stop``
     - 不维护画布节点和会话，停止任务不参与直接素材服务和 TS 构建。
   * - ``canvas query``
     - 不维护画布节点和会话，查询任务不参与直接素材服务和 TS 构建。
   * - ``canvas import``
     - 不维护画布节点和会话，导入文件不参与直接素材服务和 TS 构建。
   * - ``canvas set-references``
     - 不维护画布节点和会话，设置引用素材不参与直接素材服务和 TS 构建。
   * - ``canvas confirm-model``
     - 不维护画布节点和会话，确认模型操作不参与直接素材服务和 TS 构建。
   * - ``canvas preview-model``
     - 不维护画布节点和会话，预览模型不参与直接素材服务和 TS 构建。
   * - ``canvas preview-image-assets``
     - 不维护画布节点和会话，预览图片资产不参与直接素材服务和 TS 构建。
   * - ``canvas confirm-image-assets``
     - 不维护画布节点和会话，确认图片资产不参与直接素材服务和 TS 构建。
   * - ``canvas export``
     - 不维护画布节点和会话，导出结果不参与直接素材服务和 TS 构建。
   * - ``canvas undo``
     - 不维护画布节点和会话，撤销编辑不参与直接素材服务和 TS 构建。
   * - ``canvas redo``
     - 不维护画布节点和会话，重做编辑不参与直接素材服务和 TS 构建。
   * - ``canvas fill-slot``
     - 不维护画布节点和会话，填入素材槽位不参与直接素材服务和 TS 构建。
   * - ``canvas replace-image``
     - 不维护画布节点和会话，替换图片不参与直接素材服务和 TS 构建。
   * - ``svg help``
     - 当前项目不维护 SVG 画板，未选用该组命令。
   * - ``svg capabilities``
     - 不维护独立 SVG 画板，查询矢量资源、动画和导出约束由源素材制作流程处理。
   * - ``svg guides``
     - 不维护独立 SVG 画板，查询指南由源素材制作流程处理。
   * - ``svg list``
     - 不维护独立 SVG 画板，列出画布由源素材制作流程处理。
   * - ``svg context``
     - 不维护独立 SVG 画板，查看当前上下文由源素材制作流程处理。
   * - ``svg open``
     - 不维护独立 SVG 画板，返回工作台地址由源素材制作流程处理。
   * - ``svg create``
     - 不维护独立 SVG 画板，创建画布由源素材制作流程处理。
   * - ``svg inspect``
     - 不维护独立 SVG 画板，检查节点或按区域分页查询由源素材制作流程处理。
   * - ``svg selection``
     - 不维护独立 SVG 画板，读取选中内容由源素材制作流程处理。
   * - ``svg link``
     - 不维护独立 SVG 画板，连接节点由源素材制作流程处理。
   * - ``svg unlink``
     - 不维护独立 SVG 画板，移除连线由源素材制作流程处理。
   * - ``svg lock``
     - 不维护独立 SVG 画板，锁定或解锁节点由源素材制作流程处理。
   * - ``svg patch-layer``
     - 不维护独立 SVG 画板，修改图层属性或替换图层由源素材制作流程处理。
   * - ``svg set-pivots``
     - 不维护独立 SVG 画板，批量设置轴心由源素材制作流程处理。
   * - ``svg reparent-layer``
     - 不维护独立 SVG 画板，调整图层父子关系由源素材制作流程处理。
   * - ``svg validate``
     - 不维护独立 SVG 画板，检查本地 SVG由源素材制作流程处理。
   * - ``svg push``
     - 不维护独立 SVG 画板，添加内容、空节点或占位由源素材制作流程处理。
   * - ``svg update``
     - 不维护独立 SVG 画板，更新节点、占位或修复状态由源素材制作流程处理。
   * - ``svg delete``
     - 不维护独立 SVG 画板，删除节点由源素材制作流程处理。
   * - ``svg duplicate``
     - 不维护独立 SVG 画板，复制节点由源素材制作流程处理。
   * - ``svg compose``
     - 不维护独立 SVG 画板，按部件清单合成由源素材制作流程处理。
   * - ``svg stage``
     - 不维护独立 SVG 画板，为游戏美术资源设置或导出舞台配置由源素材制作流程处理。
   * - ``svg plugin list``
     - 舞台 HTML 插件清单不描述游戏使用的 SVG 或精灵资源。
   * - ``svg plugin init``
     - 生成独立 HTML 插件工程超出 TS 游戏资源制作范围。
   * - ``svg plugin push``
     - 向舞台部署 HTML 插件与交付游戏素材无关。
   * - ``svg plugin watch``
     - 监听 HTML 插件目录不参与游戏构建和资源验证。
   * - ``svg plugin remove``
     - 删除舞台插件属于插件维护，不属于游戏资源交付。
   * - ``svg image list``
     - 不维护独立 SVG 画板，列出图片由源素材制作流程处理。
   * - ``svg image add``
     - 不维护独立 SVG 画板，添加本地图片由源素材制作流程处理。
   * - ``svg image reserve``
     - 不维护独立 SVG 画板，预留图片位置由源素材制作流程处理。
   * - ``svg image push``
     - 不维护独立 SVG 画板，提交图片数据由源素材制作流程处理。
   * - ``svg image fail``
     - 不维护独立 SVG 画板，记录图片失败由源素材制作流程处理。
   * - ``svg image cancel``
     - 不维护独立 SVG 画板，取消图片任务由源素材制作流程处理。
   * - ``svg video reserve``
     - 不维护独立 SVG 画板，预留视频位置由源素材制作流程处理。
   * - ``svg video push``
     - 不维护独立 SVG 画板，提交视频数据由源素材制作流程处理。
   * - ``svg video fail``
     - 不维护独立 SVG 画板，记录视频失败由源素材制作流程处理。
   * - ``svg video cancel``
     - 不维护独立 SVG 画板，取消视频任务由源素材制作流程处理。
   * - ``svg group``
     - 不维护独立 SVG 画板，合并为组由源素材制作流程处理。
   * - ``svg ungroup``
     - 不维护独立 SVG 画板，解散组由源素材制作流程处理。
   * - ``svg deliver``
     - 不维护独立 SVG 画板，写入项目 SVG 资源由源素材制作流程处理。
   * - ``svg bake``
     - 不维护独立 SVG 画板，烘焙指定动画段和控制值由源素材制作流程处理。
   * - ``svg export-urhox-sprite``
     - 不维护独立 SVG 画板，导出精灵和元数据由源素材制作流程处理。
   * - ``svg export-particle``
     - 不维护独立 SVG 画板，导出粒子效果及着色器由源素材制作流程处理。
   * - ``svg snapshot-diff``
     - 不维护独立 SVG 画板，比较指定时刻的快照由源素材制作流程处理。
   * - ``svg render``
     - 不维护独立 SVG 画板，渲染 PNG 或连续帧条带由源素材制作流程处理。

.. list-table:: 本库入口、上游独立工具及重复服务
   :header-rows: 1
   :widths: 32 68

   * - 命令
     - 场景与取舍依据
   * - ``check``
     - 使用顶层 check 检查 TS、TSX 和入口依赖。
   * - ``build``
     - 顶层 build 生成产物，远端构建使用 submit。
   * - ``import``
     - 反向转换只做内存往返验证，不提供 UI 写回命令。
   * - ``dev``
     - 顶层 dev 监听游戏源码和资源。
   * - ``typecheck``
     - 顶层 typecheck 处理游戏类型。
   * - ``preview``
     - 顶层 preview 执行截图验收，交互试玩由 runtime 子命令管理。
   * - ``verify``
     - 顶层 verify 处理运行断言。
   * - ``version``
     - doctor 已包含内置库版本。
   * - ``status``
     - doctor 已包含项目状态。
   * - ``trace``
     - 本次运行直接映射堆栈。
   * - ``sync-sdk``
     - 顶层 sync-sdk 读取游戏快照生成声明。
   * - ``architecture``
     - 工具仓库的架构检查归顶层。
   * - ``install``
     - 已经内置官方能力，不安装独立 MCP。
   * - ``mcp install``
     - 工作区不注册独立服务。
   * - ``mcp verify``
     - 内置调用不依赖客户端连接。
   * - ``mcp report``
     - 独立服务的连接报告不属于游戏验收。
   * - ``agents update``
     - 协作指南由脚手架按 TS 工作流提供。
   * - ``upgrade``
     - 由全局 maker-ts 管理内置库版本。
   * - ``dev-kit update``
     - 避免覆盖类型快照和项目约定。
   * - ``user-skills pull``
     - 避免用上游通用指引覆盖 TS 游戏的专项指引。
   * - ``pat set``
     - login --pat-stdin 已提供相同的登录方式。
   * - ``python doctor``
     - 编译链无需独立解释器诊断。
   * - ``python setup``
     - 工程不安装额外解释器。
   * - ``python path``
     - 本库工作流不使用该路径。
   * - ``lua-lsp doctor``
     - 游戏源码由 TS 检查器诊断。
   * - ``lua-lsp setup``
     - Lua 为生成物，项目无需独立语言服务。
   * - ``lua-lsp path``
     - 当前模型不依赖 Lua 语言服务路径。
   * - ``maker_status_lite``
     - 项目状态由 doctor 汇总。
   * - ``maker_open_workbench``
     - 工作台入口统一使用 console open。
   * - ``maker_workflow_preferences``
     - 偏好设置通过 settings get 和 settings set 读写。
   * - ``maker_local_preview``
     - 交互预览统一使用 runtime 组。

实现与验证
----------

.. implementation:: 仅装配选定的 Maker 操作
   :id: impl-maker-command-selection
   :status: active
   :implements: dsn-maker-command-selection

   bin/maker-ts.ts 负责顶层分派。templates/game/.maker/maker.ts 显式选取命令，集中登记各命令的选项、帮助、执行和结果翻译。services.ts 对接上游服务字段并登记逐项操作引导，receipts.ts 按结果状态翻译回执与下一步提示。内部构建和检查不另设官方入口。

.. verification:: 展示清单与实际操作一一相符
   :id: verification-maker-command-selection
   :status: active
   :implements: impl-maker-command-selection, dsn-maker-command-selection

   test/sdk.test.ts 对照两份清单检查命令集、帮助、参数查询和直接调用。验证隐藏命令不触发项目操作，增加上游声明不会自动产生新入口。核对初始化、登录、UI 旁路拒绝、构建和预览归属。逐项检查扁平选项、操作引导、结果摘要和隐藏的手动 meta 命令。
