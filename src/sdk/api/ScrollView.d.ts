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
    SetContentElement(element: UIElement): undefined
    SetViewPosition(position: IntVector2): undefined
    SetViewPosition(x: number, y: number): undefined
    SetScrollBarsVisible(horizontal: boolean, vertical: boolean): undefined
    SetScrollBarsAutoVisible(enable: boolean): undefined
    SetScrollStep(step: number): undefined
    SetPageStep(step: number): undefined
    SetScrollDeceleration(deceleration: number): undefined
    SetScrollSnapEpsilon(snap: number): undefined
    SetAutoDisableChildren(disable: boolean): undefined
    SetAutoDisableThreshold(amount: number): undefined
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
