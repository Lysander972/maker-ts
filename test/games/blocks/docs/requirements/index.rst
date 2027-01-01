方块消行
==================

.. requirement:: 方块消行玩法
   :id: GAME_BLOCKS

   方块消行在按住拖动时平移、下滑软降，点按旋转。鼠标悬停、松开或取消后移动不控制落块。铺满一行后消除，堆顶结束。保留暂停和重开。

.. interpretation:: 操作范围与屏幕适配
   :id: GAME_BLOCKS_INTERPRETATION
   :implements: GAME_BLOCKS

   棋盘占据主要可用空间，格子保持正方形，状态、操作和输入区域互不遮挡。

.. design:: 棋盘布局与交互
   :id: GAME_BLOCKS_DESIGN
   :implements: GAME_BLOCKS_INTERPRETATION

   以按下的指针及实际格距判定拖动，在释放、取消和暂停时结束手势。棋盘标示当前落点。

.. implementation:: 游戏入口和棋盘
   :id: GAME_BLOCKS_IMPL
   :implements: GAME_BLOCKS_DESIGN

   src/main.ts 绑定 src/screen.tsx 和 src/board.ts。关闭多语言时直接使用带参数的原文。

.. verification:: 初始状态和运行时操作
   :id: GAME_BLOCKS_TEST
   :implements: GAME_BLOCKS_IMPL

   test/main.test.ts 检查初始状态。test/verify.ts 验证悬停、按住拖动、释放、取消、点按旋转、自动下落和重开。test/i18n.ts 验证同一参数重复出现时只求值一次，运行包不包含翻译表。
