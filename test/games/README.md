# Maker 小游戏

在单个游戏目录运行 `pnpm run preview` 后，按输出的“证据位于”路径打开 `.maker/verification/<运行 ID>/maker-evidence.json`，查看 `screenshots` 列出的图片。仓库的 `pnpm run test:author-flow` 使用独立临时工程，留存目录由每个用例单独打印，截图位于 `.tmp/maker-evidence-<随机后缀>/<运行 ID>/`。

在 Maker Tool 仓库根目录执行 `pnpm run games:prepare`，即可为四个案例建立共用文件链接，并按各自的 TSX 和资源更新类型索引。仓库安装脚本也调用这一入口。共享脚手架位于 `.tmp/game-template/`。游戏的 `.maker/types/index.d.ts` 直接引用仓库中的 Maker SDK 和 UI 声明。

进入下列任一目录，用 `pnpm run check` 检查工程，`pnpm test` 验证初始局面，`pnpm run build` 生成标准 Maker 产物。首次绑定与预览见各工作区的 `AGENTS.md`。

| 目录   | 游戏     | 操作                                       |
| ------ | -------- | ------------------------------------------ |
| merge  | 2048     | 滑动或方向键合并相同数字，达到 2048 获胜   |
| snake  | 贪吃蛇   | 滑动或方向键转向吃果，避开墙和身体         |
| blocks | 星屿落块 | 滑动平移、点按旋转、下滑落下，铺满行消除   |
| sudoku | 数独     | 点格后点数字或按键盘填数，填完全部空格获胜 |

在仓库根目录运行 `pnpm run test:static` 检查类型和固定局面。运行 `pnpm run test:author-flow` 在独立工程中执行 Maker Runtime 验收，核对 API 调用、滑动或点击、重开和截图。验收入口位于各案例的 `test/verify.ts`。
