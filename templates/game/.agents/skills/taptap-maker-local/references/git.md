# 源码与游戏交付

在 TS 游戏工作区根目录用 git status --short 查看 TS、TSX、资源、配置及需求的改动。maker-ts 自动构建并处理产物提交，无需进入产物目录。

创作者要求远端构建时，运行 maker-ts maker submit。它先构建再提交。手机测试用 maker-ts maker qrcode，按实际屏幕方向传入 confirmed_screen_orientation。查看反馈用 maker-ts maker feedback，按授权选择是否标记已处理。
