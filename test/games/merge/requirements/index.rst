2048
==================

.. requirement:: 2048玩法
   :id: GAME_MERGE

   移动并合并同值数字，达到 2048 获胜。棋盘滑动或方向键、WASD 移动。重开按钮或 R 恢复初始局面。

.. implementation:: 游戏入口和棋盘
   :id: GAME_MERGE_IMPL
   :implements: GAME_MERGE

   src/main.ts 绑定 src/screen.tsx 和 src/board.ts。

.. verification:: 初始状态和运行时操作
   :id: GAME_MERGE_TEST
   :implements: GAME_MERGE_IMPL

   test/main.test.ts 检查初始状态。test/verify.ts 验证向左滑动和重开。
