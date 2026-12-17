# Maker Tool

Maker Tool 是面向 TapTap Maker 游戏开发者的 TypeScript 工具链。它从 Maker 的 Lua API 声明生成类型定义和可搜索的 API 手册，让你在编辑器里查看方法签名，在运行游戏前发现参数类型错误和不适用于游戏环境的 Node.js 依赖。

## 快速开始

需要 Node.js 24.11.1 或更高版本、npm 和 Git。

以下示例假设仓库目录名为 `Maker`。在仓库根目录打开 PowerShell，创建与仓库同级的游戏项目 `my-game`。

```powershell
npm ci
New-Item -ItemType Directory -Path ../my-game
Set-Location ../my-game
node ../Maker/bin/maker-tool.mjs init
npm ci
npm run check
npm test
```

看到检查结果为零个问题、入口测试通过，就可以用编辑器打开 `my-game`。游戏入口是 `src/main.ts`，对应的测试在 `test/main.test.mjs`。

## 在 TypeScript 中使用 Maker API

假设你想把一个场景节点放到出生点并启用它。在 `my-game/src/Spawn.ts` 中写入以下代码。

```ts
import type { Node, Vector3 } from 'maker'

export class Spawn {
  private constructor() {}

  public static place(node: Node, position: Vector3): void {
    node.SetPosition(position)
    node.SetEnabled(true)
  }
}
```

在 `my-game` 中运行 `npm run typecheck`。试着把 `node.SetPosition(position)` 改成 `node.SetPosition(position.x)`，TypeScript 会指出这里需要完整的 `Vector3`，单个坐标是 `number`。

在 `docs/maker-api.md` 搜索 `Node:SetPosition` 可以查到 Lua 签名和原始声明位置。在编辑器里跳转到 `SetPosition` 的定义，可以查看对应的 TypeScript 声明。

## 游戏项目命令

| 命令 | 用途 |
| --- | --- |
| `npm run typecheck` | 检查游戏源码与 Maker API 的类型是否匹配 |
| `npm run check` | 检查类型、代码格式、循环依赖以及游戏入口引入的 Node.js 模块 |
| `npm test` | 运行 `test/` 下的测试 |
| `npm run sync-sdk` | 从项目内置的 SDK 快照重新生成类型声明和 API 手册 |

## SDK 参考

可以直接浏览仓库中的 [Maker API 类型声明](src/sdk/maker-sdk.d.ts)、[Lua 运算符类型](src/sdk/maker-operators.d.ts) 和 [SDK 版本信息](src/sdk/maker-sdk.lock.json)。
