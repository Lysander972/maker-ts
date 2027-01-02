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
 * 返回游戏的 UI 页面布局入口。
 * Maker UI 1.1.0 · Core/UIInspector/Schema.lua · Schema.COMPONENTS
 * @need implementation: impl-author-types
 */
declare class MakerUI {
  private constructor()
  /** 将 TSX 布局编译为页面引用。 */
  static create(this: void): MakerUiPage
}
/** TSX 控件声明共享的属性构造签名。 */
declare abstract class MakerWidgetComponent<Props> {
  /** 使用组件对应的属性和事件创建布局节点。 */
  constructor(props: Props)
}
/**
 * 由资源表提供的项目资源引用。
 * @need implementation: impl-author-projection
 */
type MakerAsset = string & {
  /** 用于区分资源引用和普通字符串的类型标记。 */
  readonly __makerAsset: unique symbol
}
/** 游戏资源文件引用的类型入口。 */
declare module 'maker/assets' {
  /** 引用项目资源表中登记的文件。 */
  export type Asset = MakerAsset
}
/** TSX 页面编译后的 UI 布局引用，可交给 UI.LoadJSON 加载。 */
type MakerUiPage = string & {
  /** 用于区分页面引用和普通字符串的类型标记。 */
  readonly __makerUiPage: unique symbol
}
/** 可传给 UI.LoadJSON 的页面布局函数。 */
type MakerLayout = (props: never) => MakerUiPage
// 各候选页面都可能被加载，绑定对象须满足它们的全部参数。
/** 把页面所需的回调参数映射为加载时传入的处理器。 */
type MakerPageBinding<Page> = Page extends (props: infer Props) => MakerUiPage
  ? (handlers: {
      [K in keyof Props]: Props[K] extends (...args: infer A) => void
        ? (this: void, ...args: A) => void
        : never
    }) => void
  : never
/** 加载指定页面时必须提供的事件处理器。 */
type MakerPageEvents<Page> =
  MakerPageBinding<Page> extends (handlers: infer All) => void ? All : never
/** 指定 TSX 页面元素和容器子节点的类型。 */
declare namespace JSX {
  /** TSX 元素对应的页面布局。 */
  type Element = MakerUiPage
  /** 指定 JSX 子元素对应的属性。 */
  interface ElementChildrenAttribute {
    /** 在此容器内依次布置的子节点。 */
    children: unknown
  }
}
/** 可接收一个或多个 TSX 子节点的容器。 */
interface MakerContainer {
  /** 在此容器内依次布置的子节点。 */
  readonly children?: MakerUiPage | readonly MakerUiPage[]
}
/** 在 TSX 布局中声明 NanoVG 控件。 */
declare class NanoVG extends MakerWidgetComponent<MakerWidgetProps> {}

/**
 * 允许在运行时绑定的控件事件名。
 * Widget.lua 仅为实际分发的事件调用监听器。
 * @need implementation: impl-runtime-pointer-handlers
 */
type MakerDispatchedEvent = Exclude<
  keyof MakerWidgetEvents,
  'onLongPress' | 'onPan' | 'onSwipeLeft' | 'onSwipeRight' | 'onSwipeUp' | 'onSwipeDown'
>
/** 由控件类型确定的运行时事件及其参数。 */
type MakerRuntimeEvents<Owner> = {
  [
    K in MakerDispatchedEvent as K extends `on${infer Name}` ? Lowercase<Name> : never
  ]: K extends 'onClick'
    ? (this: void, widget: Owner, event?: MakerPointerEvent) => void
    : MakerWidgetEvents[K]
}

// 只标记实例的 props，构造参数和普通对象不参与此重载。
/** 运行时控件可读写的基础属性。 */
interface MakerRuntimeProps {
  /** Maker widget props for Runtime. */
  readonly __makerWidgetProps: unique symbol
}
/**
 * 运行时实例的控件属性，不包含事件回调。
 * 实例可以重新绑定控件事件，构造参数和其他属性保留各自的只读约束。
 * @need implementation: impl-runtime-pointer-handlers
 */
