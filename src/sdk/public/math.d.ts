/**
 * 二维向量。读取节点属性得到副本，修改分量后需整体写回。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Vector2Instance {
    private readonly handle;
    private constructor();
    /** X 轴分量。 */
    get x(): number;
    /** 设置X 轴分量。 */
    set x(value: number);
    /** Y 轴分量。 */
    get y(): number;
    /** 设置Y 轴分量。 */
    set y(value: number);
    /** 长度。 */
    get length(): number;
    /** 长度的平方。 */
    get lengthSquared(): number;
    /** 归一化后的副本。 */
    get normalized(): Vector2;
    /** 各分量取绝对值后的结果。 */
    get abs(): Vector2;
    /** 各分量均为零的向量。 */
    get ZERO(): Vector2;
    /** 沿 X 轴负方向的单位向量。 */
    get LEFT(): Vector2;
    /** 沿 X 轴正方向的单位向量。 */
    get RIGHT(): Vector2;
    /** 沿 Y 轴正方向的单位向量。 */
    get UP(): Vector2;
    /** 沿 Y 轴负方向的单位向量。 */
    get DOWN(): Vector2;
    /** 各分量均为一的向量。 */
    get ONE(): Vector2;
    /** 返回向量长度。 */
    Length(): number;
    /** 返回长度的平方，比较距离时可省去开方。 */
    LengthSquared(): number;
    /** 返回与另一个向量的点积。 */
    DotProduct(rhs: Vector2): number;
    /** 返回各分量乘积的绝对值之和。 */
    AbsDotProduct(rhs: Vector2): number;
    /** 返回向量在指定轴上的投影长度。 */
    ProjectOntoAxis(axis: Vector2): number;
    /** 返回两个二维向量的夹角，单位为度。 */
    Angle(rhs: Vector2): number;
    /** Abs on Vector2. */
    Abs(): Vector2;
    /** 按插值系数 t 在两个值之间做线性插值。 */
    Lerp(rhs: Vector2, t: number): Vector2;
    /** 比较两个值是否相等。 */
    Equals(rhs: Vector2): boolean;
    /** 检查数值或分量中是否存在 NaN。 */
    IsNaN(): boolean;
    /** 返回归一化后的副本，原值保持不变。 */
    Normalized(): Vector2;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 从已有的 Vector2 创建副本。 */
    static new(...args: [vector: Vector2]): Vector2;
    /** 用 x、y 创建 Vector2。 */
    static new(...args: [x: number, y: number]): Vector2;
    /** 创建二维零向量。 */
    static new(...args: []): Vector2;
}
/** 二维向量。读取节点属性得到副本，修改分量后需整体写回。 */
export type Vector2 = Vector2Instance;
/** 从已有的 Vector2 创建副本。 */
export declare function Vector2(...args: [vector: Vector2]): Vector2;
/** 用 x、y 创建 Vector2。 */
export declare function Vector2(...args: [x: number, y: number]): Vector2;
/** 创建二维零向量。 */
export declare function Vector2(...args: []): Vector2;
/**
 * 三维向量。世界坐标中 Y 轴向上，正 Z 轴向前。读取节点位置后需整体写回。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Vector3Instance {
    private readonly handle;
    private constructor();
    /** X 轴分量。 */
    get x(): number;
    /** 设置X 轴分量。 */
    set x(value: number);
    /** Y 轴分量。 */
    get y(): number;
    /** 设置Y 轴分量。 */
    set y(value: number);
    /** Z 轴分量。 */
    get z(): number;
    /** 设置Z 轴分量。 */
    set z(value: number);
    /** 长度。 */
    get length(): number;
    /** 长度的平方。 */
    get lengthSquared(): number;
    /** 归一化后的副本。 */
    get normalized(): Vector3;
    /** 各分量取绝对值后的结果。 */
    get abs(): Vector3;
    /** 各分量均为零的向量。 */
    get ZERO(): Vector3;
    /** 沿 X 轴负方向的单位向量。 */
    get LEFT(): Vector3;
    /** 沿 X 轴正方向的单位向量。 */
    get RIGHT(): Vector3;
    /** 沿 Y 轴正方向的单位向量。 */
    get UP(): Vector3;
    /** 沿 Y 轴负方向的单位向量。 */
    get DOWN(): Vector3;
    /** 沿 Z 轴正方向的单位向量。 */
    get FORWARD(): Vector3;
    /** 沿 Z 轴负方向的单位向量。 */
    get BACK(): Vector3;
    /** 各分量均为一的向量。 */
    get ONE(): Vector3;
    /** 返回向量长度。 */
    Length(): number;
    /** 返回长度的平方，比较距离时可省去开方。 */
    LengthSquared(): number;
    /** 返回与另一个向量的点积。 */
    DotProduct(rhs: Vector3): number;
    /** 返回各分量乘积的绝对值之和。 */
    AbsDotProduct(rhs: Vector3): number;
    /** 返回向量在指定轴上的投影长度。 */
    ProjectOntoAxis(axis: Vector3): number;
    /** 把点投影到给定的平面上。 */
    ProjectOntoPlane(origin: Vector3, normal: Vector3): Vector3;
    /** 将点投影到两点确定的直线上，启用 clamped 可将结果限制在线段内。 */
    ProjectOntoLine(from: Vector3, to: Vector3, ...options: [clamped?: boolean]): Vector3;
    /** 返回到指定点的距离。 */
    DistanceToPoint(point: Vector3): number;
    /** 返回到指定平面的距离。 */
    DistanceToPlane(origin: Vector3, normal: Vector3): number;
    /** 返回与指定轴正交的单位向量。 */
    Orthogonalize(axis: Vector3): Vector3;
    /** 返回与另一个向量的叉积。 */
    CrossProduct(rhs: Vector3): Vector3;
    /** Abs on Vector3. */
    Abs(): Vector3;
    /** 按插值系数 t 在两个值之间做线性插值。 */
    Lerp(rhs: Vector3, t: number): Vector3;
    /** 比较两个值是否相等。 */
    Equals(rhs: Vector3): boolean;
    /** 检查数值或分量中是否存在 NaN。 */
    IsNaN(): boolean;
    /** 返回两个三维向量的夹角，单位为度。 */
    Angle(rhs: Vector3): number;
    /** 返回归一化后的副本，原值保持不变。 */
    Normalized(): Vector3;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 从已有的 Vector3 创建副本。 */
    static new(...args: [vector: Vector3]): Vector3;
    /** 以二维向量提供 X 和 Y 分量，另行指定 Z 分量。 */
    static new(...args: [vector: Vector2, z: number]): Vector3;
    /** 从二维坐标创建三维向量，Z 分量为 0。 */
    static new(...args: [vector: Vector2]): Vector3;
    /** 用 x、y、z 创建 Vector3。 */
    static new(...args: [x: number, y: number, z: number]): Vector3;
    /** 从二维坐标创建三维向量，Z 分量为 0。 */
    static new(...args: [x: number, y: number]): Vector3;
    /** 创建三维零向量。 */
    static new(...args: []): Vector3;
}
/** 三维向量。世界坐标中 Y 轴向上，正 Z 轴向前。读取节点位置后需整体写回。 */
export type Vector3 = Vector3Instance;
/** 从已有的 Vector3 创建副本。 */
export declare function Vector3(...args: [vector: Vector3]): Vector3;
/** 以二维向量提供 X 和 Y 分量，另行指定 Z 分量。 */
export declare function Vector3(...args: [vector: Vector2, z: number]): Vector3;
/** 从二维坐标创建三维向量，Z 分量为 0。 */
export declare function Vector3(...args: [vector: Vector2]): Vector3;
/** 用 x、y、z 创建 Vector3。 */
export declare function Vector3(...args: [x: number, y: number, z: number]): Vector3;
/** 从二维坐标创建三维向量，Z 分量为 0。 */
export declare function Vector3(...args: [x: number, y: number]): Vector3;
/** 创建三维零向量。 */
export declare function Vector3(...args: []): Vector3;
/**
 * 四分量向量，可表示齐次坐标。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Vector4Instance {
    private readonly handle;
    private constructor();
    /** X 轴分量。 */
    get x(): number;
    /** 设置X 轴分量。 */
    set x(value: number);
    /** Y 轴分量。 */
    get y(): number;
    /** 设置Y 轴分量。 */
    set y(value: number);
    /** Z 轴分量。 */
    get z(): number;
    /** 设置Z 轴分量。 */
    set z(value: number);
    /** W 分量。 */
    get w(): number;
    /** 设置W 分量。 */
    set w(value: number);
    /** 各分量取绝对值后的结果。 */
    get abs(): Vector4;
    /** 各分量均为零的向量。 */
    get ZERO(): Vector4;
    /** 各分量均为一的向量。 */
    get ONE(): Vector4;
    /** 返回与另一个向量的点积。 */
    DotProduct(rhs: Vector4): number;
    /** 返回各分量乘积的绝对值之和。 */
    AbsDotProduct(rhs: Vector4): number;
    /** 返回向量在指定轴上的投影长度。 */
    ProjectOntoAxis(axis: Vector3): number;
    /** Abs on Vector4. */
    Abs(): Vector4;
    /** 按插值系数 t 在两个值之间做线性插值。 */
    Lerp(rhs: Vector4, t: number): Vector4;
    /** 比较两个值是否相等。 */
    Equals(rhs: Vector4): boolean;
    /** 检查数值或分量中是否存在 NaN。 */
    IsNaN(): boolean;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 从已有的 Vector4 创建副本。 */
    static new(...args: [vector: Vector4]): Vector4;
    /** 用 vector、w 创建 Vector4。 */
    static new(...args: [vector: Vector3, w: number]): Vector4;
    /** 用 x、y、z、w 创建 Vector4。 */
    static new(...args: [x: number, y: number, z: number, w: number]): Vector4;
    /** 创建使用默认参数的 Vector4。 */
    static new(...args: []): Vector4;
}
/** 四分量向量，可表示齐次坐标。 */
export type Vector4 = Vector4Instance;
/** 从已有的 Vector4 创建副本。 */
export declare function Vector4(...args: [vector: Vector4]): Vector4;
/** 用 vector、w 创建 Vector4。 */
export declare function Vector4(...args: [vector: Vector3, w: number]): Vector4;
/** 用 x、y、z、w 创建 Vector4。 */
export declare function Vector4(...args: [x: number, y: number, z: number, w: number]): Vector4;
/** 创建使用默认参数的 Vector4。 */
export declare function Vector4(...args: []): Vector4;
/**
 * 二维整数向量，常用于像素坐标或尺寸。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class IntVector2Instance {
    private readonly handle;
    private constructor();
    /** X 轴分量。 */
    get x(): number;
    /** 设置X 轴分量。 */
    set x(value: number);
    /** Y 轴分量。 */
    get y(): number;
    /** 设置Y 轴分量。 */
    set y(value: number);
    /** 各分量均为零的向量。 */
    get ZERO(): IntVector2;
    /** 沿 X 轴负方向的单位向量。 */
    get LEFT(): IntVector2;
    /** 沿 X 轴正方向的单位向量。 */
    get RIGHT(): IntVector2;
    /** 沿 Y 轴正方向的单位向量。 */
    get UP(): IntVector2;
    /** 沿 Y 轴负方向的单位向量。 */
    get DOWN(): IntVector2;
    /** 各分量均为一的向量。 */
    get ONE(): IntVector2;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 计算当前值的哈希。 */
    ToHash(): number;
    /** 返回向量长度。 */
    Length(): number;
    /** 用 x、y 创建 IntVector2。 */
    static new(...args: [x: number, y: number]): IntVector2;
    /** 从已有的 IntVector2 创建副本。 */
    static new(...args: [rhs: IntVector2]): IntVector2;
    /** 创建使用默认参数的 IntVector2。 */
    static new(...args: []): IntVector2;
}
/** 二维整数向量，常用于像素坐标或尺寸。 */
export type IntVector2 = IntVector2Instance;
/** 用 x、y 创建 IntVector2。 */
export declare function IntVector2(...args: [x: number, y: number]): IntVector2;
/** 从已有的 IntVector2 创建副本。 */
export declare function IntVector2(...args: [rhs: IntVector2]): IntVector2;
/** 创建使用默认参数的 IntVector2。 */
export declare function IntVector2(...args: []): IntVector2;
/**
 * 三维整数向量，常用于网格坐标。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class IntVector3Instance {
    private readonly handle;
    private constructor();
    /** X 轴分量。 */
    get x(): number;
    /** 设置X 轴分量。 */
    set x(value: number);
    /** Y 轴分量。 */
    get y(): number;
    /** 设置Y 轴分量。 */
    set y(value: number);
    /** Z 轴分量。 */
    get z(): number;
    /** 设置Z 轴分量。 */
    set z(value: number);
    /** 各分量均为零的向量。 */
    get ZERO(): IntVector3;
    /** 沿 X 轴负方向的单位向量。 */
    get LEFT(): IntVector3;
    /** 沿 X 轴正方向的单位向量。 */
    get RIGHT(): IntVector3;
    /** 沿 Y 轴正方向的单位向量。 */
    get UP(): IntVector3;
    /** 沿 Y 轴负方向的单位向量。 */
    get DOWN(): IntVector3;
    /** 沿 Z 轴正方向的单位向量。 */
    get FORWARD(): IntVector3;
    /** 沿 Z 轴负方向的单位向量。 */
    get BACK(): IntVector3;
    /** 各分量均为一的向量。 */
    get ONE(): IntVector3;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 计算当前值的哈希。 */
    ToHash(): number;
    /** 返回向量长度。 */
    Length(): number;
    /** 用 x、y、z 创建 IntVector3。 */
    static new(...args: [x: number, y: number, z: number]): IntVector3;
    /** 从已有的 IntVector3 创建副本。 */
    static new(...args: [rhs: IntVector3]): IntVector3;
    /** 创建使用默认参数的 IntVector3。 */
    static new(...args: []): IntVector3;
}
/** 三维整数向量，常用于网格坐标。 */
export type IntVector3 = IntVector3Instance;
/** 用 x、y、z 创建 IntVector3。 */
export declare function IntVector3(...args: [x: number, y: number, z: number]): IntVector3;
/** 从已有的 IntVector3 创建副本。 */
export declare function IntVector3(...args: [rhs: IntVector3]): IntVector3;
/** 创建使用默认参数的 IntVector3。 */
export declare function IntVector3(...args: []): IntVector3;
/**
 * 包含红、绿、蓝和透明度分量的颜色。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ColorInstance {
    private readonly handle;
    private constructor();
    /** 红色分量。 */
    get r(): number;
    /** 设置红色分量。 */
    set r(value: number);
    /** 绿色分量。 */
    get g(): number;
    /** 设置绿色分量。 */
    set g(value: number);
    /** 蓝色分量。 */
    get b(): number;
    /** 设置蓝色分量。 */
    set b(value: number);
    /** 透明度分量。 */
    get a(): number;
    /** 设置透明度分量。 */
    set a(value: number);
    /** The Color sum RGB. */
    get sumRGB(): number;
    /** The Color average. */
    get average(): number;
    /** The Color luma. */
    get luma(): number;
    /** The Color chroma. */
    get chroma(): number;
    /** The Color hue. */
    get hue(): number;
    /** The Color saturation HSL. */
    get saturationHSL(): number;
    /** The Color saturation HSV. */
    get saturationHSV(): number;
    /** 当前值。 */
    get value(): number;
    /** The Color lightness. */
    get lightness(): number;
    /** The Color maximum RGB. */
    get maxRGB(): number;
    /** The Color minimum RGB. */
    get minRGB(): number;
    /** The Color range. */
    get range(): number;
    /** 各分量取绝对值后的结果。 */
    get abs(): Color;
    /** The Color WHITE. */
    get WHITE(): Color;
    /** The Color GRAY. */
    get GRAY(): Color;
    /** The Color BLACK. */
    get BLACK(): Color;
    /** The Color RED. */
    get RED(): Color;
    /** The Color GREEN. */
    get GREEN(): Color;
    /** The Color BLUE. */
    get BLUE(): Color;
    /** The Color CYAN. */
    get CYAN(): Color;
    /** The Color MAGENTA. */
    get MAGENTA(): Color;
    /** The Color YELLOW. */
    get YELLOW(): Color;
    /** The Color TRANSPARENT BLACK. */
    get TRANSPARENT_BLACK(): Color;
    /** 将当前值转换为无符号整数。 */
    ToUInt(): number;
    /** Convert to HSL. */
    ToHSL(): Vector3;
    /** Convert to HSV. */
    ToHSV(): Vector3;
    /** Initialize from U int. */
    FromUInt(color: number): void;
    /** Initialize from HSL. */
    FromHSL(h: number, s: number, l: number, a: number): void;
    /** Initialize from HSV. */
    FromHSV(h: number, s: number, v: number, a: number): void;
    /** Convert to vector3. */
    ToVector3(): Vector3;
    /** Convert to vector4. */
    ToVector4(): Vector4;
    /** Sum RGB on Color. */
    SumRGB(): number;
    /** Average on Color. */
    Average(): number;
    /** Luma on Color. */
    Luma(): number;
    /** Chroma on Color. */
    Chroma(): number;
    /** Hue on Color. */
    Hue(): number;
    /** Saturation HSL on Color. */
    SaturationHSL(): number;
    /** Saturation HSV on Color. */
    SaturationHSV(): number;
    /** Value on Color. */
    Value(): number;
    /** Lightness on Color. */
    Lightness(): number;
    /** Maximum RGB on Color. */
    MaxRGB(): number;
    /** Minimum RGB on Color. */
    MinRGB(): number;
    /** Range on Color. */
    Range(): number;
    /** Clip on Color using clipAlpha. */
    Clip(...options: [clipAlpha?: boolean]): void;
    /** Invert on Color using invertAlpha. */
    Invert(...options: [invertAlpha?: boolean]): void;
    /** 按插值系数 t 在两个值之间做线性插值。 */
    Lerp(rhs: Color, t: number): Color;
    /** Abs on Color. */
    Abs(): Color;
    /** 比较两个值是否相等。 */
    Equals(rhs: Color): boolean;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 从已有的 Color 创建副本。 */
    static new(...args: [color: Color]): Color;
    /** 用 color、a 创建 Color。 */
    static new(...args: [color: Color, a: number]): Color;
    /** 用 r、g、b 创建 Color。 */
    static new(...args: [r: number, g: number, b: number]): Color;
    /** 用 r、g、b、a 创建 Color。 */
    static new(...args: [r: number, g: number, b: number, a: number]): Color;
    /** 创建使用默认参数的 Color。 */
    static new(...args: []): Color;
}
/** 包含红、绿、蓝和透明度分量的颜色。 */
export type Color = ColorInstance;
/** 从已有的 Color 创建副本。 */
export declare function Color(...args: [color: Color]): Color;
/** 用 color、a 创建 Color。 */
export declare function Color(...args: [color: Color, a: number]): Color;
/** 用 r、g、b 创建 Color。 */
export declare function Color(...args: [r: number, g: number, b: number]): Color;
/** 用 r、g、b、a 创建 Color。 */
export declare function Color(...args: [r: number, g: number, b: number, a: number]): Color;
/** 创建使用默认参数的 Color。 */
export declare function Color(...args: []): Color;
/**
 * 表示三维旋转的四元数。欧拉角以度为单位。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class QuaternionInstance {
    private readonly handle;
    private constructor();
    /** 四元数的实部。 */
    get w(): number;
    /** 四元数的实部。 */
    set w(value: number);
    /** X 轴分量。 */
    get x(): number;
    /** 设置X 轴分量。 */
    set x(value: number);
    /** Y 轴分量。 */
    get y(): number;
    /** 设置Y 轴分量。 */
    set y(value: number);
    /** Z 轴分量。 */
    get z(): number;
    /** 设置Z 轴分量。 */
    set z(value: number);
    /** 长度的平方。 */
    get lengthSquared(): number;
    /** 归一化后的副本。 */
    get normalized(): Quaternion;
    /** The Quaternion conjugate. */
    get conjugate(): Quaternion;
    /** The Quaternion euler angles. */
    get eulerAngles(): Vector3;
    /** The Quaternion yaw angle. */
    get yawAngle(): number;
    /** The Quaternion pitch angle. */
    get pitchAngle(): number;
    /** The Quaternion roll angle. */
    get rollAngle(): number;
    /** The Quaternion axis. */
    get axis(): Vector3;
    /** The Quaternion angle. */
    get angle(): number;
    /** The Quaternion rotation matrix. */
    get rotationMatrix(): Matrix3;
    /** The Quaternion IDENTITY. */
    get IDENTITY(): Quaternion;
    /** Initialize from angle axis. */
    FromAngleAxis(angle: number, axis: Vector3): void;
    /** 根据以度表示的欧拉角设置旋转。 */
    FromEulerAngles(x: number, y: number, z: number): void;
    /** Initialize from rotation to. */
    FromRotationTo(start: Vector3, end_: Vector3): void;
    /** Initialize from axes. */
    FromAxes(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): void;
    /** Initialize from rotation matrix. */
    FromRotationMatrix(matrix: Matrix3): void;
    /** Normalize on Quaternion. */
    Normalize(): void;
    /** 返回归一化后的副本，原值保持不变。 */
    Normalized(): Quaternion;
    /** 返回当前值的逆。 */
    Inverse(): Quaternion;
    /** 返回长度的平方，比较距离时可省去开方。 */
    LengthSquared(): number;
    /** 返回与另一个向量的点积。 */
    DotProduct(rhs: Quaternion): number;
    /** 比较两个值是否相等。 */
    Equals(rhs: Quaternion): boolean;
    /** 检查数值或分量中是否存在 NaN。 */
    IsNaN(): boolean;
    /** Conjugate on Quaternion. */
    Conjugate(): Quaternion;
    /** 将旋转转换为以度表示的欧拉角。 */
    EulerAngles(): Vector3;
    /** Yaw angle on Quaternion. */
    YawAngle(): number;
    /** Pitch angle on Quaternion. */
    PitchAngle(): number;
    /** Roll angle on Quaternion. */
    RollAngle(): number;
    /** Axis on Quaternion. */
    Axis(): Vector3;
    /** 以度为单位返回旋转角。 */
    Angle(): number;
    /** Rotation matrix on Quaternion. */
    RotationMatrix(): Matrix3;
    /** 在两个旋转之间做球面线性插值。 */
    Slerp(rhs: Quaternion, t: number): Quaternion;
    /** 对两个旋转进行线性插值并归一化。 */
    Nlerp(rhs: Quaternion, t: number, shortestPath: boolean): Quaternion;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 从已有的 Quaternion 创建副本。 */
    static new(...args: [quat: Quaternion]): Quaternion;
    /** 用 w、x、y、z 创建 Quaternion。 */
    static new(...args: [w: number, x: number, y: number, z: number]): Quaternion;
    /** 绕指定轴旋转给定角度，角度以度为单位。 */
    static new(...args: [angle: number, axis: Vector3]): Quaternion;
    /** 用 angle 创建 Quaternion。 */
    static new(...args: [angle: number]): Quaternion;
    /** 按 X、Y、Z 欧拉角创建旋转，单位为度，旋转顺序为 Z、X、Y。 */
    static new(...args: [x: number, y: number, z: number]): Quaternion;
    /** 用 start、endValue 创建 Quaternion。 */
    static new(...args: [start: Vector3, endValue: Vector3]): Quaternion;
    /** 用 xAxis、yAxis、zAxis 创建 Quaternion。 */
    static new(...args: [xAxis: Vector3, yAxis: Vector3, zAxis: Vector3]): Quaternion;
    /** 用 matrix 创建 Quaternion。 */
    static new(...args: [matrix: Matrix3]): Quaternion;
    /** 创建表示无旋转的单位四元数。 */
    static new(...args: []): Quaternion;
    /** Initialize from look rotation. */
    FromLookRotation(...args: [direction: Vector3]): boolean;
    /** Initialize from look rotation. */
    FromLookRotation(...args: [direction: Vector3, up: Vector3]): boolean;
}
/** 表示三维旋转的四元数。欧拉角以度为单位。 */
export type Quaternion = QuaternionInstance;
/** 从已有的 Quaternion 创建副本。 */
export declare function Quaternion(...args: [quat: Quaternion]): Quaternion;
/** 用 w、x、y、z 创建 Quaternion。 */
export declare function Quaternion(...args: [w: number, x: number, y: number, z: number]): Quaternion;
/** 绕指定轴旋转给定角度，角度以度为单位。 */
export declare function Quaternion(...args: [angle: number, axis: Vector3]): Quaternion;
/** 用 angle 创建 Quaternion。 */
export declare function Quaternion(...args: [angle: number]): Quaternion;
/** 按 X、Y、Z 欧拉角创建旋转，单位为度，旋转顺序为 Z、X、Y。 */
export declare function Quaternion(...args: [x: number, y: number, z: number]): Quaternion;
/** 用 start、endValue 创建 Quaternion。 */
export declare function Quaternion(...args: [start: Vector3, endValue: Vector3]): Quaternion;
/** 用 xAxis、yAxis、zAxis 创建 Quaternion。 */
export declare function Quaternion(...args: [xAxis: Vector3, yAxis: Vector3, zAxis: Vector3]): Quaternion;
/** 用 matrix 创建 Quaternion。 */
export declare function Quaternion(...args: [matrix: Matrix3]): Quaternion;
/** 创建表示无旋转的单位四元数。 */
export declare function Quaternion(...args: []): Quaternion;
/**
 * Matrix2 math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Matrix2Instance {
    private readonly handle;
    private constructor();
    /** The Matrix2 m00. */
    get m00(): number;
    /** The Matrix2 m01. */
    get m01(): number;
    /** The Matrix2 m10. */
    get m10(): number;
    /** The Matrix2 m11. */
    get m11(): number;
    /** 各分量均为零的向量。 */
    get ZERO(): Matrix2;
    /** The Matrix2 IDENTITY. */
    get IDENTITY(): Matrix2;
    /** 设置当前对象的缩放系数。 */
    SetScale(scale: Vector2): void;
    /** Scale on Matrix2. */
    Scale(): Vector2;
    /** 返回转置后的矩阵。 */
    Transpose(): Matrix2;
    /** 返回按指定分量缩放后的副本。 */
    Scaled(scale: Vector2): Matrix2;
    /** 比较两个值是否相等。 */
    Equals(rhs: Matrix2): boolean;
    /** 返回当前值的逆。 */
    Inverse(): Matrix2;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 从已有的 Matrix2 创建副本。 */
    static new(...args: [matrix: Matrix2]): Matrix2;
    /** 用 v00、v01、v02、v10、v11、v12、v20、v21、v22 创建 Matrix2。 */
    static new(...args: [
        v00: number,
        v01: number,
        v02: number,
        v10: number,
        v11: number,
        v12: number,
        v20: number,
        v21: number,
        v22: number
    ]): Matrix2;
    /** 创建使用默认参数的 Matrix2。 */
    static new(...args: []): Matrix2;
    /** Set Matrix2 scale by scale. */
    SetScaleByScale(scale: number): void;
}
/** 以 Matrix2Instance 访问 Matrix2 的属性和实例方法。 */
export type Matrix2 = Matrix2Instance;
/** 从已有的 Matrix2 创建副本。 */
export declare function Matrix2(...args: [matrix: Matrix2]): Matrix2;
/** 用 v00、v01、v02、v10、v11、v12、v20、v21、v22 创建 Matrix2。 */
export declare function Matrix2(...args: [
    v00: number,
    v01: number,
    v02: number,
    v10: number,
    v11: number,
    v12: number,
    v20: number,
    v21: number,
    v22: number
]): Matrix2;
/** 创建使用默认参数的 Matrix2。 */
export declare function Matrix2(...args: []): Matrix2;
/**
 * Matrix3 math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Matrix3Instance {
    private readonly handle;
    private constructor();
    /** The Matrix3 m00. */
    get m00(): number;
    /** The Matrix3 m01. */
    get m01(): number;
    /** The Matrix3 m02. */
    get m02(): number;
    /** The Matrix3 m10. */
    get m10(): number;
    /** The Matrix3 m11. */
    get m11(): number;
    /** The Matrix3 m12. */
    get m12(): number;
    /** The Matrix3 m20. */
    get m20(): number;
    /** The Matrix3 m21. */
    get m21(): number;
    /** The Matrix3 m22. */
    get m22(): number;
    /** 缩放系数。 */
    get scale(): Vector3;
    /** 设置缩放系数。 */
    set scale(value: Vector3);
    /** The Matrix3 transpose. */
    get transpose(): Matrix3;
    /** The Matrix3 inverse. */
    get inverse(): Matrix3;
    /** 各分量均为零的向量。 */
    get ZERO(): Matrix3;
    /** The Matrix3 IDENTITY. */
    get IDENTITY(): Matrix3;
    /** 设置当前对象的缩放系数。 */
    SetScale(scale: Vector3): void;
    /** Scale on Matrix3. */
    Scale(): Vector3;
    /** 返回转置后的矩阵。 */
    Transpose(): Matrix3;
    /** 返回按指定分量缩放后的副本。 */
    Scaled(scale: Vector3): Matrix3;
    /** 比较两个值是否相等。 */
    Equals(rhs: Matrix3): boolean;
    /** 返回当前值的逆。 */
    Inverse(): Matrix3;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 从已有的 Matrix3 创建副本。 */
    static new(...args: [matrix: Matrix3]): Matrix3;
    /** 用 v00、v01、v02、v10、v11、v12、v20、v21、v22 创建 Matrix3。 */
    static new(...args: [
        v00: number,
        v01: number,
        v02: number,
        v10: number,
        v11: number,
        v12: number,
        v20: number,
        v21: number,
        v22: number
    ]): Matrix3;
    /** 创建使用默认参数的 Matrix3。 */
    static new(...args: []): Matrix3;
    /** Set Matrix3 scale by scale. */
    SetScaleByScale(scale: number): void;
}
/** 以 Matrix3Instance 访问 Matrix3 的属性和实例方法。 */
export type Matrix3 = Matrix3Instance;
/** 从已有的 Matrix3 创建副本。 */
export declare function Matrix3(...args: [matrix: Matrix3]): Matrix3;
/** 用 v00、v01、v02、v10、v11、v12、v20、v21、v22 创建 Matrix3。 */
export declare function Matrix3(...args: [
    v00: number,
    v01: number,
    v02: number,
    v10: number,
    v11: number,
    v12: number,
    v20: number,
    v21: number,
    v22: number
]): Matrix3;
/** 创建使用默认参数的 Matrix3。 */
export declare function Matrix3(...args: []): Matrix3;
/**
 * Matrix3x4 math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Matrix3x4Instance {
    private readonly handle;
    private constructor();
    /** The Matrix3x4 m00. */
    get m00(): number;
    /** The Matrix3x4 m01. */
    get m01(): number;
    /** The Matrix3x4 m02. */
    get m02(): number;
    /** The Matrix3x4 m03. */
    get m03(): number;
    /** The Matrix3x4 m10. */
    get m10(): number;
    /** The Matrix3x4 m11. */
    get m11(): number;
    /** The Matrix3x4 m12. */
    get m12(): number;
    /** The Matrix3x4 m13. */
    get m13(): number;
    /** The Matrix3x4 m20. */
    get m20(): number;
    /** The Matrix3x4 m21. */
    get m21(): number;
    /** The Matrix3x4 m22. */
    get m22(): number;
    /** The Matrix3x4 m23. */
    get m23(): number;
    /** The Matrix3x4 rotation matrix. */
    get rotationMatrix(): Matrix3;
    /** The Matrix3x4 translation. */
    get translation(): Vector3;
    /** Set the Matrix3x4 translation. */
    set translation(value: Vector3);
    /** 相对父级的旋转。 */
    get rotation(): Quaternion;
    /** 缩放系数。 */
    get scale(): Vector3;
    /** 设置缩放系数。 */
    set scale(value: Vector3);
    /** 各分量均为零的向量。 */
    get ZERO(): Matrix3x4;
    /** The Matrix3x4 IDENTITY. */
    get IDENTITY(): Matrix3x4;
    /** Set Matrix3x4 translation. */
    SetTranslation(translation: Vector3): void;
    /** 设置当前对象的旋转。 */
    SetRotation(rotation: Matrix3): void;
    /** 设置当前对象的缩放系数。 */
    SetScale(scale: Vector3): void;
    /** Convert to matrix3. */
    ToMatrix3(): Matrix3;
    /** Convert to matrix4. */
    ToMatrix4(): Matrix4;
    /** Rotation matrix on Matrix3x4. */
    RotationMatrix(): Matrix3;
    /** Translation on Matrix3x4. */
    Translation(): Vector3;
    /** Rotation on Matrix3x4. */
    Rotation(): Quaternion;
    /** Scale on Matrix3x4. */
    Scale(): Vector3;
    /** 比较两个值是否相等。 */
    Equals(rhs: Matrix3x4): boolean;
    /** 将变换矩阵分解为平移、旋转和缩放。 */
    Decompose(translation: Vector3, rotation: Quaternion, scale: Vector3): void;
    /** 返回当前值的逆。 */
    Inverse(): Matrix3x4;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 从已有的 Matrix3x4 创建副本。 */
    static new(...args: [matrix: Matrix3x4]): Matrix3x4;
    /** 用 matrix 创建 Matrix3x4。 */
    static new(...args: [matrix: Matrix3]): Matrix3x4;
    /** 用 matrix 创建 Matrix3x4。 */
    static new(...args: [matrix: Matrix4]): Matrix3x4;
    /** 用 v00、v01、v02、v03、v10、v11、v12、v13、v20、v21、v22、v23 创建 Matrix3x4。 */
    static new(...args: [
        v00: number,
        v01: number,
        v02: number,
        v03: number,
        v10: number,
        v11: number,
        v12: number,
        v13: number,
        v20: number,
        v21: number,
        v22: number,
        v23: number
    ]): Matrix3x4;
    /** 用 translation、rotation、scale 创建 Matrix3x4。 */
    static new(...args: [translation: Vector3, rotation: Quaternion, scale: number]): Matrix3x4;
    /** 用 translation、rotation、scale 创建 Matrix3x4。 */
    static new(...args: [translation: Vector3, rotation: Quaternion, scale: Vector3]): Matrix3x4;
    /** 创建使用默认参数的 Matrix3x4。 */
    static new(...args: []): Matrix3x4;
    /** Set Matrix3x4 scale by scale. */
    SetScaleByScale(scale: number): void;
}
/** 以 Matrix3x4Instance 访问 Matrix3x4 的属性和实例方法。 */
export type Matrix3x4 = Matrix3x4Instance;
/** 从已有的 Matrix3x4 创建副本。 */
export declare function Matrix3x4(...args: [matrix: Matrix3x4]): Matrix3x4;
/** 用 matrix 创建 Matrix3x4。 */
export declare function Matrix3x4(...args: [matrix: Matrix3]): Matrix3x4;
/** 用 matrix 创建 Matrix3x4。 */
export declare function Matrix3x4(...args: [matrix: Matrix4]): Matrix3x4;
/** 用 v00、v01、v02、v03、v10、v11、v12、v13、v20、v21、v22、v23 创建 Matrix3x4。 */
export declare function Matrix3x4(...args: [
    v00: number,
    v01: number,
    v02: number,
    v03: number,
    v10: number,
    v11: number,
    v12: number,
    v13: number,
    v20: number,
    v21: number,
    v22: number,
    v23: number
]): Matrix3x4;
/** 用 translation、rotation、scale 创建 Matrix3x4。 */
export declare function Matrix3x4(...args: [translation: Vector3, rotation: Quaternion, scale: number]): Matrix3x4;
/** 用 translation、rotation、scale 创建 Matrix3x4。 */
export declare function Matrix3x4(...args: [translation: Vector3, rotation: Quaternion, scale: Vector3]): Matrix3x4;
/** 创建使用默认参数的 Matrix3x4。 */
export declare function Matrix3x4(...args: []): Matrix3x4;
/**
 * Matrix4 math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Matrix4Instance {
    private readonly handle;
    private constructor();
    /** The Matrix4 m00. */
    get m00(): number;
    /** The Matrix4 m01. */
    get m01(): number;
    /** The Matrix4 m02. */
    get m02(): number;
    /** The Matrix4 m03. */
    get m03(): number;
    /** The Matrix4 m10. */
    get m10(): number;
    /** The Matrix4 m11. */
    get m11(): number;
    /** The Matrix4 m12. */
    get m12(): number;
    /** The Matrix4 m13. */
    get m13(): number;
    /** The Matrix4 m20. */
    get m20(): number;
    /** The Matrix4 m21. */
    get m21(): number;
    /** The Matrix4 m22. */
    get m22(): number;
    /** The Matrix4 m23. */
    get m23(): number;
    /** The Matrix4 m30. */
    get m30(): number;
    /** The Matrix4 m31. */
    get m31(): number;
    /** The Matrix4 m32. */
    get m32(): number;
    /** The Matrix4 m33. */
    get m33(): number;
    /** The Matrix4 rotation matrix. */
    get rotationMatrix(): Matrix3;
    /** The Matrix4 translation. */
    get translation(): Vector3;
    /** Set the Matrix4 translation. */
    set translation(value: Vector3);
    /** 相对父级的旋转。 */
    get rotation(): Quaternion;
    /** 缩放系数。 */
    get scale(): Vector3;
    /** 设置缩放系数。 */
    set scale(value: Vector3);
    /** The Matrix4 transpose. */
    get transpose(): Matrix4;
    /** The Matrix4 inverse. */
    get inverse(): Matrix4;
    /** 各分量均为零的向量。 */
    get ZERO(): Matrix4;
    /** The Matrix4 IDENTITY. */
    get IDENTITY(): Matrix4;
    /** Set Matrix4 translation. */
    SetTranslation(translation: Vector3): void;
    /** 设置当前对象的旋转。 */
    SetRotation(rotation: Matrix3): void;
    /** 设置当前对象的缩放系数。 */
    SetScale(scale: Vector3): void;
    /** Convert to matrix3. */
    ToMatrix3(): Matrix3;
    /** Rotation matrix on Matrix4. */
    RotationMatrix(): Matrix3;
    /** Translation on Matrix4. */
    Translation(): Vector3;
    /** Rotation on Matrix4. */
    Rotation(): Quaternion;
    /** Scale on Matrix4. */
    Scale(): Vector3;
    /** 返回转置后的矩阵。 */
    Transpose(): Matrix4;
    /** 比较两个值是否相等。 */
    Equals(rhs: Matrix4): boolean;
    /** 将变换矩阵分解为平移、旋转和缩放。 */
    Decompose(translation: Vector3, rotation: Quaternion, scale: Vector3): void;
    /** 返回当前值的逆。 */
    Inverse(): Matrix4;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 从已有的 Matrix4 创建副本。 */
    static new(...args: [matrix: Matrix4]): Matrix4;
    /** 用 matrix 创建 Matrix4。 */
    static new(...args: [matrix: Matrix3]): Matrix4;
    /** 用 v00、v01、v02、v03、v10、v11、v12、v13、v20、v21、v22、v23、v30、v31、v32、v33 创建 Matrix4。 */
    static new(...args: [
        v00: number,
        v01: number,
        v02: number,
        v03: number,
        v10: number,
        v11: number,
        v12: number,
        v13: number,
        v20: number,
        v21: number,
        v22: number,
        v23: number,
        v30: number,
        v31: number,
        v32: number,
        v33: number
    ]): Matrix4;
    /** 创建使用默认参数的 Matrix4。 */
    static new(...args: []): Matrix4;
    /** Set Matrix4 scale by scale. */
    SetScaleByScale(scale: number): void;
}
/** 以 Matrix4Instance 访问 Matrix4 的属性和实例方法。 */
export type Matrix4 = Matrix4Instance;
/** 从已有的 Matrix4 创建副本。 */
export declare function Matrix4(...args: [matrix: Matrix4]): Matrix4;
/** 用 matrix 创建 Matrix4。 */
export declare function Matrix4(...args: [matrix: Matrix3]): Matrix4;
/** 用 v00、v01、v02、v03、v10、v11、v12、v13、v20、v21、v22、v23、v30、v31、v32、v33 创建 Matrix4。 */
export declare function Matrix4(...args: [
    v00: number,
    v01: number,
    v02: number,
    v03: number,
    v10: number,
    v11: number,
    v12: number,
    v13: number,
    v20: number,
    v21: number,
    v22: number,
    v23: number,
    v30: number,
    v31: number,
    v32: number,
    v33: number
]): Matrix4;
/** 创建使用默认参数的 Matrix4。 */
export declare function Matrix4(...args: []): Matrix4;
/**
 * 以最小和最大坐标表示的二维矩形。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RectInstance {
    private readonly handle;
    private constructor();
    /** The Rect min. */
    get min(): Vector2;
    /** The Rect max. */
    get max(): Vector2;
    /** The Rect FULL. */
    get FULL(): Rect;
    /** The Rect POSITIVE. */
    get POSITIVE(): Rect;
    /** 各分量均为零的向量。 */
    get ZERO(): Rect;
    /** The Rect center. */
    get center(): Vector2;
    /** 尺寸或大小。 */
    get size(): Vector2;
    /** The Rect half size. */
    get halfSize(): Vector2;
    /** Define on Rect using rect. */
    Define(rect: Rect): void;
    /** 扩展当前边界，使其包含给定对象。 */
    Merge(point: Vector2): void;
    /** 清空当前内容。 */
    Clear(): void;
    /** Clip on Rect using rect. */
    Clip(rect: Rect): void;
    /** Defined on Rect. */
    Defined(): boolean;
    /** Center on Rect. */
    Center(): Vector2;
    /** Size on Rect. */
    Size(): Vector2;
    /** Half size on Rect. */
    HalfSize(): Vector2;
    /** 比较两个值是否相等。 */
    Equals(rhs: Rect): boolean;
    /** 判断几何对象相对于 Rect 的空间关系，返回相交分类。 */
    IsInside(point: Vector2): number;
    /** Convert to vector4. */
    ToVector4(): Vector4;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 从已有的 Rect 创建副本。 */
    static new(...args: [rect: Rect]): Rect;
    /** 用 min、max 创建 Rect。 */
    static new(...args: [min: Vector2, max: Vector2]): Rect;
    /** 用 left、top、right、bottom 创建 Rect。 */
    static new(...args: [left: number, top: number, right: number, bottom: number]): Rect;
    /** 用 vector 创建 Rect。 */
    static new(...args: [vector: Vector4]): Rect;
    /** 创建使用默认参数的 Rect。 */
    static new(...args: []): Rect;
    /** Define Rect by vector2 and vector2. */
    DefineByVector2AndVector2(min: Vector2, max: Vector2): void;
    /** Define Rect by vector2. */
    DefineByVector2(point: Vector2): void;
    /** Merge Rect by rect. */
    MergeByRect(rect: Rect): void;
    /** 判断几何对象相对于 Rect 的空间关系，返回相交分类。 */
    IsInsideByRect(rect: Rect): number;
}
/** 以最小和最大坐标表示的二维矩形。 */
export type Rect = RectInstance;
/** 从已有的 Rect 创建副本。 */
export declare function Rect(...args: [rect: Rect]): Rect;
/** 用 min、max 创建 Rect。 */
export declare function Rect(...args: [min: Vector2, max: Vector2]): Rect;
/** 用 left、top、right、bottom 创建 Rect。 */
export declare function Rect(...args: [left: number, top: number, right: number, bottom: number]): Rect;
/** 用 vector 创建 Rect。 */
export declare function Rect(...args: [vector: Vector4]): Rect;
/** 创建使用默认参数的 Rect。 */
export declare function Rect(...args: []): Rect;
/**
 * 以左、上、右、下四个整数边界表示的矩形。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class IntRectInstance {
    private readonly handle;
    private constructor();
    /** 左边界。 */
    get left(): number;
    /** 设置左边界。 */
    set left(value: number);
    /** 上边界。 */
    get top(): number;
    /** 设置上边界。 */
    set top(value: number);
    /** 右边界。 */
    get right(): number;
    /** 设置右边界。 */
    set right(value: number);
    /** 下边界。 */
    get bottom(): number;
    /** 设置下边界。 */
    set bottom(value: number);
    /** 各分量均为零的向量。 */
    get ZERO(): IntRect;
    /** 尺寸或大小。 */
    get size(): IntVector2;
    /** 宽度。 */
    get width(): number;
    /** 高度。 */
    get height(): number;
    /** Size on IntRect. */
    Size(): IntVector2;
    /** Width on IntRect. */
    Width(): number;
    /** Height on IntRect. */
    Height(): number;
    /** 判断几何对象相对于 IntRect 的空间关系，返回相交分类。 */
    IsInside(point: IntVector2): number;
    /** Clip on IntRect using rect. */
    Clip(rect: IntRect): void;
    /** 扩展当前边界，使其包含给定对象。 */
    Merge(rect: IntRect): void;
    /** 用 left、top、right、bottom 创建 IntRect。 */
    static new(left: number, top: number, right: number, bottom: number): IntRect;
    /** 用 min、max 创建 IntRect。 */
    static new(min: IntVector2, max: IntVector2): IntRect;
    /** 创建使用默认参数的 IntRect。 */
    static new(): IntRect;
}
/** 以左、上、右、下四个整数边界表示的矩形。 */
export type IntRect = IntRectInstance;
/** 用 left、top、right、bottom 创建 IntRect。 */
export declare function IntRect(left: number, top: number, right: number, bottom: number): IntRect;
/** 用 min、max 创建 IntRect。 */
export declare function IntRect(min: IntVector2, max: IntVector2): IntRect;
/** 创建使用默认参数的 IntRect。 */
export declare function IntRect(): IntRect;
/**
 * 与坐标轴对齐的三维包围盒。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BoundingBoxInstance {
    private readonly handle;
    private constructor();
    /** The BoundingBox min. */
    get min(): Vector3;
    /** The BoundingBox max. */
    get max(): Vector3;
    /** The BoundingBox center. */
    get center(): Vector3;
    /** 尺寸或大小。 */
    get size(): Vector3;
    /** The BoundingBox half size. */
    get halfSize(): Vector3;
    /** Define on BoundingBox using box. */
    Define(box: BoundingBox): void;
    /** 扩展当前边界，使其包含给定对象。 */
    Merge(point: Vector3): void;
    /** Clip on BoundingBox using box. */
    Clip(box: BoundingBox): void;
    /** 将给定的变换应用到当前对象。 */
    Transform(transform: Matrix3): void;
    /** 清空当前内容。 */
    Clear(): void;
    /** Defined on BoundingBox. */
    Defined(): boolean;
    /** Center on BoundingBox. */
    Center(): Vector3;
    /** Size on BoundingBox. */
    Size(): Vector3;
    /** Half size on BoundingBox. */
    HalfSize(): Vector3;
    /** 返回应用指定变换后的副本。 */
    Transformed(transform: Matrix3): BoundingBox;
    /** Projected on BoundingBox using projection. */
    Projected(projection: Matrix4): Rect;
    /** 返回到指定点的距离。 */
    DistanceToPoint(point: Vector3): number;
    /** 判断几何对象相对于 BoundingBox 的空间关系，返回相交分类。 */
    IsInside(point: Vector3): number;
    /** 判断几何对象相对于 BoundingBox 的空间关系，返回相交分类。 */
    IsInsideFast(box: BoundingBox): number;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 从已有的 BoundingBox 创建副本。 */
    static new(...args: [box: BoundingBox]): BoundingBox;
    /** 用 rect 创建 BoundingBox。 */
    static new(...args: [rect: Rect]): BoundingBox;
    /** 用 min、max 创建 BoundingBox。 */
    static new(...args: [min: Vector3, max: Vector3]): BoundingBox;
    /** 用 min、max 创建 BoundingBox。 */
    static new(...args: [min: number, max: number]): BoundingBox;
    /** 用 frustum 创建 BoundingBox。 */
    static new(...args: [frustum: Frustum]): BoundingBox;
    /** 用 poly 创建 BoundingBox。 */
    static new(...args: [poly: Polyhedron]): BoundingBox;
    /** 用 sphere 创建 BoundingBox。 */
    static new(...args: [sphere: Sphere]): BoundingBox;
    /** 创建使用默认参数的 BoundingBox。 */
    static new(...args: []): BoundingBox;
    /** Define BoundingBox by rect. */
    DefineByRect(rect: Rect): void;
    /** Define BoundingBox by vector3 and vector3. */
    DefineByVector3AndVector3(min: Vector3, max: Vector3): void;
    /** Define BoundingBox by minimum and max. */
    DefineByMinAndMax(min: number, max: number): void;
    /** Define BoundingBox by vector3. */
    DefineByVector3(point: Vector3): void;
    /** Define BoundingBox by frustum. */
    DefineByFrustum(frustum: Frustum): void;
    /** Define BoundingBox by polyhedron. */
    DefineByPolyhedron(poly: Polyhedron): void;
    /** Define BoundingBox by sphere. */
    DefineBySphere(sphere: Sphere): void;
    /** Merge BoundingBox by bounding box. */
    MergeByBoundingBox(box: BoundingBox): void;
    /** Merge BoundingBox by frustum. */
    MergeByFrustum(frustum: Frustum): void;
    /** Merge BoundingBox by polyhedron. */
    MergeByPolyhedron(poly: Polyhedron): void;
    /** Merge BoundingBox by sphere. */
    MergeBySphere(sphere: Sphere): void;
    /** Transform BoundingBox by matrix3x4. */
    TransformByMatrix3x4(transform: Matrix3x4): void;
    /** 判断几何对象相对于 BoundingBox 的空间关系，返回相交分类。 */
    IsInsideByBoundingBox(box: BoundingBox): number;
    /** 判断几何对象相对于 BoundingBox 的空间关系，返回相交分类。 */
    IsInsideBySphere(sphere: Sphere): number;
    /** Transformed by matrix3x4 on BoundingBox using transform. */
    TransformedByMatrix3x4(transform: Matrix3x4): BoundingBox;
    /** 判断几何对象相对于 BoundingBox 的空间关系，返回相交分类。 */
    IsInsideFastBySphere(sphere: Sphere): number;
}
/** 与坐标轴对齐的三维包围盒。 */
export type BoundingBox = BoundingBoxInstance;
/** 从已有的 BoundingBox 创建副本。 */
export declare function BoundingBox(...args: [box: BoundingBox]): BoundingBox;
/** 用 rect 创建 BoundingBox。 */
export declare function BoundingBox(...args: [rect: Rect]): BoundingBox;
/** 用 min、max 创建 BoundingBox。 */
export declare function BoundingBox(...args: [min: Vector3, max: Vector3]): BoundingBox;
/** 用 min、max 创建 BoundingBox。 */
export declare function BoundingBox(...args: [min: number, max: number]): BoundingBox;
/** 用 frustum 创建 BoundingBox。 */
export declare function BoundingBox(...args: [frustum: Frustum]): BoundingBox;
/** 用 poly 创建 BoundingBox。 */
export declare function BoundingBox(...args: [poly: Polyhedron]): BoundingBox;
/** 用 sphere 创建 BoundingBox。 */
export declare function BoundingBox(...args: [sphere: Sphere]): BoundingBox;
/** 创建使用默认参数的 BoundingBox。 */
export declare function BoundingBox(...args: []): BoundingBox;
/**
 * 由起点和方向确定的三维射线。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RayInstance {
    private readonly handle;
    private constructor();
    /** The Ray origin. */
    get origin(): Vector3;
    /** 朝向向量。 */
    get direction(): Vector3;
    /** Define on Ray using origin, direction. */
    Define(origin: Vector3, direction: Vector3): void;
    /** 计算指定点的投影。 */
    Project(point: Vector3): Vector3;
    /** 计算到给定几何对象的距离。 */
    Distance(point: Vector3): number;
    /** 计算与另一条射线最近的点。 */
    ClosestPoint(ray: Ray): Vector3;
    /** 返回射线与指定几何对象首次相交的距离。 */
    HitDistance(plane: Plane): number;
    /** 返回应用指定变换后的副本。 */
    Transformed(transform: Matrix3x4): Ray;
    /** 用 origin、direction 创建 Ray。 */
    static new(...args: [origin: Vector3, direction: Vector3]): Ray;
    /** 从已有的 Ray 创建副本。 */
    static new(...args: [ray: Ray]): Ray;
    /** 创建使用默认参数的 Ray。 */
    static new(...args: []): Ray;
    /** 返回射线与指定几何对象首次相交的距离。 */
    HitDistanceByBoundingBox(box: BoundingBox): number;
    /** 返回射线与指定几何对象首次相交的距离。 */
    HitDistanceByFrustum(frustum: Frustum, ...options: [solidInside?: boolean]): number;
    /** 返回射线与指定几何对象首次相交的距离。 */
    HitDistanceBySphere(sphere: Sphere): number;
    /** 返回射线与指定几何对象首次相交的距离。 */
    HitDistanceByVector3(v0: Vector3, v1: Vector3, v2: Vector3): number;
}
/** 由起点和方向确定的三维射线。 */
export type Ray = RayInstance;
/** 用 origin、direction 创建 Ray。 */
export declare function Ray(...args: [origin: Vector3, direction: Vector3]): Ray;
/** 从已有的 Ray 创建副本。 */
export declare function Ray(...args: [ray: Ray]): Ray;
/** 创建使用默认参数的 Ray。 */
export declare function Ray(...args: []): Ray;
/**
 * Plane math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PlaneInstance {
    private readonly handle;
    private constructor();
    /** The Plane normal. */
    get normal(): Vector3;
    /** The Plane abs normal. */
    get absNormal(): Vector3;
    /** The Plane d. */
    get d(): number;
    /** The Plane reflection matrix. */
    get reflectionMatrix(): Matrix3x4;
    /** 沿 Y 轴正方向的单位向量。 */
    get UP(): Plane;
    /** Define on Plane using v0, v1, v2. */
    Define(v0: Vector3, v1: Vector3, v2: Vector3): void;
    /** 将给定的变换应用到当前对象。 */
    Transform(transform: Matrix3): void;
    /** 计算指定点的投影。 */
    Project(point: Vector3): Vector3;
    /** 计算到给定几何对象的距离。 */
    Distance(point: Vector3): number;
    /** 相对于当前平面反射指定向量。 */
    Reflect(direction: Vector3): Vector3;
    /** Reflection matrix on Plane. */
    ReflectionMatrix(): Matrix3x4;
    /** 返回应用指定变换后的副本。 */
    Transformed(transform: Matrix3): Plane;
    /** Convert to vector4. */
    ToVector4(): Vector4;
    /** 从已有的 Plane 创建副本。 */
    static new(...args: [plane: Plane]): Plane;
    /** 用 v0、v1、v2 创建 Plane。 */
    static new(...args: [v0: Vector3, v1: Vector3, v2: Vector3]): Plane;
    /** 用 normal、point 创建 Plane。 */
    static new(...args: [normal: Vector3, point: Vector3]): Plane;
    /** 用 plane 创建 Plane。 */
    static new(...args: [plane: Vector4]): Plane;
    /** 创建使用默认参数的 Plane。 */
    static new(...args: []): Plane;
    /** Define Plane by vector3 and vector3. */
    DefineByVector3AndVector3(normal: Vector3, point: Vector3): void;
    /** Define Plane by vector4. */
    DefineByVector4(plane: Vector4): void;
    /** Transform Plane by matrix3x4. */
    TransformByMatrix3x4(transform: Matrix3x4): void;
    /** Transform Plane by matrix4. */
    TransformByMatrix4(transform: Matrix4): void;
    /** Transformed by matrix3x4 on Plane using transform. */
    TransformedByMatrix3x4(transform: Matrix3x4): Plane;
    /** Transformed by matrix4 on Plane using transform. */
    TransformedByMatrix4(transform: Matrix4): Plane;
}
/** 以 PlaneInstance 访问 Plane 的属性和实例方法。 */
export type Plane = PlaneInstance;
/** 从已有的 Plane 创建副本。 */
export declare function Plane(...args: [plane: Plane]): Plane;
/** 用 v0、v1、v2 创建 Plane。 */
export declare function Plane(...args: [v0: Vector3, v1: Vector3, v2: Vector3]): Plane;
/** 用 normal、point 创建 Plane。 */
export declare function Plane(...args: [normal: Vector3, point: Vector3]): Plane;
/** 用 plane 创建 Plane。 */
export declare function Plane(...args: [plane: Vector4]): Plane;
/** 创建使用默认参数的 Plane。 */
export declare function Plane(...args: []): Plane;
/**
 * Frustum math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FrustumInstance {
    private readonly handle;
    private constructor();
    /** Define on Frustum using projection. */
    Define(projection: Matrix4): void;
    /** Define Frustum split. */
    DefineSplit(projection: Matrix4, near: number, far: number): void;
    /** 将给定的变换应用到当前对象。 */
    Transform(transform: Matrix3): void;
    /** 判断几何对象相对于 Frustum 的空间关系，返回相交分类。 */
    IsInside(point: Vector3): number;
    /** 判断几何对象相对于 Frustum 的空间关系，返回相交分类。 */
    IsInsideFast(sphere: Sphere): number;
    /** 计算到给定几何对象的距离。 */
    Distance(point: Vector3): number;
    /** 返回应用指定变换后的副本。 */
    Transformed(transform: Matrix3): Frustum;
    /** Projected on Frustum using transform. */
    Projected(transform: Matrix4): Rect;
    /** Update Frustum planes. */
    UpdatePlanes(): void;
    /** 从已有的 Frustum 创建副本。 */
    static new(...args: [frustum: Frustum]): Frustum;
    /** 创建使用默认参数的 Frustum。 */
    static new(...args: []): Frustum;
    /** Transform Frustum by matrix3x4. */
    TransformByMatrix3x4(transform: Matrix3x4): void;
    /** 判断几何对象相对于 Frustum 的空间关系，返回相交分类。 */
    IsInsideBySphere(sphere: Sphere): number;
    /** 判断几何对象相对于 Frustum 的空间关系，返回相交分类。 */
    IsInsideByBoundingBox(box: BoundingBox): number;
    /** Define Frustum by fov. */
    DefineByFov(...args: [fov: number, aspectRatio: number, zoom: number, nearZ: number, farZ: number]): void;
    /** Define Frustum by fov. */
    DefineByFov(...args: [
        fov: number,
        aspectRatio: number,
        zoom: number,
        nearZ: number,
        farZ: number,
        transform: Matrix3x4
    ]): void;
    /** Define Frustum by vector3. */
    DefineByVector3(...args: [near: Vector3, far: Vector3]): void;
    /** Define Frustum by vector3. */
    DefineByVector3(...args: [near: Vector3, far: Vector3, transform: Matrix3x4]): void;
    /** Define Frustum by bounding box. */
    DefineByBoundingBox(...args: [box: BoundingBox]): void;
    /** Define Frustum by bounding box. */
    DefineByBoundingBox(...args: [box: BoundingBox, transform: Matrix3x4]): void;
    /** Define Frustum ortho. */
    DefineOrtho(...args: [orthoSize: number, aspectRatio: number, zoom: number, nearZ: number, farZ: number]): void;
    /** Define Frustum ortho. */
    DefineOrtho(...args: [
        orthoSize: number,
        aspectRatio: number,
        zoom: number,
        nearZ: number,
        farZ: number,
        transform: Matrix3x4
    ]): void;
    /** 判断几何对象相对于 Frustum 的空间关系，返回相交分类。 */
    IsInsideFastByBoundingBox(box: BoundingBox): number;
    /** Transformed by matrix3x4 on Frustum using transform. */
    TransformedByMatrix3x4(transform: Matrix3x4): Frustum;
}
/** 以 FrustumInstance 访问 Frustum 的属性和实例方法。 */
export type Frustum = FrustumInstance;
/** 从已有的 Frustum 创建副本。 */
export declare function Frustum(...args: [frustum: Frustum]): Frustum;
/** 创建使用默认参数的 Frustum。 */
export declare function Frustum(...args: []): Frustum;
/**
 * Sphere math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SphereInstance {
    private readonly handle;
    private constructor();
    /** The Sphere center. */
    get center(): Vector3;
    /** 半径。 */
    get radius(): number;
    /** Define on Sphere using sphere. */
    Define(sphere: Sphere): void;
    /** 扩展当前边界，使其包含给定对象。 */
    Merge(point: Vector3): void;
    /** 清空当前内容。 */
    Clear(): void;
    /** Defined on Sphere. */
    Defined(): boolean;
    /** 判断几何对象相对于 Sphere 的空间关系，返回相交分类。 */
    IsInside(point: Vector3): number;
    /** 判断几何对象相对于 Sphere 的空间关系，返回相交分类。 */
    IsInsideFast(sphere: Sphere): number;
    /** 计算到给定几何对象的距离。 */
    Distance(point: Vector3): number;
    /** Return Sphere local point. */
    GetLocalPoint(theta: number, phi: number): Vector3;
    /** Return Sphere point. */
    GetPoint(theta: number, phi: number): Vector3;
    /** 从已有的 Sphere 创建副本。 */
    static new(...args: [sphere: Sphere]): Sphere;
    /** 用 center、radius 创建 Sphere。 */
    static new(...args: [center: Vector3, radius: number]): Sphere;
    /** 用 box 创建 Sphere。 */
    static new(...args: [box: BoundingBox]): Sphere;
    /** 用 frustum 创建 Sphere。 */
    static new(...args: [frustum: Frustum]): Sphere;
    /** 用 poly 创建 Sphere。 */
    static new(...args: [poly: Polyhedron]): Sphere;
    /** 创建使用默认参数的 Sphere。 */
    static new(...args: []): Sphere;
    /** Define Sphere by vector3 and radius. */
    DefineByVector3AndRadius(center: Vector3, radius: number): void;
    /** Define Sphere by bounding box. */
    DefineByBoundingBox(box: BoundingBox): void;
    /** Define Sphere by frustum. */
    DefineByFrustum(frustum: Frustum): void;
    /** Define Sphere by polyhedron. */
    DefineByPolyhedron(poly: Polyhedron): void;
    /** Merge Sphere by bounding box. */
    MergeByBoundingBox(box: BoundingBox): void;
    /** Merge Sphere by frustum. */
    MergeByFrustum(frustum: Frustum): void;
    /** Merge Sphere by polyhedron. */
    MergeByPolyhedron(poly: Polyhedron): void;
    /** Merge Sphere by sphere. */
    MergeBySphere(sphere: Sphere): void;
    /** 判断几何对象相对于 Sphere 的空间关系，返回相交分类。 */
    IsInsideBySphere(sphere: Sphere): number;
    /** 判断几何对象相对于 Sphere 的空间关系，返回相交分类。 */
    IsInsideByBoundingBox(box: BoundingBox): number;
    /** 判断几何对象相对于 Sphere 的空间关系，返回相交分类。 */
    IsInsideFastByBoundingBox(box: BoundingBox): number;
}
/** 以 SphereInstance 访问 Sphere 的属性和实例方法。 */
export type Sphere = SphereInstance;
/** 从已有的 Sphere 创建副本。 */
export declare function Sphere(...args: [sphere: Sphere]): Sphere;
/** 用 center、radius 创建 Sphere。 */
export declare function Sphere(...args: [center: Vector3, radius: number]): Sphere;
/** 用 box 创建 Sphere。 */
export declare function Sphere(...args: [box: BoundingBox]): Sphere;
/** 用 frustum 创建 Sphere。 */
export declare function Sphere(...args: [frustum: Frustum]): Sphere;
/** 用 poly 创建 Sphere。 */
export declare function Sphere(...args: [poly: Polyhedron]): Sphere;
/** 创建使用默认参数的 Sphere。 */
export declare function Sphere(...args: []): Sphere;
/**
 * Polyhedron math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PolyhedronInstance {
    private readonly handle;
    private constructor();
    /** 是否内容为空。 */
    get empty(): boolean;
    /** Define on Polyhedron using box. */
    Define(box: BoundingBox): void;
    /** Add Polyhedron face. */
    AddFace(v0: Vector3, v1: Vector3, v2: Vector3): void;
    /** Clip on Polyhedron using plane. */
    Clip(plane: Plane): void;
    /** 清空当前内容。 */
    Clear(): void;
    /** 将给定的变换应用到当前对象。 */
    Transform(transform: Matrix3): void;
    /** 返回应用指定变换后的副本。 */
    Transformed(transform: Matrix3): Polyhedron;
    /** Empty on Polyhedron. */
    Empty(): boolean;
    /** 从已有的 Polyhedron 创建副本。 */
    static new(...args: [polyhedron: Polyhedron]): Polyhedron;
    /** 用 box 创建 Polyhedron。 */
    static new(...args: [box: BoundingBox]): Polyhedron;
    /** 用 frustum 创建 Polyhedron。 */
    static new(...args: [frustum: Frustum]): Polyhedron;
    /** 创建使用默认参数的 Polyhedron。 */
    static new(...args: []): Polyhedron;
    /** Define Polyhedron by frustum. */
    DefineByFrustum(frustum: Frustum): void;
    /** Transform Polyhedron by matrix3x4. */
    TransformByMatrix3x4(transform: Matrix3x4): void;
    /** Add Polyhedron face by vector3. */
    AddFaceByVector3(v0: Vector3, v1: Vector3, v2: Vector3, v3: Vector3): void;
    /** Clip by bounding box on Polyhedron using box. */
    ClipByBoundingBox(box: BoundingBox): void;
    /** Clip by frustum on Polyhedron using box. */
    ClipByFrustum(box: Frustum): void;
    /** Transformed by matrix3x4 on Polyhedron using transform. */
    TransformedByMatrix3x4(transform: Matrix3x4): Polyhedron;
}
/** 以 PolyhedronInstance 访问 Polyhedron 的属性和实例方法。 */
export type Polyhedron = PolyhedronInstance;
/** 从已有的 Polyhedron 创建副本。 */
export declare function Polyhedron(...args: [polyhedron: Polyhedron]): Polyhedron;
/** 用 box 创建 Polyhedron。 */
export declare function Polyhedron(...args: [box: BoundingBox]): Polyhedron;
/** 用 frustum 创建 Polyhedron。 */
export declare function Polyhedron(...args: [frustum: Frustum]): Polyhedron;
/** 创建使用默认参数的 Polyhedron。 */
export declare function Polyhedron(...args: []): Polyhedron;
/**
 * 用于事件、属性及变量查找的字符串哈希值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class StringHashInstance {
    private readonly handle;
    private constructor();
    /** 当前值。 */
    get value(): number;
    /** Value on StringHash. */
    Value(): number;
    /** 返回当前值的字符串表示。 */
    ToString(): string;
    /** 计算当前值的哈希。 */
    ToHash(): number;
    /** Calculate on StringHash using str, hash. */
    Calculate(str: string, ...options: [hash?: number]): number;
    /** 用 str 创建 StringHash。 */
    static new(...args: [str: string]): StringHash;
    /** 创建使用默认参数的 StringHash。 */
    static new(...args: []): StringHash;
    /** 从已有值复制数据。 */
    static copy(hash: StringHash): StringHash;
    /** 各分量均为零的向量。 */
    get ZERO(): StringHash;
}
/** 用于事件、属性及变量查找的字符串哈希值。 */
export type StringHash = StringHashInstance;
/** 用 text 创建 StringHash。 */
export declare function StringHash(text: string): StringHash;
/** Copy string hash. */
export declare function CopyStringHash(hash: StringHash): StringHash;
/**
 * 可指定种子并保存状态的随机数生成器。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RandomGeneratorInstance {
    private readonly handle;
    private constructor();
    /** Restart the sequence from an integer seed. */
    SetSeed(seed: number): void;
    /**
     * Return the internal state as an integer. SetState() with it continues the sequence exactly (save, replay,
     * network sync).
     */
    GetState(): number;
    /** Restore a state returned by GetState(). */
    SetState(state: number): void;
    /** Return the next 32-bit value as an integer (0 to 4294967295). */
    NextUInt(): number;
    /** Return a number in [0, 1). */
    Next(): number;
    /** Return a number from min (inclusive) towards max (exclusive). */
    Range(min: number, max: number): number;
    /** Return an integer in [min, max], both inclusive and within the 32-bit signed range, without bias. */
    RangeInt(min: number, max: number): number;
    /** Return a normally distributed number with the given mean and standard deviation. */
    Normal(...options: [mean?: number, stddev?: number]): number;
    /** Return the 32-bit FNV-1a hash of a string's bytes as an integer, for turning names into seeds. */
    Hash(text: string): number;
    /** 用 seed 创建 RandomGenerator。 */
    static new(...options: [seed?: number]): RandomGenerator;
}
/** 可指定种子并保存状态的随机数生成器。 */
export type RandomGenerator = RandomGeneratorInstance;
/** 用 seed 创建 RandomGenerator。 */
export declare function RandomGenerator(...options: [seed?: number]): RandomGenerator;
/** 读取屏幕安全区域各边的内缩距离。 */
export declare function GetSafeAreaInsets(...options: [calcScale?: boolean]): Rect;
/** Convert to color. */
export declare function ToColor(source: string): Color;
/** Convert to integer rect. */
export declare function ToIntRect(source: string): IntRect;
/** Convert to integer vector2. */
export declare function ToIntVector2(source: string): IntVector2;
/** Convert to integer vector3. */
export declare function ToIntVector3(source: string): IntVector3;
/** Convert to quaternion. */
export declare function ToQuaternion(source: string): Quaternion;
/** Convert to rect. */
export declare function ToRect(source: string): Rect;
/** Convert to vector2. */
export declare function ToVector2(source: string): Vector2;
/** Convert to vector3. */
export declare function ToVector3(source: string): Vector3;
/** Convert to vector4. */
export declare function ToVector4(source: string, ...options: [allowMissingCoords?: boolean]): Vector4;
/** Convert to matrix3. */
export declare function ToMatrix3(source: string): Matrix3;
/** Convert to matrix3x4. */
export declare function ToMatrix3x4(source: string): Matrix3x4;
/** Convert to matrix4. */
export declare function ToMatrix4(source: string): Matrix4;
/**
 * 按分量在线性插值的两个端点之间取值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorLerp(lhs: Vector2, rhs: Vector2, t: Vector2): Vector2;
/** 按分量在线性插值的两个端点之间取值。 */
export declare function VectorLerp(lhs: Vector3, rhs: Vector3, t: Vector3): Vector3;
/** 按分量在线性插值的两个端点之间取值。 */
export declare function VectorLerp(lhs: Vector4, rhs: Vector4, t: Vector4): Vector4;
/**
 * 取两个向量各分量中的较小值组成新向量。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorMin(lhs: Vector2, rhs: Vector2): Vector2;
/** 取两个向量各分量中的较小值组成新向量。 */
export declare function VectorMin(lhs: IntVector2, rhs: IntVector2): IntVector2;
/** 取两个向量各分量中的较小值组成新向量。 */
export declare function VectorMin(lhs: Vector3, rhs: Vector3): Vector3;
/** 取两个向量各分量中的较小值组成新向量。 */
export declare function VectorMin(lhs: IntVector3, rhs: IntVector3): IntVector3;
/** 取两个向量各分量中的较小值组成新向量。 */
export declare function VectorMin(lhs: Vector4, rhs: Vector4): Vector4;
/**
 * 取两个向量各分量中的较大值组成新向量。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorMax(lhs: Vector2, rhs: Vector2): Vector2;
/** 取两个向量各分量中的较大值组成新向量。 */
export declare function VectorMax(lhs: IntVector2, rhs: IntVector2): IntVector2;
/** 取两个向量各分量中的较大值组成新向量。 */
export declare function VectorMax(lhs: Vector3, rhs: Vector3): Vector3;
/** 取两个向量各分量中的较大值组成新向量。 */
export declare function VectorMax(lhs: IntVector3, rhs: IntVector3): IntVector3;
/** 取两个向量各分量中的较大值组成新向量。 */
export declare function VectorMax(lhs: Vector4, rhs: Vector4): Vector4;
/**
 * 对每个向量分量分别向下取整。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorFloor(vec: Vector2): Vector2;
/** 对每个向量分量分别向下取整。 */
export declare function VectorFloor(vec: Vector3): Vector3;
/** 对每个向量分量分别向下取整。 */
export declare function VectorFloor(vec: Vector4): Vector4;
/**
 * 对每个向量分量分别四舍五入。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorRound(vec: Vector2): Vector2;
/** 对每个向量分量分别四舍五入。 */
export declare function VectorRound(vec: Vector3): Vector3;
/** 对每个向量分量分别四舍五入。 */
export declare function VectorRound(vec: Vector4): Vector4;
/**
 * 对每个向量分量分别向上取整。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorCeil(vec: Vector2): Vector2;
/** 对每个向量分量分别向上取整。 */
export declare function VectorCeil(vec: Vector3): Vector3;
/** 对每个向量分量分别向上取整。 */
export declare function VectorCeil(vec: Vector4): Vector4;
/**
 * Vector floor to int using vec.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorFloorToInt(vec: Vector2): IntVector2;
/** Vector floor to int using vec. */
export declare function VectorFloorToInt(vec: Vector3): IntVector3;
/**
 * Vector round to int using vec.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorRoundToInt(vec: Vector2): IntVector2;
/** Vector round to int using vec. */
export declare function VectorRoundToInt(vec: Vector3): IntVector3;
/**
 * Vector ceil to int using vec.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorCeilToInt(vec: Vector2): IntVector2;
/** Vector ceil to int using vec. */
export declare function VectorCeilToInt(vec: Vector3): IntVector3;
/**
 * 根据输入生成可重复的伪随机值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function StableRandom(...args: [seed: Vector2]): number;
/** 根据输入生成可重复的伪随机值。 */
export declare function StableRandom(...args: [seed: number]): number;
/** 根据输入生成可重复的伪随机值。 */
export declare function StableRandom(...args: [seed: Vector3]): number;
/**
 * Empty string hash.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function EmptyStringHash(): StringHash;
