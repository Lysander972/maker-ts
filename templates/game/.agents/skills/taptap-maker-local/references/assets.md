# 从素材任务到 TS 引用

服务命令用 --help 查看 JSON 字段，使用 --input-file 传入参数。保留任务 ID，避免重复计费。

| 素材 | 官方操作 |
| --- | --- |
| 图片 | maker-ts maker image generate、maker-ts maker image edit |
| 3D 资产 | maker-ts maker model |
| 视频 | maker-ts maker video create、maker-ts maker video query |
| 配乐与音效 | maker-ts maker music、maker-ts maker sound generate |
| 角色对白 | 先用 maker-ts maker canvas audio-characters --q <角色名> 核对现有绑定和路由。按需使用 maker-ts maker voice audition、maker-ts maker voice confirm 和 maker-ts maker dialogue。 |

在游戏根目录执行 maker-ts maker image generate --input-file request.json。参考图填写 assets/ui/shop.png 等源路径。生成素材直接保存在游戏的 assets/，按返回路径查看并继续编辑，无需进入产物目录或搬运文件。用 maker-ts maker meta assets/ui/shop.png 为源资源补齐元数据，保留已有 UUID。运行 maker-ts build 生成资源索引，在 TS 或 TSX 中引用并核对 .maker/asset-report.json 和截图。
