/**
 * Return binary version.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function GetBinaryVersion(): number;
/** Return DBAPI. */
export declare function GetDBAPI(): number;
/** 提取文件路径中的目录部分。 */
export declare function GetPath(fullPath: string): string;
/** 从路径中提取不含扩展名的文件名。 */
export declare function GetFileName(fullPath: string): string;
/** 从文件路径中提取扩展名。 */
export declare function GetExtension(fullPath: string, ...options: [lowercaseExtension?: boolean]): string;
/** 从路径中取出带扩展名的文件名。 */
export declare function GetFileNameAndExtension(fullPath: string, ...options: [lowercaseExtension?: boolean]): string;
/** 替换路径中的文件扩展名。 */
export declare function ReplaceExtension(fullPath: string, newExtension: string): string;
/** Add trailing slash. */
export declare function AddTrailingSlash(pathName: string): string;
/** Remove trailing slash. */
export declare function RemoveTrailingSlash(pathName: string): string;
/** Return parent path. */
export declare function GetParentPath(pathName: string): string;
/** Return internal path. */
export declare function GetInternalPath(pathName: string): string;
/** Return native path. */
export declare function GetNativePath(pathName: string): string;
/** 判断路径是否为绝对路径。 */
export declare function IsAbsolutePath(pathName: string): boolean;
/** Return file size string. */
export declare function GetFileSizeString(memorySize: number): string;
/** 取消当前接收者的全部事件订阅。 */
export declare function UnsubscribeFromAllEvents(): void;
/** 保留指定事件的订阅并取消其余订阅。 */
export declare function UnsubscribeFromAllEventsExcept(exceptionNames: ReadonlyArray<string>): void;
/** Set execute console commands. */
export declare function SetExecuteConsoleCommands(enable: boolean): void;
/** Return execute console commands. */
export declare function GetExecuteConsoleCommands(): boolean;
/** Register event name. */
export declare function RegisterEventName(eventName: string): void;
/** 比较两个值是否相等。 */
export declare function Equals(lhs: number, rhs: number): boolean;
/** 检查数值或分量中是否存在 NaN。 */
export declare function IsNaN(value: number): boolean;
/** 按插值系数 t 在两个值之间做线性插值。 */
export declare function Lerp(lhs: number, rhs: number, t: number): number;
/** 返回给定值在两个端点之间对应的插值系数。 */
export declare function InverseLerp(lhs: number, rhs: number, x: number): number;
/** 返回两个值中较小的一个。 */
export declare function Min(lhs: number, rhs: number): number;
/** 返回两个值中较大的一个。 */
export declare function Max(lhs: number, rhs: number): number;
/** 返回数值的绝对值。 */
export declare function Abs(value: number): number;
/** 返回数值的符号。 */
export declare function Sign(value: number): number;
/** 将数值限制在给定的上下界内。 */
export declare function Clamp(value: number, min: number, max: number): number;
/** 在指定的上下界之间执行平滑插值。 */
export declare function SmoothStep(lhs: number, rhs: number, t: number): number;
/** 计算角度的正弦值。 */
export declare function Sin(angle: number): number;
/** 计算角度的余弦值。 */
export declare function Cos(angle: number): number;
/** 计算角度的正切值。 */
export declare function Tan(angle: number): number;
/** 计算反正弦，结果以度为单位。 */
export declare function Asin(x: number): number;
/** 计算反余弦，结果以度为单位。 */
export declare function Acos(x: number): number;
/** 计算反正切，结果以度为单位。 */
export declare function Atan(x: number): number;
/** 根据两个分量及其象限计算角度，结果以度为单位。 */
export declare function Atan2(y: number, x: number): number;
/** 返回数值的平方根。 */
export declare function Sqrt(x: number): number;
/** 返回底数的指定次幂。 */
export declare function Pow(x: number, y: number): number;
/** 计算自然对数。 */
export declare function Ln(x: number): number;
/** 计算两个数相除的余数。 */
export declare function Mod(x: number, y: number): number;
/** 返回数值的小数部分。 */
export declare function Fract(x: number): number;
/** 向下取整。 */
export declare function Floor(x: number): number;
/** 舍入到最接近的整数。 */
export declare function Round(x: number): number;
/** 向上取整。 */
export declare function Ceil(x: number): number;
/** 向下取整并返回整数。 */
export declare function FloorToInt(x: number): number;
/** 舍入到最近的整数。 */
export declare function RoundToInt(x: number): number;
/** 向上取整并返回整数。 */
export declare function CeilToInt(x: number): number;
/** 取两个整数中的较小值。 */
export declare function MinInt(lhs: number, rhs: number): number;
/** 取两个整数中的较大值。 */
export declare function MaxInt(lhs: number, rhs: number): number;
/** 返回整数的绝对值。 */
export declare function AbsInt(value: number): number;
/** 将整数限制在指定的上下界内。 */
export declare function ClampInt(value: number, min: number, max: number): number;
/** 判断输入是否为 2 的整数次幂。 */
export declare function IsPowerOfTwo(value: number): boolean;
/** 查找不小于给定值的最小 2 的幂。 */
export declare function NextPowerOfTwo(value: number): number;
/** 统计整数中值为 1 的二进制位数。 */
export declare function CountSetBits(value: number): number;
/** 计算以 2 为底的对数。 */
export declare function LogBaseTwo(value: number): number;
/**
 * 使用下一个字节更新 SDBM 哈希。
 * @param c - unsigned char
 */
