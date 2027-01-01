贪吃蛇
==================

.. requirement:: 贪吃蛇玩法
   :id: GAME_SNAKE

   滑动或方向键、WASD 转向并可开局，吃果增长，碰墙或撞到蛇身结束。空格或 P 暂停。重开恢复初始局面。棋盘居中占据主体，操作区与状态区在横竖屏均完整可见。

.. interpretation:: 操作范围与屏幕适配
   :id: GAME_SNAKE_INTERPRETATION
   :implements: GAME_SNAKE

   棋盘占据主要可用空间，格子保持正方形，状态、操作和输入区域互不遮挡。

.. design:: 棋盘布局与交互
   :id: GAME_SNAKE_DESIGN
   :implements: GAME_SNAKE_INTERPRETATION

   用同一格距布置棋盘，区分蛇头、身体和果实。

.. implementation:: 游戏入口和棋盘
   :id: GAME_SNAKE_IMPL
   :implements: GAME_SNAKE_DESIGN

   src/main.ts 绑定 src/screen.tsx 和 src/board.ts。开始按钮和底图使用类型化翻译。英文实现合并分块数据，日文只翻译开始按钮。

.. verification:: 初始状态和运行时操作
   :id: GAME_SNAKE_TEST
   :implements: GAME_SNAKE_IMPL

   test/main.test.ts 检查初始状态。test/verify.ts 验证转向、开局、棋盘范围和重开。test/i18n.ts 在同一页面切换中、英、日，检查重复参数、译文顺序和缺译时的原文。
