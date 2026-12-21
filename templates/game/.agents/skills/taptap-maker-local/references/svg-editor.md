# SVG 画板和资源交付

运行 pnpm run maker svg capabilities，使用 pnpm run maker svg context 取得画布和所选画板。对已有画板先运行 pnpm run maker svg inspect --canvas-id <画布ID> --node-id <节点ID>，保留图层 ID、锚点和版本。按实际目标选 patch-layer、set-pivots 或 duplicate。修改前核实当前 revision，避免覆盖并行编辑。

使用 pnpm run maker svg validate --file <文件> --profile static 检查静态图，分层、骨骼和动画按能力选 layered、rigged、animated。用 pnpm run maker svg render --file <文件> --out <PNG> --transparent 查看真实像素。活动画板使用 snapshot-diff 对比改动。接入游戏时按[资源归档](assets.md)保存导出文件，检查视口裁切和缩放效果。
