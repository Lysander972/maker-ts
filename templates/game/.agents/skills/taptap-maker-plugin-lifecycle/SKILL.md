---
name: taptap-maker-plugin-lifecycle
description: 仅在明确要求管理旧客户端的 Maker 插件或独立 MCP 注册时检查、迁移或恢复。
---

# 管理已有客户端注册

先区分客户端的 MCP 注册和 TS 游戏工作区的 maker.json。项目直接调用内置库，无需注册 MCP。maker.json 只记录项目 ID。安装技能、项目绑定和排查预览都无需更改客户端。以下以 Codex 为例。

1. 运行 pnpm run maker plugin inspect --client codex。记录当前注册状态和该插件的来源。disabled 或 not_found 保持现状。
2. 只有插件与独立服务同时启用、用户要迁移时，才按检查结果调用 pnpm run maker plugin migrate --client codex --confirm。保存返回的变更与备份位置，再用 inspect 核实。其他客户端按其实际标识操作。
3. 用 plugin inspect 复核注册，连接状态在对应客户端核实。pnpm run maker status 只报告当前项目与内置库状态。插件更新走原安装渠道。项目绑定按[初始化](../taptap-maker-local/references/initialize.md)处理。
4. 用户要移除插件并恢复原注册时，确认该项确由本次迁移停用，在插件退出后使用 pnpm run maker plugin restore --client codex --confirm，复查唯一入口。保留用户自行停用的配置。
