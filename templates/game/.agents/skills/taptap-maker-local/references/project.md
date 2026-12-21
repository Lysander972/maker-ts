# 项目上下文

在包含 src/、maker.json 和 AGENTS.md 的 TS 游戏工作区运行 pnpm run maker status。命令按 appId 核对绑定，自动定位 build-artifacts/。初次使用见[初始化](initialize.md)。

- pnpm run maker help 列出项目功能。用 pnpm run maker ui --help 查看子命令，用 pnpm run maker ui inspect --help 查看该项参数。用 pnpm run maker ui capabilities 或 pnpm run maker canvas capabilities 查看支持的操作。
- 服务命令加 --help 获取当前版本的 JSON 输入结构。例如 pnpm run maker image generate --help 会显示必填的 prompt、name、target_size。用 --input-file 指定根目录下的 JSON 文件，或用 --input 传入 JSON 对象。
- --input-file 从当前 TS 游戏工作区解析。ui inspect 的 --file 和 meta 的资源路径相对于内层，如 assets/ui/shop.ui.json。跨目录导入的本地素材使用绝对路径。
- 官方诊断及退出码会返回到项目命令。查看[升级](../../update-taptap-mcp/SKILL.md)核对依赖版本。
