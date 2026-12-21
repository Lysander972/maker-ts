# 项目命令诊断

先运行 pnpm run maker version 和 pnpm run maker status，核对内置版本与项目身份。需要运行游戏时再查 pnpm run maker runtime status。命令返回的 TS 路径和行列来自本次构建。检查 .maker/verification/ 下的 typescript.log、runtime.log 和 result.json。

用 pnpm run maker trace scripts/main.lua:46 查询当前构建位置。回查旧记录优先使用该次 typescript.log。远端任务按操作 ID 查询状态，保留原始失败信息，避免重复提交。
