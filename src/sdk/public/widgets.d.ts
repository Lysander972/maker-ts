import * as ApiScene from './scene.js';
import { type Camera, type Node, type Scene, type Sprite, type Text, type UIElement } from './scene.js';
import { type Color, type IntRect, type IntVector2, type Vector2 } from './math.js';
import { type Image, type Serializer, type Texture, type Texture2D, type File, type XMLFile } from './resources.js';
import { type Viewport } from './rendering.js';
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class UIInstance {
    private constructor();
    get root(): UIElement;
    get rootModalElement(): UIElement;
    get cursor(): Cursor;
    set cursor(value: Cursor);
    get cursorPosition(): IntVector2;
    get focusElement(): UIElement;
    get frontElement(): UIElement;
    get clipboardText(): string;
    set clipboardText(value: string);
    get doubleClickInterval(): number;
    set doubleClickInterval(value: number);
    get dragBeginInterval(): number;
    set dragBeginInterval(value: number);
    get dragBeginDistance(): number;
    set dragBeginDistance(value: number);
    get defaultToolTipDelay(): number;
    set defaultToolTipDelay(value: number);
    get maxFontTextureSize(): number;
    set maxFontTextureSize(value: number);
    get nonFocusedMouseWheel(): boolean;
    set nonFocusedMouseWheel(value: boolean);
    get useSystemClipboard(): boolean;
    set useSystemClipboard(value: boolean);
    get useScreenKeyboard(): boolean;
    set useScreenKeyboard(value: boolean);
    get useMutableGlyphs(): boolean;
    set useMutableGlyphs(value: boolean);
    get forceAutoHint(): boolean;
    set forceAutoHint(value: boolean);
    get fontHintLevel(): number;
    set fontHintLevel(value: number);
    get fontSubpixelThreshold(): number;
    set fontSubpixelThreshold(value: number);
    get fontOversampling(): number;
    set fontOversampling(value: number);
    get modalElement(): boolean;
    get scale(): Vector2;
    set scale(value: Vector2);
    get customSize(): IntVector2;
    set customSize(value: IntVector2);
    SetCursor(cursor: Cursor): void;
    SetFocusElement(element: UIElement, ...options: [byKey?: boolean]): void;
    SetModalElement(modalElement: UIElement, enable: boolean): boolean;
    Clear(): void;
    DebugDraw(element: UIElement): void;
    SaveLayout(dest: Serializer, element: UIElement): boolean;
    SetClipboardText(text: string): void;
    SetDoubleClickInterval(interval: number): void;
    SetMaxDoubleClickDistance(pixels: number): void;
    SetDragBeginInterval(interval: number): void;
    SetDragBeginDistance(pixels: number): void;
    SetDefaultToolTipDelay(delay: number): void;
    SetMaxFontTextureSize(size: number): void;
    SetNonFocusedMouseWheel(nonFocusedMouseWheel: boolean): void;
    SetUseSystemClipboard(enable: boolean): void;
    SetUseScreenKeyboard(enable: boolean): void;
    SetUseMutableGlyphs(enable: boolean): void;
    SetForceAutoHint(enable: boolean): void;
    SetFontHintLevel(level: number): void;
    SetFontSubpixelThreshold(threshold: number): void;
    SetFontOversampling(limit: number): void;
    SetScale(scale: Vector2): void;
    SetWidth(width: number): void;
    SetHeight(height: number): void;
    SetCustomSize(size: IntVector2): void;
    GetRoot(): UIElement;
    GetRootModalElement(): UIElement;
    GetCursor(): Cursor;
    GetCursorPosition(): IntVector2;
    GetElementAt(position: IntVector2, ...options: [enabledOnly?: boolean]): UIElement;
    GetFocusElement(): UIElement;
    GetFrontElement(): UIElement;
    GetDragElement(index: number): UIElement;
    GetClipboardText(): string;
    GetDoubleClickInterval(): number;
    GetMaxDoubleClickDistance(): number;
    GetDragBeginInterval(): number;
    GetDragBeginDistance(): number;
    GetDefaultToolTipDelay(): number;
    GetMaxFontTextureSize(): number;
    IsNonFocusedMouseWheel(): boolean;
    GetUseSystemClipboard(): boolean;
    GetUseScreenKeyboard(): boolean;
    GetUseMutableGlyphs(): boolean;
    GetForceAutoHint(): boolean;
    GetFontHintLevel(): number;
    GetFontSubpixelThreshold(): number;
    GetFontOversampling(): number;
    HasModalElement(): boolean;
    IsDragging(): boolean;
    GetScale(): Vector2;
    GetCustomSize(): IntVector2;
    LoadLayout(...args: [source: File]): UIElement;
    LoadLayout(...args: [source: File, styleFile: XMLFile]): UIElement;
    LoadLayoutByFileName(...args: [fileName: string]): UIElement;
    LoadLayoutByFileName(...args: [fileName: string, styleFile: XMLFile]): UIElement;
    LoadLayoutByXMLFile(...args: [file: XMLFile]): UIElement;
    LoadLayoutByXMLFile(...args: [file: XMLFile, styleFile: XMLFile]): UIElement;
    SetCustomSizeByWidth(width: number, height: number): void;
    GetElementAtXY(x: number, y: number, ...options: [enabledOnly?: boolean]): ApiScene.UIElementInstance;
}
export type UI = UIInstance;
export declare const ui: UI;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BorderImageInstance {
    private constructor();
    get texture(): Texture;
    set texture(value: Texture);
    get imageRect(): IntRect;
    set imageRect(value: IntRect);
    get border(): IntRect;
    set border(value: IntRect);
    get imageBorder(): IntRect;
    set imageBorder(value: IntRect);
    get hoverOffset(): IntVector2;
    set hoverOffset(value: IntVector2);
    get blendMode(): number;
    set blendMode(value: number);
    get tiled(): boolean;
    set tiled(value: boolean);
    SetTexture(texture: Texture): void;
    SetImageRect(rect: IntRect): void;
    SetFullImageRect(): void;
    SetBorder(rect: IntRect): void;
    SetImageBorder(rect: IntRect): void;
    SetHoverOffset(offset: IntVector2): void;
    SetBlendMode(mode: number): void;
    SetTiled(enable: boolean): void;
    GetTexture(): Texture;
    GetImageRect(): IntRect;
    GetBorder(): IntRect;
    GetImageBorder(): IntRect;
    GetHoverOffset(): IntVector2;
    GetBlendMode(): number;
    IsTiled(): boolean;
    static new(): BorderImage;
    SetHoverOffsetXY(x: number, y: number): void;
}
export type BorderImage = BorderImageInstance;
export declare function BorderImage(): BorderImage;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ButtonInstance {
    private constructor();
    get pressedOffset(): IntVector2;
    set pressedOffset(value: IntVector2);
    get disabledOffset(): IntVector2;
    set disabledOffset(value: IntVector2);
    get pressedChildOffset(): IntVector2;
    set pressedChildOffset(value: IntVector2);
    get repeatDelay(): number;
    set repeatDelay(value: number);
    get repeatRate(): number;
    set repeatRate(value: number);
    get pressed(): boolean;
    get text(): string;
    set text(value: string);
    get showText(): boolean;
    set showText(value: boolean);
    get textElement(): Text;
    SetPressedOffset(offset: IntVector2): void;
    SetDisabledOffset(offset: IntVector2): void;
    SetPressedChildOffset(offset: IntVector2): void;
    SetRepeat(delay: number, rate: number): void;
    SetRepeatDelay(delay: number): void;
    SetRepeatRate(rate: number): void;
    SetText(text: string): void;
    GetText(): string;
    GetTextElement(): Text;
    SetShowText(enable: boolean): void;
    GetShowText(): boolean;
    GetPressedOffset(): IntVector2;
    GetDisabledOffset(): IntVector2;
    GetPressedChildOffset(): IntVector2;
    GetRepeatDelay(): number;
    GetRepeatRate(): number;
    IsPressed(): boolean;
    static new(): Button;
    SetPressedOffsetXY(x: number, y: number): void;
    SetDisabledOffsetXY(x: number, y: number): void;
    SetPressedChildOffsetXY(x: number, y: number): void;
}
export type Button = ButtonInstance;
export declare function Button(): Button;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CheckBoxInstance {
    private constructor();
    get checked(): boolean;
    set checked(value: boolean);
    get checkedOffset(): IntVector2;
    set checkedOffset(value: IntVector2);
    SetChecked(enable: boolean): void;
    SetCheckedOffset(rect: IntVector2): void;
    IsChecked(): boolean;
    GetCheckedOffset(): IntVector2;
    static new(): CheckBox;
    SetCheckedOffsetXY(x: number, y: number): void;
}
export type CheckBox = CheckBoxInstance;
export declare function CheckBox(): CheckBox;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CursorInstance {
    private constructor();
    get shape(): string;
    set shape(value: string);
    get useSystemShapes(): boolean;
    set useSystemShapes(value: boolean);
    DefineShape(shape: string, image: Image, imageRect: IntRect, hotSpot: IntVector2): void;
    SetShape(shape: number): void;
    SetUseSystemShapes(enable: boolean): void;
    GetShape(): string;
    GetUseSystemShapes(): boolean;
    static new(): Cursor;
    DefineShapeByShape(shape: number, image: Image, imageRect: IntRect, hotSpot: IntVector2): void;
    SetShapeByShape(shape: string): void;
}
export type Cursor = CursorInstance;
export declare function Cursor(): Cursor;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DropDownListInstance {
    private constructor();
    get numItems(): number;
    get selection(): number;
    set selection(value: number);
    get selectedItem(): UIElement;
    get listView(): ListView;
    get placeholder(): UIElement;
    get placeholderText(): string;
    set placeholderText(value: string);
    get resizePopup(): boolean;
    set resizePopup(value: boolean);
    AddItem(item: UIElement): void;
    InsertItem(index: number, item: UIElement): void;
    RemoveItem(item: UIElement): void;
    RemoveAllItems(): void;
    SetSelection(index: number): void;
    SetPlaceholderText(text: string): void;
    SetResizePopup(enable: boolean): void;
    GetNumItems(): number;
    GetItem(index: number): UIElement;
    GetItems(): ReadonlyArray<UIElement>;
    GetSelection(): number;
    GetSelectedItem(): UIElement;
    GetListView(): ListView;
    GetPlaceholder(): UIElement;
    GetPlaceholderText(): string;
    GetResizePopup(): boolean;
    static new(): DropDownList;
    RemoveItemByIndex(index: number): void;
}
export type DropDownList = DropDownListInstance;
export declare function DropDownList(): DropDownList;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LineEditInstance {
    private constructor();
    get text(): string;
    set text(value: string);
    get cursorPosition(): number;
    set cursorPosition(value: number);
    get cursorBlinkRate(): number;
    set cursorBlinkRate(value: number);
    get maxLength(): number;
    set maxLength(value: number);
    get echoCharacter(): number;
    set echoCharacter(value: number);
    get cursorMovable(): boolean;
    set cursorMovable(value: boolean);
    get textSelectable(): boolean;
    set textSelectable(value: boolean);
    get textCopyable(): boolean;
    set textCopyable(value: boolean);
    get textElement(): Text;
    get cursor(): BorderImage;
    SetText(text: string): void;
    SetCursorPosition(position: number): void;
    SetCursorBlinkRate(rate: number): void;
    SetMaxLength(length: number): void;
    SetEchoCharacter(c: number): void;
    SetCursorMovable(enable: boolean): void;
    SetTextSelectable(enable: boolean): void;
    SetTextCopyable(enable: boolean): void;
    GetText(): string;
    GetCursorPosition(): number;
    GetCursorBlinkRate(): number;
    GetMaxLength(): number;
    GetEchoCharacter(): number;
    IsCursorMovable(): boolean;
    IsTextSelectable(): boolean;
    IsTextCopyable(): boolean;
    GetTextElement(): Text;
    GetCursor(): BorderImage;
    static new(): LineEdit;
}
export type LineEdit = LineEditInstance;
export declare function LineEdit(): LineEdit;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ListViewInstance {
    private constructor();
    get numItems(): number;
    get selection(): number;
    set selection(value: number);
    get selectedItem(): UIElement;
    get highlightMode(): number;
    set highlightMode(value: number);
    get multiselect(): boolean;
    set multiselect(value: boolean);
    get clearSelectionOnDefocus(): boolean;
    set clearSelectionOnDefocus(value: boolean);
    get selectOnClickEnd(): boolean;
    set selectOnClickEnd(value: boolean);
    get hierarchyMode(): boolean;
    set hierarchyMode(value: boolean);
    get baseIndent(): number;
    set baseIndent(value: number);
    UpdateInternalLayout(): void;
    DisableInternalLayoutUpdate(): void;
    EnableInternalLayoutUpdate(): void;
    AddItem(item: UIElement): void;
    RemoveItem(item: UIElement, ...options: [index?: number]): void;
    RemoveAllItems(): void;
    SetSelection(index: number): void;
    SetSelections(indices: ReadonlyArray<number>): void;
    AddSelection(index: number): void;
    RemoveSelection(index: number): void;
    ToggleSelection(index: number): void;
    ChangeSelection(delta: number, ...options: [additive?: boolean]): void;
    ClearSelection(): void;
    SetHighlightMode(mode: number): void;
    SetMultiselect(enable: boolean): void;
    SetHierarchyMode(enable: boolean): void;
    SetBaseIndent(baseIndent: number): void;
    SetClearSelectionOnDefocus(enable: boolean): void;
    SetSelectOnClickEnd(enable: boolean): void;
    Expand(index: number, enable: boolean, ...options: [recursive?: boolean]): void;
    ToggleExpand(index: number, ...options: [recursive?: boolean]): void;
    GetNumItems(): number;
    GetItem(index: number): UIElement;
    GetItems(): ReadonlyArray<UIElement>;
    FindItem(item: UIElement): number;
    GetSelection(): number;
    GetSelections(): ReadonlyArray<number>;
    CopySelectedItemsToClipboard(): void;
    GetSelectedItem(): UIElement;
    GetSelectedItems(): ReadonlyArray<UIElement>;
    IsSelected(index: number): boolean;
    IsExpanded(index: number): boolean;
    GetHighlightMode(): number;
    GetMultiselect(): boolean;
    GetClearSelectionOnDefocus(): boolean;
    GetSelectOnClickEnd(): boolean;
    GetHierarchyMode(): boolean;
    GetBaseIndent(): number;
    static new(): ListView;
    InsertItem(...args: [index: number, item: UIElement]): void;
    InsertItem(...args: [index: number, item: UIElement, parentItem: UIElement]): void;
    RemoveItemByIndex(index: number): void;
}
export type ListView = ListViewInstance;
export declare function ListView(): ListView;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class MenuInstance {
    private constructor();
    get popup(): UIElement;
    set popup(value: UIElement);
    get popupOffset(): IntVector2;
    set popupOffset(value: IntVector2);
    get showPopup(): boolean;
    get acceleratorKey(): number;
    get acceleratorQualifiers(): number;
    SetPopup(element: UIElement): void;
    SetPopupOffset(offset: IntVector2): void;
    ShowPopup(enable: boolean): void;
    SetAccelerator(key: number, qualifiers: number): void;
    GetPopup(): UIElement;
    GetPopupOffset(): IntVector2;
    GetShowPopup(): boolean;
    GetAcceleratorKey(): number;
    GetAcceleratorQualifiers(): number;
    static new(): Menu;
    SetPopupOffsetXY(x: number, y: number): void;
}
export type Menu = MenuInstance;
export declare function Menu(): Menu;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class MessageBoxInstance {
    private constructor();
    get title(): string;
    set title(value: string);
    get message(): string;
    set message(value: string);
    get window(): UIElement;
    SetTitle(text: string): void;
    SetMessage(text: string): void;
    GetTitle(): string;
    GetMessage(): string;
    GetWindow(): UIElement;
    static new(...options: [message?: string, title?: string]): MessageBox;
}
export type MessageBox = MessageBoxInstance;
export declare function MessageBox(...options: [message?: string, title?: string]): MessageBox;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ProgressBarInstance {
    private constructor();
    get orientation(): number;
    set orientation(value: number);
    get range(): number;
    set range(value: number);
    get value(): number;
    set value(value: number);
    get knob(): BorderImage;
    get loadingPercentStyle(): string;
    set loadingPercentStyle(value: string);
    get showPercentText(): boolean;
    set showPercentText(value: boolean);
    SetOrientation(orientation: number): void;
    SetRange(range: number): void;
    SetValue(value: number): void;
    ChangeValue(delta: number): void;
    SetLoadingPercentStyle(style: string): void;
    SetShowPercentText(showPercentText: boolean): void;
    GetOrientation(): number;
    GetRange(): number;
    GetValue(): number;
    GetKnob(): BorderImage;
    GetLoadingPercentStyle(): string;
    GetShowPercentText(): boolean;
    static new(): ProgressBar;
}
export type ProgressBar = ProgressBarInstance;
export declare function ProgressBar(): ProgressBar;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ScrollBarInstance {
    private constructor();
    get orientation(): number;
    set orientation(value: number);
    get range(): number;
    set range(value: number);
    get value(): number;
    set value(value: number);
    get scrollStep(): number;
    set scrollStep(value: number);
    get stepFactor(): number;
    set stepFactor(value: number);
    get effectiveScrollStep(): number;
    get backButton(): Button;
    get forwardButton(): Button;
    get slider(): Slider;
    SetOrientation(orientation: number): void;
    SetRange(range: number): void;
    SetValue(value: number): void;
    ChangeValue(delta: number): void;
    SetScrollStep(step: number): void;
    SetStepFactor(factor: number): void;
    StepBack(): void;
    StepForward(): void;
    GetOrientation(): number;
    GetRange(): number;
    GetValue(): number;
    GetScrollStep(): number;
    GetStepFactor(): number;
    GetEffectiveScrollStep(): number;
    GetBackButton(): Button;
    GetForwardButton(): Button;
    GetSlider(): Slider;
    static new(): ScrollBar;
}
export type ScrollBar = ScrollBarInstance;
export declare function ScrollBar(): ScrollBar;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ScrollViewInstance {
    private constructor();
    get viewPosition(): IntVector2;
    set viewPosition(value: IntVector2);
    get contentElement(): UIElement;
    set contentElement(value: UIElement);
    get horizontalScrollBar(): ScrollBar;
    get verticalScrollBar(): ScrollBar;
    get scrollPanel(): BorderImage;
    get scrollBarsAutoVisible(): boolean;
    set scrollBarsAutoVisible(value: boolean);
    get horizontalScrollBarVisible(): boolean;
    get verticalScrollBarVisible(): boolean;
    get scrollStep(): number;
    set scrollStep(value: number);
    get pageStep(): number;
    set pageStep(value: number);
    get scrollDeceleration(): number;
    set scrollDeceleration(value: number);
    get scrollSnapEpsilon(): number;
    set scrollSnapEpsilon(value: number);
    SetContentElement(element: UIElement): void;
    SetViewPosition(position: IntVector2): void;
    SetScrollBarsVisible(horizontal: boolean, vertical: boolean): void;
    SetScrollBarsAutoVisible(enable: boolean): void;
    SetScrollStep(step: number): void;
    SetPageStep(step: number): void;
    SetScrollDeceleration(deceleration: number): void;
    SetScrollSnapEpsilon(snap: number): void;
    SetAutoDisableChildren(disable: boolean): void;
    SetAutoDisableThreshold(amount: number): void;
    GetViewPosition(): IntVector2;
    GetContentElement(): UIElement;
    GetHorizontalScrollBar(): ScrollBar;
    GetVerticalScrollBar(): ScrollBar;
    GetScrollPanel(): BorderImage;
    GetScrollBarsAutoVisible(): boolean;
    GetScrollStep(): number;
    GetPageStep(): number;
    GetScrollDeceleration(): number;
    GetScrollSnapEpsilon(): number;
    GetAutoDisableChildren(): boolean;
    GetAutoDisableThreshold(): number;
    static new(): ScrollView;
    SetViewPositionXY(x: number, y: number): void;
}
export type ScrollView = ScrollViewInstance;
export declare function ScrollView(): ScrollView;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SliderInstance {
    private constructor();
    get orientation(): number;
    set orientation(value: number);
    get range(): number;
    set range(value: number);
    get value(): number;
    set value(value: number);
    get knob(): BorderImage;
    get repeatRate(): number;
    set repeatRate(value: number);
    SetOrientation(orientation: number): void;
    SetRange(range: number): void;
    SetValue(value: number): void;
    ChangeValue(delta: number): void;
    SetRepeatRate(rate: number): void;
    GetOrientation(): number;
    GetRange(): number;
    GetValue(): number;
    GetKnob(): BorderImage;
    GetRepeatRate(): number;
    static new(): Slider;
}
export type Slider = SliderInstance;
export declare function Slider(): Slider;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ToolTipInstance {
    private constructor();
    get delay(): number;
    set delay(value: number);
    SetDelay(delay: number): void;
    GetDelay(): number;
    static new(): ToolTip;
}
export type ToolTip = ToolTipInstance;
export declare function ToolTip(): ToolTip;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class UISelectableInstance {
    private constructor();
    get selectionColor(): Color;
    set selectionColor(value: Color);
    get hoverColor(): Color;
    set hoverColor(value: Color);
    SetSelectionColor(color: Color): void;
    SetHoverColor(color: Color): void;
    GetSelectionColor(): Color;
    GetHoverColor(): Color;
    static new(): UISelectable;
}
export type UISelectable = UISelectableInstance;
export declare function UISelectable(): UISelectable;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class View3DInstance {
    private constructor();
    get format(): number;
    set format(value: number);
    get autoUpdate(): boolean;
    set autoUpdate(value: boolean);
    SetView(scene: Scene, camera: Camera, ...options: [ownScene?: boolean]): void;
    SetFormat(format: number): void;
    SetAutoUpdate(enable: boolean): void;
    QueueUpdate(): void;
    GetFormat(): number;
    GetAutoUpdate(): boolean;
    GetScene(): Scene;
    GetCameraNode(): Node;
    GetRenderTexture(): Texture2D;
    GetDepthTexture(): Texture2D;
    GetViewport(): Viewport;
    static new(): View3D;
}
export type View3D = View3DInstance;
export declare function View3D(): View3D;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WindowInstance {
    private constructor();
    get movable(): boolean;
    set movable(value: boolean);
    get resizable(): boolean;
    set resizable(value: boolean);
    get fixedWidthResizing(): boolean;
    set fixedWidthResizing(value: boolean);
    get fixedHeightResizing(): boolean;
    set fixedHeightResizing(value: boolean);
    get resizeBorder(): IntRect;
    set resizeBorder(value: IntRect);
    get modal(): boolean;
    set modal(value: boolean);
    get modalShadeColor(): Color;
    set modalShadeColor(value: Color);
    get modalFrameColor(): Color;
    set modalFrameColor(value: Color);
    get modalFrameSize(): IntVector2;
    set modalFrameSize(value: IntVector2);
    get modalAutoDismiss(): boolean;
    set modalAutoDismiss(value: boolean);
    SetMovable(enable: boolean): void;
    SetResizable(enable: boolean): void;
    SetFixedWidthResizing(enable: boolean): void;
    SetFixedHeightResizing(enable: boolean): void;
    SetResizeBorder(rect: IntRect): void;
    SetModal(modal: boolean): void;
    SetModalShadeColor(color: Color): void;
    SetModalFrameColor(color: Color): void;
    SetModalFrameSize(size: IntVector2): void;
    SetModalAutoDismiss(enable: boolean): void;
    IsMovable(): boolean;
    IsResizable(): boolean;
    GetFixedWidthResizing(): boolean;
    GetFixedHeightResizing(): boolean;
    GetResizeBorder(): IntRect;
    IsModal(): boolean;
    GetModalShadeColor(): Color;
    GetModalFrameColor(): Color;
    GetModalFrameSize(): IntVector2;
    GetModalAutoDismiss(): boolean;
    static new(): Window;
}
export type Window = WindowInstance;
export declare function Window(): Window;
export declare function GetUI(): UI;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class HierarchyContainerInstance {
    private constructor();
}
export type HierarchyContainer = HierarchyContainerInstance;
interface ChildTypes {
    readonly BorderImage: BorderImage;
    readonly Button: Button;
    readonly CheckBox: CheckBox;
    readonly Cursor: Cursor;
    readonly DropDownList: DropDownList;
    readonly HierarchyContainer: HierarchyContainer;
    readonly LineEdit: LineEdit;
    readonly ListView: ListView;
    readonly Menu: Menu;
    readonly ProgressBar: ProgressBar;
    readonly ScrollBar: ScrollBar;
    readonly ScrollView: ScrollView;
    readonly Slider: Slider;
    readonly Sprite: Sprite;
    readonly Text: Text;
    readonly ToolTip: ToolTip;
    readonly UIElement: UIElement;
    readonly UISelectable: UISelectable;
    readonly View3D: View3D;
    readonly Window: Window;
}
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function CreateUIChild<K extends keyof ChildTypes>(value: UIElement, type: K, ...options: [name?: string, index?: number]): ChildTypes[K];
export {};
