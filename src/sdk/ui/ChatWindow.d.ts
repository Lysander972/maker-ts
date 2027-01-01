// Components/ChatWindow.lua
/** ChatWindow 控件支持的事件回调。 */
interface MakerChatWindowEvents extends MakerWidgetEvents {
  // ---@field onItemClick? fun(item: table) Item click callback
  /** Item click callback */
  readonly onItemClick: (this: void, item: MakerUiTable) => void
  // ---@field onLinkClick? fun(url: string, text: string) Link click callback
  /** Link click callback */
  readonly onLinkClick: (this: void, url: string, text: string) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** ChatWindow 控件可绑定的事件及回调类型。 */
  readonly ChatWindow: MakerChatWindowEvents
}
/** ChatWindow 控件可配置的布局、样式和行为属性。 */
interface MakerChatWindowProps extends MakerWidgetProps, MakerEventFields<MakerChatWindowEvents> {
  // ---@field messages? table[] Initial messages
  /** Initial messages */
  readonly messages?: ReadonlyArray<MakerUiTable>
  // ---@field maxMessages? number Maximum messages to keep (default: 100)
  /** Maximum messages to keep (default: 100) */
  readonly maxMessages?: number
  // ---@field fontSize? number Font size (default: 14)
  /** Font size (default: 14) */
  readonly fontSize?: number
  // ---@field lineHeight? number Line height multiplier (default: 1.4)
  /** Line height multiplier (default: 1.4) */
  readonly lineHeight?: number
  // ---@field bubblePadding? number Padding inside bubbles (default: 8)
  /** Padding inside bubbles (default: 8) */
  readonly bubblePadding?: number
  // ---@field messageGap? number Gap between messages (default: 8)
  /** Gap between messages (default: 8) */
  readonly messageGap?: number
}
/** 在 TSX 布局中声明 ChatWindow 控件。 */
declare class ChatWindow extends MakerWidgetComponent<MakerChatWindowProps> {}
