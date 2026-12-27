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

.. requirement:: 发布截图可定位
   :id: GAME_SCREENSHOTS

   发布资料中的每个截图槽位都能定位原图或已同步的在线截图。

.. interpretation:: 截图来源
   :id: GAME_SCREENSHOTS_SCOPE
   :implements: GAME_SCREENSHOTS

   本地截图使用项目相对路径。平台同步后空路径与同索引的 HTTPS 地址对应。

.. design:: 逐槽校验
   :id: GAME_SCREENSHOTS_DESIGN
   :implements: GAME_SCREENSHOTS_SCOPE

   按 .project/project.json 的 assets.screenshots 顺序校验本地文件或两个来源中的截图地址。

.. implementation:: 截图资料
   :id: GAME_SCREENSHOTS_IMPL
   :implements: GAME_SCREENSHOTS_DESIGN

   test/project.test.ts 的 checkScreenshots 读取 .project/project.json 中的 assets 与 dc_publish_sync.baseFields，逐槽检查文件或已同步地址。

.. verification:: 发布截图测试
   :id: GAME_SCREENSHOTS_TEST
   :implements: GAME_SCREENSHOTS_IMPL

   test/project.test.ts 检查路径语法、文件存在性和已同步地址的一致性。

