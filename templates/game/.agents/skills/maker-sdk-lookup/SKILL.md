---
name: maker-sdk-lookup
description: 在编写 Maker API 调用、查阅 Lua 签名或排查声明偏移时使用。
---

在项目根目录 docs/maker-api.md 搜索类名和成员名。冒号表示实例调用，点表示静态调用。核对重载、参数顺序和返回值，再对照 .maker/types/maker-sdk.d.ts 编写 TypeScript。示例游戏从 .maker/types/index.d.ts 进入共享声明。运算符契约在 .maker/types/maker-operators.d.ts。执行 pnpm run sync-sdk 从内置事实重建手册和声明，检查差异并运行 pnpm run typecheck。
