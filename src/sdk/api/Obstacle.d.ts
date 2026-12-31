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
    DrawDebugGeometry(depthTest: boolean): undefined
    SetRadius(radius: number): undefined
    SetHeight(height: number): undefined
    GetRadius(): number
    GetHeight(): number
  }
  const Obstacle: {}
}
