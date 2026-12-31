/** @noSelf */
declare module 'maker/internal' {
  interface RuntimeDebugger extends Omit<
    Object,
    | 'visible'
    | 'paused'
    | 'Show'
    | 'Hide'
    | 'Toggle'
    | 'IsVisible'
    | 'Pause'
    | 'Resume'
    | 'TogglePause'
    | 'Step'
    | 'IsPaused'
    | 'GetSelectedNode'
    | 'GetSelectedComponent'
    | 'SetSelectedNode'
    | 'SetSelectedComponent'
  > {
    visible: boolean
    paused: boolean
    Show(): undefined
    Hide(): undefined
    Toggle(): undefined
    IsVisible(): boolean
    Pause(): undefined
    Resume(): undefined
    TogglePause(): undefined
    Step(): undefined
    IsPaused(): boolean
    GetSelectedNode(): Node
    GetSelectedComponent(): Component
    SetSelectedNode(node: Node): undefined
    SetSelectedComponent(component: Component): undefined
  }
  const RuntimeDebugger: {}
  function GetRuntimeDebugger(): RuntimeDebugger
  const runtimeDebugger: RuntimeDebugger
}
