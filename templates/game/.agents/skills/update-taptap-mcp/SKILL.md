---
name: update-taptap-mcp
description: 区分内置 Maker 库、游戏引擎和 SDK 快照的版本，按升级目标核对工作区。
---

# 版本维护

在游戏根目录运行 pnpm run maker version 查看内置库版本。用 pnpm run maker runtime status 检查原生引擎。缺少引擎时用 pnpm run maker runtime install。明确需要更新引擎时用 pnpm run maker runtime update，Web 目标加 --target web。SDK 来源版本见 .maker/sdk/src/sdk/maker-sdk.lock.json 的 sourceVersion。pnpm run sync-sdk 只从工作区快照重新生成声明和手册。

Maker 库随 maker-ts 构建交付。升级时在工具仓库更新锁定的 @taptap/maker，按发行文件检查 bin/build-maker.ts 的摘要和函数补丁。核对上游许可和第三方声明，同步公开页面、README 和技能中的版本与许可。安装依赖时已生成库，修改构建补丁后用 pnpm run build:maker 重建。用 pnpm run games:prepare 同步仓库案例，核实 pnpm run maker ui capabilities、pnpm run maker image generate --help 和 pnpm run verify。已生成的独立游戏项目保留交付时的库。更新时核对对应版本的模板差异与许可，保留原项目的 appId、源码、资源与需求记录。
