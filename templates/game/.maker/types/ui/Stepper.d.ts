// Widgets/Stepper.lua
interface MakerStepperEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(self: Stepper, step: number) Step change callback
  readonly onChange: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerStepperProps },
    step: number,
    oldStep: number,
  ) => void
}
interface MakerEventSchema {
  readonly Stepper: MakerStepperEvents
}
interface MakerStepperProps extends MakerWidgetProps, MakerEventFields<MakerStepperEvents> {
  readonly value?: number
  readonly min?: number
  readonly max?: number
  readonly step?: number
  readonly disabled?: boolean

  // ---@field completedIcon? string Completed-step glyph; nil keeps the built-in check
  readonly completedIcon?: string
  // ---@field errorIcon? string Error-step glyph; nil keeps the exclamation mark
  readonly errorIcon?: string
  // ---@field statusIconSize? number Completed/error glyph size in logical pixels; numbers keep their existing size
  readonly statusIconSize?: number
  // ---@field steps? StepItem[] Step items
  readonly steps?: ReadonlyArray<MakerStepItem>
  // ---@field activeStep? number Current active step, 0-indexed (default: 0)
  readonly activeStep?: number
  // ---@field orientation? string "horizontal" | "vertical" (default: "horizontal")
  readonly orientation?: 'horizontal' | 'vertical'
  // ---@field variant? string "default" | "dots" | "simple" (default: "default")
  readonly variant?: 'default' | 'dots' | 'simple'
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  readonly size?: 'sm' | 'md' | 'lg'
  // ---@field clickable? boolean Allow clicking on steps
  readonly clickable?: boolean
  // ---@field showConnector? boolean Show connector lines (default: true)
  readonly showConnector?: boolean
  // ---@field completedBgColor? RGBAColor|string Completed step icon background color
  readonly completedBgColor?: readonly [number, number, number, number?] | string
  // ---@field completedBorderColor? RGBAColor|string Completed step icon border color
  readonly completedBorderColor?: readonly [number, number, number, number?] | string
  // ---@field completedTextColor? RGBAColor|string Completed step icon text color
  readonly completedTextColor?: readonly [number, number, number, number?] | string
  // ---@field completedBoxShadow? table|false Completed step icon shadow
  readonly completedBoxShadow?: MakerUiTable | false
  // ---@field activeBgColor? RGBAColor|string Active step icon background color
  readonly activeBgColor?: readonly [number, number, number, number?] | string
  // ---@field activeBorderColor? RGBAColor|string Active step icon border color
  readonly activeBorderColor?: readonly [number, number, number, number?] | string
  // ---@field activeTextColor? RGBAColor|string Active step icon text color
  readonly activeTextColor?: readonly [number, number, number, number?] | string
  // ---@field activeBoxShadow? table|false Active step icon shadow
  readonly activeBoxShadow?: MakerUiTable | false
  // ---@field activeIconSize? number Active step icon size override
  readonly activeIconSize?: number
  // ---@field activeIconOffsetX? number Active step icon horizontal render offset
  readonly activeIconOffsetX?: number
  // ---@field activeIconOffsetY? number Active step icon vertical render offset
  readonly activeIconOffsetY?: number
  // ---@field pendingBgColor? RGBAColor|string Pending step icon background color
  readonly pendingBgColor?: readonly [number, number, number, number?] | string
  // ---@field pendingBorderColor? RGBAColor|string Pending step icon border color
  readonly pendingBorderColor?: readonly [number, number, number, number?] | string
  // ---@field pendingTextColor? RGBAColor|string Pending step icon text color
  readonly pendingTextColor?: readonly [number, number, number, number?] | string
  // ---@field pendingBoxShadow? table|false Pending step icon shadow
  readonly pendingBoxShadow?: MakerUiTable | false
  // ---@field errorBgColor? RGBAColor|string Error step icon background color
  readonly errorBgColor?: readonly [number, number, number, number?] | string
  // ---@field errorBorderColor? RGBAColor|string Error step icon border color
  readonly errorBorderColor?: readonly [number, number, number, number?] | string
  // ---@field errorTextColor? RGBAColor|string Error step icon text color
  readonly errorTextColor?: readonly [number, number, number, number?] | string
  // ---@field errorBoxShadow? table|false Error step icon shadow
  readonly errorBoxShadow?: MakerUiTable | false
  // ---@field connectorColor? RGBAColor|string Connector line color
  readonly connectorColor?: readonly [number, number, number, number?] | string
  // ---@field completedConnectorColor? RGBAColor|string Completed connector line color
  readonly completedConnectorColor?: readonly [number, number, number, number?] | string
  // ---@field pendingConnectorColor? RGBAColor|string Pending connector line color
  readonly pendingConnectorColor?: readonly [number, number, number, number?] | string
  // ---@field connectorWidth? number Connector line width
  readonly connectorWidth?: number
  // ---@field alternativeLabel? boolean Labels below icons (horizontal only)
  readonly alternativeLabel?: boolean
}
declare function Stepper(props: MakerStepperProps): MakerUiPage
