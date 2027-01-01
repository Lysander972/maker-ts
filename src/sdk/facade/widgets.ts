import * as ApiScene from './scene.js'
import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'
import {
  NodeInstance,
  SceneInstance,
  SpriteInstance,
  TextInstance,
  UIElementInstance,
  type Camera,
  type Node,
  type Scene,
  type Sprite,
  type Text,
  type UIElement,
} from './scene.js'
import {
  ColorInstance,
  IntRectInstance,
  IntVector2Instance,
  Vector2Instance,
  type Color,
  type IntRect,
  type IntVector2,
  type Vector2,
} from './math.js'
import {
  Texture2DInstance,
  TextureInstance,
  type Image,
  type Serializer,
  type Texture,
  type Texture2D,
  type File,
  type XMLFile,
} from './resources.js'
import { ViewportInstance, type Viewport } from './rendering.js'

/**
 * 管理引擎控件树、输入焦点和光标。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class UIInstance {
  /** @internal */
  public readonly native: Raw.UI
  private constructor(value: Raw.UI) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.UI): UIInstance {
    return new UIInstance(value)
  }
  /** The UI root. */
  public get root(): UIElement {
    return UIElementInstance.wrap(this.native.root)
  }
  /** The UI root modal element. */
  public get rootModalElement(): UIElement {
    return UIElementInstance.wrap(this.native.rootModalElement)
  }
  /** The UI cursor. */
  public get cursor(): Cursor {
    return CursorInstance.wrap(this.native.cursor)
  }
  /** Set the UI cursor. */
  public set cursor(value: Cursor) {
    this.native.cursor = value.native
  }
  /** The UI cursor position. */
  public get cursorPosition(): IntVector2 {
    return IntVector2Instance.wrap(this.native.cursorPosition)
  }
  /** The UI focus element. */
  public get focusElement(): UIElement {
    return UIElementInstance.wrap(this.native.focusElement)
  }
  /** The UI front element. */
  public get frontElement(): UIElement {
    return UIElementInstance.wrap(this.native.frontElement)
  }
  /** The UI clipboard text. */
  public get clipboardText(): string {
    return this.native.clipboardText
  }
  /** Set the UI clipboard text. */
  public set clipboardText(value: string) {
    this.native.clipboardText = value
  }
  /** The UI double click interval. */
  public get doubleClickInterval(): number {
    return this.native.doubleClickInterval
  }
  /** Set the UI double click interval. */
  public set doubleClickInterval(value: number) {
    this.native.doubleClickInterval = value
  }
  /** The UI drag begin interval. */
  public get dragBeginInterval(): number {
    return this.native.dragBeginInterval
  }
  /** Set the UI drag begin interval. */
  public set dragBeginInterval(value: number) {
    this.native.dragBeginInterval = value
  }
  /** The UI drag begin distance. */
  public get dragBeginDistance(): number {
    return this.native.dragBeginDistance
  }
  /** Set the UI drag begin distance. */
  public set dragBeginDistance(value: number) {
    this.native.dragBeginDistance = value
  }
  /** The UI default tool tip delay. */
  public get defaultToolTipDelay(): number {
    return this.native.defaultToolTipDelay
  }
  /** Set the UI default tool tip delay. */
  public set defaultToolTipDelay(value: number) {
    this.native.defaultToolTipDelay = value
  }
  /** The UI maximum font texture size. */
  public get maxFontTextureSize(): number {
    return this.native.maxFontTextureSize
  }
  /** Set the UI maximum font texture size. */
  public set maxFontTextureSize(value: number) {
    this.native.maxFontTextureSize = value
  }
  /** Whether non focused mouse wheel is enabled for UI. */
  public get nonFocusedMouseWheel(): boolean {
    return this.native.nonFocusedMouseWheel
  }
  /** Enable or disable non focused mouse wheel for UI. */
  public set nonFocusedMouseWheel(value: boolean) {
    this.native.nonFocusedMouseWheel = value
  }
  /** Whether use system clipboard is enabled for UI. */
  public get useSystemClipboard(): boolean {
    return this.native.useSystemClipboard
  }
  /** Enable or disable use system clipboard for UI. */
  public set useSystemClipboard(value: boolean) {
    this.native.useSystemClipboard = value
  }
  /** Whether use screen keyboard is enabled for UI. */
  public get useScreenKeyboard(): boolean {
    return this.native.useScreenKeyboard
  }
  /** Enable or disable use screen keyboard for UI. */
  public set useScreenKeyboard(value: boolean) {
    this.native.useScreenKeyboard = value
  }
  /** Whether use mutable glyphs is enabled for UI. */
  public get useMutableGlyphs(): boolean {
    return this.native.useMutableGlyphs
  }
  /** Enable or disable use mutable glyphs for UI. */
  public set useMutableGlyphs(value: boolean) {
    this.native.useMutableGlyphs = value
  }
  /** Whether force auto hint is enabled for UI. */
  public get forceAutoHint(): boolean {
    return this.native.forceAutoHint
  }
  /** Enable or disable force auto hint for UI. */
  public set forceAutoHint(value: boolean) {
    this.native.forceAutoHint = value
  }
  /** The UI font hint level. */
  public get fontHintLevel(): number {
    return this.native.fontHintLevel
  }
  /** Set the UI font hint level. */
  public set fontHintLevel(value: number) {
    this.native.fontHintLevel = value
  }
  /** The UI font subpixel threshold. */
  public get fontSubpixelThreshold(): number {
    return this.native.fontSubpixelThreshold
  }
  /** Set the UI font subpixel threshold. */
  public set fontSubpixelThreshold(value: number) {
    this.native.fontSubpixelThreshold = value
  }
  /** The UI font oversampling. */
  public get fontOversampling(): number {
    return this.native.fontOversampling
  }
  /** Set the UI font oversampling. */
  public set fontOversampling(value: number) {
    this.native.fontOversampling = value
  }
  /** Whether modal element is enabled for UI. */
  public get modalElement(): boolean {
    return this.native.modalElement
  }
  /** 缩放系数。 */
  public get scale(): Vector2 {
    return Vector2Instance.wrap(this.native.scale)
  }
  /** 设置缩放系数。 */
  public set scale(value: Vector2) {
    this.native.scale = value.native
  }
  /** The UI custom size. */
  public get customSize(): IntVector2 {
    return IntVector2Instance.wrap(this.native.customSize)
  }
  /** Set the UI custom size. */
  public set customSize(value: IntVector2) {
    this.native.customSize = value.native
  }
  /** Set UI cursor. */
  public SetCursor(cursor: Cursor): void {
    const [result] = this.native.SetCursor(cursor.native)
    checkSdkReturn(result, 'UI:SetCursor .emmylua/UI.d.lua:42 #1', {
      kind: 'nil',
    })
  }
  /** Set UI focus element. */
  public SetFocusElement(element: UIElement, ...options: [byKey?: boolean]): void {
    const [result] = this.native.SetFocusElement(element.native, ...options)
    checkSdkReturn(result, 'UI:SetFocusElement .emmylua/UI.d.lua:47 #1', { kind: 'nil' })
  }
  /** Set UI modal element. */
  public SetModalElement(modalElement: UIElement, enable: boolean): boolean {
    return checkSdkReturn(
      this.native.SetModalElement(modalElement.native, enable),
      'UI:SetModalElement .emmylua/UI.d.lua:52 #1',
      { kind: 'boolean' },
    )
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'UI:Clear .emmylua/UI.d.lua:55 #1', { kind: 'nil' })
  }
  /** Debug draw on UI using element. */
  public DebugDraw(element: UIElement): void {
    const [result] = this.native.DebugDraw(element.native)
    checkSdkReturn(result, 'UI:DebugDraw .emmylua/UI.d.lua:59 #1', {
      kind: 'nil',
    })
  }
  /** Save UI layout. */
  public SaveLayout(dest: Serializer, element: UIElement): boolean {
    return checkSdkReturn(
      this.native.SaveLayout(dest.native, element.native),
      'UI:SaveLayout .emmylua/UI.d.lua:79 #1',
      { kind: 'boolean' },
    )
  }
  /** Set UI clipboard text. */
  public SetClipboardText(text: string): void {
    const [result] = this.native.SetClipboardText(text)
    checkSdkReturn(result, 'UI:SetClipboardText .emmylua/UI.d.lua:83 #1', { kind: 'nil' })
  }
  /** Set UI double click interval. */
  public SetDoubleClickInterval(interval: number): void {
    const [result] = this.native.SetDoubleClickInterval(interval)
    checkSdkReturn(result, 'UI:SetDoubleClickInterval .emmylua/UI.d.lua:87 #1', { kind: 'nil' })
  }
  /** Set UI maximum double click distance. */
  public SetMaxDoubleClickDistance(pixels: number): void {
    const [result] = this.native.SetMaxDoubleClickDistance(pixels)
    checkSdkReturn(result, 'UI:SetMaxDoubleClickDistance .emmylua/UI.d.lua:91 #1', { kind: 'nil' })
  }
  /** Set UI drag begin interval. */
  public SetDragBeginInterval(interval: number): void {
    const [result] = this.native.SetDragBeginInterval(interval)
    checkSdkReturn(result, 'UI:SetDragBeginInterval .emmylua/UI.d.lua:95 #1', { kind: 'nil' })
  }
  /** Set UI drag begin distance. */
  public SetDragBeginDistance(pixels: number): void {
    const [result] = this.native.SetDragBeginDistance(pixels)
    checkSdkReturn(result, 'UI:SetDragBeginDistance .emmylua/UI.d.lua:99 #1', { kind: 'nil' })
  }
  /** Set UI default tool tip delay. */
  public SetDefaultToolTipDelay(delay: number): void {
    const [result] = this.native.SetDefaultToolTipDelay(delay)
    checkSdkReturn(result, 'UI:SetDefaultToolTipDelay .emmylua/UI.d.lua:103 #1', { kind: 'nil' })
  }
  /** Set UI maximum font texture size. */
  public SetMaxFontTextureSize(size: number): void {
    const [result] = this.native.SetMaxFontTextureSize(size)
    checkSdkReturn(result, 'UI:SetMaxFontTextureSize .emmylua/UI.d.lua:107 #1', { kind: 'nil' })
  }
  /** Set UI non focused mouse wheel. */
  public SetNonFocusedMouseWheel(nonFocusedMouseWheel: boolean): void {
    const [result] = this.native.SetNonFocusedMouseWheel(nonFocusedMouseWheel)
    checkSdkReturn(result, 'UI:SetNonFocusedMouseWheel .emmylua/UI.d.lua:111 #1', { kind: 'nil' })
  }
  /** Set UI use system clipboard. */
  public SetUseSystemClipboard(enable: boolean): void {
    const [result] = this.native.SetUseSystemClipboard(enable)
    checkSdkReturn(result, 'UI:SetUseSystemClipboard .emmylua/UI.d.lua:115 #1', { kind: 'nil' })
  }
  /** Set UI use screen keyboard. */
  public SetUseScreenKeyboard(enable: boolean): void {
    const [result] = this.native.SetUseScreenKeyboard(enable)
    checkSdkReturn(result, 'UI:SetUseScreenKeyboard .emmylua/UI.d.lua:119 #1', { kind: 'nil' })
  }
  /** Set UI use mutable glyphs. */
  public SetUseMutableGlyphs(enable: boolean): void {
    const [result] = this.native.SetUseMutableGlyphs(enable)
    checkSdkReturn(result, 'UI:SetUseMutableGlyphs .emmylua/UI.d.lua:123 #1', { kind: 'nil' })
  }
  /** Set UI force auto hint. */
  public SetForceAutoHint(enable: boolean): void {
    const [result] = this.native.SetForceAutoHint(enable)
    checkSdkReturn(result, 'UI:SetForceAutoHint .emmylua/UI.d.lua:127 #1', { kind: 'nil' })
  }
  /** Set UI font hint level. */
  public SetFontHintLevel(level: number): void {
    const [result] = this.native.SetFontHintLevel(level)
    checkSdkReturn(result, 'UI:SetFontHintLevel .emmylua/UI.d.lua:131 #1', { kind: 'nil' })
  }
  /** Set UI font subpixel threshold. */
  public SetFontSubpixelThreshold(threshold: number): void {
    const [result] = this.native.SetFontSubpixelThreshold(threshold)
    checkSdkReturn(result, 'UI:SetFontSubpixelThreshold .emmylua/UI.d.lua:135 #1', { kind: 'nil' })
  }
  /** Set UI font oversampling. */
  public SetFontOversampling(limit: number): void {
    const [result] = this.native.SetFontOversampling(limit)
    checkSdkReturn(result, 'UI:SetFontOversampling .emmylua/UI.d.lua:139 #1', { kind: 'nil' })
  }
  /** 设置当前对象的缩放系数。 */
  public SetScale(scale: Vector2): void {
    const [result] = this.native.SetScale(scale.native)
    checkSdkReturn(result, 'UI:SetScale .emmylua/UI.d.lua:143 #1', {
      kind: 'nil',
    })
  }
  /** Set UI width. */
  public SetWidth(width: number): void {
    const [result] = this.native.SetWidth(width)
    checkSdkReturn(result, 'UI:SetWidth .emmylua/UI.d.lua:147 #1', {
      kind: 'nil',
    })
  }
  /** Set UI height. */
  public SetHeight(height: number): void {
    const [result] = this.native.SetHeight(height)
    checkSdkReturn(result, 'UI:SetHeight .emmylua/UI.d.lua:151 #1', {
      kind: 'nil',
    })
  }
  /** Set UI custom size. */
  public SetCustomSize(size: IntVector2): void {
    const [result] = this.native.SetCustomSize(size.native)
    checkSdkReturn(result, 'UI:SetCustomSize .emmylua/UI.d.lua:155 #1', { kind: 'nil' })
  }
  /** 获取层级的根对象。 */
  public GetRoot(): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(this.native.GetRoot(), 'UI:GetRoot .emmylua/UI.d.lua:163 #1', {
        kind: 'UIElement',
        classes: [
          'UIElement',
          'BorderImage',
          'Button',
          'CheckBox',
          'Cursor',
          'DropDownList',
          'LineEdit',
          'HierarchyContainer',
          'ListView',
          'Menu',
          'ProgressBar',
          'ScrollBar',
          'ScrollView',
          'Slider',
          'Sprite',
          'Text',
          'ToolTip',
          'UISelectable',
          'View3D',
          'Window',
        ],
      }),
    )
  }
  /** Return UI root modal element. */
  public GetRootModalElement(): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(
        this.native.GetRootModalElement(),
        'UI:GetRootModalElement .emmylua/UI.d.lua:166 #1',
        {
          kind: 'UIElement',
          classes: [
            'UIElement',
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'ScrollView',
            'Slider',
            'Sprite',
            'Text',
            'ToolTip',
            'UISelectable',
            'View3D',
            'Window',
          ],
        },
      ),
    )
  }
  /** Return UI cursor. */
  public GetCursor(): Cursor {
    return CursorInstance.wrap(
      checkSdkReturn(this.native.GetCursor(), 'UI:GetCursor .emmylua/UI.d.lua:169 #1', {
        kind: 'Cursor',
        classes: ['Cursor'],
      }),
    )
  }
  /** Return UI cursor position. */
  public GetCursorPosition(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetCursorPosition(),
        'UI:GetCursorPosition .emmylua/UI.d.lua:172 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return UI element at. */
  public GetElementAt(position: IntVector2, ...options: [enabledOnly?: boolean]): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(
        this.native.GetElementAt(position.native, ...options),
        'UI:GetElementAt .emmylua/UI.d.lua:177 #1',
        {
          kind: 'UIElement',
          classes: [
            'UIElement',
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'ScrollView',
            'Slider',
            'Sprite',
            'Text',
            'ToolTip',
            'UISelectable',
            'View3D',
            'Window',
          ],
        },
      ),
    )
  }
  /** Return UI focus element. */
  public GetFocusElement(): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(this.native.GetFocusElement(), 'UI:GetFocusElement .emmylua/UI.d.lua:186 #1', {
        kind: 'UIElement',
        classes: [
          'UIElement',
          'BorderImage',
          'Button',
          'CheckBox',
          'Cursor',
          'DropDownList',
          'LineEdit',
          'HierarchyContainer',
          'ListView',
          'Menu',
          'ProgressBar',
          'ScrollBar',
          'ScrollView',
          'Slider',
          'Sprite',
          'Text',
          'ToolTip',
          'UISelectable',
          'View3D',
          'Window',
        ],
      }),
    )
  }
  /** Return UI front element. */
  public GetFrontElement(): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(this.native.GetFrontElement(), 'UI:GetFrontElement .emmylua/UI.d.lua:189 #1', {
        kind: 'UIElement',
        classes: [
          'UIElement',
          'BorderImage',
          'Button',
          'CheckBox',
          'Cursor',
          'DropDownList',
          'LineEdit',
          'HierarchyContainer',
          'ListView',
          'Menu',
          'ProgressBar',
          'ScrollBar',
          'ScrollView',
          'Slider',
          'Sprite',
          'Text',
          'ToolTip',
          'UISelectable',
          'View3D',
          'Window',
        ],
      }),
    )
  }
  /** Return UI drag element. */
  public GetDragElement(index: number): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(
        this.native.GetDragElement(index),
        'UI:GetDragElement .emmylua/UI.d.lua:193 #1',
        {
          kind: 'UIElement',
          classes: [
            'UIElement',
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'ScrollView',
            'Slider',
            'Sprite',
            'Text',
            'ToolTip',
            'UISelectable',
            'View3D',
            'Window',
          ],
        },
      ),
    )
  }
  /** Return UI clipboard text. */
  public GetClipboardText(): string {
    return checkSdkReturn(
      this.native.GetClipboardText(),
      'UI:GetClipboardText .emmylua/UI.d.lua:196 #1',
      { kind: 'string' },
    )
  }
  /** Return UI double click interval. */
  public GetDoubleClickInterval(): number {
    return checkSdkReturn(
      this.native.GetDoubleClickInterval(),
      'UI:GetDoubleClickInterval .emmylua/UI.d.lua:199 #1',
      { kind: 'number' },
    )
  }
  /** Return UI maximum double click distance. */
  public GetMaxDoubleClickDistance(): number {
    return checkSdkReturn(
      this.native.GetMaxDoubleClickDistance(),
      'UI:GetMaxDoubleClickDistance .emmylua/UI.d.lua:202 #1',
      { kind: 'number' },
    )
  }
  /** Return UI drag begin interval. */
  public GetDragBeginInterval(): number {
    return checkSdkReturn(
      this.native.GetDragBeginInterval(),
      'UI:GetDragBeginInterval .emmylua/UI.d.lua:205 #1',
      { kind: 'number' },
    )
  }
  /** Return UI drag begin distance. */
  public GetDragBeginDistance(): number {
    return checkSdkReturn(
      this.native.GetDragBeginDistance(),
      'UI:GetDragBeginDistance .emmylua/UI.d.lua:208 #1',
      { kind: 'integer' },
    )
  }
  /** Return UI default tool tip delay. */
  public GetDefaultToolTipDelay(): number {
    return checkSdkReturn(
      this.native.GetDefaultToolTipDelay(),
      'UI:GetDefaultToolTipDelay .emmylua/UI.d.lua:211 #1',
      { kind: 'number' },
    )
  }
  /** Return UI maximum font texture size. */
  public GetMaxFontTextureSize(): number {
    return checkSdkReturn(
      this.native.GetMaxFontTextureSize(),
      'UI:GetMaxFontTextureSize .emmylua/UI.d.lua:214 #1',
      { kind: 'integer' },
    )
  }
  /** Check whether UI is non focused mouse wheel. */
  public IsNonFocusedMouseWheel(): boolean {
    return checkSdkReturn(
      this.native.IsNonFocusedMouseWheel(),
      'UI:IsNonFocusedMouseWheel .emmylua/UI.d.lua:217 #1',
      { kind: 'boolean' },
    )
  }
  /** Return UI use system clipboard. */
  public GetUseSystemClipboard(): boolean {
    return checkSdkReturn(
      this.native.GetUseSystemClipboard(),
      'UI:GetUseSystemClipboard .emmylua/UI.d.lua:220 #1',
      { kind: 'boolean' },
    )
  }
  /** Return UI use screen keyboard. */
  public GetUseScreenKeyboard(): boolean {
    return checkSdkReturn(
      this.native.GetUseScreenKeyboard(),
      'UI:GetUseScreenKeyboard .emmylua/UI.d.lua:223 #1',
      { kind: 'boolean' },
    )
  }
  /** Return UI use mutable glyphs. */
  public GetUseMutableGlyphs(): boolean {
    return checkSdkReturn(
      this.native.GetUseMutableGlyphs(),
      'UI:GetUseMutableGlyphs .emmylua/UI.d.lua:226 #1',
      { kind: 'boolean' },
    )
  }
  /** Return UI force auto hint. */
  public GetForceAutoHint(): boolean {
    return checkSdkReturn(
      this.native.GetForceAutoHint(),
      'UI:GetForceAutoHint .emmylua/UI.d.lua:229 #1',
      { kind: 'boolean' },
    )
  }
  /** Return UI font hint level. */
  public GetFontHintLevel(): number {
    return checkSdkReturn(
      this.native.GetFontHintLevel(),
      'UI:GetFontHintLevel .emmylua/UI.d.lua:232 #1',
      { kind: 'integer' },
    )
  }
  /** Return UI font subpixel threshold. */
  public GetFontSubpixelThreshold(): number {
    return checkSdkReturn(
      this.native.GetFontSubpixelThreshold(),
      'UI:GetFontSubpixelThreshold .emmylua/UI.d.lua:235 #1',
      { kind: 'number' },
    )
  }
  /** Return UI font oversampling. */
  public GetFontOversampling(): number {
    return checkSdkReturn(
      this.native.GetFontOversampling(),
      'UI:GetFontOversampling .emmylua/UI.d.lua:238 #1',
      { kind: 'integer' },
    )
  }
  /** Check for modal element on UI. */
  public HasModalElement(): boolean {
    return checkSdkReturn(
      this.native.HasModalElement(),
      'UI:HasModalElement .emmylua/UI.d.lua:241 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether UI is dragging. */
  public IsDragging(): boolean {
    return checkSdkReturn(this.native.IsDragging(), 'UI:IsDragging .emmylua/UI.d.lua:244 #1', {
      kind: 'boolean',
    })
  }
  /** 返回当前对象的缩放系数。 */
  public GetScale(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.GetScale(), 'UI:GetScale .emmylua/UI.d.lua:247 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  /** Return UI custom size. */
  public GetCustomSize(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(this.native.GetCustomSize(), 'UI:GetCustomSize .emmylua/UI.d.lua:250 #1', {
        kind: 'IntVector2',
        classes: ['IntVector2'],
      }),
    )
  }
  /** Load UI layout. */
  public LoadLayout(...args: [source: File]): UIElement
  /** Load UI layout. */
  public LoadLayout(...args: [source: File, styleFile: XMLFile]): UIElement
  public LoadLayout(source: File, ...options: [] | [styleFile: XMLFile]): UIElement {
    switch (options.length) {
      case 0: {
        return UIElementInstance.wrap(
          checkSdkReturn(
            this.native.LoadLayout(source.native),
            'UI:LoadLayout .emmylua/UI.d.lua:64 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        )
      }
      case 1: {
        const [styleFile] = options
        return UIElementInstance.wrap(
          checkSdkReturn(
            this.native.LoadLayout(source.native, styleFile.native),
            'UI:LoadLayout .emmylua/UI.d.lua:64 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        )
      }
    }
  }

  /** Load UI layout by file name. */
  public LoadLayoutByFileName(...args: [fileName: string]): UIElement
  /** Load UI layout by file name. */
  public LoadLayoutByFileName(...args: [fileName: string, styleFile: XMLFile]): UIElement
  public LoadLayoutByFileName(fileName: string, ...options: [] | [styleFile: XMLFile]): UIElement {
    switch (options.length) {
      case 0: {
        return UIElementInstance.wrap(
          checkSdkReturn(
            this.native.LoadLayout(fileName),
            'UI:LoadLayout .emmylua/UI.d.lua:69 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        )
      }
      case 1: {
        const [styleFile] = options
        return UIElementInstance.wrap(
          checkSdkReturn(
            this.native.LoadLayout(fileName, styleFile.native),
            'UI:LoadLayout .emmylua/UI.d.lua:69 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        )
      }
    }
  }

  /** Load UI layout by XML file. */
  public LoadLayoutByXMLFile(...args: [file: XMLFile]): UIElement
  /** Load UI layout by XML file. */
  public LoadLayoutByXMLFile(...args: [file: XMLFile, styleFile: XMLFile]): UIElement
  public LoadLayoutByXMLFile(file: XMLFile, ...options: [] | [styleFile: XMLFile]): UIElement {
    switch (options.length) {
      case 0: {
        return UIElementInstance.wrap(
          checkSdkReturn(
            this.native.LoadLayout(file.native),
            'UI:LoadLayout .emmylua/UI.d.lua:74 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        )
      }
      case 1: {
        const [styleFile] = options
        return UIElementInstance.wrap(
          checkSdkReturn(
            this.native.LoadLayout(file.native, styleFile.native),
            'UI:LoadLayout .emmylua/UI.d.lua:74 #1',
            {
              kind: 'UIElement',
              classes: [
                'UIElement',
                'BorderImage',
                'Button',
                'CheckBox',
                'Cursor',
                'DropDownList',
                'LineEdit',
                'HierarchyContainer',
                'ListView',
                'Menu',
                'ProgressBar',
                'ScrollBar',
                'ScrollView',
                'Slider',
                'Sprite',
                'Text',
                'ToolTip',
                'UISelectable',
                'View3D',
                'Window',
              ],
            },
          ),
        )
      }
    }
  }

  /** Set UI custom size by width. */
  public SetCustomSizeByWidth(width: number, height: number): void {
    const [result] = this.native.SetCustomSize(width, height)
    checkSdkReturn(result, 'UI:SetCustomSize .emmylua/UI.d.lua:160 #1', { kind: 'nil' })
  }
  /** Return UI element at XY. */
  public GetElementAtXY(
    x: number,
    y: number,
    ...options: [enabledOnly?: boolean]
  ): ApiScene.UIElementInstance {
    return ApiScene.UIElementInstance.wrap(
      checkSdkReturn(
        this.native.GetElementAt(x, y, ...options),
        'UI:GetElementAt .emmylua/UI.d.lua:183 #1',
        {
          kind: 'UIElement',
          classes: [
            'UIElement',
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'ScrollView',
            'Slider',
            'Sprite',
            'Text',
            'ToolTip',
            'UISelectable',
            'View3D',
            'Window',
          ],
        },
      ),
    )
  }
}
/** 管理引擎控件树、输入焦点和光标。 */
export type UI = UIInstance
/** 管理引擎控件树、输入焦点和光标。 */
export const ui: UI = UIInstance.wrap(Raw.ui)

/**
 * Border image，继承自 UIElement。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BorderImageInstance {
  /** @internal */
  public readonly native: Raw.BorderImage
  private constructor(value: Raw.BorderImage) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.BorderImage): BorderImageInstance {
    return new BorderImageInstance(value)
  }
  /** The BorderImage texture. */
  public get texture(): Texture {
    return TextureInstance.wrap(this.native.texture)
  }
  /** Set the BorderImage texture. */
  public set texture(value: Texture) {
    this.native.texture = value.native
  }
  /** The BorderImage image rect. */
  public get imageRect(): IntRect {
    return IntRectInstance.wrap(this.native.imageRect)
  }
  /** Set the BorderImage image rect. */
  public set imageRect(value: IntRect) {
    this.native.imageRect = value.native
  }
  /** The BorderImage border. */
  public get border(): IntRect {
    return IntRectInstance.wrap(this.native.border)
  }
  /** Set the BorderImage border. */
  public set border(value: IntRect) {
    this.native.border = value.native
  }
  /** The BorderImage image border. */
  public get imageBorder(): IntRect {
    return IntRectInstance.wrap(this.native.imageBorder)
  }
  /** Set the BorderImage image border. */
  public set imageBorder(value: IntRect) {
    this.native.imageBorder = value.native
  }
  /** The BorderImage hover offset. */
  public get hoverOffset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.hoverOffset)
  }
  /** Set the BorderImage hover offset. */
  public set hoverOffset(value: IntVector2) {
    this.native.hoverOffset = value.native
  }
  /** The BorderImage blend mode. */
  public get blendMode(): number {
    return this.native.blendMode
  }
  /** Set the BorderImage blend mode. */
  public set blendMode(value: number) {
    this.native.blendMode = value
  }
  /** Whether tiled is enabled for BorderImage. */
  public get tiled(): boolean {
    return this.native.tiled
  }
  /** Enable or disable tiled for BorderImage. */
  public set tiled(value: boolean) {
    this.native.tiled = value
  }
  /** 绑定绘制所用的纹理资源。 */
  public SetTexture(texture: Texture): void {
    const [result] = this.native.SetTexture(texture.native)
    checkSdkReturn(result, 'BorderImage:SetTexture .emmylua/BorderImage.d.lua:21 #1', {
      kind: 'nil',
    })
  }
  /** Set BorderImage image rect. */
  public SetImageRect(rect: IntRect): void {
    const [result] = this.native.SetImageRect(rect.native)
    checkSdkReturn(result, 'BorderImage:SetImageRect .emmylua/BorderImage.d.lua:25 #1', {
      kind: 'nil',
    })
  }
  /** Set BorderImage full image rect. */
  public SetFullImageRect(): void {
    const [result] = this.native.SetFullImageRect()
    checkSdkReturn(result, 'BorderImage:SetFullImageRect .emmylua/BorderImage.d.lua:28 #1', {
      kind: 'nil',
    })
  }
  /** Set BorderImage border. */
  public SetBorder(rect: IntRect): void {
    const [result] = this.native.SetBorder(rect.native)
    checkSdkReturn(result, 'BorderImage:SetBorder .emmylua/BorderImage.d.lua:32 #1', {
      kind: 'nil',
    })
  }
  /** Set BorderImage image border. */
  public SetImageBorder(rect: IntRect): void {
    const [result] = this.native.SetImageBorder(rect.native)
    checkSdkReturn(result, 'BorderImage:SetImageBorder .emmylua/BorderImage.d.lua:36 #1', {
      kind: 'nil',
    })
  }
  /** Set BorderImage hover offset. */
  public SetHoverOffset(offset: IntVector2): void {
    const [result] = this.native.SetHoverOffset(offset.native)
    checkSdkReturn(result, 'BorderImage:SetHoverOffset .emmylua/BorderImage.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  /** Set BorderImage blend mode. */
  public SetBlendMode(mode: number): void {
    const [result] = this.native.SetBlendMode(mode)
    checkSdkReturn(result, 'BorderImage:SetBlendMode .emmylua/BorderImage.d.lua:49 #1', {
      kind: 'nil',
    })
  }
  /** Set BorderImage tiled. */
  public SetTiled(enable: boolean): void {
    const [result] = this.native.SetTiled(enable)
    checkSdkReturn(result, 'BorderImage:SetTiled .emmylua/BorderImage.d.lua:53 #1', { kind: 'nil' })
  }
  /** 读取绑定的纹理资源。 */
  public GetTexture(): Texture {
    return TextureInstance.wrap(
      checkSdkReturn(
        this.native.GetTexture(),
        'BorderImage:GetTexture .emmylua/BorderImage.d.lua:56 #1',
        {
          kind: 'Texture',
          classes: [
            'Texture',
            'Texture2D',
            'Texture2DArray',
            'Texture3D',
            'TextureCube',
            'VideoTexture',
          ],
        },
      ),
    )
  }
  /** Return BorderImage image rect. */
  public GetImageRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.GetImageRect(),
        'BorderImage:GetImageRect .emmylua/BorderImage.d.lua:59 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Return BorderImage border. */
  public GetBorder(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.GetBorder(),
        'BorderImage:GetBorder .emmylua/BorderImage.d.lua:62 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Return BorderImage image border. */
  public GetImageBorder(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.GetImageBorder(),
        'BorderImage:GetImageBorder .emmylua/BorderImage.d.lua:65 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** Return BorderImage hover offset. */
  public GetHoverOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetHoverOffset(),
        'BorderImage:GetHoverOffset .emmylua/BorderImage.d.lua:68 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return BorderImage blend mode. */
  public GetBlendMode(): number {
    return checkSdkReturn(
      this.native.GetBlendMode(),
      'BorderImage:GetBlendMode .emmylua/BorderImage.d.lua:71 #1',
      { kind: 'integer' },
    )
  }
  /** Check whether BorderImage is tiled. */
  public IsTiled(): boolean {
    return checkSdkReturn(
      this.native.IsTiled(),
      'BorderImage:IsTiled .emmylua/BorderImage.d.lua:74 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 BorderImage。 */
  public static new(): BorderImage {
    return BorderImageInstance.wrap(
      checkSdkReturn(Raw.BorderImage.new(), 'BorderImage.new .emmylua/BorderImage.d.lua:17 #1', {
        kind: 'BorderImage',
        classes: [
          'BorderImage',
          'Button',
          'CheckBox',
          'Cursor',
          'DropDownList',
          'LineEdit',
          'Menu',
          'ProgressBar',
          'ScrollBar',
          'Slider',
          'View3D',
          'Window',
        ],
      }),
    )
  }
  /** Set BorderImage hover offset XY. */
  public SetHoverOffsetXY(x: number, y: number): void {
    const [result] = this.native.SetHoverOffset(x, y)
    checkSdkReturn(result, 'BorderImage:SetHoverOffset .emmylua/BorderImage.d.lua:45 #1', {
      kind: 'nil',
    })
  }
}
/** 以 BorderImageInstance 访问 BorderImage 的属性和实例方法。 */
export type BorderImage = BorderImageInstance
/** 创建使用默认参数的 BorderImage。 */
export function BorderImage(): BorderImage {
  return BorderImageInstance.wrap(
    checkSdkReturn(Raw.BorderImage(), 'BorderImage .emmylua/BorderImage.d.lua:7 #1', {
      kind: 'BorderImage',
      classes: [
        'BorderImage',
        'Button',
        'CheckBox',
        'Cursor',
        'DropDownList',
        'LineEdit',
        'Menu',
        'ProgressBar',
        'ScrollBar',
        'Slider',
        'View3D',
        'Window',
      ],
    }),
  )
}

/**
 * Button，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ButtonInstance {
  /** @internal */
  public readonly native: Raw.Button
  private constructor(value: Raw.Button) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Button): ButtonInstance {
    return new ButtonInstance(value)
  }
  /** The Button pressed offset. */
  public get pressedOffset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.pressedOffset)
  }
  /** Set the Button pressed offset. */
  public set pressedOffset(value: IntVector2) {
    this.native.pressedOffset = value.native
  }
  /** The Button disabled offset. */
  public get disabledOffset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.disabledOffset)
  }
  /** Set the Button disabled offset. */
  public set disabledOffset(value: IntVector2) {
    this.native.disabledOffset = value.native
  }
  /** The Button pressed child offset. */
  public get pressedChildOffset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.pressedChildOffset)
  }
  /** Set the Button pressed child offset. */
  public set pressedChildOffset(value: IntVector2) {
    this.native.pressedChildOffset = value.native
  }
  /** The Button repeat delay. */
  public get repeatDelay(): number {
    return this.native.repeatDelay
  }
  /** Set the Button repeat delay. */
  public set repeatDelay(value: number) {
    this.native.repeatDelay = value
  }
  /** The Button repeat rate. */
  public get repeatRate(): number {
    return this.native.repeatRate
  }
  /** Set the Button repeat rate. */
  public set repeatRate(value: number) {
    this.native.repeatRate = value
  }
  /** 是否处于按下状态。 */
  public get pressed(): boolean {
    return this.native.pressed
  }
  /** 显示文本。 */
  public get text(): string {
    return this.native.text
  }
  /** 设置显示文本。 */
  public set text(value: string) {
    this.native.text = value
  }
  /** 是否显示文字。 */
  public get showText(): boolean {
    return this.native.showText
  }
  /** Enable or disable show text for Button. */
  public set showText(value: boolean) {
    this.native.showText = value
  }
  /** The Button text element. */
  public get textElement(): Text {
    return TextInstance.wrap(this.native.textElement)
  }
  /** Set Button pressed offset. */
  public SetPressedOffset(offset: IntVector2): void {
    const [result] = this.native.SetPressedOffset(offset.native)
    checkSdkReturn(result, 'Button:SetPressedOffset .emmylua/Button.d.lua:22 #1', { kind: 'nil' })
  }
  /** Set Button disabled offset. */
  public SetDisabledOffset(offset: IntVector2): void {
    const [result] = this.native.SetDisabledOffset(offset.native)
    checkSdkReturn(result, 'Button:SetDisabledOffset .emmylua/Button.d.lua:31 #1', { kind: 'nil' })
  }
  /** Set Button pressed child offset. */
  public SetPressedChildOffset(offset: IntVector2): void {
    const [result] = this.native.SetPressedChildOffset(offset.native)
    checkSdkReturn(result, 'Button:SetPressedChildOffset .emmylua/Button.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  /** Set Button repeat. */
  public SetRepeat(delay: number, rate: number): void {
    const [result] = this.native.SetRepeat(delay, rate)
    checkSdkReturn(result, 'Button:SetRepeat .emmylua/Button.d.lua:50 #1', { kind: 'nil' })
  }
  /** Set Button repeat delay. */
  public SetRepeatDelay(delay: number): void {
    const [result] = this.native.SetRepeatDelay(delay)
    checkSdkReturn(result, 'Button:SetRepeatDelay .emmylua/Button.d.lua:54 #1', { kind: 'nil' })
  }
  /** Set Button repeat rate. */
  public SetRepeatRate(rate: number): void {
    const [result] = this.native.SetRepeatRate(rate)
    checkSdkReturn(result, 'Button:SetRepeatRate .emmylua/Button.d.lua:58 #1', { kind: 'nil' })
  }
  /** 设置显示文本。 */
  public SetText(text: string): void {
    const [result] = this.native.SetText(text)
    checkSdkReturn(result, 'Button:SetText .emmylua/Button.d.lua:62 #1', {
      kind: 'nil',
    })
  }
  /** 读取当前显示的文本。 */
  public GetText(): string {
    return checkSdkReturn(this.native.GetText(), 'Button:GetText .emmylua/Button.d.lua:65 #1', {
      kind: 'string',
    })
  }
  /** Return Button text element. */
  public GetTextElement(): Text {
    return TextInstance.wrap(
      checkSdkReturn(
        this.native.GetTextElement(),
        'Button:GetTextElement .emmylua/Button.d.lua:68 #1',
        { kind: 'Text', classes: ['Text'] },
      ),
    )
  }
  /** Set Button show text. */
  public SetShowText(enable: boolean): void {
    const [result] = this.native.SetShowText(enable)
    checkSdkReturn(result, 'Button:SetShowText .emmylua/Button.d.lua:72 #1', { kind: 'nil' })
  }
  /** Return Button show text. */
  public GetShowText(): boolean {
    return checkSdkReturn(
      this.native.GetShowText(),
      'Button:GetShowText .emmylua/Button.d.lua:75 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Button pressed offset. */
  public GetPressedOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetPressedOffset(),
        'Button:GetPressedOffset .emmylua/Button.d.lua:78 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return Button disabled offset. */
  public GetDisabledOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetDisabledOffset(),
        'Button:GetDisabledOffset .emmylua/Button.d.lua:81 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return Button pressed child offset. */
  public GetPressedChildOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetPressedChildOffset(),
        'Button:GetPressedChildOffset .emmylua/Button.d.lua:84 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return Button repeat delay. */
  public GetRepeatDelay(): number {
    return checkSdkReturn(
      this.native.GetRepeatDelay(),
      'Button:GetRepeatDelay .emmylua/Button.d.lua:87 #1',
      { kind: 'number' },
    )
  }
  /** Return Button repeat rate. */
  public GetRepeatRate(): number {
    return checkSdkReturn(
      this.native.GetRepeatRate(),
      'Button:GetRepeatRate .emmylua/Button.d.lua:90 #1',
      { kind: 'number' },
    )
  }
  /** 判断是否处于按下状态。 */
  public IsPressed(): boolean {
    return checkSdkReturn(this.native.IsPressed(), 'Button:IsPressed .emmylua/Button.d.lua:93 #1', {
      kind: 'boolean',
    })
  }
  /** 创建使用默认参数的 Button。 */
  public static new(): Button {
    return ButtonInstance.wrap(
      checkSdkReturn(Raw.Button.new(), 'Button.new .emmylua/Button.d.lua:18 #1', {
        kind: 'Button',
        classes: ['Button', 'DropDownList', 'Menu'],
      }),
    )
  }
  /** Set Button pressed offset XY. */
  public SetPressedOffsetXY(x: number, y: number): void {
    const [result] = this.native.SetPressedOffset(x, y)
    checkSdkReturn(result, 'Button:SetPressedOffset .emmylua/Button.d.lua:27 #1', { kind: 'nil' })
  }

  /** Set Button disabled offset XY. */
  public SetDisabledOffsetXY(x: number, y: number): void {
    const [result] = this.native.SetDisabledOffset(x, y)
    checkSdkReturn(result, 'Button:SetDisabledOffset .emmylua/Button.d.lua:36 #1', { kind: 'nil' })
  }

  /** Set Button pressed child offset XY. */
  public SetPressedChildOffsetXY(x: number, y: number): void {
    const [result] = this.native.SetPressedChildOffset(x, y)
    checkSdkReturn(result, 'Button:SetPressedChildOffset .emmylua/Button.d.lua:45 #1', {
      kind: 'nil',
    })
  }
}
/** 以 ButtonInstance 访问 Button 的属性和实例方法。 */
export type Button = ButtonInstance
/** 创建使用默认参数的 Button。 */
export function Button(): Button {
  return ButtonInstance.wrap(
    checkSdkReturn(Raw.Button(), 'Button .emmylua/Button.d.lua:6 #1', {
      kind: 'Button',
      classes: ['Button', 'DropDownList', 'Menu'],
    }),
  )
}

/**
 * Check box，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class CheckBoxInstance {
  /** @internal */
  public readonly native: Raw.CheckBox
  private constructor(value: Raw.CheckBox) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.CheckBox): CheckBoxInstance {
    return new CheckBoxInstance(value)
  }
  /** 是否已勾选。 */
  public get checked(): boolean {
    return this.native.checked
  }
  /** Enable or disable checked for CheckBox. */
  public set checked(value: boolean) {
    this.native.checked = value
  }
  /** The CheckBox checked offset. */
  public get checkedOffset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.checkedOffset)
  }
  /** Set the CheckBox checked offset. */
  public set checkedOffset(value: IntVector2) {
    this.native.checkedOffset = value.native
  }
  /** Set CheckBox checked. */
  public SetChecked(enable: boolean): void {
    const [result] = this.native.SetChecked(enable)
    checkSdkReturn(result, 'CheckBox:SetChecked .emmylua/CheckBox.d.lua:15 #1', { kind: 'nil' })
  }
  /** Set CheckBox checked offset. */
  public SetCheckedOffset(rect: IntVector2): void {
    const [result] = this.native.SetCheckedOffset(rect.native)
    checkSdkReturn(result, 'CheckBox:SetCheckedOffset .emmylua/CheckBox.d.lua:19 #1', {
      kind: 'nil',
    })
  }
  /** 判断是否已勾选。 */
  public IsChecked(): boolean {
    return checkSdkReturn(
      this.native.IsChecked(),
      'CheckBox:IsChecked .emmylua/CheckBox.d.lua:27 #1',
      { kind: 'boolean' },
    )
  }
  /** Return CheckBox checked offset. */
  public GetCheckedOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetCheckedOffset(),
        'CheckBox:GetCheckedOffset .emmylua/CheckBox.d.lua:30 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** 创建使用默认参数的 CheckBox。 */
  public static new(): CheckBox {
    return CheckBoxInstance.wrap(
      checkSdkReturn(Raw.CheckBox.new(), 'CheckBox.new .emmylua/CheckBox.d.lua:11 #1', {
        kind: 'CheckBox',
        classes: ['CheckBox'],
      }),
    )
  }
  /** Set CheckBox checked offset XY. */
  public SetCheckedOffsetXY(x: number, y: number): void {
    const [result] = this.native.SetCheckedOffset(x, y)
    checkSdkReturn(result, 'CheckBox:SetCheckedOffset .emmylua/CheckBox.d.lua:24 #1', {
      kind: 'nil',
    })
  }
}
/** 以 CheckBoxInstance 访问 CheckBox 的属性和实例方法。 */
export type CheckBox = CheckBoxInstance
/** 创建使用默认参数的 CheckBox。 */
export function CheckBox(): CheckBox {
  return CheckBoxInstance.wrap(
    checkSdkReturn(Raw.CheckBox(), 'CheckBox .emmylua/CheckBox.d.lua:6 #1', {
      kind: 'CheckBox',
      classes: ['CheckBox'],
    }),
  )
}

/**
 * Cursor，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class CursorInstance {
  /** @internal */
  public readonly native: Raw.Cursor
  private constructor(value: Raw.Cursor) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Cursor): CursorInstance {
    return new CursorInstance(value)
  }
  /** The Cursor shape. */
  public get shape(): string {
    return this.native.shape
  }
  /** Set the Cursor shape. */
  public set shape(value: string) {
    this.native.shape = value
  }
  /** Whether use system shapes is enabled for Cursor. */
  public get useSystemShapes(): boolean {
    return this.native.useSystemShapes
  }
  /** Enable or disable use system shapes for Cursor. */
  public set useSystemShapes(value: boolean) {
    this.native.useSystemShapes = value
  }
  /** Define Cursor shape. */
  public DefineShape(shape: string, image: Image, imageRect: IntRect, hotSpot: IntVector2): void {
    const [result] = this.native.DefineShape(shape, image.native, imageRect.native, hotSpot.native)
    checkSdkReturn(result, 'Cursor:DefineShape .emmylua/Cursor.d.lua:48 #1', { kind: 'nil' })
  }
  /** Set Cursor shape. */
  public SetShape(shape: number): void {
    const [result] = this.native.SetShape(shape)
    checkSdkReturn(result, 'Cursor:SetShape .emmylua/Cursor.d.lua:59 #1', {
      kind: 'nil',
    })
  }
  /** Set Cursor use system shapes. */
  public SetUseSystemShapes(enable: boolean): void {
    const [result] = this.native.SetUseSystemShapes(enable)
    checkSdkReturn(result, 'Cursor:SetUseSystemShapes .emmylua/Cursor.d.lua:67 #1', { kind: 'nil' })
  }
  /** Return Cursor shape. */
  public GetShape(): string {
    return checkSdkReturn(this.native.GetShape(), 'Cursor:GetShape .emmylua/Cursor.d.lua:70 #1', {
      kind: 'string',
    })
  }
  /** Return Cursor use system shapes. */
  public GetUseSystemShapes(): boolean {
    return checkSdkReturn(
      this.native.GetUseSystemShapes(),
      'Cursor:GetUseSystemShapes .emmylua/Cursor.d.lua:73 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 Cursor。 */
  public static new(): Cursor {
    return CursorInstance.wrap(
      checkSdkReturn(Raw.Cursor.new(), 'Cursor.new .emmylua/Cursor.d.lua:41 #1', {
        kind: 'Cursor',
        classes: ['Cursor'],
      }),
    )
  }
  /** Define Cursor shape by shape. */
  public DefineShapeByShape(
    shape: number,
    image: Image,
    imageRect: IntRect,
    hotSpot: IntVector2,
  ): void {
    const [result] = this.native.DefineShape(shape, image.native, imageRect.native, hotSpot.native)
    checkSdkReturn(result, 'Cursor:DefineShape .emmylua/Cursor.d.lua:55 #1', { kind: 'nil' })
  }

  /** Set Cursor shape by shape. */
  public SetShapeByShape(shape: string): void {
    const [result] = this.native.SetShape(shape)
    checkSdkReturn(result, 'Cursor:SetShape .emmylua/Cursor.d.lua:63 #1', {
      kind: 'nil',
    })
  }
}
/** 以 CursorInstance 访问 Cursor 的属性和实例方法。 */
export type Cursor = CursorInstance
/** 创建使用默认参数的 Cursor。 */
export function Cursor(): Cursor {
  return CursorInstance.wrap(
    checkSdkReturn(Raw.Cursor(), 'Cursor .emmylua/Cursor.d.lua:36 #1', {
      kind: 'Cursor',
      classes: ['Cursor'],
    }),
  )
}

/**
 * Drop down list，继承自 Menu。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class DropDownListInstance {
  /** @internal */
  public readonly native: Raw.DropDownList
  private constructor(value: Raw.DropDownList) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.DropDownList): DropDownListInstance {
    return new DropDownListInstance(value)
  }
  /** The DropDownList number of items. */
  public get numItems(): number {
    return this.native.numItems
  }
  /** The DropDownList selection. */
  public get selection(): number {
    return this.native.selection
  }
  /** Set the DropDownList selection. */
  public set selection(value: number) {
    this.native.selection = value
  }
  /** The DropDownList selected item. */
  public get selectedItem(): UIElement {
    return UIElementInstance.wrap(this.native.selectedItem)
  }
  /** The DropDownList list view. */
  public get listView(): ListView {
    return ListViewInstance.wrap(this.native.listView)
  }
  /** The DropDownList placeholder. */
  public get placeholder(): UIElement {
    return UIElementInstance.wrap(this.native.placeholder)
  }
  /** The DropDownList placeholder text. */
  public get placeholderText(): string {
    return this.native.placeholderText
  }
  /** Set the DropDownList placeholder text. */
  public set placeholderText(value: string) {
    this.native.placeholderText = value
  }
  /** Whether resize popup is enabled for DropDownList. */
  public get resizePopup(): boolean {
    return this.native.resizePopup
  }
  /** Enable or disable resize popup for DropDownList. */
  public set resizePopup(value: boolean) {
    this.native.resizePopup = value
  }
  /** Add DropDownList item. */
  public AddItem(item: UIElement): void {
    const [result] = this.native.AddItem(item.native)
    checkSdkReturn(result, 'DropDownList:AddItem .emmylua/DropDownList.d.lua:20 #1', {
      kind: 'nil',
    })
  }
  /** Insert DropDownList item. */
  public InsertItem(index: number, item: UIElement): void {
    const [result] = this.native.InsertItem(index, item.native)
    checkSdkReturn(result, 'DropDownList:InsertItem .emmylua/DropDownList.d.lua:25 #1', {
      kind: 'nil',
    })
  }
  /** Remove DropDownList item. */
  public RemoveItem(item: UIElement): void {
    const [result] = this.native.RemoveItem(item.native)
    checkSdkReturn(result, 'DropDownList:RemoveItem .emmylua/DropDownList.d.lua:29 #1', {
      kind: 'nil',
    })
  }
  /** Remove DropDownList all items. */
  public RemoveAllItems(): void {
    const [result] = this.native.RemoveAllItems()
    checkSdkReturn(result, 'DropDownList:RemoveAllItems .emmylua/DropDownList.d.lua:36 #1', {
      kind: 'nil',
    })
  }
  /** Set DropDownList selection. */
  public SetSelection(index: number): void {
    const [result] = this.native.SetSelection(index)
    checkSdkReturn(result, 'DropDownList:SetSelection .emmylua/DropDownList.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  /** Set DropDownList placeholder text. */
  public SetPlaceholderText(text: string): void {
    const [result] = this.native.SetPlaceholderText(text)
    checkSdkReturn(result, 'DropDownList:SetPlaceholderText .emmylua/DropDownList.d.lua:44 #1', {
      kind: 'nil',
    })
  }
  /** Set DropDownList resize popup. */
  public SetResizePopup(enable: boolean): void {
    const [result] = this.native.SetResizePopup(enable)
    checkSdkReturn(result, 'DropDownList:SetResizePopup .emmylua/DropDownList.d.lua:48 #1', {
      kind: 'nil',
    })
  }
  /** Return DropDownList number of items. */
  public GetNumItems(): number {
    return checkSdkReturn(
      this.native.GetNumItems(),
      'DropDownList:GetNumItems .emmylua/DropDownList.d.lua:51 #1',
      { kind: 'integer' },
    )
  }
  /** Return DropDownList item. */
  public GetItem(index: number): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(
        this.native.GetItem(index),
        'DropDownList:GetItem .emmylua/DropDownList.d.lua:55 #1',
        {
          kind: 'UIElement',
          classes: [
            'UIElement',
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'ScrollView',
            'Slider',
            'Sprite',
            'Text',
            'ToolTip',
            'UISelectable',
            'View3D',
            'Window',
          ],
        },
      ),
    )
  }
  /** Return DropDownList items. */
  public GetItems(): ReadonlyArray<UIElement> {
    return checkSdkReturn(
      this.native.GetItems(),
      'DropDownList:GetItems .emmylua/DropDownList.d.lua:58 #1',
      {
        kind: 'array',
        element: {
          kind: 'UIElement',
          classes: [
            'UIElement',
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'ScrollView',
            'Slider',
            'Sprite',
            'Text',
            'ToolTip',
            'UISelectable',
            'View3D',
            'Window',
          ],
        },
      },
    ).map((v) => UIElementInstance.wrap(v))
  }
  /** Return DropDownList selection. */
  public GetSelection(): number {
    return checkSdkReturn(
      this.native.GetSelection(),
      'DropDownList:GetSelection .emmylua/DropDownList.d.lua:61 #1',
      { kind: 'integer' },
    )
  }
  /** Return DropDownList selected item. */
  public GetSelectedItem(): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(
        this.native.GetSelectedItem(),
        'DropDownList:GetSelectedItem .emmylua/DropDownList.d.lua:64 #1',
        {
          kind: 'UIElement',
          classes: [
            'UIElement',
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'ScrollView',
            'Slider',
            'Sprite',
            'Text',
            'ToolTip',
            'UISelectable',
            'View3D',
            'Window',
          ],
        },
      ),
    )
  }
  /** Return DropDownList list view. */
  public GetListView(): ListView {
    return ListViewInstance.wrap(
      checkSdkReturn(
        this.native.GetListView(),
        'DropDownList:GetListView .emmylua/DropDownList.d.lua:67 #1',
        { kind: 'ListView', classes: ['ListView'] },
      ),
    )
  }
  /** Return DropDownList placeholder. */
  public GetPlaceholder(): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(
        this.native.GetPlaceholder(),
        'DropDownList:GetPlaceholder .emmylua/DropDownList.d.lua:70 #1',
        {
          kind: 'UIElement',
          classes: [
            'UIElement',
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'ScrollView',
            'Slider',
            'Sprite',
            'Text',
            'ToolTip',
            'UISelectable',
            'View3D',
            'Window',
          ],
        },
      ),
    )
  }
  /** Return DropDownList placeholder text. */
  public GetPlaceholderText(): string {
    return checkSdkReturn(
      this.native.GetPlaceholderText(),
      'DropDownList:GetPlaceholderText .emmylua/DropDownList.d.lua:73 #1',
      { kind: 'string' },
    )
  }
  /** Return DropDownList resize popup. */
  public GetResizePopup(): boolean {
    return checkSdkReturn(
      this.native.GetResizePopup(),
      'DropDownList:GetResizePopup .emmylua/DropDownList.d.lua:76 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 DropDownList。 */
  public static new(): DropDownList {
    return DropDownListInstance.wrap(
      checkSdkReturn(Raw.DropDownList.new(), 'DropDownList.new .emmylua/DropDownList.d.lua:16 #1', {
        kind: 'DropDownList',
        classes: ['DropDownList'],
      }),
    )
  }
  /** Remove DropDownList item by index. */
  public RemoveItemByIndex(index: number): void {
    const [result] = this.native.RemoveItem(index)
    checkSdkReturn(result, 'DropDownList:RemoveItem .emmylua/DropDownList.d.lua:33 #1', {
      kind: 'nil',
    })
  }
}
/** 以 DropDownListInstance 访问 DropDownList 的属性和实例方法。 */
export type DropDownList = DropDownListInstance
/** 创建使用默认参数的 DropDownList。 */
export function DropDownList(): DropDownList {
  return DropDownListInstance.wrap(
    checkSdkReturn(Raw.DropDownList(), 'DropDownList .emmylua/DropDownList.d.lua:6 #1', {
      kind: 'DropDownList',
      classes: ['DropDownList'],
    }),
  )
}

/**
 * Line edit，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class LineEditInstance {
  /** @internal */
  public readonly native: Raw.LineEdit
  private constructor(value: Raw.LineEdit) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.LineEdit): LineEditInstance {
    return new LineEditInstance(value)
  }
  /** 显示文本。 */
  public get text(): string {
    return this.native.text
  }
  /** 设置显示文本。 */
  public set text(value: string) {
    this.native.text = value
  }
  /** The LineEdit cursor position. */
  public get cursorPosition(): number {
    return this.native.cursorPosition
  }
  /** Set the LineEdit cursor position. */
  public set cursorPosition(value: number) {
    this.native.cursorPosition = value
  }
  /** The LineEdit cursor blink rate. */
  public get cursorBlinkRate(): number {
    return this.native.cursorBlinkRate
  }
  /** Set the LineEdit cursor blink rate. */
  public set cursorBlinkRate(value: number) {
    this.native.cursorBlinkRate = value
  }
  /** The LineEdit maximum length. */
  public get maxLength(): number {
    return this.native.maxLength
  }
  /** Set the LineEdit maximum length. */
  public set maxLength(value: number) {
    this.native.maxLength = value
  }
  /** The LineEdit echo character. */
  public get echoCharacter(): number {
    return this.native.echoCharacter
  }
  /** Set the LineEdit echo character. */
  public set echoCharacter(value: number) {
    this.native.echoCharacter = value
  }
  /** Whether cursor movable is enabled for LineEdit. */
  public get cursorMovable(): boolean {
    return this.native.cursorMovable
  }
  /** Enable or disable cursor movable for LineEdit. */
  public set cursorMovable(value: boolean) {
    this.native.cursorMovable = value
  }
  /** 是否允许选择文字。 */
  public get textSelectable(): boolean {
    return this.native.textSelectable
  }
  /** Enable or disable text selectable for LineEdit. */
  public set textSelectable(value: boolean) {
    this.native.textSelectable = value
  }
  /** 是否允许复制文字。 */
  public get textCopyable(): boolean {
    return this.native.textCopyable
  }
  /** Enable or disable text copyable for LineEdit. */
  public set textCopyable(value: boolean) {
    this.native.textCopyable = value
  }
  /** The LineEdit text element. */
  public get textElement(): Text {
    return TextInstance.wrap(this.native.textElement)
  }
  /** The LineEdit cursor. */
  public get cursor(): BorderImage {
    return BorderImageInstance.wrap(this.native.cursor)
  }
  /** 设置显示文本。 */
  public SetText(text: string): void {
    const [result] = this.native.SetText(text)
    checkSdkReturn(result, 'LineEdit:SetText .emmylua/LineEdit.d.lua:23 #1', {
      kind: 'nil',
    })
  }
  /** Set LineEdit cursor position. */
  public SetCursorPosition(position: number): void {
    const [result] = this.native.SetCursorPosition(position)
    checkSdkReturn(result, 'LineEdit:SetCursorPosition .emmylua/LineEdit.d.lua:27 #1', {
      kind: 'nil',
    })
  }
  /** Set LineEdit cursor blink rate. */
  public SetCursorBlinkRate(rate: number): void {
    const [result] = this.native.SetCursorBlinkRate(rate)
    checkSdkReturn(result, 'LineEdit:SetCursorBlinkRate .emmylua/LineEdit.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  /** Set LineEdit maximum length. */
  public SetMaxLength(length: number): void {
    const [result] = this.native.SetMaxLength(length)
    checkSdkReturn(result, 'LineEdit:SetMaxLength .emmylua/LineEdit.d.lua:35 #1', { kind: 'nil' })
  }
  /** Set LineEdit echo character. */
  public SetEchoCharacter(c: number): void {
    const [result] = this.native.SetEchoCharacter(c)
    checkSdkReturn(result, 'LineEdit:SetEchoCharacter .emmylua/LineEdit.d.lua:39 #1', {
      kind: 'nil',
    })
  }
  /** Set LineEdit cursor movable. */
  public SetCursorMovable(enable: boolean): void {
    const [result] = this.native.SetCursorMovable(enable)
    checkSdkReturn(result, 'LineEdit:SetCursorMovable .emmylua/LineEdit.d.lua:43 #1', {
      kind: 'nil',
    })
  }
  /** Set LineEdit text selectable. */
  public SetTextSelectable(enable: boolean): void {
    const [result] = this.native.SetTextSelectable(enable)
    checkSdkReturn(result, 'LineEdit:SetTextSelectable .emmylua/LineEdit.d.lua:47 #1', {
      kind: 'nil',
    })
  }
  /** Set LineEdit text copyable. */
  public SetTextCopyable(enable: boolean): void {
    const [result] = this.native.SetTextCopyable(enable)
    checkSdkReturn(result, 'LineEdit:SetTextCopyable .emmylua/LineEdit.d.lua:51 #1', {
      kind: 'nil',
    })
  }
  /** 读取当前显示的文本。 */
  public GetText(): string {
    return checkSdkReturn(this.native.GetText(), 'LineEdit:GetText .emmylua/LineEdit.d.lua:54 #1', {
      kind: 'string',
    })
  }
  /** Return LineEdit cursor position. */
  public GetCursorPosition(): number {
    return checkSdkReturn(
      this.native.GetCursorPosition(),
      'LineEdit:GetCursorPosition .emmylua/LineEdit.d.lua:57 #1',
      { kind: 'integer' },
    )
  }
  /** Return LineEdit cursor blink rate. */
  public GetCursorBlinkRate(): number {
    return checkSdkReturn(
      this.native.GetCursorBlinkRate(),
      'LineEdit:GetCursorBlinkRate .emmylua/LineEdit.d.lua:60 #1',
      { kind: 'number' },
    )
  }
  /** Return LineEdit maximum length. */
  public GetMaxLength(): number {
    return checkSdkReturn(
      this.native.GetMaxLength(),
      'LineEdit:GetMaxLength .emmylua/LineEdit.d.lua:63 #1',
      { kind: 'integer' },
    )
  }
  /** Return LineEdit echo character. */
  public GetEchoCharacter(): number {
    return checkSdkReturn(
      this.native.GetEchoCharacter(),
      'LineEdit:GetEchoCharacter .emmylua/LineEdit.d.lua:66 #1',
      { kind: 'integer' },
    )
  }
  /** Check whether LineEdit is cursor movable. */
  public IsCursorMovable(): boolean {
    return checkSdkReturn(
      this.native.IsCursorMovable(),
      'LineEdit:IsCursorMovable .emmylua/LineEdit.d.lua:69 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否允许选择文字。 */
  public IsTextSelectable(): boolean {
    return checkSdkReturn(
      this.native.IsTextSelectable(),
      'LineEdit:IsTextSelectable .emmylua/LineEdit.d.lua:72 #1',
      { kind: 'boolean' },
    )
  }
  /** 判断是否允许复制文字。 */
  public IsTextCopyable(): boolean {
    return checkSdkReturn(
      this.native.IsTextCopyable(),
      'LineEdit:IsTextCopyable .emmylua/LineEdit.d.lua:75 #1',
      { kind: 'boolean' },
    )
  }
  /** Return LineEdit text element. */
  public GetTextElement(): Text {
    return TextInstance.wrap(
      checkSdkReturn(
        this.native.GetTextElement(),
        'LineEdit:GetTextElement .emmylua/LineEdit.d.lua:78 #1',
        { kind: 'Text', classes: ['Text'] },
      ),
    )
  }
  /** Return LineEdit cursor. */
  public GetCursor(): BorderImage {
    return BorderImageInstance.wrap(
      checkSdkReturn(this.native.GetCursor(), 'LineEdit:GetCursor .emmylua/LineEdit.d.lua:81 #1', {
        kind: 'BorderImage',
        classes: [
          'BorderImage',
          'Button',
          'CheckBox',
          'Cursor',
          'DropDownList',
          'LineEdit',
          'Menu',
          'ProgressBar',
          'ScrollBar',
          'Slider',
          'View3D',
          'Window',
        ],
      }),
    )
  }
  /** 创建使用默认参数的 LineEdit。 */
  public static new(): LineEdit {
    return LineEditInstance.wrap(
      checkSdkReturn(Raw.LineEdit.new(), 'LineEdit.new .emmylua/LineEdit.d.lua:19 #1', {
        kind: 'LineEdit',
        classes: ['LineEdit'],
      }),
    )
  }
}
/** 以 LineEditInstance 访问 LineEdit 的属性和实例方法。 */
export type LineEdit = LineEditInstance
/** 创建使用默认参数的 LineEdit。 */
export function LineEdit(): LineEdit {
  return LineEditInstance.wrap(
    checkSdkReturn(Raw.LineEdit(), 'LineEdit .emmylua/LineEdit.d.lua:6 #1', {
      kind: 'LineEdit',
      classes: ['LineEdit'],
    }),
  )
}

/**
 * List view，继承自 ScrollView。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ListViewInstance {
  /** @internal */
  public readonly native: Raw.ListView
  private constructor(value: Raw.ListView) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ListView): ListViewInstance {
    return new ListViewInstance(value)
  }
  /** The ListView number of items. */
  public get numItems(): number {
    return this.native.numItems
  }
  /** The ListView selection. */
  public get selection(): number {
    return this.native.selection
  }
  /** Set the ListView selection. */
  public set selection(value: number) {
    this.native.selection = value
  }
  /** The ListView selected item. */
  public get selectedItem(): UIElement {
    return UIElementInstance.wrap(this.native.selectedItem)
  }
  /** The ListView highlight mode. */
  public get highlightMode(): number {
    return this.native.highlightMode
  }
  /** Set the ListView highlight mode. */
  public set highlightMode(value: number) {
    this.native.highlightMode = value
  }
  /** 是否允许多选。 */
  public get multiselect(): boolean {
    return this.native.multiselect
  }
  /** Enable or disable multiselect for ListView. */
  public set multiselect(value: boolean) {
    this.native.multiselect = value
  }
  /** Whether clear selection on defocus is enabled for ListView. */
  public get clearSelectionOnDefocus(): boolean {
    return this.native.clearSelectionOnDefocus
  }
  /** Enable or disable clear selection on defocus for ListView. */
  public set clearSelectionOnDefocus(value: boolean) {
    this.native.clearSelectionOnDefocus = value
  }
  /** Whether select on click end is enabled for ListView. */
  public get selectOnClickEnd(): boolean {
    return this.native.selectOnClickEnd
  }
  /** Enable or disable select on click end for ListView. */
  public set selectOnClickEnd(value: boolean) {
    this.native.selectOnClickEnd = value
  }
  /** Whether hierarchy mode is enabled for ListView. */
  public get hierarchyMode(): boolean {
    return this.native.hierarchyMode
  }
  /** Enable or disable hierarchy mode for ListView. */
  public set hierarchyMode(value: boolean) {
    this.native.hierarchyMode = value
  }
  /** The ListView base indent. */
  public get baseIndent(): number {
    return this.native.baseIndent
  }
  /** Set the ListView base indent. */
  public set baseIndent(value: number) {
    this.native.baseIndent = value
  }
  /** Update ListView internal layout. */
  public UpdateInternalLayout(): void {
    const [result] = this.native.UpdateInternalLayout()
    checkSdkReturn(result, 'ListView:UpdateInternalLayout .emmylua/ListView.d.lua:35 #1', {
      kind: 'nil',
    })
  }
  /** Disable ListView internal layout update. */
  public DisableInternalLayoutUpdate(): void {
    const [result] = this.native.DisableInternalLayoutUpdate()
    checkSdkReturn(result, 'ListView:DisableInternalLayoutUpdate .emmylua/ListView.d.lua:38 #1', {
      kind: 'nil',
    })
  }
  /** Enable ListView internal layout update. */
  public EnableInternalLayoutUpdate(): void {
    const [result] = this.native.EnableInternalLayoutUpdate()
    checkSdkReturn(result, 'ListView:EnableInternalLayoutUpdate .emmylua/ListView.d.lua:41 #1', {
      kind: 'nil',
    })
  }
  /** Add ListView item. */
  public AddItem(item: UIElement): void {
    const [result] = this.native.AddItem(item.native)
    checkSdkReturn(result, 'ListView:AddItem .emmylua/ListView.d.lua:45 #1', { kind: 'nil' })
  }
  /** Remove ListView item. */
  public RemoveItem(item: UIElement, ...options: [index?: number]): void {
    const [result] = this.native.RemoveItem(item.native, ...options)
    checkSdkReturn(result, 'ListView:RemoveItem .emmylua/ListView.d.lua:56 #1', { kind: 'nil' })
  }
  /** Remove ListView all items. */
  public RemoveAllItems(): void {
    const [result] = this.native.RemoveAllItems()
    checkSdkReturn(result, 'ListView:RemoveAllItems .emmylua/ListView.d.lua:63 #1', { kind: 'nil' })
  }
  /** Set ListView selection. */
  public SetSelection(index: number): void {
    const [result] = this.native.SetSelection(index)
    checkSdkReturn(result, 'ListView:SetSelection .emmylua/ListView.d.lua:67 #1', { kind: 'nil' })
  }
  /** Set ListView selections. */
  public SetSelections(indices: ReadonlyArray<number>): void {
    const [result] = this.native.SetSelections(indices)
    checkSdkReturn(result, 'ListView:SetSelections .emmylua/ListView.d.lua:71 #1', { kind: 'nil' })
  }
  /** Add ListView selection. */
  public AddSelection(index: number): void {
    const [result] = this.native.AddSelection(index)
    checkSdkReturn(result, 'ListView:AddSelection .emmylua/ListView.d.lua:75 #1', { kind: 'nil' })
  }
  /** Remove ListView selection. */
  public RemoveSelection(index: number): void {
    const [result] = this.native.RemoveSelection(index)
    checkSdkReturn(result, 'ListView:RemoveSelection .emmylua/ListView.d.lua:79 #1', {
      kind: 'nil',
    })
  }
  /** Toggle ListView selection. */
  public ToggleSelection(index: number): void {
    const [result] = this.native.ToggleSelection(index)
    checkSdkReturn(result, 'ListView:ToggleSelection .emmylua/ListView.d.lua:83 #1', {
      kind: 'nil',
    })
  }
  /** Change ListView selection. */
  public ChangeSelection(delta: number, ...options: [additive?: boolean]): void {
    const [result] = this.native.ChangeSelection(delta, ...options)
    checkSdkReturn(result, 'ListView:ChangeSelection .emmylua/ListView.d.lua:88 #1', {
      kind: 'nil',
    })
  }
  /** Clear ListView selection. */
  public ClearSelection(): void {
    const [result] = this.native.ClearSelection()
    checkSdkReturn(result, 'ListView:ClearSelection .emmylua/ListView.d.lua:91 #1', { kind: 'nil' })
  }
  /** Set ListView highlight mode. */
  public SetHighlightMode(mode: number): void {
    const [result] = this.native.SetHighlightMode(mode)
    checkSdkReturn(result, 'ListView:SetHighlightMode .emmylua/ListView.d.lua:95 #1', {
      kind: 'nil',
    })
  }
  /** Set ListView multiselect. */
  public SetMultiselect(enable: boolean): void {
    const [result] = this.native.SetMultiselect(enable)
    checkSdkReturn(result, 'ListView:SetMultiselect .emmylua/ListView.d.lua:99 #1', { kind: 'nil' })
  }
  /** Set ListView hierarchy mode. */
  public SetHierarchyMode(enable: boolean): void {
    const [result] = this.native.SetHierarchyMode(enable)
    checkSdkReturn(result, 'ListView:SetHierarchyMode .emmylua/ListView.d.lua:103 #1', {
      kind: 'nil',
    })
  }
  /** Set ListView base indent. */
  public SetBaseIndent(baseIndent: number): void {
    const [result] = this.native.SetBaseIndent(baseIndent)
    checkSdkReturn(result, 'ListView:SetBaseIndent .emmylua/ListView.d.lua:107 #1', { kind: 'nil' })
  }
  /** Set ListView clear selection on defocus. */
  public SetClearSelectionOnDefocus(enable: boolean): void {
    const [result] = this.native.SetClearSelectionOnDefocus(enable)
    checkSdkReturn(result, 'ListView:SetClearSelectionOnDefocus .emmylua/ListView.d.lua:111 #1', {
      kind: 'nil',
    })
  }
  /** Set ListView select on click end. */
  public SetSelectOnClickEnd(enable: boolean): void {
    const [result] = this.native.SetSelectOnClickEnd(enable)
    checkSdkReturn(result, 'ListView:SetSelectOnClickEnd .emmylua/ListView.d.lua:115 #1', {
      kind: 'nil',
    })
  }
  /** Expand on ListView using index, enable, recursive. */
  public Expand(index: number, enable: boolean, ...options: [recursive?: boolean]): void {
    const [result] = this.native.Expand(index, enable, ...options)
    checkSdkReturn(result, 'ListView:Expand .emmylua/ListView.d.lua:121 #1', { kind: 'nil' })
  }
  /** Toggle ListView expand. */
  public ToggleExpand(index: number, ...options: [recursive?: boolean]): void {
    const [result] = this.native.ToggleExpand(index, ...options)
    checkSdkReturn(result, 'ListView:ToggleExpand .emmylua/ListView.d.lua:126 #1', { kind: 'nil' })
  }
  /** Return ListView number of items. */
  public GetNumItems(): number {
    return checkSdkReturn(
      this.native.GetNumItems(),
      'ListView:GetNumItems .emmylua/ListView.d.lua:129 #1',
      { kind: 'integer' },
    )
  }
  /** Return ListView item. */
  public GetItem(index: number): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(
        this.native.GetItem(index),
        'ListView:GetItem .emmylua/ListView.d.lua:133 #1',
        {
          kind: 'UIElement',
          classes: [
            'UIElement',
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'ScrollView',
            'Slider',
            'Sprite',
            'Text',
            'ToolTip',
            'UISelectable',
            'View3D',
            'Window',
          ],
        },
      ),
    )
  }
  /** Return ListView items. */
  public GetItems(): ReadonlyArray<UIElement> {
    return checkSdkReturn(
      this.native.GetItems(),
      'ListView:GetItems .emmylua/ListView.d.lua:136 #1',
      {
        kind: 'array',
        element: {
          kind: 'UIElement',
          classes: [
            'UIElement',
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'ScrollView',
            'Slider',
            'Sprite',
            'Text',
            'ToolTip',
            'UISelectable',
            'View3D',
            'Window',
          ],
        },
      },
    ).map((v) => UIElementInstance.wrap(v))
  }
  /** Find ListView item. */
  public FindItem(item: UIElement): number {
    return checkSdkReturn(
      this.native.FindItem(item.native),
      'ListView:FindItem .emmylua/ListView.d.lua:140 #1',
      { kind: 'integer' },
    )
  }
  /** Return ListView selection. */
  public GetSelection(): number {
    return checkSdkReturn(
      this.native.GetSelection(),
      'ListView:GetSelection .emmylua/ListView.d.lua:143 #1',
      { kind: 'integer' },
    )
  }
  /** Return ListView selections. */
  public GetSelections(): ReadonlyArray<number> {
    return checkSdkReturn(
      this.native.GetSelections(),
      'ListView:GetSelections .emmylua/ListView.d.lua:146 #1',
      { kind: 'array', element: { kind: 'integer' } },
    )
  }
  /** Copy ListView selected items to clipboard. */
  public CopySelectedItemsToClipboard(): void {
    const [result] = this.native.CopySelectedItemsToClipboard()
    checkSdkReturn(result, 'ListView:CopySelectedItemsToClipboard .emmylua/ListView.d.lua:149 #1', {
      kind: 'nil',
    })
  }
  /** Return ListView selected item. */
  public GetSelectedItem(): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(
        this.native.GetSelectedItem(),
        'ListView:GetSelectedItem .emmylua/ListView.d.lua:152 #1',
        {
          kind: 'UIElement',
          classes: [
            'UIElement',
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'ScrollView',
            'Slider',
            'Sprite',
            'Text',
            'ToolTip',
            'UISelectable',
            'View3D',
            'Window',
          ],
        },
      ),
    )
  }
  /** Return ListView selected items. */
  public GetSelectedItems(): ReadonlyArray<UIElement> {
    return checkSdkReturn(
      this.native.GetSelectedItems(),
      'ListView:GetSelectedItems .emmylua/ListView.d.lua:155 #1',
      {
        kind: 'array',
        element: {
          kind: 'UIElement',
          classes: [
            'UIElement',
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'ScrollView',
            'Slider',
            'Sprite',
            'Text',
            'ToolTip',
            'UISelectable',
            'View3D',
            'Window',
          ],
        },
      },
    ).map((v) => UIElementInstance.wrap(v))
  }
  /** 判断是否被选中。 */
  public IsSelected(index: number): boolean {
    return checkSdkReturn(
      this.native.IsSelected(index),
      'ListView:IsSelected .emmylua/ListView.d.lua:159 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether ListView is expanded. */
  public IsExpanded(index: number): boolean {
    return checkSdkReturn(
      this.native.IsExpanded(index),
      'ListView:IsExpanded .emmylua/ListView.d.lua:163 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ListView highlight mode. */
  public GetHighlightMode(): number {
    return checkSdkReturn(
      this.native.GetHighlightMode(),
      'ListView:GetHighlightMode .emmylua/ListView.d.lua:166 #1',
      { kind: 'integer' },
    )
  }
  /** Return ListView multiselect. */
  public GetMultiselect(): boolean {
    return checkSdkReturn(
      this.native.GetMultiselect(),
      'ListView:GetMultiselect .emmylua/ListView.d.lua:169 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ListView clear selection on defocus. */
  public GetClearSelectionOnDefocus(): boolean {
    return checkSdkReturn(
      this.native.GetClearSelectionOnDefocus(),
      'ListView:GetClearSelectionOnDefocus .emmylua/ListView.d.lua:172 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ListView select on click end. */
  public GetSelectOnClickEnd(): boolean {
    return checkSdkReturn(
      this.native.GetSelectOnClickEnd(),
      'ListView:GetSelectOnClickEnd .emmylua/ListView.d.lua:175 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ListView hierarchy mode. */
  public GetHierarchyMode(): boolean {
    return checkSdkReturn(
      this.native.GetHierarchyMode(),
      'ListView:GetHierarchyMode .emmylua/ListView.d.lua:178 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ListView base indent. */
  public GetBaseIndent(): number {
    return checkSdkReturn(
      this.native.GetBaseIndent(),
      'ListView:GetBaseIndent .emmylua/ListView.d.lua:181 #1',
      { kind: 'integer' },
    )
  }
  /** 创建使用默认参数的 ListView。 */
  public static new(): ListView {
    return ListViewInstance.wrap(
      checkSdkReturn(Raw.ListView.new(), 'ListView.new .emmylua/ListView.d.lua:32 #1', {
        kind: 'ListView',
        classes: ['ListView'],
      }),
    )
  }
  /** Insert ListView item. */
  public InsertItem(...args: [index: number, item: UIElement]): void
  /** Insert ListView item. */
  public InsertItem(...args: [index: number, item: UIElement, parentItem: UIElement]): void
  public InsertItem(
    index: number,
    item: UIElement,
    ...options: [] | [parentItem: UIElement]
  ): void {
    switch (options.length) {
      case 0: {
        const [result] = this.native.InsertItem(index, item.native)
        checkSdkReturn(result, 'ListView:InsertItem .emmylua/ListView.d.lua:51 #1', { kind: 'nil' })
        return
      }
      case 1: {
        const [parentItem] = options
        const [result] = this.native.InsertItem(index, item.native, parentItem.native)
        checkSdkReturn(result, 'ListView:InsertItem .emmylua/ListView.d.lua:51 #1', { kind: 'nil' })
        return
      }
    }
  }

  /** Remove ListView item by index. */
  public RemoveItemByIndex(index: number): void {
    const [result] = this.native.RemoveItem(index)
    checkSdkReturn(result, 'ListView:RemoveItem .emmylua/ListView.d.lua:60 #1', { kind: 'nil' })
  }
}
/** 以 ListViewInstance 访问 ListView 的属性和实例方法。 */
export type ListView = ListViewInstance
/** 创建使用默认参数的 ListView。 */
export function ListView(): ListView {
  return ListViewInstance.wrap(
    checkSdkReturn(Raw.ListView(), 'ListView .emmylua/ListView.d.lua:20 #1', {
      kind: 'ListView',
      classes: ['ListView'],
    }),
  )
}

/**
 * Menu，继承自 Button。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class MenuInstance {
  /** @internal */
  public readonly native: Raw.Menu
  private constructor(value: Raw.Menu) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Menu): MenuInstance {
    return new MenuInstance(value)
  }
  /** The Menu popup. */
  public get popup(): UIElement {
    return UIElementInstance.wrap(this.native.popup)
  }
  /** Set the Menu popup. */
  public set popup(value: UIElement) {
    this.native.popup = value.native
  }
  /** The Menu popup offset. */
  public get popupOffset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.popupOffset)
  }
  /** Set the Menu popup offset. */
  public set popupOffset(value: IntVector2) {
    this.native.popupOffset = value.native
  }
  /** Whether show popup is enabled for Menu. */
  public get showPopup(): boolean {
    return this.native.showPopup
  }
  /** The Menu accelerator key. */
  public get acceleratorKey(): number {
    return this.native.acceleratorKey
  }
  /** The Menu accelerator qualifiers. */
  public get acceleratorQualifiers(): number {
    return this.native.acceleratorQualifiers
  }
  /** Set Menu popup. */
  public SetPopup(element: UIElement): void {
    const [result] = this.native.SetPopup(element.native)
    checkSdkReturn(result, 'Menu:SetPopup .emmylua/Menu.d.lua:18 #1', { kind: 'nil' })
  }
  /** Set Menu popup offset. */
  public SetPopupOffset(offset: IntVector2): void {
    const [result] = this.native.SetPopupOffset(offset.native)
    checkSdkReturn(result, 'Menu:SetPopupOffset .emmylua/Menu.d.lua:22 #1', { kind: 'nil' })
  }
  /** Show popup on Menu using enable. */
  public ShowPopup(enable: boolean): void {
    const [result] = this.native.ShowPopup(enable)
    checkSdkReturn(result, 'Menu:ShowPopup .emmylua/Menu.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  /** Set Menu accelerator. */
  public SetAccelerator(key: number, qualifiers: number): void {
    const [result] = this.native.SetAccelerator(key, qualifiers)
    checkSdkReturn(result, 'Menu:SetAccelerator .emmylua/Menu.d.lua:36 #1', { kind: 'nil' })
  }
  /** Return Menu popup. */
  public GetPopup(): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(this.native.GetPopup(), 'Menu:GetPopup .emmylua/Menu.d.lua:39 #1', {
        kind: 'UIElement',
        classes: [
          'UIElement',
          'BorderImage',
          'Button',
          'CheckBox',
          'Cursor',
          'DropDownList',
          'LineEdit',
          'HierarchyContainer',
          'ListView',
          'Menu',
          'ProgressBar',
          'ScrollBar',
          'ScrollView',
          'Slider',
          'Sprite',
          'Text',
          'ToolTip',
          'UISelectable',
          'View3D',
          'Window',
        ],
      }),
    )
  }
  /** Return Menu popup offset. */
  public GetPopupOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetPopupOffset(),
        'Menu:GetPopupOffset .emmylua/Menu.d.lua:42 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return Menu show popup. */
  public GetShowPopup(): boolean {
    return checkSdkReturn(
      this.native.GetShowPopup(),
      'Menu:GetShowPopup .emmylua/Menu.d.lua:45 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Menu accelerator key. */
  public GetAcceleratorKey(): number {
    return checkSdkReturn(
      this.native.GetAcceleratorKey(),
      'Menu:GetAcceleratorKey .emmylua/Menu.d.lua:48 #1',
      { kind: 'integer' },
    )
  }
  /** Return Menu accelerator qualifiers. */
  public GetAcceleratorQualifiers(): number {
    return checkSdkReturn(
      this.native.GetAcceleratorQualifiers(),
      'Menu:GetAcceleratorQualifiers .emmylua/Menu.d.lua:51 #1',
      { kind: 'integer' },
    )
  }
  /** 创建使用默认参数的 Menu。 */
  public static new(): Menu {
    return MenuInstance.wrap(
      checkSdkReturn(Raw.Menu.new(), 'Menu.new .emmylua/Menu.d.lua:14 #1', {
        kind: 'Menu',
        classes: ['Menu', 'DropDownList'],
      }),
    )
  }
  /** Set Menu popup offset XY. */
  public SetPopupOffsetXY(x: number, y: number): void {
    const [result] = this.native.SetPopupOffset(x, y)
    checkSdkReturn(result, 'Menu:SetPopupOffset .emmylua/Menu.d.lua:27 #1', { kind: 'nil' })
  }
}
/** 以 MenuInstance 访问 Menu 的属性和实例方法。 */
export type Menu = MenuInstance
/** 创建使用默认参数的 Menu。 */
export function Menu(): Menu {
  return MenuInstance.wrap(
    checkSdkReturn(Raw.Menu(), 'Menu .emmylua/Menu.d.lua:6 #1', {
      kind: 'Menu',
      classes: ['Menu', 'DropDownList'],
    }),
  )
}

/**
 * Message box，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class MessageBoxInstance {
  /** @internal */
  public readonly native: Raw.MessageBox
  private constructor(value: Raw.MessageBox) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.MessageBox): MessageBoxInstance {
    return new MessageBoxInstance(value)
  }
  /** The MessageBox title. */
  public get title(): string {
    return this.native.title
  }
  /** Set the MessageBox title. */
  public set title(value: string) {
    this.native.title = value
  }
  /** The MessageBox message. */
  public get message(): string {
    return this.native.message
  }
  /** Set the MessageBox message. */
  public set message(value: string) {
    this.native.message = value
  }
  /** The MessageBox window. */
  public get window(): UIElement {
    return UIElementInstance.wrap(this.native.window)
  }
  /** Set MessageBox title. */
  public SetTitle(text: string): void {
    const [result] = this.native.SetTitle(text)
    checkSdkReturn(result, 'MessageBox:SetTitle .emmylua/MessageBox.d.lua:19 #1', { kind: 'nil' })
  }
  /** Set MessageBox message. */
  public SetMessage(text: string): void {
    const [result] = this.native.SetMessage(text)
    checkSdkReturn(result, 'MessageBox:SetMessage .emmylua/MessageBox.d.lua:23 #1', { kind: 'nil' })
  }
  /** Return MessageBox title. */
  public GetTitle(): string {
    return checkSdkReturn(
      this.native.GetTitle(),
      'MessageBox:GetTitle .emmylua/MessageBox.d.lua:26 #1',
      { kind: 'string' },
    )
  }
  /** Return MessageBox message. */
  public GetMessage(): string {
    return checkSdkReturn(
      this.native.GetMessage(),
      'MessageBox:GetMessage .emmylua/MessageBox.d.lua:29 #1',
      { kind: 'string' },
    )
  }
  /** Return MessageBox window. */
  public GetWindow(): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(
        this.native.GetWindow(),
        'MessageBox:GetWindow .emmylua/MessageBox.d.lua:32 #1',
        {
          kind: 'UIElement',
          classes: [
            'UIElement',
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'ScrollView',
            'Slider',
            'Sprite',
            'Text',
            'ToolTip',
            'UISelectable',
            'View3D',
            'Window',
          ],
        },
      ),
    )
  }
  /** 用 message、title 创建 MessageBox。 */
  public static new(...options: [message?: string, title?: string]): MessageBox {
    if (options.length === 0)
      return MessageBoxInstance.wrap(
        checkSdkReturn(Raw.MessageBox.new(), 'MessageBox.new .emmylua/MessageBox.d.lua:15 #1', {
          kind: 'MessageBox',
          classes: ['MessageBox'],
        }),
      )
    return MessageBoxInstance.wrap(
      checkSdkReturn(
        Raw.MessageBox.new(...options),
        'MessageBox.new .emmylua/MessageBox.d.lua:13 #1',
        { kind: 'MessageBox', classes: ['MessageBox'] },
      ),
    )
  }
}
/** 以 MessageBoxInstance 访问 MessageBox 的属性和实例方法。 */
export type MessageBox = MessageBoxInstance
/** 用 message、title 创建 MessageBox。 */
export function MessageBox(...options: [message?: string, title?: string]): MessageBox {
  if (options.length === 0)
    return MessageBoxInstance.wrap(
      checkSdkReturn(Raw.MessageBox(), 'MessageBox .emmylua/MessageBox.d.lua:7 #1', {
        kind: 'MessageBox',
        classes: ['MessageBox'],
      }),
    )
  return MessageBoxInstance.wrap(
    checkSdkReturn(Raw.MessageBox(...options), 'MessageBox .emmylua/MessageBox.d.lua:6 #1', {
      kind: 'MessageBox',
      classes: ['MessageBox'],
    }),
  )
}

/**
 * Progress bar，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ProgressBarInstance {
  /** @internal */
  public readonly native: Raw.ProgressBar
  private constructor(value: Raw.ProgressBar) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ProgressBar): ProgressBarInstance {
    return new ProgressBarInstance(value)
  }
  /** The ProgressBar orientation. */
  public get orientation(): number {
    return this.native.orientation
  }
  /** Set the ProgressBar orientation. */
  public set orientation(value: number) {
    this.native.orientation = value
  }
  /** The ProgressBar range. */
  public get range(): number {
    return this.native.range
  }
  /** Set the ProgressBar range. */
  public set range(value: number) {
    this.native.range = value
  }
  /** 当前值。 */
  public get value(): number {
    return this.native.value
  }
  /** 设置当前值。 */
  public set value(value: number) {
    this.native.value = value
  }
  /** The ProgressBar knob. */
  public get knob(): BorderImage {
    return BorderImageInstance.wrap(this.native.knob)
  }
  /** The ProgressBar loading percent style. */
  public get loadingPercentStyle(): string {
    return this.native.loadingPercentStyle
  }
  /** Set the ProgressBar loading percent style. */
  public set loadingPercentStyle(value: string) {
    this.native.loadingPercentStyle = value
  }
  /** 是否显示百分比文本。 */
  public get showPercentText(): boolean {
    return this.native.showPercentText
  }
  /** Enable or disable show percent text for ProgressBar. */
  public set showPercentText(value: boolean) {
    this.native.showPercentText = value
  }
  /** Set ProgressBar orientation. */
  public SetOrientation(orientation: number): void {
    const [result] = this.native.SetOrientation(orientation)
    checkSdkReturn(result, 'ProgressBar:SetOrientation .emmylua/ProgressBar.d.lua:19 #1', {
      kind: 'nil',
    })
  }
  /** Set ProgressBar range. */
  public SetRange(range: number): void {
    const [result] = this.native.SetRange(range)
    checkSdkReturn(result, 'ProgressBar:SetRange .emmylua/ProgressBar.d.lua:23 #1', { kind: 'nil' })
  }
  /** 写入当前值。 */
  public SetValue(value: number): void {
    const [result] = this.native.SetValue(value)
    checkSdkReturn(result, 'ProgressBar:SetValue .emmylua/ProgressBar.d.lua:27 #1', { kind: 'nil' })
  }
  /** Change ProgressBar value. */
  public ChangeValue(delta: number): void {
    const [result] = this.native.ChangeValue(delta)
    checkSdkReturn(result, 'ProgressBar:ChangeValue .emmylua/ProgressBar.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  /** Set ProgressBar loading percent style. */
  public SetLoadingPercentStyle(style: string): void {
    const [result] = this.native.SetLoadingPercentStyle(style)
    checkSdkReturn(result, 'ProgressBar:SetLoadingPercentStyle .emmylua/ProgressBar.d.lua:35 #1', {
      kind: 'nil',
    })
  }
  /** Set ProgressBar show percent text. */
  public SetShowPercentText(showPercentText: boolean): void {
    const [result] = this.native.SetShowPercentText(showPercentText)
    checkSdkReturn(result, 'ProgressBar:SetShowPercentText .emmylua/ProgressBar.d.lua:39 #1', {
      kind: 'nil',
    })
  }
  /** Return ProgressBar orientation. */
  public GetOrientation(): number {
    return checkSdkReturn(
      this.native.GetOrientation(),
      'ProgressBar:GetOrientation .emmylua/ProgressBar.d.lua:42 #1',
      { kind: 'integer' },
    )
  }
  /** Return ProgressBar range. */
  public GetRange(): number {
    return checkSdkReturn(
      this.native.GetRange(),
      'ProgressBar:GetRange .emmylua/ProgressBar.d.lua:45 #1',
      { kind: 'number' },
    )
  }
  /** 读取当前值。 */
  public GetValue(): number {
    return checkSdkReturn(
      this.native.GetValue(),
      'ProgressBar:GetValue .emmylua/ProgressBar.d.lua:48 #1',
      { kind: 'number' },
    )
  }
  /** Return ProgressBar knob. */
  public GetKnob(): BorderImage {
    return BorderImageInstance.wrap(
      checkSdkReturn(
        this.native.GetKnob(),
        'ProgressBar:GetKnob .emmylua/ProgressBar.d.lua:51 #1',
        {
          kind: 'BorderImage',
          classes: [
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'Slider',
            'View3D',
            'Window',
          ],
        },
      ),
    )
  }
  /** Return ProgressBar loading percent style. */
  public GetLoadingPercentStyle(): string {
    return checkSdkReturn(
      this.native.GetLoadingPercentStyle(),
      'ProgressBar:GetLoadingPercentStyle .emmylua/ProgressBar.d.lua:54 #1',
      { kind: 'string' },
    )
  }
  /** Return ProgressBar show percent text. */
  public GetShowPercentText(): boolean {
    return checkSdkReturn(
      this.native.GetShowPercentText(),
      'ProgressBar:GetShowPercentText .emmylua/ProgressBar.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 ProgressBar。 */
  public static new(): ProgressBar {
    return ProgressBarInstance.wrap(
      checkSdkReturn(Raw.ProgressBar.new(), 'ProgressBar.new .emmylua/ProgressBar.d.lua:15 #1', {
        kind: 'ProgressBar',
        classes: ['ProgressBar'],
      }),
    )
  }
}
/** 以 ProgressBarInstance 访问 ProgressBar 的属性和实例方法。 */
export type ProgressBar = ProgressBarInstance
/** 创建使用默认参数的 ProgressBar。 */
export function ProgressBar(): ProgressBar {
  return ProgressBarInstance.wrap(
    checkSdkReturn(Raw.ProgressBar(), 'ProgressBar .emmylua/ProgressBar.d.lua:6 #1', {
      kind: 'ProgressBar',
      classes: ['ProgressBar'],
    }),
  )
}

/**
 * Scroll bar，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ScrollBarInstance {
  /** @internal */
  public readonly native: Raw.ScrollBar
  private constructor(value: Raw.ScrollBar) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ScrollBar): ScrollBarInstance {
    return new ScrollBarInstance(value)
  }
  /** The ScrollBar orientation. */
  public get orientation(): number {
    return this.native.orientation
  }
  /** Set the ScrollBar orientation. */
  public set orientation(value: number) {
    this.native.orientation = value
  }
  /** The ScrollBar range. */
  public get range(): number {
    return this.native.range
  }
  /** Set the ScrollBar range. */
  public set range(value: number) {
    this.native.range = value
  }
  /** 当前值。 */
  public get value(): number {
    return this.native.value
  }
  /** 设置当前值。 */
  public set value(value: number) {
    this.native.value = value
  }
  /** The ScrollBar scroll step. */
  public get scrollStep(): number {
    return this.native.scrollStep
  }
  /** Set the ScrollBar scroll step. */
  public set scrollStep(value: number) {
    this.native.scrollStep = value
  }
  /** The ScrollBar step factor. */
  public get stepFactor(): number {
    return this.native.stepFactor
  }
  /** Set the ScrollBar step factor. */
  public set stepFactor(value: number) {
    this.native.stepFactor = value
  }
  /** The ScrollBar effective scroll step. */
  public get effectiveScrollStep(): number {
    return this.native.effectiveScrollStep
  }
  /** The ScrollBar back button. */
  public get backButton(): Button {
    return ButtonInstance.wrap(this.native.backButton)
  }
  /** The ScrollBar forward button. */
  public get forwardButton(): Button {
    return ButtonInstance.wrap(this.native.forwardButton)
  }
  /** The ScrollBar slider. */
  public get slider(): Slider {
    return SliderInstance.wrap(this.native.slider)
  }
  /** Set ScrollBar orientation. */
  public SetOrientation(orientation: number): void {
    const [result] = this.native.SetOrientation(orientation)
    checkSdkReturn(result, 'ScrollBar:SetOrientation .emmylua/ScrollBar.d.lua:22 #1', {
      kind: 'nil',
    })
  }
  /** Set ScrollBar range. */
  public SetRange(range: number): void {
    const [result] = this.native.SetRange(range)
    checkSdkReturn(result, 'ScrollBar:SetRange .emmylua/ScrollBar.d.lua:26 #1', { kind: 'nil' })
  }
  /** 写入当前值。 */
  public SetValue(value: number): void {
    const [result] = this.native.SetValue(value)
    checkSdkReturn(result, 'ScrollBar:SetValue .emmylua/ScrollBar.d.lua:30 #1', { kind: 'nil' })
  }
  /** Change ScrollBar value. */
  public ChangeValue(delta: number): void {
    const [result] = this.native.ChangeValue(delta)
    checkSdkReturn(result, 'ScrollBar:ChangeValue .emmylua/ScrollBar.d.lua:34 #1', { kind: 'nil' })
  }
  /** Set ScrollBar scroll step. */
  public SetScrollStep(step: number): void {
    const [result] = this.native.SetScrollStep(step)
    checkSdkReturn(result, 'ScrollBar:SetScrollStep .emmylua/ScrollBar.d.lua:38 #1', {
      kind: 'nil',
    })
  }
  /** Set ScrollBar step factor. */
  public SetStepFactor(factor: number): void {
    const [result] = this.native.SetStepFactor(factor)
    checkSdkReturn(result, 'ScrollBar:SetStepFactor .emmylua/ScrollBar.d.lua:42 #1', {
      kind: 'nil',
    })
  }
  /** Step back on ScrollBar. */
  public StepBack(): void {
    const [result] = this.native.StepBack()
    checkSdkReturn(result, 'ScrollBar:StepBack .emmylua/ScrollBar.d.lua:45 #1', {
      kind: 'nil',
    })
  }
  /** Step forward on ScrollBar. */
  public StepForward(): void {
    const [result] = this.native.StepForward()
    checkSdkReturn(result, 'ScrollBar:StepForward .emmylua/ScrollBar.d.lua:48 #1', { kind: 'nil' })
  }
  /** Return ScrollBar orientation. */
  public GetOrientation(): number {
    return checkSdkReturn(
      this.native.GetOrientation(),
      'ScrollBar:GetOrientation .emmylua/ScrollBar.d.lua:51 #1',
      { kind: 'integer' },
    )
  }
  /** Return ScrollBar range. */
  public GetRange(): number {
    return checkSdkReturn(
      this.native.GetRange(),
      'ScrollBar:GetRange .emmylua/ScrollBar.d.lua:54 #1',
      { kind: 'number' },
    )
  }
  /** 读取当前值。 */
  public GetValue(): number {
    return checkSdkReturn(
      this.native.GetValue(),
      'ScrollBar:GetValue .emmylua/ScrollBar.d.lua:57 #1',
      { kind: 'number' },
    )
  }
  /** Return ScrollBar scroll step. */
  public GetScrollStep(): number {
    return checkSdkReturn(
      this.native.GetScrollStep(),
      'ScrollBar:GetScrollStep .emmylua/ScrollBar.d.lua:60 #1',
      { kind: 'number' },
    )
  }
  /** Return ScrollBar step factor. */
  public GetStepFactor(): number {
    return checkSdkReturn(
      this.native.GetStepFactor(),
      'ScrollBar:GetStepFactor .emmylua/ScrollBar.d.lua:63 #1',
      { kind: 'number' },
    )
  }
  /** Return ScrollBar effective scroll step. */
  public GetEffectiveScrollStep(): number {
    return checkSdkReturn(
      this.native.GetEffectiveScrollStep(),
      'ScrollBar:GetEffectiveScrollStep .emmylua/ScrollBar.d.lua:66 #1',
      { kind: 'number' },
    )
  }
  /** Return ScrollBar back button. */
  public GetBackButton(): Button {
    return ButtonInstance.wrap(
      checkSdkReturn(
        this.native.GetBackButton(),
        'ScrollBar:GetBackButton .emmylua/ScrollBar.d.lua:69 #1',
        { kind: 'Button', classes: ['Button', 'DropDownList', 'Menu'] },
      ),
    )
  }
  /** Return ScrollBar forward button. */
  public GetForwardButton(): Button {
    return ButtonInstance.wrap(
      checkSdkReturn(
        this.native.GetForwardButton(),
        'ScrollBar:GetForwardButton .emmylua/ScrollBar.d.lua:72 #1',
        { kind: 'Button', classes: ['Button', 'DropDownList', 'Menu'] },
      ),
    )
  }
  /** Return ScrollBar slider. */
  public GetSlider(): Slider {
    return SliderInstance.wrap(
      checkSdkReturn(
        this.native.GetSlider(),
        'ScrollBar:GetSlider .emmylua/ScrollBar.d.lua:75 #1',
        { kind: 'Slider', classes: ['Slider'] },
      ),
    )
  }
  /** 创建使用默认参数的 ScrollBar。 */
  public static new(): ScrollBar {
    return ScrollBarInstance.wrap(
      checkSdkReturn(Raw.ScrollBar.new(), 'ScrollBar.new .emmylua/ScrollBar.d.lua:18 #1', {
        kind: 'ScrollBar',
        classes: ['ScrollBar'],
      }),
    )
  }
}
/** 以 ScrollBarInstance 访问 ScrollBar 的属性和实例方法。 */
export type ScrollBar = ScrollBarInstance
/** 创建使用默认参数的 ScrollBar。 */
export function ScrollBar(): ScrollBar {
  return ScrollBarInstance.wrap(
    checkSdkReturn(Raw.ScrollBar(), 'ScrollBar .emmylua/ScrollBar.d.lua:6 #1', {
      kind: 'ScrollBar',
      classes: ['ScrollBar'],
    }),
  )
}

/**
 * Scroll view，继承自 UIElement。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ScrollViewInstance {
  /** @internal */
  public readonly native: Raw.ScrollView
  private constructor(value: Raw.ScrollView) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ScrollView): ScrollViewInstance {
    return new ScrollViewInstance(value)
  }
  /** The ScrollView view position. */
  public get viewPosition(): IntVector2 {
    return IntVector2Instance.wrap(this.native.viewPosition)
  }
  /** Set the ScrollView view position. */
  public set viewPosition(value: IntVector2) {
    this.native.viewPosition = value.native
  }
  /** The ScrollView content element. */
  public get contentElement(): UIElement {
    return UIElementInstance.wrap(this.native.contentElement)
  }
  /** Set the ScrollView content element. */
  public set contentElement(value: UIElement) {
    this.native.contentElement = value.native
  }
  /** The ScrollView horizontal scroll bar. */
  public get horizontalScrollBar(): ScrollBar {
    return ScrollBarInstance.wrap(this.native.horizontalScrollBar)
  }
  /** The ScrollView vertical scroll bar. */
  public get verticalScrollBar(): ScrollBar {
    return ScrollBarInstance.wrap(this.native.verticalScrollBar)
  }
  /** The ScrollView scroll panel. */
  public get scrollPanel(): BorderImage {
    return BorderImageInstance.wrap(this.native.scrollPanel)
  }
  /** Whether scroll bars auto visible is enabled for ScrollView. */
  public get scrollBarsAutoVisible(): boolean {
    return this.native.scrollBarsAutoVisible
  }
  /** Enable or disable scroll bars auto visible for ScrollView. */
  public set scrollBarsAutoVisible(value: boolean) {
    this.native.scrollBarsAutoVisible = value
  }
  /** Whether horizontal scroll bar visible is enabled for ScrollView. */
  public get horizontalScrollBarVisible(): boolean {
    return this.native.horizontalScrollBarVisible
  }
  /** Whether vertical scroll bar visible is enabled for ScrollView. */
  public get verticalScrollBarVisible(): boolean {
    return this.native.verticalScrollBarVisible
  }
  /** The ScrollView scroll step. */
  public get scrollStep(): number {
    return this.native.scrollStep
  }
  /** Set the ScrollView scroll step. */
  public set scrollStep(value: number) {
    this.native.scrollStep = value
  }
  /** The ScrollView page step. */
  public get pageStep(): number {
    return this.native.pageStep
  }
  /** Set the ScrollView page step. */
  public set pageStep(value: number) {
    this.native.pageStep = value
  }
  /** The ScrollView scroll deceleration. */
  public get scrollDeceleration(): number {
    return this.native.scrollDeceleration
  }
  /** Set the ScrollView scroll deceleration. */
  public set scrollDeceleration(value: number) {
    this.native.scrollDeceleration = value
  }
  /** The ScrollView scroll snap epsilon. */
  public get scrollSnapEpsilon(): number {
    return this.native.scrollSnapEpsilon
  }
  /** Set the ScrollView scroll snap epsilon. */
  public set scrollSnapEpsilon(value: number) {
    this.native.scrollSnapEpsilon = value
  }
  /** Set ScrollView content element. */
  public SetContentElement(element: UIElement): void {
    const [result] = this.native.SetContentElement(element.native)
    checkSdkReturn(result, 'ScrollView:SetContentElement .emmylua/ScrollView.d.lua:25 #1', {
      kind: 'nil',
    })
  }
  /** Set ScrollView view position. */
  public SetViewPosition(position: IntVector2): void {
    const [result] = this.native.SetViewPosition(position.native)
    checkSdkReturn(result, 'ScrollView:SetViewPosition .emmylua/ScrollView.d.lua:29 #1', {
      kind: 'nil',
    })
  }
  /** Set ScrollView scroll bars visible. */
  public SetScrollBarsVisible(horizontal: boolean, vertical: boolean): void {
    const [result] = this.native.SetScrollBarsVisible(horizontal, vertical)
    checkSdkReturn(result, 'ScrollView:SetScrollBarsVisible .emmylua/ScrollView.d.lua:39 #1', {
      kind: 'nil',
    })
  }
  /** Set ScrollView scroll bars auto visible. */
  public SetScrollBarsAutoVisible(enable: boolean): void {
    const [result] = this.native.SetScrollBarsAutoVisible(enable)
    checkSdkReturn(result, 'ScrollView:SetScrollBarsAutoVisible .emmylua/ScrollView.d.lua:43 #1', {
      kind: 'nil',
    })
  }
  /** Set ScrollView scroll step. */
  public SetScrollStep(step: number): void {
    const [result] = this.native.SetScrollStep(step)
    checkSdkReturn(result, 'ScrollView:SetScrollStep .emmylua/ScrollView.d.lua:47 #1', {
      kind: 'nil',
    })
  }
  /** Set ScrollView page step. */
  public SetPageStep(step: number): void {
    const [result] = this.native.SetPageStep(step)
    checkSdkReturn(result, 'ScrollView:SetPageStep .emmylua/ScrollView.d.lua:51 #1', {
      kind: 'nil',
    })
  }
  /** Set ScrollView scroll deceleration. */
  public SetScrollDeceleration(deceleration: number): void {
    const [result] = this.native.SetScrollDeceleration(deceleration)
    checkSdkReturn(result, 'ScrollView:SetScrollDeceleration .emmylua/ScrollView.d.lua:55 #1', {
      kind: 'nil',
    })
  }
  /** Set ScrollView scroll snap epsilon. */
  public SetScrollSnapEpsilon(snap: number): void {
    const [result] = this.native.SetScrollSnapEpsilon(snap)
    checkSdkReturn(result, 'ScrollView:SetScrollSnapEpsilon .emmylua/ScrollView.d.lua:59 #1', {
      kind: 'nil',
    })
  }
  /** Set ScrollView auto disable children. */
  public SetAutoDisableChildren(disable: boolean): void {
    const [result] = this.native.SetAutoDisableChildren(disable)
    checkSdkReturn(result, 'ScrollView:SetAutoDisableChildren .emmylua/ScrollView.d.lua:63 #1', {
      kind: 'nil',
    })
  }
  /** Set ScrollView auto disable threshold. */
  public SetAutoDisableThreshold(amount: number): void {
    const [result] = this.native.SetAutoDisableThreshold(amount)
    checkSdkReturn(result, 'ScrollView:SetAutoDisableThreshold .emmylua/ScrollView.d.lua:67 #1', {
      kind: 'nil',
    })
  }
  /** Return ScrollView view position. */
  public GetViewPosition(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetViewPosition(),
        'ScrollView:GetViewPosition .emmylua/ScrollView.d.lua:70 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return ScrollView content element. */
  public GetContentElement(): UIElement {
    return UIElementInstance.wrap(
      checkSdkReturn(
        this.native.GetContentElement(),
        'ScrollView:GetContentElement .emmylua/ScrollView.d.lua:73 #1',
        {
          kind: 'UIElement',
          classes: [
            'UIElement',
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'HierarchyContainer',
            'ListView',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'ScrollView',
            'Slider',
            'Sprite',
            'Text',
            'ToolTip',
            'UISelectable',
            'View3D',
            'Window',
          ],
        },
      ),
    )
  }
  /** Return ScrollView horizontal scroll bar. */
  public GetHorizontalScrollBar(): ScrollBar {
    return ScrollBarInstance.wrap(
      checkSdkReturn(
        this.native.GetHorizontalScrollBar(),
        'ScrollView:GetHorizontalScrollBar .emmylua/ScrollView.d.lua:76 #1',
        { kind: 'ScrollBar', classes: ['ScrollBar'] },
      ),
    )
  }
  /** Return ScrollView vertical scroll bar. */
  public GetVerticalScrollBar(): ScrollBar {
    return ScrollBarInstance.wrap(
      checkSdkReturn(
        this.native.GetVerticalScrollBar(),
        'ScrollView:GetVerticalScrollBar .emmylua/ScrollView.d.lua:79 #1',
        { kind: 'ScrollBar', classes: ['ScrollBar'] },
      ),
    )
  }
  /** Return ScrollView scroll panel. */
  public GetScrollPanel(): BorderImage {
    return BorderImageInstance.wrap(
      checkSdkReturn(
        this.native.GetScrollPanel(),
        'ScrollView:GetScrollPanel .emmylua/ScrollView.d.lua:82 #1',
        {
          kind: 'BorderImage',
          classes: [
            'BorderImage',
            'Button',
            'CheckBox',
            'Cursor',
            'DropDownList',
            'LineEdit',
            'Menu',
            'ProgressBar',
            'ScrollBar',
            'Slider',
            'View3D',
            'Window',
          ],
        },
      ),
    )
  }
  /** Return ScrollView scroll bars auto visible. */
  public GetScrollBarsAutoVisible(): boolean {
    return checkSdkReturn(
      this.native.GetScrollBarsAutoVisible(),
      'ScrollView:GetScrollBarsAutoVisible .emmylua/ScrollView.d.lua:85 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ScrollView scroll step. */
  public GetScrollStep(): number {
    return checkSdkReturn(
      this.native.GetScrollStep(),
      'ScrollView:GetScrollStep .emmylua/ScrollView.d.lua:88 #1',
      { kind: 'number' },
    )
  }
  /** Return ScrollView page step. */
  public GetPageStep(): number {
    return checkSdkReturn(
      this.native.GetPageStep(),
      'ScrollView:GetPageStep .emmylua/ScrollView.d.lua:91 #1',
      { kind: 'number' },
    )
  }
  /** Return ScrollView scroll deceleration. */
  public GetScrollDeceleration(): number {
    return checkSdkReturn(
      this.native.GetScrollDeceleration(),
      'ScrollView:GetScrollDeceleration .emmylua/ScrollView.d.lua:94 #1',
      { kind: 'number' },
    )
  }
  /** Return ScrollView scroll snap epsilon. */
  public GetScrollSnapEpsilon(): number {
    return checkSdkReturn(
      this.native.GetScrollSnapEpsilon(),
      'ScrollView:GetScrollSnapEpsilon .emmylua/ScrollView.d.lua:97 #1',
      { kind: 'number' },
    )
  }
  /** Return ScrollView auto disable children. */
  public GetAutoDisableChildren(): boolean {
    return checkSdkReturn(
      this.native.GetAutoDisableChildren(),
      'ScrollView:GetAutoDisableChildren .emmylua/ScrollView.d.lua:100 #1',
      { kind: 'boolean' },
    )
  }
  /** Return ScrollView auto disable threshold. */
  public GetAutoDisableThreshold(): number {
    return checkSdkReturn(
      this.native.GetAutoDisableThreshold(),
      'ScrollView:GetAutoDisableThreshold .emmylua/ScrollView.d.lua:103 #1',
      { kind: 'number' },
    )
  }
  /** 创建使用默认参数的 ScrollView。 */
  public static new(): ScrollView {
    return ScrollViewInstance.wrap(
      checkSdkReturn(Raw.ScrollView.new(), 'ScrollView.new .emmylua/ScrollView.d.lua:21 #1', {
        kind: 'ScrollView',
        classes: ['ScrollView', 'ListView'],
      }),
    )
  }
  /** Set ScrollView view position XY. */
  public SetViewPositionXY(x: number, y: number): void {
    const [result] = this.native.SetViewPosition(x, y)
    checkSdkReturn(result, 'ScrollView:SetViewPosition .emmylua/ScrollView.d.lua:34 #1', {
      kind: 'nil',
    })
  }
}
/** 以 ScrollViewInstance 访问 ScrollView 的属性和实例方法。 */
export type ScrollView = ScrollViewInstance
/** 创建使用默认参数的 ScrollView。 */
export function ScrollView(): ScrollView {
  return ScrollViewInstance.wrap(
    checkSdkReturn(Raw.ScrollView(), 'ScrollView .emmylua/ScrollView.d.lua:6 #1', {
      kind: 'ScrollView',
      classes: ['ScrollView', 'ListView'],
    }),
  )
}

/**
 * Slider，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SliderInstance {
  /** @internal */
  public readonly native: Raw.Slider
  private constructor(value: Raw.Slider) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Slider): SliderInstance {
    return new SliderInstance(value)
  }
  /** The Slider orientation. */
  public get orientation(): number {
    return this.native.orientation
  }
  /** Set the Slider orientation. */
  public set orientation(value: number) {
    this.native.orientation = value
  }
  /** The Slider range. */
  public get range(): number {
    return this.native.range
  }
  /** Set the Slider range. */
  public set range(value: number) {
    this.native.range = value
  }
  /** 当前值。 */
  public get value(): number {
    return this.native.value
  }
  /** 设置当前值。 */
  public set value(value: number) {
    this.native.value = value
  }
  /** The Slider knob. */
  public get knob(): BorderImage {
    return BorderImageInstance.wrap(this.native.knob)
  }
  /** The Slider repeat rate. */
  public get repeatRate(): number {
    return this.native.repeatRate
  }
  /** Set the Slider repeat rate. */
  public set repeatRate(value: number) {
    this.native.repeatRate = value
  }
  /** Set Slider orientation. */
  public SetOrientation(orientation: number): void {
    const [result] = this.native.SetOrientation(orientation)
    checkSdkReturn(result, 'Slider:SetOrientation .emmylua/Slider.d.lua:18 #1', { kind: 'nil' })
  }
  /** Set Slider range. */
  public SetRange(range: number): void {
    const [result] = this.native.SetRange(range)
    checkSdkReturn(result, 'Slider:SetRange .emmylua/Slider.d.lua:22 #1', {
      kind: 'nil',
    })
  }
  /** 写入当前值。 */
  public SetValue(value: number): void {
    const [result] = this.native.SetValue(value)
    checkSdkReturn(result, 'Slider:SetValue .emmylua/Slider.d.lua:26 #1', {
      kind: 'nil',
    })
  }
  /** Change Slider value. */
  public ChangeValue(delta: number): void {
    const [result] = this.native.ChangeValue(delta)
    checkSdkReturn(result, 'Slider:ChangeValue .emmylua/Slider.d.lua:30 #1', { kind: 'nil' })
  }
  /** Set Slider repeat rate. */
  public SetRepeatRate(rate: number): void {
    const [result] = this.native.SetRepeatRate(rate)
    checkSdkReturn(result, 'Slider:SetRepeatRate .emmylua/Slider.d.lua:34 #1', { kind: 'nil' })
  }
  /** Return Slider orientation. */
  public GetOrientation(): number {
    return checkSdkReturn(
      this.native.GetOrientation(),
      'Slider:GetOrientation .emmylua/Slider.d.lua:37 #1',
      { kind: 'integer' },
    )
  }
  /** Return Slider range. */
  public GetRange(): number {
    return checkSdkReturn(this.native.GetRange(), 'Slider:GetRange .emmylua/Slider.d.lua:40 #1', {
      kind: 'number',
    })
  }
  /** 读取当前值。 */
  public GetValue(): number {
    return checkSdkReturn(this.native.GetValue(), 'Slider:GetValue .emmylua/Slider.d.lua:43 #1', {
      kind: 'number',
    })
  }
  /** Return Slider knob. */
  public GetKnob(): BorderImage {
    return BorderImageInstance.wrap(
      checkSdkReturn(this.native.GetKnob(), 'Slider:GetKnob .emmylua/Slider.d.lua:46 #1', {
        kind: 'BorderImage',
        classes: [
          'BorderImage',
          'Button',
          'CheckBox',
          'Cursor',
          'DropDownList',
          'LineEdit',
          'Menu',
          'ProgressBar',
          'ScrollBar',
          'Slider',
          'View3D',
          'Window',
        ],
      }),
    )
  }
  /** Return Slider repeat rate. */
  public GetRepeatRate(): number {
    return checkSdkReturn(
      this.native.GetRepeatRate(),
      'Slider:GetRepeatRate .emmylua/Slider.d.lua:49 #1',
      { kind: 'number' },
    )
  }
  /** 创建使用默认参数的 Slider。 */
  public static new(): Slider {
    return SliderInstance.wrap(
      checkSdkReturn(Raw.Slider.new(), 'Slider.new .emmylua/Slider.d.lua:14 #1', {
        kind: 'Slider',
        classes: ['Slider'],
      }),
    )
  }
}
/** 以 SliderInstance 访问 Slider 的属性和实例方法。 */
export type Slider = SliderInstance
/** 创建使用默认参数的 Slider。 */
export function Slider(): Slider {
  return SliderInstance.wrap(
    checkSdkReturn(Raw.Slider(), 'Slider .emmylua/Slider.d.lua:6 #1', {
      kind: 'Slider',
      classes: ['Slider'],
    }),
  )
}

/**
 * Tool tip，继承自 UIElement。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ToolTipInstance {
  /** @internal */
  public readonly native: Raw.ToolTip
  private constructor(value: Raw.ToolTip) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ToolTip): ToolTipInstance {
    return new ToolTipInstance(value)
  }
  /** The ToolTip delay. */
  public get delay(): number {
    return this.native.delay
  }
  /** Set the ToolTip delay. */
  public set delay(value: number) {
    this.native.delay = value
  }
  /** Set ToolTip delay. */
  public SetDelay(delay: number): void {
    const [result] = this.native.SetDelay(delay)
    checkSdkReturn(result, 'ToolTip:SetDelay .emmylua/ToolTip.d.lua:14 #1', {
      kind: 'nil',
    })
  }
  /** Return ToolTip delay. */
  public GetDelay(): number {
    return checkSdkReturn(this.native.GetDelay(), 'ToolTip:GetDelay .emmylua/ToolTip.d.lua:17 #1', {
      kind: 'number',
    })
  }
  /** 创建使用默认参数的 ToolTip。 */
  public static new(): ToolTip {
    return ToolTipInstance.wrap(
      checkSdkReturn(Raw.ToolTip.new(), 'ToolTip.new .emmylua/ToolTip.d.lua:10 #1', {
        kind: 'ToolTip',
        classes: ['ToolTip'],
      }),
    )
  }
}
/** 以 ToolTipInstance 访问 ToolTip 的属性和实例方法。 */
export type ToolTip = ToolTipInstance
/** 创建使用默认参数的 ToolTip。 */
export function ToolTip(): ToolTip {
  return ToolTipInstance.wrap(
    checkSdkReturn(Raw.ToolTip(), 'ToolTip .emmylua/ToolTip.d.lua:6 #1', {
      kind: 'ToolTip',
      classes: ['ToolTip'],
    }),
  )
}

/**
 * 支持选中状态的界面元素。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class UISelectableInstance {
  /** @internal */
  public readonly native: Raw.UISelectable
  private constructor(value: Raw.UISelectable) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.UISelectable): UISelectableInstance {
    return new UISelectableInstance(value)
  }
  /** The UISelectable selection color. */
  public get selectionColor(): Color {
    return ColorInstance.wrap(this.native.selectionColor)
  }
  /** Set the UISelectable selection color. */
  public set selectionColor(value: Color) {
    this.native.selectionColor = value.native
  }
  /** The UISelectable hover color. */
  public get hoverColor(): Color {
    return ColorInstance.wrap(this.native.hoverColor)
  }
  /** Set the UISelectable hover color. */
  public set hoverColor(value: Color) {
    this.native.hoverColor = value.native
  }
  /** Set UISelectable selection color. */
  public SetSelectionColor(color: Color): void {
    const [result] = this.native.SetSelectionColor(color.native)
    checkSdkReturn(result, 'UISelectable:SetSelectionColor .emmylua/UISelectable.d.lua:15 #1', {
      kind: 'nil',
    })
  }
  /** Set UISelectable hover color. */
  public SetHoverColor(color: Color): void {
    const [result] = this.native.SetHoverColor(color.native)
    checkSdkReturn(result, 'UISelectable:SetHoverColor .emmylua/UISelectable.d.lua:19 #1', {
      kind: 'nil',
    })
  }
  /** Return UISelectable selection color. */
  public GetSelectionColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetSelectionColor(),
        'UISelectable:GetSelectionColor .emmylua/UISelectable.d.lua:22 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Return UISelectable hover color. */
  public GetHoverColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetHoverColor(),
        'UISelectable:GetHoverColor .emmylua/UISelectable.d.lua:25 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** 创建使用默认参数的 UISelectable。 */
  public static new(): UISelectable {
    return UISelectableInstance.wrap(
      checkSdkReturn(Raw.UISelectable.new(), 'UISelectable.new .emmylua/UISelectable.d.lua:11 #1', {
        kind: 'UISelectable',
        classes: ['UISelectable', 'Text'],
      }),
    )
  }
}
/** 支持选中状态的界面元素。 */
export type UISelectable = UISelectableInstance
/** 创建使用默认参数的 UISelectable。 */
export function UISelectable(): UISelectable {
  return UISelectableInstance.wrap(
    checkSdkReturn(Raw.UISelectable(), 'UISelectable .emmylua/UISelectable.d.lua:6 #1', {
      kind: 'UISelectable',
      classes: ['UISelectable', 'Text'],
    }),
  )
}

