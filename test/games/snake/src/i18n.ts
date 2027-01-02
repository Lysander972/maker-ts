import { assets } from 'maker/assets'
import {
  Language_ja,
  type LanguageSource,
  type TextTranslations,
  type ResourceTranslations,
} from 'maker'

/**
 * @need implementation: GAME_SNAKE_IMPL
 */
export const source = {
  text: { start: '开始', level: '第 {0} 关', score: '{0} 得分 {1}，{0}' },
  resources: { title: assets.image.title$png },
} satisfies LanguageSource

export class Japanese extends Language_ja<typeof source> {
  private constructor() {
    super()
  }
  public override readonly text: TextTranslations<typeof source> = { start: '開始' }
  public override readonly resources: ResourceTranslations<typeof source> = {}
}
