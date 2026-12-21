# 查询工作台

用 pnpm run maker console status 查看服务。需要工作台地址时运行 pnpm run maker console open --page canvas，命令自动传入项目并关闭自动打开窗口。用 pnpm run maker canvas pages 读取可用页面，后续修改走[画布命令](canvas.md)。服务由当前 CLI 进程托管，结束时运行 pnpm run maker console stop。

工作台按选中项目的 build-artifacts 定位 TS 游戏工作区。构建对应 pnpm run maker submit，二维码对应 pnpm run maker qrcode，两者涉及远端操作。预览启动和刷新也先编译当前项目。任一步编译失败，查看 TS 诊断并修正源码后重试。
