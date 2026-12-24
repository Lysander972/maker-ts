游戏行为
========

.. requirement:: 游戏入口可启动
   :id: GAME_ENTRY

   入口 Game.start() 可直接调用并正常返回。

.. interpretation:: 启动条件
   :id: GAME_ENTRY_SCOPE
   :implements: GAME_ENTRY

   启动时无需传入参数，执行期间不抛出异常。

.. design:: 同步启动入口
   :id: GAME_ENTRY_DESIGN
   :implements: GAME_ENTRY_SCOPE

   在 src/main.ts 导出 Game 类，以静态 start() 方法启动游戏。

.. implementation:: 作者入口
   :id: GAME_ENTRY_IMPL
   :implements: GAME_ENTRY_DESIGN

   src/main.ts 中的 Game.start()。

.. verification:: 入口启动测试
   :id: GAME_ENTRY_TEST
   :implements: GAME_ENTRY_IMPL

   test/main.test.ts 调用入口并检查正常返回。

.. needtable::
