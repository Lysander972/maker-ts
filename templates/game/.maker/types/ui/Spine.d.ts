interface MakerSpineProps extends MakerWidgetProps {
  readonly src: string
  readonly loop?: boolean
  readonly speed?: number
  readonly defaultMix?: number
  readonly objectFit?: 'contain' | 'cover' | 'fill' | 'none'
  readonly pma?: boolean
}
declare function Spine(props: MakerSpineProps): MakerUiPage
