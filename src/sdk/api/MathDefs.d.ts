/** @noSelf */
declare module 'maker/internal' {
  /** Intersection enum values */
  type Intersection = number
  const OUTSIDE: Intersection
  const INTERSECTS: Intersection
  const INSIDE: Intersection
  function Equals(lhs: number, rhs: number): boolean
  function IsNaN(value: number): boolean
  function Lerp(lhs: number, rhs: number, t: number): number
  function InverseLerp(lhs: number, rhs: number, x: number): number
  function Min(lhs: number, rhs: number): number
  function Max(lhs: number, rhs: number): number
  function Abs(value: number): number
  function Sign(value: number): number
  function Clamp(value: number, min: number, max: number): number
  function SmoothStep(lhs: number, rhs: number, t: number): number
  function Sin(angle: number): number
  function Cos(angle: number): number
  function Tan(angle: number): number
  function Asin(x: number): number
  function Acos(x: number): number
  function Atan(x: number): number
  function Atan2(y: number, x: number): number
  function Sqrt(x: number): number
  function Pow(x: number, y: number): number
  function Ln(x: number): number
  function Mod(x: number, y: number): number
  function Fract(x: number): number
  function Floor(x: number): number
  function Round(x: number): number
  function Ceil(x: number): number
  function FloorToInt(x: number): number
  function RoundToInt(x: number): number
  function CeilToInt(x: number): number
  function MinInt(lhs: number, rhs: number): number
  function MaxInt(lhs: number, rhs: number): number
  function AbsInt(value: number): number
  function ClampInt(value: number, min: number, max: number): number
  function IsPowerOfTwo(value: number): boolean
  function NextPowerOfTwo(value: number): number
  function CountSetBits(value: number): number
  function LogBaseTwo(value: number): number
  /** @param c - unsigned char */
  function SDBMHash(hash: number, c: number): number
  function Random(): number
  function Random(range: number): number
  function Random(min: number, max: number): number
  function RandomInt(range: number): number
  function RandomInt(min: number, max: number): number
  function RandomNormal(meanValue: number, variance: number): number
  const M_PI: number
  const M_HALF_PI: number
  const M_MIN_INT: number
  const M_MAX_INT: number
  const M_MIN_UNSIGNED: number
  const M_MAX_UNSIGNED: number
  const M_EPSILON: number
  const M_LARGE_EPSILON: number
  const M_MIN_NEARCLIP: number
  const M_MAX_FOV: number
  const M_LARGE_VALUE: number
  const M_INFINITY: number
  const M_DEGTORAD: number
  const M_DEGTORAD_2: number
  const M_RADTODEG: number
}
