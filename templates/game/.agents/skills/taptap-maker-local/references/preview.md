# 截图预览

在 TS 游戏工作区运行，命令先构建，再直接调度原生引擎读取当前项目。

    pnpm run preview --mode both --scenario opening --width 390 --height 844 --screenshot-frame 60

场景名只标记报告。要看购买后、暂停或失败状态，先让测试入口在指定帧前触发对应动作。画面变化时用 320×568 或目标横屏复查。检查输出路径下的 maker-evidence.json，逐个读取 screenshots 的相对路径。核对视口、帧、场景与预期状态，报告实际截图路径。

交互预览用 pnpm run maker runtime start。Web 目标使用 pnpm run maker runtime start --target web，首次使用可运行 pnpm run maker runtime install --target web。保持启动命令运行，通过 pnpm run maker runtime status 查看状态，修改 TS 后执行 pnpm run maker runtime refresh，使用 pnpm run maker runtime logs 查看带源码位置的日志，最后运行 pnpm run maker runtime stop。Web 服务返回项目专用地址，资源来自当前编译目录。

失败时检查相同运行 ID 下的 result.json、runtime.log。Windows 进程问题见[启动诊断](preview-windows.md)。仅验证断言见[行为验证](validation.md)。
