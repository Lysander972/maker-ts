---
name: ui-split
description: 把 UI 原稿分解为透明素材、文字框和绑定清单，在 TS 游戏工作区复用已有切图任务并验证资源。
---

# 切图与资源绑定

- 按[画布任务](../taptap-maker-local/references/canvas.md)找到 build-artifacts/ 中的原稿和原任务。已有 bbox.json、bindings.json 或分离图时先核对进度及缺失项。保留活动画布引用的 separated 图片。
- 记录原稿尺寸，去字后区分图标、槽位、面板、按钮、页签与标题。普通文字单独保留。参考[识别提示](scripts/prompts.json)时将示例宽高换成实际值。按[识图输入](../maker-ui-workflow/references/recognition.md)核对当前节点和请求 ID，响应丢失先查原任务。
- 按批核对原像素坐标、预排图、独立 PNG 和绑定 ID。检查透明边、粘连、重复槽位与文字残留。修复仅作用于有问题的批次。对重复图保留每个位置的实例关系。
- 资源包任务交付图片、bbox 和 bindings。接入游戏时把实际使用的 PNG 归档到外层 assets/image/ui-split/，在 TSX 中使用 maker/assets 成员。完整页面参照[设计稿还原](../maker-ui-workflow/SKILL.md)，用 pnpm run preview 构建并复核资源报告与截图。
