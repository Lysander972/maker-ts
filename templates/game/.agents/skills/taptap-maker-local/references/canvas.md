# 画布任务

按[项目上下文](project.md)核对当前绑定。先读 pnpm run maker canvas capabilities、pnpm run maker canvas model-settings 和 pnpm run maker canvas pages。按页面与画布 ID 恢复现有任务。查模板用 pnpm run maker canvas templates --q <关键词>。连接方式见[工作台](console.md)。

- 创建或修改前取得最新 revision 和节点 ID。导入素材用 pnpm run maker canvas import，替换已有卡片用 pnpm run maker canvas replace-image。传入 --page-id、--canvas-id、--revision 和 --file。替换时用 --input-file 提供含 id 的 JSON。
- 费用、模型和内容按用户授权执行。保存返回的 operation ID。用 pnpm run maker canvas status 或 pnpm run maker canvas wait 加 --operation-id 查询同一次操作。版本冲突时重读目标节点，按现状合并。保留原稿、引用链和中间卡片。
- UI 资源包用 pnpm run maker canvas ui-delivery --canvas-id <ID> --id <资源包卡ID> 取得清单。[拆分复核](../../maker-ui-bbox-workflow/SKILL.md)处理缺项，[UI 设计](../../maker-ui-workflow/SKILL.md)负责 TSX 落地。
- 视频按[输入模式](canvas-video.md)核对首尾帧。游戏所需资源按[归档规则](assets.md)处理。
