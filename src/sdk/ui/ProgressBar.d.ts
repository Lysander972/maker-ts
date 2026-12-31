// Widgets/ProgressBar.lua
interface MakerProgressBarProps extends MakerWidgetProps {
  readonly value?: number
  readonly min?: number
  readonly max?: number
  readonly progress?: number

  // ---@field trackBgColor? RGBAColor|string Track background; defaults to the theme surface.
  readonly trackBgColor?: readonly [number, number, number, number?] | string
  // ---@field showLabel? boolean Show percentage label
  readonly showLabel?: boolean
  // ---@field variant? string "primary" | "success" | "warning" | "error"
  readonly variant?: 'primary' | 'success' | 'warning' | 'error'
  // ---@field indeterminate? boolean Indeterminate (loading) mode
  readonly indeterminate?: boolean
  // ---@field fillColor? RGBAColor|string Custom fill color (overrides variant)
  readonly fillColor?: readonly [number, number, number, number?] | string
  // ---@field fillGradient? table Gradient fill { direction: string, from: {RGBA}, to: {RGBA} }
  readonly fillGradient?: MakerUiTable
}
declare function ProgressBar(props: MakerProgressBarProps): MakerUiPage
