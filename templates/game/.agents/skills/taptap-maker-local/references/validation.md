# 验证游戏行为

内存验收无需绑定。直接执行目标命令即可自动补装缺少的 Web 引擎和验收资源，离线使用前可运行 npx --yes=false maker-ts maker runtime install --target web。图形预览在 Windows 和 macOS 上使用官方托管引擎，缺少时自动安装。Linux 复用游戏根目录的 `.cli/UrhoXRuntime`，请按报错路径检查文件和执行权限。

在 requirements/index.rst 选取可观察条件。在 src/ 的 TS 逻辑或验收入口中，仅当满足条件时输出对应标记。覆盖成功和失败分支，用 npm test 检查规则，再从根目录运行以下命令，替换具体标记。

    npx --yes=false maker-ts verify --case purchase --expect <成功标记> --json

--case purchase 选择 test/purchase.ts 的 Game.start()，省略时使用正式入口。--scenario 只标记报告。每次运行独立编译到内存并使用独立存档。stdout 返回结果，stderr 输出日志和 TS 位置。用 --frames 指定帧数，默认 120 帧。多场景可并发。需要截图时单独使用[图形预览](preview.md)。

Web 安装使用 HTTP_PROXY、HTTPS_PROXY 和 NO_PROXY。通常省略 --runtime 自动查找完整资源。显式指定的文件所在目录需同时包含 Autoload 的三个资源包和 Res/Fonts/MiSans-Regular.ttf。仅由慢帧引起的无头或 Linux 软渲染失败记录为性能警告，断言或其他错误仍会失败。
