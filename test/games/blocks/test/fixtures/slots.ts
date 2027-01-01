import { Language_en } from 'maker'
import type { source } from '../../src/i18n.js'

export class English extends Language_en<typeof source> {
  public override readonly text = { level: 'Level' }
  public override readonly resources = {}
}
