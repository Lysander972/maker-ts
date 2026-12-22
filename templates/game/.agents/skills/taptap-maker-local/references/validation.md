# 验证游戏行为

在 requirements/index.rst 选取可观察条件。在 src/ 的 TS 逻辑或验收入口中，仅当满足条件时输出对应标记。覆盖成功和失败分支，用 pnpm test 检查规则，再从根目录运行以下命令，替换具体标记。

    maker-ts verify --scenario purchase --expect <成功标记>

verify 触发构建和无头运行。查看 .maker/verification/ 下本次报告的 sourceHash、artifactHash 和 runtime.log。缺标记时先查条件是否触发、是否在验证帧内完成。对 UI 另做[截图验收](preview.md)。运行时堆栈沿同次 .lua.map 定位 TS。
