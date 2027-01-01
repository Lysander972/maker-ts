// Components/DragDropContext.lua
/** DragDropContext 控件支持的事件回调。 */
interface MakerDragDropContextEvents extends MakerWidgetEvents {
  // ---@field onDragStart? fun(itemData: any, sourceSlot: any) Called when drag starts
  /** Called when drag starts */
  readonly onDragStart: (this: void, itemData: MakerUiData, sourceSlot: MakerUiData) => void
  // ---@field onDragEnd? fun(itemData: any, sourceSlot: any, targetSlot: any, success: boolean) Called when drag ends
  /** Called when drag ends */
  readonly onDragEnd: (
    this: void,
    itemData: MakerUiData,
    sourceSlot: MakerUiData,
    targetSlot: MakerUiData,
    success: boolean,
  ) => void
  // ---@field onDragCancel? fun(itemData: any, sourceSlot: any) Called when drag is cancelled
  /** Called when drag is cancelled */
  readonly onDragCancel: (this: void, itemData: MakerUiData, sourceSlot: MakerUiData) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** DragDropContext 控件可绑定的事件及回调类型。 */
  readonly DragDropContext: MakerDragDropContextEvents
}
/** DragDropContext 控件可配置的布局、样式和行为属性。 */
interface MakerDragDropContextProps
  extends MakerWidgetProps, MakerEventFields<MakerDragDropContextEvents> {}
/** 在 TSX 布局中声明 DragDropContext 控件。 */
declare class DragDropContext extends MakerWidgetComponent<MakerDragDropContextProps> {}
