---
name: maker-project-check
description: 检查 TS 游戏工作区的模块职责、资源依赖、重复文件与包体，按需发布 Maker 项目检查报告。
---

# 检查源码与实际产物

1. 在根目录读 requirements/index.rst 和 src/main.ts，执行 pnpm run check、pnpm test、pnpm run build。记录 .maker/asset-report.json 的来源、目标和大小。先处理构建失败，避免检查旧产物。
2. 按[项目上下文](../taptap-maker-local/references/project.md)核对绑定，运行以下命令。

       pnpm run maker project-check capabilities
       pnpm run maker project-check collect

3. 有脚本位置时用 pnpm run maker trace scripts/main.lua:46，换成实际文件、行和列。按同次构建的 .lua.map 回查 TS，保留未映射的引擎帧。按职责归组每个收集到的脚本。UI 节点从 assets/ui/ 的相对路径回到 src/ 下同名 TSX。区分官方库与业务模块。
4. 结合 config/assets.ts 的 prune.keep、images.exclude、动态索引、依赖文件和 .meta 核对引用。优先改源资源或配置，用 pnpm run verify 自动构建并按 localBytes 对比同项目脚本和资源大小。
5. 用户需要工作台报告时，按 capabilities 契约填写分析，保留本次 factsRevision 和 resultRevision。使用 pnpm run maker project-check publish --input-file <分析文件>，再用 pnpm run maker project-check show 复核。若版本冲突，重新收集变动部分。

## 素材判断

- 未发现静态引用只是候选。检查动态拼接、UUID、预加载/目录加载、场景/材质依赖、
  编辑器和活动画布引用；同名文件只证明有线索，不能证明具体文件已使用。
  未核实的资源保留为待核对，不给“可以删除”的确定结论。
- 完全重复由 CLI 的字节数和 SHA-256 识别，不等同视觉相似或可直接释放空间。
  合并前仍需核对不同 UUID、加载路径和各自用途。
- 图片长边超过 2048 px 为中高风险，超过 4096 px 为高风险；说明实际用途，
  大背景和图集可能合理。宽 × 高 × 4 只是单层 RGBA 估算，不是实测显存。
- 目录按用途/业务模块判断，不能仅凭文件数量判定“不合理”。大量直接堆在
  assets/image 的混合素材，应结合内容建议 UI 模块、角色、场景、音效等分类。
  区分运行素材、创作原稿、历史备份、缓存和活动画布；创作资料可以在游戏之外。
  Git 忽略规则不等于构建排除规则。整理建议注明引用、meta/UUID 与构建配置影响，
  不移动工具管理的活动画布文件，也不自动删资源或修改加载代码。
