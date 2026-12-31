/** @noSelf */
declare module 'maker/internal' {
  function SetRandomSeed(seed: number): undefined
  function GetRandomSeed(): number
  function Rand(): number
  function RandStandardNormal(): number
}
