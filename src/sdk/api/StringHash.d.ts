/** @noSelf */
declare module 'maker/internal' {
  interface StringHash {
    // @operator add(StringHash|string): StringHash|string
    // @operator eq(StringHash|string): boolean
    // @operator lt(StringHash|string): boolean
    ZERO: StringHash | string
    value: number
    Value(): number
    ToString(): string
    ToHash(): number
    Calculate(str: string, hash?: number): number
  }
  const StringHash: {
    (rhs: StringHash | string): StringHash
    (str: string): StringHash
    (): StringHash
    /** @noSelf */
    'new'(rhs: StringHash | string): StringHash
    /** @noSelf */
    'new'(rhs: StringHash | string): StringHash
    /** @noSelf */
    'new'(str: string): StringHash
    /** @noSelf */
    'new'(str: string): StringHash
    /** @noSelf */
    'new'(): StringHash
  }
}
