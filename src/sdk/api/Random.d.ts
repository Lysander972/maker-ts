/** @noSelf */
declare module 'maker' {
  function SetRandomSeed(seed: number): undefined
  function GetRandomSeed(): number
  function Rand(): number
  function RandStandardNormal(): number
}
