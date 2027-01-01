// Widgets/Toast.lua
/** Toast 控件可配置的布局、样式和行为属性。 */
interface MakerToastProps extends Omit<MakerWidgetProps, 'position'> {
  /** 当前位置。 */
  readonly position?: 'top' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right'
  /** Title for Toast. */
  readonly title?: string
  /** Message for Toast. */
  readonly message?: string
  /** Variant for Toast. */
  readonly variant?: 'info' | 'success' | 'warning' | 'error'
  /** Icon for Toast. */
  readonly icon?: string

  // ---@field toastWidth? number Toast width in logical pixels (default: 320).
  /** Toast width in logical pixels (default: 320). */
  readonly toastWidth?: number
  // ---@field toastHeight? number Toast height and hit region in logical pixels (default: 56).
  /** Toast height and hit region in logical pixels (default: 56). */
  readonly toastHeight?: number
  // ---@field fontSize? number Message font size in points; defaults to body.
  /** Message font size in points; defaults to body. */
  readonly fontSize?: number
  // ---@field maxToasts? number Maximum visible toasts (default: 5)
  /** Maximum visible toasts (default: 5) */
  readonly maxToasts?: number
  // ---@field spacing? number Spacing between toasts (default: 8)
  /** Spacing between toasts (default: 8) */
  readonly spacing?: number
  // ---@field screenWidth? number Screen width override (default: 800)
  /** Screen width override (default: 800) */
  readonly screenWidth?: number
  // ---@field screenHeight? number Screen height override (default: 600)
  /** Screen height override (default: 600) */
  readonly screenHeight?: number
  // ---@field typeColor? table Per-toast-type color { info/success/warning/error = RGBAColor }
  /** Per-toast-type color { info/success/warning/error = RGBAColor } */
  readonly typeColor?: MakerUiTable
  // ---@field textColor? RGBAColor|string Message text color
  /** Message text color */
  readonly textColor?: readonly [number, number, number, number?] | string
  // ---@field closeIconColor? RGBAColor|string Close icon color
  /** Close icon color */
  readonly closeIconColor?: readonly [number, number, number, number?] | string
}
/** 在 TSX 布局中声明 Toast 控件。 */
declare class Toast extends MakerWidgetComponent<MakerToastProps> {}
