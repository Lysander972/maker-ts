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
    Define(rect: Rect): undefined
    Define(min: Vector2, max: Vector2): undefined
    Define(point: Vector2): undefined
    Merge(point: Vector2): undefined
    Merge(rect: Rect): undefined
    Clear(): undefined
    Clip(rect: Rect): undefined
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
    (rect: Rect): Rect
    (min: Vector2, max: Vector2): Rect
    (left: number, top: number, right: number, bottom: number): Rect
    (vector: Vector4): Rect
    (): Rect
    /** @noSelf */
    'new'(rect: Rect): Rect
    /** @noSelf */
    'new'(rect: Rect): Rect
    /** @noSelf */
    'new'(min: Vector2, max: Vector2): Rect
    /** @noSelf */
    'new'(min: Vector2, max: Vector2): Rect
    /** @noSelf */
    'new'(left: number, top: number, right: number, bottom: number): Rect
    /** @noSelf */
    'new'(left: number, top: number, right: number, bottom: number): Rect
    /** @noSelf */
    'new'(vector: Vector4): Rect
    /** @noSelf */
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
    Clip(rect: IntRect): undefined
    Merge(rect: IntRect): undefined
  }
  const IntRect: {
    (left: number, top: number, right: number, bottom: number): IntRect
    (min: IntVector2, max: IntVector2): IntRect
    (): IntRect
    /** @noSelf */
    'new'(left: number, top: number, right: number, bottom: number): IntRect
    /** @noSelf */
    'new'(left: number, top: number, right: number, bottom: number): IntRect
    /** @noSelf */
    'new'(min: IntVector2, max: IntVector2): IntRect
    /** @noSelf */
    'new'(min: IntVector2, max: IntVector2): IntRect
    /** @noSelf */
    'new'(): IntRect
  }
}
