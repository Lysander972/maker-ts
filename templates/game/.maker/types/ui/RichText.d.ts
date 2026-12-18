// Widgets/RichText.lua
interface MakerRichTextEvents extends MakerWidgetEvents {
  // ---@field onLinkClick? fun(url: string, text: string) Link click callback
  readonly onLinkClick: (this: void, url: string, text: string) => void
  // ---@field onItemClick? fun(item: table, bounds: table) Item click callback
  readonly onItemClick: (this: void, item: MakerUiTable, bounds: MakerUiTable) => void
}
interface MakerEventSchema {
  readonly RichText: MakerRichTextEvents
}
interface MakerRichTextProps extends MakerWidgetProps, MakerEventFields<MakerRichTextEvents> {
  readonly text?: string

  // ---@field content? string Text content with tags
  readonly content?: string
  // ---@field fontSize? number Base font size (default: 14)
  readonly fontSize?: number
  // ---@field lineHeight? number Line height multiplier (default: 1.4)
  readonly lineHeight?: number
  // ---@field fontColor? RGBAColor|string Default text color RGBA
  readonly fontColor?: readonly [number, number, number, number?] | string
  // ---@field linkColor? RGBAColor|string Link text color RGBA
  readonly linkColor?: readonly [number, number, number, number?] | string
  // ---@field wrapWidth? number Max width before wrapping (default: container width)
  readonly wrapWidth?: number
}
declare function RichText(props: MakerRichTextProps): MakerUiPage
