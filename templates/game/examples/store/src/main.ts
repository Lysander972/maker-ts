import { assets } from 'maker/assets'
import { cache, LOG_INFO, log, Vector3, type File } from 'maker'
import { UI } from 'maker/ui'
import { store, type PurchaseResult } from 'maker/native/store-state'
import shop from './shop.jsx'

// @need implementation: impl-maker-store-sample
export class Game {
  private constructor() {}
  public static start(): void {
    UI.Init({ theme: 'default-dark' })
    let clicks: number = 0
    const handlers: MakerPageEvents['ui/shop.ui.json'] = {
      purchase: (sender: MakerRuntimeButton): void => {
        if (sender !== button) return
        clicks++
        const result: PurchaseResult = store.Purchase(price)
        sender.SetDisabled(true)
        if (result === 'insufficient') status.SetText('Not enough coins.')
        else {
          balance.SetText(String(store.GetBalance()) + ' coins')
          status.SetText('Purchase complete.')
        }
      },
    }
    const page: MakerUiInstance = UI.LoadJSON(shop, handlers)
    UI.SetRoot(page.GetRoot())
    const button: MakerRuntimeButton = page.Find('buy')
    const balance: MakerRuntimeLabel = page.Find('balance')
    const status: MakerRuntimeLabel = page.Find('status')
    const priceFile: File = cache.GetFile(assets['data/price.txt'])
    const price: number = Number(priceFile.ReadString())
    priceFile.Close()
    const wallet: File = cache.GetFile(assets['data/balance.txt'])
    const initial: number = Number(wallet.ReadString())
    wallet.Close()
    store.SetBalance(initial)
    const product: MakerRuntimeLabel = page.Find('product')
    product.SetText(store.GetProduct())
    button.SetText('Buy for ' + String(price) + ' coins')
    balance.SetText(String(store.GetBalance()) + ' coins')
    button.OnClick()
    button.OnClick()
    if (clicks !== 1 || !button.IsDisabled() || price !== 30) return
    if (page.Find('title').props.id !== 'title' || Vector3(3, 4, 0).Length() !== 5) return
    if (product.GetText() !== "Starlight Expedition Collector's Backpack") return
    if (
      initial === 20 &&
      store.GetBalance() === 20 &&
      balance.GetText() === '20 coins' &&
      status.GetText() === 'Not enough coins.'
    )
      log.Write(LOG_INFO, 'STORE_ASSERT_INSUFFICIENT')
    if (
      initial === 100 &&
      store.GetBalance() === 70 &&
      balance.GetText() === '70 coins' &&
      status.GetText() === 'Purchase complete.'
    )
      log.Write(LOG_INFO, 'STORE_ASSERT_PURCHASED')
  }
}
