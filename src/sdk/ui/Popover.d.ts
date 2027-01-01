// Widgets/Popover.lua
/** Popover 控件支持的事件回调。 */
interface MakerPopoverEvents extends MakerWidgetEvents {
  // ---@field onOpen? fun(popover: Popover) Called when popover opens
  /** Called when popover opens */
  readonly onOpen: (
    this: void,
    popover: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerPopoverProps
    },
  ) => void
  // ---@field onClose? fun(popover: Popover) Called when popover closes
  /** Called when popover closes */
  readonly onClose: (
    this: void,
    popover: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerPopoverProps
    },
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Popover 控件可绑定的事件及回调类型。 */
  readonly Popover: MakerPopoverEvents
}
/** Popover 控件可配置的布局、样式和行为属性。 */
interface MakerPopoverProps
  extends MakerWidgetProps, MakerContainer, MakerEventFields<MakerPopoverEvents> {
  /** 允许的最大宽度。 */
  readonly maxWidth?: number
  /** Title for Popover. */
  readonly title?: string
  /** Message for Popover. */
  readonly message?: string

  // ---@field placement? string "top" | "bottom" | "left" | "right" | "top-start" | "top-end" | "bottom-start" | "bottom-end" (default: "bottom")
  /** "top" | "bottom" | "left" | "right" | "top-start" | "top-end" | "bottom-start" | "bottom-end" (default: "bottom") */
  readonly placement?:
    'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end'
  // ---@field trigger? string "click" | "hover" | "focus" | "manual" (default: "click")
  /** "click" | "hover" | "focus" | "manual" (default: "click") */
  readonly trigger?: 'click' | 'hover' | 'focus' | 'manual'
  // ---@field offset? number Distance from anchor element (default: 8)
  /** Distance from anchor element (default: 8) */
  readonly offset?: number
  // ---@field content? string|fun(nvg: any, x: number, y: number, w: number, h: number) Popover content
  /** Popover content */
  readonly content?: string
  // ---@field titleTextColor? RGBAColor|string Title text color
  /** Title text color */
  readonly titleTextColor?: readonly [number, number, number, number?] | string
  // ---@field contentTextColor? RGBAColor|string Content text color
  /** Content text color */
  readonly contentTextColor?: readonly [number, number, number, number?] | string
  // ---@field arrowColor? RGBAColor|string Arrow color (defaults to backgroundColor)
  /** Arrow color (defaults to backgroundColor) */
  readonly arrowColor?: readonly [number, number, number, number?] | string
  // ---@field showArrow? boolean Show arrow pointing to anchor (default: true)
  /** Show arrow pointing to anchor (default: true) */
  readonly showArrow?: boolean
  // ---@field arrowSize? number Arrow size in pixels (default: 8)
  /** Arrow size in pixels (default: 8) */
  readonly arrowSize?: number
  // ---@field elevation? number Shadow elevation (default: 8)
  /** Shadow elevation (default: 8) */
  readonly elevation?: number
  // ---@field animationDuration? number Open/close animation duration (default: 0.15)
  /** Open/close animation duration (default: 0.15) */
  readonly animationDuration?: number
  // ---@field closeOnClickOutside? boolean Close when clicking outside (default: true)
  /** Close when clicking outside (default: true) */
  readonly closeOnClickOutside?: boolean
  // ---@field closeOnEsc? boolean Close on Escape key (default: true)
  /** Close on Escape key (default: true) */
  readonly closeOnEsc?: boolean
}
/** 在 TSX 布局中声明 Popover 控件。 */
declare class Popover extends MakerWidgetComponent<MakerPopoverProps> {}
