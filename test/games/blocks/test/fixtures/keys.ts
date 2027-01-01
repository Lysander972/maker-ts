import { Language_en } from 'maker'
import type { source } from '../../src/i18n.js'
const fragment = { start: 'A' } as const
export class English extends Language_en<typeof source> {
  public override readonly text = { ...fragment, ...{ start: 'B' } }
  public override readonly resources = {}
}
