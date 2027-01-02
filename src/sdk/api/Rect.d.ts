/** @noSelf */
declare module 'maker/internal' {
  interface Rect {
    // @operator eq(Rect): boolean
    min: Vector2
    max: Vector2
    FULL: Rect
    POSITIVE: Rect
    ZERO: Rect
    center: Vector2
    size: Vector2
    halfSize: Vector2
    Define(rect: Rect): LuaMultiReturn<[undefined]>
    Define(min: Vector2, max: Vector2): LuaMultiReturn<[undefined]>
    Define(point: Vector2): LuaMultiReturn<[undefined]>
    Merge(point: Vector2): LuaMultiReturn<[undefined]>
    Merge(rect: Rect): LuaMultiReturn<[undefined]>
    Clear(): LuaMultiReturn<[undefined]>
    Clip(rect: Rect): LuaMultiReturn<[undefined]>
    Defined(): boolean
    Center(): Vector2
    Size(): Vector2
    HalfSize(): Vector2
    Equals(rhs: Rect): boolean
    IsInside(point: Vector2): Intersection
    IsInside(rect: Rect): Intersection
    ToVector4(): Vector4
    ToString(): string
  }
  const Rect: {
    /** @luaParameterTypes Rect */
    (rect: Rect): Rect
    /** @luaParameterTypes Vector2,Vector2 */
    (min: Vector2, max: Vector2): Rect
    (left: number, top: number, right: number, bottom: number): Rect
    /** @luaParameterTypes Vector4 */
    (vector: Vector4): Rect
    (): Rect
    /**
     * @luaParameterTypes Rect
     * @noSelf
     */
    'new'(rect: Rect): Rect
    /**
     * @luaParameterTypes Vector2,Vector2
     * @noSelf
     */
    'new'(min: Vector2, max: Vector2): Rect
    /** @noSelf */
    'new'(left: number, top: number, right: number, bottom: number): Rect
    /**
     * @luaParameterTypes Vector4
     * @noSelf
     */
    'new'(vector: Vector4): Rect
    /** @noSelf */
    'new'(): Rect
  }
  interface IntRect {
    // @operator eq(IntRect): boolean
    left: number
    top: number
    right: number
    bottom: number
    ZERO: IntRect
    size: IntVector2
    width: number
    height: number
    Size(): IntVector2
    Width(): number
    Height(): number
    IsInside(point: IntVector2): Intersection
    Clip(rect: IntRect): LuaMultiReturn<[undefined]>
    Merge(rect: IntRect): LuaMultiReturn<[undefined]>
  }
  const IntRect: {
    /** @luaParameterTypes integer,integer,integer,integer */
    (left: number, top: number, right: number, bottom: number): IntRect
    /** @luaParameterTypes IntVector2,IntVector2 */
    (min: IntVector2, max: IntVector2): IntRect
    (): IntRect
    /**
     * @luaParameterTypes integer,integer,integer,integer
     * @noSelf
     */
    'new'(left: number, top: number, right: number, bottom: number): IntRect
    /**
     * @luaParameterTypes IntVector2,IntVector2
     * @noSelf
     */
    'new'(min: IntVector2, max: IntVector2): IntRect
    /** @noSelf */
    'new'(): IntRect
  }
}
