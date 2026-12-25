# 截图预览

在 TS 游戏工作区运行，命令先构建，再直接调度原生引擎读取当前项目。

    npx --yes=false maker-ts preview --mode both --scenario opening --width 390 --height 844 --screenshot-frame 60

使用 --mode both --case purchase --screenshot-frame 40 可从 test/purchase.ts 启动并截图。--scenario 只标记报告。UI.Layout() 后用 GetAbsoluteLayoutForHitTest() 取中心点，以基础像素调用 UI.FindWidgetAt，乘 UI.GetScale() 后传给 UI.HandleTouchBegin 和 UI.HandleTouchEnd，按下和抬起使用同一触点编号。画面变化时用 320×568 或目标横屏复查。检查输出路径下的 maker-evidence.json，逐个读取 screenshots 的相对路径。核对视口、帧、场景与预期状态，报告实际截图路径。

联网或服务端工程在图形预览命令中加 --network，为本次运行分配测试服务。单机工程无需此选项。

交互预览先运行 npx --yes=false maker-ts maker runtime status 核对当前会话，按任务需要用 npx --yes=false maker-ts maker runtime start 启动。Web 目标使用 npx --yes=false maker-ts maker runtime start --target web，首次使用可运行 npx --yes=false maker-ts maker runtime install --target web。使用 npx --yes=false maker-ts maker runtime logs 查看带源码位置的日志。npx --yes=false maker-ts maker runtime refresh 会重建并重置内存进度，按授权刷新活跃会话。要求停止时优先运行 npx --yes=false maker-ts maker runtime stop，不自动重启。Web 服务由启动进程托管，返回项目专用地址，引擎从内存读取这次编译的文件。

失败时检查相同运行 ID 下的 result.json、runtime.log 和[映射后的调用栈](diagnostics.md)。Windows 进程问题见[启动诊断](preview-windows.md)。仅验证断言见[行为验证](validation.md)。
