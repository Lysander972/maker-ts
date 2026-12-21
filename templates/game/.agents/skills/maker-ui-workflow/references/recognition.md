# 识图输入与交付

按[画布任务](../../taptap-maker-local/references/canvas.md)读取 pnpm run maker canvas model-settings，使用当前项目实际配置的识图服务。核对页面、画布、原图卡、像素宽高和 revision。读取 pnpm run maker canvas recognition-input 获取当前节点请求。保存请求 ID 和返回值，按该节点的输入契约通过 pnpm run maker canvas recognition-result 回填。画布自动完成的节点只查状态。

核对坐标单位、越界框、文字遗漏和元素数量。对错误批次保留原始结果与修正依据，复用其余有效批次。
