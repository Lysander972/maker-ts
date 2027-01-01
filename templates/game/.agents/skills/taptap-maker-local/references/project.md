# 项目上下文

在 TS 游戏工作区根目录运行 npm run。只在需要官方操作时查 npm run maker -- --help。用 npm run maker -- doctor 查看绑定和内置版本。首次绑定见[初始化](initialize.md)。

maker-ts 自动处理项目路径和运行产物。在游戏根目录操作。用 `npm run maker -- --help` 查看当前环境可用的服务命令。本地命令的 --help 分列必填和可选参数。参考图和 --output 都相对当前游戏根目录。

直接编辑根目录 `.project/` 下的 `project.json`、`settings.json`、`i18n.json` 和 `resources.json`。编辑器按 `node_modules/maker-ts/templates/game/.maker/schemas/` 中的 JSON Schema 提示字段。`npm run check`、`npm run check:types` 和 `npm run build` 都检查配置。编译产物在游戏根目录执行 **`npm run build`**。检查时资源和界面声明只在内存中更新。运行 `build` 将最新声明和资源索引写入 `_build/types/`。`entry`、`entry@client`、`entry@server` 均相对于 `scripts/`，默认 `main.lua`。`build.asset_dirs` 使用 `../built-assets` 与 `../scripts`。构建只读取和校验配置。

maker-ts 自动适配本地和远端。已在远端时只提交，无需推送。本地开发时通过 `npm run maker -- submit` 提交并推送到远端。详见[源码与游戏交付](git.md)。

游戏逻辑和界面只写在 `src/`，测试只写在 `test/`，原始素材只放在 `assets/`。提交上传完整游戏仓库。运行包只从 `scripts/` 和 `built-assets/` 取文件。
