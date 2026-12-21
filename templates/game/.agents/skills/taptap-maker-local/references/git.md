# 源码提交和游戏交付

外层 Git 管理 TS、TSX、资源、配置及需求。内层 build-artifacts/ 是独立 Maker 工程。用 git status --short 检查外层，用 pnpm run maker git cloud-status 和 pnpm run maker git cloud-diff 检查游戏交付。同步前核对改动，保留元数据和项目配置。

pnpm run maker git push 会先构建，再推送内层游戏工程。外层 git commit 只提交源码。

明确要求远端构建时，用 pnpm run maker submit --help 查参数，再用 pnpm run maker submit 或附带 --input-file 提交参数。命令先进行本地构建。核对平台回执和构建结果。明确需要测试二维码时先查 pnpm run maker qrcode --help，使用已有屏幕方向。仅在返回缺失方向时按创作者选择传 confirmed_screen_orientation。查询反馈看 pnpm run maker feedback --help，核对标记已处理的选项后再执行。
