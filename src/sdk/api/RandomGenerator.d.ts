/** @noSelf */
declare module 'maker/internal' {
  interface RandomGenerator {
    /** Restart the sequence from an integer seed. */
    SetSeed(seed: number): LuaMultiReturn<[undefined]>
    /**
     * Return the internal state as an integer. SetState() with it continues the sequence exactly (save, replay,
     * network sync).
     */
    GetState(): number
    /** Restore a state returned by GetState(). */
    SetState(state: number): LuaMultiReturn<[undefined]>
    /** Return the next 32-bit value as an integer (0 to 4294967295). */
    NextUInt(): number
    /** Return a number in [0, 1). */
    Next(): number
    /** Return a number from min (inclusive) towards max (exclusive). */
    Range(min: number, max: number): number
    /** Return an integer in [min, max], both inclusive and within the 32-bit signed range, without bias. */
    RangeInt(min: number, max: number): number
    /** Return a normally distributed number with the given mean and standard deviation. */
    Normal(mean?: number, stddev?: number): number
    /** Return the 32-bit FNV-1a hash of a string's bytes as an integer, for turning names into seeds. */
    Hash(text: string): number
  }
  const RandomGenerator: {
    /** @luaParameterTypes integer */
    (seed?: number): RandomGenerator
    (): RandomGenerator
    /**
     * @luaParameterTypes integer
     * @noSelf
     */
    'new'(seed?: number): RandomGenerator
    /** @noSelf */
    'new'(): RandomGenerator
  }
}
