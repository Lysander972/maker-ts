---
name: maker-sdk-lookup
description: 在编写 Maker API 调用、查阅 Lua 签名或排查声明偏移时使用。
---

在 node_modules/maker-ts/src/sdk/public/ 搜索类名和成员名，核对重载、参数顺序和返回值。原始说明和来源见 node_modules/maker-ts/src/sdk/facts/ 下的同名文件。运算符契约在 node_modules/maker-ts/src/sdk/maker-operators.d.ts。用 npm run check:types 核实调用。平台行为以目标 Maker Runtime 的证据为准。升级见[版本维护](../update-taptap-mcp/SKILL.md)。
