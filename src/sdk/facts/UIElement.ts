import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/UIElement
// --- HorizontalAlignment enum values
// ---@alias HorizontalAlignment integer
// ---@type HorizontalAlignment
// ---@type HorizontalAlignment
// ---@type HorizontalAlignment
// ---@type HorizontalAlignment
// --- VerticalAlignment enum values
// ---@alias VerticalAlignment integer
// ---@type VerticalAlignment
// ---@type VerticalAlignment
// ---@type VerticalAlignment
// ---@type VerticalAlignment
// --- Corner enum values
// ---@alias Corner integer
// ---@type Corner
// ---@type Corner
// ---@type Corner
// ---@type Corner
// ---@type Corner
// --- Orientation enum values
// ---@alias Orientation integer
// ---@type Orientation
// ---@type Orientation
// --- FocusMode enum values
// ---@alias FocusMode integer
// ---@type FocusMode
// ---@type FocusMode
// ---@type FocusMode
// ---@type FocusMode
// --- LayoutMode enum values
// ---@alias LayoutMode integer
// ---@type LayoutMode
// ---@type LayoutMode
// ---@type LayoutMode
// --- TraversalMode enum values
// ---@alias TraversalMode integer
// ---@type TraversalMode
// ---@type TraversalMode
// ---@class UIElement : Animatable
// ---@overload fun(): UIElement
// ---@field screenPosition IntVector2
// ---@field name string
// ---@field position IntVector2
// ---@field size IntVector2
// ---@field width integer
// ---@field height integer
// ---@field minSize IntVector2
// ---@field minWidth integer
// ---@field minHeight integer
// ---@field maxSize IntVector2
// ---@field maxWidth integer
// ---@field maxHeight integer
// ---@field fixedSize boolean
// ---@field fixedWidth boolean
// ---@field fixedHeight boolean
// ---@field childOffset IntVector2
// ---@field horizontalAlignment HorizontalAlignment
// ---@field verticalAlignment VerticalAlignment
// ---@field enableAnchor boolean
// ---@field minOffset IntVector2
// ---@field maxOffset IntVector2
// ---@field minAnchor Vector2
// ---@field maxAnchor Vector2
// ---@field pivot Vector2
// ---@field scale Vector2
// ---@field rotate number
// ---@field clipBorder IntRect
// ---@field color Color
// ---@field priority integer
// ---@field opacity number
// ---@field derivedOpacity number
// ---@field bringToFront boolean
// ---@field bringToBack boolean
// ---@field clipChildren boolean
// ---@field sortChildren boolean
// ---@field useDerivedOpacity boolean
// ---@field focus boolean
// ---@field enabled boolean
// ---@field enabledSelf boolean
// ---@field editable boolean
// ---@field selected boolean
// ---@field visible boolean
// ---@field visibleEffective boolean
// ---@field hovering boolean
// ---@field internal boolean
// ---@field colorGradient boolean
// ---@field focusMode FocusMode
// ---@field dragDropMode integer
// ---@field style string
// ---@field defaultStyle XMLFile
// ---@field layoutMode LayoutMode
// ---@field layoutSpacing integer
// ---@field layoutBorder IntRect
// ---@field layoutFlexScale Vector2
// ---@field numChildren integer
// ---@field parent UIElement
// ---@field root UIElement
// ---@field derivedColor Color
// ---@field combinedScreenRect IntRect
// ---@field indent integer
// ---@field indentSpacing integer
// ---@field indentWidth integer
// ---@field traversalMode TraversalMode
// ---@field elementEventSender boolean
// ---@field CreateChild __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT
// ---@return UIElement
// ---@return IntVector2
// ---@param source Deserializer
// ---@return boolean
// ---@param fileName string
// ---@return boolean
// ---@param dest Serializer
// ---@param indentation? string
// ---@return boolean
// ---@param fileName string
// ---@param indentation? string
// ---@return boolean
// ---@param dest XMLElement
// ---@return boolean
// ---@param name string
// ---@return nil
// ---@param position IntVector2
// ---@return nil
// ---@param x integer
// ---@param y integer
// ---@return nil
// ---@param size IntVector2
// ---@return nil
// ---@param width integer
// ---@param height integer
// ---@return nil
// ---@param width integer
// ---@return nil
// ---@param height integer
// ---@return nil
// ---@param minSize IntVector2
// ---@return nil
// ---@param width integer
// ---@param height integer
// ---@return nil
// ---@param width integer
// ---@return nil
// ---@param height integer
// ---@return nil
// ---@param maxSize IntVector2
// ---@return nil
// ---@param width integer
// ---@param height integer
// ---@return nil
// ---@param width integer
// ---@return nil
// ---@param height integer
// ---@return nil
// ---@param size IntVector2
// ---@return nil
// ---@param width integer
// ---@param height integer
// ---@return nil
// ---@param width integer
// ---@return nil
// ---@param height integer
// ---@return nil
// ---@param hAlign HorizontalAlignment
// ---@param vAlign VerticalAlignment
// ---@return nil
// ---@param align HorizontalAlignment
// ---@return nil
// ---@param align VerticalAlignment
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param anchor Vector2
// ---@return nil
// ---@param x number
// ---@param y number
// ---@return nil
// ---@param anchor Vector2
// ---@return nil
// ---@param x number
// ---@param y number
// ---@return nil
// ---@param offset IntVector2
// ---@return nil
// ---@param offset IntVector2
// ---@return nil
// ---@param pivot Vector2
// ---@return nil
// ---@param x number
// ---@param y number
// ---@return nil
// ---@param scale Vector2
// ---@return nil
// ---@param x number
// ---@param y number
// ---@return nil
// ---@return Vector2
// ---@param angle number
// ---@return nil
// ---@return number
// ---@param rect IntRect
// ---@return nil
// ---@param color Color
// ---@return nil
// ---@param corner Corner
// ---@param color Color
// ---@return nil
// ---@param priority integer
// ---@return nil
// ---@param opacity number
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param mode FocusMode
// ---@return nil
// ---@param mode DragAndDropMode
// ---@return nil
// ---@param styleName string
// ---@param file? XMLFile
// ---@return boolean
// ---@param element XMLElement
// ---@return boolean
// ---@param file? XMLFile
// ---@return boolean
// ---@param style XMLFile
// ---@return nil
// ---@param mode LayoutMode
// ---@param spacing? integer
// ---@param border? IntRect
// ---@return nil
// ---@param mode LayoutMode
// ---@return nil
// ---@param spacing integer
// ---@return nil
// ---@param border IntRect
// ---@return nil
// ---@param scale Vector2
// ---@return nil
// ---@param indent integer
// ---@return nil
// ---@param indentSpacing integer
// ---@return nil
// ---@return nil
// ---@return nil
// ---@return nil
// ---@return nil
// ---@param element UIElement
// ---@return nil
// ---@param index integer
// ---@param element UIElement
// ---@return nil
// ---@param element UIElement
// ---@param index? integer
// ---@return nil
// ---@param index integer
// ---@return nil
// ---@return nil
// ---@return nil
// ---@param element UIElement
// ---@return integer
// ---@param parent UIElement
// ---@param index? integer
// ---@return nil
// ---@param key StringHash|string
// ---@param value VariantInput
// ---@return nil
// ---@param key string
// ---@param value VariantInput
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param traversalMode TraversalMode
// ---@return nil
// ---@param flag boolean
// ---@return nil
// ---@param tag string
// ---@return nil
// ---@param tags string
// ---@param separator string
// ---@return nil
// ---@param tag string
// ---@return boolean
// ---@return nil
// ---@return string
// ---@return IntVector2
// ---@return IntVector2
// ---@return integer
// ---@return integer
// ---@return IntVector2
// ---@return integer
// ---@return integer
// ---@return IntVector2
// ---@return integer
// ---@return integer
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return IntVector2
// ---@return HorizontalAlignment
// ---@return VerticalAlignment
// ---@return boolean
// ---@return Vector2
// ---@return Vector2
// ---@return IntVector2
// ---@return IntVector2
// ---@return Vector2
// ---@return IntRect
// ---@param corner Corner
// ---@return Color
// ---@return Color
// ---@return integer
// ---@return number
// ---@return number
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return FocusMode
// ---@return DragAndDropMode
// ---@return string
// ---@param recursiveUp? boolean
// ---@return XMLFile
// ---@return LayoutMode
// ---@return integer
// ---@return IntRect
// ---@return Vector2
// ---@param recursive? boolean
// ---@return integer
// ---@return integer
// ---@return integer
// ---@param name string
// ---@param recursive? boolean
// ---@return UIElement
// ---@param index integer
// ---@return UIElement
// ---@param element UIElement
// ---@return boolean
// ---@return UIElement
// ---@return UIElement
// ---@return Color
// ---@param key StringHash|string
// ---@return Variant
// ---@param key string
// ---@return Variant
// ---@return VariantMap
// ---@param tag string
// ---@return boolean
// ---@return StringVector
// ---@param tag string
// ---@param recursive? boolean
// ---@return UIElement[]
// ---@param screenPosition IntVector2
// ---@return IntVector2
// ---@param position IntVector2
// ---@return IntVector2
// ---@param position IntVector2
// ---@param isScreen boolean
// ---@return boolean
// ---@param position IntVector2
// ---@param isScreen boolean
// ---@return boolean
// ---@return IntRect
// ---@return nil
// ---@return integer
// ---@return integer
// ---@return integer
// ---@param offset IntVector2
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@return TraversalMode
// ---@return boolean
// ---@return UIElement
// -- Global variables
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/UIElement.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'HorizontalAlignment',
      documentation: 'HorizontalAlignment enum values',
      invocation: 'global',
      declaration: 'HorizontalAlignment integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'HA_LEFT',
      documentation: '',
      invocation: 'global',
      declaration: 'HA_LEFT = 0',
      annotations: ['@type HorizontalAlignment'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'HA_CENTER',
      documentation: '',
      invocation: 'global',
      declaration: 'HA_CENTER = HA_CENTER',
      annotations: ['@type HorizontalAlignment'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'HA_RIGHT',
      documentation: '',
      invocation: 'global',
      declaration: 'HA_RIGHT = HA_RIGHT',
      annotations: ['@type HorizontalAlignment'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'HA_CUSTOM',
      documentation: '',
      invocation: 'global',
      declaration: 'HA_CUSTOM = HA_CUSTOM',
      annotations: ['@type HorizontalAlignment'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 18,
      kind: 'alias',
      owner: '',
      name: 'VerticalAlignment',
      documentation: 'VerticalAlignment enum values',
      invocation: 'global',
      declaration: 'VerticalAlignment integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'VA_TOP',
      documentation: '',
      invocation: 'global',
      declaration: 'VA_TOP = 0',
      annotations: ['@type VerticalAlignment'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 23,
      kind: 'value',
      owner: '',
      name: 'VA_CENTER',
      documentation: '',
      invocation: 'global',
      declaration: 'VA_CENTER = VA_CENTER',
      annotations: ['@type VerticalAlignment'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 25,
      kind: 'value',
      owner: '',
      name: 'VA_BOTTOM',
      documentation: '',
      invocation: 'global',
      declaration: 'VA_BOTTOM = VA_BOTTOM',
      annotations: ['@type VerticalAlignment'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 27,
      kind: 'value',
      owner: '',
      name: 'VA_CUSTOM',
      documentation: '',
      invocation: 'global',
      declaration: 'VA_CUSTOM = VA_CUSTOM',
      annotations: ['@type VerticalAlignment'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 30,
      kind: 'alias',
      owner: '',
      name: 'Corner',
      documentation: 'Corner enum values',
      invocation: 'global',
      declaration: 'Corner integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 33,
      kind: 'value',
      owner: '',
      name: 'C_TOPLEFT',
      documentation: '',
      invocation: 'global',
      declaration: 'C_TOPLEFT = 0',
      annotations: ['@type Corner'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 35,
      kind: 'value',
      owner: '',
      name: 'C_TOPRIGHT',
      documentation: '',
      invocation: 'global',
      declaration: 'C_TOPRIGHT = C_TOPRIGHT',
      annotations: ['@type Corner'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 37,
      kind: 'value',
      owner: '',
      name: 'C_BOTTOMLEFT',
      documentation: '',
      invocation: 'global',
      declaration: 'C_BOTTOMLEFT = C_BOTTOMLEFT',
      annotations: ['@type Corner'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 39,
      kind: 'value',
      owner: '',
      name: 'C_BOTTOMRIGHT',
      documentation: '',
      invocation: 'global',
      declaration: 'C_BOTTOMRIGHT = C_BOTTOMRIGHT',
      annotations: ['@type Corner'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 41,
      kind: 'value',
      owner: '',
      name: 'MAX_UIELEMENT_CORNERS',
      documentation: '',
      invocation: 'global',
      declaration: 'MAX_UIELEMENT_CORNERS = MAX_UIELEMENT_CORNERS',
      annotations: ['@type Corner'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 44,
      kind: 'alias',
      owner: '',
      name: 'Orientation',
      documentation: 'Orientation enum values',
      invocation: 'global',
      declaration: 'Orientation integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 47,
      kind: 'value',
      owner: '',
      name: 'O_HORIZONTAL',
      documentation: '',
      invocation: 'global',
      declaration: 'O_HORIZONTAL = 0',
      annotations: ['@type Orientation'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 49,
      kind: 'value',
      owner: '',
      name: 'O_VERTICAL',
      documentation: '',
      invocation: 'global',
      declaration: 'O_VERTICAL = O_VERTICAL',
      annotations: ['@type Orientation'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 52,
      kind: 'alias',
      owner: '',
      name: 'FocusMode',
      documentation: 'FocusMode enum values',
      invocation: 'global',
      declaration: 'FocusMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 55,
      kind: 'value',
      owner: '',
      name: 'FM_NOTFOCUSABLE',
      documentation: '',
      invocation: 'global',
      declaration: 'FM_NOTFOCUSABLE = 0',
      annotations: ['@type FocusMode'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 57,
      kind: 'value',
      owner: '',
      name: 'FM_RESETFOCUS',
      documentation: '',
      invocation: 'global',
      declaration: 'FM_RESETFOCUS = FM_RESETFOCUS',
      annotations: ['@type FocusMode'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 59,
      kind: 'value',
      owner: '',
      name: 'FM_FOCUSABLE',
      documentation: '',
      invocation: 'global',
      declaration: 'FM_FOCUSABLE = FM_FOCUSABLE',
      annotations: ['@type FocusMode'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 61,
      kind: 'value',
      owner: '',
      name: 'FM_FOCUSABLE_DEFOCUSABLE',
      documentation: '',
      invocation: 'global',
      declaration: 'FM_FOCUSABLE_DEFOCUSABLE = FM_FOCUSABLE_DEFOCUSABLE',
      annotations: ['@type FocusMode'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 64,
      kind: 'alias',
      owner: '',
      name: 'LayoutMode',
      documentation: 'LayoutMode enum values',
      invocation: 'global',
      declaration: 'LayoutMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 67,
      kind: 'value',
      owner: '',
      name: 'LM_FREE',
      documentation: '',
      invocation: 'global',
      declaration: 'LM_FREE = 0',
      annotations: ['@type LayoutMode'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 69,
      kind: 'value',
      owner: '',
      name: 'LM_HORIZONTAL',
      documentation: '',
      invocation: 'global',
      declaration: 'LM_HORIZONTAL = LM_HORIZONTAL',
      annotations: ['@type LayoutMode'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 71,
      kind: 'value',
      owner: '',
      name: 'LM_VERTICAL',
      documentation: '',
      invocation: 'global',
      declaration: 'LM_VERTICAL = LM_VERTICAL',
      annotations: ['@type LayoutMode'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 74,
      kind: 'alias',
      owner: '',
      name: 'TraversalMode',
      documentation: 'TraversalMode enum values',
      invocation: 'global',
      declaration: 'TraversalMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 77,
      kind: 'value',
      owner: '',
      name: 'TM_BREADTH_FIRST',
      documentation: '',
      invocation: 'global',
      declaration: 'TM_BREADTH_FIRST = 0',
      annotations: ['@type TraversalMode'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 79,
      kind: 'value',
      owner: '',
      name: 'TM_DEPTH_FIRST',
      documentation: '',
      invocation: 'global',
      declaration: 'TM_DEPTH_FIRST = TM_DEPTH_FIRST',
      annotations: ['@type TraversalMode'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 81,
      kind: 'class',
      owner: '',
      name: 'UIElement',
      documentation: '',
      invocation: 'global',
      declaration: 'UIElement : Animatable',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 83,
      kind: 'field',
      owner: 'UIElement',
      name: 'screenPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'screenPosition IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 84,
      kind: 'field',
      owner: 'UIElement',
      name: 'name',
      documentation: '',
      invocation: 'instance',
      declaration: 'name string',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 85,
      kind: 'field',
      owner: 'UIElement',
      name: 'position',
      documentation: '',
      invocation: 'instance',
      declaration: 'position IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 86,
      kind: 'field',
      owner: 'UIElement',
      name: 'size',
      documentation: '',
      invocation: 'instance',
      declaration: 'size IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 87,
      kind: 'field',
      owner: 'UIElement',
      name: 'width',
      documentation: '',
      invocation: 'instance',
      declaration: 'width integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 88,
      kind: 'field',
      owner: 'UIElement',
      name: 'height',
      documentation: '',
      invocation: 'instance',
      declaration: 'height integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 89,
      kind: 'field',
      owner: 'UIElement',
      name: 'minSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'minSize IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 90,
      kind: 'field',
      owner: 'UIElement',
      name: 'minWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'minWidth integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 91,
      kind: 'field',
      owner: 'UIElement',
      name: 'minHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'minHeight integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 92,
      kind: 'field',
      owner: 'UIElement',
      name: 'maxSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxSize IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 93,
      kind: 'field',
      owner: 'UIElement',
      name: 'maxWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxWidth integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 94,
      kind: 'field',
      owner: 'UIElement',
      name: 'maxHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxHeight integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 95,
      kind: 'field',
      owner: 'UIElement',
      name: 'fixedSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'fixedSize boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 96,
      kind: 'field',
      owner: 'UIElement',
      name: 'fixedWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'fixedWidth boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 97,
      kind: 'field',
      owner: 'UIElement',
      name: 'fixedHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'fixedHeight boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 98,
      kind: 'field',
      owner: 'UIElement',
      name: 'childOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'childOffset IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 99,
      kind: 'field',
      owner: 'UIElement',
      name: 'horizontalAlignment',
      documentation: '',
      invocation: 'instance',
      declaration: 'horizontalAlignment HorizontalAlignment',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 100,
      kind: 'field',
      owner: 'UIElement',
      name: 'verticalAlignment',
      documentation: '',
      invocation: 'instance',
      declaration: 'verticalAlignment VerticalAlignment',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 101,
      kind: 'field',
      owner: 'UIElement',
      name: 'enableAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'enableAnchor boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 102,
      kind: 'field',
      owner: 'UIElement',
      name: 'minOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'minOffset IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 103,
      kind: 'field',
      owner: 'UIElement',
      name: 'maxOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxOffset IntVector2',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 104,
      kind: 'field',
      owner: 'UIElement',
      name: 'minAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'minAnchor Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 105,
      kind: 'field',
      owner: 'UIElement',
      name: 'maxAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxAnchor Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 106,
      kind: 'field',
      owner: 'UIElement',
      name: 'pivot',
      documentation: '',
      invocation: 'instance',
      declaration: 'pivot Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 107,
      kind: 'field',
      owner: 'UIElement',
      name: 'scale',
      documentation: '',
      invocation: 'instance',
      declaration: 'scale Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 108,
      kind: 'field',
      owner: 'UIElement',
      name: 'rotate',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotate number',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 109,
      kind: 'field',
      owner: 'UIElement',
      name: 'clipBorder',
      documentation: '',
      invocation: 'instance',
      declaration: 'clipBorder IntRect',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 110,
      kind: 'field',
      owner: 'UIElement',
      name: 'color',
      documentation: '',
      invocation: 'instance',
      declaration: 'color Color',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 111,
      kind: 'field',
      owner: 'UIElement',
      name: 'priority',
      documentation: '',
      invocation: 'instance',
      declaration: 'priority integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 112,
      kind: 'field',
      owner: 'UIElement',
      name: 'opacity',
      documentation: '',
      invocation: 'instance',
      declaration: 'opacity number',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 113,
      kind: 'field',
      owner: 'UIElement',
      name: 'derivedOpacity',
      documentation: '',
      invocation: 'instance',
      declaration: 'derivedOpacity number',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 114,
      kind: 'field',
      owner: 'UIElement',
      name: 'bringToFront',
      documentation: '',
      invocation: 'instance',
      declaration: 'bringToFront boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 115,
      kind: 'field',
      owner: 'UIElement',
      name: 'bringToBack',
      documentation: '',
      invocation: 'instance',
      declaration: 'bringToBack boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 116,
      kind: 'field',
      owner: 'UIElement',
      name: 'clipChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'clipChildren boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 117,
      kind: 'field',
      owner: 'UIElement',
      name: 'sortChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'sortChildren boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 118,
      kind: 'field',
      owner: 'UIElement',
      name: 'useDerivedOpacity',
      documentation: '',
      invocation: 'instance',
      declaration: 'useDerivedOpacity boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 119,
      kind: 'field',
      owner: 'UIElement',
      name: 'focus',
      documentation: '',
      invocation: 'instance',
      declaration: 'focus boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 120,
      kind: 'field',
      owner: 'UIElement',
      name: 'enabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'enabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 121,
      kind: 'field',
      owner: 'UIElement',
      name: 'enabledSelf',
      documentation: '',
      invocation: 'instance',
      declaration: 'enabledSelf boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 122,
      kind: 'field',
      owner: 'UIElement',
      name: 'editable',
      documentation: '',
      invocation: 'instance',
      declaration: 'editable boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 123,
      kind: 'field',
      owner: 'UIElement',
      name: 'selected',
      documentation: '',
      invocation: 'instance',
      declaration: 'selected boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 124,
      kind: 'field',
      owner: 'UIElement',
      name: 'visible',
      documentation: '',
      invocation: 'instance',
      declaration: 'visible boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 125,
      kind: 'field',
      owner: 'UIElement',
      name: 'visibleEffective',
      documentation: '',
      invocation: 'instance',
      declaration: 'visibleEffective boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 126,
      kind: 'field',
      owner: 'UIElement',
      name: 'hovering',
      documentation: '',
      invocation: 'instance',
      declaration: 'hovering boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 127,
      kind: 'field',
      owner: 'UIElement',
      name: 'internal',
      documentation: '',
      invocation: 'instance',
      declaration: 'internal boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 128,
      kind: 'field',
      owner: 'UIElement',
      name: 'colorGradient',
      documentation: '',
      invocation: 'instance',
      declaration: 'colorGradient boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 129,
      kind: 'field',
      owner: 'UIElement',
      name: 'focusMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'focusMode FocusMode',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 130,
      kind: 'field',
      owner: 'UIElement',
      name: 'dragDropMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'dragDropMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 131,
      kind: 'field',
      owner: 'UIElement',
      name: 'style',
      documentation: '',
      invocation: 'instance',
      declaration: 'style string',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 132,
      kind: 'field',
      owner: 'UIElement',
      name: 'defaultStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'defaultStyle XMLFile',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 133,
      kind: 'field',
      owner: 'UIElement',
      name: 'layoutMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'layoutMode LayoutMode',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 134,
      kind: 'field',
      owner: 'UIElement',
      name: 'layoutSpacing',
      documentation: '',
      invocation: 'instance',
      declaration: 'layoutSpacing integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 135,
      kind: 'field',
      owner: 'UIElement',
      name: 'layoutBorder',
      documentation: '',
      invocation: 'instance',
      declaration: 'layoutBorder IntRect',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 136,
      kind: 'field',
      owner: 'UIElement',
      name: 'layoutFlexScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'layoutFlexScale Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 137,
      kind: 'field',
      owner: 'UIElement',
      name: 'numChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'numChildren integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 138,
      kind: 'field',
      owner: 'UIElement',
      name: 'parent',
      documentation: '',
      invocation: 'instance',
      declaration: 'parent UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 139,
      kind: 'field',
      owner: 'UIElement',
      name: 'root',
      documentation: '',
      invocation: 'instance',
      declaration: 'root UIElement',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 140,
      kind: 'field',
      owner: 'UIElement',
      name: 'derivedColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'derivedColor Color',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 141,
      kind: 'field',
      owner: 'UIElement',
      name: 'combinedScreenRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'combinedScreenRect IntRect',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 142,
      kind: 'field',
      owner: 'UIElement',
      name: 'indent',
      documentation: '',
      invocation: 'instance',
      declaration: 'indent integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 143,
      kind: 'field',
      owner: 'UIElement',
      name: 'indentSpacing',
      documentation: '',
      invocation: 'instance',
      declaration: 'indentSpacing integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 144,
      kind: 'field',
      owner: 'UIElement',
      name: 'indentWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'indentWidth integer',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 145,
      kind: 'field',
      owner: 'UIElement',
      name: 'traversalMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'traversalMode TraversalMode',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 146,
      kind: 'field',
      owner: 'UIElement',
      name: 'elementEventSender',
      documentation: '',
      invocation: 'instance',
      declaration: 'elementEventSender boolean',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 147,
      kind: 'field',
      owner: 'UIElement',
      name: 'CreateChild',
      documentation: '',
      invocation: 'instance',
      declaration:
        'CreateChild __union_func__type_str__name_str_opt__index_int_opt__ret_UIElementT',
      annotations: [],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 148,
      kind: 'value',
      owner: '',
      name: 'UIElement',
      documentation: '',
      invocation: 'global',
      declaration: 'UIElement = {}',
      annotations: ['@overload fun(): UIElement'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 151,
      kind: 'function',
      owner: 'UIElement',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'UIElement.new() end',
      annotations: ['@return UIElement'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 154,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetScreenPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetScreenPosition() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 158,
      kind: 'function',
      owner: 'UIElement',
      name: 'LoadXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:LoadXML(source) end',
      annotations: ['@param source Deserializer', '@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 162,
      kind: 'function',
      owner: 'UIElement',
      name: 'LoadXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:LoadXML(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 167,
      kind: 'function',
      owner: 'UIElement',
      name: 'SaveXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SaveXML(dest, indentation) end',
      annotations: ['@param dest Serializer', '@param indentation? string', '@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 172,
      kind: 'function',
      owner: 'UIElement',
      name: 'SaveXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SaveXML(fileName, indentation) end',
      annotations: ['@param fileName string', '@param indentation? string', '@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 176,
      kind: 'function',
      owner: 'UIElement',
      name: 'FilterAttributes',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:FilterAttributes(dest) end',
      annotations: ['@param dest XMLElement', '@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 180,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetName(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 184,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetPosition(position) end',
      annotations: ['@param position IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 189,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetPosition(x, y) end',
      annotations: ['@param x integer', '@param y integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 193,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetSize(size) end',
      annotations: ['@param size IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 198,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetSize(width, height) end',
      annotations: ['@param width integer', '@param height integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 202,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetWidth(width) end',
      annotations: ['@param width integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 206,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetHeight(height) end',
      annotations: ['@param height integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 210,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetMinSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetMinSize(minSize) end',
      annotations: ['@param minSize IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 215,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetMinSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetMinSize(width, height) end',
      annotations: ['@param width integer', '@param height integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 219,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetMinWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetMinWidth(width) end',
      annotations: ['@param width integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 223,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetMinHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetMinHeight(height) end',
      annotations: ['@param height integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 227,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetMaxSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetMaxSize(maxSize) end',
      annotations: ['@param maxSize IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 232,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetMaxSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetMaxSize(width, height) end',
      annotations: ['@param width integer', '@param height integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 236,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetMaxWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetMaxWidth(width) end',
      annotations: ['@param width integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 240,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetMaxHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetMaxHeight(height) end',
      annotations: ['@param height integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 244,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetFixedSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetFixedSize(size) end',
      annotations: ['@param size IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 249,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetFixedSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetFixedSize(width, height) end',
      annotations: ['@param width integer', '@param height integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 253,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetFixedWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetFixedWidth(width) end',
      annotations: ['@param width integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 257,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetFixedHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetFixedHeight(height) end',
      annotations: ['@param height integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 262,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetAlignment',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetAlignment(hAlign, vAlign) end',
      annotations: [
        '@param hAlign HorizontalAlignment',
        '@param vAlign VerticalAlignment',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 266,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetHorizontalAlignment',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetHorizontalAlignment(align) end',
      annotations: ['@param align HorizontalAlignment', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 270,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetVerticalAlignment',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetVerticalAlignment(align) end',
      annotations: ['@param align VerticalAlignment', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 274,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetEnableAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetEnableAnchor(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 278,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetMinAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetMinAnchor(anchor) end',
      annotations: ['@param anchor Vector2', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 283,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetMinAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetMinAnchor(x, y) end',
      annotations: ['@param x number', '@param y number', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 287,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetMaxAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetMaxAnchor(anchor) end',
      annotations: ['@param anchor Vector2', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 292,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetMaxAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetMaxAnchor(x, y) end',
      annotations: ['@param x number', '@param y number', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 296,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetMinOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetMinOffset(offset) end',
      annotations: ['@param offset IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 300,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetMaxOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetMaxOffset(offset) end',
      annotations: ['@param offset IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 304,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetPivot',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetPivot(pivot) end',
      annotations: ['@param pivot Vector2', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 309,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetPivot',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetPivot(x, y) end',
      annotations: ['@param x number', '@param y number', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 313,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetScale(scale) end',
      annotations: ['@param scale Vector2', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 318,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetScale(x, y) end',
      annotations: ['@param x number', '@param y number', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 321,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetScale() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 325,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetRotate',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetRotate(angle) end',
      annotations: ['@param angle number', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 328,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetRotate',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetRotate() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 332,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetClipBorder',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetClipBorder(rect) end',
      annotations: ['@param rect IntRect', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 336,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetColor(color) end',
      annotations: ['@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 341,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetColor(corner, color) end',
      annotations: ['@param corner Corner', '@param color Color', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 345,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetPriority',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetPriority(priority) end',
      annotations: ['@param priority integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 349,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetOpacity',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetOpacity(opacity) end',
      annotations: ['@param opacity number', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 353,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetBringToFront',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetBringToFront(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 357,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetBringToBack',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetBringToBack(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 361,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetClipChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetClipChildren(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 365,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetSortChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetSortChildren(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 369,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetUseDerivedOpacity',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetUseDerivedOpacity(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 373,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 377,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetDeepEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetDeepEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 380,
      kind: 'function',
      owner: 'UIElement',
      name: 'ResetDeepEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:ResetDeepEnabled() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 384,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetEnabledRecursive',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetEnabledRecursive(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 388,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetEditable',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetEditable(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 392,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetFocus',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetFocus(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 396,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetSelected',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetSelected(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 400,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetVisible',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetVisible(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 404,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetFocusMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetFocusMode(mode) end',
      annotations: ['@param mode FocusMode', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 408,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetDragDropMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetDragDropMode(mode) end',
      annotations: ['@param mode DragAndDropMode', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 413,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetStyle(styleName, file) end',
      annotations: ['@param styleName string', '@param file? XMLFile', '@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 417,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetStyle(element) end',
      annotations: ['@param element XMLElement', '@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 421,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetStyleAuto',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetStyleAuto(file) end',
      annotations: ['@param file? XMLFile', '@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 425,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetDefaultStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetDefaultStyle(style) end',
      annotations: ['@param style XMLFile', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 431,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetLayout',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetLayout(mode, spacing, border) end',
      annotations: [
        '@param mode LayoutMode',
        '@param spacing? integer',
        '@param border? IntRect',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 435,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetLayoutMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetLayoutMode(mode) end',
      annotations: ['@param mode LayoutMode', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 439,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetLayoutSpacing',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetLayoutSpacing(spacing) end',
      annotations: ['@param spacing integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 443,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetLayoutBorder',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetLayoutBorder(border) end',
      annotations: ['@param border IntRect', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 447,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetLayoutFlexScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetLayoutFlexScale(scale) end',
      annotations: ['@param scale Vector2', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 451,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetIndent',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetIndent(indent) end',
      annotations: ['@param indent integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 455,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetIndentSpacing',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetIndentSpacing(indentSpacing) end',
      annotations: ['@param indentSpacing integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 458,
      kind: 'function',
      owner: 'UIElement',
      name: 'UpdateLayout',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:UpdateLayout() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 461,
      kind: 'function',
      owner: 'UIElement',
      name: 'DisableLayoutUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:DisableLayoutUpdate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 464,
      kind: 'function',
      owner: 'UIElement',
      name: 'EnableLayoutUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:EnableLayoutUpdate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 467,
      kind: 'function',
      owner: 'UIElement',
      name: 'BringToFront',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:BringToFront() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 471,
      kind: 'function',
      owner: 'UIElement',
      name: 'AddChild',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:AddChild(element) end',
      annotations: ['@param element UIElement', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 476,
      kind: 'function',
      owner: 'UIElement',
      name: 'InsertChild',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:InsertChild(index, element) end',
      annotations: ['@param index integer', '@param element UIElement', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 481,
      kind: 'function',
      owner: 'UIElement',
      name: 'RemoveChild',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:RemoveChild(element, index) end',
      annotations: ['@param element UIElement', '@param index? integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 485,
      kind: 'function',
      owner: 'UIElement',
      name: 'RemoveChildAtIndex',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:RemoveChildAtIndex(index) end',
      annotations: ['@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 488,
      kind: 'function',
      owner: 'UIElement',
      name: 'RemoveAllChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:RemoveAllChildren() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 491,
      kind: 'function',
      owner: 'UIElement',
      name: 'Remove',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:Remove() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 495,
      kind: 'function',
      owner: 'UIElement',
      name: 'FindChild',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:FindChild(element) end',
      annotations: ['@param element UIElement', '@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 500,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetParent',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetParent(parent, index) end',
      annotations: ['@param parent UIElement', '@param index? integer', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 505,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetVar',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetVar(key, value) end',
      annotations: ['@param key StringHash|string', '@param value VariantInput', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 510,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetVar',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetVar(key, value) end',
      annotations: ['@param key string', '@param value VariantInput', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 514,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetInternal',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetInternal(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 518,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetTraversalMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetTraversalMode(traversalMode) end',
      annotations: ['@param traversalMode TraversalMode', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 522,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetElementEventSender',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetElementEventSender(flag) end',
      annotations: ['@param flag boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 526,
      kind: 'function',
      owner: 'UIElement',
      name: 'AddTag',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:AddTag(tag) end',
      annotations: ['@param tag string', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 531,
      kind: 'function',
      owner: 'UIElement',
      name: 'AddTags',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:AddTags(tags, separator) end',
      annotations: ['@param tags string', '@param separator string', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 535,
      kind: 'function',
      owner: 'UIElement',
      name: 'RemoveTag',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:RemoveTag(tag) end',
      annotations: ['@param tag string', '@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 538,
      kind: 'function',
      owner: 'UIElement',
      name: 'RemoveAllTags',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:RemoveAllTags() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 541,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 544,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetPosition() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 547,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetSize() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 550,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetWidth() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 553,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetHeight() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 556,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetMinSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetMinSize() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 559,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetMinWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetMinWidth() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 562,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetMinHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetMinHeight() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 565,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetMaxSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetMaxSize() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 568,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetMaxWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetMaxWidth() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 571,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetMaxHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetMaxHeight() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 574,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsFixedSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsFixedSize() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 577,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsFixedWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsFixedWidth() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 580,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsFixedHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsFixedHeight() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 583,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetChildOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetChildOffset() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 586,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetHorizontalAlignment',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetHorizontalAlignment() end',
      annotations: ['@return HorizontalAlignment'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 589,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetVerticalAlignment',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetVerticalAlignment() end',
      annotations: ['@return VerticalAlignment'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 592,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetEnableAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetEnableAnchor() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 595,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetMinAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetMinAnchor() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 598,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetMaxAnchor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetMaxAnchor() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 601,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetMinOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetMinOffset() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 604,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetMaxOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetMaxOffset() end',
      annotations: ['@return IntVector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 607,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetPivot',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetPivot() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 610,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetClipBorder',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetClipBorder() end',
      annotations: ['@return IntRect'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 614,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetColor(corner) end',
      annotations: ['@param corner Corner', '@return Color'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 617,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 620,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetPriority',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetPriority() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 623,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetOpacity',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetOpacity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 626,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetDerivedOpacity',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetDerivedOpacity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 629,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetBringToFront',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetBringToFront() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 632,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetBringToBack',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetBringToBack() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 635,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetClipChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetClipChildren() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 638,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetSortChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetSortChildren() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 641,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetUseDerivedOpacity',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetUseDerivedOpacity() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 644,
      kind: 'function',
      owner: 'UIElement',
      name: 'HasFocus',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:HasFocus() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 647,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 650,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsEnabledSelf',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsEnabledSelf() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 653,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsEditable',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsEditable() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 656,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsSelected',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsSelected() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 659,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsVisible',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsVisible() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 662,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsVisibleEffective',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsVisibleEffective() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 665,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsHovering',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsHovering() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 668,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsInternal',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsInternal() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 671,
      kind: 'function',
      owner: 'UIElement',
      name: 'HasColorGradient',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:HasColorGradient() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 674,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetFocusMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetFocusMode() end',
      annotations: ['@return FocusMode'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 677,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetDragDropMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetDragDropMode() end',
      annotations: ['@return DragAndDropMode'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 680,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetAppliedStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetAppliedStyle() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 684,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetDefaultStyle',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetDefaultStyle(recursiveUp) end',
      annotations: ['@param recursiveUp? boolean', '@return XMLFile'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 687,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetLayoutMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetLayoutMode() end',
      annotations: ['@return LayoutMode'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 690,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetLayoutSpacing',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetLayoutSpacing() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 693,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetLayoutBorder',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetLayoutBorder() end',
      annotations: ['@return IntRect'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 696,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetLayoutFlexScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetLayoutFlexScale() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 700,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetNumChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetNumChildren(recursive) end',
      annotations: ['@param recursive? boolean', '@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 703,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetDragButtonCombo',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetDragButtonCombo() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 706,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetDragButtonCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetDragButtonCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 711,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetChild',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetChild(name, recursive) end',
      annotations: ['@param name string', '@param recursive? boolean', '@return UIElement'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 715,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetChild',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetChild(index) end',
      annotations: ['@param index integer', '@return UIElement'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 719,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsChildOf',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsChildOf(element) end',
      annotations: ['@param element UIElement', '@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 722,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetParent',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetParent() end',
      annotations: ['@return UIElement'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 725,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetRoot',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetRoot() end',
      annotations: ['@return UIElement'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 728,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetDerivedColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetDerivedColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 732,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetVar',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetVar(key) end',
      annotations: ['@param key StringHash|string', '@return Variant'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 736,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetVar',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetVar(key) end',
      annotations: ['@param key string', '@return Variant'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 739,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetVars',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetVars() end',
      annotations: ['@return VariantMap'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 743,
      kind: 'function',
      owner: 'UIElement',
      name: 'HasTag',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:HasTag(tag) end',
      annotations: ['@param tag string', '@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 746,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetTags',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetTags() end',
      annotations: ['@return StringVector'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 751,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetChildrenWithTag',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetChildrenWithTag(tag, recursive) end',
      annotations: ['@param tag string', '@param recursive? boolean', '@return UIElement[]'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 755,
      kind: 'function',
      owner: 'UIElement',
      name: 'ScreenToElement',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:ScreenToElement(screenPosition) end',
      annotations: ['@param screenPosition IntVector2', '@return IntVector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 759,
      kind: 'function',
      owner: 'UIElement',
      name: 'ElementToScreen',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:ElementToScreen(position) end',
      annotations: ['@param position IntVector2', '@return IntVector2'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 764,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsInside',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsInside(position, isScreen) end',
      annotations: ['@param position IntVector2', '@param isScreen boolean', '@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 769,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsInsideCombined',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsInsideCombined(position, isScreen) end',
      annotations: ['@param position IntVector2', '@param isScreen boolean', '@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 772,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetCombinedScreenRect',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetCombinedScreenRect() end',
      annotations: ['@return IntRect'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 775,
      kind: 'function',
      owner: 'UIElement',
      name: 'SortChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SortChildren() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 778,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetIndent',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetIndent() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 781,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetIndentSpacing',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetIndentSpacing() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 784,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetIndentWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetIndentWidth() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 788,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetChildOffset',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetChildOffset(offset) end',
      annotations: ['@param offset IntVector2', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 792,
      kind: 'function',
      owner: 'UIElement',
      name: 'SetHovering',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:SetHovering(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 795,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetTraversalMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetTraversalMode() end',
      annotations: ['@return TraversalMode'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 798,
      kind: 'function',
      owner: 'UIElement',
      name: 'IsElementEventSender',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:IsElementEventSender() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 801,
      kind: 'function',
      owner: 'UIElement',
      name: 'GetElementEventSender',
      documentation: '',
      invocation: 'instance',
      declaration: 'UIElement:GetElementEventSender() end',
      annotations: ['@return UIElement'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 806,
      kind: 'value',
      owner: '',
      name: 'DD_DISABLED',
      documentation: '',
      invocation: 'global',
      declaration: 'DD_DISABLED = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 808,
      kind: 'value',
      owner: '',
      name: 'DD_SOURCE',
      documentation: '',
      invocation: 'global',
      declaration: 'DD_SOURCE = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 810,
      kind: 'value',
      owner: '',
      name: 'DD_TARGET',
      documentation: '',
      invocation: 'global',
      declaration: 'DD_TARGET = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/UIElement.d.lua',
      line: 812,
      kind: 'value',
      owner: '',
      name: 'DD_SOURCE_AND_TARGET',
      documentation: '',
      invocation: 'global',
      declaration: 'DD_SOURCE_AND_TARGET = nil',
      annotations: ['@type integer'],
    },
  ]
}
