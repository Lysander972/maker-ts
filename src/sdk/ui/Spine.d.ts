/** Spine 控件可配置的布局、样式和行为属性。 */
interface MakerSpineProps extends MakerWidgetProps {
  /** Skin for Spine. */
  readonly skin?: string
  /** Animation for Spine. */
  readonly animation?: string
  /** Flip X for Spine. */
  readonly flipX?: boolean
  /** Src for Spine. */
  readonly src: MakerAsset
  /** Loop for Spine. */
  readonly loop?: boolean
  /** Speed for Spine. */
  readonly speed?: number
  /** Default mix for Spine. */
  readonly defaultMix?: number
  /** Object fit for Spine. */
  readonly objectFit?: 'contain' | 'cover' | 'fill' | 'none'
  /** Pma for Spine. */
  readonly pma?: boolean
}
/** 在 TSX 布局中声明 Spine 控件。 */
declare class Spine extends MakerWidgetComponent<MakerSpineProps> {}
