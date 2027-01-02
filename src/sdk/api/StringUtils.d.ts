/** @noSelf */
declare module 'maker/internal' {
  function ToBool(source: string): boolean
  function ToFloat(source: string): number
  function ToInt(source: string, base?: number): number
  function ToUInt(source: string, base?: number): number
  function ToInt64(source: string, base?: number): number
  function ToUInt64(source: string, base?: number): number
  function ToColor(source: string): Color
  function ToIntRect(source: string): IntRect
  function ToIntVector2(source: string): IntVector2
  function ToIntVector3(source: string): IntVector3
  function ToQuaternion(source: string): Quaternion
  function ToRect(source: string): Rect
  function ToVector2(source: string): Vector2
  function ToVector3(source: string): Vector3
  function ToVector4(source: string, allowMissingCoords?: boolean): Vector4
  function ToMatrix3(source: string): Matrix3
  function ToMatrix3x4(source: string): Matrix3x4
  function ToMatrix4(source: string): Matrix4
  /** @param value - function or function name */
  function ToString(value: ((this: void, ...args: unknown[]) => unknown) | string): string
  function ToStringHex(value: number): string
  function IsAlpha(ch: number): boolean
  function IsDigit(ch: number): boolean
  function ToUpper(ch: number): number
  function ToLower(ch: number): number
}
