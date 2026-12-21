---
name: maker-sdk-lookup
description: 在编写 Maker API 调用、查阅 Lua 签名或排查声明偏移时使用。
---

在项目根目录 docs/maker-api.md 搜索类名和成员名。冒号表示实例调用，点表示静态调用。核对重载、参数顺序和返回值，再对照 .maker/types/maker-sdk.d.ts 编写 TypeScript。工具仓库中的示例游戏从 .maker/types/index.d.ts 进入共享声明。运算符契约在 .maker/types/maker-operators.d.ts。用 pnpm run typecheck 核实调用。平台行为以目标 Maker Runtime 的证据为准。需要重新生成声明时用 pnpm run sync-sdk 读取内置快照。升级见[版本维护](../update-taptap-mcp/SKILL.md)。
