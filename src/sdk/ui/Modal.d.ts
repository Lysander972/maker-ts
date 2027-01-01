// Widgets/Modal.lua
/** Modal 控件支持的事件回调。 */
interface MakerModalEvents extends MakerWidgetEvents {
  // ---@field onClose? fun(self: Modal) Close callback
  /** Close callback */
  readonly onClose: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerModalProps
    },
  ) => void
  // ---@field onOpen? fun(self: Modal) Open callback
  /** Open callback */
  readonly onOpen: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerModalProps
    },
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Modal 控件可绑定的事件及回调类型。 */
  readonly Modal: MakerModalEvents
}
/** Modal 控件可配置的布局、样式和行为属性。 */
interface MakerModalProps
  extends MakerWidgetProps, MakerContainer, MakerEventFields<MakerModalEvents> {
  /** Title for Modal. */
  readonly title?: string
  /** Message for Modal. */
  readonly message?: string

  // ---@field closeButtonBgColor? RGBAColor|string Close background in the normal state
  /** Close background in the normal state */
  readonly closeButtonBgColor?: readonly [number, number, number, number?] | string
  // ---@field closeButtonHoverBgColor? RGBAColor|string Close background when hovered
  /** Close background when hovered */
  readonly closeButtonHoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field closeIcon? string Optional close glyph; nil keeps the built-in X
  /** Optional close glyph; nil keeps the built-in X */
  readonly closeIcon?: string
  // ---@field closeIconSize? number Close glyph size in logical pixels
  /** Close glyph size in logical pixels */
  readonly closeIconSize?: number
  // ---@field closeButtonCornerShape? "round"|"bevel" Close background contour; nil preserves the old shape
  /** Close background contour; nil preserves the old shape */
  readonly closeButtonCornerShape?: 'round' | 'bevel'
  // ---@field closeButtonBorderRadius? number|table Corner sizes for the close button
  /** Corner sizes for the close button */
  readonly closeButtonBorderRadius?: number | MakerUiTable
  // ---@field closeButtonBorderWidth? number Uniform close button border width
  /** Uniform close button border width */
  readonly closeButtonBorderWidth?: number
  // ---@field closeButtonBorderColor? RGBAColor|string Close button border color
  /** Close button border color */
  readonly closeButtonBorderColor?: readonly [number, number, number, number?] | string
  // ---@field isOpen? boolean Is modal visible
  /** Is modal visible */
  readonly isOpen?: boolean
  // ---@field size? string "sm" | "md" | "lg" | "xl" | "fullscreen" (default: "md")
  /** "sm" | "md" | "lg" | "xl" | "fullscreen" (default: "md") */
  readonly size?: 'sm' | 'md' | 'lg' | 'xl' | 'fullscreen'
  // ---@field closeOnOverlay? boolean Close when clicking overlay (default: true)
  /** Close when clicking overlay (default: true) */
  readonly closeOnOverlay?: boolean
  // ---@field closeOnEscape? boolean Close on Escape key (default: true)
  /** Close on Escape key (default: true) */
  readonly closeOnEscape?: boolean
  // ---@field showCloseButton? boolean Show close button (default: true)
  /** Show close button (default: true) */
  readonly showCloseButton?: boolean
  // ---@field contentPadding? number|table Content area padding: number for uniform, or {top, right, bottom, left} (default: 16)
  /** Content area padding: number for uniform, or {top, right, bottom, left} (default: 16) */
  readonly contentPadding?: number | MakerUiTable
  // ---@field contentGap? number Gap between content children (default: 8)
  /** Gap between content children (default: 8) */
  readonly contentGap?: number
  // ---@field footerPadding? number|table Footer padding: number for uniform, or {top, right, bottom, left} (default: {12, 16, 12, 16})
  /** Footer padding: number for uniform, or {top, right, bottom, left} (default: {12, 16, 12, 16}) */
  readonly footerPadding?: number | MakerUiTable
  // ---@field headerBorderRadius? number|table Header background radius
  /** Header background radius */
  readonly headerBorderRadius?: number | MakerUiTable
  // ---@field headerHeight? number Header height (default: 56)
  /** Header height (default: 56) */
  readonly headerHeight?: number
  // ---@field headerBackgroundImage? string Header background image
  /** Header background image */
  readonly headerBackgroundImage?: MakerAsset
  // ---@field headerBackgroundImageOpacity? number Header background image opacity, 0-1
  /** Header background image opacity, 0-1 */
  readonly headerBackgroundImageOpacity?: number
  // ---@field headerStripeColor? RGBAColor|string Header bottom stripe color
  /** Header bottom stripe color */
  readonly headerStripeColor?: readonly [number, number, number, number?] | string
  // ---@field headerStripeHeight? number Header bottom stripe height
  /** Header bottom stripe height */
  readonly headerStripeHeight?: number
  // ---@field titleTextColor? RGBAColor|string Title text color
  /** Title text color */
  readonly titleTextColor?: readonly [number, number, number, number?] | string
  // ---@field closeIconColor? RGBAColor|string Close icon color
  /** Close icon color */
  readonly closeIconColor?: readonly [number, number, number, number?] | string
  // ---@field titleFontWeight? string Title font weight
  /** Title font weight */
  readonly titleFontWeight?: string
  // ---@field titleFontSize? number Title font size in pt (default: Theme.FontSizeOf("subtitle"))
  /** Title font size in pt (default: Theme.FontSizeOf("subtitle")) */
  readonly titleFontSize?: number
  // ---@field contentFontSize? number Body font size in pt, applied as a fontSize override to Label content added via AddContent; the Label's own explicit fontSize is not restored (default: none = each Label keeps its own size)
  /** Body font size in pt, applied as a fontSize override to Label content added via AddContent; the Label's own explicit fontSize is not restored (default: none = each Label keeps its own size) */
  readonly contentFontSize?: number
}
/** 在 TSX 布局中声明 Modal 控件。 */
declare class Modal extends MakerWidgetComponent<MakerModalProps> {}
