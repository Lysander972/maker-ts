import pricePath from '../assets/data/price.txt'
import balancePath from '../assets/data/balance.txt'
import { cache, LOG_INFO, log, Vector3 } from 'maker'
import { UI } from 'maker/ui'
import { Store } from './store-state'
import Shop from './shop'

// @need implementation: impl-maker-store-sample
export class Game {
  private constructor() {}
  public static start(): void {
    UI.Init({ theme: 'default-dark' })
    let clicks = 0
    const page = UI.LoadJSON(Shop, {
      purchase: (sender) => {
        if (sender !== button) return
        clicks++
        const purchased = store.purchase(price)
        sender.SetDisabled(true)
        if (!purchased) status.SetText('Not enough coins.')
        else {
          balance.SetText(String(store.getBalance()) + ' coins')
          status.SetText('Purchase complete.')
        }
      },
    })
    UI.SetRoot(page.GetRoot())
    const button = page.Find('buy')
    const balance = page.Find('balance')
    const status = page.Find('status')
    const priceFile = cache.GetFile(pricePath)
    const price = Number(priceFile.ReadString())
    priceFile.Close()
    const wallet = cache.GetFile(balancePath)
    const initial = Number(wallet.ReadString())
    wallet.Close()
    const store = new Store(initial)
    const product = page.Find('product')
    product.SetText(store.product)
    button.SetText('Buy for ' + String(price) + ' coins')
    balance.SetText(String(store.getBalance()) + ' coins')
    button.OnClick()
    button.OnClick()
    if (clicks !== 1 || !button.IsDisabled() || price !== 30) return
    if (page.Find('title').props.id !== 'title' || Vector3(3, 4, 0).Length() !== 5) return
    if (product.GetText() !== "Starlight Expedition Collector's Backpack") return
    if (
      initial === 20 &&
      store.getBalance() === 20 &&
      balance.GetText() === '20 coins' &&
      status.GetText() === 'Not enough coins.'
    )
      log.Write(LOG_INFO, 'STORE_ASSERT_INSUFFICIENT')
    if (
      initial === 100 &&
      store.getBalance() === 70 &&
      balance.GetText() === '70 coins' &&
      status.GetText() === 'Purchase complete.'
    )
      log.Write(LOG_INFO, 'STORE_ASSERT_PURCHASED')
  }
}
