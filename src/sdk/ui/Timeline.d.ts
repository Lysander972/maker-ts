// Widgets/Timeline.lua
/** Timeline 控件支持的事件回调。 */
interface MakerTimelineEvents extends MakerWidgetEvents {
  // ---@field onItemClick? fun(timeline: Timeline, item: TimelineItem, index: number) Item click callback
  /** Item click callback */
  readonly onItemClick: (
    this: void,
    timeline: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerTimelineProps
    },
    item: MakerTimelineItem,
    index: number,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Timeline 控件可绑定的事件及回调类型。 */
  readonly Timeline: MakerTimelineEvents
}
/** Timeline 控件可配置的布局、样式和行为属性。 */
interface MakerTimelineProps
  extends Omit<MakerWidgetProps, 'position'>, MakerEventFields<MakerTimelineEvents> {
  /** 当前位置。 */
  readonly position?: 'left' | 'right' | 'alternate'
  /** 相邻行与列之间的间距。 */
  readonly gap?: number
  // ---@field items? TimelineItem[] Timeline items array
  /** Timeline items array */
  readonly items?: ReadonlyArray<MakerTimelineItem>
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  /** "sm" | "md" | "lg" (default: "md") */
  readonly size?: 'sm' | 'md' | 'lg'
  // ---@field variant? string "default" | "outlined" | "filled" (default: "default")
  /** "default" | "outlined" | "filled" (default: "default") */
  readonly variant?: 'default' | 'outlined' | 'filled'
  // ---@field connectorStyle? string "solid" | "dashed" | "dotted" (default: "solid")
  /** "solid" | "dashed" | "dotted" (default: "solid") */
  readonly connectorStyle?: 'solid' | 'dashed' | 'dotted'
  // ---@field showConnector? boolean Show connector lines (default: true)
  /** Show connector lines (default: true) */
  readonly showConnector?: boolean
  // ---@field lineColor? RGBAColor|string Connector line color (default: border)
  /** Connector line color (default: border) */
  readonly lineColor?: readonly [number, number, number, number?] | string
  // ---@field dotColor? RGBAColor|string Dot color (default: primary)
  /** Dot color (default: primary) */
  readonly dotColor?: readonly [number, number, number, number?] | string
  // ---@field dotSize? number Custom dot size
  /** Custom dot size */
  readonly dotSize?: number
  // ---@field lineWidth? number Custom line width
  /** Custom line width */
  readonly lineWidth?: number
  // ---@field fontSize? number Custom font size
  /** Custom font size */
  readonly fontSize?: number
  // ---@field titleSize? number Custom title font size
  /** Custom title font size */
  readonly titleSize?: number
  // ---@field titleFontWeight? string Title font weight (default: fontWeight)
  /** Title font weight (default: fontWeight) */
  readonly titleFontWeight?: string
  // ---@field titleColor? string|RGBAColor Title text color
  /** Title text color */
  readonly titleColor?: string | readonly [number, number, number, number?]
  // ---@field hoverTitleColor? string|RGBAColor Hovered title text color
  /** Hovered title text color */
  readonly hoverTitleColor?: string | readonly [number, number, number, number?]
  // ---@field descriptionColor? string|RGBAColor Description text color
  /** Description text color */
  readonly descriptionColor?: string | readonly [number, number, number, number?]
  // ---@field timeColor? string|RGBAColor Time/label text color
  /** Time/label text color */
  readonly timeColor?: string | readonly [number, number, number, number?]
  // ---@field dotBorderColor? string|RGBAColor|false Dot border color
  /** Dot border color */
  readonly dotBorderColor?: string | readonly [number, number, number, number?] | false
  // ---@field dotBorderWidth? number Dot border width
  /** Dot border width */
  readonly dotBorderWidth?: number
  // ---@field dotBoxShadow? table|false Dot shadow
  /** Dot shadow */
  readonly dotBoxShadow?: MakerUiTable | false
  // ---@field contentGap? number Gap between content elements
  /** Gap between content elements */
  readonly contentGap?: number
}
/** 在 TSX 布局中声明 Timeline 控件。 */
declare class Timeline extends MakerWidgetComponent<MakerTimelineProps> {}
