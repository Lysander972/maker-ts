数独
==================

.. requirement:: 数独玩法
   :id: GAME_SUDOKU

   点格后点数字键盘或按 1-9 填数，方向键改选区，退格或 0 擦除。验证行、列和宫内冲突。重开恢复初始局面。

.. implementation:: 游戏入口和棋盘
   :id: GAME_SUDOKU_IMPL
   :implements: GAME_SUDOKU

   src/main.ts 绑定 src/screen.tsx 和 src/board.ts。

.. verification:: 初始状态和运行时操作
   :id: GAME_SUDOKU_TEST
   :implements: GAME_SUDOKU_IMPL

   test/main.test.ts 检查初始状态。test/verify.ts 验证点格填数和重开。
