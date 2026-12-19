星屿落块
==================

.. requirement:: 星屿落块玩法
   :id: GAME_BLOCKS

   点开始后滑动平移、点按旋转、下滑软降或长滑直落。铺满一行后消除，堆顶结束。暂停和重开保留按钮。

.. implementation:: 游戏入口和棋盘
   :id: GAME_BLOCKS_IMPL
   :implements: GAME_BLOCKS

   src/main.ts 绑定 src/screen.tsx 和 src/board.ts。

.. verification:: 初始状态和运行时操作
   :id: GAME_BLOCKS_TEST
   :implements: GAME_BLOCKS_IMPL

   test/main.test.ts 检查初始状态。test/verify.ts 验证点按旋转、下滑直落和重开。
