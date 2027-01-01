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
    Show(): LuaMultiReturn<[undefined]>
    Hide(): LuaMultiReturn<[undefined]>
    Toggle(): LuaMultiReturn<[undefined]>
    IsVisible(): boolean
    Pause(): LuaMultiReturn<[undefined]>
    Resume(): LuaMultiReturn<[undefined]>
    TogglePause(): LuaMultiReturn<[undefined]>
    Step(): LuaMultiReturn<[undefined]>
    IsPaused(): boolean
    GetSelectedNode(): Node
    GetSelectedComponent(): Component
    SetSelectedNode(node: Node): LuaMultiReturn<[undefined]>
    SetSelectedComponent(component: Component): LuaMultiReturn<[undefined]>
  }
  const RuntimeDebugger: {}
  function GetRuntimeDebugger(): RuntimeDebugger
  const runtimeDebugger: RuntimeDebugger
}
