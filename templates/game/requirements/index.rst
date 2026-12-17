游戏行为
========

.. requirement:: 游戏入口可启动
   :id: GAME_ENTRY

   入口 Game.start() 可直接调用并正常返回。

.. implementation:: 作者入口
   :id: GAME_ENTRY_IMPL
   :implements: GAME_ENTRY

   src/main.ts 中的 Game.start()。

.. verification:: 入口启动测试
   :id: GAME_ENTRY_TEST
   :implements: GAME_ENTRY_IMPL

   test/main.test.mjs 调用入口并检查正常返回。
