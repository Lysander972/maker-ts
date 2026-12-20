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
// Maker UI 1.1.0 · Core/UIInspector/Schema.lua · Schema.COMPONENTS
// @need implementation: impl-author-types
declare function MakerUI(): MakerUiPage
declare const makerPage: unique symbol
type MakerUiPage<Events extends object = Record<never, never>> = string & {
  readonly [makerPage]: (events: Events) => Events
}
// 联合类型的页面需要同时满足所有候选页面的处理器签名。
type MakerPageEvents<Page> = [Page] extends [{ readonly [makerPage]: (events: infer E) => object }]
  ? E
  : never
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

// @need implementation: impl-author-flow
// urhox-libs/UI/Core/UI.lua, UILoader.lua, Widget.lua and Widgets/Button.lua
interface MakerRuntimeWidget {
  AddChild(child: MakerRuntimeWidget): void
  ClearChildren(): void
  Remove(): void
  SetVisible(visible: boolean): void
  SetStyle(style: MakerWidgetProps): void
  readonly props: Omit<MakerWidgetProps, keyof MakerWidgetEvents>
  SetBackgroundColor(color: string): this
}
interface MakerRuntimeLabel extends MakerRuntimeWidget {
  readonly props: MakerLabelProps
  GetText(): string
  SetText(text: string): this
}
interface MakerRuntimeButton extends MakerRuntimeWidget {
  readonly props: MakerButtonProps
  SetText(text: string): this
  OnEvent(name: 'click', callback: MakerButtonEvents['onClick']): void
  SetDisabled(disabled: boolean): void
  IsDisabled(): boolean
  OnClick(): void
}
interface MakerRuntimeTextField extends MakerRuntimeWidget {
  readonly props: MakerTextFieldProps
  SetValue(value: string): void
  GetValue(): string
}
interface MakerPageNodes {}
interface MakerUiInstance {
  GetRoot(): MakerRuntimeWidget
  FindAll(typeName: string): readonly MakerRuntimeWidget[]
  Find<K extends keyof MakerPageNodes>(id: K): MakerPageNodes[K]
}
declare module 'maker/ui' {
  export function definePage<
    Events extends { [K in keyof Events]: (this: void, ...args: never[]) => void },
  >(layout: (events: MakerEventRefs<Events>) => MakerUiPage): MakerUiPage<Events>
  export const UI: {
    Panel(this: void, props: MakerPanelProps): MakerRuntimeWidget
    Label(this: void, props: MakerLabelProps): MakerRuntimeLabel
    Button(this: void, props: MakerButtonProps): MakerRuntimeButton
    Init(this: void, options: { theme: string; scale?: number | ((this: void) => number) }): void
    GetScale(this: void): number
    readonly Scale: {
      readonly DEFAULT: (this: void) => number
      readonly DPR: (this: void) => number
      readonly DPR_DENSITY_ADAPTIVE: (this: void) => number
      readonly DESIGN_RESOLUTION: (this: void, w: number, h: number) => (this: void) => number
      readonly DESIGN_SHORT_SIDE: (this: void, shortSide: number) => (this: void) => number
    }
    HandlePointerDown(this: void, event: MakerPointerEvent): void
    HandlePointerMove(this: void, event: MakerPointerEvent): void
    HandlePointerUp(this: void, event: MakerPointerEvent): void
    GetWidth(this: void): number
    GetHeight(this: void): number
    LoadJSON(this: void, page: MakerUiPage): MakerUiInstance
    LoadJSON<Page extends string & { readonly [makerPage]: (events: never) => object }>(
      this: void,
      page: Page,
      handlers: MakerPageEvents<NoInfer<Page>>,
    ): MakerUiInstance
    SetRoot(this: void, widget: MakerRuntimeWidget): void
  }
}
