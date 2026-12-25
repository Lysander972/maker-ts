# Maker 项目案例

此目录保存以 Maker 项目结构组织的检查案例。每个子目录都是独立工程，包含自己的 `tsconfig.json` 和源码，可由 `CheckService` 直接检查。

案例聚焦 Maker 游戏入口、TypeScript 模块和工程配置带来的验证场景。通用规则样本见 [结构检查用例](../structural-rules.json)。

## 案例目录

| 目录 | 场景 | 预期结果 |
| --- | --- | --- |
| `node-module-reachable` | 游戏入口通过项目源码引用 Node 内置模块 | 由游戏工作区的 ESLint 原生方法规则负责判定具体调用 |