type MakerInstanceProps<Props> = MakerRuntimeProps &
  Omit<Props, keyof MakerWidgetEvents> & {
    -readonly [K in keyof Props as K extends keyof MakerWidgetEvents ? K : never]: Props[K]
  }
/** 批量赋值时与目标控件兼容的属性集合。 */
type MakerAssignedProps<Target, Source> = {
  [K in keyof Source]: K extends keyof MakerWidgetEvents
    ? K extends keyof Target
      ? NonNullable<Target[K]>
      : MakerWidgetEvents[K]
    : Source[K]
}
/** 为运行时控件提供带类型约束的属性赋值。 */
interface ObjectConstructor {
  /** 将一组类型匹配的属性写入目标控件。 */
  assign<T extends MakerRuntimeProps, S extends object>(
    target: T,
    source: MakerAssignedProps<T, S>,
  ): T & MakerAssignedProps<T, S>
}

/**
 * 加载页面后可操作的控件实例，支持布局读取、子节点管理与事件订阅。
 * urhox-libs/UI/Core/UI.lua, UILoader.lua, Widget.lua and Widgets/Button.lua
 * @need implementation: impl-author-flow
 * @need implementation: impl-author-types
 * @need implementation: impl-runtime-pointer-handlers
 */
interface MakerRuntimeWidget {
  /** 读取控件的绝对坐标和布局尺寸。 */
  GetAbsoluteLayout(): {
    /** X 轴分量。 */
    x: number
    /** Y 轴分量。 */
    y: number
    /** 控件的布局宽度。 */
    w: number
    /** 控件的布局高度。 */
    h: number
  }
  /** 含滚动偏移，以基础像素返回命中区域。 */
  GetAbsoluteLayoutForHitTest(): {
    /** X 轴分量。 */
    x: number
    /** Y 轴分量。 */
    y: number
    /** 控件的布局宽度。 */
    w: number
    /** 控件的布局高度。 */
    h: number
  }
  /** 判断当前对象是否可见。 */
  IsVisible(): boolean
  /** 将指定控件添加到当前控件的子级。 */
  AddChild(child: MakerRuntimeWidget): void
  /** 按引擎绘制顺序取得子控件，包含 zIndex 排序。 */
  GetRenderChildren(): readonly MakerRuntimeWidget[]
  /** 移除当前控件的全部子级。 */
  ClearChildren(): void
  /** 销毁控件并释放相关资源。 */
  Destroy(): void
  /** 从父级中移除当前控件。 */
  Remove(): void
  /** 控制当前对象是否可见。 */
  SetVisible(visible: boolean): void
  /** 将给定样式应用到当前控件。 */
  SetStyle(style: MakerWidgetProps): void
  /** 当前控件实例的属性集合。 */
  readonly props: MakerRuntimeProps & Omit<MakerWidgetProps, keyof MakerWidgetEvents>
  /** 设置背景色并返回当前控件。 */
  SetBackgroundColor(color: string): this
  /** 为指定事件注册回调。 */
  OnEvent<K extends keyof MakerRuntimeEvents<this>>(
    name: K,
    callback: MakerRuntimeEvents<this>[K],
  ): this
  /** 解除指定事件的回调绑定。 */
  OffEvent<K extends keyof MakerRuntimeEvents<this>>(
    name: K,
    callback?: MakerRuntimeEvents<this>[K],
  ): this
}
/**
 * 控制骨骼动画播放、轨道和速度的控件实例。
 * @need implementation: impl-author-types
 */
