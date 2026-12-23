/**
 * @need verification: verification-public-site
 */
import { UI } from 'maker/ui'
import { log, LOG_INFO } from 'maker'
import Shop from './shop'

export class Game {
  private constructor() {}
  public static start(): void {
    UI.Init({ theme: 'default-dark' })
    let calls = 0
    const page = UI.LoadJSON(Shop, {
      purchase: () => {
        calls++
        log.Write(LOG_INFO, 'buy called')
      },
    })
    UI.SetRoot(page.GetRoot())
    page.Find('buy').OnClick()
    page.Find('trace').SetText('Clicks: 1    Callbacks: ' + String(calls))
    if (calls > 0) page.Find('status').SetText('Purchased')
  }
}
