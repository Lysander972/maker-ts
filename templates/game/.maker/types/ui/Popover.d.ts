// Widgets/Popover.lua
interface MakerPopoverEvents extends MakerWidgetEvents {
  // ---@field onOpen? fun(popover: Popover) Called when popover opens
  readonly onOpen: (
    this: void,
    popover: MakerRuntimeWidget & { readonly props: MakerPopoverProps },
  ) => void
  // ---@field onClose? fun(popover: Popover) Called when popover closes
  readonly onClose: (
    this: void,
    popover: MakerRuntimeWidget & { readonly props: MakerPopoverProps },
  ) => void
}
interface MakerEventSchema {
  readonly Popover: MakerPopoverEvents
}
interface MakerPopoverProps
  extends MakerWidgetProps, MakerContainer, MakerEventFields<MakerPopoverEvents> {
  readonly maxWidth?: number
  readonly title?: string
  readonly message?: string

  // ---@field placement? string "top" | "bottom" | "left" | "right" | "top-start" | "top-end" | "bottom-start" | "bottom-end" (default: "bottom")
  readonly placement?:
    'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end'
  // ---@field trigger? string "click" | "hover" | "focus" | "manual" (default: "click")
  readonly trigger?: 'click' | 'hover' | 'focus' | 'manual'
  // ---@field offset? number Distance from anchor element (default: 8)
  readonly offset?: number
  // ---@field content? string|fun(nvg: any, x: number, y: number, w: number, h: number) Popover content
  readonly content?: string
  // ---@field titleTextColor? RGBAColor|string Title text color
  readonly titleTextColor?: readonly [number, number, number, number?] | string
  // ---@field contentTextColor? RGBAColor|string Content text color
  readonly contentTextColor?: readonly [number, number, number, number?] | string
  // ---@field arrowColor? RGBAColor|string Arrow color (defaults to backgroundColor)
  readonly arrowColor?: readonly [number, number, number, number?] | string
  // ---@field showArrow? boolean Show arrow pointing to anchor (default: true)
  readonly showArrow?: boolean
  // ---@field arrowSize? number Arrow size in pixels (default: 8)
  readonly arrowSize?: number
  // ---@field elevation? number Shadow elevation (default: 8)
  readonly elevation?: number
  // ---@field animationDuration? number Open/close animation duration (default: 0.15)
  readonly animationDuration?: number
  // ---@field closeOnClickOutside? boolean Close when clicking outside (default: true)
  readonly closeOnClickOutside?: boolean
  // ---@field closeOnEsc? boolean Close on Escape key (default: true)
  readonly closeOnEsc?: boolean
}
declare function Popover(props: MakerPopoverProps): MakerUiPage
