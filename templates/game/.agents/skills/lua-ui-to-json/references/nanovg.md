# NanoVG 自绘内容

拆出坐标系、路径、填充、裁剪、变换、字体与渲染顺序。记录参考输入和绘制边界。固定装饰可采用已有透明素材，动态绘制从 docs/maker-api.md 和 .maker/types/ 查询可用接口。

pnpm run maker ui nanovg-adapter 可用于核对适配器的输入格式。游戏侧以 TS 实现可用的绘制逻辑，TSX 提供布局与挂点。缺少绑定时列出具体接口和受影响图形。以同一视口的参考图与 pnpm run preview 截图比较文字基线、裁剪边界、旋转中心和 Alpha。
