// Components/ChatWindow.lua
interface MakerChatWindowEvents extends MakerWidgetEvents {
  // ---@field onItemClick? fun(item: table) Item click callback
  readonly onItemClick: (this: void, item: MakerUiTable) => void
  // ---@field onLinkClick? fun(url: string, text: string) Link click callback
  readonly onLinkClick: (this: void, url: string, text: string) => void
}
interface MakerEventSchema {
  readonly ChatWindow: MakerChatWindowEvents
}
interface MakerChatWindowProps extends MakerWidgetProps, MakerEventFields<MakerChatWindowEvents> {
  // ---@field messages? table[] Initial messages
  readonly messages?: ReadonlyArray<MakerUiTable>
  // ---@field maxMessages? number Maximum messages to keep (default: 100)
  readonly maxMessages?: number
  // ---@field fontSize? number Font size (default: 14)
  readonly fontSize?: number
  // ---@field lineHeight? number Line height multiplier (default: 1.4)
  readonly lineHeight?: number
  // ---@field bubblePadding? number Padding inside bubbles (default: 8)
  readonly bubblePadding?: number
  // ---@field messageGap? number Gap between messages (default: 8)
  readonly messageGap?: number
}
declare function ChatWindow(props: MakerChatWindowProps): MakerUiPage
