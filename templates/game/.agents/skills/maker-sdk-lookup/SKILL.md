---
name: maker-sdk-lookup
description: 在编写 Maker API 调用、查阅 Lua 签名或排查声明偏移时使用。
---

在 .maker/types/api/ 搜索类名和成员名，核对重载、参数顺序和返回值。原始说明和来源见 .maker/sdk/src/sdk/facts/ 下的同名文件。运算符契约在 .maker/types/maker-operators.d.ts。用 npx --yes=false maker-ts typecheck 核实调用。平台行为以目标 Maker Runtime 的证据为准。需要重新生成声明时用 npx --yes=false maker-ts sync-sdk 读取内置快照。升级见[版本维护](../update-taptap-mcp/SKILL.md)。
