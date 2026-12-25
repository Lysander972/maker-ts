# 项目上下文

在 TS 游戏工作区根目录运行 npx --yes=false maker-ts --help。只在需要官方操作时查 npx --yes=false maker-ts maker --help。用 npx --yes=false maker-ts maker doctor 查看绑定和内置版本。首次绑定见[初始化](initialize.md)。

maker-ts 自动处理项目路径和运行产物。无需进入产物目录或调用独立 Maker MCP。命令的 --help 分列必填和可选参数。参考图和 --output 都相对当前游戏根目录。

直接编辑根目录 `.project/` 下的 `project.json`、`settings.json`、`i18n.json` 和 `resources.json`。编辑器按 `.maker/schemas/` 中的 JSON Schema 提示字段。`npx --yes=false maker-ts check`、`npx --yes=false maker-ts typecheck` 和 `npx --yes=false maker-ts build` 都检查配置。编译产物在游戏根目录执行 **`npx --yes=false maker-ts build`**。检查与构建自动对齐入口和资源目录。构建成功时将 `entry`、`entry@client`、`entry@server` 指向 `build-artifacts/scripts/` 下的实际脚本，将 `build.asset_dirs` 和已有平台覆盖项指向 `../build-artifacts/assets` 与 `../build-artifacts/scripts`，保留其余配置。

Linux 项目根目录存在 `.cli/UrhoXRuntime` 时，`npx --yes=false maker-ts build` 在编译成功后调用平台 build 刷新 `dist/`。云端需要提交时使用 `npx --yes=false maker-ts maker submit --message "说明"`，只在当前仓库提交，保留 Git 钩子，无需推送。

游戏逻辑和界面只写在 `src/`，测试只写在 `test/`，原始素材只放在 `assets/`。提交上传完整游戏仓库。运行包只从 `build-artifacts/scripts/` 和 `build-artifacts/assets/` 取文件。
