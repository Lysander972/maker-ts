// Widgets/Slider.lua
interface MakerSliderEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(self: Slider, value: number) Change callback
  readonly onChange: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerSliderProps },
    value: number,
  ) => void
  // ---@field onChangeEnd? fun(self: Slider, value: number) Change end callback
  readonly onChangeEnd: (
    this: void,
    self: MakerRuntimeWidget & { readonly props: MakerSliderProps },
    value: number,
  ) => void
}
interface MakerEventSchema {
  readonly Slider: MakerSliderEvents
}
interface MakerSliderProps extends MakerWidgetProps, MakerEventFields<MakerSliderEvents> {
  readonly value?: number
  readonly min?: number
  readonly max?: number
  readonly step?: number
  readonly disabled?: boolean

  // ---@field trackHeight? number Track height (default: 4)
  readonly trackHeight?: number
  // ---@field thumbSize? number Legacy square thumb size (default: 16); fallback for width and height
  readonly thumbSize?: number
  // ---@field thumbWidth? number Thumb width in logical pixels; falls back to thumbSize
  readonly thumbWidth?: number
  // ---@field thumbHeight? number Thumb height in logical pixels; falls back to thumbSize
  readonly thumbHeight?: number
  // ---@field thumbCornerShape? "round"|"bevel" Thumb corner treatment; uses thumbBorderRadius
  readonly thumbCornerShape?: 'round' | 'bevel'
  // ---@field thumbBorderRadius? number|table Thumb radius: number or four numeric corner sizes/pairs
  readonly thumbBorderRadius?: number | MakerUiTable
  // ---@field thumbBorderAlign? "center"|"inside"|"outside" Uniform thumb border alignment
  readonly thumbBorderAlign?: 'center' | 'inside' | 'outside'
  // ---@field trackFillGradient? table Gradient fill for track { direction: string, from: {RGBA}, to: {RGBA} }
  readonly trackFillGradient?: MakerUiTable
  // ---@field thumbBorderGradient? table Gradient stroke for thumb border { direction: string, from: {RGBA}, to: {RGBA} }
  readonly thumbBorderGradient?: MakerUiTable
  // ---@field thumbBoxShadow? table|false Custom thumb shadow, or false to disable
  readonly thumbBoxShadow?: MakerUiTable | false
}
declare function Slider(props: MakerSliderProps): MakerUiPage
