贪吃蛇
==================

.. requirement:: 贪吃蛇玩法
   :id: GAME_SNAKE

   转向、吃果增长，碰墙或撞到蛇身结束。重开恢复初始局面。

.. implementation:: 游戏入口和棋盘
   :id: GAME_SNAKE_IMPL
   :implements: GAME_SNAKE

   src/main.ts 绑定 src/screen.tsx 和 src/board.ts。

.. verification:: 初始状态和运行时操作
   :id: GAME_SNAKE_TEST
   :implements: GAME_SNAKE_IMPL

   test/main.test.ts 检查初始状态。test/verify.ts 验证 Maker 按钮和重开。
