# Windows 原生引擎诊断

从 TS 游戏工作区运行 npx --yes=false maker-ts maker runtime status。检查 executable 和 install_state。引擎缺失时运行 npx --yes=false maker-ts maker runtime install。已有其他安装时可给 verify 或 preview 传 --runtime 和可执行文件的绝对路径。

先用 npx --yes=false maker-ts verify 核对加载、初始化和运行阶段。截图失败时检查同一运行目录中的 invocation.json、result.json 和截图帧。按 typescript.log 定位 TS 源码，用 runtime.log 复核原始堆栈。遇到图形设备问题时保留引擎版本、分辨率和报错。

验证由项目命令直接调度。复用现有安装，保留已有绑定、用户配置和日志。
