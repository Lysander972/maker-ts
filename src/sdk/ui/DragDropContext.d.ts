// Components/DragDropContext.lua
interface MakerDragDropContextEvents extends MakerWidgetEvents {
  // ---@field onDragStart? fun(itemData: any, sourceSlot: any) Called when drag starts
  readonly onDragStart: (this: void, itemData: MakerUiData, sourceSlot: MakerUiData) => void
  // ---@field onDragEnd? fun(itemData: any, sourceSlot: any, targetSlot: any, success: boolean) Called when drag ends
  readonly onDragEnd: (
    this: void,
    itemData: MakerUiData,
    sourceSlot: MakerUiData,
    targetSlot: MakerUiData,
    success: boolean,
  ) => void
  // ---@field onDragCancel? fun(itemData: any, sourceSlot: any) Called when drag is cancelled
  readonly onDragCancel: (this: void, itemData: MakerUiData, sourceSlot: MakerUiData) => void
}
interface MakerEventSchema {
  readonly DragDropContext: MakerDragDropContextEvents
}
interface MakerDragDropContextProps
  extends MakerWidgetProps, MakerEventFields<MakerDragDropContextEvents> {}
declare function DragDropContext(props: MakerDragDropContextProps): MakerUiPage
