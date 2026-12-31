/** @noSelf */
declare module 'maker/internal' {
  interface RandomGenerator {
    SetSeed(seed: number): undefined
    GetState(): number
    SetState(state: number): undefined
    NextUInt(): number
    Next(): number
    Range(min: number, max: number): number
    RangeInt(min: number, max: number): number
    Normal(mean?: number, stddev?: number): number
    Hash(text: string): number
  }
  const RandomGenerator: {
    (seed?: number): RandomGenerator
    (): RandomGenerator
    /** @noSelf */
    'new'(seed?: number): RandomGenerator
    /** @noSelf */
    'new'(seed?: number): RandomGenerator
    /** @noSelf */
    'new'(): RandomGenerator
  }
}
