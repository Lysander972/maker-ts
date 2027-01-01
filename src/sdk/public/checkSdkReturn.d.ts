/** @noSelfInFile */
import { UncheckedException } from 'static-oop-for-aot';
export interface SdkRange {
    kind: string;
    literal?: string | number | boolean;
    alternatives?: readonly SdkRange[];
    element?: SdkRange;
    dictionary?: {
        key: SdkRange;
        value: SdkRange;
    };
    fields?: Readonly<Record<string, SdkRange>>;
    classes?: readonly string[];
}
/**
 * 平台返回值违反原文声明是运行时错误，不传播受检异常契约。
 * @need implementation: impl-sdk-return-contract
 */
export declare class SdkReturnTypeError extends UncheckedException {
    constructor(problem: string);
}
/**
 * @need implementation: impl-sdk-return-contract
 */
export declare function checkSdkReturn<T>(value: T, source: string, range: SdkRange): T;
