# 从素材任务到 TS 引用

服务命令用 --help 查看 JSON 字段，使用 --input-file 传入参数。保留任务 ID，避免重复计费。

| 素材 | 官方操作 |
| --- | --- |
| 图片 | maker-ts maker image generate、maker-ts maker image edit |
| 3D 资产 | maker-ts maker model |
| 视频 | maker-ts maker video create、maker-ts maker video query |
| 配乐与音效 | maker-ts maker music、maker-ts maker sound generate |
| 角色对白 | 先用 maker-ts maker canvas audio-characters --q <角色名> 核对现有绑定和路由。按需使用 maker-ts maker voice audition、maker-ts maker voice confirm 和 maker-ts maker dialogue。 |

将采用的素材放入外层 assets/。界面只在 TSX 中引用，玩法在 TS 中引用。用 maker-ts build 生成资源索引。需要补齐引擎元数据时使用 maker-ts maker meta assets/ui/shop.png，保留已有 UUID。检查 .maker/asset-report.json 和运行截图。
