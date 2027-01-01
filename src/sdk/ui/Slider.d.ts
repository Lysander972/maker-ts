// Widgets/Slider.lua
/** Slider 控件支持的事件回调。 */
interface MakerSliderEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(self: Slider, value: number) Change callback
  /** Change callback */
  readonly onChange: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerSliderProps
    },
    value: number,
  ) => void
  // ---@field onChangeEnd? fun(self: Slider, value: number) Change end callback
  /** Change end callback */
  readonly onChangeEnd: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerSliderProps
    },
    value: number,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Slider 控件可绑定的事件及回调类型。 */
  readonly Slider: MakerSliderEvents
}
/** Slider 控件可配置的布局、样式和行为属性。 */
interface MakerSliderProps extends MakerWidgetProps, MakerEventFields<MakerSliderEvents> {
  /** 当前值。 */
  readonly value?: number
  /** 可选数值的下界。 */
  readonly min?: number
  /** 可选数值的上界。 */
  readonly max?: number
  /** 每次调整数值的步长。 */
  readonly step?: number
  /** 是否停用控件交互。 */
  readonly disabled?: boolean

  // ---@field trackHeight? number Track height (default: 4)
  /** Track height (default: 4) */
  readonly trackHeight?: number
  // ---@field thumbSize? number Legacy square thumb size (default: 16); fallback for width and height
  /** Legacy square thumb size (default: 16); fallback for width and height */
  readonly thumbSize?: number
  // ---@field thumbWidth? number Thumb width in logical pixels; falls back to thumbSize
  /** Thumb width in logical pixels; falls back to thumbSize */
  readonly thumbWidth?: number
  // ---@field thumbHeight? number Thumb height in logical pixels; falls back to thumbSize
  /** Thumb height in logical pixels; falls back to thumbSize */
  readonly thumbHeight?: number
  // ---@field thumbCornerShape? "round"|"bevel" Thumb corner treatment; uses thumbBorderRadius
  /** Thumb corner treatment; uses thumbBorderRadius */
  readonly thumbCornerShape?: 'round' | 'bevel'
  // ---@field thumbBorderRadius? number|table Thumb radius: number or four numeric corner sizes/pairs
  /** Thumb radius: number or four numeric corner sizes/pairs */
  readonly thumbBorderRadius?: number | MakerUiTable
  // ---@field thumbBorderAlign? "center"|"inside"|"outside" Uniform thumb border alignment
  /** Uniform thumb border alignment */
  readonly thumbBorderAlign?: 'center' | 'inside' | 'outside'
  // ---@field trackFillGradient? table Gradient fill for track { direction: string, from: {RGBA}, to: {RGBA} }
  /** Gradient fill for track { direction: string, from: {RGBA}, to: {RGBA} } */
  readonly trackFillGradient?: MakerUiTable
  // ---@field thumbBorderGradient? table Gradient stroke for thumb border { direction: string, from: {RGBA}, to: {RGBA} }
  /** Gradient stroke for thumb border { direction: string, from: {RGBA}, to: {RGBA} } */
  readonly thumbBorderGradient?: MakerUiTable
  // ---@field thumbBoxShadow? table|false Custom thumb shadow, or false to disable
  /** Custom thumb shadow, or false to disable */
  readonly thumbBoxShadow?: MakerUiTable | false
}
/** 在 TSX 布局中声明 Slider 控件。 */
declare class Slider extends MakerWidgetComponent<MakerSliderProps> {}
