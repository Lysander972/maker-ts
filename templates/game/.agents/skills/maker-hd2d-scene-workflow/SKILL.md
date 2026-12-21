---
name: maker-hd2d-scene-workflow
description: 把六张独立透明图层接入 TS 游戏工作区，使用透视相机、深度、雾和灯光实现横版 2.5D 视差。
---

# 六层景深场景

在[画布](../taptap-maker-local/references/canvas.md)定位 build-artifacts/ 中的六层景深模板。按远到近确认六张独立图层的构图和透明区。画布工具产出的 manifest.json 记录层序与有效像素；中间层覆盖率低于 3% 或超过 92%、前景超过 35% 时，回看抠图和主角遮挡。

| 层级               | 建议 Z 坐标 | UrhoX 材质技术                                     | 作用                                   |
| ------------------ | ----------- | -------------------------------------------------- | -------------------------------------- |
| L1 天空/远月       | `+46`       | `Techniques/NoTextureUnlit.xml` 或 `DiffUnlit.xml` | 免受雾和灯光影响，锁定天空色           |
| L2 远山/天际线     | `+38`       | `Techniques/DiffAlpha.xml`                         | 自动吃满 `Zone` 远景雾                 |
| L3 中景地标/桥梁   | `+22`       | `Techniques/DiffAlpha.xml`                         | 中度雾 + 稳定视差过渡                  |
| L4 近景建筑/霓虹   | `+9.5`      | `Techniques/DiffEmissiveAlpha.xml`                 | 窗光/霓虹在夜雾中保持自发光            |
| L5 主舞台公路/角色 | `0`         | `Techniques/DiffAlpha.xml`                         | 吃路灯 `PointLight` 与车头 `SpotLight` |
| L6 前景镂空遮挡    | `-5`        | `Techniques/DiffAlpha.xml`                         | 位于主角前方，产生高速反向遮挡感       |

把选定 PNG 放在外层 assets/HD2D/。从 maker/assets 引用资源，按 docs/maker-api.md 核对 Camera、Zone、Light、材质与场景节点的实际签名。用 TS 创建场景，让透视相机观察不同深度的平面。按视场角、宽高比和每层到相机的距离设置尺寸，预留横移余量。主舞台作为角色与碰撞的基准，天空锁色，中远景随距离加雾。

运行 pnpm run build。在相同视口用 pnpm run preview 取镜头移动前、中、后的帧，确认近景位移大于远景、边缘无露白、角色可辨认。针对暗部、透明排序和灯光逐层定位，按目标设备实测帧时。
