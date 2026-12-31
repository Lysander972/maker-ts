/// <reference path="./ui/Events.d.ts" />
/// <reference path="./ui/Accordion.d.ts" />
/// <reference path="./ui/Alert.d.ts" />
/// <reference path="./ui/Avatar.d.ts" />
/// <reference path="./ui/Badge.d.ts" />
/// <reference path="./ui/Breadcrumb.d.ts" />
/// <reference path="./ui/Button.d.ts" />
/// <reference path="./ui/Calendar.d.ts" />
/// <reference path="./ui/Card.d.ts" />
/// <reference path="./ui/Carousel.d.ts" />
/// <reference path="./ui/ChatWindow.d.ts" />
/// <reference path="./ui/Checkbox.d.ts" />
/// <reference path="./ui/Chip.d.ts" />
/// <reference path="./ui/ColorPicker.d.ts" />
/// <reference path="./ui/DatePicker.d.ts" />
/// <reference path="./ui/Divider.d.ts" />
/// <reference path="./ui/DragDropContext.d.ts" />
/// <reference path="./ui/Drawer.d.ts" />
/// <reference path="./ui/Dropdown.d.ts" />
/// <reference path="./ui/FileUpload.d.ts" />
/// <reference path="./ui/ItemSlot.d.ts" />
/// <reference path="./ui/Label.d.ts" />
/// <reference path="./ui/List.d.ts" />
/// <reference path="./ui/Menu.d.ts" />
/// <reference path="./ui/Modal.d.ts" />
/// <reference path="./ui/Pagination.d.ts" />
/// <reference path="./ui/Panel.d.ts" />
/// <reference path="./ui/Popover.d.ts" />
/// <reference path="./ui/ProgressBar.d.ts" />
/// <reference path="./ui/Rating.d.ts" />
/// <reference path="./ui/RichText.d.ts" />
/// <reference path="./ui/SafeAreaView.d.ts" />
/// <reference path="./ui/ScrollView.d.ts" />
/// <reference path="./ui/SimpleGrid.d.ts" />
/// <reference path="./ui/Skeleton.d.ts" />
/// <reference path="./ui/SkillTree.d.ts" />
/// <reference path="./ui/Slider.d.ts" />
/// <reference path="./ui/Slot.d.ts" />
/// <reference path="./ui/Spine.d.ts" />
/// <reference path="./ui/Sprite.d.ts" />
/// <reference path="./ui/Stepper.d.ts" />
/// <reference path="./ui/Svg.d.ts" />
/// <reference path="./ui/Table.d.ts" />
/// <reference path="./ui/Tabs.d.ts" />
/// <reference path="./ui/TextField.d.ts" />
/// <reference path="./ui/TimePicker.d.ts" />
/// <reference path="./ui/Timeline.d.ts" />
/// <reference path="./ui/Toast.d.ts" />
/// <reference path="./ui/Toggle.d.ts" />
/// <reference path="./ui/Tooltip.d.ts" />
/// <reference path="./ui/Tree.d.ts" />
/// <reference path="./ui/Values.d.ts" />
/// <reference path="./ui/VirtualList.d.ts" />
/// <reference path="./ui/Widget.d.ts" />
/**
 * Maker UI 1.1.0 · Core/UIInspector/Schema.lua · Schema.COMPONENTS
 * @need implementation: impl-author-types
 */
declare function MakerUI(): MakerUiPage
/**
 * @need implementation: impl-author-projection
 */
type MakerAsset = string & { readonly __makerAsset: unique symbol }
declare module 'maker/assets' {
  export type Asset = MakerAsset
}
type MakerUiPage = string & { readonly __makerUiPage: unique symbol }
type MakerLayout = (props: never) => MakerUiPage
// 各候选页面都可能被加载，绑定对象须满足它们的全部参数。
type MakerPageBinding<Page> = Page extends (props: infer Props) => MakerUiPage
  ? (handlers: {
      [K in keyof Props]: Props[K] extends (...args: infer A) => void
        ? (this: void, ...args: A) => void
        : never
    }) => void
  : never
