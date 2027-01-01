// Widgets/Button.lua
/** Button 控件支持的事件回调。 */
interface MakerButtonEvents extends Omit<MakerWidgetEvents, 'onClick'> {
  // ---@field onClick? fun(self: Button, event?: PointerEvent) Click callback; self is this button
  /** Click callback; self is this button */
  readonly onClick: (this: void, self: MakerRuntimeButton, event?: MakerPointerEvent) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Button 控件可绑定的事件及回调类型。 */
  readonly Button: MakerButtonEvents
}
/** Button 控件可配置的布局、样式和行为属性。 */
interface MakerButtonProps
  extends Omit<MakerWidgetProps, 'onClick'>, MakerEventFields<MakerButtonEvents> {
  /** 控件显示的文字。 */
  readonly text?: string
  /** 文本字号。 */
  readonly fontSize?: number
  /** 绘制文字时使用的字体族。 */
  readonly fontFamily?: string
  /** 字体粗细。 */
  readonly fontWeight?: string
  /** 文字的水平对齐方式。 */
  readonly textAlign?: 'left' | 'center' | 'right'
  /** 文字的垂直对齐方式。 */
  readonly verticalAlign?: 'top' | 'middle' | 'bottom'
  /** Variant for Button. */
  readonly variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'outline' | 'ghost' | 'error'
  /** 尺寸或大小。 */
  readonly size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  /** 是否停用控件交互。 */
  readonly disabled?: boolean
  /** 文字颜色。 */
  readonly textColor?: string | readonly [number, number, number, number?]
  /** Icon for Button. */
  readonly icon?: string
  /** Icon size for Button. */
  readonly iconSize?: number
  /** Hover background color for Button. */
  readonly hoverBackgroundColor?: string | readonly [number, number, number, number?]
  /** Pressed background color for Button. */
  readonly pressedBackgroundColor?: string | readonly [number, number, number, number?]
  /** Disabled background color for Button. */
  readonly disabledBackgroundColor?: string | readonly [number, number, number, number?]
  /** Hover border color for Button. */
  readonly hoverBorderColor?: string | readonly [number, number, number, number?]

  // ---@field hoverBackgroundImage? string Hover state background image
  /** Hover state background image */
  readonly hoverBackgroundImage?: MakerAsset
  // ---@field pressedBackgroundImage? string Pressed state background image
  /** Pressed state background image */
  readonly pressedBackgroundImage?: MakerAsset
  // ---@field disabledBackgroundImage? string Disabled state background image
  /** Disabled state background image */
  readonly disabledBackgroundImage?: MakerAsset
  // ---@field hoverBackgroundImageOpacity? number Hover state background image opacity, 0-1
  /** Hover state background image opacity, 0-1 */
  readonly hoverBackgroundImageOpacity?: number
  // ---@field pressedBackgroundImageOpacity? number Pressed state background image opacity, 0-1
  /** Pressed state background image opacity, 0-1 */
  readonly pressedBackgroundImageOpacity?: number
  // ---@field disabledBackgroundImageOpacity? number Disabled state background image opacity, 0-1
  /** Disabled state background image opacity, 0-1 */
  readonly disabledBackgroundImageOpacity?: number
  // ---@field disabledTextColor? RGBAColor|string Disabled state text color
  /** Disabled state text color */
  readonly disabledTextColor?: readonly [number, number, number, number?] | string
  // ---@field variantTextColor? table Per-variant text color { variant_name = RGBAColor }
  /** Per-variant text color { variant_name = RGBAColor } */
  readonly variantTextColor?: MakerUiTable
  // ---@field variantBackgroundGradient? table Per-variant default background gradient { variant_name = gradient }
  /** Per-variant default background gradient { variant_name = gradient } */
  readonly variantBackgroundGradient?: MakerUiTable
  // ---@field variantHoverBackgroundGradient? table Per-variant hover state background gradient { variant_name = gradient }
  /** Per-variant hover state background gradient { variant_name = gradient } */
  readonly variantHoverBackgroundGradient?: MakerUiTable
  // ---@field variantPressedBackgroundGradient? table Per-variant pressed state background gradient { variant_name = gradient }
  /** Per-variant pressed state background gradient { variant_name = gradient } */
  readonly variantPressedBackgroundGradient?: MakerUiTable
  // ---@field variantDisabledBackgroundGradient? table Per-variant disabled state background gradient { variant_name = gradient }
  /** Per-variant disabled state background gradient { variant_name = gradient } */
  readonly variantDisabledBackgroundGradient?: MakerUiTable
  // ---@field variantBoxShadow? table Per-variant default box shadow { variant_name = boxShadow_array|false }
  /** Per-variant default box shadow { variant_name = boxShadow_array|false } */
  readonly variantBoxShadow?: MakerUiTable
  // ---@field variantHoverBoxShadow? table Per-variant hover box shadow { variant_name = boxShadow_array|false }
  /** Per-variant hover box shadow { variant_name = boxShadow_array|false } */
  readonly variantHoverBoxShadow?: MakerUiTable
  // ---@field variantPressedBoxShadow? table Per-variant pressed box shadow { variant_name = boxShadow_array|false }
  /** Per-variant pressed box shadow { variant_name = boxShadow_array|false } */
  readonly variantPressedBoxShadow?: MakerUiTable
  // ---@field variantBackgroundImage? table Per-variant default background image { variant_name = imagePath }
  /** Per-variant default background image { variant_name = imagePath } */
  readonly variantBackgroundImage?: Readonly<Record<string, MakerAsset>>
  // ---@field variantBackgroundImageOpacity? table Per-variant default background image opacity { variant_name = 0-1 }
  /** Per-variant default background image opacity { variant_name = 0-1 } */
  readonly variantBackgroundImageOpacity?: MakerUiTable
  // ---@field minFontSize? number Auto-fit lower bound (same units as fontSize). Default when omitted under UI.defaultAutoFitText: DEFAULT_AUTOFIT_MIN_FONT_SIZE (8; box-local, not i18n bare-nvg CSS min).
  /** Auto-fit lower bound (same units as fontSize). Default when omitted under UI.defaultAutoFitText: DEFAULT_AUTOFIT_MIN_FONT_SIZE (8; box-local, not i18n bare-nvg CSS min). */
  readonly minFontSize?: number
  // ---@field letterSpacing? number Letter spacing in pixels
  /** Letter spacing in pixels */
  readonly letterSpacing?: number
  // ---@field hoverBackgroundGradient? table Hover state gradient (auto-derived if nil)
  /** Hover state gradient (auto-derived if nil) */
  readonly hoverBackgroundGradient?: MakerUiTable
  // ---@field pressedBackgroundGradient? table Pressed state gradient (auto-derived if nil)
  /** Pressed state gradient (auto-derived if nil) */
  readonly pressedBackgroundGradient?: MakerUiTable
  // ---@field disabledBackgroundGradient? table Disabled state gradient
  /** Disabled state gradient */
  readonly disabledBackgroundGradient?: MakerUiTable
  // ---@field hoverBoxShadow? table|false Hover state box shadow override
  /** Hover state box shadow override */
  readonly hoverBoxShadow?: MakerUiTable | false
  // ---@field pressedBoxShadow? table|false Pressed state box shadow override
  /** Pressed state box shadow override */
  readonly pressedBoxShadow?: MakerUiTable | false
  // ---@field disabledBoxShadow? table|false Disabled state box shadow override
  /** Disabled state box shadow override */
  readonly disabledBoxShadow?: MakerUiTable | false
  // ---@field glowShadow? table Per-variant glow shadow config { alpha={default,hover}, blur={default,hover}, offset={default,hover}, inset, side, curve, pressed={color,blur,offset,inset,side,curve} }
  /** Per-variant glow shadow config { alpha={default,hover}, blur={default,hover}, offset={default,hover}, inset, side, curve, pressed={color,blur,offset,inset,side,curve} } */
  readonly glowShadow?: MakerUiTable
  // ---@field hoverBorderWidth? number|table Border width on hover (default: same as borderWidth)
  /** Border width on hover (default: same as borderWidth) */
  readonly hoverBorderWidth?: number | MakerUiTable
  // ---@field pressedBorderWidth? number|table Border width on press (default: same as borderWidth)
  /** Border width on press (default: same as borderWidth) */
  readonly pressedBorderWidth?: number | MakerUiTable
  // ---@field hoverPadding? number|table Text padding on hover (vertical offset only; default: same as padding)
  /** Text padding on hover (vertical offset only; default: same as padding) */
  readonly hoverPadding?: number | MakerUiTable
  // ---@field pressedPadding? number|table Text padding on press (vertical offset only; for "press-flat" recenter)
  /** Text padding on press (vertical offset only; for "press-flat" recenter) */
  readonly pressedPadding?: number | MakerUiTable
}
/** 在 TSX 布局中声明 Button 控件。 */
declare class Button extends MakerWidgetComponent<MakerButtonProps> {}
