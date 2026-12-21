---
name: maker-ui-workflow
description: 在 TS 游戏工作区把设计稿、已有切图或画布交付还原为可维护的 TSX 页面，验证布局和交互。
---

# 从设计稿到 TSX

先查 requirements/index.rst 确定交付范围。只要切图时交付资源和位置清单。已有 TSX 时从对应页面开始，保存节点 id、事件参数和组件边界。首次接入参考 examples/store/src/shop.tsx 与同目录 main.ts。

1. 按[素材流程](references/workflow.md)核对原稿、背景、透明图片、文字与父子关系。使用官方画布时按[项目上下文](../taptap-maker-local/references/project.md)定位 build-artifacts/。检查[识图配置](references/recognition.md)。
2. 将选定图片放入外层 assets/，保留资源相对路径和 .meta。运行 pnpm run build 刷新资源表。按 maker/assets 的成员补全引用文件。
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

   示例图片对应 assets/ui/shop.png。在 TS 中从 maker/ui 导入 UI，用 UI.LoadJSON(Shop, { buy }) 绑定实际回调。检查后再编译，src/pages/shop.tsx 对应 build-artifacts/assets/ui/pages/shop.ui.json。

4. 运行 pnpm run typecheck、pnpm run check、pnpm test 和 pnpm run build。使用 pnpm run maker ui check --file assets/ui/pages/shop.ui.json 核对生成文件。0.0.47 的检查器会将 $开头的 TSX 事件引用报告为 UI_CALLBACK。逐项对照 TSX 参数、UI.LoadJSON 回调和实际点击结果，保留原始诊断。按[预览](../taptap-maker-local/references/preview.md)检查重叠、裁切、文字、点击和状态变化。修正落在 TSX 或 TS。
5. 需要验往返时记录源文件差异，运行 pnpm run import -- assets/ui/pages/shop.ui.json。该命令会写回 TSX，保留 .maker/ui-references/，比较重建后的布局与资源引用。
