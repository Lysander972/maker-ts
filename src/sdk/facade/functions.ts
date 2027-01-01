import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function GetBinaryVersion(): number {
  return checkSdkReturn(Raw.GetBinaryVersion(), 'GetBinaryVersion .emmylua/Common.d.lua:6 #1', {
    kind: 'integer',
  })
}
export function GetDBAPI(): number {
  return checkSdkReturn(Raw.GetDBAPI(), 'GetDBAPI .emmylua/Database.d.lua:38 #1', {
    kind: 'integer',
  })
}
export function GetPath(fullPath: string): string {
  return checkSdkReturn(Raw.GetPath(fullPath), 'GetPath .emmylua/FileSystem.d.lua:119 #1', {
    kind: 'string',
  })
}
export function GetFileName(fullPath: string): string {
  return checkSdkReturn(Raw.GetFileName(fullPath), 'GetFileName .emmylua/FileSystem.d.lua:123 #1', {
    kind: 'string',
  })
}
export function GetExtension(fullPath: string, ...options: [lowercaseExtension?: boolean]): string {
  return checkSdkReturn(
    Raw.GetExtension(fullPath, ...options),
    'GetExtension .emmylua/FileSystem.d.lua:128 #1',
    { kind: 'string' },
  )
}
export function GetFileNameAndExtension(
  fullPath: string,
  ...options: [lowercaseExtension?: boolean]
): string {
  return checkSdkReturn(
    Raw.GetFileNameAndExtension(fullPath, ...options),
    'GetFileNameAndExtension .emmylua/FileSystem.d.lua:133 #1',
    { kind: 'string' },
  )
}
export function ReplaceExtension(fullPath: string, newExtension: string): string {
  return checkSdkReturn(
    Raw.ReplaceExtension(fullPath, newExtension),
    'ReplaceExtension .emmylua/FileSystem.d.lua:138 #1',
    { kind: 'string' },
  )
}
export function AddTrailingSlash(pathName: string): string {
  return checkSdkReturn(
    Raw.AddTrailingSlash(pathName),
    'AddTrailingSlash .emmylua/FileSystem.d.lua:142 #1',
    { kind: 'string' },
  )
}
export function RemoveTrailingSlash(pathName: string): string {
  return checkSdkReturn(
    Raw.RemoveTrailingSlash(pathName),
    'RemoveTrailingSlash .emmylua/FileSystem.d.lua:146 #1',
    { kind: 'string' },
  )
}
export function GetParentPath(pathName: string): string {
  return checkSdkReturn(
    Raw.GetParentPath(pathName),
    'GetParentPath .emmylua/FileSystem.d.lua:150 #1',
    { kind: 'string' },
  )
}
export function GetInternalPath(pathName: string): string {
  return checkSdkReturn(
    Raw.GetInternalPath(pathName),
    'GetInternalPath .emmylua/FileSystem.d.lua:154 #1',
    { kind: 'string' },
  )
}
export function GetNativePath(pathName: string): string {
  return checkSdkReturn(
    Raw.GetNativePath(pathName),
    'GetNativePath .emmylua/FileSystem.d.lua:158 #1',
    { kind: 'string' },
  )
}
export function IsAbsolutePath(pathName: string): boolean {
  return checkSdkReturn(
    Raw.IsAbsolutePath(pathName),
    'IsAbsolutePath .emmylua/FileSystem.d.lua:162 #1',
    { kind: 'boolean' },
  )
}
export function GetFileSizeString(memorySize: number): string {
  return checkSdkReturn(
    Raw.GetFileSizeString(memorySize),
    'GetFileSizeString .emmylua/FileSystem.d.lua:166 #1',
    { kind: 'string' },
  )
}
export function UnsubscribeFromAllEvents(): void {
  const [result] = Raw.UnsubscribeFromAllEvents()
  checkSdkReturn(result, 'UnsubscribeFromAllEvents .emmylua/LuaScript.d.lua:560 #1', {
    kind: 'nil',
  })
}
export function UnsubscribeFromAllEventsExcept(exceptionNames: ReadonlyArray<string>): void {
  const [result] = Raw.UnsubscribeFromAllEventsExcept(exceptionNames)
  checkSdkReturn(result, 'UnsubscribeFromAllEventsExcept .emmylua/LuaScript.d.lua:564 #1', {
    kind: 'nil',
  })
}
export function SetExecuteConsoleCommands(enable: boolean): void {
  const [result] = Raw.SetExecuteConsoleCommands(enable)
  checkSdkReturn(result, 'SetExecuteConsoleCommands .emmylua/LuaScript.d.lua:582 #1', {
    kind: 'nil',
  })
}
export function GetExecuteConsoleCommands(): boolean {
  return checkSdkReturn(
    Raw.GetExecuteConsoleCommands(),
    'GetExecuteConsoleCommands .emmylua/LuaScript.d.lua:585 #1',
    { kind: 'boolean' },
  )
}
export function RegisterEventName(eventName: string): void {
  const [result] = Raw.RegisterEventName(eventName)
  checkSdkReturn(result, 'RegisterEventName .emmylua/LuaScript.d.lua:601 #1', { kind: 'nil' })
}
export function Equals(lhs: number, rhs: number): boolean {
  return checkSdkReturn(Raw.Equals(lhs, rhs), 'Equals .emmylua/MathDefs.d.lua:18 #1', {
    kind: 'boolean',
  })
}
export function IsNaN(value: number): boolean {
  return checkSdkReturn(Raw.IsNaN(value), 'IsNaN .emmylua/MathDefs.d.lua:22 #1', {
    kind: 'boolean',
  })
}
export function Lerp(lhs: number, rhs: number, t: number): number {
  return checkSdkReturn(Raw.Lerp(lhs, rhs, t), 'Lerp .emmylua/MathDefs.d.lua:28 #1', {
    kind: 'number',
  })
}
export function InverseLerp(lhs: number, rhs: number, x: number): number {
  return checkSdkReturn(Raw.InverseLerp(lhs, rhs, x), 'InverseLerp .emmylua/MathDefs.d.lua:34 #1', {
    kind: 'number',
  })
}
export function Min(lhs: number, rhs: number): number {
  return checkSdkReturn(Raw.Min(lhs, rhs), 'Min .emmylua/MathDefs.d.lua:39 #1', { kind: 'number' })
}
export function Max(lhs: number, rhs: number): number {
  return checkSdkReturn(Raw.Max(lhs, rhs), 'Max .emmylua/MathDefs.d.lua:44 #1', { kind: 'number' })
}
export function Abs(value: number): number {
  return checkSdkReturn(Raw.Abs(value), 'Abs .emmylua/MathDefs.d.lua:48 #1', { kind: 'number' })
}
export function Sign(value: number): number {
  return checkSdkReturn(Raw.Sign(value), 'Sign .emmylua/MathDefs.d.lua:52 #1', { kind: 'number' })
}
export function Clamp(value: number, min: number, max: number): number {
  return checkSdkReturn(Raw.Clamp(value, min, max), 'Clamp .emmylua/MathDefs.d.lua:58 #1', {
    kind: 'number',
  })
}
export function SmoothStep(lhs: number, rhs: number, t: number): number {
  return checkSdkReturn(Raw.SmoothStep(lhs, rhs, t), 'SmoothStep .emmylua/MathDefs.d.lua:64 #1', {
    kind: 'number',
  })
}
export function Sin(angle: number): number {
  return checkSdkReturn(Raw.Sin(angle), 'Sin .emmylua/MathDefs.d.lua:68 #1', { kind: 'number' })
}
export function Cos(angle: number): number {
  return checkSdkReturn(Raw.Cos(angle), 'Cos .emmylua/MathDefs.d.lua:72 #1', { kind: 'number' })
}
export function Tan(angle: number): number {
  return checkSdkReturn(Raw.Tan(angle), 'Tan .emmylua/MathDefs.d.lua:76 #1', { kind: 'number' })
}
export function Asin(x: number): number {
  return checkSdkReturn(Raw.Asin(x), 'Asin .emmylua/MathDefs.d.lua:80 #1', { kind: 'number' })
}
export function Acos(x: number): number {
  return checkSdkReturn(Raw.Acos(x), 'Acos .emmylua/MathDefs.d.lua:84 #1', { kind: 'number' })
}
export function Atan(x: number): number {
  return checkSdkReturn(Raw.Atan(x), 'Atan .emmylua/MathDefs.d.lua:88 #1', { kind: 'number' })
}
export function Atan2(y: number, x: number): number {
  return checkSdkReturn(Raw.Atan2(y, x), 'Atan2 .emmylua/MathDefs.d.lua:93 #1', { kind: 'number' })
}
export function Sqrt(x: number): number {
  return checkSdkReturn(Raw.Sqrt(x), 'Sqrt .emmylua/MathDefs.d.lua:97 #1', { kind: 'number' })
}
export function Pow(x: number, y: number): number {
  return checkSdkReturn(Raw.Pow(x, y), 'Pow .emmylua/MathDefs.d.lua:102 #1', { kind: 'number' })
}
export function Ln(x: number): number {
  return checkSdkReturn(Raw.Ln(x), 'Ln .emmylua/MathDefs.d.lua:106 #1', { kind: 'number' })
}
export function Mod(x: number, y: number): number {
  return checkSdkReturn(Raw.Mod(x, y), 'Mod .emmylua/MathDefs.d.lua:111 #1', { kind: 'number' })
}
export function Fract(x: number): number {
  return checkSdkReturn(Raw.Fract(x), 'Fract .emmylua/MathDefs.d.lua:115 #1', { kind: 'number' })
}
export function Floor(x: number): number {
  return checkSdkReturn(Raw.Floor(x), 'Floor .emmylua/MathDefs.d.lua:119 #1', { kind: 'number' })
}
export function Round(x: number): number {
  return checkSdkReturn(Raw.Round(x), 'Round .emmylua/MathDefs.d.lua:123 #1', { kind: 'number' })
}
export function Ceil(x: number): number {
  return checkSdkReturn(Raw.Ceil(x), 'Ceil .emmylua/MathDefs.d.lua:127 #1', { kind: 'number' })
}
export function FloorToInt(x: number): number {
  return checkSdkReturn(Raw.FloorToInt(x), 'FloorToInt .emmylua/MathDefs.d.lua:131 #1', {
    kind: 'integer',
  })
}
export function RoundToInt(x: number): number {
  return checkSdkReturn(Raw.RoundToInt(x), 'RoundToInt .emmylua/MathDefs.d.lua:135 #1', {
    kind: 'integer',
  })
}
export function CeilToInt(x: number): number {
  return checkSdkReturn(Raw.CeilToInt(x), 'CeilToInt .emmylua/MathDefs.d.lua:139 #1', {
    kind: 'integer',
  })
}
export function MinInt(lhs: number, rhs: number): number {
  return checkSdkReturn(Raw.MinInt(lhs, rhs), 'MinInt .emmylua/MathDefs.d.lua:144 #1', {
    kind: 'integer',
  })
}
export function MaxInt(lhs: number, rhs: number): number {
  return checkSdkReturn(Raw.MaxInt(lhs, rhs), 'MaxInt .emmylua/MathDefs.d.lua:149 #1', {
    kind: 'integer',
  })
}
export function AbsInt(value: number): number {
  return checkSdkReturn(Raw.AbsInt(value), 'AbsInt .emmylua/MathDefs.d.lua:153 #1', {
    kind: 'integer',
  })
}
export function ClampInt(value: number, min: number, max: number): number {
  return checkSdkReturn(Raw.ClampInt(value, min, max), 'ClampInt .emmylua/MathDefs.d.lua:159 #1', {
    kind: 'integer',
  })
}
export function IsPowerOfTwo(value: number): boolean {
  return checkSdkReturn(Raw.IsPowerOfTwo(value), 'IsPowerOfTwo .emmylua/MathDefs.d.lua:163 #1', {
    kind: 'boolean',
  })
}
export function NextPowerOfTwo(value: number): number {
  return checkSdkReturn(
    Raw.NextPowerOfTwo(value),
    'NextPowerOfTwo .emmylua/MathDefs.d.lua:167 #1',
    { kind: 'integer' },
  )
}
export function CountSetBits(value: number): number {
  return checkSdkReturn(Raw.CountSetBits(value), 'CountSetBits .emmylua/MathDefs.d.lua:171 #1', {
    kind: 'integer',
  })
}
export function LogBaseTwo(value: number): number {
  return checkSdkReturn(Raw.LogBaseTwo(value), 'LogBaseTwo .emmylua/MathDefs.d.lua:175 #1', {
    kind: 'integer',
  })
}
export function SDBMHash(hash: number, c: number): number {
  return checkSdkReturn(Raw.SDBMHash(hash, c), 'SDBMHash .emmylua/MathDefs.d.lua:180 #1', {
    kind: 'integer',
  })
}
export function RandomNormal(meanValue: number, variance: number): number {
  return checkSdkReturn(
    Raw.RandomNormal(meanValue, variance),
    'RandomNormal .emmylua/MathDefs.d.lua:206 #1',
    { kind: 'number' },
  )
}
export function nvgDegToRad(deg: number): number {
  return checkSdkReturn(Raw.nvgDegToRad(deg), 'nvgDegToRad .emmylua/NanoVG.d.lua:272 #1', {
    kind: 'number',
  })
}
export function nvgRadToDeg(rad: number): number {
  return checkSdkReturn(Raw.nvgRadToDeg(rad), 'nvgRadToDeg .emmylua/NanoVG.d.lua:277 #1', {
    kind: 'number',
  })
}
export function ErrorDialog(title: string, message: string): void {
  const [result] = Raw.ErrorDialog(title, message)
  checkSdkReturn(result, 'ErrorDialog .emmylua/ProcessUtils.d.lua:8 #1', {
    kind: 'nil',
  })
}
export function ErrorExit(...options: [message?: string, exitCode?: number]): void {
  const [result] = Raw.ErrorExit(...options)
  checkSdkReturn(result, 'ErrorExit .emmylua/ProcessUtils.d.lua:13 #1', {
    kind: 'nil',
  })
}
export function OpenConsoleWindow(): void {
  const [result] = Raw.OpenConsoleWindow()
  checkSdkReturn(result, 'OpenConsoleWindow .emmylua/ProcessUtils.d.lua:16 #1', {
    kind: 'nil',
  })
}
export function GetArguments(): ReadonlyArray<string> {
  return checkSdkReturn(Raw.GetArguments(), 'GetArguments .emmylua/ProcessUtils.d.lua:29 #1', {
    kind: 'array',
    element: { kind: 'string' },
  })
}
export function GetConsoleInput(): string {
  return checkSdkReturn(
    Raw.GetConsoleInput(),
    'GetConsoleInput .emmylua/ProcessUtils.d.lua:32 #1',
    { kind: 'string' },
  )
}
export function GetPlatform(): string {
  return checkSdkReturn(Raw.GetPlatform(), 'GetPlatform .emmylua/ProcessUtils.d.lua:35 #1', {
    kind: 'string',
  })
}
export function GetNativePlatform(): string {
  return checkSdkReturn(
    Raw.GetNativePlatform(),
    'GetNativePlatform .emmylua/ProcessUtils.d.lua:38 #1',
    { kind: 'string' },
  )
}
export function GetNumPhysicalCPUs(): number {
  return checkSdkReturn(
    Raw.GetNumPhysicalCPUs(),
    'GetNumPhysicalCPUs .emmylua/ProcessUtils.d.lua:41 #1',
    { kind: 'integer' },
  )
}
export function GetNumLogicalCPUs(): number {
  return checkSdkReturn(
    Raw.GetNumLogicalCPUs(),
    'GetNumLogicalCPUs .emmylua/ProcessUtils.d.lua:44 #1',
    { kind: 'integer' },
  )
}
export function SetMiniDumpDir(pathName: string): void {
  const [result] = Raw.SetMiniDumpDir(pathName)
  checkSdkReturn(result, 'SetMiniDumpDir .emmylua/ProcessUtils.d.lua:48 #1', {
    kind: 'nil',
  })
}
export function GetMiniDumpDir(): string {
  return checkSdkReturn(Raw.GetMiniDumpDir(), 'GetMiniDumpDir .emmylua/ProcessUtils.d.lua:51 #1', {
    kind: 'string',
  })
}
export function GetTotalMemory(): number {
  return checkSdkReturn(Raw.GetTotalMemory(), 'GetTotalMemory .emmylua/ProcessUtils.d.lua:54 #1', {
    kind: 'integer',
  })
}
export function GetLoginName(): string {
  return checkSdkReturn(Raw.GetLoginName(), 'GetLoginName .emmylua/ProcessUtils.d.lua:57 #1', {
    kind: 'string',
  })
}
export function GetHostName(): string {
  return checkSdkReturn(Raw.GetHostName(), 'GetHostName .emmylua/ProcessUtils.d.lua:60 #1', {
    kind: 'string',
  })
}
export function GetOSVersion(): string {
  return checkSdkReturn(Raw.GetOSVersion(), 'GetOSVersion .emmylua/ProcessUtils.d.lua:63 #1', {
    kind: 'string',
  })
}
export function SetRandomSeed(seed: number): void {
  const [result] = Raw.SetRandomSeed(seed)
  checkSdkReturn(result, 'SetRandomSeed .emmylua/Random.d.lua:7 #1', {
    kind: 'nil',
  })
}
export function GetRandomSeed(): number {
  return checkSdkReturn(Raw.GetRandomSeed(), 'GetRandomSeed .emmylua/Random.d.lua:10 #1', {
    kind: 'integer',
  })
}
export function Rand(): number {
  return checkSdkReturn(Raw.Rand(), 'Rand .emmylua/Random.d.lua:13 #1', { kind: 'integer' })
}
export function RandStandardNormal(): number {
  return checkSdkReturn(
    Raw.RandStandardNormal(),
    'RandStandardNormal .emmylua/Random.d.lua:16 #1',
    { kind: 'number' },
  )
}
export function GetRuntimeMode(): string {
  return checkSdkReturn(Raw.GetRuntimeMode(), 'GetRuntimeMode .emmylua/RuntimeMode.d.lua:7 #1', {
    kind: 'string',
  })
}
export function IsServerMode(): boolean {
  return checkSdkReturn(Raw.IsServerMode(), 'IsServerMode .emmylua/RuntimeMode.d.lua:11 #1', {
    kind: 'boolean',
  })
}
export function IsClientMode(): boolean {
  return checkSdkReturn(Raw.IsClientMode(), 'IsClientMode .emmylua/RuntimeMode.d.lua:15 #1', {
    kind: 'boolean',
  })
}
export function ToBool(source: string): boolean {
  return checkSdkReturn(Raw.ToBool(source), 'ToBool .emmylua/StringUtils.d.lua:7 #1', {
    kind: 'boolean',
  })
}
export function ToFloat(source: string): number {
  return checkSdkReturn(Raw.ToFloat(source), 'ToFloat .emmylua/StringUtils.d.lua:11 #1', {
    kind: 'number',
  })
}
export function ToInt(source: string, ...options: [base?: number]): number {
  return checkSdkReturn(Raw.ToInt(source, ...options), 'ToInt .emmylua/StringUtils.d.lua:16 #1', {
    kind: 'integer',
  })
}
export function ToUInt(source: string, ...options: [base?: number]): number {
  return checkSdkReturn(Raw.ToUInt(source, ...options), 'ToUInt .emmylua/StringUtils.d.lua:21 #1', {
    kind: 'integer',
  })
}
export function ToInt64(source: string, ...options: [base?: number]): number {
  return checkSdkReturn(
    Raw.ToInt64(source, ...options),
    'ToInt64 .emmylua/StringUtils.d.lua:26 #1',
    { kind: 'integer' },
  )
}
export function ToUInt64(source: string, ...options: [base?: number]): number {
  return checkSdkReturn(
    Raw.ToUInt64(source, ...options),
    'ToUInt64 .emmylua/StringUtils.d.lua:31 #1',
    { kind: 'integer' },
  )
}
export function ToStringHex(value: number): string {
  return checkSdkReturn(Raw.ToStringHex(value), 'ToStringHex .emmylua/StringUtils.d.lua:88 #1', {
    kind: 'string',
  })
}
export function IsAlpha(ch: number): boolean {
  return checkSdkReturn(Raw.IsAlpha(ch), 'IsAlpha .emmylua/StringUtils.d.lua:92 #1', {
    kind: 'boolean',
  })
}
export function IsDigit(ch: number): boolean {
  return checkSdkReturn(Raw.IsDigit(ch), 'IsDigit .emmylua/StringUtils.d.lua:96 #1', {
    kind: 'boolean',
  })
}
export function ToUpper(ch: number): number {
  return checkSdkReturn(Raw.ToUpper(ch), 'ToUpper .emmylua/StringUtils.d.lua:100 #1', {
    kind: 'integer',
  })
}
export function ToLower(ch: number): number {
  return checkSdkReturn(Raw.ToLower(ch), 'ToLower .emmylua/StringUtils.d.lua:104 #1', {
    kind: 'integer',
  })
}
export function TransportIsSupported(protocol: number): boolean {
  return checkSdkReturn(
    Raw.TransportIsSupported(protocol),
    'TransportIsSupported .emmylua/Transport.d.lua:17 #1',
    { kind: 'boolean' },
  )
}
export function YGNodeGetLiveCount(): number {
  return checkSdkReturn(
    Raw.YGNodeGetLiveCount(),
    'YGNodeGetLiveCount .emmylua/YogaLayout.d.lua:569 #1',
    { kind: 'integer' },
  )
}
export function YGGetUndefined(): number {
  return checkSdkReturn(Raw.YGGetUndefined(), 'YGGetUndefined .emmylua/YogaLayout.d.lua:574 #1', {
    kind: 'number',
  })
}
export function IsNetworkMode(): boolean {
  return checkSdkReturn(Raw.IsNetworkMode(), 'IsNetworkMode .emmylua/__manual_types.d.lua:245 #1', {
    kind: 'boolean',
  })
}
export function GetUserId(): number {
  return checkSdkReturn(Raw.GetUserId(), 'GetUserId .emmylua/__manual_types.d.lua:250 #1', {
    kind: 'integer',
  })
}
export function Random(...args: []): number
export function Random(...args: [range: number]): number
export function Random(...args: [min: number, max: number]): number
export function Random(first?: number, last?: number): number {
  if (first === undefined)
    return checkSdkReturn(Raw.Random(), 'Random .emmylua/MathDefs.d.lua:183 #1', { kind: 'number' })
  if (last === undefined)
    return checkSdkReturn(Raw.Random(first), 'Random .emmylua/MathDefs.d.lua:187 #1', {
      kind: 'number',
    })
  return checkSdkReturn(Raw.Random(first, last), 'Random .emmylua/MathDefs.d.lua:192 #1', {
    kind: 'number',
  })
}
export function RandomInt(...args: [range: number]): number
export function RandomInt(...args: [min: number, max: number]): number
export function RandomInt(first: number, last?: number): number {
  if (last === undefined)
    return checkSdkReturn(Raw.RandomInt(first), 'RandomInt .emmylua/MathDefs.d.lua:196 #1', {
      kind: 'integer',
    })
  return checkSdkReturn(Raw.RandomInt(first, last), 'RandomInt .emmylua/MathDefs.d.lua:201 #1', {
    kind: 'integer',
  })
}
export function CheckText(text: string): [boolean, string] {
  const [allowed, reason] = Raw.CheckText(text)
  return [
    checkSdkReturn(allowed, 'CheckText .emmylua/__manual_types.d.lua:261 #1', { kind: 'boolean' }),
    checkSdkReturn(reason, 'CheckText .emmylua/__manual_types.d.lua:262 #2', { kind: 'string' }),
  ]
}

