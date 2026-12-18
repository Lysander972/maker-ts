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
    const page: MakerUiInstance = UI.LoadJSON(shop)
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
    let clicks: number = 0
    button.OnEvent('click', (): void => {
      clicks++
      const result: PurchaseResult = store.Purchase(price)
      button.SetDisabled(true)
      if (result === 'insufficient') status.SetText('Not enough coins.')
      else {
        balance.SetText(String(store.GetBalance()) + ' coins')
        status.SetText('Purchase complete.')
      }
    })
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
