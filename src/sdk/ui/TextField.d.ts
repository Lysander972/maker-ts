// Widgets/TextField.lua
/** TextField 控件支持的事件回调。 */
interface MakerTextFieldEvents extends Omit<MakerWidgetEvents, 'onFocus' | 'onBlur'> {
  // ---@field onChange? fun(self: TextField, value: string) Value change callback
  /** Value change callback */
  readonly onChange: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTextFieldProps
    },
    value: string,
  ) => void
  // ---@field onSubmit? fun(self: TextField, value: string) Submit callback (Enter key)
  /** Submit callback (Enter key) */
  readonly onSubmit: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTextFieldProps
    },
    value: string,
  ) => void
  // ---@field onFocus? fun(self: TextField) Focus callback
  /** Focus callback */
  readonly onFocus: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTextFieldProps
    },
  ) => void
  // ---@field onBlur? fun(self: TextField) Blur callback
  /** Blur callback */
  readonly onBlur: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTextFieldProps
    },
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** TextField 控件可绑定的事件及回调类型。 */
  readonly TextField: MakerTextFieldEvents
}
/** TextField 控件可配置的布局、样式和行为属性。 */
interface MakerTextFieldProps
  extends Omit<MakerWidgetProps, 'onFocus' | 'onBlur'>, MakerEventFields<MakerTextFieldEvents> {
  /** Border width for TextField. */
  readonly borderWidth?: number
  /** 当前值。 */
  readonly value?: string
  /** 内容为空时显示的提示文字。 */
  readonly placeholder?: string
  /** 文本字号。 */
  readonly fontSize?: number
  /** 是否停用控件交互。 */
  readonly disabled?: boolean
  /** Read only for TextField. */
  readonly readOnly?: boolean
  /** Password for TextField. */
  readonly password?: boolean
  /** Maximum length for TextField. */
  readonly maxLength?: number
  /** Placeholder color for TextField. */
  readonly placeholderColor?: string | readonly [number, number, number, number?]
  /** Selection color for TextField. */
  readonly selectionColor?: string | readonly [number, number, number, number?]
  /** Cursor color for TextField. */
  readonly cursorColor?: string | readonly [number, number, number, number?]

  // ---@field error? boolean Render error border state
  /** Render error border state */
  readonly error?: boolean
  // ---@field focusedBorderColor? RGBAColor|string Focused border color
  /** Focused border color */
  readonly focusedBorderColor?: readonly [number, number, number, number?] | string
  // ---@field focusedBorderWidth? number Focused border width
  /** Focused border width */
  readonly focusedBorderWidth?: number
  // ---@field filledBorderColor? RGBAColor|string Filled border color
  /** Filled border color */
  readonly filledBorderColor?: readonly [number, number, number, number?] | string
  // ---@field filledBorderWidth? number Filled border width
  /** Filled border width */
  readonly filledBorderWidth?: number
  // ---@field errorBorderColor? RGBAColor|string Error border color
  /** Error border color */
  readonly errorBorderColor?: readonly [number, number, number, number?] | string
  // ---@field errorBorderWidth? number Error border width
  /** Error border width */
  readonly errorBorderWidth?: number
  // ---@field disabledBorderColor? RGBAColor|string Disabled border color
  /** Disabled border color */
  readonly disabledBorderColor?: readonly [number, number, number, number?] | string
  // ---@field disabledBorderWidth? number Disabled border width
  /** Disabled border width */
  readonly disabledBorderWidth?: number
  // ---@field focusedBgColor? RGBAColor|string Focused background color
  /** Focused background color */
  readonly focusedBgColor?: readonly [number, number, number, number?] | string
  // ---@field filledBgColor? RGBAColor|string Filled background color
  /** Filled background color */
  readonly filledBgColor?: readonly [number, number, number, number?] | string
  // ---@field disabledBgColor? RGBAColor|string Disabled background color
  /** Disabled background color */
  readonly disabledBgColor?: readonly [number, number, number, number?] | string
  // ---@field textColor? RGBAColor|string Text color
  /** Text color */
  readonly textColor?: readonly [number, number, number, number?] | string
  // ---@field disabledTextColor? RGBAColor|string Disabled text color
  /** Disabled text color */
  readonly disabledTextColor?: readonly [number, number, number, number?] | string
  // ---@field selectionBgColor? RGBAColor|string Selection background color
  /** Selection background color */
  readonly selectionBgColor?: readonly [number, number, number, number?] | string
}
/** 在 TSX 布局中声明 TextField 控件。 */
declare class TextField extends MakerWidgetComponent<MakerTextFieldProps> {}
