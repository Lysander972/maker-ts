数独
==================

.. requirement:: 数独玩法
   :id: GAME_SUDOKU

   点格后点数字键盘或按 1-9 填数，方向键改选区，退格或 0 擦除。验证行、列和宫内冲突。重开恢复初始局面。九宫格、数字键与擦除和重开操作在横竖屏均完整可见。

.. interpretation:: 操作范围与屏幕适配
   :id: GAME_SUDOKU_INTERPRETATION
   :implements: GAME_SUDOKU

   棋盘占据主要可用空间，格子保持正方形，状态、操作和输入区域互不遮挡。

.. design:: 棋盘布局与交互
   :id: GAME_SUDOKU_DESIGN
   :implements: GAME_SUDOKU_INTERPRETATION

   按短边确定逻辑视口，横屏在棋盘右侧排布数字键，竖屏在棋盘下方排布，分宫间隔计入棋盘。

.. implementation:: 游戏入口和棋盘
   :id: GAME_SUDOKU_IMPL
   :implements: GAME_SUDOKU_DESIGN

   src/main.ts 绑定 src/screen.tsx 和 src/board.ts。

.. verification:: 初始状态和运行时操作
   :id: GAME_SUDOKU_TEST
   :implements: GAME_SUDOKU_IMPL

   test/main.test.ts 检查初始状态。test/verify.ts 检查首尾格和九个数字键，点格填数后重开。
