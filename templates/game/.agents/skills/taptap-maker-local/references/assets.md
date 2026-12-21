# 从素材任务到 TS 引用

按任务运行下列项目命令。服务命令先加 --help 查输入，传入 --input-file 加 JSON 文件路径。画布生成前用 pnpm run maker canvas model-settings 核对现有供应商、模型和规格。只执行已授权的付费任务，保存 operation ID 或服务返回的任务 ID。中断后查询原任务，避免重复计费。

| 目标       | 项目命令                                                                                                         |
| ---------- | ---------------------------------------------------------------------------------------------------------------- |
| 图片       | pnpm run maker image generate、image batch、image edit                                                           |
| 3D 模型    | pnpm run maker model                                                                                             |
| 视频       | pnpm run maker video create、video query                                                                         |
| 音乐和音效 | pnpm run maker music、sound generate、sound batch                                                                |
| 声音选择   | pnpm run maker voice audition、voice confirm                                                                     |
| 角色台词   | pnpm run maker canvas audio-characters --q <角色名> 查绑定，按对应路由使用画布音频命令或 pnpm run maker dialogue |

核对返回路径、元数据和透明通道。切换供应商或改全局配置须有明确要求。保留画布引用的原文件，选定资源按相同相对路径放入外层 assets/。构建后需为新素材生成元数据时运行 pnpm run maker meta assets/ui/shop.png，保留返回的 .meta 和既有 UUID。

用 maker/assets 成员引用资源，检查 .maker/asset-report.json 和运行截图。裁剪开启时将动态资源登记在 config/assets.ts。
