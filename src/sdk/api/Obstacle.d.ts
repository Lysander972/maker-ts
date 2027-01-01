/** @noSelf */
declare module 'maker/internal' {
  interface Obstacle extends Omit<
    Component,
    | 'radius'
    | 'height'
    | 'DrawDebugGeometry'
    | 'SetRadius'
    | 'SetHeight'
    | 'GetRadius'
    | 'GetHeight'
  > {
    radius: number
    height: number
    DrawDebugGeometry(depthTest: boolean): LuaMultiReturn<[undefined]>
    SetRadius(radius: number): LuaMultiReturn<[undefined]>
    SetHeight(height: number): LuaMultiReturn<[undefined]>
    GetRadius(): number
    GetHeight(): number
  }
  const Obstacle: {}
}
