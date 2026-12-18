# Maker Tool

**Maker Tool 是一套以 AI 为一等公民的 TapTap Maker 游戏开发工具链。** 你用自然语言描述玩法，AI 负责编写代码、验证游戏规则，并根据你的反馈调整实现。

> 玩家掉下悬崖后，回到上一个点亮的存档点。如果还没点亮过存档点，就回到出生地。

这就是一个完整的玩法需求。你决定玩家在哪里复活，AI 负责记录存档点、调用 Maker 的位置接口，并测试两种复活情形。

## 为什么让 AI 用 TypeScript 开发

Maker Tool 将 Maker API 整理成 TypeScript 类型声明，为 AI 提供一个能随时检查代码的开发环境。AI 可以充分利用丰富的 TypeScript 训练语料，用类型清晰地表达游戏状态、事件和界面数据。

以复活为例，设置角色位置需要完整的三维坐标。如果 AI 只传入了横坐标，类型检查就会指出出错的代码和所需的类型。AI 可以在运行游戏前修正这类错误，再用测试验证角色是否回到了正确的地点。这两层检查让 AI 生成的代码更可靠。

## 从源码到 Maker 游戏

工具链采用确定性的单向编译设计。AI 用 TypeScript 编写游戏逻辑，用 TSX 描述界面。按这一设计，编译器会把它们分别转换为 Maker 可直接运行和上传的 Lua 脚本与 UI JSON 文件。相同的源码和构建配置会生成一致的结果。

当前版本支持项目初始化、API 查询、类型检查和自动化测试。单向编译是下一阶段的开发目标。

## 快速开始

需要 Node.js 24.11.1 或更高版本、pnpm 11.1.2 和 Git。

以下示例假设仓库目录名为 `Maker`。在仓库根目录打开 PowerShell，创建与仓库同级的游戏项目 `my-game`。

```powershell
pnpm install --frozen-lockfile
New-Item -ItemType Directory -Path ../my-game
Set-Location ../my-game
node ../Maker/bin/maker-tool.mjs init
pnpm install --frozen-lockfile
pnpm run check
pnpm test
```

检查和入口测试通过后，用 AI 编程工具打开 `my-game`，描述你想实现的第一个玩法。项目已包含 Maker API 手册、类型声明和可运行的测试示例。

## 游戏项目命令

| 命令                 | 用途                                                        |
| -------------------- | ----------------------------------------------------------- |
| `pnpm run typecheck` | 检查游戏源码与 Maker API 的类型是否匹配                     |
| `pnpm run check`     | 检查类型、代码格式、循环依赖以及游戏入口引入的 Node.js 模块 |
| `pnpm run build`     | 把 TS、TSX 和资源生成到 Maker 工程                          |
| `pnpm run dev`       | 修改源码或资源后自动重建                                    |
| `pnpm run preview`   | 在已绑定的 Maker 工程中运行并截图                           |
| `pnpm run verify`    | 构建并在 Maker Runtime 中运行无头验证                       |
| `pnpm test`          | 运行 `test/` 下的测试                                       |
| `pnpm run sync-sdk`  | 从项目内置的 SDK 快照重新生成类型声明和 API 手册            |

完整购买流程见[商店示例](templates/game/examples/store/README.md)。

## SDK 参考

可以直接浏览仓库中的 [Maker API 类型声明](src/sdk/maker-sdk.d.ts)、[Lua 运算符类型](src/sdk/maker-operators.d.ts) 和 [SDK 版本信息](src/sdk/maker-sdk.lock.json)。
