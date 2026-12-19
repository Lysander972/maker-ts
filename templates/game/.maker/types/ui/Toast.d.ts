// Widgets/Toast.lua
interface MakerToastProps extends Omit<MakerWidgetProps, 'position'> {
  readonly position?: 'top' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right'
  readonly title?: string
  readonly message?: string
  readonly variant?: 'info' | 'success' | 'warning' | 'error'
  readonly icon?: string

  // ---@field toastWidth? number Toast width in logical pixels (default: 320).
  readonly toastWidth?: number
  // ---@field toastHeight? number Toast height and hit region in logical pixels (default: 56).
  readonly toastHeight?: number
  // ---@field fontSize? number Message font size in points; defaults to body.
  readonly fontSize?: number
  // ---@field maxToasts? number Maximum visible toasts (default: 5)
  readonly maxToasts?: number
  // ---@field spacing? number Spacing between toasts (default: 8)
  readonly spacing?: number
  // ---@field screenWidth? number Screen width override (default: 800)
  readonly screenWidth?: number
  // ---@field screenHeight? number Screen height override (default: 600)
  readonly screenHeight?: number
  // ---@field typeColor? table Per-toast-type color { info/success/warning/error = RGBAColor }
  readonly typeColor?: MakerUiTable
  // ---@field textColor? RGBAColor|string Message text color
  readonly textColor?: readonly [number, number, number, number?] | string
  // ---@field closeIconColor? RGBAColor|string Close icon color
  readonly closeIconColor?: readonly [number, number, number, number?] | string
}
declare function Toast(props: MakerToastProps): MakerUiPage
