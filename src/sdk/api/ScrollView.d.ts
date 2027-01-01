/** @noSelf */
declare module 'maker/internal' {
  interface ScrollView extends Omit<
    UIElement,
    | 'viewPosition'
    | 'contentElement'
    | 'horizontalScrollBar'
    | 'verticalScrollBar'
    | 'scrollPanel'
    | 'scrollBarsAutoVisible'
    | 'horizontalScrollBarVisible'
    | 'verticalScrollBarVisible'
    | 'scrollStep'
    | 'pageStep'
    | 'scrollDeceleration'
    | 'scrollSnapEpsilon'
    | 'SetContentElement'
    | 'SetViewPosition'
    | 'SetViewPosition'
    | 'SetScrollBarsVisible'
    | 'SetScrollBarsAutoVisible'
    | 'SetScrollStep'
    | 'SetPageStep'
    | 'SetScrollDeceleration'
    | 'SetScrollSnapEpsilon'
    | 'SetAutoDisableChildren'
    | 'SetAutoDisableThreshold'
    | 'GetViewPosition'
    | 'GetContentElement'
    | 'GetHorizontalScrollBar'
    | 'GetVerticalScrollBar'
    | 'GetScrollPanel'
    | 'GetScrollBarsAutoVisible'
    | 'GetScrollStep'
    | 'GetPageStep'
    | 'GetScrollDeceleration'
    | 'GetScrollSnapEpsilon'
    | 'GetAutoDisableChildren'
    | 'GetAutoDisableThreshold'
  > {
    viewPosition: IntVector2
    contentElement: UIElement
    horizontalScrollBar: ScrollBar
    verticalScrollBar: ScrollBar
    scrollPanel: BorderImage
    scrollBarsAutoVisible: boolean
    horizontalScrollBarVisible: boolean
    verticalScrollBarVisible: boolean
    scrollStep: number
    pageStep: number
    scrollDeceleration: number
    scrollSnapEpsilon: number
    SetContentElement(element: UIElement): LuaMultiReturn<[undefined]>
    SetViewPosition(position: IntVector2): LuaMultiReturn<[undefined]>
    SetViewPosition(x: number, y: number): LuaMultiReturn<[undefined]>
    SetScrollBarsVisible(horizontal: boolean, vertical: boolean): LuaMultiReturn<[undefined]>
    SetScrollBarsAutoVisible(enable: boolean): LuaMultiReturn<[undefined]>
    SetScrollStep(step: number): LuaMultiReturn<[undefined]>
    SetPageStep(step: number): LuaMultiReturn<[undefined]>
    SetScrollDeceleration(deceleration: number): LuaMultiReturn<[undefined]>
    SetScrollSnapEpsilon(snap: number): LuaMultiReturn<[undefined]>
    SetAutoDisableChildren(disable: boolean): LuaMultiReturn<[undefined]>
    SetAutoDisableThreshold(amount: number): LuaMultiReturn<[undefined]>
    GetViewPosition(): IntVector2
    GetContentElement(): UIElement
    GetHorizontalScrollBar(): ScrollBar
    GetVerticalScrollBar(): ScrollBar
    GetScrollPanel(): BorderImage
    GetScrollBarsAutoVisible(): boolean
    GetScrollStep(): number
    GetPageStep(): number
    GetScrollDeceleration(): number
    GetScrollSnapEpsilon(): number
    GetAutoDisableChildren(): boolean
    GetAutoDisableThreshold(): number
  }
  const ScrollView: {
    (): ScrollView
    /** @noSelf */
    'new'(): ScrollView
  }
}
