2048
==================

.. requirement:: 2048玩法
   :id: GAME_MERGE

   移动并合并同值数字，达到 2048 获胜。棋盘滑动或方向键、WASD 移动。重开按钮或 R 恢复初始局面。各格等大对齐。移动、合并与新数字出现有可见动效。

.. interpretation:: 操作范围与屏幕适配
   :id: GAME_MERGE_INTERPRETATION
   :implements: GAME_MERGE

   棋盘占据主要可用空间，格子保持正方形，状态、操作和输入区域互不遮挡。

.. design:: 棋盘布局与交互
   :id: GAME_MERGE_DESIGN
   :implements: GAME_MERGE_INTERPRETATION

   底格与数字层共享同一格距，按来源和目标插值，再显示合并与新生反馈。

.. implementation:: 游戏入口和棋盘
   :id: GAME_MERGE_IMPL
   :implements: GAME_MERGE_DESIGN

   src/main.ts 绑定 src/screen.tsx 和 src/board.ts。

.. verification:: 初始状态和运行时操作
   :id: GAME_MERGE_TEST
   :implements: GAME_MERGE_IMPL

   test/main.test.ts 检查初始状态。test/verify.ts 观察滑动中间位置，按运行时实际经过的动画时间核对目标、合并、生成位置与重开。
