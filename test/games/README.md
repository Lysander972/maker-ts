# maker-ts 小游戏源码

用 TypeScript 实现规则和输入，用 TSX 描述界面。

| 游戏                | 操作                                               | 棋盘规则                        | 游戏入口                      | 界面                                |
| ------------------- | -------------------------------------------------- | ------------------------------- | ----------------------------- | ----------------------------------- |
| [2048](merge/)      | 滑动或用方向键合并相同数字，凑出 2048              | [board.ts](merge/src/board.ts)  | [main.ts](merge/src/main.ts)  | [screen.tsx](merge/src/screen.tsx)  |
| [贪吃蛇](snake/)    | 转向吃果，避开墙和自己的身体                       | [board.ts](snake/src/board.ts)  | [main.ts](snake/src/main.ts)  | [screen.tsx](snake/src/screen.tsx)  |
| [方块消行](blocks/) | 按住左右拖动平移，下拖加速，轻点旋转，铺满整行消除 | [board.ts](blocks/src/board.ts) | [main.ts](blocks/src/main.ts) | [screen.tsx](blocks/src/screen.tsx) |
| [数独](sudoku/)     | 选中空格后点数字或用键盘填数，完成棋盘             | [board.ts](sudoku/src/board.ts) | [main.ts](sudoku/src/main.ts) | [screen.tsx](sudoku/src/screen.tsx) |

在工具仓库根目录运行 `pnpm install --frozen-lockfile` 后，进入本目录执行 `node --import=tsx --test */test/main.test.ts` 测试四个游戏的初始局面。在完整 TS 游戏工作区中运行 `npm ci --include=dev` 安装依赖，运行 `npm test` 检查游戏规则。在游戏根目录运行 `npx --yes=false maker-ts verify --case verify` 执行 `test/verify.ts`，缺少 Web 引擎和验收资源时会自动安装。例如，2048 可用 `npx --yes=false maker-ts verify --case verify --expect PASS_merge` 核对断言。可从[方块消行的 Source Map 示例](https://lysander972.github.io/maker-ts/#source-map)追踪画面刷新、落点计算和碰撞判断。

