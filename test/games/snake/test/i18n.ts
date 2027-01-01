import { I18n, Log, LogLevel } from 'maker'
import { Game as Demo } from '../src/main.js'
import { Player } from '../src/i18n/english.js'

declare const i18n: { SetLanguage(this: void, code: string): void }

/**
 * @need verification: GAME_SNAKE_TEST
 */
export class Game {
  private constructor() {}
  public static start(): void {
    const label = Demo.start().page.Find('hint')
    for (const code of ['zh_CN', 'en', 'ja']) {
      i18n.SetLanguage(code)
      label.SetText(
        I18n.text('level', 3) +
          '|' +
          I18n.text('score', Player.nameInGame, 9) +
          '|' +
          I18n.text('start'),
      )
      Log.instance.Write(LogLevel.LOG_INFO, 'I18N_RESULT=' + label.GetText())
    }
  }
}
