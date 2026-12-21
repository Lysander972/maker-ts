---
name: maker-ui-bbox-workflow
description: 在 TS 游戏工作区运行或复核 Maker 的 UI 拆分和拼装模板，修复缺图、错位和素材关联，再交付 TSX。
---

# 复核 UI 拆分和拼装

1. 按[画布任务](../taptap-maker-local/references/canvas.md)定位内层 build-artifacts/、原设计稿卡、分组和 revision。先查 pnpm run maker canvas ui-delivery --canvas-id <ID> --id <资源包卡ID>。已交付时直接复核。模板示例图仅用于明确的示例任务。
2. 从 pnpm run maker canvas inspect 核对当前分组、节点和已完成阶段。完整执行时按 pnpm run maker canvas run --help 传页面、画布、revision 和分组输入，按实际模板核对识图、预排、分离、切图、组装和 meta。付费操作按授权使用 --allow-paid。记下 operation ID，中断后查询原操作。
3. 逐批看原稿、去字图、分离图和导出 PNG。对照 assembly-map.json 的 adaptation 和 review 检查粘连、透明边、漏字、被裁图标、场景物件误入 HUD。底图保持独立，普通文字用 Label。只重做出错的分离批次，分类错误才回到识图。
4. 需要重新组装时使用 pnpm run maker canvas assemble-ui --canvas-id <ID> --id <资源包卡ID> --new-version。检查三个 review 列表、meta 状态和引用错误。ASSEMBLY_BUSY 时查原操作，NON_PNG_SOURCE 用 --design-png 传同尺寸 PNG，ART_TEXT_UNMAPPED 核实文字选择。
5. 仅切图时交付确认后的 PNG。需要界面时将资源放回外层 assets/，依据位置和父子关系按[TSX 流程](../maker-ui-workflow/SKILL.md)落地。画布 JSON 留作对照，构建后以两种视口检查。
