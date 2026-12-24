# 从素材任务到 TS 引用

先用 --help 查看操作指引、命名选项和示例。保留任务 ID。请求中断时先核对原任务、结果和用量。

| 素材 | 官方操作 |
| --- | --- |
| 图片 | npx --yes=false maker-ts maker image generate、npx --yes=false maker-ts maker image edit |
| 3D 资产 | npx --yes=false maker-ts maker model 在审核步骤展示全部预览，等用户明确同意后继续。 |
| 视频 | 仅在用户明确要求时用 npx --yes=false maker-ts maker video create，先按帮助估算积分。超过 1000 积分时先征得确认。任务仍在处理时至少等 120 秒再用 npx --yes=false maker-ts maker video query。 |
| 配乐与音效 | npx --yes=false maker-ts maker music、npx --yes=false maker-ts maker sound generate |
| 角色对白 | 先用 npx --yes=false maker-ts maker canvas audio-characters --q <角色名> 核对现有绑定和路由。用 npx --yes=false maker-ts maker voice audition 后展示全部试音。用户明确选择后才用 npx --yes=false maker-ts maker voice confirm，再用 npx --yes=false maker-ts maker dialogue。逐个角色完成。 |

在游戏根目录执行 npx --yes=false maker-ts maker image generate --prompt 金币 --size 256x256 --output assets/ui/coin.png。多张参考图重复传 --reference。图片、音乐、音效和对白用 --output 指定源文件，模型指定目录，视频在查询成片时指定文件。用 npx --yes=false maker-ts build 更新资源索引，已绑定项目在产物区自动补齐 .meta。
