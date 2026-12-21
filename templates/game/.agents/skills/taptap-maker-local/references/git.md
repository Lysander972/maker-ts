# 源码提交和游戏交付

外层 Git 管理 TS、TSX、资源、配置及需求。内层 build-artifacts/ 是独立 Maker 工程。用 git status --short 检查外层，用 pnpm run maker git cloud-status 和 pnpm run maker git cloud-diff 检查游戏交付。同步前核对改动，保留元数据和项目配置。

明确要求提交游戏到远端时，用 pnpm run maker submit --help 查参数，再用 pnpm run maker submit 或附带 --input-file 提交参数。命令先进行本地构建。核对平台回执和构建结果。明确需要测试二维码时运行 pnpm run maker qrcode。查询反馈用 pnpm run maker feedback，先核对标记已处理的选项。
