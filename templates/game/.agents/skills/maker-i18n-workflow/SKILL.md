---
name: maker-i18n-workflow
description: 在 Maker TS 游戏工作区配置 i18n、添加或修改多语言文案和资源变体，排查翻译冲突、占位符错误和界面译文显示问题。
---

# 多语言文案与资源

先查 `.project/i18n.json`、`src/i18n.ts` 和已有语言实现。修改一个按钮时，沿调用点找到业务键，查清其他页面是否也在使用它。

## 配置与原文

新项目默认关闭 i18n。需要输出译文时将 `enabled` 设为 `true`。按项目确定 `source_lang` 和 `target_langs`，语言码不能重复。以下示例沿用模板的 `zh_CN` 和 `en`。

在 `src/i18n.ts` 导出静态原文和默认资源。保留两个分组，空组写 `{}`。

```ts
import type { LanguageSource } from 'maker'

export const source = {
  text: { next: '下一关', level: '第 {0} 关' },
  resources: {},
} satisfies LanguageSource
```

## 英文译文

每种目标语言在整个工作区最多有一个具体实现类。需要指定译文时，复用该类，或在 `src/i18n/english.ts` 新建。按 `target_langs` 生成的类名可在构建后的 `_build/types/maker-resources.d.ts` 查到。

```ts
import { Language_en, type TextTranslations, type ResourceTranslations } from 'maker'
import type { source } from '../i18n'

export class English extends Language_en<typeof source> {
  private constructor() {
    super()
  }
  public override readonly text: TextTranslations<typeof source> = {
    next: 'Next level',
    level: 'Level {0}',
  }
  public override readonly resources: ResourceTranslations<typeof source> = {}
}
```

- 只填需要指定的译文。分文件维护时在同一个类中展开静态对象，同组内的键须唯一。仅使用 Maker 自动翻译或原生资源变体时可省去实现类。
- 位置参数从 `{0}` 连续编号。译文可以调换顺序，保留每个编号及其出现次数。重复的编号共用一个实参。
- 本地化图片时，从 `maker/assets` 导入 `assets`。例如将 `assets/image/title.png` 登记为 `source.resources.title` 的值 `assets.image.title$png`。已有 `title@en.png` 时直接复用。若英文图名为 `english.png`，在英文类的 `resources` 中填 `title: assets.image.english$png`。同一变体只用一个来源，文件格式与默认资源一致。

## 接入与验证

在使用处从 `maker` 导入 `I18n`，键用字符串字面量。以[关卡页面](../maker-ui-workflow/SKILL.md)为例，按钮写 `text={I18n.text('next')}`，在 TS 中用 `page.Find('level').SetText(I18n.text('level', level))` 更新关卡。登记标题图后，TSX 属性可写 `backgroundImage={I18n.resource('title')}`。

1. 运行 `npm run check`、`npm test` 和 `npm run build`。关闭 i18n 时按原文替换参数，启用后检查目标语言表和资源变体。
2. `translations_dir` 相对 `.project/` 解析。默认的 `i18n/en.json` 以原文为键，例如 `"第 {0} 关": "Level {0}"`。遇到冲突时按诊断对照同一原文的所有映射和已有人工译文，保留无关条目。构建生成的 `built-assets/i18n/` 供运行时读取。
3. 用项目的语言切换入口或测试用例分别验证源语言和目标语言。用 `npm run test:runtime` 断言第 3 关显示“第 3 关”和“Level 3”。用 `npm run test:visual` 查看长译文、字体缺字、换行和图片选择。
