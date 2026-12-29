数独
==================

.. requirement:: 数独玩法
   :id: GAME_SUDOKU

   点格后点数字键盘或按 1-9 填数，方向键改选区，退格或 0 擦除。验证行、列和宫内冲突。重开恢复初始局面。九宫格、数字键与擦除和重开操作在横竖屏均完整可见。

.. interpretation:: 操作范围与屏幕适配
   :id: GAME_SUDOKU_INTERPRETATION
   :implements: GAME_SUDOKU

   棋盘占据主要可用空间，格子保持正方形，状态、操作和输入区域互不遮挡。冲突时保留原值和剩余空格数，提示冲突数字。

.. design:: 棋盘布局与交互
   :id: GAME_SUDOKU_DESIGN
   :implements: GAME_SUDOKU_INTERPRETATION

   按短边确定逻辑视口，横屏在棋盘右侧排布数字键，竖屏在棋盘下方排布，分宫间隔计入棋盘。用 Option 表示填入数字或擦除，写入前校验行、列、宫，捕获受检异常后显示冲突。

.. implementation:: 游戏入口和棋盘
   :id: GAME_SUDOKU_IMPL
   :implements: GAME_SUDOKU_DESIGN

   src/main.ts 绑定 src/screen.tsx 和 src/board.ts。Board 在输入时将填入和擦除转换为 Option，填数时由受检异常传递冲突数字。

.. verification:: 初始状态和运行时操作
   :id: GAME_SUDOKU_TEST
   :implements: GAME_SUDOKU_IMPL

   test/main.test.ts 检查初始状态、冲突和擦除。test/verify.ts 操作游戏格子和数字键，核对提示、剩余格数、完整解题和重开。

.. implementation:: 数独棋盘与界面操作
   :id: impl-ts-game-cases
   :implements: GAME_SUDOKU_DESIGN

   src/screen.tsx 声明布局，src/main.ts 绑定格子、数字键和擦除事件，交给 src/board.ts 处理。

.. implementation:: 填数与擦除
   :id: impl-game-install
   :implements: GAME_SUDOKU_DESIGN

   Board.enter 用 Option.fromPredicate 区分数字和擦除。Board.validate 抛出 DigitConflict，调用方捕获后显示提示并保留原值。

.. verification:: 数独完整解题
   :id: verification-ts-game-cases
   :implements: impl-ts-game-cases

   test/verify.ts 通过格子和数字键填完 51 个空格，核对成功文案和重开后的剩余格数。

.. verification:: 数字冲突与擦除
   :id: verification-game-install
   :implements: impl-game-install

   对照棋盘规则测试和 Maker Runtime，核对行、列、宫冲突的数字提示，以及冲突、改填和擦除后的格值。
