declare module 'maker/assets' {
  export const assets: {
    readonly data: {
      readonly balance$txt: Asset & 'data/balance.txt'
      readonly price$txt: Asset & 'data/price.txt'
    }
  }
}
interface MakerPageNodes {
  readonly title: MakerRuntimeWidget
  readonly balance: MakerRuntimeLabel
  readonly status: MakerRuntimeLabel
  readonly buy: MakerRuntimeButton
  readonly product: MakerRuntimeLabel
}
declare function Caption(props: MakerWidgetProps & MakerContainer): MakerUiPage
