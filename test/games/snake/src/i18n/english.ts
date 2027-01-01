import { Language_en, type TextTranslations, type ResourceTranslations } from 'maker'
import { assets } from 'maker/assets'
import type { source } from '../i18n'
import { menu } from './menu'

/**
 * @need implementation: GAME_SNAKE_IMPL
 */
export class English extends Language_en<typeof source> {
  private constructor() {
    super()
  }
  public override readonly text: TextTranslations<typeof source> = { ...menu, level: 'Level {0}' }
  public override readonly resources: ResourceTranslations<typeof source> = {
    title: assets.image.english$png,
  }
}

export class Player {
  private constructor() {}
  public static readonly nameInGame: string = 'Sam'
}
