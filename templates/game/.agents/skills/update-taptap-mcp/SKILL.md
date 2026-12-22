---
name: update-taptap-mcp
description: 区分内置 Maker 库、游戏引擎和 SDK 快照的版本，按升级目标核对工作区。
---

# 版本维护

在游戏根目录运行 maker-ts maker doctor 查看内置库版本。用 maker-ts maker runtime status 检查原生引擎。缺少引擎时用 maker-ts maker runtime install。明确需要更新引擎时用 maker-ts maker runtime update，Web 目标加 --target web。SDK 来源版本见 .maker/sdk/src/sdk/maker-sdk.lock.json 的 sourceVersion。maker-ts sync-sdk 核对版本锁后使用全局 SDK 重新生成声明和手册。

升级时更新全局 maker-ts，核对项目快照、许可与版本。保留原项目的 appId、源码、资源和需求记录。
