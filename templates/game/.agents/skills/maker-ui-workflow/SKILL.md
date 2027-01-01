---
name: maker-ui-workflow
description: 在 Maker TS 游戏工作区新建或修改 TSX 页面、还原设计稿和切图、绑定事件、更新动态文案，验证交互和多尺寸布局。
---

# TSX 页面与交互

从 `docs/requirements/index.rst` 确定界面状态和操作结果。改已有页面时先查 TSX、加载它的 TS 代码和 `page.Find` 调用，保留仍在使用的节点 id、事件名和组件边界。

## 静态页面

在 `src/LevelPanel.tsx` 默认导出只返回静态 JSX 的页面。事件从带类型的解构参数传给控件。复用组件放在 `src/components/`。

```tsx
import type { ButtonClickHandler } from 'maker/ui'

interface Props {
  advance: ButtonClickHandler
}

export default function LevelPanel({ advance }: Props): JSX.Element {
  return (
    <Panel width="100%" height="100%" justifyContent="center" alignItems="center">
      <Label id="level" text="" />
      <Button id="next" text="下一关" onClick={advance} />
    </Panel>
  )
}
```

## 在 TS 中绑定事件

在 `src/main.ts` 的 `Game.start()` 接入页面。已有 UI 初始化时沿用项目的主题和缩放设置。下面的 `advance` 对应页面参数，`level` 对应标签 id。

```ts
import { UI, type Page } from 'maker/ui'
import LevelPanel from './LevelPanel'

export class Game {
  private constructor() {}
  public static start(): void {
    UI.Init({ theme: 'default-dark' })
    let level: number = 1
    const page: Page = UI.LoadJSON(LevelPanel, {
      advance: (): void => {
        level += 1
        refresh()
      },
    })
    const refresh = (): void => {
      page.Find('level').SetText('第 ' + level + ' 关')
    }
    refresh()
    UI.SetRoot(page.GetRoot())
  }
}
```

多语言页面参照 [i18n 模板](../maker-i18n-workflow/SKILL.md)声明原文和译文。在 TSX 和 TS 中分别从 `maker` 导入 `I18n`。按钮改用 `text={I18n.text('next')}`，`refresh` 中改用 `page.Find('level').SetText(I18n.text('level', level))`。切换语言后重新求值动态文案。TSX 只使用无参数文本和静态资源引用。

## 布局与验收

- 有设计稿或切图时按[素材流程](references/workflow.md)核对父子关系和透明边，识图时查看[识图配置](references/recognition.md)。只需切图时交付资源和位置清单。采用的图片放入 `assets/`，用 `npm run build` 刷新索引，从 `maker/assets` 导入 `assets`，例如 `backgroundImage={assets.ui.shop$png}` 对应 `assets/ui/shop.png`。
- 按[排版参数](references/layout.md)和[多尺寸适配](references/responsive.md)处理流式布局、安全区和缩放。用 `UI.GetWidth()`、`UI.GetHeight()` 获取逻辑尺寸。布局改动写回 TSX，构建生成 `.ui.json`。
- 运行 `npm run check` 和 `npm test`。在 `test/` 的交互用例中触发一次点击，断言关卡从 1 变为 2，核对标签值。用 `npm run test:runtime -- --case advance` 执行 `test/advance.ts`。
- 用 `npm run test:visual -- --case advance --width 390 --height 844` 查看点击后的画面。按本次 `maker-evidence.json` 中的 `screenshots` 打开截图，检查文字、遮挡和裁切。竖屏布局再用 320×568 复查最长译文。
