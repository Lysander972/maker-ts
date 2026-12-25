# 项目上下文

在 TS 游戏工作区根目录运行 npx --yes=false maker-ts --help。只在需要官方操作时查 npx --yes=false maker-ts maker --help。用 npx --yes=false maker-ts maker doctor 查看绑定和内置版本。首次绑定见[初始化](initialize.md)。

maker-ts 自动处理项目路径和运行产物。在游戏根目录操作。容器中由 Agent 直接调用会话已连接的宿主 Maker MCP。用 `npx --yes=false maker-ts maker --help` 查看工作区命令和对应的宿主工具名，按会话中的工具声明传参。本地命令的 --help 分列必填和可选参数。参考图和 --output 都相对当前游戏根目录。

直接编辑根目录 `.project/` 下的 `project.json`、`settings.json`、`i18n.json` 和 `resources.json`。编辑器按 `.maker/schemas/` 中的 JSON Schema 提示字段。`npx --yes=false maker-ts check`、`npx --yes=false maker-ts typecheck` 和 `npx --yes=false maker-ts build` 都检查配置。编译产物在游戏根目录执行 **`npx --yes=false maker-ts build`**。检查时资源和界面声明只在内存中更新。运行 `build` 将最新声明和资源索引写入 `.maker/types/`。构建成功时将 `entry`、`entry@client`、`entry@server` 指向 `build-artifacts/scripts/` 下的实际脚本，将 `build.asset_dirs` 和已有平台覆盖项指向 `../build-artifacts/assets` 与 `../build-artifacts/scripts`，保留其余配置。

maker-ts 自动适配本地和远端。已在远端时只提交，无需推送。本地开发时通过 `npx --yes=false maker-ts maker submit` 提交并推送到远端。详见[源码与游戏交付](git.md)。

游戏逻辑和界面只写在 `src/`，测试只写在 `test/`，原始素材只放在 `assets/`。提交上传完整游戏仓库。运行包只从 `build-artifacts/scripts/` 和 `build-artifacts/assets/` 取文件。
