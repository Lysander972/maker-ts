import * as ApiScene from './scene.js';
import { type Camera, type Node, type Scene, type Sprite, type Text, type UIElement } from './scene.js';
import { type Color, type IntRect, type IntVector2, type Vector2 } from './math.js';
import { type Image, type Serializer, type Texture, type Texture2D, type File, type XMLFile } from './resources.js';
import { type Viewport } from './rendering.js';
/**
 * 管理引擎控件树、输入焦点和光标。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class UIInstance {
    private constructor();
    /** The UI root. */
    get root(): UIElement;
    /** The UI root modal element. */
    get rootModalElement(): UIElement;
    /** The UI cursor. */
    get cursor(): Cursor;
    /** Set the UI cursor. */
    set cursor(value: Cursor);
    /** The UI cursor position. */
    get cursorPosition(): IntVector2;
    /** The UI focus element. */
    get focusElement(): UIElement;
    /** The UI front element. */
    get frontElement(): UIElement;
    /** The UI clipboard text. */
    get clipboardText(): string;
    /** Set the UI clipboard text. */
    set clipboardText(value: string);
    /** The UI double click interval. */
    get doubleClickInterval(): number;
    /** Set the UI double click interval. */
    set doubleClickInterval(value: number);
    /** The UI drag begin interval. */
    get dragBeginInterval(): number;
    /** Set the UI drag begin interval. */
    set dragBeginInterval(value: number);
    /** The UI drag begin distance. */
    get dragBeginDistance(): number;
    /** Set the UI drag begin distance. */
    set dragBeginDistance(value: number);
    /** The UI default tool tip delay. */
    get defaultToolTipDelay(): number;
    /** Set the UI default tool tip delay. */
    set defaultToolTipDelay(value: number);
    /** The UI maximum font texture size. */
    get maxFontTextureSize(): number;
    /** Set the UI maximum font texture size. */
    set maxFontTextureSize(value: number);
    /** Whether non focused mouse wheel is enabled for UI. */
    get nonFocusedMouseWheel(): boolean;
    /** Enable or disable non focused mouse wheel for UI. */
    set nonFocusedMouseWheel(value: boolean);
    /** Whether use system clipboard is enabled for UI. */
    get useSystemClipboard(): boolean;
    /** Enable or disable use system clipboard for UI. */
    set useSystemClipboard(value: boolean);
    /** Whether use screen keyboard is enabled for UI. */
    get useScreenKeyboard(): boolean;
    /** Enable or disable use screen keyboard for UI. */
    set useScreenKeyboard(value: boolean);
    /** Whether use mutable glyphs is enabled for UI. */
    get useMutableGlyphs(): boolean;
    /** Enable or disable use mutable glyphs for UI. */
    set useMutableGlyphs(value: boolean);
    /** Whether force auto hint is enabled for UI. */
    get forceAutoHint(): boolean;
    /** Enable or disable force auto hint for UI. */
    set forceAutoHint(value: boolean);
    /** The UI font hint level. */
    get fontHintLevel(): number;
    /** Set the UI font hint level. */
    set fontHintLevel(value: number);
    /** The UI font subpixel threshold. */
    get fontSubpixelThreshold(): number;
    /** Set the UI font subpixel threshold. */
    set fontSubpixelThreshold(value: number);
    /** The UI font oversampling. */
    get fontOversampling(): number;
    /** Set the UI font oversampling. */
    set fontOversampling(value: number);
    /** Whether modal element is enabled for UI. */
    get modalElement(): boolean;
    /** 缩放系数。 */
    get scale(): Vector2;
    /** 设置缩放系数。 */
    set scale(value: Vector2);
    /** The UI custom size. */
    get customSize(): IntVector2;
    /** Set the UI custom size. */
    set customSize(value: IntVector2);
    /** Set UI cursor. */
    SetCursor(cursor: Cursor): void;
    /** Set UI focus element. */
    SetFocusElement(element: UIElement, ...options: [byKey?: boolean]): void;
    /** Set UI modal element. */
    SetModalElement(modalElement: UIElement, enable: boolean): boolean;
    /** 清空当前内容。 */
    Clear(): void;
    /** Debug draw on UI using element. */
    DebugDraw(element: UIElement): void;
    /** Save UI layout. */
    SaveLayout(dest: Serializer, element: UIElement): boolean;
    /** Set UI clipboard text. */
    SetClipboardText(text: string): void;
    /** Set UI double click interval. */
    SetDoubleClickInterval(interval: number): void;
    /** Set UI maximum double click distance. */
    SetMaxDoubleClickDistance(pixels: number): void;
    /** Set UI drag begin interval. */
    SetDragBeginInterval(interval: number): void;
    /** Set UI drag begin distance. */
    SetDragBeginDistance(pixels: number): void;
    /** Set UI default tool tip delay. */
    SetDefaultToolTipDelay(delay: number): void;
    /** Set UI maximum font texture size. */
    SetMaxFontTextureSize(size: number): void;
    /** Set UI non focused mouse wheel. */
    SetNonFocusedMouseWheel(nonFocusedMouseWheel: boolean): void;
    /** Set UI use system clipboard. */
    SetUseSystemClipboard(enable: boolean): void;
    /** Set UI use screen keyboard. */
    SetUseScreenKeyboard(enable: boolean): void;
    /** Set UI use mutable glyphs. */
    SetUseMutableGlyphs(enable: boolean): void;
    /** Set UI force auto hint. */
    SetForceAutoHint(enable: boolean): void;
    /** Set UI font hint level. */
    SetFontHintLevel(level: number): void;
    /** Set UI font subpixel threshold. */
    SetFontSubpixelThreshold(threshold: number): void;
    /** Set UI font oversampling. */
    SetFontOversampling(limit: number): void;
    /** 设置当前对象的缩放系数。 */
    SetScale(scale: Vector2): void;
    /** Set UI width. */
    SetWidth(width: number): void;
    /** Set UI height. */
    SetHeight(height: number): void;
    /** Set UI custom size. */
    SetCustomSize(size: IntVector2): void;
    /** 获取层级的根对象。 */
    GetRoot(): UIElement;
    /** Return UI root modal element. */
    GetRootModalElement(): UIElement;
    /** Return UI cursor. */
    GetCursor(): Cursor;
    /** Return UI cursor position. */
    GetCursorPosition(): IntVector2;
    /** Return UI element at. */
    GetElementAt(position: IntVector2, ...options: [enabledOnly?: boolean]): UIElement;
    /** Return UI focus element. */
    GetFocusElement(): UIElement;
    /** Return UI front element. */
    GetFrontElement(): UIElement;
    /** Return UI drag element. */
    GetDragElement(index: number): UIElement;
    /** Return UI clipboard text. */
    GetClipboardText(): string;
    /** Return UI double click interval. */
    GetDoubleClickInterval(): number;
    /** Return UI maximum double click distance. */
    GetMaxDoubleClickDistance(): number;
    /** Return UI drag begin interval. */
    GetDragBeginInterval(): number;
    /** Return UI drag begin distance. */
    GetDragBeginDistance(): number;
    /** Return UI default tool tip delay. */
    GetDefaultToolTipDelay(): number;
    /** Return UI maximum font texture size. */
    GetMaxFontTextureSize(): number;
    /** Check whether UI is non focused mouse wheel. */
    IsNonFocusedMouseWheel(): boolean;
    /** Return UI use system clipboard. */
    GetUseSystemClipboard(): boolean;
    /** Return UI use screen keyboard. */
    GetUseScreenKeyboard(): boolean;
    /** Return UI use mutable glyphs. */
    GetUseMutableGlyphs(): boolean;
    /** Return UI force auto hint. */
    GetForceAutoHint(): boolean;
    /** Return UI font hint level. */
    GetFontHintLevel(): number;
    /** Return UI font subpixel threshold. */
    GetFontSubpixelThreshold(): number;
    /** Return UI font oversampling. */
    GetFontOversampling(): number;
    /** Check for modal element on UI. */
    HasModalElement(): boolean;
    /** Check whether UI is dragging. */
    IsDragging(): boolean;
    /** 返回当前对象的缩放系数。 */
    GetScale(): Vector2;
    /** Return UI custom size. */
    GetCustomSize(): IntVector2;
    /** Load UI layout. */
    LoadLayout(...args: [source: File]): UIElement;
    /** Load UI layout. */
    LoadLayout(...args: [source: File, styleFile: XMLFile]): UIElement;
    /** Load UI layout by file name. */
    LoadLayoutByFileName(...args: [fileName: string]): UIElement;
    /** Load UI layout by file name. */
    LoadLayoutByFileName(...args: [fileName: string, styleFile: XMLFile]): UIElement;
    /** Load UI layout by XML file. */
    LoadLayoutByXMLFile(...args: [file: XMLFile]): UIElement;
    /** Load UI layout by XML file. */
    LoadLayoutByXMLFile(...args: [file: XMLFile, styleFile: XMLFile]): UIElement;
    /** Set UI custom size by width. */
    SetCustomSizeByWidth(width: number, height: number): void;
    /** Return UI element at XY. */
    GetElementAtXY(x: number, y: number, ...options: [enabledOnly?: boolean]): ApiScene.UIElementInstance;
}
/** 管理引擎控件树、输入焦点和光标。 */
export type UI = UIInstance;
/** 管理引擎控件树、输入焦点和光标。 */
export declare const ui: UI;
/**
 * Border image，继承自 UIElement。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BorderImageInstance {
    private constructor();
    /** The BorderImage texture. */
    get texture(): Texture;
    /** Set the BorderImage texture. */
    set texture(value: Texture);
    /** The BorderImage image rect. */
    get imageRect(): IntRect;
    /** Set the BorderImage image rect. */
    set imageRect(value: IntRect);
    /** The BorderImage border. */
    get border(): IntRect;
    /** Set the BorderImage border. */
    set border(value: IntRect);
    /** The BorderImage image border. */
    get imageBorder(): IntRect;
    /** Set the BorderImage image border. */
    set imageBorder(value: IntRect);
    /** The BorderImage hover offset. */
    get hoverOffset(): IntVector2;
    /** Set the BorderImage hover offset. */
    set hoverOffset(value: IntVector2);
    /** The BorderImage blend mode. */
    get blendMode(): number;
    /** Set the BorderImage blend mode. */
    set blendMode(value: number);
    /** Whether tiled is enabled for BorderImage. */
    get tiled(): boolean;
    /** Enable or disable tiled for BorderImage. */
    set tiled(value: boolean);
    /** 绑定绘制所用的纹理资源。 */
    SetTexture(texture: Texture): void;
    /** Set BorderImage image rect. */
    SetImageRect(rect: IntRect): void;
    /** Set BorderImage full image rect. */
    SetFullImageRect(): void;
    /** Set BorderImage border. */
    SetBorder(rect: IntRect): void;
    /** Set BorderImage image border. */
    SetImageBorder(rect: IntRect): void;
    /** Set BorderImage hover offset. */
    SetHoverOffset(offset: IntVector2): void;
    /** Set BorderImage blend mode. */
    SetBlendMode(mode: number): void;
    /** Set BorderImage tiled. */
    SetTiled(enable: boolean): void;
    /** 读取绑定的纹理资源。 */
    GetTexture(): Texture;
    /** Return BorderImage image rect. */
    GetImageRect(): IntRect;
    /** Return BorderImage border. */
    GetBorder(): IntRect;
    /** Return BorderImage image border. */
    GetImageBorder(): IntRect;
    /** Return BorderImage hover offset. */
    GetHoverOffset(): IntVector2;
    /** Return BorderImage blend mode. */
    GetBlendMode(): number;
    /** Check whether BorderImage is tiled. */
    IsTiled(): boolean;
    /** 创建使用默认参数的 BorderImage。 */
    static new(): BorderImage;
    /** Set BorderImage hover offset XY. */
    SetHoverOffsetXY(x: number, y: number): void;
}
/** 以 BorderImageInstance 访问 BorderImage 的属性和实例方法。 */
export type BorderImage = BorderImageInstance;
/** 创建使用默认参数的 BorderImage。 */
export declare function BorderImage(): BorderImage;
/**
 * Button，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ButtonInstance {
    private constructor();
    /** The Button pressed offset. */
    get pressedOffset(): IntVector2;
    /** Set the Button pressed offset. */
    set pressedOffset(value: IntVector2);
    /** The Button disabled offset. */
    get disabledOffset(): IntVector2;
    /** Set the Button disabled offset. */
    set disabledOffset(value: IntVector2);
    /** The Button pressed child offset. */
    get pressedChildOffset(): IntVector2;
    /** Set the Button pressed child offset. */
    set pressedChildOffset(value: IntVector2);
    /** The Button repeat delay. */
    get repeatDelay(): number;
    /** Set the Button repeat delay. */
    set repeatDelay(value: number);
    /** The Button repeat rate. */
    get repeatRate(): number;
    /** Set the Button repeat rate. */
    set repeatRate(value: number);
    /** 是否处于按下状态。 */
    get pressed(): boolean;
    /** 显示文本。 */
    get text(): string;
    /** 设置显示文本。 */
    set text(value: string);
    /** 是否显示文字。 */
    get showText(): boolean;
    /** Enable or disable show text for Button. */
    set showText(value: boolean);
    /** The Button text element. */
    get textElement(): Text;
    /** Set Button pressed offset. */
    SetPressedOffset(offset: IntVector2): void;
    /** Set Button disabled offset. */
    SetDisabledOffset(offset: IntVector2): void;
    /** Set Button pressed child offset. */
    SetPressedChildOffset(offset: IntVector2): void;
    /** Set Button repeat. */
    SetRepeat(delay: number, rate: number): void;
    /** Set Button repeat delay. */
    SetRepeatDelay(delay: number): void;
    /** Set Button repeat rate. */
    SetRepeatRate(rate: number): void;
    /** 设置显示文本。 */
    SetText(text: string): void;
    /** 读取当前显示的文本。 */
    GetText(): string;
    /** Return Button text element. */
    GetTextElement(): Text;
    /** Set Button show text. */
    SetShowText(enable: boolean): void;
    /** Return Button show text. */
    GetShowText(): boolean;
    /** Return Button pressed offset. */
    GetPressedOffset(): IntVector2;
    /** Return Button disabled offset. */
    GetDisabledOffset(): IntVector2;
    /** Return Button pressed child offset. */
    GetPressedChildOffset(): IntVector2;
    /** Return Button repeat delay. */
    GetRepeatDelay(): number;
    /** Return Button repeat rate. */
    GetRepeatRate(): number;
    /** 判断是否处于按下状态。 */
    IsPressed(): boolean;
    /** 创建使用默认参数的 Button。 */
    static new(): Button;
    /** Set Button pressed offset XY. */
    SetPressedOffsetXY(x: number, y: number): void;
    /** Set Button disabled offset XY. */
    SetDisabledOffsetXY(x: number, y: number): void;
    /** Set Button pressed child offset XY. */
    SetPressedChildOffsetXY(x: number, y: number): void;
}
/** 以 ButtonInstance 访问 Button 的属性和实例方法。 */
export type Button = ButtonInstance;
/** 创建使用默认参数的 Button。 */
export declare function Button(): Button;
/**
 * Check box，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CheckBoxInstance {
    private constructor();
    /** 是否已勾选。 */
    get checked(): boolean;
    /** Enable or disable checked for CheckBox. */
    set checked(value: boolean);
    /** The CheckBox checked offset. */
    get checkedOffset(): IntVector2;
    /** Set the CheckBox checked offset. */
    set checkedOffset(value: IntVector2);
    /** Set CheckBox checked. */
    SetChecked(enable: boolean): void;
    /** Set CheckBox checked offset. */
    SetCheckedOffset(rect: IntVector2): void;
    /** 判断是否已勾选。 */
    IsChecked(): boolean;
    /** Return CheckBox checked offset. */
    GetCheckedOffset(): IntVector2;
    /** 创建使用默认参数的 CheckBox。 */
    static new(): CheckBox;
    /** Set CheckBox checked offset XY. */
    SetCheckedOffsetXY(x: number, y: number): void;
}
/** 以 CheckBoxInstance 访问 CheckBox 的属性和实例方法。 */
export type CheckBox = CheckBoxInstance;
/** 创建使用默认参数的 CheckBox。 */
export declare function CheckBox(): CheckBox;
/**
 * Cursor，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class CursorInstance {
    private constructor();
    /** The Cursor shape. */
    get shape(): string;
    /** Set the Cursor shape. */
    set shape(value: string);
    /** Whether use system shapes is enabled for Cursor. */
    get useSystemShapes(): boolean;
    /** Enable or disable use system shapes for Cursor. */
    set useSystemShapes(value: boolean);
    /** Define Cursor shape. */
    DefineShape(shape: string, image: Image, imageRect: IntRect, hotSpot: IntVector2): void;
    /** Set Cursor shape. */
    SetShape(shape: number): void;
    /** Set Cursor use system shapes. */
    SetUseSystemShapes(enable: boolean): void;
    /** Return Cursor shape. */
    GetShape(): string;
    /** Return Cursor use system shapes. */
    GetUseSystemShapes(): boolean;
    /** 创建使用默认参数的 Cursor。 */
    static new(): Cursor;
    /** Define Cursor shape by shape. */
    DefineShapeByShape(shape: number, image: Image, imageRect: IntRect, hotSpot: IntVector2): void;
    /** Set Cursor shape by shape. */
    SetShapeByShape(shape: string): void;
}
/** 以 CursorInstance 访问 Cursor 的属性和实例方法。 */
export type Cursor = CursorInstance;
/** 创建使用默认参数的 Cursor。 */
export declare function Cursor(): Cursor;
/**
 * Drop down list，继承自 Menu。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class DropDownListInstance {
    private constructor();
    /** The DropDownList number of items. */
    get numItems(): number;
    /** The DropDownList selection. */
    get selection(): number;
    /** Set the DropDownList selection. */
    set selection(value: number);
    /** The DropDownList selected item. */
    get selectedItem(): UIElement;
    /** The DropDownList list view. */
    get listView(): ListView;
    /** The DropDownList placeholder. */
    get placeholder(): UIElement;
    /** The DropDownList placeholder text. */
    get placeholderText(): string;
    /** Set the DropDownList placeholder text. */
    set placeholderText(value: string);
    /** Whether resize popup is enabled for DropDownList. */
    get resizePopup(): boolean;
    /** Enable or disable resize popup for DropDownList. */
    set resizePopup(value: boolean);
    /** Add DropDownList item. */
    AddItem(item: UIElement): void;
    /** Insert DropDownList item. */
    InsertItem(index: number, item: UIElement): void;
    /** Remove DropDownList item. */
    RemoveItem(item: UIElement): void;
    /** Remove DropDownList all items. */
    RemoveAllItems(): void;
    /** Set DropDownList selection. */
    SetSelection(index: number): void;
    /** Set DropDownList placeholder text. */
    SetPlaceholderText(text: string): void;
    /** Set DropDownList resize popup. */
    SetResizePopup(enable: boolean): void;
    /** Return DropDownList number of items. */
    GetNumItems(): number;
    /** Return DropDownList item. */
    GetItem(index: number): UIElement;
    /** Return DropDownList items. */
    GetItems(): ReadonlyArray<UIElement>;
    /** Return DropDownList selection. */
    GetSelection(): number;
    /** Return DropDownList selected item. */
    GetSelectedItem(): UIElement;
    /** Return DropDownList list view. */
    GetListView(): ListView;
    /** Return DropDownList placeholder. */
    GetPlaceholder(): UIElement;
    /** Return DropDownList placeholder text. */
    GetPlaceholderText(): string;
    /** Return DropDownList resize popup. */
    GetResizePopup(): boolean;
    /** 创建使用默认参数的 DropDownList。 */
    static new(): DropDownList;
    /** Remove DropDownList item by index. */
    RemoveItemByIndex(index: number): void;
}
/** 以 DropDownListInstance 访问 DropDownList 的属性和实例方法。 */
export type DropDownList = DropDownListInstance;
/** 创建使用默认参数的 DropDownList。 */
export declare function DropDownList(): DropDownList;
/**
 * Line edit，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LineEditInstance {
    private constructor();
    /** 显示文本。 */
    get text(): string;
    /** 设置显示文本。 */
    set text(value: string);
    /** The LineEdit cursor position. */
    get cursorPosition(): number;
    /** Set the LineEdit cursor position. */
    set cursorPosition(value: number);
    /** The LineEdit cursor blink rate. */
    get cursorBlinkRate(): number;
    /** Set the LineEdit cursor blink rate. */
    set cursorBlinkRate(value: number);
    /** The LineEdit maximum length. */
    get maxLength(): number;
    /** Set the LineEdit maximum length. */
    set maxLength(value: number);
    /** The LineEdit echo character. */
    get echoCharacter(): number;
    /** Set the LineEdit echo character. */
    set echoCharacter(value: number);
    /** Whether cursor movable is enabled for LineEdit. */
    get cursorMovable(): boolean;
    /** Enable or disable cursor movable for LineEdit. */
    set cursorMovable(value: boolean);
    /** 是否允许选择文字。 */
    get textSelectable(): boolean;
    /** Enable or disable text selectable for LineEdit. */
    set textSelectable(value: boolean);
    /** 是否允许复制文字。 */
    get textCopyable(): boolean;
    /** Enable or disable text copyable for LineEdit. */
    set textCopyable(value: boolean);
    /** The LineEdit text element. */
    get textElement(): Text;
    /** The LineEdit cursor. */
    get cursor(): BorderImage;
    /** 设置显示文本。 */
    SetText(text: string): void;
    /** Set LineEdit cursor position. */
    SetCursorPosition(position: number): void;
    /** Set LineEdit cursor blink rate. */
    SetCursorBlinkRate(rate: number): void;
    /** Set LineEdit maximum length. */
    SetMaxLength(length: number): void;
    /** Set LineEdit echo character. */
    SetEchoCharacter(c: number): void;
    /** Set LineEdit cursor movable. */
    SetCursorMovable(enable: boolean): void;
    /** Set LineEdit text selectable. */
    SetTextSelectable(enable: boolean): void;
    /** Set LineEdit text copyable. */
    SetTextCopyable(enable: boolean): void;
    /** 读取当前显示的文本。 */
    GetText(): string;
    /** Return LineEdit cursor position. */
    GetCursorPosition(): number;
    /** Return LineEdit cursor blink rate. */
    GetCursorBlinkRate(): number;
    /** Return LineEdit maximum length. */
    GetMaxLength(): number;
    /** Return LineEdit echo character. */
    GetEchoCharacter(): number;
    /** Check whether LineEdit is cursor movable. */
    IsCursorMovable(): boolean;
    /** 判断是否允许选择文字。 */
    IsTextSelectable(): boolean;
    /** 判断是否允许复制文字。 */
    IsTextCopyable(): boolean;
    /** Return LineEdit text element. */
    GetTextElement(): Text;
    /** Return LineEdit cursor. */
    GetCursor(): BorderImage;
    /** 创建使用默认参数的 LineEdit。 */
    static new(): LineEdit;
}
/** 以 LineEditInstance 访问 LineEdit 的属性和实例方法。 */
export type LineEdit = LineEditInstance;
/** 创建使用默认参数的 LineEdit。 */
export declare function LineEdit(): LineEdit;
/**
 * List view，继承自 ScrollView。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ListViewInstance {
    private constructor();
    /** The ListView number of items. */
    get numItems(): number;
    /** The ListView selection. */
    get selection(): number;
    /** Set the ListView selection. */
    set selection(value: number);
    /** The ListView selected item. */
    get selectedItem(): UIElement;
    /** The ListView highlight mode. */
    get highlightMode(): number;
    /** Set the ListView highlight mode. */
    set highlightMode(value: number);
    /** 是否允许多选。 */
    get multiselect(): boolean;
    /** Enable or disable multiselect for ListView. */
    set multiselect(value: boolean);
    /** Whether clear selection on defocus is enabled for ListView. */
    get clearSelectionOnDefocus(): boolean;
    /** Enable or disable clear selection on defocus for ListView. */
    set clearSelectionOnDefocus(value: boolean);
    /** Whether select on click end is enabled for ListView. */
    get selectOnClickEnd(): boolean;
    /** Enable or disable select on click end for ListView. */
    set selectOnClickEnd(value: boolean);
    /** Whether hierarchy mode is enabled for ListView. */
    get hierarchyMode(): boolean;
    /** Enable or disable hierarchy mode for ListView. */
    set hierarchyMode(value: boolean);
    /** The ListView base indent. */
    get baseIndent(): number;
    /** Set the ListView base indent. */
    set baseIndent(value: number);
    /** Update ListView internal layout. */
    UpdateInternalLayout(): void;
    /** Disable ListView internal layout update. */
    DisableInternalLayoutUpdate(): void;
    /** Enable ListView internal layout update. */
    EnableInternalLayoutUpdate(): void;
    /** Add ListView item. */
    AddItem(item: UIElement): void;
    /** Remove ListView item. */
    RemoveItem(item: UIElement, ...options: [index?: number]): void;
    /** Remove ListView all items. */
    RemoveAllItems(): void;
    /** Set ListView selection. */
    SetSelection(index: number): void;
    /** Set ListView selections. */
    SetSelections(indices: ReadonlyArray<number>): void;
    /** Add ListView selection. */
    AddSelection(index: number): void;
    /** Remove ListView selection. */
    RemoveSelection(index: number): void;
    /** Toggle ListView selection. */
    ToggleSelection(index: number): void;
    /** Change ListView selection. */
    ChangeSelection(delta: number, ...options: [additive?: boolean]): void;
    /** Clear ListView selection. */
    ClearSelection(): void;
    /** Set ListView highlight mode. */
    SetHighlightMode(mode: number): void;
    /** Set ListView multiselect. */
    SetMultiselect(enable: boolean): void;
    /** Set ListView hierarchy mode. */
    SetHierarchyMode(enable: boolean): void;
    /** Set ListView base indent. */
    SetBaseIndent(baseIndent: number): void;
    /** Set ListView clear selection on defocus. */
    SetClearSelectionOnDefocus(enable: boolean): void;
    /** Set ListView select on click end. */
    SetSelectOnClickEnd(enable: boolean): void;
    /** Expand on ListView using index, enable, recursive. */
    Expand(index: number, enable: boolean, ...options: [recursive?: boolean]): void;
    /** Toggle ListView expand. */
    ToggleExpand(index: number, ...options: [recursive?: boolean]): void;
    /** Return ListView number of items. */
    GetNumItems(): number;
    /** Return ListView item. */
    GetItem(index: number): UIElement;
    /** Return ListView items. */
    GetItems(): ReadonlyArray<UIElement>;
    /** Find ListView item. */
    FindItem(item: UIElement): number;
    /** Return ListView selection. */
    GetSelection(): number;
    /** Return ListView selections. */
    GetSelections(): ReadonlyArray<number>;
    /** Copy ListView selected items to clipboard. */
    CopySelectedItemsToClipboard(): void;
    /** Return ListView selected item. */
    GetSelectedItem(): UIElement;
    /** Return ListView selected items. */
    GetSelectedItems(): ReadonlyArray<UIElement>;
    /** 判断是否被选中。 */
    IsSelected(index: number): boolean;
    /** Check whether ListView is expanded. */
    IsExpanded(index: number): boolean;
    /** Return ListView highlight mode. */
    GetHighlightMode(): number;
    /** Return ListView multiselect. */
    GetMultiselect(): boolean;
    /** Return ListView clear selection on defocus. */
    GetClearSelectionOnDefocus(): boolean;
    /** Return ListView select on click end. */
    GetSelectOnClickEnd(): boolean;
    /** Return ListView hierarchy mode. */
    GetHierarchyMode(): boolean;
    /** Return ListView base indent. */
    GetBaseIndent(): number;
    /** 创建使用默认参数的 ListView。 */
    static new(): ListView;
    /** Insert ListView item. */
    InsertItem(...args: [index: number, item: UIElement]): void;
    /** Insert ListView item. */
    InsertItem(...args: [index: number, item: UIElement, parentItem: UIElement]): void;
    /** Remove ListView item by index. */
    RemoveItemByIndex(index: number): void;
}
/** 以 ListViewInstance 访问 ListView 的属性和实例方法。 */
export type ListView = ListViewInstance;
/** 创建使用默认参数的 ListView。 */
export declare function ListView(): ListView;
/**
 * Menu，继承自 Button。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class MenuInstance {
    private constructor();
    /** The Menu popup. */
    get popup(): UIElement;
    /** Set the Menu popup. */
    set popup(value: UIElement);
    /** The Menu popup offset. */
    get popupOffset(): IntVector2;
    /** Set the Menu popup offset. */
    set popupOffset(value: IntVector2);
    /** Whether show popup is enabled for Menu. */
    get showPopup(): boolean;
    /** The Menu accelerator key. */
    get acceleratorKey(): number;
    /** The Menu accelerator qualifiers. */
    get acceleratorQualifiers(): number;
    /** Set Menu popup. */
    SetPopup(element: UIElement): void;
    /** Set Menu popup offset. */
    SetPopupOffset(offset: IntVector2): void;
    /** Show popup on Menu using enable. */
    ShowPopup(enable: boolean): void;
    /** Set Menu accelerator. */
    SetAccelerator(key: number, qualifiers: number): void;
    /** Return Menu popup. */
    GetPopup(): UIElement;
    /** Return Menu popup offset. */
    GetPopupOffset(): IntVector2;
    /** Return Menu show popup. */
    GetShowPopup(): boolean;
    /** Return Menu accelerator key. */
    GetAcceleratorKey(): number;
    /** Return Menu accelerator qualifiers. */
    GetAcceleratorQualifiers(): number;
    /** 创建使用默认参数的 Menu。 */
    static new(): Menu;
    /** Set Menu popup offset XY. */
    SetPopupOffsetXY(x: number, y: number): void;
}
/** 以 MenuInstance 访问 Menu 的属性和实例方法。 */
export type Menu = MenuInstance;
/** 创建使用默认参数的 Menu。 */
export declare function Menu(): Menu;
/**
 * Message box，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class MessageBoxInstance {
    private constructor();
    /** The MessageBox title. */
    get title(): string;
    /** Set the MessageBox title. */
    set title(value: string);
    /** The MessageBox message. */
    get message(): string;
    /** Set the MessageBox message. */
    set message(value: string);
    /** The MessageBox window. */
    get window(): UIElement;
    /** Set MessageBox title. */
    SetTitle(text: string): void;
    /** Set MessageBox message. */
    SetMessage(text: string): void;
    /** Return MessageBox title. */
    GetTitle(): string;
    /** Return MessageBox message. */
    GetMessage(): string;
    /** Return MessageBox window. */
    GetWindow(): UIElement;
    /** 用 message、title 创建 MessageBox。 */
    static new(...options: [message?: string, title?: string]): MessageBox;
}
/** 以 MessageBoxInstance 访问 MessageBox 的属性和实例方法。 */
export type MessageBox = MessageBoxInstance;
/** 用 message、title 创建 MessageBox。 */
export declare function MessageBox(...options: [message?: string, title?: string]): MessageBox;
/**
 * Progress bar，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ProgressBarInstance {
    private constructor();
    /** The ProgressBar orientation. */
    get orientation(): number;
    /** Set the ProgressBar orientation. */
    set orientation(value: number);
    /** The ProgressBar range. */
    get range(): number;
    /** Set the ProgressBar range. */
    set range(value: number);
    /** 当前值。 */
    get value(): number;
    /** 设置当前值。 */
    set value(value: number);
    /** The ProgressBar knob. */
    get knob(): BorderImage;
    /** The ProgressBar loading percent style. */
    get loadingPercentStyle(): string;
    /** Set the ProgressBar loading percent style. */
    set loadingPercentStyle(value: string);
    /** 是否显示百分比文本。 */
    get showPercentText(): boolean;
    /** Enable or disable show percent text for ProgressBar. */
    set showPercentText(value: boolean);
    /** Set ProgressBar orientation. */
    SetOrientation(orientation: number): void;
    /** Set ProgressBar range. */
    SetRange(range: number): void;
    /** 写入当前值。 */
    SetValue(value: number): void;
    /** Change ProgressBar value. */
    ChangeValue(delta: number): void;
    /** Set ProgressBar loading percent style. */
    SetLoadingPercentStyle(style: string): void;
    /** Set ProgressBar show percent text. */
    SetShowPercentText(showPercentText: boolean): void;
    /** Return ProgressBar orientation. */
    GetOrientation(): number;
    /** Return ProgressBar range. */
    GetRange(): number;
    /** 读取当前值。 */
    GetValue(): number;
    /** Return ProgressBar knob. */
    GetKnob(): BorderImage;
    /** Return ProgressBar loading percent style. */
    GetLoadingPercentStyle(): string;
    /** Return ProgressBar show percent text. */
    GetShowPercentText(): boolean;
    /** 创建使用默认参数的 ProgressBar。 */
    static new(): ProgressBar;
}
/** 以 ProgressBarInstance 访问 ProgressBar 的属性和实例方法。 */
export type ProgressBar = ProgressBarInstance;
/** 创建使用默认参数的 ProgressBar。 */
export declare function ProgressBar(): ProgressBar;
/**
 * Scroll bar，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ScrollBarInstance {
    private constructor();
    /** The ScrollBar orientation. */
    get orientation(): number;
    /** Set the ScrollBar orientation. */
    set orientation(value: number);
    /** The ScrollBar range. */
    get range(): number;
    /** Set the ScrollBar range. */
    set range(value: number);
    /** 当前值。 */
    get value(): number;
    /** 设置当前值。 */
    set value(value: number);
    /** The ScrollBar scroll step. */
    get scrollStep(): number;
    /** Set the ScrollBar scroll step. */
    set scrollStep(value: number);
    /** The ScrollBar step factor. */
    get stepFactor(): number;
    /** Set the ScrollBar step factor. */
    set stepFactor(value: number);
    /** The ScrollBar effective scroll step. */
    get effectiveScrollStep(): number;
    /** The ScrollBar back button. */
    get backButton(): Button;
    /** The ScrollBar forward button. */
    get forwardButton(): Button;
    /** The ScrollBar slider. */
    get slider(): Slider;
    /** Set ScrollBar orientation. */
    SetOrientation(orientation: number): void;
    /** Set ScrollBar range. */
    SetRange(range: number): void;
    /** 写入当前值。 */
    SetValue(value: number): void;
    /** Change ScrollBar value. */
    ChangeValue(delta: number): void;
    /** Set ScrollBar scroll step. */
    SetScrollStep(step: number): void;
    /** Set ScrollBar step factor. */
    SetStepFactor(factor: number): void;
    /** Step back on ScrollBar. */
    StepBack(): void;
    /** Step forward on ScrollBar. */
    StepForward(): void;
    /** Return ScrollBar orientation. */
    GetOrientation(): number;
    /** Return ScrollBar range. */
    GetRange(): number;
    /** 读取当前值。 */
    GetValue(): number;
    /** Return ScrollBar scroll step. */
    GetScrollStep(): number;
    /** Return ScrollBar step factor. */
    GetStepFactor(): number;
    /** Return ScrollBar effective scroll step. */
    GetEffectiveScrollStep(): number;
    /** Return ScrollBar back button. */
    GetBackButton(): Button;
    /** Return ScrollBar forward button. */
    GetForwardButton(): Button;
    /** Return ScrollBar slider. */
    GetSlider(): Slider;
    /** 创建使用默认参数的 ScrollBar。 */
    static new(): ScrollBar;
}
/** 以 ScrollBarInstance 访问 ScrollBar 的属性和实例方法。 */
export type ScrollBar = ScrollBarInstance;
/** 创建使用默认参数的 ScrollBar。 */
export declare function ScrollBar(): ScrollBar;
/**
 * Scroll view，继承自 UIElement。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ScrollViewInstance {
    private constructor();
    /** The ScrollView view position. */
    get viewPosition(): IntVector2;
    /** Set the ScrollView view position. */
    set viewPosition(value: IntVector2);
    /** The ScrollView content element. */
    get contentElement(): UIElement;
    /** Set the ScrollView content element. */
    set contentElement(value: UIElement);
    /** The ScrollView horizontal scroll bar. */
    get horizontalScrollBar(): ScrollBar;
    /** The ScrollView vertical scroll bar. */
    get verticalScrollBar(): ScrollBar;
    /** The ScrollView scroll panel. */
    get scrollPanel(): BorderImage;
    /** Whether scroll bars auto visible is enabled for ScrollView. */
    get scrollBarsAutoVisible(): boolean;
    /** Enable or disable scroll bars auto visible for ScrollView. */
    set scrollBarsAutoVisible(value: boolean);
    /** Whether horizontal scroll bar visible is enabled for ScrollView. */
    get horizontalScrollBarVisible(): boolean;
    /** Whether vertical scroll bar visible is enabled for ScrollView. */
    get verticalScrollBarVisible(): boolean;
    /** The ScrollView scroll step. */
    get scrollStep(): number;
    /** Set the ScrollView scroll step. */
    set scrollStep(value: number);
    /** The ScrollView page step. */
    get pageStep(): number;
    /** Set the ScrollView page step. */
    set pageStep(value: number);
    /** The ScrollView scroll deceleration. */
    get scrollDeceleration(): number;
    /** Set the ScrollView scroll deceleration. */
    set scrollDeceleration(value: number);
    /** The ScrollView scroll snap epsilon. */
    get scrollSnapEpsilon(): number;
    /** Set the ScrollView scroll snap epsilon. */
    set scrollSnapEpsilon(value: number);
    /** Set ScrollView content element. */
    SetContentElement(element: UIElement): void;
    /** Set ScrollView view position. */
    SetViewPosition(position: IntVector2): void;
    /** Set ScrollView scroll bars visible. */
    SetScrollBarsVisible(horizontal: boolean, vertical: boolean): void;
    /** Set ScrollView scroll bars auto visible. */
    SetScrollBarsAutoVisible(enable: boolean): void;
    /** Set ScrollView scroll step. */
    SetScrollStep(step: number): void;
    /** Set ScrollView page step. */
    SetPageStep(step: number): void;
    /** Set ScrollView scroll deceleration. */
    SetScrollDeceleration(deceleration: number): void;
    /** Set ScrollView scroll snap epsilon. */
    SetScrollSnapEpsilon(snap: number): void;
    /** Set ScrollView auto disable children. */
    SetAutoDisableChildren(disable: boolean): void;
    /** Set ScrollView auto disable threshold. */
    SetAutoDisableThreshold(amount: number): void;
    /** Return ScrollView view position. */
    GetViewPosition(): IntVector2;
    /** Return ScrollView content element. */
    GetContentElement(): UIElement;
    /** Return ScrollView horizontal scroll bar. */
    GetHorizontalScrollBar(): ScrollBar;
    /** Return ScrollView vertical scroll bar. */
    GetVerticalScrollBar(): ScrollBar;
    /** Return ScrollView scroll panel. */
    GetScrollPanel(): BorderImage;
    /** Return ScrollView scroll bars auto visible. */
    GetScrollBarsAutoVisible(): boolean;
    /** Return ScrollView scroll step. */
    GetScrollStep(): number;
    /** Return ScrollView page step. */
    GetPageStep(): number;
    /** Return ScrollView scroll deceleration. */
    GetScrollDeceleration(): number;
    /** Return ScrollView scroll snap epsilon. */
    GetScrollSnapEpsilon(): number;
    /** Return ScrollView auto disable children. */
    GetAutoDisableChildren(): boolean;
    /** Return ScrollView auto disable threshold. */
    GetAutoDisableThreshold(): number;
    /** 创建使用默认参数的 ScrollView。 */
    static new(): ScrollView;
    /** Set ScrollView view position XY. */
    SetViewPositionXY(x: number, y: number): void;
}
/** 以 ScrollViewInstance 访问 ScrollView 的属性和实例方法。 */
export type ScrollView = ScrollViewInstance;
/** 创建使用默认参数的 ScrollView。 */
export declare function ScrollView(): ScrollView;
/**
 * Slider，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SliderInstance {
    private constructor();
    /** The Slider orientation. */
    get orientation(): number;
    /** Set the Slider orientation. */
    set orientation(value: number);
    /** The Slider range. */
    get range(): number;
    /** Set the Slider range. */
    set range(value: number);
    /** 当前值。 */
    get value(): number;
    /** 设置当前值。 */
    set value(value: number);
    /** The Slider knob. */
    get knob(): BorderImage;
    /** The Slider repeat rate. */
    get repeatRate(): number;
    /** Set the Slider repeat rate. */
    set repeatRate(value: number);
    /** Set Slider orientation. */
    SetOrientation(orientation: number): void;
    /** Set Slider range. */
    SetRange(range: number): void;
    /** 写入当前值。 */
    SetValue(value: number): void;
    /** Change Slider value. */
    ChangeValue(delta: number): void;
    /** Set Slider repeat rate. */
    SetRepeatRate(rate: number): void;
    /** Return Slider orientation. */
    GetOrientation(): number;
    /** Return Slider range. */
    GetRange(): number;
    /** 读取当前值。 */
    GetValue(): number;
    /** Return Slider knob. */
    GetKnob(): BorderImage;
    /** Return Slider repeat rate. */
    GetRepeatRate(): number;
    /** 创建使用默认参数的 Slider。 */
    static new(): Slider;
}
/** 以 SliderInstance 访问 Slider 的属性和实例方法。 */
export type Slider = SliderInstance;
/** 创建使用默认参数的 Slider。 */
export declare function Slider(): Slider;
/**
 * Tool tip，继承自 UIElement。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ToolTipInstance {
    private constructor();
    /** The ToolTip delay. */
    get delay(): number;
    /** Set the ToolTip delay. */
    set delay(value: number);
    /** Set ToolTip delay. */
    SetDelay(delay: number): void;
    /** Return ToolTip delay. */
    GetDelay(): number;
    /** 创建使用默认参数的 ToolTip。 */
    static new(): ToolTip;
}
/** 以 ToolTipInstance 访问 ToolTip 的属性和实例方法。 */
export type ToolTip = ToolTipInstance;
/** 创建使用默认参数的 ToolTip。 */
export declare function ToolTip(): ToolTip;
/**
 * 支持选中状态的界面元素。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class UISelectableInstance {
    private constructor();
    /** The UISelectable selection color. */
    get selectionColor(): Color;
    /** Set the UISelectable selection color. */
    set selectionColor(value: Color);
    /** The UISelectable hover color. */
    get hoverColor(): Color;
    /** Set the UISelectable hover color. */
    set hoverColor(value: Color);
    /** Set UISelectable selection color. */
    SetSelectionColor(color: Color): void;
    /** Set UISelectable hover color. */
    SetHoverColor(color: Color): void;
    /** Return UISelectable selection color. */
    GetSelectionColor(): Color;
    /** Return UISelectable hover color. */
    GetHoverColor(): Color;
    /** 创建使用默认参数的 UISelectable。 */
    static new(): UISelectable;
}
/** 支持选中状态的界面元素。 */
export type UISelectable = UISelectableInstance;
/** 创建使用默认参数的 UISelectable。 */
export declare function UISelectable(): UISelectable;
/**
 * View3D，继承自 Window。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class View3DInstance {
    private constructor();
    /** The View3D format. */
    get format(): number;
    /** Set the View3D format. */
    set format(value: number);
    /** Whether auto update is enabled for View3D. */
    get autoUpdate(): boolean;
    /** Enable or disable auto update for View3D. */
    set autoUpdate(value: boolean);
    /** Set View3D view. */
    SetView(scene: Scene, camera: Camera, ...options: [ownScene?: boolean]): void;
    /** Set View3D format. */
    SetFormat(format: number): void;
    /** Set View3D auto update. */
    SetAutoUpdate(enable: boolean): void;
    /** Queue View3D update. */
    QueueUpdate(): void;
    /** Return View3D format. */
    GetFormat(): number;
    /** Return View3D auto update. */
    GetAutoUpdate(): boolean;
    /** 返回当前对象所属的场景。 */
    GetScene(): Scene;
    /** Return View3D camera node. */
    GetCameraNode(): Node;
    /** Return View3D render texture. */
    GetRenderTexture(): Texture2D;
    /** Return View3D depth texture. */
    GetDepthTexture(): Texture2D;
    /** 按索引读取渲染视口，首个视口的索引为 0。 */
    GetViewport(): Viewport;
    /** 创建使用默认参数的 View3D。 */
    static new(): View3D;
}
/** 以 View3DInstance 访问 View3D 的属性和实例方法。 */
export type View3D = View3DInstance;
/** 创建使用默认参数的 View3D。 */
export declare function View3D(): View3D;
/**
 * Window，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class WindowInstance {
    private constructor();
    /** 是否允许移动。 */
    get movable(): boolean;
    /** Enable or disable movable for Window. */
    set movable(value: boolean);
    /** 是否允许调整窗口大小。 */
    get resizable(): boolean;
    /** Enable or disable resizable for Window. */
    set resizable(value: boolean);
    /** Whether fixed width resizing is enabled for Window. */
    get fixedWidthResizing(): boolean;
    /** Enable or disable fixed width resizing for Window. */
    set fixedWidthResizing(value: boolean);
    /** Whether fixed height resizing is enabled for Window. */
    get fixedHeightResizing(): boolean;
    /** Enable or disable fixed height resizing for Window. */
    set fixedHeightResizing(value: boolean);
    /** The Window resize border. */
    get resizeBorder(): IntRect;
    /** Set the Window resize border. */
    set resizeBorder(value: IntRect);
    /** 是否处于模态状态。 */
    get modal(): boolean;
    /** Enable or disable modal for Window. */
    set modal(value: boolean);
    /** The Window modal shade color. */
    get modalShadeColor(): Color;
    /** Set the Window modal shade color. */
    set modalShadeColor(value: Color);
    /** The Window modal frame color. */
    get modalFrameColor(): Color;
    /** Set the Window modal frame color. */
    set modalFrameColor(value: Color);
    /** The Window modal frame size. */
    get modalFrameSize(): IntVector2;
    /** Set the Window modal frame size. */
    set modalFrameSize(value: IntVector2);
    /** Whether modal auto dismiss is enabled for Window. */
    get modalAutoDismiss(): boolean;
    /** Enable or disable modal auto dismiss for Window. */
    set modalAutoDismiss(value: boolean);
    /** Set Window movable. */
    SetMovable(enable: boolean): void;
    /** Set Window resizable. */
    SetResizable(enable: boolean): void;
    /** Set Window fixed width resizing. */
    SetFixedWidthResizing(enable: boolean): void;
    /** Set Window fixed height resizing. */
    SetFixedHeightResizing(enable: boolean): void;
    /** Set Window resize border. */
    SetResizeBorder(rect: IntRect): void;
    /** Set Window modal. */
    SetModal(modal: boolean): void;
    /** Set Window modal shade color. */
    SetModalShadeColor(color: Color): void;
    /** Set Window modal frame color. */
    SetModalFrameColor(color: Color): void;
    /** Set Window modal frame size. */
    SetModalFrameSize(size: IntVector2): void;
    /** Set Window modal auto dismiss. */
    SetModalAutoDismiss(enable: boolean): void;
    /** 判断是否允许移动。 */
    IsMovable(): boolean;
    /** 判断是否允许调整窗口大小。 */
    IsResizable(): boolean;
    /** Return Window fixed width resizing. */
    GetFixedWidthResizing(): boolean;
    /** Return Window fixed height resizing. */
    GetFixedHeightResizing(): boolean;
    /** Return Window resize border. */
    GetResizeBorder(): IntRect;
    /** 判断是否处于模态状态。 */
    IsModal(): boolean;
    /** Return Window modal shade color. */
    GetModalShadeColor(): Color;
    /** Return Window modal frame color. */
    GetModalFrameColor(): Color;
    /** Return Window modal frame size. */
    GetModalFrameSize(): IntVector2;
    /** Return Window modal auto dismiss. */
    GetModalAutoDismiss(): boolean;
    /** 创建使用默认参数的 Window。 */
    static new(): Window;
}
/** 以 WindowInstance 访问 Window 的属性和实例方法。 */
export type Window = WindowInstance;
/** 创建使用默认参数的 Window。 */
export declare function Window(): Window;
/** Return UI. */
export declare function GetUI(): UI;
/**
 * Hierarchy container，继承自 UIElement。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class HierarchyContainerInstance {
    private constructor();
}
/** 以 HierarchyContainerInstance 访问 HierarchyContainer 的属性和实例方法。 */
export type HierarchyContainer = HierarchyContainerInstance;
/** 按控件类型名确定子控件的返回类型。 */
interface ChildTypes {
    /** 以类型名 BorderImage 查询时返回的子控件类型。 */
    readonly BorderImage: BorderImage;
    /** 以类型名 Button 查询时返回的子控件类型。 */
    readonly Button: Button;
    /** 以类型名 CheckBox 查询时返回的子控件类型。 */
    readonly CheckBox: CheckBox;
    /** 以类型名 Cursor 查询时返回的子控件类型。 */
    readonly Cursor: Cursor;
    /** 以类型名 DropDownList 查询时返回的子控件类型。 */
    readonly DropDownList: DropDownList;
    /** 以类型名 HierarchyContainer 查询时返回的子控件类型。 */
    readonly HierarchyContainer: HierarchyContainer;
    /** 以类型名 LineEdit 查询时返回的子控件类型。 */
    readonly LineEdit: LineEdit;
    /** 以类型名 ListView 查询时返回的子控件类型。 */
    readonly ListView: ListView;
    /** 以类型名 Menu 查询时返回的子控件类型。 */
    readonly Menu: Menu;
    /** 以类型名 ProgressBar 查询时返回的子控件类型。 */
    readonly ProgressBar: ProgressBar;
    /** 以类型名 ScrollBar 查询时返回的子控件类型。 */
    readonly ScrollBar: ScrollBar;
    /** 以类型名 ScrollView 查询时返回的子控件类型。 */
    readonly ScrollView: ScrollView;
    /** 以类型名 Slider 查询时返回的子控件类型。 */
    readonly Slider: Slider;
    /** 以类型名 Sprite 查询时返回的子控件类型。 */
    readonly Sprite: Sprite;
    /** 以类型名 Text 查询时返回的子控件类型。 */
    readonly Text: Text;
    /** 以类型名 ToolTip 查询时返回的子控件类型。 */
    readonly ToolTip: ToolTip;
    /** 以类型名 UIElement 查询时返回的子控件类型。 */
    readonly UIElement: UIElement;
    /** 以类型名 UISelectable 查询时返回的子控件类型。 */
    readonly UISelectable: UISelectable;
    /** 以类型名 View3D 查询时返回的子控件类型。 */
    readonly View3D: View3D;
    /** 以类型名 Window 查询时返回的子控件类型。 */
    readonly Window: Window;
}
/**
 * Create UI child.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function CreateUIChild<K extends keyof ChildTypes>(value: UIElement, type: K, ...options: [name?: string, index?: number]): ChildTypes[K];
export {};
