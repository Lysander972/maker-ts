// Widgets/Pagination.lua
/** Pagination 控件支持的事件回调。 */
interface MakerPaginationEvents extends MakerWidgetEvents {
  // ---@field onChange? fun(pagination: Pagination, page: number) Page change callback
  /** Page change callback */
  readonly onChange: (
    this: void,
    pagination: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerPaginationProps
    },
    page: number,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Pagination 控件可绑定的事件及回调类型。 */
  readonly Pagination: MakerPaginationEvents
}
/** Pagination 控件可配置的布局、样式和行为属性。 */
interface MakerPaginationProps
  extends Omit<MakerWidgetProps, 'shape'>, MakerEventFields<MakerPaginationEvents> {
  /** Shape for Pagination. */
  readonly shape?: 'rounded' | 'circular' | 'square'
  /** 相邻行与列之间的间距。 */
  readonly gap?: number
  /** Current for Pagination. */
  readonly current?: number
  /** Total for Pagination. */
  readonly total?: number
  /** 是否停用控件交互。 */
  readonly disabled?: boolean

  // ---@field prevIcon? string Previous-page glyph; nil keeps the built-in chevron
  /** Previous-page glyph; nil keeps the built-in chevron */
  readonly prevIcon?: string
  // ---@field nextIcon? string Next-page glyph; nil keeps the built-in chevron
  /** Next-page glyph; nil keeps the built-in chevron */
  readonly nextIcon?: string
  // ---@field ellipsisIcon? string Ellipsis glyph; nil keeps the three-dot text
  /** Ellipsis glyph; nil keeps the three-dot text */
  readonly ellipsisIcon?: string
  // ---@field ellipsisIconSize? number Ellipsis glyph size; defaults to navIconSize or fontSize
  /** Ellipsis glyph size; defaults to navIconSize or fontSize */
  readonly ellipsisIconSize?: number
  // ---@field navIconSize? number Arrow/ellipsis glyph size in logical pixels; defaults to fontSize
  /** Arrow/ellipsis glyph size in logical pixels; defaults to fontSize */
  readonly navIconSize?: number
  // ---@field currentPage? number Current page number (default: 1)
  /** Current page number (default: 1) */
  readonly currentPage?: number
  // ---@field page? number Alias for currentPage
  /** Alias for currentPage */
  readonly page?: number
  // ---@field totalPages? number Total number of pages (default: 1)
  /** Total number of pages (default: 1) */
  readonly totalPages?: number
  // ---@field count? number Alias for totalPages
  /** Alias for totalPages */
  readonly count?: number
  // ---@field siblingCount? number Pages shown on each side of current (default: 1)
  /** Pages shown on each side of current (default: 1) */
  readonly siblingCount?: number
  // ---@field boundaryCount? number Pages shown at start/end (default: 1)
  /** Pages shown at start/end (default: 1) */
  readonly boundaryCount?: number
  // ---@field size? string "sm" | "md" | "lg" (default: "md")
  /** "sm" | "md" | "lg" (default: "md") */
  readonly size?: 'sm' | 'md' | 'lg'
  // ---@field variant? string "outlined" | "filled" | "text" (default: "outlined")
  /** "outlined" | "filled" | "text" (default: "outlined") */
  readonly variant?: 'outlined' | 'filled' | 'text'
  // ---@field showFirstButton? boolean Show first page button (default: false)
  /** Show first page button (default: false) */
  readonly showFirstButton?: boolean
  // ---@field showLastButton? boolean Show last page button (default: false)
  /** Show last page button (default: false) */
  readonly showLastButton?: boolean
  // ---@field showPrevNext? boolean Show prev/next buttons (default: true)
  /** Show prev/next buttons (default: true) */
  readonly showPrevNext?: boolean
  // ---@field hideDisabled? boolean Hide prev/next when disabled (default: false)
  /** Hide prev/next when disabled (default: false) */
  readonly hideDisabled?: boolean
  // ---@field color? string Theme color name (default: "primary")
  /** Theme color name (default: "primary") */
  readonly color?: string
  // ---@field buttonSize? number Custom button size
  /** Custom button size */
  readonly buttonSize?: number
  // ---@field fontSize? number Custom font size
  /** Custom font size */
  readonly fontSize?: number
  // ---@field hoverBgColor? RGBAColor|string|false Hover background color (false to disable, default: baseColor@10%)
  /** Hover background color (false to disable, default: baseColor@10%) */
  readonly hoverBgColor?: readonly [number, number, number, number?] | string | false
  // ---@field buttonBoxShadow? table Per-button box shadow (not container-level)
  /** Per-button box shadow (not container-level) */
  readonly buttonBoxShadow?: MakerUiTable
  // ---@field activeButtonBoxShadow? table Active page button box shadow (default: uses buttonBoxShadow)
  /** Active page button box shadow (default: uses buttonBoxShadow) */
  readonly activeButtonBoxShadow?: MakerUiTable
  // ---@field buttonBgColor? RGBAColor|string Normal button background color for outlined variant (default: transparent)
  /** Normal button background color for outlined variant (default: transparent) */
  readonly buttonBgColor?: readonly [number, number, number, number?] | string
  // ---@field activeFontWeight? string Font weight for active page button (default: fontWeight)
  /** Font weight for active page button (default: fontWeight) */
  readonly activeFontWeight?: string
}
/** 在 TSX 布局中声明 Pagination 控件。 */
declare class Pagination extends MakerWidgetComponent<MakerPaginationProps> {}
