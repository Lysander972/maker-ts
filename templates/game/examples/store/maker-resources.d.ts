declare module 'maker/assets' {
  export const assets: {
    readonly 'data/balance.txt': 'data/balance.txt'
    readonly 'data/price.txt': 'data/price.txt'
  }
}
interface MakerPageEvents {
  readonly 'ui/shop.ui.json': { readonly purchase: MakerEventHandler<'Button', 'onClick'> }
}
interface MakerPageNodes {
  readonly title: MakerRuntimeWidget
  readonly balance: MakerRuntimeLabel
  readonly status: MakerRuntimeLabel
  readonly buy: MakerRuntimeButton
  readonly product: MakerRuntimeLabel
}
declare function Caption(props: MakerWidgetProps & MakerContainer): MakerUiPage
