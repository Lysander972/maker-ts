/** @noSelfInFile */
import { UncheckedException } from 'static-oop-for-aot';
/** 描述一个 Lua 返回槽允许的类型、字面量或容器结构。 */
export interface SdkRange {
    /** 引擎类型名或联合、数组、表等结构类型标识。 */
    kind: string;
    /** 字面量约束要求返回值与此值相等。 */
    literal?: string | number | boolean;
    /** 联合类型中允许的各个分支。 */
    alternatives?: readonly SdkRange[];
    /** 数组中每个元素必须满足的类型。 */
    element?: SdkRange;
    /** 逐项校验 Lua 表中键和值的类型。 */
    dictionary?: {
        /** 字典键的取值范围。 */
        key: SdkRange;
        /** 字典中每个键对应的值域。 */
        value: SdkRange;
    };
    /** 按字段名检查记录结构及其成员。 */
    fields?: Readonly<Record<string, SdkRange>>;
    /** 可接受的引擎类名，包含声明允许的派生类。 */
    classes?: readonly string[];
}
/**
 * 平台返回值违反原文声明是运行时错误，不传播受检异常契约。
 * @need implementation: impl-sdk-return-contract
 */
export declare class SdkReturnTypeError extends UncheckedException {
    /** 用原始声明位置及不匹配的值构造返回类型错误。 */
    constructor(problem: string);
}
/** 校验原生返回值的类型、结构及各个返回槽。 */
export declare class SdkReturn {
    private constructor();
    private static describe;
    private static actualType;
    private static mismatch;
    private static tableMismatch;
    private static arrayMismatch;
    private static inspect;
    /**
     * 校验 Lua 返回槽的值域。符合声明时原样返回，否则抛出 SdkReturnTypeError。
     * @need implementation: impl-sdk-return-contract
     */
    static check<T>(value: T, source: string, range: SdkRange): T;
}
