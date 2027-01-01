import './fixtures/english.js'
import { I18n, Log, LogLevel } from 'maker'

type LevelArguments = Parameters<typeof I18n.text<'level'>>
export type LevelRequiresArgument = Assert<['level'] extends LevelArguments ? false : true>
type Assert<Valid extends true> = Valid

/**
 * @need verification: GAME_BLOCKS_TEST
 */
export class Game {
  private constructor() {}
  public static start(): void {
    let calls: number = 0
    const next = (): number => ++calls
    Log.instance.Write(LogLevel.LOG_INFO, 'I18N_RESULT=' + I18n.text('level', 3))
    Log.instance.Write(LogLevel.LOG_INFO, 'I18N_RESULT=' + I18n.text('repeat', next()))
  }
}