type MakerPageEvents<Page> =
  MakerPageBinding<Page> extends (handlers: infer All) => void ? All : never
declare namespace JSX {
  type Element = MakerUiPage
  interface ElementChildrenAttribute {
    children: unknown
  }
}
interface MakerContainer {
  readonly children?: MakerUiPage | readonly MakerUiPage[]
}
declare function NanoVG(props: MakerWidgetProps): MakerUiPage

/**
 * Widget.lua 仅为实际分发的事件调用监听器。
 * @need implementation: impl-runtime-pointer-handlers
 */
type MakerDispatchedEvent = Exclude<
  keyof MakerWidgetEvents,
  'onLongPress' | 'onPan' | 'onSwipeLeft' | 'onSwipeRight' | 'onSwipeUp' | 'onSwipeDown'
>
type MakerRuntimeEvents<Owner> = {
  [
    K in MakerDispatchedEvent as K extends `on${infer Name}` ? Lowercase<Name> : never
  ]: K extends 'onClick'
    ? (this: void, widget: Owner, event?: MakerPointerEvent) => void
    : MakerWidgetEvents[K]
}

// 只标记实例的 props，构造参数和普通对象不参与此重载。
interface MakerRuntimeProps {
  readonly __makerWidgetProps: unique symbol
}
/**
 * 实例可以重新绑定控件事件，构造参数和其他属性保留各自的只读约束。
 * @need implementation: impl-runtime-pointer-handlers
 */
type MakerInstanceProps<Props> = MakerRuntimeProps &
  Omit<Props, keyof MakerWidgetEvents> & {
    -readonly [K in keyof Props as K extends keyof MakerWidgetEvents ? K : never]: Props[K]
  }
type MakerAssignedProps<Target, Source> = {
  [K in keyof Source]: K extends keyof MakerWidgetEvents
    ? K extends keyof Target
      ? NonNullable<Target[K]>
      : MakerWidgetEvents[K]
    : Source[K]
}
interface ObjectConstructor {
  assign<T extends MakerRuntimeProps, S extends object>(
    target: T,
    source: MakerAssignedProps<T, S>,
  ): T & MakerAssignedProps<T, S>
}

/**
 * urhox-libs/UI/Core/UI.lua, UILoader.lua, Widget.lua and Widgets/Button.lua
 * @need implementation: impl-author-flow
 * @need implementation: impl-author-types
 * @need implementation: impl-runtime-pointer-handlers
 */
interface MakerRuntimeWidget {
  GetAbsoluteLayout(): { x: number; y: number; w: number; h: number }
  /** 含滚动偏移，以基础像素返回命中区域。 */
  GetAbsoluteLayoutForHitTest(): { x: number; y: number; w: number; h: number }
  IsVisible(): boolean
  AddChild(child: MakerRuntimeWidget): void
  ClearChildren(): void
  Destroy(): void
  Remove(): void
  SetVisible(visible: boolean): void
  SetStyle(style: MakerWidgetProps): void
  readonly props: MakerRuntimeProps & Omit<MakerWidgetProps, keyof MakerWidgetEvents>
  SetBackgroundColor(color: string): this
  OnEvent<K extends keyof MakerRuntimeEvents<this>>(
    name: K,
    callback: MakerRuntimeEvents<this>[K],
  ): this
  OffEvent<K extends keyof MakerRuntimeEvents<this>>(
    name: K,
    callback?: MakerRuntimeEvents<this>[K],
  ): this
}
/**
 * @need implementation: impl-author-types
 */
