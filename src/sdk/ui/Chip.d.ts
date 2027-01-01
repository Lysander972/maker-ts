// Widgets/Chip.lua
/** Chip 控件支持的事件回调。 */
interface MakerChipEvents extends MakerWidgetEvents {
  // ---@field onDelete? fun(self: Chip) Delete callback
  /** Delete callback */
  readonly onDelete: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerChipProps
    },
  ) => void
  // ---@field onRemove? fun(self: Chip) Alias for onDelete
  /** Alias for onDelete */
  readonly onRemove: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerChipProps
    },
  ) => void
  // ---@field onSelect? fun(self: Chip, selected: boolean) Selection callback
  /** Selection callback */
  readonly onSelect: (
    this: void,
    self: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerChipProps
    },
    selected: boolean,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Chip 控件可绑定的事件及回调类型。 */
  readonly Chip: MakerChipEvents
}
/** Chip 控件可配置的布局、样式和行为属性。 */
interface MakerChipProps extends MakerWidgetProps, MakerEventFields<MakerChipEvents> {
  /** 控件显示的文字。 */
  readonly text?: string
  /** 向用户展示的标签。 */
  readonly label?: string
  /** Variant for Chip. */
  readonly variant?: 'filled' | 'outlined' | 'soft'
  /** 尺寸或大小。 */
  readonly size?: 'sm' | 'md' | 'lg'
  /** 是否停用控件交互。 */
  readonly disabled?: boolean
  /** 文本字号。 */
  readonly fontSize?: number
  /** 文字绘制颜色。 */
  readonly fontColor?: string | readonly [number, number, number, number?]

  // ---@field color? string "default" | "primary" | "secondary" | "success" | "warning" | "error"
  /** "default" | "primary" | "secondary" | "success" | "warning" | "error" */
  readonly color?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error'
  // ---@field variantBgColor? table Two-dimensional background color map { [variant] = { [color] = RGBAColor } }
  /** Two-dimensional background color map { [variant] = { [color] = RGBAColor } } */
  readonly variantBgColor?: MakerUiTable
  // ---@field variantTextColor? table Two-dimensional text color map { [variant] = { [color] = RGBAColor } }
  /** Two-dimensional text color map { [variant] = { [color] = RGBAColor } } */
  readonly variantTextColor?: MakerUiTable
  // ---@field variantBorderColor? table Two-dimensional border color map { [variant] = { [color] = RGBAColor } }
  /** Two-dimensional border color map { [variant] = { [color] = RGBAColor } } */
  readonly variantBorderColor?: MakerUiTable
  // ---@field variantBorderWidth? table Two-dimensional border width map { [variant] = { [color] = number } }
  /** Two-dimensional border width map { [variant] = { [color] = number } } */
  readonly variantBorderWidth?: MakerUiTable
  // ---@field icon? string Leading icon
  /** Leading icon */
  readonly icon?: string
  // ---@field avatar? table Avatar props { name, src, initials }
  /** Avatar props { name, src, initials } */
  readonly avatar?: MakerUiTable
  // ---@field deletable? boolean Show delete button
  /** Show delete button */
  readonly deletable?: boolean
  // ---@field removable? boolean Alias for deletable
  /** Alias for deletable */
  readonly removable?: boolean
  // ---@field selectable? boolean Enable selection
  /** Enable selection */
  readonly selectable?: boolean
  // ---@field selected? boolean Is selected
  /** Is selected */
  readonly selected?: boolean
}
/** 在 TSX 布局中声明 Chip 控件。 */
declare class Chip extends MakerWidgetComponent<MakerChipProps> {}