export declare function SDBMHash(hash: number, c: number): number;
/** 按给定均值和方差生成正态分布随机数。 */
export declare function RandomNormal(meanValue: number, variance: number): number;
/** Convert degrees to radians. */
export declare function nvgDegToRad(deg: number): number;
/** Convert radians to degrees. */
export declare function nvgRadToDeg(rad: number): number;
/** 以指定标题和内容显示错误消息。 */
export declare function ErrorDialog(title: string, message: string): void;
/** 报告错误并退出。 */
export declare function ErrorExit(...options: [message?: string, exitCode?: number]): void;
/** Open console window. */
export declare function OpenConsoleWindow(): void;
/** Return arguments. */
export declare function GetArguments(): ReadonlyArray<string>;
/** Return console input. */
export declare function GetConsoleInput(): string;
/** 返回当前运行平台名称。 */
export declare function GetPlatform(): string;
/** Return native platform. */
export declare function GetNativePlatform(): string;
/** Return number of physical CP us. */
export declare function GetNumPhysicalCPUs(): number;
/** Return number of logical CP us. */
export declare function GetNumLogicalCPUs(): number;
/** Set mini dump dir. */
export declare function SetMiniDumpDir(pathName: string): void;
/** Return mini dump dir. */
export declare function GetMiniDumpDir(): string;
/** Return total memory. */
export declare function GetTotalMemory(): number;
/** Return login name. */
export declare function GetLoginName(): string;
/** Return host name. */
export declare function GetHostName(): string;
/** Return OS version. */
export declare function GetOSVersion(): string;
/** 设置全局随机数生成器的种子。 */
export declare function SetRandomSeed(seed: number): void;
/** 读取全局随机数生成器的种子。 */
export declare function GetRandomSeed(): number;
/** Rand. */
export declare function Rand(): number;
/** Rand standard normal. */
export declare function RandStandardNormal(): number;
/** Get the current runtime mode ("server" or "client"). */
export declare function GetRuntimeMode(): string;
/** Check if running in server mode. */
export declare function IsServerMode(): boolean;
/** Check if running in client mode. */
export declare function IsClientMode(): boolean;
/** 将输入值转换为布尔值。 */
export declare function ToBool(source: string): boolean;
/** 将输入值转换为浮点数。 */
export declare function ToFloat(source: string): number;
/** 将输入值转换为整数。 */
export declare function ToInt(source: string, ...options: [base?: number]): number;
/** 将当前值转换为无符号整数。 */
export declare function ToUInt(source: string, ...options: [base?: number]): number;
/** Convert to int64. */
export declare function ToInt64(source: string, ...options: [base?: number]): number;
/** Convert to U int64. */
export declare function ToUInt64(source: string, ...options: [base?: number]): number;
/** Convert to string hex. */
export declare function ToStringHex(value: number): string;
/** 判断字符是否为字母。 */
export declare function IsAlpha(ch: number): boolean;
/** 判断字符是否为数字。 */
export declare function IsDigit(ch: number): boolean;
/** Convert to upper. */
export declare function ToUpper(ch: number): number;
/** Convert to lower. */
export declare function ToLower(ch: number): number;
/** 检测当前运行时是否支持指定的网络传输方式。 */
export declare function TransportIsSupported(protocol: number): boolean;
/** Get the number of live YGNode instances (for debugging). */
export declare function YGNodeGetLiveCount(): number;
/**
 * Get the YGUndefined value (NaN).
 * Used to specify unconstrained dimensions in YGNodeCalculateLayout.
 */
export declare function YGGetUndefined(): number;
/** Check whether the application is running in network mode. */
export declare function IsNetworkMode(): boolean;
/**
 * Current user ID on the client; same value as clientCloud.userId, 0 when no user is logged in.
 * The server does not register this function.
 */
export declare function GetUserId(): number;
/** 在指定取值范围内生成伪随机数。 */
export declare function Random(...args: []): number;
/** 在指定取值范围内生成伪随机数。 */
export declare function Random(...args: [range: number]): number;
/** 在指定取值范围内生成伪随机数。 */
export declare function Random(...args: [min: number, max: number]): number;
/** 在指定取值范围内生成伪随机整数。 */
export declare function RandomInt(...args: [range: number]): number;
/** 在指定取值范围内生成伪随机整数。 */
export declare function RandomInt(...args: [min: number, max: number]): number;
/**
 * Check player text before publishing it. Call inside coroutine.start.
 * Uses the current login automatically; only a final pass returns true.
 * @returns allowed、reason # pass, reject, review, or an error code
 */
export declare function CheckText(text: string): [boolean, string];
/** Print line. */
export declare function PrintLine(text: string, ...options: [error?: boolean]): void;
/** 返回当前值的字符串表示。 */
export declare function ToString(text: string): string;
/**
 * 提供运行时数学函数与常量。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class LuaMath {
    private constructor();
    /** 计算 x 的 y 次幂。 */
    static pow(x: number, y: number): number;
    /** 根据 y 和 x 计算包含象限信息的反正切。 */
    static atan2(y: number, ...options: [x?: number]): number;
    /** 返回双曲余弦值。 */
    static cosh(x: number): number;
    /** 返回双曲正弦值。 */
    static sinh(x: number): number;
    /** 返回双曲正切值。 */
    static tanh(x: number): number;
    /** 把数值拆分为尾数和以 2 为底的指数。 */
    static frexp(x: number): [number, number];
    /** 返回 x 乘以 2 的 e 次幂。 */
    static ldexp(x: number, e: number): number;
    /** 计算以 10 为底的对数。 */
    static log10(x: number): number;
}
/** 运行时数学函数和常量。 */
export declare const math: typeof LuaMath;
