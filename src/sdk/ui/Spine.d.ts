interface MakerSpineProps extends MakerWidgetProps {
  readonly skin?: string
  readonly animation?: string
  readonly flipX?: boolean
  readonly src: MakerAsset
  readonly loop?: boolean
  readonly speed?: number
  readonly defaultMix?: number
  readonly objectFit?: 'contain' | 'cover' | 'fill' | 'none'
  readonly pma?: boolean
}
declare function Spine(props: MakerSpineProps): MakerUiPage