interface MakerRuntimeSpine extends MakerRuntimeWidget {
  /** 当前控件实例的属性集合。 */
  readonly props: MakerInstanceProps<MakerSpineProps>
  /** 检查控件资源是否已加载完成。 */
  IsLoaded(): boolean
  /** 切换当前播放的动画并指定是否循环。 */
  SetAnimation(name: string, loop: boolean): void
  /** Get animation duration for the current RuntimeSpine. */
  GetAnimationDuration(track: number): number
  /** Get track time for the current RuntimeSpine. */
  GetTrackTime(track: number): number
  /** 设置动画播放速度。 */
  SetSpeed(speed: number): void
}
/** 运行时文本标签，可读取和更新显示文字。 */
interface MakerRuntimeLabel extends MakerRuntimeWidget {
  /** 当前控件实例的属性集合。 */
  readonly props: MakerInstanceProps<MakerLabelProps>
  /** 读取当前显示的文本。 */
  GetText(): string
  /** 设置显示文本。 */
  SetText(text: string): this
}
/** 运行时按钮，可更新文字和禁用状态。 */
interface MakerRuntimeButton extends MakerRuntimeWidget {
  /** 当前控件实例的属性集合。 */
  readonly props: MakerInstanceProps<MakerButtonProps>
  /** 设置显示文本。 */
  SetText(text: string): this
  /** 设置按钮的禁用状态。 */
  SetDisabled(disabled: boolean): void
  /** 检查按钮是否被禁用。 */
  IsDisabled(): boolean
  /** On click for the current RuntimeButton. */
  OnClick(): void
}
/** 可读写输入内容的文本框实例。 */
interface MakerRuntimeTextField extends MakerRuntimeWidget {
  /** 当前控件实例的属性集合。 */
  readonly props: MakerInstanceProps<MakerTextFieldProps>
  /** 写入当前值。 */
  SetValue(value: string): void
  /** 读取当前值。 */
  GetValue(): string
}
/** 按页面控件 ID 查找对应实例类型的映射。 */
interface MakerPageNodes {}
/** 加载后的 UI 页面，可查找控件和获取根节点。 */
interface MakerUiInstance {
  /** 取得已加载页面的根控件。 */
  GetRoot(): MakerRuntimeWidget
  /** 按控件类型名查找页面内的全部匹配项。 */
  FindAll(typeName: 'Spine'): readonly MakerRuntimeSpine[]
  /** 按控件类型名查找页面内的全部匹配项。 */
  FindAll(typeName: string): readonly MakerRuntimeWidget[]
  /** 按页面中的控件 ID 查找对应实例。 */
  Find<K extends keyof MakerPageNodes>(id: K): MakerPageNodes[K]
}
/** 页面加载、控件实例及事件回调的公开入口。 */
declare module 'maker/ui' {
  /** 页面加载后可使用的 Button 实例类型。 */
  export type Button = MakerRuntimeButton
  /** 页面加载后可使用的 Widget 实例类型。 */
  export type Widget = MakerRuntimeWidget
  /** 页面加载后可使用的 Label 实例类型。 */
  export type Label = MakerRuntimeLabel
  /** 页面加载后可使用的 TextField 实例类型。 */
  export type TextField = MakerRuntimeTextField
  /** 页面加载后可使用的 Page 实例类型。 */
  export type Page = MakerUiInstance
  /** 页面加载后可使用的 PointerEvent 实例类型。 */
  export type PointerEvent = MakerPointerEvent
  /** 页面加载后可使用的 GestureEvent 实例类型。 */
  export type GestureEvent = MakerGestureEvent
  /** Button click handler for runtime UI events. */
  export type ButtonClickHandler = MakerButtonEvents['onClick']
  /** Text change handler for runtime UI events. */
  export type TextChangeHandler = MakerTextFieldEvents['onChange']
  /** Text submit handler for runtime UI events. */
  export type TextSubmitHandler = MakerTextFieldEvents['onSubmit']
  /** Pointer handler for runtime UI events. */
  export type PointerHandler = MakerWidgetEvents['onPointerDown']
  /** Slider change handler for runtime UI events. */
  export type SliderChangeHandler = MakerSliderEvents['onChange']
  /** Checkbox change handler for runtime UI events. */
  export type CheckboxChangeHandler = MakerCheckboxEvents['onChange']
  /** 按控件类型和事件名取得对应回调签名。 */
  export type EventHandler<Tag, Key> = MakerEventHandler<Tag, Key>
  /** 加载指定页面所需的处理器集合。 */
  export type PageProps<P extends MakerLayout> = MakerPageEvents<P>
  /** 初始化界面、加载布局、管理根节点和转发输入事件。 */
  export class UI {
    private constructor()
    /** 用指定属性创建运行时 Panel 控件。 */
    static Panel(this: void, props: MakerPanelProps): MakerRuntimeWidget
    /** 用指定属性创建运行时 Label 控件。 */
    static Label(this: void, props: MakerLabelProps): MakerRuntimeLabel
    /** 用指定属性创建运行时 Button 控件。 */
    static Button(this: void, props: MakerButtonProps): MakerRuntimeButton
    /** 初始化 UI，指定主题和界面缩放策略。 */
    static Init(
      this: void,
      options: {
        /** 初始化时使用的界面主题。 */
        theme: string
        /** 界面或手势的缩放倍数。 */
        scale?: number | ((this: void) => number)
      },
    ): void
    /** 重新计算当前控件树的布局。 */
    static Layout(this: void): void
    /** 读取当前界面使用的缩放倍数。 */
    static GetScale(this: void): number
    /** 界面缩放策略集合，可传入 UI.Init。 */
    static readonly Scale: {
      /** 使用引擎默认的界面缩放策略。 */
      readonly DEFAULT: (this: void) => number
      /** 根据设备像素比确定缩放倍数。 */
      readonly DPR: (this: void) => number
      /** 根据设备像素比和显示密度调整缩放。 */
      readonly DPR_DENSITY_ADAPTIVE: (this: void) => number
      /** 按指定的设计宽高创建缩放策略。 */
      readonly DESIGN_RESOLUTION: (this: void, w: number, h: number) => (this: void) => number
      /** 按设计短边的长度创建缩放策略。 */
      readonly DESIGN_SHORT_SIDE: (this: void, shortSide: number) => (this: void) => number
    }
    /** 命中测试使用基础像素，触摸输入使用屏幕像素。 */
    static FindWidgetAt(this: void, x: number, y: number): MakerRuntimeWidget | undefined
    /** Handle touch begin for the current UI. */
    static HandleTouchBegin(
      this: void,
      touchId: number,
      x: number,
      y: number,
      pressure?: number,
    ): void
    /** Handle touch move for the current UI. */
    static HandleTouchMove(
      this: void,
      touchId: number,
      x: number,
      y: number,
      pressure?: number,
    ): void
    /** Handle touch end for the current UI. */
    static HandleTouchEnd(this: void, touchId: number, x: number, y: number): void
    /** Handle touch cancel for the current UI. */
    static HandleTouchCancel(this: void, touchId: number): void
    /** Handle pointer down for the current UI. */
    static HandlePointerDown(this: void, event: MakerPointerEvent): void
    /** Handle pointer move for the current UI. */
    static HandlePointerMove(this: void, event: MakerPointerEvent): void
    /** Handle pointer up for the current UI. */
    static HandlePointerUp(this: void, event: MakerPointerEvent): void
    /** 返回水平方向的尺寸。 */
    static GetWidth(this: void): number
    /** 返回垂直方向的尺寸。 */
    static GetHeight(this: void): number
    /** 加载页面布局并返回页面实例。 */
    static LoadJSON(this: void, page: MakerUiPage | (() => MakerUiPage)): MakerUiInstance
    /** 加载带事件参数的页面，将 handlers 中的回调绑定到布局。 */
    static LoadJSON<P extends MakerLayout>(
      this: void,
      page: P,
      handlers: MakerPageEvents<NoInfer<P>>,
    ): MakerUiInstance
    /** 指定运行时 UI 的根控件。 */
    static SetRoot(this: void, widget: MakerRuntimeWidget): void
  }
}
