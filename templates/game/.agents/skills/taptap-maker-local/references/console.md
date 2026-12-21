# 查询工作台

用 pnpm run maker console status 查看服务。需要工作台地址时运行 pnpm run maker console open --page canvas，命令自动传入项目并关闭自动打开窗口。用 pnpm run maker canvas pages 读取可用页面，后续修改走[画布命令](canvas.md)。保持托管工作台的 CLI 进程运行。已有服务直接复用。需结束本次启动的服务时用 pnpm run maker console stop。

UI 的 preview 和 layout 需要已连接的编辑器页面。工作台按选中项目的 build-artifacts 定位 TS 游戏工作区。构建对应 pnpm run maker submit，二维码对应 pnpm run maker qrcode，两者涉及远端操作。预览启动和刷新也先编译当前项目。任一步编译失败，查看 TS 诊断并修正源码后重试。
