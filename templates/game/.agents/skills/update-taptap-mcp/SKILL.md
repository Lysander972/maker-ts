---
name: update-taptap-mcp
description: 核对 TS 游戏工作区内置 Maker 库和原生引擎版本，更新上游时验证项目接口。
---

# 版本维护

在游戏根目录运行 pnpm run maker version 查看内置库版本。用 pnpm run maker runtime status 检查原生引擎。缺少引擎时用 pnpm run maker runtime install。

Maker 库随 maker-ts 构建交付。升级时在工具仓库更新锁定的 @taptap/maker，按发行文件检查 bin/build-maker.ts 的摘要和函数补丁。运行 pnpm run build:maker、pnpm run games:prepare，核实 pnpm run maker ui capabilities、pnpm run maker image generate --help 和 pnpm run verify。保持原工作区的 appId、源码、资源与需求记录。
