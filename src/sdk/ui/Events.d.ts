/**
 * 供 TSX 属性使用的可选事件回调。
 * UI 1.1.0 Core/UILoader.lua expands $name from the second argument of UI.LoadJSON.
 * @need implementation: impl-author-types
 */
type MakerEventFields<Events> = Partial<Events>
/** 记录鼠标、触摸或触控笔输入及事件传播状态。 */
interface MakerPointerEvent {
  /** Check whether this is a primary action event. */
  IsPrimaryAction(): boolean
  /** Check whether this is a primary button event. */
  IsPrimaryButton(): boolean
  /** Check whether this is a secondary button event. */
  IsSecondaryButton(): boolean
  /** Check whether this is a middle button event. */
  IsMiddleButton(): boolean
  /** Check whether this is a touch event. */
  IsTouch(): boolean
  /** Check whether this is a mouse event. */
  IsMouse(): boolean
  /** Check whether this is a pen event. */
  IsPen(): boolean
  /** 停止将本次事件继续传播给其他控件。 */
  StopPropagation(): void
  /** 检查本次事件是否已停止传播。 */
  IsPropagationStopped(): boolean
  /** 阻止本次事件的默认动作。 */
  PreventDefault(): void
  /** 检查本次事件的默认动作是否已被阻止。 */
  IsDefaultPrevented(): boolean
  /** 创建当前对象的副本。 */
  Clone(): MakerPointerEvent
  /** 事件或条目的类型。 */
  readonly type: string
  /** 同一次指针操作的标识。 */
  readonly pointerId: number
  /** 产生事件的输入设备类型。 */
  readonly pointerType: 'mouse' | 'touch' | 'pen'
  /** X 轴分量。 */
  readonly x: number
  /** Y 轴分量。 */
  readonly y: number
  /** 当前触点压力。 */
  readonly pressure: number
  /** Button for PointerEvent. */
  readonly button: number
  /** Buttons for PointerEvent. */
  readonly buttons: number
  /** Is primary for PointerEvent. */
  readonly isPrimary: boolean
  /** Timestamp for PointerEvent. */
  readonly timestamp: number
  /** 事件最初命中的控件。 */
  readonly target?: MakerRuntimeWidget
  /** 当前正在处理事件的控件。 */
  readonly currentTarget?: MakerRuntimeWidget
  /** 本次更新的水平位移。 */
  readonly deltaX: number
  /** 本次更新的垂直位移。 */
  readonly deltaY: number
}
/** 记录一次手势的触点、位移、速度和缩放信息。 */
interface MakerGestureEvent {
  /** 事件或条目的类型。 */
  readonly type: string
  /** X 轴分量。 */
  readonly x: number
  /** Y 轴分量。 */
  readonly y: number
  /** 事件最初命中的控件。 */
  readonly target?: MakerRuntimeWidget
  /** 同一次指针操作的标识。 */
  readonly pointerId: number
  /** 产生事件的输入设备类型。 */
  readonly pointerType: 'mouse' | 'touch'
  /** Timestamp for GestureEvent. */
  readonly timestamp: number
  /** Tap count for GestureEvent. */
  readonly tapCount: number
  /** 朝向向量。 */
  readonly direction: string
  /** Velocity for GestureEvent. */
  readonly velocity: number
  /** Distance for GestureEvent. */
  readonly distance: number
  /** 本次更新的水平位移。 */
  readonly deltaX: number
  /** 本次更新的垂直位移。 */
  readonly deltaY: number
  /** Total delta X for GestureEvent. */
  readonly totalDeltaX: number
  /** Total delta Y for GestureEvent. */
  readonly totalDeltaY: number
  /** 界面或手势的缩放倍数。 */
  readonly scale: number
  /** Center X for GestureEvent. */
  readonly centerX: number
  /** Center Y for GestureEvent. */
  readonly centerY: number
  /** 持续时间。 */
  readonly duration: number
}
/** 日期选择器使用的年、月、日。 */
interface MakerDate {
  /** Year for Date. */
  readonly year: number
  /** Month for Date. */
  readonly month: number
  /** Day for Date. */
  readonly day: number
}
/** 时间选择器使用的时、分、秒。 */
interface MakerTime {
  /** Hour for Time. */
  readonly hour: number
  /** Minute for Time. */
  readonly minute: number
  /** Second for Time. */
  readonly second: number
}
/** 同时提供 RGB、HSV 和十六进制表示的颜色。 */
interface MakerColor {
  /** 红色分量。 */
  readonly r: number
  /** 绿色分量。 */
  readonly g: number
  /** 蓝色分量。 */
  readonly b: number
  /** 透明度分量。 */
  readonly a: number
  /** H for Color. */
  readonly h: number
  /** S for Color. */
  readonly s: number
  /** V for Color. */
  readonly v: number
  /** Hex for Color. */
  readonly hex: string
}
/** 日期选择器的单日、多日、日期区间或未选择状态。 */
type MakerDateSelection =
  | MakerDate
  | readonly MakerDate[]
  | {
      /** 选择区间的起始日期。 */
      readonly start?: MakerDate
      /** 选择区间的结束日期。 */
      readonly end?: MakerDate
    }
  | undefined
/** 由控件标签选择事件表，普通控件使用基础事件。 */
type MakerEventsOf<Tag> = Tag extends keyof MakerEventSchema
  ? MakerEventSchema[Tag]
  : MakerWidgetEvents
/** 按控件标签和事件名取得回调类型。 */
type MakerEventHandler<Tag, Key> = Key extends keyof MakerEventsOf<Tag>
  ? MakerEventsOf<Tag>[Key]
  : never
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {}
