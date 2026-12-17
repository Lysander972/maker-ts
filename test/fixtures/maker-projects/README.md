# Maker 项目案例

此目录保存以 Maker 项目结构组织的检查案例。每个子目录都是独立工程，包含自己的 `tsconfig.json` 和源码，可由 `CheckService` 直接检查。

案例聚焦 Maker 游戏入口、Lua 侧模块和工程配置带来的验证场景。通用规则使用统一规则集，QuillKit 基线只保留在 `../quillkit.json`，不会把原仓库的产品特定样例混入 Maker 案例。

## 案例目录

| 目录 | 场景 | 预期结果 |
| --- | --- | --- |
| `node-module-reachable` | 游戏入口通过项目源码引用 Node 内置模块 | 报告 `MK003` 并保留完整依赖路径 |
