/** @noSelf */
declare module 'maker/internal' {
  interface CollisionBox2D extends Omit<
    CollisionShape2D,
    | 'size'
    | 'center'
    | 'angle'
    | 'SetSize'
    | 'SetSize'
    | 'SetCenter'
    | 'SetCenter'
    | 'SetAngle'
    | 'GetSize'
    | 'GetCenter'
    | 'GetAngle'
  > {
    size: Vector2
    center: Vector2
    angle: number
    SetSize(size: Vector2): LuaMultiReturn<[undefined]>
    SetSize(width: number, height: number): LuaMultiReturn<[undefined]>
    SetCenter(center: Vector2): LuaMultiReturn<[undefined]>
    SetCenter(x: number, y: number): LuaMultiReturn<[undefined]>
    SetAngle(angle: number): LuaMultiReturn<[undefined]>
    GetSize(): Vector2
    GetCenter(): Vector2
    GetAngle(): number
  }
  const CollisionBox2D: {}
}
