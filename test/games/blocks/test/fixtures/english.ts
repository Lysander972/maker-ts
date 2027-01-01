import { Language_en } from 'maker'
import type { source } from '../../src/i18n.js'
/**
 * @need verification: GAME_BLOCKS_TEST
 */
export abstract class Base extends Language_en<typeof source> {}
export class English extends Base {
  public override readonly text = { start: 'Start', level: 'Level {0}' }
  public override readonly resources = {}
}
