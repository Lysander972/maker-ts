# 源码与游戏交付

外层 Git 管理 TS、TSX、资源、配置及需求。内层 build-artifacts/ 接收生成物。用 git status --short 查看源码改动，用 git -C build-artifacts status --short 查看产物。

创作者要求远端构建时，运行 maker-ts maker submit。它先构建再提交。手机测试用 maker-ts maker qrcode，按实际屏幕方向传入 confirmed_screen_orientation。查看反馈用 maker-ts maker feedback，按授权选择是否标记已处理。
