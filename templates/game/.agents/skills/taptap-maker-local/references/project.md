# 项目上下文

在 TS 游戏工作区根目录运行 maker-ts --help。只在需要官方操作时查 maker-ts maker --help。用 maker-ts maker doctor 查看绑定和内置版本。首次绑定见[初始化](initialize.md)。

maker-ts 自动处理项目路径和运行产物。无需进入产物目录或调用独立 Maker MCP。命令的 --help 提供请求字段，按 required 填写。--input-file、参考图、meta 的路径都相对当前游戏根目录。

在 config/ 下编辑 project.ts、settings.ts、i18n.ts、resources.ts 和 assets.ts 的静态常量。保留声明类型，用 maker-ts check 查看字段错误。maker-ts build 自动生成配置和资源清单。游戏界面只编辑 src/ 下的 TSX，运行 maker-ts preview 查看效果。
