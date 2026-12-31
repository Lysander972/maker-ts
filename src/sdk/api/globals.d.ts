/** @noSelf */
declare module 'maker/internal' {
  const math: {
    /** @noSelf */
    pow(x: number, y: number): number
    /** @noSelf */
    atan2(y: number, x?: number): number
    /** @noSelf */
    cosh(x: number): number
    /** @noSelf */
    sinh(x: number): number
    /** @noSelf */
    tanh(x: number): number
    /** @noSelf */
    frexp(x: number): LuaMultiReturn<[number, number]>
    /** @noSelf */
    ldexp(x: number, e: number): number
    /** @noSelf */
    log10(x: number): number
  }
}
