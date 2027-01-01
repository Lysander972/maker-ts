// Widgets/Rating.lua
/** Rating 控件支持的事件回调。 */
interface MakerRatingEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(rating: Rating, value: number) Value change callback
  /** Value change callback */
  readonly onChange: (
    this: void,
    rating: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerRatingProps
    },
    value: number,
  ) => void
  // ---@field onHover? fun(rating: Rating, value: number) Hover value callback
  /** Hover value callback */
  readonly onHover: (
    this: void,
    rating: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerRatingProps
    },
    value: number,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Rating 控件可绑定的事件及回调类型。 */
  readonly Rating: MakerRatingEvents
}
/** Rating 控件可配置的布局、样式和行为属性。 */
interface MakerRatingProps extends MakerWidgetProps, MakerEventFields<MakerRatingEvents> {
  /** 相邻行与列之间的间距。 */
  readonly gap?: number
  /** 当前值。 */
  readonly value?: number
  /** 可选数值的上界。 */
  readonly max?: number
  /** 是否停用控件交互。 */
  readonly disabled?: boolean

  // ---@field inactiveFilled? boolean Fill inactive icons instead of outlining them (default: false).
  /** Fill inactive icons instead of outlining them (default: false). */
  readonly inactiveFilled?: boolean
  // ---@field precision? number Rating precision: 1 = full, 0.5 = half, 0.1 = tenth (default: 1)
  /** Rating precision: 1 = full, 0.5 = half, 0.1 = tenth (default: 1) */
  readonly precision?: number
  // ---@field size? string "xs" | "sm" | "md" | "lg" | "xl" (default: "md")
  /** "xs" | "sm" | "md" | "lg" | "xl" (default: "md") */
  readonly size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  // ---@field icon? string "star" | "heart" | "circle" | "square" (default: "star")
  /** "star" | "heart" | "circle" | "square" (default: "star") */
  readonly icon?: 'star' | 'heart' | 'circle' | 'square'
  // ---@field readOnly? boolean Read-only mode (default: false)
  /** Read-only mode (default: false) */
  readonly readOnly?: boolean
  // ---@field highlightSelectedOnly? boolean Only highlight the selected star (default: false)
  /** Only highlight the selected star (default: false) */
  readonly highlightSelectedOnly?: boolean
  // ---@field showLabel? boolean Show numeric label (default: false)
  /** Show numeric label (default: false) */
  readonly showLabel?: boolean
  // ---@field activeColor? RGBAColor|string Color for active stars (default: warning)
  /** Color for active stars (default: warning) */
  readonly activeColor?: readonly [number, number, number, number?] | string
  // ---@field inactiveColor? RGBAColor|string Color for inactive stars (default: border)
  /** Color for inactive stars (default: border) */
  readonly inactiveColor?: readonly [number, number, number, number?] | string
  // ---@field hoverColor? RGBAColor|string Color for hovered stars
  /** Color for hovered stars */
  readonly hoverColor?: readonly [number, number, number, number?] | string
  // ---@field iconSize? number Custom icon size
  /** Custom icon size */
  readonly iconSize?: number
}
/** 在 TSX 布局中声明 Rating 控件。 */
declare class Rating extends MakerWidgetComponent<MakerRatingProps> {}