interface MakerRuntimeSpine extends MakerRuntimeWidget {
  readonly props: MakerInstanceProps<MakerSpineProps>
  IsLoaded(): boolean
  SetAnimation(name: string, loop: boolean): void
  GetAnimationDuration(track: number): number
  GetTrackTime(track: number): number
  SetSpeed(speed: number): void
}
interface MakerRuntimeLabel extends MakerRuntimeWidget {
  readonly props: MakerInstanceProps<MakerLabelProps>
  GetText(): string
  SetText(text: string): this
}
interface MakerRuntimeButton extends MakerRuntimeWidget {
  readonly props: MakerInstanceProps<MakerButtonProps>
  SetText(text: string): this
  SetDisabled(disabled: boolean): void
  IsDisabled(): boolean
  OnClick(): void
}
interface MakerRuntimeTextField extends MakerRuntimeWidget {
  readonly props: MakerInstanceProps<MakerTextFieldProps>
  SetValue(value: string): void
  GetValue(): string
}
interface MakerPageNodes {}
interface MakerUiInstance {
  GetRoot(): MakerRuntimeWidget
  FindAll(typeName: 'Spine'): readonly MakerRuntimeSpine[]
  FindAll(typeName: string): readonly MakerRuntimeWidget[]
  Find<K extends keyof MakerPageNodes>(id: K): MakerPageNodes[K]
}
declare module 'maker/ui' {
  export type Button = MakerRuntimeButton
  export type Widget = MakerRuntimeWidget
  export type Label = MakerRuntimeLabel
  export type TextField = MakerRuntimeTextField
  export type Page = MakerUiInstance
  export type PointerEvent = MakerPointerEvent
  export type GestureEvent = MakerGestureEvent
  export type ButtonClickHandler = MakerButtonEvents['onClick']
  export type TextChangeHandler = MakerTextFieldEvents['onChange']
  export type TextSubmitHandler = MakerTextFieldEvents['onSubmit']
  export type PointerHandler = MakerWidgetEvents['onPointerDown']
  export type SliderChangeHandler = MakerSliderEvents['onChange']
  export type CheckboxChangeHandler = MakerCheckboxEvents['onChange']
  export type EventHandler<Tag, Key> = MakerEventHandler<Tag, Key>
  export type PageProps<P extends MakerLayout> = MakerPageEvents<P>
  export const UI: {
    Panel(this: void, props: MakerPanelProps): MakerRuntimeWidget
    Label(this: void, props: MakerLabelProps): MakerRuntimeLabel
    Button(this: void, props: MakerButtonProps): MakerRuntimeButton
    Init(this: void, options: { theme: string; scale?: number | ((this: void) => number) }): void
    Layout(this: void): void
    GetScale(this: void): number
    readonly Scale: {
      readonly DEFAULT: (this: void) => number
      readonly DPR: (this: void) => number
      readonly DPR_DENSITY_ADAPTIVE: (this: void) => number
      readonly DESIGN_RESOLUTION: (this: void, w: number, h: number) => (this: void) => number
      readonly DESIGN_SHORT_SIDE: (this: void, shortSide: number) => (this: void) => number
    }
    /** 命中测试使用基础像素，触摸输入使用屏幕像素。 */
    FindWidgetAt(this: void, x: number, y: number): MakerRuntimeWidget | undefined
    HandleTouchBegin(this: void, touchId: number, x: number, y: number, pressure?: number): void
    HandleTouchMove(this: void, touchId: number, x: number, y: number, pressure?: number): void
    HandleTouchEnd(this: void, touchId: number, x: number, y: number): void
    HandleTouchCancel(this: void, touchId: number): void
    HandlePointerDown(this: void, event: MakerPointerEvent): void
    HandlePointerMove(this: void, event: MakerPointerEvent): void
    HandlePointerUp(this: void, event: MakerPointerEvent): void
    GetWidth(this: void): number
    GetHeight(this: void): number
    LoadJSON(this: void, page: MakerUiPage | (() => MakerUiPage)): MakerUiInstance
    LoadJSON<P extends MakerLayout>(
      this: void,
      page: P,
      handlers: MakerPageEvents<NoInfer<P>>,
    ): MakerUiInstance
    SetRoot(this: void, widget: MakerRuntimeWidget): void
  }
}
