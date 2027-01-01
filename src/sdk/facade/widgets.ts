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
  public get root(): UIElement {
    return UIElementInstance.wrap(this.native.root)
  }
  public get rootModalElement(): UIElement {
    return UIElementInstance.wrap(this.native.rootModalElement)
  }
  public get cursor(): Cursor {
    return CursorInstance.wrap(this.native.cursor)
  }
  public set cursor(value: Cursor) {
    this.native.cursor = value.native
  }
  public get cursorPosition(): IntVector2 {
    return IntVector2Instance.wrap(this.native.cursorPosition)
  }
  public get focusElement(): UIElement {
    return UIElementInstance.wrap(this.native.focusElement)
  }
  public get frontElement(): UIElement {
    return UIElementInstance.wrap(this.native.frontElement)
  }
  public get clipboardText(): string {
    return this.native.clipboardText
  }
  public set clipboardText(value: string) {
    this.native.clipboardText = value
  }
  public get doubleClickInterval(): number {
    return this.native.doubleClickInterval
  }
  public set doubleClickInterval(value: number) {
    this.native.doubleClickInterval = value
  }
  public get dragBeginInterval(): number {
    return this.native.dragBeginInterval
  }
  public set dragBeginInterval(value: number) {
    this.native.dragBeginInterval = value
  }
  public get dragBeginDistance(): number {
    return this.native.dragBeginDistance
  }
  public set dragBeginDistance(value: number) {
    this.native.dragBeginDistance = value
  }
  public get defaultToolTipDelay(): number {
    return this.native.defaultToolTipDelay
  }
  public set defaultToolTipDelay(value: number) {
    this.native.defaultToolTipDelay = value
  }
  public get maxFontTextureSize(): number {
    return this.native.maxFontTextureSize
  }
  public set maxFontTextureSize(value: number) {
    this.native.maxFontTextureSize = value
  }
  public get nonFocusedMouseWheel(): boolean {
    return this.native.nonFocusedMouseWheel
  }
  public set nonFocusedMouseWheel(value: boolean) {
    this.native.nonFocusedMouseWheel = value
  }
  public get useSystemClipboard(): boolean {
    return this.native.useSystemClipboard
  }
  public set useSystemClipboard(value: boolean) {
    this.native.useSystemClipboard = value
  }
  public get useScreenKeyboard(): boolean {
    return this.native.useScreenKeyboard
  }
  public set useScreenKeyboard(value: boolean) {
    this.native.useScreenKeyboard = value
  }
  public get useMutableGlyphs(): boolean {
    return this.native.useMutableGlyphs
  }
  public set useMutableGlyphs(value: boolean) {
    this.native.useMutableGlyphs = value
  }
  public get forceAutoHint(): boolean {
    return this.native.forceAutoHint
  }
  public set forceAutoHint(value: boolean) {
    this.native.forceAutoHint = value
  }
  public get fontHintLevel(): number {
    return this.native.fontHintLevel
  }
  public set fontHintLevel(value: number) {
    this.native.fontHintLevel = value
  }
  public get fontSubpixelThreshold(): number {
    return this.native.fontSubpixelThreshold
  }
  public set fontSubpixelThreshold(value: number) {
    this.native.fontSubpixelThreshold = value
  }
  public get fontOversampling(): number {
    return this.native.fontOversampling
  }
  public set fontOversampling(value: number) {
    this.native.fontOversampling = value
  }
  public get modalElement(): boolean {
    return this.native.modalElement
  }
  public get scale(): Vector2 {
    return Vector2Instance.wrap(this.native.scale)
  }
  public set scale(value: Vector2) {
    this.native.scale = value.native
  }
  public get customSize(): IntVector2 {
    return IntVector2Instance.wrap(this.native.customSize)
  }
  public set customSize(value: IntVector2) {
    this.native.customSize = value.native
  }
  public SetCursor(cursor: Cursor): void {
    checkSdkReturn(this.native.SetCursor(cursor.native), 'UI:SetCursor .emmylua/UI.d.lua:42 #1', {
      kind: 'nil',
    })
  }
  public SetFocusElement(element: UIElement, ...options: [byKey?: boolean]): void {
    checkSdkReturn(
      this.native.SetFocusElement(element.native, ...options),
      'UI:SetFocusElement .emmylua/UI.d.lua:47 #1',
      { kind: 'nil' },
    )
  }
  public SetModalElement(modalElement: UIElement, enable: boolean): boolean {
    return checkSdkReturn(
      this.native.SetModalElement(modalElement.native, enable),
      'UI:SetModalElement .emmylua/UI.d.lua:52 #1',
      { kind: 'boolean' },
    )
  }
  public Clear(): void {
    checkSdkReturn(this.native.Clear(), 'UI:Clear .emmylua/UI.d.lua:55 #1', { kind: 'nil' })
  }
  public DebugDraw(element: UIElement): void {
    checkSdkReturn(this.native.DebugDraw(element.native), 'UI:DebugDraw .emmylua/UI.d.lua:59 #1', {
      kind: 'nil',
    })
  }
  public SaveLayout(dest: Serializer, element: UIElement): boolean {
    return checkSdkReturn(
      this.native.SaveLayout(dest.native, element.native),
      'UI:SaveLayout .emmylua/UI.d.lua:79 #1',
      { kind: 'boolean' },
    )
  }
  public SetClipboardText(text: string): void {
    checkSdkReturn(
      this.native.SetClipboardText(text),
      'UI:SetClipboardText .emmylua/UI.d.lua:83 #1',
      { kind: 'nil' },
    )
  }
  public SetDoubleClickInterval(interval: number): void {
    checkSdkReturn(
      this.native.SetDoubleClickInterval(interval),
      'UI:SetDoubleClickInterval .emmylua/UI.d.lua:87 #1',
      { kind: 'nil' },
    )
  }
  public SetMaxDoubleClickDistance(pixels: number): void {
    checkSdkReturn(
      this.native.SetMaxDoubleClickDistance(pixels),
      'UI:SetMaxDoubleClickDistance .emmylua/UI.d.lua:91 #1',
      { kind: 'nil' },
    )
  }
  public SetDragBeginInterval(interval: number): void {
    checkSdkReturn(
      this.native.SetDragBeginInterval(interval),
      'UI:SetDragBeginInterval .emmylua/UI.d.lua:95 #1',
      { kind: 'nil' },
    )
  }
  public SetDragBeginDistance(pixels: number): void {
    checkSdkReturn(
      this.native.SetDragBeginDistance(pixels),
      'UI:SetDragBeginDistance .emmylua/UI.d.lua:99 #1',
      { kind: 'nil' },
    )
  }
  public SetDefaultToolTipDelay(delay: number): void {
    checkSdkReturn(
      this.native.SetDefaultToolTipDelay(delay),
      'UI:SetDefaultToolTipDelay .emmylua/UI.d.lua:103 #1',
      { kind: 'nil' },
    )
  }
  public SetMaxFontTextureSize(size: number): void {
    checkSdkReturn(
      this.native.SetMaxFontTextureSize(size),
      'UI:SetMaxFontTextureSize .emmylua/UI.d.lua:107 #1',
      { kind: 'nil' },
    )
  }
  public SetNonFocusedMouseWheel(nonFocusedMouseWheel: boolean): void {
    checkSdkReturn(
      this.native.SetNonFocusedMouseWheel(nonFocusedMouseWheel),
      'UI:SetNonFocusedMouseWheel .emmylua/UI.d.lua:111 #1',
      { kind: 'nil' },
    )
  }
  public SetUseSystemClipboard(enable: boolean): void {
    checkSdkReturn(
      this.native.SetUseSystemClipboard(enable),
      'UI:SetUseSystemClipboard .emmylua/UI.d.lua:115 #1',
      { kind: 'nil' },
    )
  }
  public SetUseScreenKeyboard(enable: boolean): void {
    checkSdkReturn(
      this.native.SetUseScreenKeyboard(enable),
      'UI:SetUseScreenKeyboard .emmylua/UI.d.lua:119 #1',
      { kind: 'nil' },
    )
  }
  public SetUseMutableGlyphs(enable: boolean): void {
    checkSdkReturn(
      this.native.SetUseMutableGlyphs(enable),
      'UI:SetUseMutableGlyphs .emmylua/UI.d.lua:123 #1',
      { kind: 'nil' },
    )
  }
  public SetForceAutoHint(enable: boolean): void {
    checkSdkReturn(
      this.native.SetForceAutoHint(enable),
      'UI:SetForceAutoHint .emmylua/UI.d.lua:127 #1',
      { kind: 'nil' },
    )
  }
  public SetFontHintLevel(level: number): void {
    checkSdkReturn(
      this.native.SetFontHintLevel(level),
      'UI:SetFontHintLevel .emmylua/UI.d.lua:131 #1',
      { kind: 'nil' },
    )
  }
  public SetFontSubpixelThreshold(threshold: number): void {
    checkSdkReturn(
      this.native.SetFontSubpixelThreshold(threshold),
      'UI:SetFontSubpixelThreshold .emmylua/UI.d.lua:135 #1',
      { kind: 'nil' },
    )
  }
  public SetFontOversampling(limit: number): void {
    checkSdkReturn(
      this.native.SetFontOversampling(limit),
      'UI:SetFontOversampling .emmylua/UI.d.lua:139 #1',
      { kind: 'nil' },
    )
  }
  public SetScale(scale: Vector2): void {
    checkSdkReturn(this.native.SetScale(scale.native), 'UI:SetScale .emmylua/UI.d.lua:143 #1', {
      kind: 'nil',
    })
  }
  public SetWidth(width: number): void {
    checkSdkReturn(this.native.SetWidth(width), 'UI:SetWidth .emmylua/UI.d.lua:147 #1', {
      kind: 'nil',
    })
  }
  public SetHeight(height: number): void {
    checkSdkReturn(this.native.SetHeight(height), 'UI:SetHeight .emmylua/UI.d.lua:151 #1', {
      kind: 'nil',
    })
  }
  public SetCustomSize(size: IntVector2): void {
    checkSdkReturn(
      this.native.SetCustomSize(size.native),
      'UI:SetCustomSize .emmylua/UI.d.lua:155 #1',
      { kind: 'nil' },
    )
  }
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
  public GetCursor(): Cursor {
    return CursorInstance.wrap(
      checkSdkReturn(this.native.GetCursor(), 'UI:GetCursor .emmylua/UI.d.lua:169 #1', {
        kind: 'Cursor',
        classes: ['Cursor'],
      }),
    )
  }
  public GetCursorPosition(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetCursorPosition(),
        'UI:GetCursorPosition .emmylua/UI.d.lua:172 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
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
  public GetClipboardText(): string {
    return checkSdkReturn(
      this.native.GetClipboardText(),
      'UI:GetClipboardText .emmylua/UI.d.lua:196 #1',
      { kind: 'string' },
    )
  }
  public GetDoubleClickInterval(): number {
    return checkSdkReturn(
      this.native.GetDoubleClickInterval(),
      'UI:GetDoubleClickInterval .emmylua/UI.d.lua:199 #1',
      { kind: 'number' },
    )
  }
  public GetMaxDoubleClickDistance(): number {
    return checkSdkReturn(
      this.native.GetMaxDoubleClickDistance(),
      'UI:GetMaxDoubleClickDistance .emmylua/UI.d.lua:202 #1',
      { kind: 'number' },
    )
  }
  public GetDragBeginInterval(): number {
    return checkSdkReturn(
      this.native.GetDragBeginInterval(),
      'UI:GetDragBeginInterval .emmylua/UI.d.lua:205 #1',
      { kind: 'number' },
    )
  }
  public GetDragBeginDistance(): number {
    return checkSdkReturn(
      this.native.GetDragBeginDistance(),
      'UI:GetDragBeginDistance .emmylua/UI.d.lua:208 #1',
      { kind: 'integer' },
    )
  }
  public GetDefaultToolTipDelay(): number {
    return checkSdkReturn(
      this.native.GetDefaultToolTipDelay(),
      'UI:GetDefaultToolTipDelay .emmylua/UI.d.lua:211 #1',
      { kind: 'number' },
    )
  }
  public GetMaxFontTextureSize(): number {
    return checkSdkReturn(
      this.native.GetMaxFontTextureSize(),
      'UI:GetMaxFontTextureSize .emmylua/UI.d.lua:214 #1',
      { kind: 'integer' },
    )
  }
  public IsNonFocusedMouseWheel(): boolean {
    return checkSdkReturn(
      this.native.IsNonFocusedMouseWheel(),
      'UI:IsNonFocusedMouseWheel .emmylua/UI.d.lua:217 #1',
      { kind: 'boolean' },
    )
  }
  public GetUseSystemClipboard(): boolean {
    return checkSdkReturn(
      this.native.GetUseSystemClipboard(),
      'UI:GetUseSystemClipboard .emmylua/UI.d.lua:220 #1',
      { kind: 'boolean' },
    )
  }
  public GetUseScreenKeyboard(): boolean {
    return checkSdkReturn(
      this.native.GetUseScreenKeyboard(),
      'UI:GetUseScreenKeyboard .emmylua/UI.d.lua:223 #1',
      { kind: 'boolean' },
    )
  }
  public GetUseMutableGlyphs(): boolean {
    return checkSdkReturn(
      this.native.GetUseMutableGlyphs(),
      'UI:GetUseMutableGlyphs .emmylua/UI.d.lua:226 #1',
      { kind: 'boolean' },
    )
  }
  public GetForceAutoHint(): boolean {
    return checkSdkReturn(
      this.native.GetForceAutoHint(),
      'UI:GetForceAutoHint .emmylua/UI.d.lua:229 #1',
      { kind: 'boolean' },
    )
  }
  public GetFontHintLevel(): number {
    return checkSdkReturn(
      this.native.GetFontHintLevel(),
      'UI:GetFontHintLevel .emmylua/UI.d.lua:232 #1',
      { kind: 'integer' },
    )
  }
  public GetFontSubpixelThreshold(): number {
    return checkSdkReturn(
      this.native.GetFontSubpixelThreshold(),
      'UI:GetFontSubpixelThreshold .emmylua/UI.d.lua:235 #1',
      { kind: 'number' },
    )
  }
  public GetFontOversampling(): number {
    return checkSdkReturn(
      this.native.GetFontOversampling(),
      'UI:GetFontOversampling .emmylua/UI.d.lua:238 #1',
      { kind: 'integer' },
    )
  }
  public HasModalElement(): boolean {
    return checkSdkReturn(
      this.native.HasModalElement(),
      'UI:HasModalElement .emmylua/UI.d.lua:241 #1',
      { kind: 'boolean' },
    )
  }
  public IsDragging(): boolean {
    return checkSdkReturn(this.native.IsDragging(), 'UI:IsDragging .emmylua/UI.d.lua:244 #1', {
      kind: 'boolean',
    })
  }
  public GetScale(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.GetScale(), 'UI:GetScale .emmylua/UI.d.lua:247 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  public GetCustomSize(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(this.native.GetCustomSize(), 'UI:GetCustomSize .emmylua/UI.d.lua:250 #1', {
        kind: 'IntVector2',
        classes: ['IntVector2'],
      }),
    )
  }
  public LoadLayout(source: File): UIElement
  public LoadLayout(source: File, styleFile: XMLFile): UIElement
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

  public LoadLayoutByFileName(fileName: string): UIElement
  public LoadLayoutByFileName(fileName: string, styleFile: XMLFile): UIElement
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

  public LoadLayoutByXMLFile(file: XMLFile): UIElement
  public LoadLayoutByXMLFile(file: XMLFile, styleFile: XMLFile): UIElement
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

  public SetCustomSizeByWidth(width: number, height: number): void {
    checkSdkReturn(
      this.native.SetCustomSize(width, height),
      'UI:SetCustomSize .emmylua/UI.d.lua:160 #1',
      { kind: 'nil' },
    )
  }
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
export type UI = UIInstance
export const ui: UI = UIInstance.wrap(Raw.ui)

