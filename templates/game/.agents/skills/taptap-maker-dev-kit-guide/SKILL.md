---
name: taptap-maker-dev-kit-guide
description: 在 TS 游戏工作区查引擎 API、类型和示例，区分内置工具、SDK 及原生运行环境。
---

# 查接口与版本

在 docs/maker-api.md 查符号、重载与来源，再核对 .maker/types/ 中的声明。游戏逻辑放在 src/，界面参考 examples/store/src/shop.tsx 和同目录 main.ts。独立项目查 .maker/types/maker-sdk.d.ts，工具仓库的案例从 .maker/types/index.d.ts 进入共享声明。

使用 pnpm run maker version 查看内置 Maker 库版本，pnpm run maker runtime status 查看引擎版本。核对快照版本看 .maker/sdk/src/sdk/maker-sdk.lock.json。仅需重新生成时用 pnpm run sync-sdk 从 .maker/sdk/ 的静态事实重建手册和声明，pnpm run typecheck 检查实际调用。遇到偏差，记录符号、签名和运行证据交给工具仓库更新 SDK。
