# Workspaces

此目录隔离由 TapTap Maker MCP 初始化的游戏项目，避免 Maker 项目模板、示例、引擎文档和 SDK 文件散落在工具仓库顶层。

## 当前工作区

- `maker-empty/` 是通过 Maker MCP 配套初始化流程创建的空 Maker 项目。
- Maker 工作区保留自己的 Git 仓库和项目文件。工具仓库的源码、测试与依赖仍放在上一级目录。
- 在本目录下为每个项目单独建一个子目录。用 Maker CLI 的 `init --target-dir` 指定该子目录的绝对路径，随后用 `maker_status_lite` 的 `target_dir` 核对绑定。
