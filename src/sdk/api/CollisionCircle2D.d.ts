/** @noSelf */
declare module 'maker/internal' {
  interface CollisionCircle2D extends Omit<
    CollisionShape2D,
    'radius' | 'center' | 'SetRadius' | 'SetCenter' | 'SetCenter' | 'GetRadius' | 'GetCenter'
  > {
    radius: number
    center: Vector2
    SetRadius(radius: number): LuaMultiReturn<[undefined]>
    SetCenter(center: Vector2): LuaMultiReturn<[undefined]>
    SetCenter(x: number, y: number): LuaMultiReturn<[undefined]>
    GetRadius(): number
    GetCenter(): Vector2
  }
  const CollisionCircle2D: {}
}
