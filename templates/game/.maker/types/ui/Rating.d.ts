// Widgets/Rating.lua
interface MakerRatingEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(rating: Rating, value: number) Value change callback
  readonly onChange: (
    this: void,
    rating: MakerRuntimeWidget & { readonly props: MakerRatingProps },
    value: number,
  ) => void
  // ---@field onHover? fun(rating: Rating, value: number) Hover value callback
  readonly onHover: (
    this: void,
    rating: MakerRuntimeWidget & { readonly props: MakerRatingProps },
    value: number,
  ) => void
}
interface MakerEventSchema {
  readonly Rating: MakerRatingEvents
}
interface MakerRatingProps extends MakerWidgetProps, MakerEventFields<MakerRatingEvents> {
  readonly gap?: number
  readonly value?: number
  readonly max?: number
  readonly disabled?: boolean

  // ---@field inactiveFilled? boolean Fill inactive icons instead of outlining them (default: false).
  readonly inactiveFilled?: boolean
  // ---@field precision? number Rating precision: 1 = full, 0.5 = half, 0.1 = tenth (default: 1)
  readonly precision?: number
  // ---@field size? string "xs" | "sm" | "md" | "lg" | "xl" (default: "md")
  readonly size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  // ---@field icon? string "star" | "heart" | "circle" | "square" (default: "star")
  readonly icon?: 'star' | 'heart' | 'circle' | 'square'
  // ---@field readOnly? boolean Read-only mode (default: false)
  readonly readOnly?: boolean
  // ---@field highlightSelectedOnly? boolean Only highlight the selected star (default: false)
  readonly highlightSelectedOnly?: boolean
  // ---@field showLabel? boolean Show numeric label (default: false)
  readonly showLabel?: boolean
  // ---@field activeColor? RGBAColor|string Color for active stars (default: warning)
  readonly activeColor?: readonly [number, number, number, number?] | string
  // ---@field inactiveColor? RGBAColor|string Color for inactive stars (default: border)
  readonly inactiveColor?: readonly [number, number, number, number?] | string
  // ---@field hoverColor? RGBAColor|string Color for hovered stars
  readonly hoverColor?: readonly [number, number, number, number?] | string
  // ---@field iconSize? number Custom icon size
  readonly iconSize?: number
}
declare function Rating(props: MakerRatingProps): MakerUiPage
