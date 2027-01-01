import { Language } from 'maker'
import type { source } from '../../src/i18n.js'
export class Other extends Language<'en', typeof source> {
  public override readonly text = {}
  public override readonly resources = {}
}
