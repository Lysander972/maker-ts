/** @noSelf */
declare module 'maker/internal' {
  function SetRandomSeed(seed: number): LuaMultiReturn<[undefined]>
  function GetRandomSeed(): number
  function Rand(): number
  function RandStandardNormal(): number
}
