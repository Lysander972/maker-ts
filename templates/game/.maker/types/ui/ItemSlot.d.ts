// Components/ItemSlot.lua
interface MakerItemSlotEvents extends MakerWidgetEvents {
  // ---@field onSlotClick? fun(slot: ItemSlot, item: table) Click callback
  readonly onSlotClick: (
    this: void,
    slot: MakerRuntimeWidget & { readonly props: MakerItemSlotProps },
    item: MakerUiTable,
  ) => void
}
interface MakerEventSchema {
  readonly ItemSlot: MakerItemSlotEvents
}
interface MakerItemSlotProps extends MakerWidgetProps, MakerEventFields<MakerItemSlotEvents> {
  // ---@field slotId string|number Unique slot identifier
  readonly slotId: string | number
  // ---@field slotCategory? string Slot category: "equipment" or "inventory" (default: "inventory")
  readonly slotCategory?: string
  // ---@field slotType? string Slot type for validation
  readonly slotType?: string
  // ---@field slotTypeIcon? string Icon to show when slot is empty
  readonly slotTypeIcon?: string
  // ---@field size? number Slot size in pixels (default: 64)
  readonly size?: number
  // ---@field item? table Current item data { id, name, icon, type, ... }
  readonly item?: MakerUiTable
  // ---@field showTypeIcon? boolean Show slot type icon when empty (default: true)
  readonly showTypeIcon?: boolean
}
declare function ItemSlot(props: MakerItemSlotProps): MakerUiPage
