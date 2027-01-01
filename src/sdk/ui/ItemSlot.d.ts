// Components/ItemSlot.lua
/** ItemSlot 控件支持的事件回调。 */
interface MakerItemSlotEvents extends MakerWidgetEvents {
  // ---@field onSlotClick? fun(slot: ItemSlot, item: table) Click callback
  /** Click callback */
  readonly onSlotClick: (
    this: void,
    slot: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerItemSlotProps
    },
    item: MakerUiTable,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** ItemSlot 控件可绑定的事件及回调类型。 */
  readonly ItemSlot: MakerItemSlotEvents
}
/** ItemSlot 控件可配置的布局、样式和行为属性。 */
interface MakerItemSlotProps extends MakerWidgetProps, MakerEventFields<MakerItemSlotEvents> {
  // ---@field slotId string|number Unique slot identifier
  /** Unique slot identifier */
  readonly slotId: string | number
  // ---@field slotCategory? string Slot category: "equipment" or "inventory" (default: "inventory")
  /** Slot category: "equipment" or "inventory" (default: "inventory") */
  readonly slotCategory?: string
  // ---@field slotType? string Slot type for validation
  /** Slot type for validation */
  readonly slotType?: string
  // ---@field slotTypeIcon? string Icon to show when slot is empty
  /** Icon to show when slot is empty */
  readonly slotTypeIcon?: string
  // ---@field size? number Slot size in pixels (default: 64)
  /** Slot size in pixels (default: 64) */
  readonly size?: number
  // ---@field item? table Current item data { id, name, icon, type, ... }
  /** Current item data { id, name, icon, type, ... } */
  readonly item?: MakerUiTable
  // ---@field showTypeIcon? boolean Show slot type icon when empty (default: true)
  /** Show slot type icon when empty (default: true) */
  readonly showTypeIcon?: boolean
}
/** 在 TSX 布局中声明 ItemSlot 控件。 */
declare class ItemSlot extends MakerWidgetComponent<MakerItemSlotProps> {}
