declare module 'maker/assets' {
  export const assets: {
    readonly 'data/balance.txt': 'data/balance.txt'
    readonly 'data/price.txt': 'data/price.txt'
  }
}
declare module '*/assets/data/balance.txt' {
  const path: string
  export default path
}
declare module '*/assets/data/price.txt' {
  const path: string
  export default path
}
interface MakerPageNodes {
  readonly title: MakerRuntimeWidget
  readonly balance: MakerRuntimeLabel
  readonly status: MakerRuntimeLabel
  readonly buy: MakerRuntimeButton
  readonly product: MakerRuntimeLabel
}
declare function Caption(props: MakerWidgetProps & MakerContainer): MakerUiPage