/**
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
  public get texture(): Texture {
    return TextureInstance.wrap(this.native.texture)
  }
  public set texture(value: Texture) {
    this.native.texture = value.native
  }
  public get imageRect(): IntRect {
    return IntRectInstance.wrap(this.native.imageRect)
  }
  public set imageRect(value: IntRect) {
    this.native.imageRect = value.native
  }
  public get border(): IntRect {
    return IntRectInstance.wrap(this.native.border)
  }
  public set border(value: IntRect) {
    this.native.border = value.native
  }
  public get imageBorder(): IntRect {
    return IntRectInstance.wrap(this.native.imageBorder)
  }
  public set imageBorder(value: IntRect) {
    this.native.imageBorder = value.native
  }
  public get hoverOffset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.hoverOffset)
  }
  public set hoverOffset(value: IntVector2) {
    this.native.hoverOffset = value.native
  }
  public get blendMode(): number {
    return this.native.blendMode
  }
  public set blendMode(value: number) {
    this.native.blendMode = value
  }
  public get tiled(): boolean {
    return this.native.tiled
  }
  public set tiled(value: boolean) {
    this.native.tiled = value
  }
  public SetTexture(texture: Texture): void {
    checkSdkReturn(
      this.native.SetTexture(texture.native),
      'BorderImage:SetTexture .emmylua/BorderImage.d.lua:21 #1',
      { kind: 'nil' },
    )
  }
  public SetImageRect(rect: IntRect): void {
    checkSdkReturn(
      this.native.SetImageRect(rect.native),
      'BorderImage:SetImageRect .emmylua/BorderImage.d.lua:25 #1',
      { kind: 'nil' },
    )
  }
  public SetFullImageRect(): void {
    checkSdkReturn(
      this.native.SetFullImageRect(),
      'BorderImage:SetFullImageRect .emmylua/BorderImage.d.lua:28 #1',
      { kind: 'nil' },
    )
  }
  public SetBorder(rect: IntRect): void {
    checkSdkReturn(
      this.native.SetBorder(rect.native),
      'BorderImage:SetBorder .emmylua/BorderImage.d.lua:32 #1',
      { kind: 'nil' },
    )
  }
  public SetImageBorder(rect: IntRect): void {
    checkSdkReturn(
      this.native.SetImageBorder(rect.native),
      'BorderImage:SetImageBorder .emmylua/BorderImage.d.lua:36 #1',
      { kind: 'nil' },
    )
  }
  public SetHoverOffset(offset: IntVector2): void {
    checkSdkReturn(
      this.native.SetHoverOffset(offset.native),
      'BorderImage:SetHoverOffset .emmylua/BorderImage.d.lua:40 #1',
      { kind: 'nil' },
    )
  }
  public SetBlendMode(mode: number): void {
    checkSdkReturn(
      this.native.SetBlendMode(mode),
      'BorderImage:SetBlendMode .emmylua/BorderImage.d.lua:49 #1',
      { kind: 'nil' },
    )
  }
  public SetTiled(enable: boolean): void {
    checkSdkReturn(
      this.native.SetTiled(enable),
      'BorderImage:SetTiled .emmylua/BorderImage.d.lua:53 #1',
      { kind: 'nil' },
    )
  }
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
  public GetImageRect(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.GetImageRect(),
        'BorderImage:GetImageRect .emmylua/BorderImage.d.lua:59 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  public GetBorder(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.GetBorder(),
        'BorderImage:GetBorder .emmylua/BorderImage.d.lua:62 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  public GetImageBorder(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.GetImageBorder(),
        'BorderImage:GetImageBorder .emmylua/BorderImage.d.lua:65 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  public GetHoverOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetHoverOffset(),
        'BorderImage:GetHoverOffset .emmylua/BorderImage.d.lua:68 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public GetBlendMode(): number {
    return checkSdkReturn(
      this.native.GetBlendMode(),
      'BorderImage:GetBlendMode .emmylua/BorderImage.d.lua:71 #1',
      { kind: 'integer' },
    )
  }
  public IsTiled(): boolean {
    return checkSdkReturn(
      this.native.IsTiled(),
      'BorderImage:IsTiled .emmylua/BorderImage.d.lua:74 #1',
      { kind: 'boolean' },
    )
  }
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
  public SetHoverOffsetXY(x: number, y: number): void {
    checkSdkReturn(
      this.native.SetHoverOffset(x, y),
      'BorderImage:SetHoverOffset .emmylua/BorderImage.d.lua:45 #1',
      { kind: 'nil' },
    )
  }
}
export type BorderImage = BorderImageInstance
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
  public get pressedOffset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.pressedOffset)
  }
  public set pressedOffset(value: IntVector2) {
    this.native.pressedOffset = value.native
  }
  public get disabledOffset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.disabledOffset)
  }
  public set disabledOffset(value: IntVector2) {
    this.native.disabledOffset = value.native
  }
  public get pressedChildOffset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.pressedChildOffset)
  }
  public set pressedChildOffset(value: IntVector2) {
    this.native.pressedChildOffset = value.native
  }
  public get repeatDelay(): number {
    return this.native.repeatDelay
  }
  public set repeatDelay(value: number) {
    this.native.repeatDelay = value
  }
  public get repeatRate(): number {
    return this.native.repeatRate
  }
  public set repeatRate(value: number) {
    this.native.repeatRate = value
  }
  public get pressed(): boolean {
    return this.native.pressed
  }
  public get text(): string {
    return this.native.text
  }
  public set text(value: string) {
    this.native.text = value
  }
  public get showText(): boolean {
    return this.native.showText
  }
  public set showText(value: boolean) {
    this.native.showText = value
  }
  public get textElement(): Text {
    return TextInstance.wrap(this.native.textElement)
  }
  public SetPressedOffset(offset: IntVector2): void {
    checkSdkReturn(
      this.native.SetPressedOffset(offset.native),
      'Button:SetPressedOffset .emmylua/Button.d.lua:22 #1',
      { kind: 'nil' },
    )
  }
  public SetDisabledOffset(offset: IntVector2): void {
    checkSdkReturn(
      this.native.SetDisabledOffset(offset.native),
      'Button:SetDisabledOffset .emmylua/Button.d.lua:31 #1',
      { kind: 'nil' },
    )
  }
  public SetPressedChildOffset(offset: IntVector2): void {
    checkSdkReturn(
      this.native.SetPressedChildOffset(offset.native),
      'Button:SetPressedChildOffset .emmylua/Button.d.lua:40 #1',
      { kind: 'nil' },
    )
  }
  public SetRepeat(delay: number, rate: number): void {
    checkSdkReturn(
      this.native.SetRepeat(delay, rate),
      'Button:SetRepeat .emmylua/Button.d.lua:50 #1',
      { kind: 'nil' },
    )
  }
  public SetRepeatDelay(delay: number): void {
    checkSdkReturn(
      this.native.SetRepeatDelay(delay),
      'Button:SetRepeatDelay .emmylua/Button.d.lua:54 #1',
      { kind: 'nil' },
    )
  }
  public SetRepeatRate(rate: number): void {
    checkSdkReturn(
      this.native.SetRepeatRate(rate),
      'Button:SetRepeatRate .emmylua/Button.d.lua:58 #1',
      { kind: 'nil' },
    )
  }
  public SetText(text: string): void {
    checkSdkReturn(this.native.SetText(text), 'Button:SetText .emmylua/Button.d.lua:62 #1', {
      kind: 'nil',
    })
  }
  public GetText(): string {
    return checkSdkReturn(this.native.GetText(), 'Button:GetText .emmylua/Button.d.lua:65 #1', {
      kind: 'string',
    })
  }
  public GetTextElement(): Text {
    return TextInstance.wrap(
      checkSdkReturn(
        this.native.GetTextElement(),
        'Button:GetTextElement .emmylua/Button.d.lua:68 #1',
        { kind: 'Text', classes: ['Text'] },
      ),
    )
  }
  public SetShowText(enable: boolean): void {
    checkSdkReturn(
      this.native.SetShowText(enable),
      'Button:SetShowText .emmylua/Button.d.lua:72 #1',
      { kind: 'nil' },
    )
  }
  public GetShowText(): boolean {
    return checkSdkReturn(
      this.native.GetShowText(),
      'Button:GetShowText .emmylua/Button.d.lua:75 #1',
      { kind: 'boolean' },
    )
  }
  public GetPressedOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetPressedOffset(),
        'Button:GetPressedOffset .emmylua/Button.d.lua:78 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public GetDisabledOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetDisabledOffset(),
        'Button:GetDisabledOffset .emmylua/Button.d.lua:81 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public GetPressedChildOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetPressedChildOffset(),
        'Button:GetPressedChildOffset .emmylua/Button.d.lua:84 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public GetRepeatDelay(): number {
    return checkSdkReturn(
      this.native.GetRepeatDelay(),
      'Button:GetRepeatDelay .emmylua/Button.d.lua:87 #1',
      { kind: 'number' },
    )
  }
  public GetRepeatRate(): number {
    return checkSdkReturn(
      this.native.GetRepeatRate(),
      'Button:GetRepeatRate .emmylua/Button.d.lua:90 #1',
      { kind: 'number' },
    )
  }
  public IsPressed(): boolean {
    return checkSdkReturn(this.native.IsPressed(), 'Button:IsPressed .emmylua/Button.d.lua:93 #1', {
      kind: 'boolean',
    })
  }
  public static new(): Button {
    return ButtonInstance.wrap(
      checkSdkReturn(Raw.Button.new(), 'Button.new .emmylua/Button.d.lua:18 #1', {
        kind: 'Button',
        classes: ['Button', 'DropDownList', 'Menu'],
      }),
    )
  }
  public SetPressedOffsetXY(x: number, y: number): void {
    checkSdkReturn(
      this.native.SetPressedOffset(x, y),
      'Button:SetPressedOffset .emmylua/Button.d.lua:27 #1',
      { kind: 'nil' },
    )
  }

  public SetDisabledOffsetXY(x: number, y: number): void {
    checkSdkReturn(
      this.native.SetDisabledOffset(x, y),
      'Button:SetDisabledOffset .emmylua/Button.d.lua:36 #1',
      { kind: 'nil' },
    )
  }

  public SetPressedChildOffsetXY(x: number, y: number): void {
    checkSdkReturn(
      this.native.SetPressedChildOffset(x, y),
      'Button:SetPressedChildOffset .emmylua/Button.d.lua:45 #1',
      { kind: 'nil' },
    )
  }
}
export type Button = ButtonInstance
export function Button(): Button {
  return ButtonInstance.wrap(
    checkSdkReturn(Raw.Button(), 'Button .emmylua/Button.d.lua:6 #1', {
      kind: 'Button',
      classes: ['Button', 'DropDownList', 'Menu'],
    }),
  )
}

/**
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
  public get checked(): boolean {
    return this.native.checked
  }
  public set checked(value: boolean) {
    this.native.checked = value
  }
  public get checkedOffset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.checkedOffset)
  }
  public set checkedOffset(value: IntVector2) {
    this.native.checkedOffset = value.native
  }
  public SetChecked(enable: boolean): void {
    checkSdkReturn(
      this.native.SetChecked(enable),
      'CheckBox:SetChecked .emmylua/CheckBox.d.lua:15 #1',
      { kind: 'nil' },
    )
  }
  public SetCheckedOffset(rect: IntVector2): void {
    checkSdkReturn(
      this.native.SetCheckedOffset(rect.native),
      'CheckBox:SetCheckedOffset .emmylua/CheckBox.d.lua:19 #1',
      { kind: 'nil' },
    )
  }
  public IsChecked(): boolean {
    return checkSdkReturn(
      this.native.IsChecked(),
      'CheckBox:IsChecked .emmylua/CheckBox.d.lua:27 #1',
      { kind: 'boolean' },
    )
  }
  public GetCheckedOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetCheckedOffset(),
        'CheckBox:GetCheckedOffset .emmylua/CheckBox.d.lua:30 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public static new(): CheckBox {
    return CheckBoxInstance.wrap(
      checkSdkReturn(Raw.CheckBox.new(), 'CheckBox.new .emmylua/CheckBox.d.lua:11 #1', {
        kind: 'CheckBox',
        classes: ['CheckBox'],
      }),
    )
  }
  public SetCheckedOffsetXY(x: number, y: number): void {
    checkSdkReturn(
      this.native.SetCheckedOffset(x, y),
      'CheckBox:SetCheckedOffset .emmylua/CheckBox.d.lua:24 #1',
      { kind: 'nil' },
    )
  }
}
export type CheckBox = CheckBoxInstance
export function CheckBox(): CheckBox {
  return CheckBoxInstance.wrap(
    checkSdkReturn(Raw.CheckBox(), 'CheckBox .emmylua/CheckBox.d.lua:6 #1', {
      kind: 'CheckBox',
      classes: ['CheckBox'],
    }),
  )
}

/**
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
  public get shape(): string {
    return this.native.shape
  }
  public set shape(value: string) {
    this.native.shape = value
  }
  public get useSystemShapes(): boolean {
    return this.native.useSystemShapes
  }
  public set useSystemShapes(value: boolean) {
    this.native.useSystemShapes = value
  }
  public DefineShape(shape: string, image: Image, imageRect: IntRect, hotSpot: IntVector2): void {
    checkSdkReturn(
      this.native.DefineShape(shape, image.native, imageRect.native, hotSpot.native),
      'Cursor:DefineShape .emmylua/Cursor.d.lua:48 #1',
      { kind: 'nil' },
    )
  }
  public SetShape(shape: number): void {
    checkSdkReturn(this.native.SetShape(shape), 'Cursor:SetShape .emmylua/Cursor.d.lua:59 #1', {
      kind: 'nil',
    })
  }
  public SetUseSystemShapes(enable: boolean): void {
    checkSdkReturn(
      this.native.SetUseSystemShapes(enable),
      'Cursor:SetUseSystemShapes .emmylua/Cursor.d.lua:67 #1',
      { kind: 'nil' },
    )
  }
  public GetShape(): string {
    return checkSdkReturn(this.native.GetShape(), 'Cursor:GetShape .emmylua/Cursor.d.lua:70 #1', {
      kind: 'string',
    })
  }
  public GetUseSystemShapes(): boolean {
    return checkSdkReturn(
      this.native.GetUseSystemShapes(),
      'Cursor:GetUseSystemShapes .emmylua/Cursor.d.lua:73 #1',
      { kind: 'boolean' },
    )
  }
  public static new(): Cursor {
    return CursorInstance.wrap(
      checkSdkReturn(Raw.Cursor.new(), 'Cursor.new .emmylua/Cursor.d.lua:41 #1', {
        kind: 'Cursor',
        classes: ['Cursor'],
      }),
    )
  }
  public DefineShapeByShape(
    shape: number,
    image: Image,
    imageRect: IntRect,
    hotSpot: IntVector2,
  ): void {
    checkSdkReturn(
      this.native.DefineShape(shape, image.native, imageRect.native, hotSpot.native),
      'Cursor:DefineShape .emmylua/Cursor.d.lua:55 #1',
      { kind: 'nil' },
    )
  }

  public SetShapeByShape(shape: string): void {
    checkSdkReturn(this.native.SetShape(shape), 'Cursor:SetShape .emmylua/Cursor.d.lua:63 #1', {
      kind: 'nil',
    })
  }
}
export type Cursor = CursorInstance
export function Cursor(): Cursor {
  return CursorInstance.wrap(
    checkSdkReturn(Raw.Cursor(), 'Cursor .emmylua/Cursor.d.lua:36 #1', {
      kind: 'Cursor',
      classes: ['Cursor'],
    }),
  )
}

/**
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
  public get numItems(): number {
    return this.native.numItems
  }
  public get selection(): number {
    return this.native.selection
  }
  public set selection(value: number) {
    this.native.selection = value
  }
  public get selectedItem(): UIElement {
    return UIElementInstance.wrap(this.native.selectedItem)
  }
  public get listView(): ListView {
    return ListViewInstance.wrap(this.native.listView)
  }
  public get placeholder(): UIElement {
    return UIElementInstance.wrap(this.native.placeholder)
  }
  public get placeholderText(): string {
    return this.native.placeholderText
  }
  public set placeholderText(value: string) {
    this.native.placeholderText = value
  }
  public get resizePopup(): boolean {
    return this.native.resizePopup
  }
  public set resizePopup(value: boolean) {
    this.native.resizePopup = value
  }
  public AddItem(item: UIElement): void {
    checkSdkReturn(
      this.native.AddItem(item.native),
      'DropDownList:AddItem .emmylua/DropDownList.d.lua:20 #1',
      { kind: 'nil' },
    )
  }
  public InsertItem(index: number, item: UIElement): void {
    checkSdkReturn(
      this.native.InsertItem(index, item.native),
      'DropDownList:InsertItem .emmylua/DropDownList.d.lua:25 #1',
      { kind: 'nil' },
    )
  }
  public RemoveItem(item: UIElement): void {
    checkSdkReturn(
      this.native.RemoveItem(item.native),
      'DropDownList:RemoveItem .emmylua/DropDownList.d.lua:29 #1',
      { kind: 'nil' },
    )
  }
  public RemoveAllItems(): void {
    checkSdkReturn(
      this.native.RemoveAllItems(),
      'DropDownList:RemoveAllItems .emmylua/DropDownList.d.lua:36 #1',
      { kind: 'nil' },
    )
  }
  public SetSelection(index: number): void {
    checkSdkReturn(
      this.native.SetSelection(index),
      'DropDownList:SetSelection .emmylua/DropDownList.d.lua:40 #1',
      { kind: 'nil' },
    )
  }
  public SetPlaceholderText(text: string): void {
    checkSdkReturn(
      this.native.SetPlaceholderText(text),
      'DropDownList:SetPlaceholderText .emmylua/DropDownList.d.lua:44 #1',
      { kind: 'nil' },
    )
  }
  public SetResizePopup(enable: boolean): void {
    checkSdkReturn(
      this.native.SetResizePopup(enable),
      'DropDownList:SetResizePopup .emmylua/DropDownList.d.lua:48 #1',
      { kind: 'nil' },
    )
  }
  public GetNumItems(): number {
    return checkSdkReturn(
      this.native.GetNumItems(),
      'DropDownList:GetNumItems .emmylua/DropDownList.d.lua:51 #1',
      { kind: 'integer' },
    )
  }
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
  public GetSelection(): number {
    return checkSdkReturn(
      this.native.GetSelection(),
      'DropDownList:GetSelection .emmylua/DropDownList.d.lua:61 #1',
      { kind: 'integer' },
    )
  }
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
  public GetListView(): ListView {
    return ListViewInstance.wrap(
      checkSdkReturn(
        this.native.GetListView(),
        'DropDownList:GetListView .emmylua/DropDownList.d.lua:67 #1',
        { kind: 'ListView', classes: ['ListView'] },
      ),
    )
  }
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
  public GetPlaceholderText(): string {
    return checkSdkReturn(
      this.native.GetPlaceholderText(),
      'DropDownList:GetPlaceholderText .emmylua/DropDownList.d.lua:73 #1',
      { kind: 'string' },
    )
  }
  public GetResizePopup(): boolean {
    return checkSdkReturn(
      this.native.GetResizePopup(),
      'DropDownList:GetResizePopup .emmylua/DropDownList.d.lua:76 #1',
      { kind: 'boolean' },
    )
  }
  public static new(): DropDownList {
    return DropDownListInstance.wrap(
      checkSdkReturn(Raw.DropDownList.new(), 'DropDownList.new .emmylua/DropDownList.d.lua:16 #1', {
        kind: 'DropDownList',
        classes: ['DropDownList'],
      }),
    )
  }
  public RemoveItemByIndex(index: number): void {
    checkSdkReturn(
      this.native.RemoveItem(index),
      'DropDownList:RemoveItem .emmylua/DropDownList.d.lua:33 #1',
      { kind: 'nil' },
    )
  }
}
export type DropDownList = DropDownListInstance
export function DropDownList(): DropDownList {
  return DropDownListInstance.wrap(
    checkSdkReturn(Raw.DropDownList(), 'DropDownList .emmylua/DropDownList.d.lua:6 #1', {
      kind: 'DropDownList',
      classes: ['DropDownList'],
    }),
  )
}

/**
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
  public get text(): string {
    return this.native.text
  }
  public set text(value: string) {
    this.native.text = value
  }
  public get cursorPosition(): number {
    return this.native.cursorPosition
  }
  public set cursorPosition(value: number) {
    this.native.cursorPosition = value
  }
  public get cursorBlinkRate(): number {
    return this.native.cursorBlinkRate
  }
  public set cursorBlinkRate(value: number) {
    this.native.cursorBlinkRate = value
  }
  public get maxLength(): number {
    return this.native.maxLength
  }
  public set maxLength(value: number) {
    this.native.maxLength = value
  }
  public get echoCharacter(): number {
    return this.native.echoCharacter
  }
  public set echoCharacter(value: number) {
    this.native.echoCharacter = value
  }
  public get cursorMovable(): boolean {
    return this.native.cursorMovable
  }
  public set cursorMovable(value: boolean) {
    this.native.cursorMovable = value
  }
  public get textSelectable(): boolean {
    return this.native.textSelectable
  }
  public set textSelectable(value: boolean) {
    this.native.textSelectable = value
  }
  public get textCopyable(): boolean {
    return this.native.textCopyable
  }
  public set textCopyable(value: boolean) {
    this.native.textCopyable = value
  }
  public get textElement(): Text {
    return TextInstance.wrap(this.native.textElement)
  }
  public get cursor(): BorderImage {
    return BorderImageInstance.wrap(this.native.cursor)
  }
  public SetText(text: string): void {
    checkSdkReturn(this.native.SetText(text), 'LineEdit:SetText .emmylua/LineEdit.d.lua:23 #1', {
      kind: 'nil',
    })
  }
  public SetCursorPosition(position: number): void {
    checkSdkReturn(
      this.native.SetCursorPosition(position),
      'LineEdit:SetCursorPosition .emmylua/LineEdit.d.lua:27 #1',
      { kind: 'nil' },
    )
  }
  public SetCursorBlinkRate(rate: number): void {
    checkSdkReturn(
      this.native.SetCursorBlinkRate(rate),
      'LineEdit:SetCursorBlinkRate .emmylua/LineEdit.d.lua:31 #1',
      { kind: 'nil' },
    )
  }
  public SetMaxLength(length: number): void {
    checkSdkReturn(
      this.native.SetMaxLength(length),
      'LineEdit:SetMaxLength .emmylua/LineEdit.d.lua:35 #1',
      { kind: 'nil' },
    )
  }
  public SetEchoCharacter(c: number): void {
    checkSdkReturn(
      this.native.SetEchoCharacter(c),
      'LineEdit:SetEchoCharacter .emmylua/LineEdit.d.lua:39 #1',
      { kind: 'nil' },
    )
  }
  public SetCursorMovable(enable: boolean): void {
    checkSdkReturn(
      this.native.SetCursorMovable(enable),
      'LineEdit:SetCursorMovable .emmylua/LineEdit.d.lua:43 #1',
      { kind: 'nil' },
    )
  }
  public SetTextSelectable(enable: boolean): void {
    checkSdkReturn(
      this.native.SetTextSelectable(enable),
      'LineEdit:SetTextSelectable .emmylua/LineEdit.d.lua:47 #1',
      { kind: 'nil' },
    )
  }
  public SetTextCopyable(enable: boolean): void {
    checkSdkReturn(
      this.native.SetTextCopyable(enable),
      'LineEdit:SetTextCopyable .emmylua/LineEdit.d.lua:51 #1',
      { kind: 'nil' },
    )
  }
  public GetText(): string {
    return checkSdkReturn(this.native.GetText(), 'LineEdit:GetText .emmylua/LineEdit.d.lua:54 #1', {
      kind: 'string',
    })
  }
  public GetCursorPosition(): number {
    return checkSdkReturn(
      this.native.GetCursorPosition(),
      'LineEdit:GetCursorPosition .emmylua/LineEdit.d.lua:57 #1',
      { kind: 'integer' },
    )
  }
  public GetCursorBlinkRate(): number {
    return checkSdkReturn(
      this.native.GetCursorBlinkRate(),
      'LineEdit:GetCursorBlinkRate .emmylua/LineEdit.d.lua:60 #1',
      { kind: 'number' },
    )
  }
  public GetMaxLength(): number {
    return checkSdkReturn(
      this.native.GetMaxLength(),
      'LineEdit:GetMaxLength .emmylua/LineEdit.d.lua:63 #1',
      { kind: 'integer' },
    )
  }
  public GetEchoCharacter(): number {
    return checkSdkReturn(
      this.native.GetEchoCharacter(),
      'LineEdit:GetEchoCharacter .emmylua/LineEdit.d.lua:66 #1',
      { kind: 'integer' },
    )
  }
  public IsCursorMovable(): boolean {
    return checkSdkReturn(
      this.native.IsCursorMovable(),
      'LineEdit:IsCursorMovable .emmylua/LineEdit.d.lua:69 #1',
      { kind: 'boolean' },
    )
  }
  public IsTextSelectable(): boolean {
    return checkSdkReturn(
      this.native.IsTextSelectable(),
      'LineEdit:IsTextSelectable .emmylua/LineEdit.d.lua:72 #1',
      { kind: 'boolean' },
    )
  }
  public IsTextCopyable(): boolean {
    return checkSdkReturn(
      this.native.IsTextCopyable(),
      'LineEdit:IsTextCopyable .emmylua/LineEdit.d.lua:75 #1',
      { kind: 'boolean' },
    )
  }
  public GetTextElement(): Text {
    return TextInstance.wrap(
      checkSdkReturn(
        this.native.GetTextElement(),
        'LineEdit:GetTextElement .emmylua/LineEdit.d.lua:78 #1',
        { kind: 'Text', classes: ['Text'] },
      ),
    )
  }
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
  public static new(): LineEdit {
    return LineEditInstance.wrap(
      checkSdkReturn(Raw.LineEdit.new(), 'LineEdit.new .emmylua/LineEdit.d.lua:19 #1', {
        kind: 'LineEdit',
        classes: ['LineEdit'],
      }),
    )
  }
}
export type LineEdit = LineEditInstance
export function LineEdit(): LineEdit {
  return LineEditInstance.wrap(
    checkSdkReturn(Raw.LineEdit(), 'LineEdit .emmylua/LineEdit.d.lua:6 #1', {
      kind: 'LineEdit',
      classes: ['LineEdit'],
    }),
  )
}

/**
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
  public get numItems(): number {
    return this.native.numItems
  }
  public get selection(): number {
    return this.native.selection
  }
  public set selection(value: number) {
    this.native.selection = value
  }
  public get selectedItem(): UIElement {
    return UIElementInstance.wrap(this.native.selectedItem)
  }
  public get highlightMode(): number {
    return this.native.highlightMode
  }
  public set highlightMode(value: number) {
    this.native.highlightMode = value
  }
  public get multiselect(): boolean {
    return this.native.multiselect
  }
  public set multiselect(value: boolean) {
    this.native.multiselect = value
  }
  public get clearSelectionOnDefocus(): boolean {
    return this.native.clearSelectionOnDefocus
  }
  public set clearSelectionOnDefocus(value: boolean) {
    this.native.clearSelectionOnDefocus = value
  }
  public get selectOnClickEnd(): boolean {
    return this.native.selectOnClickEnd
  }
  public set selectOnClickEnd(value: boolean) {
    this.native.selectOnClickEnd = value
  }
  public get hierarchyMode(): boolean {
    return this.native.hierarchyMode
  }
  public set hierarchyMode(value: boolean) {
    this.native.hierarchyMode = value
  }
  public get baseIndent(): number {
    return this.native.baseIndent
  }
  public set baseIndent(value: number) {
    this.native.baseIndent = value
  }
  public UpdateInternalLayout(): void {
    checkSdkReturn(
      this.native.UpdateInternalLayout(),
      'ListView:UpdateInternalLayout .emmylua/ListView.d.lua:35 #1',
      { kind: 'nil' },
    )
  }
  public DisableInternalLayoutUpdate(): void {
    checkSdkReturn(
      this.native.DisableInternalLayoutUpdate(),
      'ListView:DisableInternalLayoutUpdate .emmylua/ListView.d.lua:38 #1',
      { kind: 'nil' },
    )
  }
  public EnableInternalLayoutUpdate(): void {
    checkSdkReturn(
      this.native.EnableInternalLayoutUpdate(),
      'ListView:EnableInternalLayoutUpdate .emmylua/ListView.d.lua:41 #1',
      { kind: 'nil' },
    )
  }
  public AddItem(item: UIElement): void {
    checkSdkReturn(
      this.native.AddItem(item.native),
      'ListView:AddItem .emmylua/ListView.d.lua:45 #1',
      { kind: 'nil' },
    )
  }
  public RemoveItem(item: UIElement, ...options: [index?: number]): void {
    checkSdkReturn(
      this.native.RemoveItem(item.native, ...options),
      'ListView:RemoveItem .emmylua/ListView.d.lua:56 #1',
      { kind: 'nil' },
    )
  }
  public RemoveAllItems(): void {
    checkSdkReturn(
      this.native.RemoveAllItems(),
      'ListView:RemoveAllItems .emmylua/ListView.d.lua:63 #1',
      { kind: 'nil' },
    )
  }
  public SetSelection(index: number): void {
    checkSdkReturn(
      this.native.SetSelection(index),
      'ListView:SetSelection .emmylua/ListView.d.lua:67 #1',
      { kind: 'nil' },
    )
  }
  public SetSelections(indices: ReadonlyArray<number>): void {
    checkSdkReturn(
      this.native.SetSelections(indices),
      'ListView:SetSelections .emmylua/ListView.d.lua:71 #1',
      { kind: 'nil' },
    )
  }
  public AddSelection(index: number): void {
    checkSdkReturn(
      this.native.AddSelection(index),
      'ListView:AddSelection .emmylua/ListView.d.lua:75 #1',
      { kind: 'nil' },
    )
  }
  public RemoveSelection(index: number): void {
    checkSdkReturn(
      this.native.RemoveSelection(index),
      'ListView:RemoveSelection .emmylua/ListView.d.lua:79 #1',
      { kind: 'nil' },
    )
  }
  public ToggleSelection(index: number): void {
    checkSdkReturn(
      this.native.ToggleSelection(index),
      'ListView:ToggleSelection .emmylua/ListView.d.lua:83 #1',
      { kind: 'nil' },
    )
  }
  public ChangeSelection(delta: number, ...options: [additive?: boolean]): void {
    checkSdkReturn(
      this.native.ChangeSelection(delta, ...options),
      'ListView:ChangeSelection .emmylua/ListView.d.lua:88 #1',
      { kind: 'nil' },
    )
  }
  public ClearSelection(): void {
    checkSdkReturn(
      this.native.ClearSelection(),
      'ListView:ClearSelection .emmylua/ListView.d.lua:91 #1',
      { kind: 'nil' },
    )
  }
  public SetHighlightMode(mode: number): void {
    checkSdkReturn(
      this.native.SetHighlightMode(mode),
      'ListView:SetHighlightMode .emmylua/ListView.d.lua:95 #1',
      { kind: 'nil' },
    )
  }
  public SetMultiselect(enable: boolean): void {
    checkSdkReturn(
      this.native.SetMultiselect(enable),
      'ListView:SetMultiselect .emmylua/ListView.d.lua:99 #1',
      { kind: 'nil' },
    )
  }
  public SetHierarchyMode(enable: boolean): void {
    checkSdkReturn(
      this.native.SetHierarchyMode(enable),
      'ListView:SetHierarchyMode .emmylua/ListView.d.lua:103 #1',
      { kind: 'nil' },
    )
  }
  public SetBaseIndent(baseIndent: number): void {
    checkSdkReturn(
      this.native.SetBaseIndent(baseIndent),
      'ListView:SetBaseIndent .emmylua/ListView.d.lua:107 #1',
      { kind: 'nil' },
    )
  }
  public SetClearSelectionOnDefocus(enable: boolean): void {
    checkSdkReturn(
      this.native.SetClearSelectionOnDefocus(enable),
      'ListView:SetClearSelectionOnDefocus .emmylua/ListView.d.lua:111 #1',
      { kind: 'nil' },
    )
  }
  public SetSelectOnClickEnd(enable: boolean): void {
    checkSdkReturn(
      this.native.SetSelectOnClickEnd(enable),
      'ListView:SetSelectOnClickEnd .emmylua/ListView.d.lua:115 #1',
      { kind: 'nil' },
    )
  }
  public Expand(index: number, enable: boolean, ...options: [recursive?: boolean]): void {
    checkSdkReturn(
      this.native.Expand(index, enable, ...options),
      'ListView:Expand .emmylua/ListView.d.lua:121 #1',
      { kind: 'nil' },
    )
  }
  public ToggleExpand(index: number, ...options: [recursive?: boolean]): void {
    checkSdkReturn(
      this.native.ToggleExpand(index, ...options),
      'ListView:ToggleExpand .emmylua/ListView.d.lua:126 #1',
      { kind: 'nil' },
    )
  }
  public GetNumItems(): number {
    return checkSdkReturn(
      this.native.GetNumItems(),
      'ListView:GetNumItems .emmylua/ListView.d.lua:129 #1',
      { kind: 'integer' },
    )
  }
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
  public FindItem(item: UIElement): number {
    return checkSdkReturn(
      this.native.FindItem(item.native),
      'ListView:FindItem .emmylua/ListView.d.lua:140 #1',
      { kind: 'integer' },
    )
  }
  public GetSelection(): number {
    return checkSdkReturn(
      this.native.GetSelection(),
      'ListView:GetSelection .emmylua/ListView.d.lua:143 #1',
      { kind: 'integer' },
    )
  }
  public GetSelections(): ReadonlyArray<number> {
    return checkSdkReturn(
      this.native.GetSelections(),
      'ListView:GetSelections .emmylua/ListView.d.lua:146 #1',
      { kind: 'array', element: { kind: 'integer' } },
    )
  }
  public CopySelectedItemsToClipboard(): void {
    checkSdkReturn(
      this.native.CopySelectedItemsToClipboard(),
      'ListView:CopySelectedItemsToClipboard .emmylua/ListView.d.lua:149 #1',
      { kind: 'nil' },
    )
  }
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
  public IsSelected(index: number): boolean {
    return checkSdkReturn(
      this.native.IsSelected(index),
      'ListView:IsSelected .emmylua/ListView.d.lua:159 #1',
      { kind: 'boolean' },
    )
  }
  public IsExpanded(index: number): boolean {
    return checkSdkReturn(
      this.native.IsExpanded(index),
      'ListView:IsExpanded .emmylua/ListView.d.lua:163 #1',
      { kind: 'boolean' },
    )
  }
  public GetHighlightMode(): number {
    return checkSdkReturn(
      this.native.GetHighlightMode(),
      'ListView:GetHighlightMode .emmylua/ListView.d.lua:166 #1',
      { kind: 'integer' },
    )
  }
  public GetMultiselect(): boolean {
    return checkSdkReturn(
      this.native.GetMultiselect(),
      'ListView:GetMultiselect .emmylua/ListView.d.lua:169 #1',
      { kind: 'boolean' },
    )
  }
  public GetClearSelectionOnDefocus(): boolean {
    return checkSdkReturn(
      this.native.GetClearSelectionOnDefocus(),
      'ListView:GetClearSelectionOnDefocus .emmylua/ListView.d.lua:172 #1',
      { kind: 'boolean' },
    )
  }
  public GetSelectOnClickEnd(): boolean {
    return checkSdkReturn(
      this.native.GetSelectOnClickEnd(),
      'ListView:GetSelectOnClickEnd .emmylua/ListView.d.lua:175 #1',
      { kind: 'boolean' },
    )
  }
  public GetHierarchyMode(): boolean {
    return checkSdkReturn(
      this.native.GetHierarchyMode(),
      'ListView:GetHierarchyMode .emmylua/ListView.d.lua:178 #1',
      { kind: 'boolean' },
    )
  }
  public GetBaseIndent(): number {
    return checkSdkReturn(
      this.native.GetBaseIndent(),
      'ListView:GetBaseIndent .emmylua/ListView.d.lua:181 #1',
      { kind: 'integer' },
    )
  }
  public static new(): ListView {
    return ListViewInstance.wrap(
      checkSdkReturn(Raw.ListView.new(), 'ListView.new .emmylua/ListView.d.lua:32 #1', {
        kind: 'ListView',
        classes: ['ListView'],
      }),
    )
  }
  public InsertItem(index: number, item: UIElement): void
  public InsertItem(index: number, item: UIElement, parentItem: UIElement): void
  public InsertItem(
    index: number,
    item: UIElement,
    ...options: [] | [parentItem: UIElement]
  ): void {
    switch (options.length) {
      case 0: {
        checkSdkReturn(
          this.native.InsertItem(index, item.native),
          'ListView:InsertItem .emmylua/ListView.d.lua:51 #1',
          { kind: 'nil' },
        )
        return
      }
      case 1: {
        const [parentItem] = options
        checkSdkReturn(
          this.native.InsertItem(index, item.native, parentItem.native),
          'ListView:InsertItem .emmylua/ListView.d.lua:51 #1',
          { kind: 'nil' },
        )
        return
      }
    }
  }

  public RemoveItemByIndex(index: number): void {
    checkSdkReturn(
      this.native.RemoveItem(index),
      'ListView:RemoveItem .emmylua/ListView.d.lua:60 #1',
      { kind: 'nil' },
    )
  }
}
export type ListView = ListViewInstance
export function ListView(): ListView {
  return ListViewInstance.wrap(
    checkSdkReturn(Raw.ListView(), 'ListView .emmylua/ListView.d.lua:20 #1', {
      kind: 'ListView',
      classes: ['ListView'],
    }),
  )
}

/**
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
  public get popup(): UIElement {
    return UIElementInstance.wrap(this.native.popup)
  }
  public set popup(value: UIElement) {
    this.native.popup = value.native
  }
  public get popupOffset(): IntVector2 {
    return IntVector2Instance.wrap(this.native.popupOffset)
  }
  public set popupOffset(value: IntVector2) {
    this.native.popupOffset = value.native
  }
  public get showPopup(): boolean {
    return this.native.showPopup
  }
  public get acceleratorKey(): number {
    return this.native.acceleratorKey
  }
  public get acceleratorQualifiers(): number {
    return this.native.acceleratorQualifiers
  }
  public SetPopup(element: UIElement): void {
    checkSdkReturn(
      this.native.SetPopup(element.native),
      'Menu:SetPopup .emmylua/Menu.d.lua:18 #1',
      { kind: 'nil' },
    )
  }
  public SetPopupOffset(offset: IntVector2): void {
    checkSdkReturn(
      this.native.SetPopupOffset(offset.native),
      'Menu:SetPopupOffset .emmylua/Menu.d.lua:22 #1',
      { kind: 'nil' },
    )
  }
  public ShowPopup(enable: boolean): void {
    checkSdkReturn(this.native.ShowPopup(enable), 'Menu:ShowPopup .emmylua/Menu.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  public SetAccelerator(key: number, qualifiers: number): void {
    checkSdkReturn(
      this.native.SetAccelerator(key, qualifiers),
      'Menu:SetAccelerator .emmylua/Menu.d.lua:36 #1',
      { kind: 'nil' },
    )
  }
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
  public GetPopupOffset(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetPopupOffset(),
        'Menu:GetPopupOffset .emmylua/Menu.d.lua:42 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public GetShowPopup(): boolean {
    return checkSdkReturn(
      this.native.GetShowPopup(),
      'Menu:GetShowPopup .emmylua/Menu.d.lua:45 #1',
      { kind: 'boolean' },
    )
  }
  public GetAcceleratorKey(): number {
    return checkSdkReturn(
      this.native.GetAcceleratorKey(),
      'Menu:GetAcceleratorKey .emmylua/Menu.d.lua:48 #1',
      { kind: 'integer' },
    )
  }
  public GetAcceleratorQualifiers(): number {
    return checkSdkReturn(
      this.native.GetAcceleratorQualifiers(),
      'Menu:GetAcceleratorQualifiers .emmylua/Menu.d.lua:51 #1',
      { kind: 'integer' },
    )
  }
  public static new(): Menu {
    return MenuInstance.wrap(
      checkSdkReturn(Raw.Menu.new(), 'Menu.new .emmylua/Menu.d.lua:14 #1', {
        kind: 'Menu',
        classes: ['Menu', 'DropDownList'],
      }),
    )
  }
  public SetPopupOffsetXY(x: number, y: number): void {
    checkSdkReturn(
      this.native.SetPopupOffset(x, y),
      'Menu:SetPopupOffset .emmylua/Menu.d.lua:27 #1',
      { kind: 'nil' },
    )
  }
}
export type Menu = MenuInstance
export function Menu(): Menu {
  return MenuInstance.wrap(
    checkSdkReturn(Raw.Menu(), 'Menu .emmylua/Menu.d.lua:6 #1', {
      kind: 'Menu',
      classes: ['Menu', 'DropDownList'],
    }),
  )
}

/**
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
  public get title(): string {
    return this.native.title
  }
  public set title(value: string) {
    this.native.title = value
  }
  public get message(): string {
    return this.native.message
  }
  public set message(value: string) {
    this.native.message = value
  }
  public get window(): UIElement {
    return UIElementInstance.wrap(this.native.window)
  }
  public SetTitle(text: string): void {
    checkSdkReturn(
      this.native.SetTitle(text),
      'MessageBox:SetTitle .emmylua/MessageBox.d.lua:19 #1',
      { kind: 'nil' },
    )
  }
  public SetMessage(text: string): void {
    checkSdkReturn(
      this.native.SetMessage(text),
      'MessageBox:SetMessage .emmylua/MessageBox.d.lua:23 #1',
      { kind: 'nil' },
    )
  }
  public GetTitle(): string {
    return checkSdkReturn(
      this.native.GetTitle(),
      'MessageBox:GetTitle .emmylua/MessageBox.d.lua:26 #1',
      { kind: 'string' },
    )
  }
  public GetMessage(): string {
    return checkSdkReturn(
      this.native.GetMessage(),
      'MessageBox:GetMessage .emmylua/MessageBox.d.lua:29 #1',
      { kind: 'string' },
    )
  }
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
export type MessageBox = MessageBoxInstance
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
  public get orientation(): number {
    return this.native.orientation
  }
  public set orientation(value: number) {
    this.native.orientation = value
  }
  public get range(): number {
    return this.native.range
  }
  public set range(value: number) {
    this.native.range = value
  }
  public get value(): number {
    return this.native.value
  }
  public set value(value: number) {
    this.native.value = value
  }
  public get knob(): BorderImage {
    return BorderImageInstance.wrap(this.native.knob)
  }
  public get loadingPercentStyle(): string {
    return this.native.loadingPercentStyle
  }
  public set loadingPercentStyle(value: string) {
    this.native.loadingPercentStyle = value
  }
  public get showPercentText(): boolean {
    return this.native.showPercentText
  }
  public set showPercentText(value: boolean) {
    this.native.showPercentText = value
  }
  public SetOrientation(orientation: number): void {
    checkSdkReturn(
      this.native.SetOrientation(orientation),
      'ProgressBar:SetOrientation .emmylua/ProgressBar.d.lua:19 #1',
      { kind: 'nil' },
    )
  }
  public SetRange(range: number): void {
    checkSdkReturn(
      this.native.SetRange(range),
      'ProgressBar:SetRange .emmylua/ProgressBar.d.lua:23 #1',
      { kind: 'nil' },
    )
  }
  public SetValue(value: number): void {
    checkSdkReturn(
      this.native.SetValue(value),
      'ProgressBar:SetValue .emmylua/ProgressBar.d.lua:27 #1',
      { kind: 'nil' },
    )
  }
  public ChangeValue(delta: number): void {
    checkSdkReturn(
      this.native.ChangeValue(delta),
      'ProgressBar:ChangeValue .emmylua/ProgressBar.d.lua:31 #1',
      { kind: 'nil' },
    )
  }
  public SetLoadingPercentStyle(style: string): void {
    checkSdkReturn(
      this.native.SetLoadingPercentStyle(style),
      'ProgressBar:SetLoadingPercentStyle .emmylua/ProgressBar.d.lua:35 #1',
      { kind: 'nil' },
    )
  }
  public SetShowPercentText(showPercentText: boolean): void {
    checkSdkReturn(
      this.native.SetShowPercentText(showPercentText),
      'ProgressBar:SetShowPercentText .emmylua/ProgressBar.d.lua:39 #1',
      { kind: 'nil' },
    )
  }
  public GetOrientation(): number {
    return checkSdkReturn(
      this.native.GetOrientation(),
      'ProgressBar:GetOrientation .emmylua/ProgressBar.d.lua:42 #1',
      { kind: 'integer' },
    )
  }
  public GetRange(): number {
    return checkSdkReturn(
      this.native.GetRange(),
      'ProgressBar:GetRange .emmylua/ProgressBar.d.lua:45 #1',
      { kind: 'number' },
    )
  }
  public GetValue(): number {
    return checkSdkReturn(
      this.native.GetValue(),
      'ProgressBar:GetValue .emmylua/ProgressBar.d.lua:48 #1',
      { kind: 'number' },
    )
  }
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
  public GetLoadingPercentStyle(): string {
    return checkSdkReturn(
      this.native.GetLoadingPercentStyle(),
      'ProgressBar:GetLoadingPercentStyle .emmylua/ProgressBar.d.lua:54 #1',
      { kind: 'string' },
    )
  }
  public GetShowPercentText(): boolean {
    return checkSdkReturn(
      this.native.GetShowPercentText(),
      'ProgressBar:GetShowPercentText .emmylua/ProgressBar.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
  public static new(): ProgressBar {
    return ProgressBarInstance.wrap(
      checkSdkReturn(Raw.ProgressBar.new(), 'ProgressBar.new .emmylua/ProgressBar.d.lua:15 #1', {
        kind: 'ProgressBar',
        classes: ['ProgressBar'],
      }),
    )
  }
}
export type ProgressBar = ProgressBarInstance
export function ProgressBar(): ProgressBar {
  return ProgressBarInstance.wrap(
    checkSdkReturn(Raw.ProgressBar(), 'ProgressBar .emmylua/ProgressBar.d.lua:6 #1', {
      kind: 'ProgressBar',
      classes: ['ProgressBar'],
    }),
  )
}

/**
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
  public get orientation(): number {
    return this.native.orientation
  }
  public set orientation(value: number) {
    this.native.orientation = value
  }
  public get range(): number {
    return this.native.range
  }
  public set range(value: number) {
    this.native.range = value
  }
  public get value(): number {
    return this.native.value
  }
  public set value(value: number) {
    this.native.value = value
  }
  public get scrollStep(): number {
    return this.native.scrollStep
  }
  public set scrollStep(value: number) {
    this.native.scrollStep = value
  }
  public get stepFactor(): number {
    return this.native.stepFactor
  }
  public set stepFactor(value: number) {
    this.native.stepFactor = value
  }
  public get effectiveScrollStep(): number {
    return this.native.effectiveScrollStep
  }
  public get backButton(): Button {
    return ButtonInstance.wrap(this.native.backButton)
  }
  public get forwardButton(): Button {
    return ButtonInstance.wrap(this.native.forwardButton)
  }
  public get slider(): Slider {
    return SliderInstance.wrap(this.native.slider)
  }
  public SetOrientation(orientation: number): void {
    checkSdkReturn(
      this.native.SetOrientation(orientation),
      'ScrollBar:SetOrientation .emmylua/ScrollBar.d.lua:22 #1',
      { kind: 'nil' },
    )
  }
  public SetRange(range: number): void {
    checkSdkReturn(
      this.native.SetRange(range),
      'ScrollBar:SetRange .emmylua/ScrollBar.d.lua:26 #1',
      { kind: 'nil' },
    )
  }
  public SetValue(value: number): void {
    checkSdkReturn(
      this.native.SetValue(value),
      'ScrollBar:SetValue .emmylua/ScrollBar.d.lua:30 #1',
      { kind: 'nil' },
    )
  }
  public ChangeValue(delta: number): void {
    checkSdkReturn(
      this.native.ChangeValue(delta),
      'ScrollBar:ChangeValue .emmylua/ScrollBar.d.lua:34 #1',
      { kind: 'nil' },
    )
  }
  public SetScrollStep(step: number): void {
    checkSdkReturn(
      this.native.SetScrollStep(step),
      'ScrollBar:SetScrollStep .emmylua/ScrollBar.d.lua:38 #1',
      { kind: 'nil' },
    )
  }
  public SetStepFactor(factor: number): void {
    checkSdkReturn(
      this.native.SetStepFactor(factor),
      'ScrollBar:SetStepFactor .emmylua/ScrollBar.d.lua:42 #1',
      { kind: 'nil' },
    )
  }
  public StepBack(): void {
    checkSdkReturn(this.native.StepBack(), 'ScrollBar:StepBack .emmylua/ScrollBar.d.lua:45 #1', {
      kind: 'nil',
    })
  }
  public StepForward(): void {
    checkSdkReturn(
      this.native.StepForward(),
      'ScrollBar:StepForward .emmylua/ScrollBar.d.lua:48 #1',
      { kind: 'nil' },
    )
  }
  public GetOrientation(): number {
    return checkSdkReturn(
      this.native.GetOrientation(),
      'ScrollBar:GetOrientation .emmylua/ScrollBar.d.lua:51 #1',
      { kind: 'integer' },
    )
  }
  public GetRange(): number {
    return checkSdkReturn(
      this.native.GetRange(),
      'ScrollBar:GetRange .emmylua/ScrollBar.d.lua:54 #1',
      { kind: 'number' },
    )
  }
  public GetValue(): number {
    return checkSdkReturn(
      this.native.GetValue(),
      'ScrollBar:GetValue .emmylua/ScrollBar.d.lua:57 #1',
      { kind: 'number' },
    )
  }
  public GetScrollStep(): number {
    return checkSdkReturn(
      this.native.GetScrollStep(),
      'ScrollBar:GetScrollStep .emmylua/ScrollBar.d.lua:60 #1',
      { kind: 'number' },
    )
  }
  public GetStepFactor(): number {
    return checkSdkReturn(
      this.native.GetStepFactor(),
      'ScrollBar:GetStepFactor .emmylua/ScrollBar.d.lua:63 #1',
      { kind: 'number' },
    )
  }
  public GetEffectiveScrollStep(): number {
    return checkSdkReturn(
      this.native.GetEffectiveScrollStep(),
      'ScrollBar:GetEffectiveScrollStep .emmylua/ScrollBar.d.lua:66 #1',
      { kind: 'number' },
    )
  }
  public GetBackButton(): Button {
    return ButtonInstance.wrap(
      checkSdkReturn(
        this.native.GetBackButton(),
        'ScrollBar:GetBackButton .emmylua/ScrollBar.d.lua:69 #1',
        { kind: 'Button', classes: ['Button', 'DropDownList', 'Menu'] },
      ),
    )
  }
  public GetForwardButton(): Button {
    return ButtonInstance.wrap(
      checkSdkReturn(
        this.native.GetForwardButton(),
        'ScrollBar:GetForwardButton .emmylua/ScrollBar.d.lua:72 #1',
        { kind: 'Button', classes: ['Button', 'DropDownList', 'Menu'] },
      ),
    )
  }
  public GetSlider(): Slider {
    return SliderInstance.wrap(
      checkSdkReturn(
        this.native.GetSlider(),
        'ScrollBar:GetSlider .emmylua/ScrollBar.d.lua:75 #1',
        { kind: 'Slider', classes: ['Slider'] },
      ),
    )
  }
  public static new(): ScrollBar {
    return ScrollBarInstance.wrap(
      checkSdkReturn(Raw.ScrollBar.new(), 'ScrollBar.new .emmylua/ScrollBar.d.lua:18 #1', {
        kind: 'ScrollBar',
        classes: ['ScrollBar'],
      }),
    )
  }
}
export type ScrollBar = ScrollBarInstance
export function ScrollBar(): ScrollBar {
  return ScrollBarInstance.wrap(
    checkSdkReturn(Raw.ScrollBar(), 'ScrollBar .emmylua/ScrollBar.d.lua:6 #1', {
      kind: 'ScrollBar',
      classes: ['ScrollBar'],
    }),
  )
}

/**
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
  public get viewPosition(): IntVector2 {
    return IntVector2Instance.wrap(this.native.viewPosition)
  }
  public set viewPosition(value: IntVector2) {
    this.native.viewPosition = value.native
  }
  public get contentElement(): UIElement {
    return UIElementInstance.wrap(this.native.contentElement)
  }
  public set contentElement(value: UIElement) {
    this.native.contentElement = value.native
  }
  public get horizontalScrollBar(): ScrollBar {
    return ScrollBarInstance.wrap(this.native.horizontalScrollBar)
  }
  public get verticalScrollBar(): ScrollBar {
    return ScrollBarInstance.wrap(this.native.verticalScrollBar)
  }
  public get scrollPanel(): BorderImage {
    return BorderImageInstance.wrap(this.native.scrollPanel)
  }
  public get scrollBarsAutoVisible(): boolean {
    return this.native.scrollBarsAutoVisible
  }
  public set scrollBarsAutoVisible(value: boolean) {
    this.native.scrollBarsAutoVisible = value
  }
  public get horizontalScrollBarVisible(): boolean {
    return this.native.horizontalScrollBarVisible
  }
  public get verticalScrollBarVisible(): boolean {
    return this.native.verticalScrollBarVisible
  }
  public get scrollStep(): number {
    return this.native.scrollStep
  }
  public set scrollStep(value: number) {
    this.native.scrollStep = value
  }
  public get pageStep(): number {
    return this.native.pageStep
  }
  public set pageStep(value: number) {
    this.native.pageStep = value
  }
  public get scrollDeceleration(): number {
    return this.native.scrollDeceleration
  }
  public set scrollDeceleration(value: number) {
    this.native.scrollDeceleration = value
  }
  public get scrollSnapEpsilon(): number {
    return this.native.scrollSnapEpsilon
  }
  public set scrollSnapEpsilon(value: number) {
    this.native.scrollSnapEpsilon = value
  }
  public SetContentElement(element: UIElement): void {
    checkSdkReturn(
      this.native.SetContentElement(element.native),
      'ScrollView:SetContentElement .emmylua/ScrollView.d.lua:25 #1',
      { kind: 'nil' },
    )
  }
  public SetViewPosition(position: IntVector2): void {
    checkSdkReturn(
      this.native.SetViewPosition(position.native),
      'ScrollView:SetViewPosition .emmylua/ScrollView.d.lua:29 #1',
      { kind: 'nil' },
    )
  }
  public SetScrollBarsVisible(horizontal: boolean, vertical: boolean): void {
    checkSdkReturn(
      this.native.SetScrollBarsVisible(horizontal, vertical),
      'ScrollView:SetScrollBarsVisible .emmylua/ScrollView.d.lua:39 #1',
      { kind: 'nil' },
    )
  }
  public SetScrollBarsAutoVisible(enable: boolean): void {
    checkSdkReturn(
      this.native.SetScrollBarsAutoVisible(enable),
      'ScrollView:SetScrollBarsAutoVisible .emmylua/ScrollView.d.lua:43 #1',
      { kind: 'nil' },
    )
  }
  public SetScrollStep(step: number): void {
    checkSdkReturn(
      this.native.SetScrollStep(step),
      'ScrollView:SetScrollStep .emmylua/ScrollView.d.lua:47 #1',
      { kind: 'nil' },
    )
  }
  public SetPageStep(step: number): void {
    checkSdkReturn(
      this.native.SetPageStep(step),
      'ScrollView:SetPageStep .emmylua/ScrollView.d.lua:51 #1',
      { kind: 'nil' },
    )
  }
  public SetScrollDeceleration(deceleration: number): void {
    checkSdkReturn(
      this.native.SetScrollDeceleration(deceleration),
      'ScrollView:SetScrollDeceleration .emmylua/ScrollView.d.lua:55 #1',
      { kind: 'nil' },
    )
  }
  public SetScrollSnapEpsilon(snap: number): void {
    checkSdkReturn(
      this.native.SetScrollSnapEpsilon(snap),
      'ScrollView:SetScrollSnapEpsilon .emmylua/ScrollView.d.lua:59 #1',
      { kind: 'nil' },
    )
  }
  public SetAutoDisableChildren(disable: boolean): void {
    checkSdkReturn(
      this.native.SetAutoDisableChildren(disable),
      'ScrollView:SetAutoDisableChildren .emmylua/ScrollView.d.lua:63 #1',
      { kind: 'nil' },
    )
  }
  public SetAutoDisableThreshold(amount: number): void {
    checkSdkReturn(
      this.native.SetAutoDisableThreshold(amount),
      'ScrollView:SetAutoDisableThreshold .emmylua/ScrollView.d.lua:67 #1',
      { kind: 'nil' },
    )
  }
  public GetViewPosition(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetViewPosition(),
        'ScrollView:GetViewPosition .emmylua/ScrollView.d.lua:70 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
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
  public GetHorizontalScrollBar(): ScrollBar {
    return ScrollBarInstance.wrap(
      checkSdkReturn(
        this.native.GetHorizontalScrollBar(),
        'ScrollView:GetHorizontalScrollBar .emmylua/ScrollView.d.lua:76 #1',
        { kind: 'ScrollBar', classes: ['ScrollBar'] },
      ),
    )
  }
  public GetVerticalScrollBar(): ScrollBar {
    return ScrollBarInstance.wrap(
      checkSdkReturn(
        this.native.GetVerticalScrollBar(),
        'ScrollView:GetVerticalScrollBar .emmylua/ScrollView.d.lua:79 #1',
        { kind: 'ScrollBar', classes: ['ScrollBar'] },
      ),
    )
  }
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
  public GetScrollBarsAutoVisible(): boolean {
    return checkSdkReturn(
      this.native.GetScrollBarsAutoVisible(),
      'ScrollView:GetScrollBarsAutoVisible .emmylua/ScrollView.d.lua:85 #1',
      { kind: 'boolean' },
    )
  }
  public GetScrollStep(): number {
    return checkSdkReturn(
      this.native.GetScrollStep(),
      'ScrollView:GetScrollStep .emmylua/ScrollView.d.lua:88 #1',
      { kind: 'number' },
    )
  }
  public GetPageStep(): number {
    return checkSdkReturn(
      this.native.GetPageStep(),
      'ScrollView:GetPageStep .emmylua/ScrollView.d.lua:91 #1',
      { kind: 'number' },
    )
  }
  public GetScrollDeceleration(): number {
    return checkSdkReturn(
      this.native.GetScrollDeceleration(),
      'ScrollView:GetScrollDeceleration .emmylua/ScrollView.d.lua:94 #1',
      { kind: 'number' },
    )
  }
  public GetScrollSnapEpsilon(): number {
    return checkSdkReturn(
      this.native.GetScrollSnapEpsilon(),
      'ScrollView:GetScrollSnapEpsilon .emmylua/ScrollView.d.lua:97 #1',
      { kind: 'number' },
    )
  }
  public GetAutoDisableChildren(): boolean {
    return checkSdkReturn(
      this.native.GetAutoDisableChildren(),
      'ScrollView:GetAutoDisableChildren .emmylua/ScrollView.d.lua:100 #1',
      { kind: 'boolean' },
    )
  }
  public GetAutoDisableThreshold(): number {
    return checkSdkReturn(
      this.native.GetAutoDisableThreshold(),
      'ScrollView:GetAutoDisableThreshold .emmylua/ScrollView.d.lua:103 #1',
      { kind: 'number' },
    )
  }
  public static new(): ScrollView {
    return ScrollViewInstance.wrap(
      checkSdkReturn(Raw.ScrollView.new(), 'ScrollView.new .emmylua/ScrollView.d.lua:21 #1', {
        kind: 'ScrollView',
        classes: ['ScrollView', 'ListView'],
      }),
    )
  }
  public SetViewPositionXY(x: number, y: number): void {
    checkSdkReturn(
      this.native.SetViewPosition(x, y),
      'ScrollView:SetViewPosition .emmylua/ScrollView.d.lua:34 #1',
      { kind: 'nil' },
    )
  }
}
export type ScrollView = ScrollViewInstance
export function ScrollView(): ScrollView {
  return ScrollViewInstance.wrap(
    checkSdkReturn(Raw.ScrollView(), 'ScrollView .emmylua/ScrollView.d.lua:6 #1', {
      kind: 'ScrollView',
      classes: ['ScrollView', 'ListView'],
    }),
  )
}

/**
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
  public get orientation(): number {
    return this.native.orientation
  }
  public set orientation(value: number) {
    this.native.orientation = value
  }
  public get range(): number {
    return this.native.range
  }
  public set range(value: number) {
    this.native.range = value
  }
  public get value(): number {
    return this.native.value
  }
  public set value(value: number) {
    this.native.value = value
  }
  public get knob(): BorderImage {
    return BorderImageInstance.wrap(this.native.knob)
  }
  public get repeatRate(): number {
    return this.native.repeatRate
  }
  public set repeatRate(value: number) {
    this.native.repeatRate = value
  }
  public SetOrientation(orientation: number): void {
    checkSdkReturn(
      this.native.SetOrientation(orientation),
      'Slider:SetOrientation .emmylua/Slider.d.lua:18 #1',
      { kind: 'nil' },
    )
  }
  public SetRange(range: number): void {
    checkSdkReturn(this.native.SetRange(range), 'Slider:SetRange .emmylua/Slider.d.lua:22 #1', {
      kind: 'nil',
    })
  }
  public SetValue(value: number): void {
    checkSdkReturn(this.native.SetValue(value), 'Slider:SetValue .emmylua/Slider.d.lua:26 #1', {
      kind: 'nil',
    })
  }
  public ChangeValue(delta: number): void {
    checkSdkReturn(
      this.native.ChangeValue(delta),
      'Slider:ChangeValue .emmylua/Slider.d.lua:30 #1',
      { kind: 'nil' },
    )
  }
  public SetRepeatRate(rate: number): void {
    checkSdkReturn(
      this.native.SetRepeatRate(rate),
      'Slider:SetRepeatRate .emmylua/Slider.d.lua:34 #1',
      { kind: 'nil' },
    )
  }
  public GetOrientation(): number {
    return checkSdkReturn(
      this.native.GetOrientation(),
      'Slider:GetOrientation .emmylua/Slider.d.lua:37 #1',
      { kind: 'integer' },
    )
  }
  public GetRange(): number {
    return checkSdkReturn(this.native.GetRange(), 'Slider:GetRange .emmylua/Slider.d.lua:40 #1', {
      kind: 'number',
    })
  }
  public GetValue(): number {
    return checkSdkReturn(this.native.GetValue(), 'Slider:GetValue .emmylua/Slider.d.lua:43 #1', {
      kind: 'number',
    })
  }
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
  public GetRepeatRate(): number {
    return checkSdkReturn(
      this.native.GetRepeatRate(),
      'Slider:GetRepeatRate .emmylua/Slider.d.lua:49 #1',
      { kind: 'number' },
    )
  }
  public static new(): Slider {
    return SliderInstance.wrap(
      checkSdkReturn(Raw.Slider.new(), 'Slider.new .emmylua/Slider.d.lua:14 #1', {
        kind: 'Slider',
        classes: ['Slider'],
      }),
    )
  }
}
export type Slider = SliderInstance
export function Slider(): Slider {
  return SliderInstance.wrap(
    checkSdkReturn(Raw.Slider(), 'Slider .emmylua/Slider.d.lua:6 #1', {
      kind: 'Slider',
      classes: ['Slider'],
    }),
  )
}

/**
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
  public get delay(): number {
    return this.native.delay
  }
  public set delay(value: number) {
    this.native.delay = value
  }
  public SetDelay(delay: number): void {
    checkSdkReturn(this.native.SetDelay(delay), 'ToolTip:SetDelay .emmylua/ToolTip.d.lua:14 #1', {
      kind: 'nil',
    })
  }
  public GetDelay(): number {
    return checkSdkReturn(this.native.GetDelay(), 'ToolTip:GetDelay .emmylua/ToolTip.d.lua:17 #1', {
      kind: 'number',
    })
  }
  public static new(): ToolTip {
    return ToolTipInstance.wrap(
      checkSdkReturn(Raw.ToolTip.new(), 'ToolTip.new .emmylua/ToolTip.d.lua:10 #1', {
        kind: 'ToolTip',
        classes: ['ToolTip'],
      }),
    )
  }
}
export type ToolTip = ToolTipInstance
export function ToolTip(): ToolTip {
  return ToolTipInstance.wrap(
    checkSdkReturn(Raw.ToolTip(), 'ToolTip .emmylua/ToolTip.d.lua:6 #1', {
      kind: 'ToolTip',
      classes: ['ToolTip'],
    }),
  )
}

/**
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
  public get selectionColor(): Color {
    return ColorInstance.wrap(this.native.selectionColor)
  }
  public set selectionColor(value: Color) {
    this.native.selectionColor = value.native
  }
  public get hoverColor(): Color {
    return ColorInstance.wrap(this.native.hoverColor)
  }
  public set hoverColor(value: Color) {
    this.native.hoverColor = value.native
  }
  public SetSelectionColor(color: Color): void {
    checkSdkReturn(
      this.native.SetSelectionColor(color.native),
      'UISelectable:SetSelectionColor .emmylua/UISelectable.d.lua:15 #1',
      { kind: 'nil' },
    )
  }
  public SetHoverColor(color: Color): void {
    checkSdkReturn(
      this.native.SetHoverColor(color.native),
      'UISelectable:SetHoverColor .emmylua/UISelectable.d.lua:19 #1',
      { kind: 'nil' },
    )
  }
  public GetSelectionColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetSelectionColor(),
        'UISelectable:GetSelectionColor .emmylua/UISelectable.d.lua:22 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public GetHoverColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetHoverColor(),
        'UISelectable:GetHoverColor .emmylua/UISelectable.d.lua:25 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public static new(): UISelectable {
    return UISelectableInstance.wrap(
      checkSdkReturn(Raw.UISelectable.new(), 'UISelectable.new .emmylua/UISelectable.d.lua:11 #1', {
        kind: 'UISelectable',
        classes: ['UISelectable', 'Text'],
      }),
    )
  }
}
export type UISelectable = UISelectableInstance
export function UISelectable(): UISelectable {
  return UISelectableInstance.wrap(
    checkSdkReturn(Raw.UISelectable(), 'UISelectable .emmylua/UISelectable.d.lua:6 #1', {
      kind: 'UISelectable',
      classes: ['UISelectable', 'Text'],
    }),
  )
}

/**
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
  public get format(): number {
    return this.native.format
  }
  public set format(value: number) {
    this.native.format = value
  }
  public get autoUpdate(): boolean {
    return this.native.autoUpdate
  }
  public set autoUpdate(value: boolean) {
    this.native.autoUpdate = value
  }
  public SetView(scene: Scene, camera: Camera, ...options: [ownScene?: boolean]): void {
    checkSdkReturn(
      this.native.SetView(scene.native, camera.native, ...options),
      'View3D:SetView .emmylua/View3D.d.lua:17 #1',
      { kind: 'nil' },
    )
  }
  public SetFormat(format: number): void {
    checkSdkReturn(this.native.SetFormat(format), 'View3D:SetFormat .emmylua/View3D.d.lua:21 #1', {
      kind: 'nil',
    })
  }
  public SetAutoUpdate(enable: boolean): void {
    checkSdkReturn(
      this.native.SetAutoUpdate(enable),
      'View3D:SetAutoUpdate .emmylua/View3D.d.lua:25 #1',
      { kind: 'nil' },
    )
  }
  public QueueUpdate(): void {
    checkSdkReturn(this.native.QueueUpdate(), 'View3D:QueueUpdate .emmylua/View3D.d.lua:28 #1', {
      kind: 'nil',
    })
  }
  public GetFormat(): number {
    return checkSdkReturn(this.native.GetFormat(), 'View3D:GetFormat .emmylua/View3D.d.lua:31 #1', {
      kind: 'integer',
    })
  }
  public GetAutoUpdate(): boolean {
    return checkSdkReturn(
      this.native.GetAutoUpdate(),
      'View3D:GetAutoUpdate .emmylua/View3D.d.lua:34 #1',
      { kind: 'boolean' },
    )
  }
  public GetScene(): Scene {
    return SceneInstance.wrap(
      checkSdkReturn(this.native.GetScene(), 'View3D:GetScene .emmylua/View3D.d.lua:37 #1', {
        kind: 'Scene',
        classes: ['Scene'],
      }),
    )
  }
  public GetCameraNode(): Node {
    return NodeInstance.wrap(
      checkSdkReturn(
        this.native.GetCameraNode(),
        'View3D:GetCameraNode .emmylua/View3D.d.lua:40 #1',
        { kind: 'Node', classes: ['Node', 'Scene'] },
      ),
    )
  }
  public GetRenderTexture(): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(
        this.native.GetRenderTexture(),
        'View3D:GetRenderTexture .emmylua/View3D.d.lua:43 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  public GetDepthTexture(): Texture2D {
    return Texture2DInstance.wrap(
      checkSdkReturn(
        this.native.GetDepthTexture(),
        'View3D:GetDepthTexture .emmylua/View3D.d.lua:46 #1',
        { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
      ),
    )
  }
  public GetViewport(): Viewport {
    return ViewportInstance.wrap(
      checkSdkReturn(this.native.GetViewport(), 'View3D:GetViewport .emmylua/View3D.d.lua:49 #1', {
        kind: 'Viewport',
        classes: ['Viewport'],
      }),
    )
  }
  public static new(): View3D {
    return View3DInstance.wrap(
      checkSdkReturn(Raw.View3D.new(), 'View3D.new .emmylua/View3D.d.lua:11 #1', {
        kind: 'View3D',
        classes: ['View3D'],
      }),
    )
  }
}
export type View3D = View3DInstance
export function View3D(): View3D {
  return View3DInstance.wrap(
    checkSdkReturn(Raw.View3D(), 'View3D .emmylua/View3D.d.lua:6 #1', {
      kind: 'View3D',
      classes: ['View3D'],
    }),
  )
}

/**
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
  public get movable(): boolean {
    return this.native.movable
  }
  public set movable(value: boolean) {
    this.native.movable = value
  }
  public get resizable(): boolean {
    return this.native.resizable
  }
  public set resizable(value: boolean) {
    this.native.resizable = value
  }
  public get fixedWidthResizing(): boolean {
    return this.native.fixedWidthResizing
  }
  public set fixedWidthResizing(value: boolean) {
    this.native.fixedWidthResizing = value
  }
  public get fixedHeightResizing(): boolean {
    return this.native.fixedHeightResizing
  }
  public set fixedHeightResizing(value: boolean) {
    this.native.fixedHeightResizing = value
  }
  public get resizeBorder(): IntRect {
    return IntRectInstance.wrap(this.native.resizeBorder)
  }
  public set resizeBorder(value: IntRect) {
    this.native.resizeBorder = value.native
  }
  public get modal(): boolean {
    return this.native.modal
  }
  public set modal(value: boolean) {
    this.native.modal = value
  }
  public get modalShadeColor(): Color {
    return ColorInstance.wrap(this.native.modalShadeColor)
  }
  public set modalShadeColor(value: Color) {
    this.native.modalShadeColor = value.native
  }
  public get modalFrameColor(): Color {
    return ColorInstance.wrap(this.native.modalFrameColor)
  }
  public set modalFrameColor(value: Color) {
    this.native.modalFrameColor = value.native
  }
  public get modalFrameSize(): IntVector2 {
    return IntVector2Instance.wrap(this.native.modalFrameSize)
  }
  public set modalFrameSize(value: IntVector2) {
    this.native.modalFrameSize = value.native
  }
  public get modalAutoDismiss(): boolean {
    return this.native.modalAutoDismiss
  }
  public set modalAutoDismiss(value: boolean) {
    this.native.modalAutoDismiss = value
  }
  public SetMovable(enable: boolean): void {
    checkSdkReturn(
      this.native.SetMovable(enable),
      'Window:SetMovable .emmylua/Window.d.lua:47 #1',
      { kind: 'nil' },
    )
  }
  public SetResizable(enable: boolean): void {
    checkSdkReturn(
      this.native.SetResizable(enable),
      'Window:SetResizable .emmylua/Window.d.lua:51 #1',
      { kind: 'nil' },
    )
  }
  public SetFixedWidthResizing(enable: boolean): void {
    checkSdkReturn(
      this.native.SetFixedWidthResizing(enable),
      'Window:SetFixedWidthResizing .emmylua/Window.d.lua:55 #1',
      { kind: 'nil' },
    )
  }
  public SetFixedHeightResizing(enable: boolean): void {
    checkSdkReturn(
      this.native.SetFixedHeightResizing(enable),
      'Window:SetFixedHeightResizing .emmylua/Window.d.lua:59 #1',
      { kind: 'nil' },
    )
  }
  public SetResizeBorder(rect: IntRect): void {
    checkSdkReturn(
      this.native.SetResizeBorder(rect.native),
      'Window:SetResizeBorder .emmylua/Window.d.lua:63 #1',
      { kind: 'nil' },
    )
  }
  public SetModal(modal: boolean): void {
    checkSdkReturn(this.native.SetModal(modal), 'Window:SetModal .emmylua/Window.d.lua:67 #1', {
      kind: 'nil',
    })
  }
  public SetModalShadeColor(color: Color): void {
    checkSdkReturn(
      this.native.SetModalShadeColor(color.native),
      'Window:SetModalShadeColor .emmylua/Window.d.lua:71 #1',
      { kind: 'nil' },
    )
  }
  public SetModalFrameColor(color: Color): void {
    checkSdkReturn(
      this.native.SetModalFrameColor(color.native),
      'Window:SetModalFrameColor .emmylua/Window.d.lua:75 #1',
      { kind: 'nil' },
    )
  }
  public SetModalFrameSize(size: IntVector2): void {
    checkSdkReturn(
      this.native.SetModalFrameSize(size.native),
      'Window:SetModalFrameSize .emmylua/Window.d.lua:79 #1',
      { kind: 'nil' },
    )
  }
  public SetModalAutoDismiss(enable: boolean): void {
    checkSdkReturn(
      this.native.SetModalAutoDismiss(enable),
      'Window:SetModalAutoDismiss .emmylua/Window.d.lua:83 #1',
      { kind: 'nil' },
    )
  }
  public IsMovable(): boolean {
    return checkSdkReturn(this.native.IsMovable(), 'Window:IsMovable .emmylua/Window.d.lua:86 #1', {
      kind: 'boolean',
    })
  }
  public IsResizable(): boolean {
    return checkSdkReturn(
      this.native.IsResizable(),
      'Window:IsResizable .emmylua/Window.d.lua:89 #1',
      { kind: 'boolean' },
    )
  }
  public GetFixedWidthResizing(): boolean {
    return checkSdkReturn(
      this.native.GetFixedWidthResizing(),
      'Window:GetFixedWidthResizing .emmylua/Window.d.lua:92 #1',
      { kind: 'boolean' },
    )
  }
  public GetFixedHeightResizing(): boolean {
    return checkSdkReturn(
      this.native.GetFixedHeightResizing(),
      'Window:GetFixedHeightResizing .emmylua/Window.d.lua:95 #1',
      { kind: 'boolean' },
    )
  }
  public GetResizeBorder(): IntRect {
    return IntRectInstance.wrap(
      checkSdkReturn(
        this.native.GetResizeBorder(),
        'Window:GetResizeBorder .emmylua/Window.d.lua:98 #1',
        { kind: 'IntRect', classes: ['IntRect'] },
      ),
    )
  }
  public IsModal(): boolean {
    return checkSdkReturn(this.native.IsModal(), 'Window:IsModal .emmylua/Window.d.lua:101 #1', {
      kind: 'boolean',
    })
  }
  public GetModalShadeColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetModalShadeColor(),
        'Window:GetModalShadeColor .emmylua/Window.d.lua:104 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public GetModalFrameColor(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(
        this.native.GetModalFrameColor(),
        'Window:GetModalFrameColor .emmylua/Window.d.lua:107 #1',
        { kind: 'Color', classes: ['Color'] },
      ),
    )
  }
  public GetModalFrameSize(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(
        this.native.GetModalFrameSize(),
        'Window:GetModalFrameSize .emmylua/Window.d.lua:110 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  public GetModalAutoDismiss(): boolean {
    return checkSdkReturn(
      this.native.GetModalAutoDismiss(),
      'Window:GetModalAutoDismiss .emmylua/Window.d.lua:113 #1',
      { kind: 'boolean' },
    )
  }
  public static new(): Window {
    return WindowInstance.wrap(
      checkSdkReturn(Raw.Window.new(), 'Window.new .emmylua/Window.d.lua:43 #1', {
        kind: 'Window',
        classes: ['Window', 'View3D'],
      }),
    )
  }
}
export type Window = WindowInstance
export function Window(): Window {
  return WindowInstance.wrap(
    checkSdkReturn(Raw.Window(), 'Window .emmylua/Window.d.lua:30 #1', {
      kind: 'Window',
      classes: ['Window', 'View3D'],
    }),
  )
}
export function GetUI(): UI {
  return UIInstance.wrap(
    checkSdkReturn(Raw.GetUI(), 'GetUI .emmylua/UI.d.lua:255 #1', { kind: 'UI', classes: ['UI'] }),
  )
}

/**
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
export type HierarchyContainer = HierarchyContainerInstance
interface ChildTypes {
  readonly BorderImage: BorderImage
  readonly Button: Button
  readonly CheckBox: CheckBox
  readonly Cursor: Cursor
  readonly DropDownList: DropDownList
  readonly HierarchyContainer: HierarchyContainer
  readonly LineEdit: LineEdit
  readonly ListView: ListView
  readonly Menu: Menu
  readonly ProgressBar: ProgressBar
  readonly ScrollBar: ScrollBar
  readonly ScrollView: ScrollView
  readonly Slider: Slider
  readonly Sprite: Sprite
  readonly Text: Text
  readonly ToolTip: ToolTip
  readonly UIElement: UIElement
  readonly UISelectable: UISelectable
  readonly View3D: View3D
  readonly Window: Window
}

/**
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
