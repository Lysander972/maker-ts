数独
==================

.. requirement:: 数独玩法
   :id: GAME_SUDOKU

   在固定题面填数，验证行、列和宫内冲突。重开恢复初始局面。

.. implementation:: 游戏入口和棋盘
   :id: GAME_SUDOKU_IMPL
   :implements: GAME_SUDOKU

   src/main.ts 绑定 src/screen.tsx 和 src/board.ts。

.. verification:: 初始状态和运行时操作
   :id: GAME_SUDOKU_TEST
   :implements: GAME_SUDOKU_IMPL

   test/main.test.ts 检查初始状态。test/verify.ts 验证 Maker 按钮和重开。
