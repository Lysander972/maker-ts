---
name: maker-ui-workflow
description: 在 TS 游戏工作区把设计稿、已有切图还原为可维护的 TSX 页面，验证布局和交互。
---

# 从设计稿到 TSX

先查 requirements/index.rst 确定交付范围。只要切图时交付资源和位置清单。已有 TSX 时从对应页面开始，保存节点 id、事件参数和组件边界。首次接入参考 .maker/examples/store/src/shop.tsx 与同目录 main.ts。

1. 按[素材流程](references/workflow.md)核对原稿、背景、透明图片、文字与父子关系。检查[识图配置](references/recognition.md)。
2. 将选定图片放入外层 assets/，保留资源相对路径。元数据由构建管理。运行 npx --yes=false maker-ts build 刷新资源表。按 maker/assets 的成员补全引用文件。
3. 在 src/ 下写返回静态 JSX 的 TSX 页面。查[排版参数](references/layout.md)与[多尺寸适配](references/responsive.md)。复用控件放在 src/components/。事件通过类型化参数交给 TS，动态内容由 TS 在加载后更新。

       import { assets } from 'maker/assets'
       import type { ButtonClickHandler } from 'maker/ui'

       interface Props {
         buy: ButtonClickHandler
       }

       export default function Shop({ buy }: Props) {
         return (
           <Panel width="100%" height="100%" backgroundImage={assets.ui.shop$png}>
             <Button id="buy" text="购买" onClick={buy} />
           </Panel>
         )
       }

   示例图片对应 assets/ui/shop.png。在 TS 中从 maker/ui 导入 UI，用 UI.LoadJSON(Shop, { buy }) 绑定实际回调。编辑 src/pages/shop.tsx 后用 npx --yes=false maker-ts preview 核对画面。

4. 运行 npx --yes=false maker-ts check 和 npm test。用 npx --yes=false maker-ts preview 核对重叠、裁切、文字、点击和状态变化。界面只改 TSX。
