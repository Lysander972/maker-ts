/**
 * UI 1.1.0 Core/UILoader.lua expands $name from the second argument of UI.LoadJSON.
 * @need implementation: impl-author-types
 */
type MakerEventFields<Events> = Partial<Events>
interface MakerPointerEvent {
  IsPrimaryAction(): boolean
  IsPrimaryButton(): boolean
  IsSecondaryButton(): boolean
  IsMiddleButton(): boolean
  IsTouch(): boolean
  IsMouse(): boolean
  IsPen(): boolean
  StopPropagation(): void
  IsPropagationStopped(): boolean
  PreventDefault(): void
  IsDefaultPrevented(): boolean
  Clone(): MakerPointerEvent
  readonly type: string
  readonly pointerId: number
  readonly pointerType: 'mouse' | 'touch' | 'pen'
  readonly x: number
  readonly y: number
  readonly pressure: number
  readonly button: number
  readonly buttons: number
  readonly isPrimary: boolean
  readonly timestamp: number
  readonly target?: MakerRuntimeWidget
  readonly currentTarget?: MakerRuntimeWidget
  readonly deltaX: number
  readonly deltaY: number
}
interface MakerGestureEvent {
  readonly type: string
  readonly x: number
  readonly y: number
  readonly target?: MakerRuntimeWidget
  readonly pointerId: number
  readonly pointerType: 'mouse' | 'touch'
  readonly timestamp: number
  readonly tapCount: number
  readonly direction: string
  readonly velocity: number
  readonly distance: number
  readonly deltaX: number
  readonly deltaY: number
  readonly totalDeltaX: number
  readonly totalDeltaY: number
  readonly scale: number
  readonly centerX: number
  readonly centerY: number
  readonly duration: number
}
interface MakerDate {
  readonly year: number
  readonly month: number
  readonly day: number
}
interface MakerTime {
  readonly hour: number
  readonly minute: number
  readonly second: number
}
interface MakerColor {
  readonly r: number
  readonly g: number
  readonly b: number
  readonly a: number
  readonly h: number
  readonly s: number
  readonly v: number
  readonly hex: string
}
type MakerDateSelection =
  | MakerDate
  | readonly MakerDate[]
  | { readonly start?: MakerDate; readonly end?: MakerDate }
  | undefined
type MakerEventsOf<Tag> = Tag extends keyof MakerEventSchema
  ? MakerEventSchema[Tag]
  : MakerWidgetEvents
type MakerEventHandler<Tag, Key> = Key extends keyof MakerEventsOf<Tag>
  ? MakerEventsOf<Tag>[Key]
  : never
interface MakerEventSchema {}
