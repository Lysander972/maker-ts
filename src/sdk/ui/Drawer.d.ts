// Widgets/Drawer.lua
/** Drawer 控件支持的事件回调。 */
interface MakerDrawerEvents extends MakerWidgetEvents {
  // ---@field onOpen? fun(drawer: Drawer) Called when drawer opens
  /** Called when drawer opens */
  readonly onOpen: (
    this: void,
    drawer: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerDrawerProps
    },
  ) => void
  // ---@field onClose? fun(drawer: Drawer) Called when drawer closes
  /** Called when drawer closes */
  readonly onClose: (
    this: void,
    drawer: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerDrawerProps
    },
  ) => void
  // ---@field onChange? fun(drawer: Drawer, isOpen: boolean) Called when open state changes
  /** Called when open state changes */
  readonly onChange: (
    this: void,
    drawer: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerDrawerProps
    },
    isOpen: boolean,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Drawer 控件可绑定的事件及回调类型。 */
  readonly Drawer: MakerDrawerEvents
}
/** Drawer 控件可配置的布局、样式和行为属性。 */
interface MakerDrawerProps
  extends Omit<MakerWidgetProps, 'position'>, MakerContainer, MakerEventFields<MakerDrawerEvents> {
  /** 当前位置。 */
  readonly position?: 'left' | 'right' | 'top' | 'bottom'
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
  // ---@field size? number Width for left/right, height for top/bottom (default: 300)
  /** Width for left/right, height for top/bottom (default: 300) */
  readonly size?: number
  // ---@field variant? string "temporary" | "permanent" | "persistent" (default: "temporary")
  /** "temporary" | "permanent" | "persistent" (default: "temporary") */
  readonly variant?: 'temporary' | 'permanent' | 'persistent'
  // ---@field showOverlay? boolean Show overlay background for temporary variant (default: true)
  /** Show overlay background for temporary variant (default: true) */
  readonly showOverlay?: boolean
  // ---@field overlayOpacity? number Overlay opacity 0-1 (default: 0.5)
  /** Overlay opacity 0-1 (default: 0.5) */
  readonly overlayOpacity?: number
  // ---@field elevation? number Shadow elevation (default: 16)
  /** Shadow elevation (default: 16) */
  readonly elevation?: number
  // ---@field animationDuration? number Open/close animation duration in seconds (default: 0.25)
  /** Open/close animation duration in seconds (default: 0.25) */
  readonly animationDuration?: number
  // ---@field isOpen? boolean Initial open state
  /** Initial open state */
  readonly isOpen?: boolean
  // ---@field header? string|Widget|fun(nvg: any, x: number, y: number, w: number, h: number) Header content
  /** Header content */
  readonly header?: string
  // ---@field footer? string|Widget|fun(nvg: any, x: number, y: number, w: number, h: number) Footer content
  /** Footer content */
  readonly footer?: string
  // ---@field headerBgColor? RGBAColor|string Header background color
  /** Header background color */
  readonly headerBgColor?: readonly [number, number, number, number?] | string
  // ---@field headerBackgroundImage? string Header background image
  /** Header background image */
  readonly headerBackgroundImage?: MakerAsset
  // ---@field headerBackgroundImageOpacity? number Header background image opacity, 0-1
  /** Header background image opacity, 0-1 */
  readonly headerBackgroundImageOpacity?: number
  // ---@field titleTextColor? RGBAColor|string String header title text color
  /** String header title text color */
  readonly titleTextColor?: readonly [number, number, number, number?] | string
  // ---@field contentTextColor? RGBAColor|string Built-in navigation item text color
  /** Built-in navigation item text color */
  readonly contentTextColor?: readonly [number, number, number, number?] | string
  // ---@field footerTextColor? RGBAColor|string String footer text color
  /** String footer text color */
  readonly footerTextColor?: readonly [number, number, number, number?] | string
  // ---@field closeIconColor? RGBAColor|string Close icon color
  /** Close icon color */
  readonly closeIconColor?: readonly [number, number, number, number?] | string
  // ---@field closeButtonBgColor? RGBAColor|string Close button background color
  /** Close button background color */
  readonly closeButtonBgColor?: readonly [number, number, number, number?] | string
  // ---@field closeButtonHoverBgColor? RGBAColor|string Close button hover background color
  /** Close button hover background color */
  readonly closeButtonHoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field itemBgColor? RGBAColor|string Built-in navigation item background color
  /** Built-in navigation item background color */
  readonly itemBgColor?: readonly [number, number, number, number?] | string
  // ---@field itemHoverBgColor? RGBAColor|string Built-in navigation item hover background color
  /** Built-in navigation item hover background color */
  readonly itemHoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field itemSelectedBgColor? RGBAColor|string Built-in navigation item selected background color
  /** Built-in navigation item selected background color */
  readonly itemSelectedBgColor?: readonly [number, number, number, number?] | string
  // ---@field headerHeight? number Header height (default: 56)
  /** Header height (default: 56) */
  readonly headerHeight?: number
  // ---@field contentPadding? number|table Content area padding: number or {vertical, horizontal} (default: 0)
  /** Content area padding: number or {vertical, horizontal} (default: 0) */
  readonly contentPadding?: number | MakerUiTable
  // ---@field headerPadding? number|table Header padding: number or {vertical, horizontal} (default: {14, 16})
  /** Header padding: number or {vertical, horizontal} (default: {14, 16}) */
  readonly headerPadding?: number | MakerUiTable
  // ---@field showCloseButton? boolean Show close button (default: false)
  /** Show close button (default: false) */
  readonly showCloseButton?: boolean
  // ---@field screenWidth? number Screen width for positioning
  /** Screen width for positioning */
  readonly screenWidth?: number
  // ---@field screenHeight? number Screen height for positioning
  /** Screen height for positioning */
  readonly screenHeight?: number
}
/** 在 TSX 布局中声明 Drawer 控件。 */
declare class Drawer extends MakerWidgetComponent<MakerDrawerProps> {}