/**
 * View3D，继承自 Window。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class View3DInstance {
  /** @internal */
  public readonly native: Raw.View3D
  private constructor(value: Raw.View3D) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.View3D): View3DInstance {
    return new View3DInstance(value)
  }
  /** The View3D format. */
  public get format(): number {
    return this.native.format
  }
  /** Set the View3D format. */
  public set format(value: number) {
    this.native.format = value
  }
  /** Whether auto update is enabled for View3D. */
  public get autoUpdate(): boolean {
    return this.native.autoUpdate
  }
  /** Enable or disable auto update for View3D. */
  public set autoUpdate(value: boolean) {
    this.native.autoUpdate = value
  }
  /** Set View3D view. */
  public SetView(scene: Scene, camera: Camera, ...options: [ownScene?: boolean]): void {
    const [result] = this.native.SetView(scene.native, camera.native, ...options)
    checkSdkReturn(result, 'View3D:SetView .emmylua/View3D.d.lua:17 #1', { kind: 'nil' })
  }
  /** Set View3D format. */
  public SetFormat(format: number): void {
    const [result] = this.native.SetFormat(format)
    checkSdkReturn(result, 'View3D:SetFormat .emmylua/View3D.d.lua:21 #1', {
      kind: 'nil',
    })
  }
  /** Set View3D auto update. */
  public SetAutoUpdate(enable: boolean): void {
    const [result] = this.native.SetAutoUpdate(enable)
    checkSdkReturn(result, 'View3D:SetAutoUpdate .emmylua/View3D.d.lua:25 #1', { kind: 'nil' })
  }
  /** Queue View3D update. */
  public QueueUpdate(): void {
    const [result] = this.native.QueueUpdate()
    checkSdkReturn(result, 'View3D:QueueUpdate .emmylua/View3D.d.lua:28 #1', {
      kind: 'nil',
    })
  }
  /** Return View3D format. */
  public GetFormat(): number {
    return checkSdkReturn(this.native.GetFormat(), 'View3D:GetFormat .emmylua/View3D.d.lua:31 #1', {
      kind: 'integer',
    })
  }
  /** Return View3D auto update. */
  public GetAutoUpdate(): boolean {
    return checkSdkReturn(
      this.native.GetAutoUpdate(),
      'View3D:GetAutoUpdate .emmylua/View3D.d.lua:34 #1',
      { kind: 'boolean' },
    )
  }
  /** 返回当前对象所属的场景。 */
  public GetScene(): Scene {
    return SceneInstance.wrap(
      checkSdkReturn(this.native.GetScene(), 'View3D:GetScene .emmylua/View3D.d.lua:37 #1', {
        kind: 'Scene',
        classes: ['Scene'],
      }),
    )
  }
  /** Return View3D camera node. */
  public GetCameraNode(): Node {
    return NodeInstance.wrap(
      checkSdkReturn(
        this.native.GetCameraNode(),
        'View3D:GetCameraNode .emmylua/View3D.d.lua:40 #1',
        { kind: 'Node', classes: ['Node', 'Scene'] },
      ),
    )
  }
  /** Return View3D render texture. */
  public GetRenderTexture(): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(
        this.native.GetRenderTexture(),
        'View3D:GetRenderTexture .emmylua/View3D.d.lua:43 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  /** Return View3D depth texture. */
  public GetDepthTexture(): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(
        this.native.GetDepthTexture(),
        'View3D:GetDepthTexture .emmylua/View3D.d.lua:46 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  /** 按索引读取渲染视口，首个视口的索引为 0。 */
  public GetViewport(): Viewport {
    return ViewportInstance.wrap(
      checkSdkReturn(this.native.GetViewport(), 'View3D:GetViewport .emmylua/View3D.d.lua:49 #1', {
        kind: 'Viewport',
        classes: ['Viewport'],
      }),
    )
  }
  /** 创建使用默认参数的 View3D。 */
  public static new(): View3D {
    return View3DInstance.wrap(
      checkSdkReturn(Raw.View3D.new(), 'View3D.new .emmylua/View3D.d.lua:11 #1', {
        kind: 'View3D',
        classes: ['View3D'],
      }),
    )
  }
}
/** 以 View3DInstance 访问 View3D 的属性和实例方法。 */
export type View3D = View3DInstance
/** 创建使用默认参数的 View3D。 */
export function View3D(): View3D {
  return View3DInstance.wrap(
    checkSdkReturn(Raw.View3D(), 'View3D .emmylua/View3D.d.lua:6 #1', {
      kind: 'View3D',
      classes: ['View3D'],
    }),
  )
}

/**
 * Window，继承自 BorderImage。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class WindowInstance {
  /** @internal */
  public readonly native: Raw.Window
  private constructor(value: Raw.Window) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Window): WindowInstance {
    return new WindowInstance(value)
  }
  /** 是否允许移动。 */
  public get movable(): boolean {
    return this.native.movable
  }
  /** Enable or disable movable for Window. */
  public set movable(value: boolean) {
    this.native.movable = value
  }
  /** 是否允许调整窗口大小。 */
  public get resizable(): boolean {
    return this.native.resizable
  }
  /** Enable or disable resizable for Window. */
  public set resizable(value: boolean) {
    this.native.resizable = value
  }
  /** Whether fixed width resizing is enabled for Window. */
  public get fixedWidthResizing(): boolean {
    return this.native.fixedWidthResizing
  }
  /** Enable or disable fixed width resizing for Window. */
  public set fixedWidthResizing(value: boolean) {
    this.native.fixedWidthResizing = value
  }
  /** Whether fixed height resizing is enabled for Window. */
  public get fixedHeightResizing(): boolean {
    return this.native.fixedHeightResizing
  }
  /** Enable or disable fixed height resizing for Window. */
  public set fixedHeightResizing(value: boolean) {
    this.native.fixedHeightResizing = value
  }
  /** The Window resize border. */
  public get resizeBorder(): IntRect {
    return IntRectInstance.wrap(this.native.resizeBorder)
  }
  /** Set the Window resize border. */
  public set resizeBorder(value: IntRect) {
    this.native.resizeBorder = value.native
  }
  /** 是否处于模态状态。 */
  public get modal(): boolean {
    return this.native.modal
  }
  /** Enable or disable modal for Window. */
  public set modal(value: boolean) {
    this.native.modal = value
  }
  /** The Window modal shade color. */
  public get modalShadeColor(): Color {
    return ColorInstance.wrap(this.native.modalShadeColor)
  }
  /** Set the Window modal shade color. */
  public set modalShadeColor(value: Color) {
    this.native.modalShadeColor = value.native
  }
  /** The Window modal frame color. */
  public get modalFrameColor(): Color {
    return ColorInstance.wrap(this.native.modalFrameColor)
  }
  /** Set the Window modal frame color. */
  public set modalFrameColor(value: Color) {
    this.native.modalFrameColor = value.native
  }
  /** The Window modal frame size. */
  public get modalFrameSize(): IntVector2 {
    return IntVector2Instance.wrap(this.native.modalFrameSize)
  }
  /** Set the Window modal frame size. */
  public set modalFrameSize(value: IntVector2) {
    this.native.modalFrameSize = value.native
  }
  /** Whether modal auto dismiss is enabled for Window. */
  public get modalAutoDismiss(): boolean {
    return this.native.modalAutoDismiss
  }
  /** Enable or disable modal auto dismiss for Window. */
  public set modalAutoDismiss(value: boolean) {
    this.native.modalAutoDismiss = value
  }
  /** Set Window movable. */
  public SetMovable(enable: boolean): void {
    const [result] = this.native.SetMovable(enable)
    checkSdkReturn(result, 'Window:SetMovable .emmylua/Window.d.lua:47 #1', { kind: 'nil' })
  }
  /** Set Window resizable. */
  public SetResizable(enable: boolean): void {
    const [result] = this.native.SetResizable(enable)
    checkSdkReturn(result, 'Window:SetResizable .emmylua/Window.d.lua:51 #1', { kind: 'nil' })
  }
  /** Set Window fixed width resizing. */
  public SetFixedWidthResizing(enable: boolean): void {
    const [result] = this.native.SetFixedWidthResizing(enable)
    checkSdkReturn(result, 'Window:SetFixedWidthResizing .emmylua/Window.d.lua:55 #1', {
      kind: 'nil',
    })
  }
  /** Set Window fixed height resizing. */
  public SetFixedHeightResizing(enable: boolean): void {
    const [result] = this.native.SetFixedHeightResizing(enable)
    checkSdkReturn(result, 'Window:SetFixedHeightResizing .emmylua/Window.d.lua:59 #1', {
      kind: 'nil',
    })
  }
  /** Set Window resize border. */
  public SetResizeBorder(rect: IntRect): void {
    const [result] = this.native.SetResizeBorder(rect.native)
    checkSdkReturn(result, 'Window:SetResizeBorder .emmylua/Window.d.lua:63 #1', { kind: 'nil' })
  }
  /** Set Window modal. */
  public SetModal(modal: boolean): void {
    const [result] = this.native.SetModal(modal)
    checkSdkReturn(result, 'Window:SetModal .emmylua/Window.d.lua:67 #1', {
      kind: 'nil',
    })
  }
  /** Set Window modal shade color. */
  public SetModalShadeColor(color: Color): void {
    const [result] = this.native.SetModalShadeColor(color.native)
    checkSdkReturn(result, 'Window:SetModalShadeColor .emmylua/Window.d.lua:71 #1', { kind: 'nil' })
  }
  /** Set Window modal frame color. */
  public SetModalFrameColor(color: Color): void {
    const [result] = this.native.SetModalFrameColor(color.native)
    checkSdkReturn(result, 'Window:SetModalFrameColor .emmylua/Window.d.lua:75 #1', { kind: 'nil' })
  }
  /** Set Window modal frame size. */
  public SetModalFrameSize(size: IntVector2): void {
    const [result] = this.native.SetModalFrameSize(size.native)
    checkSdkReturn(result, 'Window:SetModalFrameSize .emmylua/Window.d.lua:79 #1', { kind: 'nil' })
  }
  /** Set Window modal auto dismiss. */
  public SetModalAutoDismiss(enable: boolean): void {
    const [result] = this.native.SetModalAutoDismiss(enable)
    checkSdkReturn(result, 'Window:SetModalAutoDismiss .emmylua/Window.d.lua:83 #1', {
      kind: 'nil',
    })
  }
  /** 判断是否允许移动。 */
  public IsMovable(): boolean {
    return checkSdkReturn(this.native.IsMovable(), 'Window:IsMovable .emmylua/Window.d.lua:86 #1', {
      kind: 'boolean',
    })
  }
  /** 判断是否允许调整窗口大小。 */
  public IsResizable(): boolean {
    return checkSdkReturn(
      this.native.IsResizable(),
      'Window:IsResizable .emmylua/Window.d.lua:89 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Window fixed width resizing. */
  public GetFixedWidthResizing(): boolean {
    return checkSdkReturn(
      this.native.GetFixedWidthResizing(),
      'Window:GetFixedWidthResizing .emmylua/Window.d.lua:92 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Window fixed height resizing. */
  public GetFixedHeightResizing(): boolean {
    return checkSdkReturn(
      this.native.GetFixedHeightResizing(),
      'Window:GetFixedHeightResizing .emmylua/Window.d.lua:95 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Window resize border. */
  public GetResizeBorder(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.GetResizeBorder(),
        'Window:GetResizeBorder .emmylua/Window.d.lua:98 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  /** 判断是否处于模态状态。 */
  public IsModal(): boolean {
    return checkSdkReturn(this.native.IsModal(), 'Window:IsModal .emmylua/Window.d.lua:101 #1', {
      kind: 'boolean',
    })
  }
  /** Return Window modal shade color. */
  public GetModalShadeColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetModalShadeColor(),
        'Window:GetModalShadeColor .emmylua/Window.d.lua:104 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Return Window modal frame color. */
  public GetModalFrameColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetModalFrameColor(),
        'Window:GetModalFrameColor .emmylua/Window.d.lua:107 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  /** Return Window modal frame size. */
  public GetModalFrameSize(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetModalFrameSize(),
        'Window:GetModalFrameSize .emmylua/Window.d.lua:110 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  /** Return Window modal auto dismiss. */
  public GetModalAutoDismiss(): boolean {
    return checkSdkReturn(
      this.native.GetModalAutoDismiss(),
      'Window:GetModalAutoDismiss .emmylua/Window.d.lua:113 #1',
      { kind: 'boolean' },
    )
  }
  /** 创建使用默认参数的 Window。 */
  public static new(): Window {
    return WindowInstance.wrap(
      checkSdkReturn(Raw.Window.new(), 'Window.new .emmylua/Window.d.lua:43 #1', {
        kind: 'Window',
        classes: ['Window', 'View3D'],
      }),
    )
  }
}
/** 以 WindowInstance 访问 Window 的属性和实例方法。 */
export type Window = WindowInstance
/** 创建使用默认参数的 Window。 */
export function Window(): Window {
  return WindowInstance.wrap(
    checkSdkReturn(Raw.Window(), 'Window .emmylua/Window.d.lua:30 #1', {
      kind: 'Window',
      classes: ['Window', 'View3D'],
    }),
  )
}
/** Return UI. */
export function GetUI(): UI {
  return UIInstance.wrap(
    checkSdkReturn(Raw.GetUI(), 'GetUI .emmylua/UI.d.lua:255 #1', { kind: 'UI', classes: ['UI'] }),
  )
}

/**
 * Hierarchy container，继承自 UIElement。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class HierarchyContainerInstance {
  /** @internal */
  public readonly native: Raw.HierarchyContainer
  private constructor(value: Raw.HierarchyContainer) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.HierarchyContainer): HierarchyContainerInstance {
    return new HierarchyContainerInstance(value)
  }
}
/** 以 HierarchyContainerInstance 访问 HierarchyContainer 的属性和实例方法。 */
export type HierarchyContainer = HierarchyContainerInstance
/** 按控件类型名确定子控件的返回类型。 */
interface ChildTypes {
  /** 以类型名 BorderImage 查询时返回的子控件类型。 */
  readonly BorderImage: BorderImage
  /** 以类型名 Button 查询时返回的子控件类型。 */
  readonly Button: Button
  /** 以类型名 CheckBox 查询时返回的子控件类型。 */
  readonly CheckBox: CheckBox
  /** 以类型名 Cursor 查询时返回的子控件类型。 */
  readonly Cursor: Cursor
  /** 以类型名 DropDownList 查询时返回的子控件类型。 */
  readonly DropDownList: DropDownList
  /** 以类型名 HierarchyContainer 查询时返回的子控件类型。 */
  readonly HierarchyContainer: HierarchyContainer
  /** 以类型名 LineEdit 查询时返回的子控件类型。 */
  readonly LineEdit: LineEdit
  /** 以类型名 ListView 查询时返回的子控件类型。 */
  readonly ListView: ListView
  /** 以类型名 Menu 查询时返回的子控件类型。 */
  readonly Menu: Menu
  /** 以类型名 ProgressBar 查询时返回的子控件类型。 */
  readonly ProgressBar: ProgressBar
  /** 以类型名 ScrollBar 查询时返回的子控件类型。 */
  readonly ScrollBar: ScrollBar
  /** 以类型名 ScrollView 查询时返回的子控件类型。 */
  readonly ScrollView: ScrollView
  /** 以类型名 Slider 查询时返回的子控件类型。 */
  readonly Slider: Slider
  /** 以类型名 Sprite 查询时返回的子控件类型。 */
  readonly Sprite: Sprite
  /** 以类型名 Text 查询时返回的子控件类型。 */
  readonly Text: Text
  /** 以类型名 ToolTip 查询时返回的子控件类型。 */
  readonly ToolTip: ToolTip
  /** 以类型名 UIElement 查询时返回的子控件类型。 */
  readonly UIElement: UIElement
  /** 以类型名 UISelectable 查询时返回的子控件类型。 */
  readonly UISelectable: UISelectable
  /** 以类型名 View3D 查询时返回的子控件类型。 */
  readonly View3D: View3D
  /** 以类型名 Window 查询时返回的子控件类型。 */
  readonly Window: Window
}

/**
 * Create UI child.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function CreateUIChild<K extends keyof ChildTypes>(
  value: UIElement,
  type: K,
  ...options: [name?: string, index?: number]
): ChildTypes[K]
export function CreateUIChild(
  value: UIElement,
  type: keyof ChildTypes,
  ...options: [name?: string, index?: number]
) {
  switch (type) {
    case 'BorderImage':
      return BorderImageInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('BorderImage', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          {
            kind: 'BorderImage',
            classes: [
              'BorderImage',
              'Button',
              'CheckBox',
              'Cursor',
              'DropDownList',
              'LineEdit',
              'Menu',
              'ProgressBar',
              'ScrollBar',
              'Slider',
              'View3D',
              'Window',
            ],
          },
        ),
      )
    case 'Button':
      return ButtonInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('Button', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'Button', classes: ['Button', 'DropDownList', 'Menu'] },
        ),
      )
    case 'CheckBox':
      return CheckBoxInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('CheckBox', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'CheckBox', classes: ['CheckBox'] },
        ),
      )
    case 'Cursor':
      return CursorInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('Cursor', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'Cursor', classes: ['Cursor'] },
        ),
      )
    case 'DropDownList':
      return DropDownListInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('DropDownList', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'DropDownList', classes: ['DropDownList'] },
        ),
      )
    case 'HierarchyContainer':
      return HierarchyContainerInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('HierarchyContainer', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'HierarchyContainer', classes: ['HierarchyContainer'] },
        ),
      )
    case 'LineEdit':
      return LineEditInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('LineEdit', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'LineEdit', classes: ['LineEdit'] },
        ),
      )
    case 'ListView':
      return ListViewInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('ListView', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'ListView', classes: ['ListView'] },
        ),
      )
    case 'Menu':
      return MenuInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('Menu', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'Menu', classes: ['Menu', 'DropDownList'] },
        ),
      )
    case 'ProgressBar':
      return ProgressBarInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('ProgressBar', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'ProgressBar', classes: ['ProgressBar'] },
        ),
      )
    case 'ScrollBar':
      return ScrollBarInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('ScrollBar', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'ScrollBar', classes: ['ScrollBar'] },
        ),
      )
    case 'ScrollView':
      return ScrollViewInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('ScrollView', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'ScrollView', classes: ['ScrollView', 'ListView'] },
        ),
      )
    case 'Slider':
      return SliderInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('Slider', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'Slider', classes: ['Slider'] },
        ),
      )
    case 'Sprite':
      return SpriteInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('Sprite', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'Sprite', classes: ['Sprite'] },
        ),
      )
    case 'Text':
      return TextInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('Text', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'Text', classes: ['Text'] },
        ),
      )
    case 'ToolTip':
      return ToolTipInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('ToolTip', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'ToolTip', classes: ['ToolTip'] },
        ),
      )
    case 'UIElement':
      return UIElementInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('UIElement', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          {
            kind: 'UIElement',
            classes: [
              'UIElement',
              'BorderImage',
              'Button',
              'CheckBox',
              'Cursor',
              'DropDownList',
              'LineEdit',
              'HierarchyContainer',
              'ListView',
              'Menu',
              'ProgressBar',
              'ScrollBar',
              'ScrollView',
              'Slider',
              'Sprite',
              'Text',
              'ToolTip',
              'UISelectable',
              'View3D',
              'Window',
            ],
          },
        ),
      )
    case 'UISelectable':
      return UISelectableInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('UISelectable', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'UISelectable', classes: ['UISelectable', 'Text'] },
        ),
      )
    case 'View3D':
      return View3DInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('View3D', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'View3D', classes: ['View3D'] },
        ),
      )
    case 'Window':
      return WindowInstance.wrap(
        checkSdkReturn(
          value.native.CreateChild('Window', ...options),
          'UIElement:CreateChild .emmylua/UIElement.d.lua:147 #1',
          { kind: 'Window', classes: ['Window', 'View3D'] },
        ),
      )
  }
}
