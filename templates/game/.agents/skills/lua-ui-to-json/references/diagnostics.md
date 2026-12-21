# 按故障定位

先核对本次构建产物。已绑定项目可按[项目上下文](../../taptap-maker-local/references/project.md)运行 pnpm run maker ui inspect --file assets/ui/shop.ui.json 和 pnpm run maker ui check --file assets/ui/shop.ui.json。替换为实际页面。--file 相对 build-artifacts/。

- 缺节点时对照 TSX 中的组件、id、父级和注册信息。核对页面导入与 UI.LoadJSON 所用组件一致。
- 缺图时查外层 assets/、maker/assets 成员、.maker/asset-report.json、输出文件和 .meta。裁剪启用时核对动态资源是否登记。
- 偏移时核对原始设计尺寸、父容器和安全区。使用[布局参考](../../maker-ui-workflow/references/layout.md)，在相同帧检查两种尺寸。
- 点击无响应时核对参数类型、回调绑定、禁用状态和遮挡。用业务标记与实际截图分别验收。
