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
    SetSize(size: Vector2): undefined
    SetSize(width: number, height: number): undefined
    SetCenter(center: Vector2): undefined
    SetCenter(x: number, y: number): undefined
    SetAngle(angle: number): undefined
    GetSize(): Vector2
    GetCenter(): Vector2
    GetAngle(): number
  }
  const CollisionBox2D: {}
}
