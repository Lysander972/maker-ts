# 验证游戏行为

内存验收使用原生引擎资源包和 Web 引擎。缺少时分别运行 maker-ts maker runtime install 和 maker-ts maker runtime install --target web。

在 requirements/index.rst 选取可观察条件。在 src/ 的 TS 逻辑或验收入口中，仅当满足条件时输出对应标记。覆盖成功和失败分支，用 pnpm test 检查规则，再从根目录运行以下命令，替换具体标记。

    maker-ts verify --case purchase --expect <成功标记> --json

--case purchase 选择 test/purchase.ts 的 Game.start()，省略时使用正式入口。--scenario 只标记报告。每次运行独立编译到内存并使用独立存档。stdout 返回结果，stderr 输出日志和 TS 位置。用 --frames 指定帧数，默认 120 帧。多场景可并发。需要截图时单独使用[图形预览](preview.md)。
