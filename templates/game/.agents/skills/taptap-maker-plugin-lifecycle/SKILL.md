---
name: taptap-maker-plugin-lifecycle
description: 处理 TS 游戏工作区里 Maker 插件与独立 MCP 重复注册、迁移或恢复。
---

# 保持一个 Maker MCP 入口

先区分客户端的 MCP 注册和 TS 游戏工作区的 maker.json。前者决定连接，后者只记录项目 ID。项目命令使用锁定的 Maker 依赖。安装项目技能不需要注册 MCP。先核实当前客户端是否实际使用插件分发。

1. 运行 pnpm run maker plugin inspect --client codex。记录当前注册状态和该插件的来源。disabled 或 not_found 保持现状。
2. 只有插件与独立服务同时启用、用户要迁移时，才按检查结果调用 pnpm run maker plugin migrate --client codex --confirm。保存返回的变更与备份位置，再用 inspect 核实。其他客户端按其实际标识操作。
3. 连接插件后用 pnpm run maker status 核对项目 ID 和版本。插件更新走原安装渠道。项目绑定按[初始化](../taptap-maker-local/references/initialize.md)处理。
4. 用户要移除插件并恢复原注册时，确认该项确由本次迁移停用，在插件退出后使用 pnpm run maker plugin restore --client codex --confirm，复查唯一入口。保留用户自行停用的配置。
