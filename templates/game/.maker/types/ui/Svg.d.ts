// Widgets/Svg.lua
interface MakerSvgProps extends MakerWidgetProps {
  // ---@field src? string Preloaded or explicitly downloaded SVG resource path.
  readonly src?: string
  // ---@field objectFit? "contain"|"cover"|"fill"|"none" Centered fitting; defaults to contain.
  readonly objectFit?: 'contain' | 'cover' | 'fill' | 'none'
}
declare function Svg(props: MakerSvgProps): MakerUiPage
