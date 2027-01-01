// Widgets/RichText.lua
/** RichText 控件支持的事件回调。 */
interface MakerRichTextEvents extends MakerWidgetEvents {
  // ---@field onLinkClick? fun(url: string, text: string) Link click callback
  /** Link click callback */
  readonly onLinkClick: (this: void, url: string, text: string) => void
  // ---@field onItemClick? fun(item: table, bounds: table) Item click callback
  /** Item click callback */
  readonly onItemClick: (this: void, item: MakerUiTable, bounds: MakerUiTable) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** RichText 控件可绑定的事件及回调类型。 */
  readonly RichText: MakerRichTextEvents
}
/** RichText 控件可配置的布局、样式和行为属性。 */
interface MakerRichTextProps extends MakerWidgetProps, MakerEventFields<MakerRichTextEvents> {
  /** 控件显示的文字。 */
  readonly text?: string

  // ---@field content? string Text content with tags
  /** Text content with tags */
  readonly content?: string
  // ---@field fontSize? number Base font size (default: 14)
  /** Base font size (default: 14) */
  readonly fontSize?: number
  // ---@field lineHeight? number Line height multiplier (default: 1.4)
  /** Line height multiplier (default: 1.4) */
  readonly lineHeight?: number
  // ---@field fontColor? RGBAColor|string Default text color RGBA
  /** Default text color RGBA */
  readonly fontColor?: readonly [number, number, number, number?] | string
  // ---@field linkColor? RGBAColor|string Link text color RGBA
  /** Link text color RGBA */
  readonly linkColor?: readonly [number, number, number, number?] | string
  // ---@field wrapWidth? number Max width before wrapping (default: container width)
  /** Max width before wrapping (default: container width) */
  readonly wrapWidth?: number
}
/** 在 TSX 布局中声明 RichText 控件。 */
declare class RichText extends MakerWidgetComponent<MakerRichTextProps> {}
