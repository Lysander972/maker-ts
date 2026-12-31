/** @noSelf */
declare module 'maker/internal' {
  type HorizontalAlignment = number
  const HA_LEFT: HorizontalAlignment
  const HA_CENTER: HorizontalAlignment
  const HA_RIGHT: HorizontalAlignment
  const HA_CUSTOM: HorizontalAlignment
  type VerticalAlignment = number
  const VA_TOP: VerticalAlignment
  const VA_CENTER: VerticalAlignment
  const VA_BOTTOM: VerticalAlignment
  const VA_CUSTOM: VerticalAlignment
  type Corner = number
  const C_TOPLEFT: Corner
  const C_TOPRIGHT: Corner
  const C_BOTTOMLEFT: Corner
  const C_BOTTOMRIGHT: Corner
  const MAX_UIELEMENT_CORNERS: Corner
  type Orientation = number
  const O_HORIZONTAL: Orientation
  const O_VERTICAL: Orientation
  type FocusMode = number
  const FM_NOTFOCUSABLE: FocusMode
  const FM_RESETFOCUS: FocusMode
  const FM_FOCUSABLE: FocusMode
  const FM_FOCUSABLE_DEFOCUSABLE: FocusMode
  type LayoutMode = number
  const LM_FREE: LayoutMode
  const LM_HORIZONTAL: LayoutMode
  const LM_VERTICAL: LayoutMode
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
    SetName(name: string): undefined
    SetPosition(position: IntVector2): undefined
    SetPosition(x: number, y: number): undefined
    SetSize(size: IntVector2): undefined
    SetSize(width: number, height: number): undefined
    SetWidth(width: number): undefined
    SetHeight(height: number): undefined
    SetMinSize(minSize: IntVector2): undefined
    SetMinSize(width: number, height: number): undefined
    SetMinWidth(width: number): undefined
    SetMinHeight(height: number): undefined
    SetMaxSize(maxSize: IntVector2): undefined
    SetMaxSize(width: number, height: number): undefined
    SetMaxWidth(width: number): undefined
    SetMaxHeight(height: number): undefined
    SetFixedSize(size: IntVector2): undefined
    SetFixedSize(width: number, height: number): undefined
    SetFixedWidth(width: number): undefined
    SetFixedHeight(height: number): undefined
    SetAlignment(hAlign: HorizontalAlignment, vAlign: VerticalAlignment): undefined
    SetHorizontalAlignment(align: HorizontalAlignment): undefined
    SetVerticalAlignment(align: VerticalAlignment): undefined
    SetEnableAnchor(enable: boolean): undefined
    SetMinAnchor(anchor: Vector2): undefined
    SetMinAnchor(x: number, y: number): undefined
    SetMaxAnchor(anchor: Vector2): undefined
    SetMaxAnchor(x: number, y: number): undefined
    SetMinOffset(offset: IntVector2): undefined
    SetMaxOffset(offset: IntVector2): undefined
    SetPivot(pivot: Vector2): undefined
    SetPivot(x: number, y: number): undefined
    SetScale(scale: Vector2): undefined
    SetScale(x: number, y: number): undefined
    GetScale(): Vector2
    SetRotate(angle: number): undefined
    GetRotate(): number
    SetClipBorder(rect: IntRect): undefined
    SetColor(color: Color): undefined
    SetColor(corner: Corner, color: Color): undefined
    SetPriority(priority: number): undefined
    SetOpacity(opacity: number): undefined
    SetBringToFront(enable: boolean): undefined
    SetBringToBack(enable: boolean): undefined
    SetClipChildren(enable: boolean): undefined
    SetSortChildren(enable: boolean): undefined
    SetUseDerivedOpacity(enable: boolean): undefined
    SetEnabled(enable: boolean): undefined
    SetDeepEnabled(enable: boolean): undefined
    ResetDeepEnabled(): undefined
    SetEnabledRecursive(enable: boolean): undefined
    SetEditable(enable: boolean): undefined
    SetFocus(enable: boolean): undefined
    SetSelected(enable: boolean): undefined
    SetVisible(enable: boolean): undefined
    SetFocusMode(mode: FocusMode): undefined
    SetDragDropMode(mode: DragAndDropMode): undefined
    SetStyle(styleName: string, file?: XMLFile): boolean
    SetStyle(element: XMLElement): boolean
    SetStyleAuto(file?: XMLFile): boolean
    SetDefaultStyle(style: XMLFile): undefined
    SetLayout(mode: LayoutMode, spacing?: number, border?: IntRect): undefined
    SetLayoutMode(mode: LayoutMode): undefined
    SetLayoutSpacing(spacing: number): undefined
    SetLayoutBorder(border: IntRect): undefined
    SetLayoutFlexScale(scale: Vector2): undefined
    SetIndent(indent: number): undefined
    SetIndentSpacing(indentSpacing: number): undefined
    UpdateLayout(): undefined
    DisableLayoutUpdate(): undefined
    EnableLayoutUpdate(): undefined
    BringToFront(): undefined
    AddChild(element: UIElement): undefined
    InsertChild(index: number, element: UIElement): undefined
    RemoveChild(element: UIElement, index?: number): undefined
    RemoveChildAtIndex(index: number): undefined
    RemoveAllChildren(): undefined
    Remove(): undefined
    FindChild(element: UIElement): number
    SetParent(parent: UIElement, index?: number): undefined
    SetVar(key: StringHash | string, value: VariantInput): undefined
    SetVar(key: string, value: VariantInput): undefined
    SetInternal(enable: boolean): undefined
    SetTraversalMode(traversalMode: TraversalMode): undefined
    SetElementEventSender(flag: boolean): undefined
    AddTag(tag: string): undefined
    AddTags(tags: string, separator: string): undefined
    RemoveTag(tag: string): boolean
    RemoveAllTags(): undefined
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
    SortChildren(): undefined
    GetIndent(): number
    GetIndentSpacing(): number
    GetIndentWidth(): number
    SetChildOffset(offset: IntVector2): undefined
    SetHovering(enable: boolean): undefined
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
