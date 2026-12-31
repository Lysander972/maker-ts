---
name: taptap-maker-dev-kit-guide
description: 在 TS 游戏工作区查引擎 API、类型和示例，区分内置工具、SDK 及原生运行环境。
---

# 查接口与版本

在 node_modules/maker-ts/src/sdk/public/ 查符号和重载，在 node_modules/maker-ts/src/sdk/facts/ 查原始说明。游戏逻辑放在 src/，界面参考 .maker/examples/store/src/shop.tsx 和同目录 main.ts。

使用 npm run doctor 查看内置 Maker 库版本，npm run maker -- runtime status 查看引擎版本。核对快照版本看 node_modules/maker-ts/src/sdk/maker-sdk.lock.json。用 npm run typecheck 检查实际调用。遇到偏差，记录符号、签名和运行证据交给工具仓库更新 SDK。
