# Workspaces

此目录隔离由 TapTap Maker MCP 初始化的游戏项目，避免 Maker 项目模板、示例、引擎文档和 SDK 文件散落在工具仓库顶层。

## 当前工作区

- `maker-empty/` 是通过 Maker MCP 配套初始化流程创建的空 Maker 项目。
- Maker 工作区保留自己的 Git 仓库和项目文件。工具仓库的源码、测试与依赖仍放在上一级目录。
- 本目录用于维护标准工程和 SDK 参考资料。开发游戏时，在对应 TS 游戏工作区根目录运行 `maker-ts init`，用 `maker-ts maker doctor` 核对绑定。maker-ts 自动管理运行产物。
