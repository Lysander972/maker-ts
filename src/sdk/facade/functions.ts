import * as Raw from 'maker/internal'
import { SdkReturn } from './checkSdkReturn.js'

/**
 * 提供运行时数学函数与常量。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class LuaMath {
  private constructor() {}
  /** 计算 x 的 y 次幂。 */
  public static pow(x: number, y: number): number {
    return SdkReturn.check(Raw.math.pow(x, y), 'math.pow .emmylua/lua_compat.d.lua:7 #1', {
      kind: 'number',
    })
  }
  /** 根据 y 和 x 计算包含象限信息的反正切。 */
  public static atan2(y: number, ...options: [x?: number]): number {
    return SdkReturn.check(
      Raw.math.atan2(y, ...options),
      'math.atan2 .emmylua/lua_compat.d.lua:12 #1',
      { kind: 'number' },
    )
  }
  /** 返回双曲余弦值。 */
  public static cosh(x: number): number {
    return SdkReturn.check(Raw.math.cosh(x), 'math.cosh .emmylua/lua_compat.d.lua:16 #1', {
      kind: 'number',
    })
  }
  /** 返回双曲正弦值。 */
  public static sinh(x: number): number {
    return SdkReturn.check(Raw.math.sinh(x), 'math.sinh .emmylua/lua_compat.d.lua:20 #1', {
      kind: 'number',
    })
  }
  /** 返回双曲正切值。 */
  public static tanh(x: number): number {
    return SdkReturn.check(Raw.math.tanh(x), 'math.tanh .emmylua/lua_compat.d.lua:24 #1', {
      kind: 'number',
    })
  }
  /** 把数值拆分为尾数和以 2 为底的指数。 */
  public static frexp(x: number): [number, number] {
    const [fraction, exponent] = Raw.math.frexp(x)
    return [
      SdkReturn.check(fraction, 'math.frexp .emmylua/lua_compat.d.lua:28 #1', { kind: 'number' }),
      SdkReturn.check(exponent, 'math.frexp .emmylua/lua_compat.d.lua:28 #2', { kind: 'integer' }),
    ]
  }
  /** 返回 x 乘以 2 的 e 次幂。 */
  public static ldexp(x: number, e: number): number {
    return SdkReturn.check(Raw.math.ldexp(x, e), 'math.ldexp .emmylua/lua_compat.d.lua:33 #1', {
      kind: 'number',
    })
  }
  /** 计算以 10 为底的对数。 */
  public static log10(x: number): number {
    return SdkReturn.check(Raw.math.log10(x), 'math.log10 .emmylua/lua_compat.d.lua:37 #1', {
      kind: 'number',
    })
  }
}

/**
 * 查询运行模式、引擎版本、平台能力和用户信息。
 * @need implementation: impl-sdk-typed-facade
 */
