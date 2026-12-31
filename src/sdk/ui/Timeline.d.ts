// Widgets/Timeline.lua
interface MakerTimelineEvents extends MakerWidgetEvents {
  // ---@field onItemClick? fun(timeline: Timeline, item: TimelineItem, index: number) Item click callback
  readonly onItemClick: (
    this: void,
    timeline: MakerRuntimeWidget & { readonly props: MakerTimelineProps },
    item: MakerTimelineItem,
    index: number,
  ) => void
}
interface MakerEventSchema {
  readonly Timeline: MakerTimelineEvents
}
interface MakerTimelineProps
  extends Omit<MakerWidgetProps, 'position'>, MakerEventFields<MakerTimelineEvents> {
  readonly position?: 'left' | 'right' | 'alternate'
  readonly gap?: number
  // ---@field items? TimelineItem[] Timeline items array
  readonly items?: ReadonlyArray<MakerTimelineItem>
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  readonly size?: 'sm' | 'md' | 'lg'
  // ---@field variant? string "default" | "outlined" | "filled" (default: "default")
  readonly variant?: 'default' | 'outlined' | 'filled'
  // ---@field connectorStyle? string "solid" | "dashed" | "dotted" (default: "solid")
  readonly connectorStyle?: 'solid' | 'dashed' | 'dotted'
  // ---@field showConnector? boolean Show connector lines (default: true)
  readonly showConnector?: boolean
  // ---@field lineColor? RGBAColor|string Connector line color (default: border)
  readonly lineColor?: readonly [number, number, number, number?] | string
  // ---@field dotColor? RGBAColor|string Dot color (default: primary)
  readonly dotColor?: readonly [number, number, number, number?] | string
  // ---@field dotSize? number Custom dot size
  readonly dotSize?: number
  // ---@field lineWidth? number Custom line width
  readonly lineWidth?: number
  // ---@field fontSize? number Custom font size
  readonly fontSize?: number
  // ---@field titleSize? number Custom title font size
  readonly titleSize?: number
  // ---@field titleFontWeight? string Title font weight (default: fontWeight)
  readonly titleFontWeight?: string
  // ---@field titleColor? string|RGBAColor Title text color
  readonly titleColor?: string | readonly [number, number, number, number?]
  // ---@field hoverTitleColor? string|RGBAColor Hovered title text color
  readonly hoverTitleColor?: string | readonly [number, number, number, number?]
  // ---@field descriptionColor? string|RGBAColor Description text color
  readonly descriptionColor?: string | readonly [number, number, number, number?]
  // ---@field timeColor? string|RGBAColor Time/label text color
  readonly timeColor?: string | readonly [number, number, number, number?]
  // ---@field dotBorderColor? string|RGBAColor|false Dot border color
  readonly dotBorderColor?: string | readonly [number, number, number, number?] | false
  // ---@field dotBorderWidth? number Dot border width
  readonly dotBorderWidth?: number
  // ---@field dotBoxShadow? table|false Dot shadow
  readonly dotBoxShadow?: MakerUiTable | false
  // ---@field contentGap? number Gap between content elements
  readonly contentGap?: number
}
declare function Timeline(props: MakerTimelineProps): MakerUiPage
