// Widgets/TextField.lua
interface MakerTextFieldEvents extends Omit<MakerWidgetEvents, 'onFocus' | 'onBlur'> {
  // ---@field onChange? fun(self: TextField, value: string) Value change callback
  readonly onChange: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerTextFieldProps },
    value: string,
  ) => void
  // ---@field onSubmit? fun(self: TextField, value: string) Submit callback (Enter key)
  readonly onSubmit: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerTextFieldProps },
    value: string,
  ) => void
  // ---@field onFocus? fun(self: TextField) Focus callback
  readonly onFocus: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerTextFieldProps },
  ) => void
  // ---@field onBlur? fun(self: TextField) Blur callback
  readonly onBlur: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerTextFieldProps },
  ) => void
}
interface MakerEventSchema {
  readonly TextField: MakerTextFieldEvents
}
interface MakerTextFieldProps
  extends Omit<MakerWidgetProps, 'onFocus' | 'onBlur'>, MakerEventFields<MakerTextFieldEvents> {
  readonly borderWidth?: number
  readonly value?: string
  readonly placeholder?: string
  readonly fontSize?: number
  readonly disabled?: boolean
  readonly readOnly?: boolean
  readonly password?: boolean
  readonly maxLength?: number
  readonly placeholderColor?: string | readonly [number, number, number, number?]
  readonly selectionColor?: string | readonly [number, number, number, number?]
  readonly cursorColor?: string | readonly [number, number, number, number?]

  // ---@field error? boolean Render error border state
  readonly error?: boolean
  // ---@field focusedBorderColor? RGBAColor|string Focused border color
  readonly focusedBorderColor?: readonly [number, number, number, number?] | string
  // ---@field focusedBorderWidth? number Focused border width
  readonly focusedBorderWidth?: number
  // ---@field filledBorderColor? RGBAColor|string Filled border color
  readonly filledBorderColor?: readonly [number, number, number, number?] | string
  // ---@field filledBorderWidth? number Filled border width
  readonly filledBorderWidth?: number
  // ---@field errorBorderColor? RGBAColor|string Error border color
  readonly errorBorderColor?: readonly [number, number, number, number?] | string
  // ---@field errorBorderWidth? number Error border width
  readonly errorBorderWidth?: number
  // ---@field disabledBorderColor? RGBAColor|string Disabled border color
  readonly disabledBorderColor?: readonly [number, number, number, number?] | string
  // ---@field disabledBorderWidth? number Disabled border width
  readonly disabledBorderWidth?: number
  // ---@field focusedBgColor? RGBAColor|string Focused background color
  readonly focusedBgColor?: readonly [number, number, number, number?] | string
  // ---@field filledBgColor? RGBAColor|string Filled background color
  readonly filledBgColor?: readonly [number, number, number, number?] | string
  // ---@field disabledBgColor? RGBAColor|string Disabled background color
  readonly disabledBgColor?: readonly [number, number, number, number?] | string
  // ---@field textColor? RGBAColor|string Text color
  readonly textColor?: readonly [number, number, number, number?] | string
  // ---@field disabledTextColor? RGBAColor|string Disabled text color
  readonly disabledTextColor?: readonly [number, number, number, number?] | string
  // ---@field selectionBgColor? RGBAColor|string Selection background color
  readonly selectionBgColor?: readonly [number, number, number, number?] | string
}
declare function TextField(props: MakerTextFieldProps): MakerUiPage
