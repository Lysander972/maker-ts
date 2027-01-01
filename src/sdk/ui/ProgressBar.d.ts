// Widgets/ProgressBar.lua
/** ProgressBar 控件可配置的布局、样式和行为属性。 */
interface MakerProgressBarProps extends MakerWidgetProps {
  /** 当前值。 */
  readonly value?: number
  /** 可选数值的下界。 */
  readonly min?: number
  /** 可选数值的上界。 */
  readonly max?: number
  /** Progress for ProgressBar. */
  readonly progress?: number

  // ---@field trackBgColor? RGBAColor|string Track background; defaults to the theme surface.
  /** Track background; defaults to the theme surface. */
  readonly trackBgColor?: readonly [number, number, number, number?] | string
  // ---@field showLabel? boolean Show percentage label
  /** Show percentage label */
  readonly showLabel?: boolean
  // ---@field variant? string "primary" | "success" | "warning" | "error"
  /** "primary" | "success" | "warning" | "error" */
  readonly variant?: 'primary' | 'success' | 'warning' | 'error'
  // ---@field indeterminate? boolean Indeterminate (loading) mode
  /** Indeterminate (loading) mode */
  readonly indeterminate?: boolean
  // ---@field fillColor? RGBAColor|string Custom fill color (overrides variant)
  /** Custom fill color (overrides variant) */
  readonly fillColor?: readonly [number, number, number, number?] | string
  // ---@field fillGradient? table Gradient fill { direction: string, from: {RGBA}, to: {RGBA} }
  /** Gradient fill { direction: string, from: {RGBA}, to: {RGBA} } */
  readonly fillGradient?: MakerUiTable
}
/** 在 TSX 布局中声明 ProgressBar 控件。 */
declare class ProgressBar extends MakerWidgetComponent<MakerProgressBarProps> {}
