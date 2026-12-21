---
name: seedream-ui-workflow
description: 使用 Seedream 图层分离模板按设计坐标拆分游戏 UI，保留原像素图标，向 TS 游戏工作区交付透明 PNG。
---

# Seedream 分层

1. 按[画布任务](../taptap-maker-local/references/canvas.md)在 build-artifacts/ 对应画布确定模板与原稿。用 pnpm run maker canvas model-settings 核对当前模型，复用已完成的分离任务。记录宽高和节点 ID。去字图与原稿对齐，核对数字、页签文字已移除，符号与图标仍完整。
2. 按模板的[识图配置](../maker-ui-workflow/references/recognition.md)分别取得去字图的 UI 框、原稿的文字框。记录 version=1、coordinateSpace=design-pixels、bboxFormat=xywh。文字与图形分开。
3. frame、panel、button、tab、title 按种类分批，每批最多九框。将 x、y、x+w、y+h 分别除以对应画布宽高，乘 1000 后取整。按左、上、右、下提交。用归一化框复核，交并比低于 0.5 的层重查目标。
4. 图标直接按框从去字图裁取。若亮像素保留不足四成且原框无文字，改从原稿取图。检查 Alpha 和背景是否残留控件。
5. 将选定 PNG 归档到外层 assets/ui/页面/images/，布局清单保留原稿坐标、父级和层级。接入时用[TSX 页面](../maker-ui-workflow/SKILL.md)引用，检查背景与图层重复、文字基线和窄屏布局。
