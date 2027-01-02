/** @noSelf */
declare module 'maker/internal' {
  interface Quaternion {
    // @operator eq(Quaternion): boolean
    // @operator add(Quaternion): Quaternion
    // @operator unm: Quaternion
    // @operator sub(Quaternion): Quaternion
    // @operator mul(number): Quaternion
    // @operator mul(Quaternion): Quaternion
    // @operator mul(Vector3): Vector3
    w: number
    x: number
    y: number
    z: number
    lengthSquared: number
    normalized: Quaternion
    conjugate: Quaternion
    eulerAngles: Vector3
    yawAngle: number
    pitchAngle: number
    rollAngle: number
    axis: Vector3
    angle: number
    rotationMatrix: Matrix3
    IDENTITY: Quaternion
    FromAngleAxis(angle: number, axis: Vector3): LuaMultiReturn<[undefined]>
    FromEulerAngles(x: number, y: number, z: number): LuaMultiReturn<[undefined]>
    FromRotationTo(start: Vector3, end_: Vector3): LuaMultiReturn<[undefined]>
    FromAxes(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): LuaMultiReturn<[undefined]>
    FromRotationMatrix(matrix: Matrix3): LuaMultiReturn<[undefined]>
    FromLookRotation(direction: Vector3, up?: Vector3): boolean
    Normalize(): LuaMultiReturn<[undefined]>
    Normalized(): Quaternion
    Inverse(): Quaternion
    LengthSquared(): number
    DotProduct(rhs: Quaternion): number
    Equals(rhs: Quaternion): boolean
    IsNaN(): boolean
    Conjugate(): Quaternion
    EulerAngles(): Vector3
    YawAngle(): number
    PitchAngle(): number
    RollAngle(): number
    Axis(): Vector3
    Angle(): number
    RotationMatrix(): Matrix3
    Slerp(rhs: Quaternion, t: number): Quaternion
    Nlerp(rhs: Quaternion, t: number, shortestPath: boolean): Quaternion
    ToString(): string
  }
  const Quaternion: {
    /** @luaParameterTypes Quaternion */
    (quat: Quaternion): Quaternion
    (w: number, x: number, y: number, z: number): Quaternion
    /** @luaParameterTypes number,Vector3 */
    (angle: number, axis: Vector3): Quaternion
    (angle: number): Quaternion
    (x: number, y: number, z: number): Quaternion
    /** @luaParameterTypes Vector3,Vector3 */
    (start: Vector3, end: Vector3): Quaternion
    /** @luaParameterTypes Vector3,Vector3,Vector3 */
    (xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): Quaternion
    /** @luaParameterTypes Matrix3 */
    (matrix: Matrix3): Quaternion
    (): Quaternion
    /**
     * @luaParameterTypes Quaternion
     * @noSelf
     */
    'new'(quat: Quaternion): Quaternion
    /** @noSelf */
    'new'(w: number, x: number, y: number, z: number): Quaternion
    /**
     * @luaParameterTypes number,Vector3
     * @noSelf
     */
    'new'(angle: number, axis: Vector3): Quaternion
    /** @noSelf */
    'new'(angle: number): Quaternion
    /** @noSelf */
    'new'(x: number, y: number, z: number): Quaternion
    /**
     * @luaParameterTypes Vector3,Vector3
     * @noSelf
     */
    'new'(start: Vector3, end: Vector3): Quaternion
    /**
     * @luaParameterTypes Vector3,Vector3,Vector3
     * @noSelf
     */
    'new'(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): Quaternion
    /**
     * @luaParameterTypes Matrix3
     * @noSelf
     */
    'new'(matrix: Matrix3): Quaternion
    /** @noSelf */
    'new'(): Quaternion
  }
}
