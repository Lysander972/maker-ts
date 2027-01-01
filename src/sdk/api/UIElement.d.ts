/** @noSelf */
declare module 'maker/internal' {
  /** HorizontalAlignment enum values */
  type HorizontalAlignment = number
  const HA_LEFT: HorizontalAlignment
  const HA_CENTER: HorizontalAlignment
  const HA_RIGHT: HorizontalAlignment
  const HA_CUSTOM: HorizontalAlignment
  /** VerticalAlignment enum values */
  type VerticalAlignment = number
  const VA_TOP: VerticalAlignment
  const VA_CENTER: VerticalAlignment
  const VA_BOTTOM: VerticalAlignment
  const VA_CUSTOM: VerticalAlignment
  /** Corner enum values */
  type Corner = number
  const C_TOPLEFT: Corner
  const C_TOPRIGHT: Corner
  const C_BOTTOMLEFT: Corner
  const C_BOTTOMRIGHT: Corner
  const MAX_UIELEMENT_CORNERS: Corner
  /** Orientation enum values */
  type Orientation = number
  const O_HORIZONTAL: Orientation
  const O_VERTICAL: Orientation
  /** FocusMode enum values */
  type FocusMode = number
  const FM_NOTFOCUSABLE: FocusMode
  const FM_RESETFOCUS: FocusMode
  const FM_FOCUSABLE: FocusMode
  const FM_FOCUSABLE_DEFOCUSABLE: FocusMode
  /** LayoutMode enum values */
  type LayoutMode = number
  const LM_FREE: LayoutMode
  const LM_HORIZONTAL: LayoutMode
  const LM_VERTICAL: LayoutMode
  /** TraversalMode enum values */
  type TraversalMode = number
  const TM_BREADTH_FIRST: TraversalMode
  const TM_DEPTH_FIRST: TraversalMode
  interface UIElement extends Omit<
    Animatable,
    | 'screenPosition'
    | 'name'
    | 'position'
    | 'size'
    | 'width'
    | 'height'
    | 'minSize'
    | 'minWidth'
    | 'minHeight'
    | 'maxSize'
    | 'maxWidth'
    | 'maxHeight'
    | 'fixedSize'
    | 'fixedWidth'
    | 'fixedHeight'
    | 'childOffset'
    | 'horizontalAlignment'
    | 'verticalAlignment'
    | 'enableAnchor'
    | 'minOffset'
    | 'maxOffset'
    | 'minAnchor'
    | 'maxAnchor'
    | 'pivot'
    | 'scale'
    | 'rotate'
    | 'clipBorder'
    | 'color'
    | 'priority'
    | 'opacity'
    | 'derivedOpacity'
    | 'bringToFront'
    | 'bringToBack'
    | 'clipChildren'
    | 'sortChildren'
    | 'useDerivedOpacity'
    | 'focus'
    | 'enabled'
    | 'enabledSelf'
    | 'editable'
    | 'selected'
    | 'visible'
    | 'visibleEffective'
    | 'hovering'
    | 'internal'
    | 'colorGradient'
    | 'focusMode'
    | 'dragDropMode'
    | 'style'
    | 'defaultStyle'
    | 'layoutMode'
    | 'layoutSpacing'
    | 'layoutBorder'
    | 'layoutFlexScale'
    | 'numChildren'
    | 'parent'
    | 'root'
    | 'derivedColor'
    | 'combinedScreenRect'
    | 'indent'
    | 'indentSpacing'
    | 'indentWidth'
    | 'traversalMode'
    | 'elementEventSender'
    | 'CreateChild'
    | 'GetScreenPosition'
    | 'LoadXML'
    | 'LoadXML'
    | 'SaveXML'
    | 'SaveXML'
    | 'FilterAttributes'
    | 'SetName'
    | 'SetPosition'
    | 'SetPosition'
    | 'SetSize'
    | 'SetSize'
    | 'SetWidth'
    | 'SetHeight'
    | 'SetMinSize'
    | 'SetMinSize'
    | 'SetMinWidth'
    | 'SetMinHeight'
    | 'SetMaxSize'
    | 'SetMaxSize'
    | 'SetMaxWidth'
    | 'SetMaxHeight'
    | 'SetFixedSize'
    | 'SetFixedSize'
    | 'SetFixedWidth'
    | 'SetFixedHeight'
    | 'SetAlignment'
    | 'SetHorizontalAlignment'
    | 'SetVerticalAlignment'
    | 'SetEnableAnchor'
    | 'SetMinAnchor'
    | 'SetMinAnchor'
    | 'SetMaxAnchor'
    | 'SetMaxAnchor'
    | 'SetMinOffset'
    | 'SetMaxOffset'
    | 'SetPivot'
    | 'SetPivot'
    | 'SetScale'
    | 'SetScale'
    | 'GetScale'
    | 'SetRotate'
    | 'GetRotate'
    | 'SetClipBorder'
    | 'SetColor'
    | 'SetColor'
    | 'SetPriority'
    | 'SetOpacity'
    | 'SetBringToFront'
    | 'SetBringToBack'
    | 'SetClipChildren'
    | 'SetSortChildren'
    | 'SetUseDerivedOpacity'
    | 'SetEnabled'
    | 'SetDeepEnabled'
    | 'ResetDeepEnabled'
    | 'SetEnabledRecursive'
    | 'SetEditable'
    | 'SetFocus'
    | 'SetSelected'
    | 'SetVisible'
    | 'SetFocusMode'
    | 'SetDragDropMode'
    | 'SetStyle'
    | 'SetStyle'
    | 'SetStyleAuto'
    | 'SetDefaultStyle'
    | 'SetLayout'
    | 'SetLayoutMode'
    | 'SetLayoutSpacing'
    | 'SetLayoutBorder'
    | 'SetLayoutFlexScale'
    | 'SetIndent'
    | 'SetIndentSpacing'
    | 'UpdateLayout'
    | 'DisableLayoutUpdate'
    | 'EnableLayoutUpdate'
    | 'BringToFront'
    | 'AddChild'
    | 'InsertChild'
    | 'RemoveChild'
    | 'RemoveChildAtIndex'
    | 'RemoveAllChildren'
    | 'Remove'
    | 'FindChild'
    | 'SetParent'
    | 'SetVar'
    | 'SetVar'
    | 'SetInternal'
    | 'SetTraversalMode'
    | 'SetElementEventSender'
    | 'AddTag'
    | 'AddTags'
    | 'RemoveTag'
    | 'RemoveAllTags'
    | 'GetName'
    | 'GetPosition'
    | 'GetSize'
    | 'GetWidth'
    | 'GetHeight'
    | 'GetMinSize'
    | 'GetMinWidth'
    | 'GetMinHeight'
    | 'GetMaxSize'
    | 'GetMaxWidth'
    | 'GetMaxHeight'
    | 'IsFixedSize'
    | 'IsFixedWidth'
    | 'IsFixedHeight'
    | 'GetChildOffset'
    | 'GetHorizontalAlignment'
    | 'GetVerticalAlignment'
    | 'GetEnableAnchor'
    | 'GetMinAnchor'
    | 'GetMaxAnchor'
    | 'GetMinOffset'
    | 'GetMaxOffset'
    | 'GetPivot'
    | 'GetClipBorder'
    | 'GetColor'
    | 'GetColor'
    | 'GetPriority'
    | 'GetOpacity'
    | 'GetDerivedOpacity'
    | 'GetBringToFront'
    | 'GetBringToBack'
    | 'GetClipChildren'
    | 'GetSortChildren'
    | 'GetUseDerivedOpacity'
    | 'HasFocus'
    | 'IsEnabled'
    | 'IsEnabledSelf'
    | 'IsEditable'
    | 'IsSelected'
    | 'IsVisible'
    | 'IsVisibleEffective'
    | 'IsHovering'
    | 'IsInternal'
    | 'HasColorGradient'
    | 'GetFocusMode'
    | 'GetDragDropMode'
    | 'GetAppliedStyle'
    | 'GetDefaultStyle'
    | 'GetLayoutMode'
    | 'GetLayoutSpacing'
    | 'GetLayoutBorder'
    | 'GetLayoutFlexScale'
    | 'GetNumChildren'
    | 'GetDragButtonCombo'
    | 'GetDragButtonCount'
    | 'GetChild'
    | 'GetChild'
    | 'IsChildOf'
    | 'GetParent'
    | 'GetRoot'
    | 'GetDerivedColor'
    | 'GetVar'
    | 'GetVar'
    | 'GetVars'
    | 'HasTag'
    | 'GetTags'
    | 'GetChildrenWithTag'
    | 'ScreenToElement'
    | 'ElementToScreen'
    | 'IsInside'
    | 'IsInsideCombined'
    | 'GetCombinedScreenRect'
    | 'SortChildren'
    | 'GetIndent'
    | 'GetIndentSpacing'
    | 'GetIndentWidth'
    | 'SetChildOffset'
    | 'SetHovering'
    | 'GetTraversalMode'
    | 'IsElementEventSender'
    | 'GetElementEventSender'
  > {
    screenPosition: IntVector2
    name: string
    position: IntVector2
    size: IntVector2
    width: number
    height: number
    minSize: IntVector2
    minWidth: number
    minHeight: number
    maxSize: IntVector2
    maxWidth: number
    maxHeight: number
    fixedSize: boolean
    fixedWidth: boolean
    fixedHeight: boolean
    childOffset: IntVector2
    horizontalAlignment: HorizontalAlignment
    verticalAlignment: VerticalAlignment
    enableAnchor: boolean
    minOffset: IntVector2
    maxOffset: IntVector2
    minAnchor: Vector2
    maxAnchor: Vector2
    pivot: Vector2
    scale: Vector2
    rotate: number
    clipBorder: IntRect
    color: Color
    priority: number
    opacity: number
    derivedOpacity: number
    bringToFront: boolean
    bringToBack: boolean
    clipChildren: boolean
    sortChildren: boolean
    useDerivedOpacity: boolean
    focus: boolean
    enabled: boolean
    enabledSelf: boolean
    editable: boolean
    selected: boolean
    visible: boolean
    visibleEffective: boolean
    hovering: boolean
    internal: boolean
    colorGradient: boolean
    focusMode: FocusMode
    dragDropMode: number
    style: string
    defaultStyle: XMLFile
    layoutMode: LayoutMode
    layoutSpacing: number
    layoutBorder: IntRect
    layoutFlexScale: Vector2
    numChildren: number
    parent: UIElement
    root: UIElement
    derivedColor: Color
    combinedScreenRect: IntRect
    indent: number
    indentSpacing: number
    indentWidth: number
    traversalMode: TraversalMode
    elementEventSender: boolean
    CreateChild<
      K extends Parameters<__union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT>[0],
      F extends Extract<
        __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT,
        (type: K, ...args: never[]) => unknown
      > = Extract<
        __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT,
        (type: K, ...args: never[]) => unknown
      >,
    >(
      type: K,
      ...args: Parameters<F> extends [unknown, ...infer Rest] ? Rest : never
    ): ReturnType<F>
    GetScreenPosition(): IntVector2
    LoadXML(source: Deserializer): boolean
    LoadXML(fileName: string): boolean
    SaveXML(dest: Serializer, indentation?: string): boolean
    SaveXML(fileName: string, indentation?: string): boolean
    FilterAttributes(dest: XMLElement): boolean
    SetName(name: string): LuaMultiReturn<[undefined]>
    SetPosition(position: IntVector2): LuaMultiReturn<[undefined]>
    SetPosition(x: number, y: number): LuaMultiReturn<[undefined]>
    SetSize(size: IntVector2): LuaMultiReturn<[undefined]>
    SetSize(width: number, height: number): LuaMultiReturn<[undefined]>
    SetWidth(width: number): LuaMultiReturn<[undefined]>
    SetHeight(height: number): LuaMultiReturn<[undefined]>
    SetMinSize(minSize: IntVector2): LuaMultiReturn<[undefined]>
    SetMinSize(width: number, height: number): LuaMultiReturn<[undefined]>
    SetMinWidth(width: number): LuaMultiReturn<[undefined]>
    SetMinHeight(height: number): LuaMultiReturn<[undefined]>
    SetMaxSize(maxSize: IntVector2): LuaMultiReturn<[undefined]>
    SetMaxSize(width: number, height: number): LuaMultiReturn<[undefined]>
    SetMaxWidth(width: number): LuaMultiReturn<[undefined]>
    SetMaxHeight(height: number): LuaMultiReturn<[undefined]>
    SetFixedSize(size: IntVector2): LuaMultiReturn<[undefined]>
    SetFixedSize(width: number, height: number): LuaMultiReturn<[undefined]>
    SetFixedWidth(width: number): LuaMultiReturn<[undefined]>
    SetFixedHeight(height: number): LuaMultiReturn<[undefined]>
    SetAlignment(
      hAlign: HorizontalAlignment,
      vAlign: VerticalAlignment,
    ): LuaMultiReturn<[undefined]>
    SetHorizontalAlignment(align: HorizontalAlignment): LuaMultiReturn<[undefined]>
    SetVerticalAlignment(align: VerticalAlignment): LuaMultiReturn<[undefined]>
    SetEnableAnchor(enable: boolean): LuaMultiReturn<[undefined]>
    SetMinAnchor(anchor: Vector2): LuaMultiReturn<[undefined]>
    SetMinAnchor(x: number, y: number): LuaMultiReturn<[undefined]>
    SetMaxAnchor(anchor: Vector2): LuaMultiReturn<[undefined]>
    SetMaxAnchor(x: number, y: number): LuaMultiReturn<[undefined]>
    SetMinOffset(offset: IntVector2): LuaMultiReturn<[undefined]>
    SetMaxOffset(offset: IntVector2): LuaMultiReturn<[undefined]>
    SetPivot(pivot: Vector2): LuaMultiReturn<[undefined]>
    SetPivot(x: number, y: number): LuaMultiReturn<[undefined]>
    SetScale(scale: Vector2): LuaMultiReturn<[undefined]>
    SetScale(x: number, y: number): LuaMultiReturn<[undefined]>
    GetScale(): Vector2
    SetRotate(angle: number): LuaMultiReturn<[undefined]>
    GetRotate(): number
    SetClipBorder(rect: IntRect): LuaMultiReturn<[undefined]>
    SetColor(color: Color): LuaMultiReturn<[undefined]>
    SetColor(corner: Corner, color: Color): LuaMultiReturn<[undefined]>
    SetPriority(priority: number): LuaMultiReturn<[undefined]>
    SetOpacity(opacity: number): LuaMultiReturn<[undefined]>
    SetBringToFront(enable: boolean): LuaMultiReturn<[undefined]>
    SetBringToBack(enable: boolean): LuaMultiReturn<[undefined]>
    SetClipChildren(enable: boolean): LuaMultiReturn<[undefined]>
    SetSortChildren(enable: boolean): LuaMultiReturn<[undefined]>
    SetUseDerivedOpacity(enable: boolean): LuaMultiReturn<[undefined]>
    SetEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetDeepEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    ResetDeepEnabled(): LuaMultiReturn<[undefined]>
    SetEnabledRecursive(enable: boolean): LuaMultiReturn<[undefined]>
    SetEditable(enable: boolean): LuaMultiReturn<[undefined]>
    SetFocus(enable: boolean): LuaMultiReturn<[undefined]>
    SetSelected(enable: boolean): LuaMultiReturn<[undefined]>
    SetVisible(enable: boolean): LuaMultiReturn<[undefined]>
    SetFocusMode(mode: FocusMode): LuaMultiReturn<[undefined]>
    SetDragDropMode(mode: DragAndDropMode): LuaMultiReturn<[undefined]>
    SetStyle(styleName: string, file?: XMLFile): boolean
    SetStyle(element: XMLElement): boolean
    SetStyleAuto(file?: XMLFile): boolean
    SetDefaultStyle(style: XMLFile): LuaMultiReturn<[undefined]>
    SetLayout(mode: LayoutMode, spacing?: number, border?: IntRect): LuaMultiReturn<[undefined]>
    SetLayoutMode(mode: LayoutMode): LuaMultiReturn<[undefined]>
    SetLayoutSpacing(spacing: number): LuaMultiReturn<[undefined]>
    SetLayoutBorder(border: IntRect): LuaMultiReturn<[undefined]>
    SetLayoutFlexScale(scale: Vector2): LuaMultiReturn<[undefined]>
    SetIndent(indent: number): LuaMultiReturn<[undefined]>
    SetIndentSpacing(indentSpacing: number): LuaMultiReturn<[undefined]>
    UpdateLayout(): LuaMultiReturn<[undefined]>
    DisableLayoutUpdate(): LuaMultiReturn<[undefined]>
    EnableLayoutUpdate(): LuaMultiReturn<[undefined]>
    BringToFront(): LuaMultiReturn<[undefined]>
    AddChild(element: UIElement): LuaMultiReturn<[undefined]>
    InsertChild(index: number, element: UIElement): LuaMultiReturn<[undefined]>
    RemoveChild(element: UIElement, index?: number): LuaMultiReturn<[undefined]>
    RemoveChildAtIndex(index: number): LuaMultiReturn<[undefined]>
    RemoveAllChildren(): LuaMultiReturn<[undefined]>
    Remove(): LuaMultiReturn<[undefined]>
    FindChild(element: UIElement): number
    SetParent(parent: UIElement, index?: number): LuaMultiReturn<[undefined]>
    SetVar(key: StringHash | string, value: VariantInput): LuaMultiReturn<[undefined]>
    SetVar(key: string, value: VariantInput): LuaMultiReturn<[undefined]>
    SetInternal(enable: boolean): LuaMultiReturn<[undefined]>
    SetTraversalMode(traversalMode: TraversalMode): LuaMultiReturn<[undefined]>
    SetElementEventSender(flag: boolean): LuaMultiReturn<[undefined]>
    AddTag(tag: string): LuaMultiReturn<[undefined]>
    AddTags(tags: string, separator: string): LuaMultiReturn<[undefined]>
    RemoveTag(tag: string): boolean
    RemoveAllTags(): LuaMultiReturn<[undefined]>
    GetName(): string
    GetPosition(): IntVector2
    GetSize(): IntVector2
    GetWidth(): number
    GetHeight(): number
    GetMinSize(): IntVector2
    GetMinWidth(): number
    GetMinHeight(): number
    GetMaxSize(): IntVector2
    GetMaxWidth(): number
    GetMaxHeight(): number
    IsFixedSize(): boolean
    IsFixedWidth(): boolean
    IsFixedHeight(): boolean
    GetChildOffset(): IntVector2
    GetHorizontalAlignment(): HorizontalAlignment
    GetVerticalAlignment(): VerticalAlignment
    GetEnableAnchor(): boolean
    GetMinAnchor(): Vector2
    GetMaxAnchor(): Vector2
    GetMinOffset(): IntVector2
    GetMaxOffset(): IntVector2
    GetPivot(): Vector2
    GetClipBorder(): IntRect
    GetColor(corner: Corner): Color
    GetColor(): Color
    GetPriority(): number
    GetOpacity(): number
    GetDerivedOpacity(): number
    GetBringToFront(): boolean
    GetBringToBack(): boolean
    GetClipChildren(): boolean
    GetSortChildren(): boolean
    GetUseDerivedOpacity(): boolean
    HasFocus(): boolean
    IsEnabled(): boolean
    IsEnabledSelf(): boolean
    IsEditable(): boolean
    IsSelected(): boolean
    IsVisible(): boolean
    IsVisibleEffective(): boolean
    IsHovering(): boolean
    IsInternal(): boolean
    HasColorGradient(): boolean
    GetFocusMode(): FocusMode
    GetDragDropMode(): DragAndDropMode
    GetAppliedStyle(): string
    GetDefaultStyle(recursiveUp?: boolean): XMLFile
    GetLayoutMode(): LayoutMode
    GetLayoutSpacing(): number
    GetLayoutBorder(): IntRect
    GetLayoutFlexScale(): Vector2
    GetNumChildren(recursive?: boolean): number
    GetDragButtonCombo(): number
    GetDragButtonCount(): number
    GetChild(name: string, recursive?: boolean): UIElement
    GetChild(index: number): UIElement
    IsChildOf(element: UIElement): boolean
    GetParent(): UIElement
    GetRoot(): UIElement
    GetDerivedColor(): Color
    GetVar(key: StringHash | string): Variant
    GetVar(key: string): Variant
    GetVars(): VariantMap
    HasTag(tag: string): boolean
    GetTags(): StringVector
    GetChildrenWithTag(tag: string, recursive?: boolean): ReadonlyArray<UIElement>
    ScreenToElement(screenPosition: IntVector2): IntVector2
    ElementToScreen(position: IntVector2): IntVector2
    IsInside(position: IntVector2, isScreen: boolean): boolean
    IsInsideCombined(position: IntVector2, isScreen: boolean): boolean
    GetCombinedScreenRect(): IntRect
    SortChildren(): LuaMultiReturn<[undefined]>
    GetIndent(): number
    GetIndentSpacing(): number
    GetIndentWidth(): number
    SetChildOffset(offset: IntVector2): LuaMultiReturn<[undefined]>
    SetHovering(enable: boolean): LuaMultiReturn<[undefined]>
    GetTraversalMode(): TraversalMode
    IsElementEventSender(): boolean
    GetElementEventSender(): UIElement
  }
  const UIElement: {
    (): UIElement
    /** @noSelf */
    'new'(): UIElement
  }
  const DD_DISABLED: number
  const DD_SOURCE: number
  const DD_TARGET: number
  const DD_SOURCE_AND_TARGET: number
}
