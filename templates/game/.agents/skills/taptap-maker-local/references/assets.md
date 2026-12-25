# 从素材任务到 TS 引用

保留任务 ID。请求中断时先核对原任务、结果和用量。模型审核、视频授权与积分确认、角色试音选择在两种环境中都适用。

## 云端容器

容器中由 Agent 直接调用会话已连接的宿主 Maker MCP。用 `npx --yes=false maker-ts maker --help` 查看工作区命令和对应的宿主工具名，按会话中的工具声明传参。生成和编辑图片用 `generate_image`、`edit_image`。核对返回的实际路径，原始素材放在 `assets/`。在 TS 或 TSX 中引用后运行 `npx --yes=false maker-ts build`。

## 本地工作区

先用 --help 查看操作指引、命名选项和示例。

| 素材 | 官方操作 |
| --- | --- |
| 图片 | npx --yes=false maker-ts maker image generate、npx --yes=false maker-ts maker image edit |
| 3D 资产 | npx --yes=false maker-ts maker model 在审核步骤展示全部预览，等用户明确同意后继续。 |
| 视频 | 仅在用户明确要求时用 npx --yes=false maker-ts maker video create，先按帮助估算积分。超过 1000 积分时先征得确认。任务仍在处理时至少等 120 秒再用 npx --yes=false maker-ts maker video query。 |
| 配乐与音效 | npx --yes=false maker-ts maker music、npx --yes=false maker-ts maker sound generate |
| 角色对白 | 先用 npx --yes=false maker-ts maker canvas audio-characters --q <角色名> 核对现有绑定和路由。用 npx --yes=false maker-ts maker voice audition 后展示全部试音。用户明确选择后才用 npx --yes=false maker-ts maker voice confirm，再用 npx --yes=false maker-ts maker dialogue。逐个角色完成。 |

在游戏根目录执行 npx --yes=false maker-ts maker image generate --prompt 金币 --size 256x256 --output assets/ui/coin.png。多张参考图重复传 --reference。图片、音乐、音效和对白用 --output 指定源文件，模型指定目录，视频在查询成片时指定文件。用 npx --yes=false maker-ts build 更新资源索引，已绑定项目在产物区自动补齐 .meta。
