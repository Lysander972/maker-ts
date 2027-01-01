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
/**
 * 查询运行模式、引擎版本、平台能力和用户信息。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class Runtime {
    private constructor();
    /**
     * Return binary version.
     * @need implementation: impl-sdk-option-boundary
     * @need implementation: impl-sdk-return-contract
     */
    static GetBinaryVersion(): number;
    /** Return DBAPI. */
    static GetDBAPI(): number;
    /** Get the current runtime mode ("server" or "client"). */
    static GetRuntimeMode(): string;
    /** Check if running in server mode. */
    static IsServerMode(): boolean;
    /** Check if running in client mode. */
    static IsClientMode(): boolean;
    /** 检测当前运行时是否支持指定的网络传输方式。 */
    static TransportIsSupported(protocol: number): boolean;
    /** Check whether the application is running in network mode. */
    static IsNetworkMode(): boolean;
    /**
     * Current user ID on the client; same value as clientCloud.userId, 0 when no user is logged in.
     * The server does not register this function.
     */
    static GetUserId(): number;
    /**
     * Check player text before publishing it. Call inside coroutine.start.
     * Uses the current login automatically; only a final pass returns true.
     * @returns allowed、reason # pass, reject, review, or an error code
     */
    static CheckText(text: string): [boolean, string];
}
/**
 * 从文件路径提取目录、名称与扩展名并转换路径格式。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class Paths {
    private constructor();
    /** 提取文件路径中的目录部分。 */
    static GetPath(fullPath: string): string;
    /** 从路径中提取不含扩展名的文件名。 */
    static GetFileName(fullPath: string): string;
    /** 从文件路径中提取扩展名。 */
    static GetExtension(fullPath: string, ...options: [lowercaseExtension?: boolean]): string;
    /** 从路径中取出带扩展名的文件名。 */
    static GetFileNameAndExtension(fullPath: string, ...options: [lowercaseExtension?: boolean]): string;
    /** 替换路径中的文件扩展名。 */
    static ReplaceExtension(fullPath: string, newExtension: string): string;
    /** Add trailing slash. */
    static AddTrailingSlash(pathName: string): string;
    /** Remove trailing slash. */
    static RemoveTrailingSlash(pathName: string): string;
    /** Return parent path. */
    static GetParentPath(pathName: string): string;
    /** Return internal path. */
    static GetInternalPath(pathName: string): string;
    /** Return native path. */
    static GetNativePath(pathName: string): string;
    /** 判断路径是否为绝对路径。 */
    static IsAbsolutePath(pathName: string): boolean;
    /** Return file size string. */
    static GetFileSizeString(memorySize: number): string;
}
/**
 * 控制脚本控制台及事件名称注册。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class ScriptCommands {
    private constructor();
    /** 取消当前接收者的全部事件订阅。 */
    static UnsubscribeFromAllEvents(): void;
    /** 保留指定事件的订阅并取消其余订阅。 */
    static UnsubscribeFromAllEventsExcept(exceptionNames: ReadonlyArray<string>): void;
    /** Set execute console commands. */
    static SetExecuteConsoleCommands(enable: boolean): void;
    /** Return execute console commands. */
    static GetExecuteConsoleCommands(): boolean;
    /** Register event name. */
    static RegisterEventName(eventName: string): void;
}
/**
 * 数值插值、三角函数、取整、位运算和随机数。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class ScalarMath {
    private constructor();
    /** 比较两个值是否相等。 */
    static Equals(lhs: number, rhs: number): boolean;
    /** 检查数值或分量中是否存在 NaN。 */
    static IsNaN(value: number): boolean;
    /** 按插值系数 t 在两个值之间做线性插值。 */
    static Lerp(lhs: number, rhs: number, t: number): number;
    /** 返回给定值在两个端点之间对应的插值系数。 */
    static InverseLerp(lhs: number, rhs: number, x: number): number;
    /** 返回两个值中较小的一个。 */
    static Min(lhs: number, rhs: number): number;
    /** 返回两个值中较大的一个。 */
    static Max(lhs: number, rhs: number): number;
    /** 返回数值的绝对值。 */
    static Abs(value: number): number;
    /** 返回数值的符号。 */
    static Sign(value: number): number;
    /** 将数值限制在给定的上下界内。 */
    static Clamp(value: number, min: number, max: number): number;
    /** 在指定的上下界之间执行平滑插值。 */
    static SmoothStep(lhs: number, rhs: number, t: number): number;
    /** 计算角度的正弦值。 */
    static Sin(angle: number): number;
    /** 计算角度的余弦值。 */
    static Cos(angle: number): number;
    /** 计算角度的正切值。 */
    static Tan(angle: number): number;
    /** 计算反正弦，结果以度为单位。 */
    static Asin(x: number): number;
    /** 计算反余弦，结果以度为单位。 */
    static Acos(x: number): number;
    /** 计算反正切，结果以度为单位。 */
    static Atan(x: number): number;
    /** 根据两个分量及其象限计算角度，结果以度为单位。 */
    static Atan2(y: number, x: number): number;
    /** 返回数值的平方根。 */
    static Sqrt(x: number): number;
    /** 返回底数的指定次幂。 */
    static Pow(x: number, y: number): number;
    /** 计算自然对数。 */
    static Ln(x: number): number;
    /** 计算两个数相除的余数。 */
    static Mod(x: number, y: number): number;
    /** 返回数值的小数部分。 */
    static Fract(x: number): number;
    /** 向下取整。 */
    static Floor(x: number): number;
    /** 舍入到最接近的整数。 */
    static Round(x: number): number;
    /** 向上取整。 */
    static Ceil(x: number): number;
    /** 向下取整并返回整数。 */
    static FloorToInt(x: number): number;
    /** 舍入到最近的整数。 */
    static RoundToInt(x: number): number;
    /** 向上取整并返回整数。 */
    static CeilToInt(x: number): number;
    /** 取两个整数中的较小值。 */
    static MinInt(lhs: number, rhs: number): number;
    /** 取两个整数中的较大值。 */
    static MaxInt(lhs: number, rhs: number): number;
    /** 返回整数的绝对值。 */
    static AbsInt(value: number): number;
    /** 将整数限制在指定的上下界内。 */
    static ClampInt(value: number, min: number, max: number): number;
    /** 判断输入是否为 2 的整数次幂。 */
    static IsPowerOfTwo(value: number): boolean;
    /** 查找不小于给定值的最小 2 的幂。 */
    static NextPowerOfTwo(value: number): number;
    /** 统计整数中值为 1 的二进制位数。 */
    static CountSetBits(value: number): number;
    /** 计算以 2 为底的对数。 */
    static LogBaseTwo(value: number): number;
    /**
     * 使用下一个字节更新 SDBM 哈希。
     * @param c - unsigned char
     */
    static SDBMHash(hash: number, c: number): number;
    /** 按给定均值和方差生成正态分布随机数。 */
    static RandomNormal(meanValue: number, variance: number): number;
    /** 设置全局随机数生成器的种子。 */
    static SetRandomSeed(seed: number): void;
    /** 读取全局随机数生成器的种子。 */
    static GetRandomSeed(): number;
    /** Rand. */
    static Rand(): number;
    /** Rand standard normal. */
    static RandStandardNormal(): number;
    /** 在指定取值范围内生成伪随机数。 */
    static Random(...args: []): number;
    /** 在指定取值范围内生成伪随机数。 */
    static Random(...args: [range: number]): number;
    /** 在指定取值范围内生成伪随机数。 */
    static Random(...args: [min: number, max: number]): number;
    /** 在指定取值范围内生成伪随机整数。 */
    static RandomInt(...args: [range: number]): number;
    /** 在指定取值范围内生成伪随机整数。 */
    static RandomInt(...args: [min: number, max: number]): number;
}
/**
 * 访问系统平台、进程参数、诊断和控制台。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class ProcessInfo {
    private constructor();
    /** 以指定标题和内容显示错误消息。 */
    static ErrorDialog(title: string, message: string): void;
    /** 报告错误并退出。 */
    static ErrorExit(...options: [message?: string, exitCode?: number]): void;
    /** Open console window. */
    static OpenConsoleWindow(): void;
    /** Return arguments. */
    static GetArguments(): ReadonlyArray<string>;
    /** Return console input. */
    static GetConsoleInput(): string;
    /** 返回当前运行平台名称。 */
    static GetPlatform(): string;
    /** Return native platform. */
    static GetNativePlatform(): string;
    /** Return number of physical CP us. */
    static GetNumPhysicalCPUs(): number;
    /** Return number of logical CP us. */
    static GetNumLogicalCPUs(): number;
    /** Set mini dump dir. */
    static SetMiniDumpDir(pathName: string): void;
    /** Return mini dump dir. */
    static GetMiniDumpDir(): string;
    /** Return total memory. */
    static GetTotalMemory(): number;
    /** Return login name. */
    static GetLoginName(): string;
    /** Return host name. */
    static GetHostName(): string;
    /** Return OS version. */
    static GetOSVersion(): string;
    /** Print line. */
    static PrintLine(text: string, ...options: [error?: boolean]): void;
}
/**
 * 字符串转换、字符检测及数值解析。
 * @need implementation: impl-sdk-typed-facade
 */
export declare class Strings {
    private constructor();
    /** 将输入值转换为布尔值。 */
    static ToBool(source: string): boolean;
    /** 将输入值转换为浮点数。 */
    static ToFloat(source: string): number;
    /** 将输入值转换为整数。 */
    static ToInt(source: string, ...options: [base?: number]): number;
    /** 将当前值转换为无符号整数。 */
    static ToUInt(source: string, ...options: [base?: number]): number;
    /** Convert to int64. */
    static ToInt64(source: string, ...options: [base?: number]): number;
    /** Convert to U int64. */
    static ToUInt64(source: string, ...options: [base?: number]): number;
    /** Convert to string hex. */
    static ToStringHex(value: number): string;
    /** 判断字符是否为字母。 */
    static IsAlpha(ch: number): boolean;
    /** 判断字符是否为数字。 */
    static IsDigit(ch: number): boolean;
    /** Convert to upper. */
    static ToUpper(ch: number): number;
    /** Convert to lower. */
    static ToLower(ch: number): number;
    /** 返回当前值的字符串表示。 */
    static ToString(text: string): string;
}