export class Runtime {
  private constructor() {}
  /**
   * Return binary version.
   * @need implementation: impl-sdk-option-boundary
   * @need implementation: impl-sdk-return-contract
   */
  public static GetBinaryVersion(): number {
    return SdkReturn.check(Raw.GetBinaryVersion(), 'GetBinaryVersion .emmylua/Common.d.lua:6 #1', {
      kind: 'integer',
    })
  }
  /** Return DBAPI. */
  public static GetDBAPI(): number {
    return SdkReturn.check(Raw.GetDBAPI(), 'GetDBAPI .emmylua/Database.d.lua:38 #1', {
      kind: 'integer',
    })
  }
  /** Get the current runtime mode ("server" or "client"). */
  public static GetRuntimeMode(): string {
    return SdkReturn.check(Raw.GetRuntimeMode(), 'GetRuntimeMode .emmylua/RuntimeMode.d.lua:7 #1', {
      kind: 'string',
    })
  }
  /** Check if running in server mode. */
  public static IsServerMode(): boolean {
    return SdkReturn.check(Raw.IsServerMode(), 'IsServerMode .emmylua/RuntimeMode.d.lua:11 #1', {
      kind: 'boolean',
    })
  }
  /** Check if running in client mode. */
  public static IsClientMode(): boolean {
    return SdkReturn.check(Raw.IsClientMode(), 'IsClientMode .emmylua/RuntimeMode.d.lua:15 #1', {
      kind: 'boolean',
    })
  }
  /** 检测当前运行时是否支持指定的网络传输方式。 */
  public static TransportIsSupported(protocol: number): boolean {
    return SdkReturn.check(
      Raw.TransportIsSupported(protocol),
      'TransportIsSupported .emmylua/Transport.d.lua:17 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether the application is running in network mode. */
  public static IsNetworkMode(): boolean {
    return SdkReturn.check(
      Raw.IsNetworkMode(),
      'IsNetworkMode .emmylua/__manual_types.d.lua:245 #1',
      {
        kind: 'boolean',
      },
    )
  }
  /**
   * Current user ID on the client; same value as clientCloud.userId, 0 when no user is logged in.
   * The server does not register this function.
   */
  public static GetUserId(): number {
    return SdkReturn.check(Raw.GetUserId(), 'GetUserId .emmylua/__manual_types.d.lua:250 #1', {
      kind: 'integer',
    })
  }
  /**
   * Check player text before publishing it. Call inside coroutine.start.
   * Uses the current login automatically; only a final pass returns true.
   * @returns allowed、reason # pass, reject, review, or an error code
   */
  public static CheckText(text: string): [boolean, string] {
    const [allowed, reason] = Raw.CheckText(text)
    return [
      SdkReturn.check(allowed, 'CheckText .emmylua/__manual_types.d.lua:261 #1', {
        kind: 'boolean',
      }),
      SdkReturn.check(reason, 'CheckText .emmylua/__manual_types.d.lua:262 #2', { kind: 'string' }),
    ]
  }
}

/**
 * 从文件路径提取目录、名称与扩展名并转换路径格式。
 * @need implementation: impl-sdk-typed-facade
 */
export class Paths {
  private constructor() {}
  /** 提取文件路径中的目录部分。 */
  public static GetPath(fullPath: string): string {
    return SdkReturn.check(Raw.GetPath(fullPath), 'GetPath .emmylua/FileSystem.d.lua:119 #1', {
      kind: 'string',
    })
  }
  /** 从路径中提取不含扩展名的文件名。 */
  public static GetFileName(fullPath: string): string {
    return SdkReturn.check(
      Raw.GetFileName(fullPath),
      'GetFileName .emmylua/FileSystem.d.lua:123 #1',
      {
        kind: 'string',
      },
    )
  }
  /** 从文件路径中提取扩展名。 */
  public static GetExtension(fullPath: string, ...options: [lowercaseExtension?: boolean]): string {
    return SdkReturn.check(
      Raw.GetExtension(fullPath, ...options),
      'GetExtension .emmylua/FileSystem.d.lua:128 #1',
      { kind: 'string' },
    )
  }
  /** 从路径中取出带扩展名的文件名。 */
  public static GetFileNameAndExtension(
    fullPath: string,
    ...options: [lowercaseExtension?: boolean]
  ): string {
    return SdkReturn.check(
      Raw.GetFileNameAndExtension(fullPath, ...options),
      'GetFileNameAndExtension .emmylua/FileSystem.d.lua:133 #1',
      { kind: 'string' },
    )
  }
  /** 替换路径中的文件扩展名。 */
  public static ReplaceExtension(fullPath: string, newExtension: string): string {
    return SdkReturn.check(
      Raw.ReplaceExtension(fullPath, newExtension),
      'ReplaceExtension .emmylua/FileSystem.d.lua:138 #1',
      { kind: 'string' },
    )
  }
  /** Add trailing slash. */
  public static AddTrailingSlash(pathName: string): string {
    return SdkReturn.check(
      Raw.AddTrailingSlash(pathName),
      'AddTrailingSlash .emmylua/FileSystem.d.lua:142 #1',
      { kind: 'string' },
    )
  }
  /** Remove trailing slash. */
  public static RemoveTrailingSlash(pathName: string): string {
    return SdkReturn.check(
      Raw.RemoveTrailingSlash(pathName),
      'RemoveTrailingSlash .emmylua/FileSystem.d.lua:146 #1',
      { kind: 'string' },
    )
  }
  /** Return parent path. */
  public static GetParentPath(pathName: string): string {
    return SdkReturn.check(
      Raw.GetParentPath(pathName),
      'GetParentPath .emmylua/FileSystem.d.lua:150 #1',
      { kind: 'string' },
    )
  }
  /** Return internal path. */
  public static GetInternalPath(pathName: string): string {
    return SdkReturn.check(
      Raw.GetInternalPath(pathName),
      'GetInternalPath .emmylua/FileSystem.d.lua:154 #1',
      { kind: 'string' },
    )
  }
  /** Return native path. */
  public static GetNativePath(pathName: string): string {
    return SdkReturn.check(
      Raw.GetNativePath(pathName),
      'GetNativePath .emmylua/FileSystem.d.lua:158 #1',
      { kind: 'string' },
    )
  }
  /** 判断路径是否为绝对路径。 */
  public static IsAbsolutePath(pathName: string): boolean {
    return SdkReturn.check(
      Raw.IsAbsolutePath(pathName),
      'IsAbsolutePath .emmylua/FileSystem.d.lua:162 #1',
      { kind: 'boolean' },
    )
  }
  /** Return file size string. */
  public static GetFileSizeString(memorySize: number): string {
    return SdkReturn.check(
      Raw.GetFileSizeString(memorySize),
      'GetFileSizeString .emmylua/FileSystem.d.lua:166 #1',
      { kind: 'string' },
    )
  }
}

/**
 * 控制脚本控制台及事件名称注册。
 * @need implementation: impl-sdk-typed-facade
 */
export class ScriptCommands {
  private constructor() {}
  /** 取消当前接收者的全部事件订阅。 */
  public static UnsubscribeFromAllEvents(): void {
    const [result] = Raw.UnsubscribeFromAllEvents()
    SdkReturn.check(result, 'UnsubscribeFromAllEvents .emmylua/LuaScript.d.lua:560 #1', {
      kind: 'nil',
    })
  }
  /** 保留指定事件的订阅并取消其余订阅。 */
  public static UnsubscribeFromAllEventsExcept(exceptionNames: ReadonlyArray<string>): void {
    const [result] = Raw.UnsubscribeFromAllEventsExcept(exceptionNames)
    SdkReturn.check(result, 'UnsubscribeFromAllEventsExcept .emmylua/LuaScript.d.lua:564 #1', {
      kind: 'nil',
    })
  }
  /** Set execute console commands. */
  public static SetExecuteConsoleCommands(enable: boolean): void {
    const [result] = Raw.SetExecuteConsoleCommands(enable)
    SdkReturn.check(result, 'SetExecuteConsoleCommands .emmylua/LuaScript.d.lua:582 #1', {
      kind: 'nil',
    })
  }
  /** Return execute console commands. */
  public static GetExecuteConsoleCommands(): boolean {
    return SdkReturn.check(
      Raw.GetExecuteConsoleCommands(),
      'GetExecuteConsoleCommands .emmylua/LuaScript.d.lua:585 #1',
      { kind: 'boolean' },
    )
  }
  /** Register event name. */
  public static RegisterEventName(eventName: string): void {
    const [result] = Raw.RegisterEventName(eventName)
    SdkReturn.check(result, 'RegisterEventName .emmylua/LuaScript.d.lua:601 #1', { kind: 'nil' })
  }
}

/**
 * 数值插值、三角函数、取整、位运算和随机数。
 * @need implementation: impl-sdk-typed-facade
 */
export class ScalarMath {
  private constructor() {}
  /** 比较两个值是否相等。 */
  public static Equals(lhs: number, rhs: number): boolean {
    return SdkReturn.check(Raw.Equals(lhs, rhs), 'Equals .emmylua/MathDefs.d.lua:18 #1', {
      kind: 'boolean',
    })
  }
  /** 检查数值或分量中是否存在 NaN。 */
  public static IsNaN(value: number): boolean {
    return SdkReturn.check(Raw.IsNaN(value), 'IsNaN .emmylua/MathDefs.d.lua:22 #1', {
      kind: 'boolean',
    })
  }
  /** 按插值系数 t 在两个值之间做线性插值。 */
  public static Lerp(lhs: number, rhs: number, t: number): number {
    return SdkReturn.check(Raw.Lerp(lhs, rhs, t), 'Lerp .emmylua/MathDefs.d.lua:28 #1', {
      kind: 'number',
    })
  }
  /** 返回给定值在两个端点之间对应的插值系数。 */
  public static InverseLerp(lhs: number, rhs: number, x: number): number {
    return SdkReturn.check(
      Raw.InverseLerp(lhs, rhs, x),
      'InverseLerp .emmylua/MathDefs.d.lua:34 #1',
      {
        kind: 'number',
      },
    )
  }
  /** 返回两个值中较小的一个。 */
  public static Min(lhs: number, rhs: number): number {
    return SdkReturn.check(Raw.Min(lhs, rhs), 'Min .emmylua/MathDefs.d.lua:39 #1', {
      kind: 'number',
    })
  }
  /** 返回两个值中较大的一个。 */
  public static Max(lhs: number, rhs: number): number {
    return SdkReturn.check(Raw.Max(lhs, rhs), 'Max .emmylua/MathDefs.d.lua:44 #1', {
      kind: 'number',
    })
  }
  /** 返回数值的绝对值。 */
  public static Abs(value: number): number {
    return SdkReturn.check(Raw.Abs(value), 'Abs .emmylua/MathDefs.d.lua:48 #1', { kind: 'number' })
  }
  /** 返回数值的符号。 */
  public static Sign(value: number): number {
    return SdkReturn.check(Raw.Sign(value), 'Sign .emmylua/MathDefs.d.lua:52 #1', {
      kind: 'number',
    })
  }
  /** 将数值限制在给定的上下界内。 */
  public static Clamp(value: number, min: number, max: number): number {
    return SdkReturn.check(Raw.Clamp(value, min, max), 'Clamp .emmylua/MathDefs.d.lua:58 #1', {
      kind: 'number',
    })
  }
  /** 在指定的上下界之间执行平滑插值。 */
  public static SmoothStep(lhs: number, rhs: number, t: number): number {
    return SdkReturn.check(
      Raw.SmoothStep(lhs, rhs, t),
      'SmoothStep .emmylua/MathDefs.d.lua:64 #1',
      {
        kind: 'number',
      },
    )
  }
  /** 计算角度的正弦值。 */
  public static Sin(angle: number): number {
    return SdkReturn.check(Raw.Sin(angle), 'Sin .emmylua/MathDefs.d.lua:68 #1', { kind: 'number' })
  }
  /** 计算角度的余弦值。 */
  public static Cos(angle: number): number {
    return SdkReturn.check(Raw.Cos(angle), 'Cos .emmylua/MathDefs.d.lua:72 #1', { kind: 'number' })
  }
  /** 计算角度的正切值。 */
  public static Tan(angle: number): number {
    return SdkReturn.check(Raw.Tan(angle), 'Tan .emmylua/MathDefs.d.lua:76 #1', { kind: 'number' })
  }
  /** 计算反正弦，结果以度为单位。 */
  public static Asin(x: number): number {
    return SdkReturn.check(Raw.Asin(x), 'Asin .emmylua/MathDefs.d.lua:80 #1', { kind: 'number' })
  }
  /** 计算反余弦，结果以度为单位。 */
  public static Acos(x: number): number {
    return SdkReturn.check(Raw.Acos(x), 'Acos .emmylua/MathDefs.d.lua:84 #1', { kind: 'number' })
  }
  /** 计算反正切，结果以度为单位。 */
  public static Atan(x: number): number {
    return SdkReturn.check(Raw.Atan(x), 'Atan .emmylua/MathDefs.d.lua:88 #1', { kind: 'number' })
  }
  /** 根据两个分量及其象限计算角度，结果以度为单位。 */
  public static Atan2(y: number, x: number): number {
    return SdkReturn.check(Raw.Atan2(y, x), 'Atan2 .emmylua/MathDefs.d.lua:93 #1', {
      kind: 'number',
    })
  }
  /** 返回数值的平方根。 */
  public static Sqrt(x: number): number {
    return SdkReturn.check(Raw.Sqrt(x), 'Sqrt .emmylua/MathDefs.d.lua:97 #1', { kind: 'number' })
  }
  /** 返回底数的指定次幂。 */
  public static Pow(x: number, y: number): number {
    return SdkReturn.check(Raw.Pow(x, y), 'Pow .emmylua/MathDefs.d.lua:102 #1', { kind: 'number' })
  }
  /** 计算自然对数。 */
  public static Ln(x: number): number {
    return SdkReturn.check(Raw.Ln(x), 'Ln .emmylua/MathDefs.d.lua:106 #1', { kind: 'number' })
  }
  /** 计算两个数相除的余数。 */
  public static Mod(x: number, y: number): number {
    return SdkReturn.check(Raw.Mod(x, y), 'Mod .emmylua/MathDefs.d.lua:111 #1', { kind: 'number' })
  }
  /** 返回数值的小数部分。 */
  public static Fract(x: number): number {
    return SdkReturn.check(Raw.Fract(x), 'Fract .emmylua/MathDefs.d.lua:115 #1', { kind: 'number' })
  }
  /** 向下取整。 */
  public static Floor(x: number): number {
    return SdkReturn.check(Raw.Floor(x), 'Floor .emmylua/MathDefs.d.lua:119 #1', { kind: 'number' })
  }
  /** 舍入到最接近的整数。 */
  public static Round(x: number): number {
    return SdkReturn.check(Raw.Round(x), 'Round .emmylua/MathDefs.d.lua:123 #1', { kind: 'number' })
  }
  /** 向上取整。 */
  public static Ceil(x: number): number {
    return SdkReturn.check(Raw.Ceil(x), 'Ceil .emmylua/MathDefs.d.lua:127 #1', { kind: 'number' })
  }
  /** 向下取整并返回整数。 */
  public static FloorToInt(x: number): number {
    return SdkReturn.check(Raw.FloorToInt(x), 'FloorToInt .emmylua/MathDefs.d.lua:131 #1', {
      kind: 'integer',
    })
  }
  /** 舍入到最近的整数。 */
  public static RoundToInt(x: number): number {
    return SdkReturn.check(Raw.RoundToInt(x), 'RoundToInt .emmylua/MathDefs.d.lua:135 #1', {
      kind: 'integer',
    })
  }
  /** 向上取整并返回整数。 */
  public static CeilToInt(x: number): number {
    return SdkReturn.check(Raw.CeilToInt(x), 'CeilToInt .emmylua/MathDefs.d.lua:139 #1', {
      kind: 'integer',
    })
  }
  /** 取两个整数中的较小值。 */
  public static MinInt(lhs: number, rhs: number): number {
    return SdkReturn.check(Raw.MinInt(lhs, rhs), 'MinInt .emmylua/MathDefs.d.lua:144 #1', {
      kind: 'integer',
    })
  }
  /** 取两个整数中的较大值。 */
  public static MaxInt(lhs: number, rhs: number): number {
    return SdkReturn.check(Raw.MaxInt(lhs, rhs), 'MaxInt .emmylua/MathDefs.d.lua:149 #1', {
      kind: 'integer',
    })
  }
  /** 返回整数的绝对值。 */
  public static AbsInt(value: number): number {
    return SdkReturn.check(Raw.AbsInt(value), 'AbsInt .emmylua/MathDefs.d.lua:153 #1', {
      kind: 'integer',
    })
  }
  /** 将整数限制在指定的上下界内。 */
  public static ClampInt(value: number, min: number, max: number): number {
    return SdkReturn.check(
      Raw.ClampInt(value, min, max),
      'ClampInt .emmylua/MathDefs.d.lua:159 #1',
      {
        kind: 'integer',
      },
    )
  }
  /** 判断输入是否为 2 的整数次幂。 */
  public static IsPowerOfTwo(value: number): boolean {
    return SdkReturn.check(Raw.IsPowerOfTwo(value), 'IsPowerOfTwo .emmylua/MathDefs.d.lua:163 #1', {
      kind: 'boolean',
    })
  }
  /** 查找不小于给定值的最小 2 的幂。 */
  public static NextPowerOfTwo(value: number): number {
    return SdkReturn.check(
      Raw.NextPowerOfTwo(value),
      'NextPowerOfTwo .emmylua/MathDefs.d.lua:167 #1',
      { kind: 'integer' },
    )
  }
  /** 统计整数中值为 1 的二进制位数。 */
  public static CountSetBits(value: number): number {
    return SdkReturn.check(Raw.CountSetBits(value), 'CountSetBits .emmylua/MathDefs.d.lua:171 #1', {
      kind: 'integer',
    })
  }
  /** 计算以 2 为底的对数。 */
  public static LogBaseTwo(value: number): number {
    return SdkReturn.check(Raw.LogBaseTwo(value), 'LogBaseTwo .emmylua/MathDefs.d.lua:175 #1', {
      kind: 'integer',
    })
  }
  /**
   * 使用下一个字节更新 SDBM 哈希。
   * @param c - unsigned char
   */
  public static SDBMHash(hash: number, c: number): number {
    return SdkReturn.check(Raw.SDBMHash(hash, c), 'SDBMHash .emmylua/MathDefs.d.lua:180 #1', {
      kind: 'integer',
    })
  }
  /** 按给定均值和方差生成正态分布随机数。 */
  public static RandomNormal(meanValue: number, variance: number): number {
    return SdkReturn.check(
      Raw.RandomNormal(meanValue, variance),
      'RandomNormal .emmylua/MathDefs.d.lua:206 #1',
      { kind: 'number' },
    )
  }
  /** 设置全局随机数生成器的种子。 */
  public static SetRandomSeed(seed: number): void {
    const [result] = Raw.SetRandomSeed(seed)
    SdkReturn.check(result, 'SetRandomSeed .emmylua/Random.d.lua:7 #1', {
      kind: 'nil',
    })
  }
  /** 读取全局随机数生成器的种子。 */
  public static GetRandomSeed(): number {
    return SdkReturn.check(Raw.GetRandomSeed(), 'GetRandomSeed .emmylua/Random.d.lua:10 #1', {
      kind: 'integer',
    })
  }
  /** Rand. */
  public static Rand(): number {
    return SdkReturn.check(Raw.Rand(), 'Rand .emmylua/Random.d.lua:13 #1', { kind: 'integer' })
  }
  /** Rand standard normal. */
  public static RandStandardNormal(): number {
    return SdkReturn.check(
      Raw.RandStandardNormal(),
      'RandStandardNormal .emmylua/Random.d.lua:16 #1',
      { kind: 'number' },
    )
  }
  /** 在指定取值范围内生成伪随机数。 */
  public static Random(...args: []): number
  /** 在指定取值范围内生成伪随机数。 */
  public static Random(...args: [range: number]): number
  /** 在指定取值范围内生成伪随机数。 */
  public static Random(...args: [min: number, max: number]): number
  public static Random(first?: number, last?: number): number {
    if (first === undefined)
      return SdkReturn.check(Raw.Random(), 'Random .emmylua/MathDefs.d.lua:183 #1', {
        kind: 'number',
      })
    if (last === undefined)
      return SdkReturn.check(Raw.Random(first), 'Random .emmylua/MathDefs.d.lua:187 #1', {
        kind: 'number',
      })
    return SdkReturn.check(Raw.Random(first, last), 'Random .emmylua/MathDefs.d.lua:192 #1', {
      kind: 'number',
    })
  }
  /** 在指定取值范围内生成伪随机整数。 */
  public static RandomInt(...args: [range: number]): number
  /** 在指定取值范围内生成伪随机整数。 */
  public static RandomInt(...args: [min: number, max: number]): number
  public static RandomInt(first: number, last?: number): number {
    if (last === undefined)
      return SdkReturn.check(Raw.RandomInt(first), 'RandomInt .emmylua/MathDefs.d.lua:196 #1', {
        kind: 'integer',
      })
    return SdkReturn.check(Raw.RandomInt(first, last), 'RandomInt .emmylua/MathDefs.d.lua:201 #1', {
      kind: 'integer',
    })
  }
}

/**
 * 访问系统平台、进程参数、诊断和控制台。
 * @need implementation: impl-sdk-typed-facade
 */
export class ProcessInfo {
  private constructor() {}
  /** 以指定标题和内容显示错误消息。 */
  public static ErrorDialog(title: string, message: string): void {
    const [result] = Raw.ErrorDialog(title, message)
    SdkReturn.check(result, 'ErrorDialog .emmylua/ProcessUtils.d.lua:8 #1', {
      kind: 'nil',
    })
  }
  /** 报告错误并退出。 */
  public static ErrorExit(...options: [message?: string, exitCode?: number]): void {
    const [result] = Raw.ErrorExit(...options)
    SdkReturn.check(result, 'ErrorExit .emmylua/ProcessUtils.d.lua:13 #1', {
      kind: 'nil',
    })
  }
  /** Open console window. */
  public static OpenConsoleWindow(): void {
    const [result] = Raw.OpenConsoleWindow()
    SdkReturn.check(result, 'OpenConsoleWindow .emmylua/ProcessUtils.d.lua:16 #1', {
      kind: 'nil',
    })
  }
  /** Return arguments. */
  public static GetArguments(): ReadonlyArray<string> {
    return SdkReturn.check(Raw.GetArguments(), 'GetArguments .emmylua/ProcessUtils.d.lua:29 #1', {
      kind: 'array',
      element: { kind: 'string' },
    })
  }
  /** Return console input. */
  public static GetConsoleInput(): string {
    return SdkReturn.check(
      Raw.GetConsoleInput(),
      'GetConsoleInput .emmylua/ProcessUtils.d.lua:32 #1',
      { kind: 'string' },
    )
  }
  /** 返回当前运行平台名称。 */
  public static GetPlatform(): string {
    return SdkReturn.check(Raw.GetPlatform(), 'GetPlatform .emmylua/ProcessUtils.d.lua:35 #1', {
      kind: 'string',
    })
  }
  /** Return native platform. */
  public static GetNativePlatform(): string {
    return SdkReturn.check(
      Raw.GetNativePlatform(),
      'GetNativePlatform .emmylua/ProcessUtils.d.lua:38 #1',
      { kind: 'string' },
    )
  }
  /** Return number of physical CP us. */
  public static GetNumPhysicalCPUs(): number {
    return SdkReturn.check(
      Raw.GetNumPhysicalCPUs(),
      'GetNumPhysicalCPUs .emmylua/ProcessUtils.d.lua:41 #1',
      { kind: 'integer' },
    )
  }
  /** Return number of logical CP us. */
  public static GetNumLogicalCPUs(): number {
    return SdkReturn.check(
      Raw.GetNumLogicalCPUs(),
      'GetNumLogicalCPUs .emmylua/ProcessUtils.d.lua:44 #1',
      { kind: 'integer' },
    )
  }
  /** Set mini dump dir. */
  public static SetMiniDumpDir(pathName: string): void {
    const [result] = Raw.SetMiniDumpDir(pathName)
    SdkReturn.check(result, 'SetMiniDumpDir .emmylua/ProcessUtils.d.lua:48 #1', {
      kind: 'nil',
    })
  }
  /** Return mini dump dir. */
  public static GetMiniDumpDir(): string {
    return SdkReturn.check(
      Raw.GetMiniDumpDir(),
      'GetMiniDumpDir .emmylua/ProcessUtils.d.lua:51 #1',
      {
        kind: 'string',
      },
    )
  }
  /** Return total memory. */
  public static GetTotalMemory(): number {
    return SdkReturn.check(
      Raw.GetTotalMemory(),
      'GetTotalMemory .emmylua/ProcessUtils.d.lua:54 #1',
      {
        kind: 'integer',
      },
    )
  }
  /** Return login name. */
  public static GetLoginName(): string {
    return SdkReturn.check(Raw.GetLoginName(), 'GetLoginName .emmylua/ProcessUtils.d.lua:57 #1', {
      kind: 'string',
    })
  }
  /** Return host name. */
  public static GetHostName(): string {
    return SdkReturn.check(Raw.GetHostName(), 'GetHostName .emmylua/ProcessUtils.d.lua:60 #1', {
      kind: 'string',
    })
  }
  /** Return OS version. */
  public static GetOSVersion(): string {
    return SdkReturn.check(Raw.GetOSVersion(), 'GetOSVersion .emmylua/ProcessUtils.d.lua:63 #1', {
      kind: 'string',
    })
  }
  /** Print line. */
  public static PrintLine(text: string, ...options: [error?: boolean]): void {
    const [result] = Raw.PrintLine(text, ...options)
    SdkReturn.check(result, 'PrintLine .emmylua/ProcessUtils.d.lua:21 #1', {
      kind: 'nil',
    })
  }
}

/**
 * 字符串转换、字符检测及数值解析。
 * @need implementation: impl-sdk-typed-facade
 */
export class Strings {
  private constructor() {}
  /** 将输入值转换为布尔值。 */
  public static ToBool(source: string): boolean {
    return SdkReturn.check(Raw.ToBool(source), 'ToBool .emmylua/StringUtils.d.lua:7 #1', {
      kind: 'boolean',
    })
  }
  /** 将输入值转换为浮点数。 */
  public static ToFloat(source: string): number {
    return SdkReturn.check(Raw.ToFloat(source), 'ToFloat .emmylua/StringUtils.d.lua:11 #1', {
      kind: 'number',
    })
  }
  /** 将输入值转换为整数。 */
  public static ToInt(source: string, ...options: [base?: number]): number {
    return SdkReturn.check(
      Raw.ToInt(source, ...options),
      'ToInt .emmylua/StringUtils.d.lua:16 #1',
      {
        kind: 'integer',
      },
    )
  }
  /** 将当前值转换为无符号整数。 */
  public static ToUInt(source: string, ...options: [base?: number]): number {
    return SdkReturn.check(
      Raw.ToUInt(source, ...options),
      'ToUInt .emmylua/StringUtils.d.lua:21 #1',
      {
        kind: 'integer',
      },
    )
  }
  /** Convert to int64. */
  public static ToInt64(source: string, ...options: [base?: number]): number {
    return SdkReturn.check(
      Raw.ToInt64(source, ...options),
      'ToInt64 .emmylua/StringUtils.d.lua:26 #1',
      { kind: 'integer' },
    )
  }
  /** Convert to U int64. */
  public static ToUInt64(source: string, ...options: [base?: number]): number {
    return SdkReturn.check(
      Raw.ToUInt64(source, ...options),
      'ToUInt64 .emmylua/StringUtils.d.lua:31 #1',
      { kind: 'integer' },
    )
  }
  /** Convert to string hex. */
  public static ToStringHex(value: number): string {
    return SdkReturn.check(Raw.ToStringHex(value), 'ToStringHex .emmylua/StringUtils.d.lua:88 #1', {
      kind: 'string',
    })
  }
  /** 判断字符是否为字母。 */
  public static IsAlpha(ch: number): boolean {
    return SdkReturn.check(Raw.IsAlpha(ch), 'IsAlpha .emmylua/StringUtils.d.lua:92 #1', {
      kind: 'boolean',
    })
  }
  /** 判断字符是否为数字。 */
  public static IsDigit(ch: number): boolean {
    return SdkReturn.check(Raw.IsDigit(ch), 'IsDigit .emmylua/StringUtils.d.lua:96 #1', {
      kind: 'boolean',
    })
  }
  /** Convert to upper. */
  public static ToUpper(ch: number): number {
    return SdkReturn.check(Raw.ToUpper(ch), 'ToUpper .emmylua/StringUtils.d.lua:100 #1', {
      kind: 'integer',
    })
  }
  /** Convert to lower. */
  public static ToLower(ch: number): number {
    return SdkReturn.check(Raw.ToLower(ch), 'ToLower .emmylua/StringUtils.d.lua:104 #1', {
      kind: 'integer',
    })
  }
  /** 返回当前值的字符串表示。 */
  public static ToString(text: string): string {
    return SdkReturn.check(Raw.ToString(text), 'ToString .emmylua/StringUtils.d.lua:84 #1', {
      kind: 'string',
    })
  }
}
