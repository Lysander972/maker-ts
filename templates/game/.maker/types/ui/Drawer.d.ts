// Widgets/Drawer.lua
interface MakerDrawerEvents extends MakerWidgetEvents {
  // ---@field onOpen? fun(drawer: Drawer) Called when drawer opens
  readonly onOpen: (
    this: void,
    drawer: MakerRuntimeWidget & { readonly props: MakerDrawerProps },
  ) => void
  // ---@field onClose? fun(drawer: Drawer) Called when drawer closes
  readonly onClose: (
    this: void,
    drawer: MakerRuntimeWidget & { readonly props: MakerDrawerProps },
  ) => void
  // ---@field onChange? fun(drawer: Drawer, isOpen: boolean) Called when open state changes
  readonly onChange: (
    this: void,
    drawer: MakerRuntimeWidget & { readonly props: MakerDrawerProps },
    isOpen: boolean,
  ) => void
}
interface MakerEventSchema {
  readonly Drawer: MakerDrawerEvents
}
interface MakerDrawerProps
  extends Omit<MakerWidgetProps, 'position'>, MakerContainer, MakerEventFields<MakerDrawerEvents> {
  readonly position?: 'left' | 'right' | 'top' | 'bottom'
  // ---@field closeIcon? string Optional close glyph; nil keeps the built-in X
  readonly closeIcon?: string
  // ---@field closeIconSize? number Close glyph size in logical pixels
  readonly closeIconSize?: number
  // ---@field closeButtonCornerShape? "round"|"bevel" Close background contour; nil preserves the old shape
  readonly closeButtonCornerShape?: 'round' | 'bevel'
  // ---@field closeButtonBorderRadius? number|table Corner sizes for the close button
  readonly closeButtonBorderRadius?: number | MakerUiTable
  // ---@field closeButtonBorderWidth? number Uniform close button border width
  readonly closeButtonBorderWidth?: number
  // ---@field closeButtonBorderColor? RGBAColor|string Close button border color
  readonly closeButtonBorderColor?: readonly [number, number, number, number?] | string
  // ---@field size? number Width for left/right, height for top/bottom (default: 300)
  readonly size?: number
  // ---@field variant? string "temporary" | "permanent" | "persistent" (default: "temporary")
  readonly variant?: 'temporary' | 'permanent' | 'persistent'
  // ---@field showOverlay? boolean Show overlay background for temporary variant (default: true)
  readonly showOverlay?: boolean
  // ---@field overlayOpacity? number Overlay opacity 0-1 (default: 0.5)
  readonly overlayOpacity?: number
  // ---@field elevation? number Shadow elevation (default: 16)
  readonly elevation?: number
  // ---@field animationDuration? number Open/close animation duration in seconds (default: 0.25)
  readonly animationDuration?: number
  // ---@field isOpen? boolean Initial open state
  readonly isOpen?: boolean
  // ---@field header? string|Widget|fun(nvg: any, x: number, y: number, w: number, h: number) Header content
  readonly header?: string
  // ---@field footer? string|Widget|fun(nvg: any, x: number, y: number, w: number, h: number) Footer content
  readonly footer?: string
  // ---@field headerBgColor? RGBAColor|string Header background color
  readonly headerBgColor?: readonly [number, number, number, number?] | string
  // ---@field headerBackgroundImage? string Header background image
  readonly headerBackgroundImage?: MakerAsset
  // ---@field headerBackgroundImageOpacity? number Header background image opacity, 0-1
  readonly headerBackgroundImageOpacity?: number
  // ---@field titleTextColor? RGBAColor|string String header title text color
  readonly titleTextColor?: readonly [number, number, number, number?] | string
  // ---@field contentTextColor? RGBAColor|string Built-in navigation item text color
  readonly contentTextColor?: readonly [number, number, number, number?] | string
  // ---@field footerTextColor? RGBAColor|string String footer text color
  readonly footerTextColor?: readonly [number, number, number, number?] | string
  // ---@field closeIconColor? RGBAColor|string Close icon color
  readonly closeIconColor?: readonly [number, number, number, number?] | string
  // ---@field closeButtonBgColor? RGBAColor|string Close button background color
  readonly closeButtonBgColor?: readonly [number, number, number, number?] | string
  // ---@field closeButtonHoverBgColor? RGBAColor|string Close button hover background color
  readonly closeButtonHoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field itemBgColor? RGBAColor|string Built-in navigation item background color
  readonly itemBgColor?: readonly [number, number, number, number?] | string
  // ---@field itemHoverBgColor? RGBAColor|string Built-in navigation item hover background color
  readonly itemHoverBgColor?: readonly [number, number, number, number?] | string
  // ---@field itemSelectedBgColor? RGBAColor|string Built-in navigation item selected background color
  readonly itemSelectedBgColor?: readonly [number, number, number, number?] | string
  // ---@field headerHeight? number Header height (default: 56)
  readonly headerHeight?: number
  // ---@field contentPadding? number|table Content area padding: number or {vertical, horizontal} (default: 0)
  readonly contentPadding?: number | MakerUiTable
  // ---@field headerPadding? number|table Header padding: number or {vertical, horizontal} (default: {14, 16})
  readonly headerPadding?: number | MakerUiTable
  // ---@field showCloseButton? boolean Show close button (default: false)
  readonly showCloseButton?: boolean
  // ---@field screenWidth? number Screen width for positioning
  readonly screenWidth?: number
  // ---@field screenHeight? number Screen height for positioning
  readonly screenHeight?: number
}
declare function Drawer(props: MakerDrawerProps): MakerUiPage