export function PrintLine(text: string, ...options: [error?: boolean]): void {
  const [result] = Raw.PrintLine(text, ...options)
  checkSdkReturn(result, 'PrintLine .emmylua/ProcessUtils.d.lua:21 #1', {
    kind: 'nil',
  })
}

export function ToString(text: string): string {
  return checkSdkReturn(Raw.ToString(text), 'ToString .emmylua/StringUtils.d.lua:84 #1', {
    kind: 'string',
  })
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class LuaMath {
  private constructor() {}
  public static pow(x: number, y: number): number {
    return checkSdkReturn(Raw.math.pow(x, y), 'math.pow .emmylua/lua_compat.d.lua:7 #1', {
      kind: 'number',
    })
  }
  public static atan2(y: number, ...options: [x?: number]): number {
    return checkSdkReturn(
      Raw.math.atan2(y, ...options),
      'math.atan2 .emmylua/lua_compat.d.lua:12 #1',
      { kind: 'number' },
    )
  }
  public static cosh(x: number): number {
    return checkSdkReturn(Raw.math.cosh(x), 'math.cosh .emmylua/lua_compat.d.lua:16 #1', {
      kind: 'number',
    })
  }
  public static sinh(x: number): number {
    return checkSdkReturn(Raw.math.sinh(x), 'math.sinh .emmylua/lua_compat.d.lua:20 #1', {
      kind: 'number',
    })
  }
  public static tanh(x: number): number {
    return checkSdkReturn(Raw.math.tanh(x), 'math.tanh .emmylua/lua_compat.d.lua:24 #1', {
      kind: 'number',
    })
  }
  public static frexp(x: number): [number, number] {
    const [fraction, exponent] = Raw.math.frexp(x)
    return [
      checkSdkReturn(fraction, 'math.frexp .emmylua/lua_compat.d.lua:28 #1', { kind: 'number' }),
      checkSdkReturn(exponent, 'math.frexp .emmylua/lua_compat.d.lua:28 #2', { kind: 'integer' }),
    ]
  }
  public static ldexp(x: number, e: number): number {
    return checkSdkReturn(Raw.math.ldexp(x, e), 'math.ldexp .emmylua/lua_compat.d.lua:33 #1', {
      kind: 'number',
    })
  }
  public static log10(x: number): number {
    return checkSdkReturn(Raw.math.log10(x), 'math.log10 .emmylua/lua_compat.d.lua:37 #1', {
      kind: 'number',
    })
  }
}
export const math = LuaMath
