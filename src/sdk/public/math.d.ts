/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Vector2Instance {
    private readonly handle;
    private constructor();
    get x(): number;
    set x(value: number);
    get y(): number;
    set y(value: number);
    get length(): number;
    get lengthSquared(): number;
    get normalized(): Vector2;
    get abs(): Vector2;
    get ZERO(): Vector2;
    get LEFT(): Vector2;
    get RIGHT(): Vector2;
    get UP(): Vector2;
    get DOWN(): Vector2;
    get ONE(): Vector2;
    Length(): number;
    LengthSquared(): number;
    DotProduct(rhs: Vector2): number;
    AbsDotProduct(rhs: Vector2): number;
    ProjectOntoAxis(axis: Vector2): number;
    Angle(rhs: Vector2): number;
    Abs(): Vector2;
    Lerp(rhs: Vector2, t: number): Vector2;
    Equals(rhs: Vector2): boolean;
    IsNaN(): boolean;
    Normalized(): Vector2;
    ToString(): string;
    static new(vector: Vector2): Vector2;
    static new(x: number, y: number): Vector2;
    static new(): Vector2;
}
export type Vector2 = Vector2Instance;
export declare function Vector2(vector: Vector2): Vector2;
export declare function Vector2(x: number, y: number): Vector2;
export declare function Vector2(): Vector2;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Vector3Instance {
    private readonly handle;
    private constructor();
    get x(): number;
    set x(value: number);
    get y(): number;
    set y(value: number);
    get z(): number;
    set z(value: number);
    get length(): number;
    get lengthSquared(): number;
    get normalized(): Vector3;
    get abs(): Vector3;
    get ZERO(): Vector3;
    get LEFT(): Vector3;
    get RIGHT(): Vector3;
    get UP(): Vector3;
    get DOWN(): Vector3;
    get FORWARD(): Vector3;
    get BACK(): Vector3;
    get ONE(): Vector3;
    Length(): number;
    LengthSquared(): number;
    DotProduct(rhs: Vector3): number;
    AbsDotProduct(rhs: Vector3): number;
    ProjectOntoAxis(axis: Vector3): number;
    ProjectOntoPlane(origin: Vector3, normal: Vector3): Vector3;
    ProjectOntoLine(from: Vector3, to: Vector3, ...options: [clamped?: boolean]): Vector3;
    DistanceToPoint(point: Vector3): number;
    DistanceToPlane(origin: Vector3, normal: Vector3): number;
    Orthogonalize(axis: Vector3): Vector3;
    CrossProduct(rhs: Vector3): Vector3;
    Abs(): Vector3;
    Lerp(rhs: Vector3, t: number): Vector3;
    Equals(rhs: Vector3): boolean;
    IsNaN(): boolean;
    Angle(rhs: Vector3): number;
    Normalized(): Vector3;
    ToString(): string;
    static new(vector: Vector3): Vector3;
    static new(vector: Vector2, z: number): Vector3;
    static new(vector: Vector2): Vector3;
    static new(x: number, y: number, z: number): Vector3;
    static new(x: number, y: number): Vector3;
    static new(): Vector3;
}
export type Vector3 = Vector3Instance;
export declare function Vector3(vector: Vector3): Vector3;
export declare function Vector3(vector: Vector2, z: number): Vector3;
export declare function Vector3(vector: Vector2): Vector3;
export declare function Vector3(x: number, y: number, z: number): Vector3;
export declare function Vector3(x: number, y: number): Vector3;
export declare function Vector3(): Vector3;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Vector4Instance {
    private readonly handle;
    private constructor();
    get x(): number;
    set x(value: number);
    get y(): number;
    set y(value: number);
    get z(): number;
    set z(value: number);
    get w(): number;
    set w(value: number);
    get abs(): Vector4;
    get ZERO(): Vector4;
    get ONE(): Vector4;
    DotProduct(rhs: Vector4): number;
    AbsDotProduct(rhs: Vector4): number;
    ProjectOntoAxis(axis: Vector3): number;
    Abs(): Vector4;
    Lerp(rhs: Vector4, t: number): Vector4;
    Equals(rhs: Vector4): boolean;
    IsNaN(): boolean;
    ToString(): string;
    static new(vector: Vector4): Vector4;
    static new(vector: Vector3, w: number): Vector4;
    static new(x: number, y: number, z: number, w: number): Vector4;
    static new(): Vector4;
}
export type Vector4 = Vector4Instance;
export declare function Vector4(vector: Vector4): Vector4;
export declare function Vector4(vector: Vector3, w: number): Vector4;
export declare function Vector4(x: number, y: number, z: number, w: number): Vector4;
export declare function Vector4(): Vector4;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class IntVector2Instance {
    private readonly handle;
    private constructor();
    get x(): number;
    set x(value: number);
    get y(): number;
    set y(value: number);
    get ZERO(): IntVector2;
    get LEFT(): IntVector2;
    get RIGHT(): IntVector2;
    get UP(): IntVector2;
    get DOWN(): IntVector2;
    get ONE(): IntVector2;
    ToString(): string;
    ToHash(): number;
    Length(): number;
    static new(x: number, y: number): IntVector2;
    static new(rhs: IntVector2): IntVector2;
    static new(): IntVector2;
}
export type IntVector2 = IntVector2Instance;
export declare function IntVector2(x: number, y: number): IntVector2;
export declare function IntVector2(rhs: IntVector2): IntVector2;
export declare function IntVector2(): IntVector2;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class IntVector3Instance {
    private readonly handle;
    private constructor();
    get x(): number;
    set x(value: number);
    get y(): number;
    set y(value: number);
    get z(): number;
    set z(value: number);
    get ZERO(): IntVector3;
    get LEFT(): IntVector3;
    get RIGHT(): IntVector3;
    get UP(): IntVector3;
    get DOWN(): IntVector3;
    get FORWARD(): IntVector3;
    get BACK(): IntVector3;
    get ONE(): IntVector3;
    ToString(): string;
    ToHash(): number;
    Length(): number;
    static new(x: number, y: number, z: number): IntVector3;
    static new(rhs: IntVector3): IntVector3;
    static new(): IntVector3;
}
export type IntVector3 = IntVector3Instance;
export declare function IntVector3(x: number, y: number, z: number): IntVector3;
export declare function IntVector3(rhs: IntVector3): IntVector3;
export declare function IntVector3(): IntVector3;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class ColorInstance {
    private readonly handle;
    private constructor();
    get r(): number;
    set r(value: number);
    get g(): number;
    set g(value: number);
    get b(): number;
    set b(value: number);
    get a(): number;
    set a(value: number);
    get sumRGB(): number;
    get average(): number;
    get luma(): number;
    get chroma(): number;
    get hue(): number;
    get saturationHSL(): number;
    get saturationHSV(): number;
    get value(): number;
    get lightness(): number;
    get maxRGB(): number;
    get minRGB(): number;
    get range(): number;
    get abs(): Color;
    get WHITE(): Color;
    get GRAY(): Color;
    get BLACK(): Color;
    get RED(): Color;
    get GREEN(): Color;
    get BLUE(): Color;
    get CYAN(): Color;
    get MAGENTA(): Color;
    get YELLOW(): Color;
    get TRANSPARENT_BLACK(): Color;
    ToUInt(): number;
    ToHSL(): Vector3;
    ToHSV(): Vector3;
    FromUInt(color: number): void;
    FromHSL(h: number, s: number, l: number, a: number): void;
    FromHSV(h: number, s: number, v: number, a: number): void;
    ToVector3(): Vector3;
    ToVector4(): Vector4;
    SumRGB(): number;
    Average(): number;
    Luma(): number;
    Chroma(): number;
    Hue(): number;
    SaturationHSL(): number;
    SaturationHSV(): number;
    Value(): number;
    Lightness(): number;
    MaxRGB(): number;
    MinRGB(): number;
    Range(): number;
    Clip(...options: [clipAlpha?: boolean]): void;
    Invert(...options: [invertAlpha?: boolean]): void;
    Lerp(rhs: Color, t: number): Color;
    Abs(): Color;
    Equals(rhs: Color): boolean;
    ToString(): string;
    static new(color: Color): Color;
    static new(color: Color, a: number): Color;
    static new(r: number, g: number, b: number): Color;
    static new(r: number, g: number, b: number, a: number): Color;
    static new(): Color;
}
export type Color = ColorInstance;
export declare function Color(color: Color): Color;
export declare function Color(color: Color, a: number): Color;
export declare function Color(r: number, g: number, b: number): Color;
export declare function Color(r: number, g: number, b: number, a: number): Color;
export declare function Color(): Color;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class QuaternionInstance {
    private readonly handle;
    private constructor();
    get w(): number;
    set w(value: number);
    get x(): number;
    set x(value: number);
    get y(): number;
    set y(value: number);
    get z(): number;
    set z(value: number);
    get lengthSquared(): number;
    get normalized(): Quaternion;
    get conjugate(): Quaternion;
    get eulerAngles(): Vector3;
    get yawAngle(): number;
    get pitchAngle(): number;
    get rollAngle(): number;
    get axis(): Vector3;
    get angle(): number;
    get rotationMatrix(): Matrix3;
    get IDENTITY(): Quaternion;
    FromAngleAxis(angle: number, axis: Vector3): void;
    FromEulerAngles(x: number, y: number, z: number): void;
    FromRotationTo(start: Vector3, end_: Vector3): void;
    FromAxes(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): void;
    FromRotationMatrix(matrix: Matrix3): void;
    Normalize(): void;
    Normalized(): Quaternion;
    Inverse(): Quaternion;
    LengthSquared(): number;
    DotProduct(rhs: Quaternion): number;
    Equals(rhs: Quaternion): boolean;
    IsNaN(): boolean;
    Conjugate(): Quaternion;
    EulerAngles(): Vector3;
    YawAngle(): number;
    PitchAngle(): number;
    RollAngle(): number;
    Axis(): Vector3;
    Angle(): number;
    RotationMatrix(): Matrix3;
    Slerp(rhs: Quaternion, t: number): Quaternion;
    Nlerp(rhs: Quaternion, t: number, shortestPath: boolean): Quaternion;
    ToString(): string;
    static new(quat: Quaternion): Quaternion;
    static new(w: number, x: number, y: number, z: number): Quaternion;
    static new(angle: number, axis: Vector3): Quaternion;
    static new(angle: number): Quaternion;
    static new(x: number, y: number, z: number): Quaternion;
    static new(start: Vector3, endValue: Vector3): Quaternion;
    static new(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): Quaternion;
    static new(matrix: Matrix3): Quaternion;
    static new(): Quaternion;
    FromLookRotation(direction: Vector3): boolean;
    FromLookRotation(direction: Vector3, up: Vector3): boolean;
}
export type Quaternion = QuaternionInstance;
export declare function Quaternion(quat: Quaternion): Quaternion;
export declare function Quaternion(w: number, x: number, y: number, z: number): Quaternion;
export declare function Quaternion(angle: number, axis: Vector3): Quaternion;
export declare function Quaternion(angle: number): Quaternion;
export declare function Quaternion(x: number, y: number, z: number): Quaternion;
export declare function Quaternion(start: Vector3, endValue: Vector3): Quaternion;
export declare function Quaternion(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): Quaternion;
export declare function Quaternion(matrix: Matrix3): Quaternion;
export declare function Quaternion(): Quaternion;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Matrix2Instance {
    private readonly handle;
    private constructor();
    get m00(): number;
    get m01(): number;
    get m10(): number;
    get m11(): number;
    get ZERO(): Matrix2;
    get IDENTITY(): Matrix2;
    SetScale(scale: Vector2): void;
    Scale(): Vector2;
    Transpose(): Matrix2;
    Scaled(scale: Vector2): Matrix2;
    Equals(rhs: Matrix2): boolean;
    Inverse(): Matrix2;
    ToString(): string;
    static new(matrix: Matrix2): Matrix2;
    static new(v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix2;
    static new(): Matrix2;
    SetScaleByScale(scale: number): void;
}
export type Matrix2 = Matrix2Instance;
export declare function Matrix2(matrix: Matrix2): Matrix2;
export declare function Matrix2(v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix2;
export declare function Matrix2(): Matrix2;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Matrix3Instance {
    private readonly handle;
    private constructor();
    get m00(): number;
    get m01(): number;
    get m02(): number;
    get m10(): number;
    get m11(): number;
    get m12(): number;
    get m20(): number;
    get m21(): number;
    get m22(): number;
    get scale(): Vector3;
    set scale(value: Vector3);
    get transpose(): Matrix3;
    get inverse(): Matrix3;
    get ZERO(): Matrix3;
    get IDENTITY(): Matrix3;
    SetScale(scale: Vector3): void;
    Scale(): Vector3;
    Transpose(): Matrix3;
    Scaled(scale: Vector3): Matrix3;
    Equals(rhs: Matrix3): boolean;
    Inverse(): Matrix3;
    ToString(): string;
    static new(matrix: Matrix3): Matrix3;
    static new(v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix3;
    static new(): Matrix3;
    SetScaleByScale(scale: number): void;
}
export type Matrix3 = Matrix3Instance;
export declare function Matrix3(matrix: Matrix3): Matrix3;
export declare function Matrix3(v00: number, v01: number, v02: number, v10: number, v11: number, v12: number, v20: number, v21: number, v22: number): Matrix3;
export declare function Matrix3(): Matrix3;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Matrix3x4Instance {
    private readonly handle;
    private constructor();
    get m00(): number;
    get m01(): number;
    get m02(): number;
    get m03(): number;
    get m10(): number;
    get m11(): number;
    get m12(): number;
    get m13(): number;
    get m20(): number;
    get m21(): number;
    get m22(): number;
    get m23(): number;
    get rotationMatrix(): Matrix3;
    get translation(): Vector3;
    set translation(value: Vector3);
    get rotation(): Quaternion;
    get scale(): Vector3;
    set scale(value: Vector3);
    get ZERO(): Matrix3x4;
    get IDENTITY(): Matrix3x4;
    SetTranslation(translation: Vector3): void;
    SetRotation(rotation: Matrix3): void;
    SetScale(scale: Vector3): void;
    ToMatrix3(): Matrix3;
    ToMatrix4(): Matrix4;
    RotationMatrix(): Matrix3;
    Translation(): Vector3;
    Rotation(): Quaternion;
    Scale(): Vector3;
    Equals(rhs: Matrix3x4): boolean;
    Decompose(translation: Vector3, rotation: Quaternion, scale: Vector3): void;
    Inverse(): Matrix3x4;
    ToString(): string;
    static new(matrix: Matrix3x4): Matrix3x4;
    static new(matrix: Matrix3): Matrix3x4;
    static new(matrix: Matrix4): Matrix3x4;
    static new(v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number): Matrix3x4;
    static new(translation: Vector3, rotation: Quaternion, scale: number): Matrix3x4;
    static new(translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix3x4;
    static new(): Matrix3x4;
    SetScaleByScale(scale: number): void;
}
export type Matrix3x4 = Matrix3x4Instance;
export declare function Matrix3x4(matrix: Matrix3x4): Matrix3x4;
export declare function Matrix3x4(matrix: Matrix3): Matrix3x4;
export declare function Matrix3x4(matrix: Matrix4): Matrix3x4;
export declare function Matrix3x4(v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number): Matrix3x4;
export declare function Matrix3x4(translation: Vector3, rotation: Quaternion, scale: number): Matrix3x4;
export declare function Matrix3x4(translation: Vector3, rotation: Quaternion, scale: Vector3): Matrix3x4;
export declare function Matrix3x4(): Matrix3x4;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class Matrix4Instance {
    private readonly handle;
    private constructor();
    get m00(): number;
    get m01(): number;
    get m02(): number;
    get m03(): number;
    get m10(): number;
    get m11(): number;
    get m12(): number;
    get m13(): number;
    get m20(): number;
    get m21(): number;
    get m22(): number;
    get m23(): number;
    get m30(): number;
    get m31(): number;
    get m32(): number;
    get m33(): number;
    get rotationMatrix(): Matrix3;
    get translation(): Vector3;
    set translation(value: Vector3);
    get rotation(): Quaternion;
    get scale(): Vector3;
    set scale(value: Vector3);
    get transpose(): Matrix4;
    get inverse(): Matrix4;
    get ZERO(): Matrix4;
    get IDENTITY(): Matrix4;
    SetTranslation(translation: Vector3): void;
    SetRotation(rotation: Matrix3): void;
    SetScale(scale: Vector3): void;
    ToMatrix3(): Matrix3;
    RotationMatrix(): Matrix3;
    Translation(): Vector3;
    Rotation(): Quaternion;
    Scale(): Vector3;
    Transpose(): Matrix4;
    Equals(rhs: Matrix4): boolean;
    Decompose(translation: Vector3, rotation: Quaternion, scale: Vector3): void;
    Inverse(): Matrix4;
    ToString(): string;
    static new(matrix: Matrix4): Matrix4;
    static new(matrix: Matrix3): Matrix4;
    static new(v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number, v30: number, v31: number, v32: number, v33: number): Matrix4;
    static new(): Matrix4;
    SetScaleByScale(scale: number): void;
}
export type Matrix4 = Matrix4Instance;
export declare function Matrix4(matrix: Matrix4): Matrix4;
export declare function Matrix4(matrix: Matrix3): Matrix4;
export declare function Matrix4(v00: number, v01: number, v02: number, v03: number, v10: number, v11: number, v12: number, v13: number, v20: number, v21: number, v22: number, v23: number, v30: number, v31: number, v32: number, v33: number): Matrix4;
export declare function Matrix4(): Matrix4;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RectInstance {
    private readonly handle;
    private constructor();
    get min(): Vector2;
    get max(): Vector2;
    get FULL(): Rect;
    get POSITIVE(): Rect;
    get ZERO(): Rect;
    get center(): Vector2;
    get size(): Vector2;
    get halfSize(): Vector2;
    Define(rect: Rect): void;
    Merge(point: Vector2): void;
    Clear(): void;
    Clip(rect: Rect): void;
    Defined(): boolean;
    Center(): Vector2;
    Size(): Vector2;
    HalfSize(): Vector2;
    Equals(rhs: Rect): boolean;
    IsInside(point: Vector2): number;
    ToVector4(): Vector4;
    ToString(): string;
    static new(rect: Rect): Rect;
    static new(min: Vector2, max: Vector2): Rect;
    static new(left: number, top: number, right: number, bottom: number): Rect;
    static new(vector: Vector4): Rect;
    static new(): Rect;
    DefineByVector2AndVector2(min: Vector2, max: Vector2): void;
    DefineByVector2(point: Vector2): void;
    MergeByRect(rect: Rect): void;
    IsInsideByRect(rect: Rect): number;
}
export type Rect = RectInstance;
export declare function Rect(rect: Rect): Rect;
export declare function Rect(min: Vector2, max: Vector2): Rect;
export declare function Rect(left: number, top: number, right: number, bottom: number): Rect;
export declare function Rect(vector: Vector4): Rect;
export declare function Rect(): Rect;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class IntRectInstance {
    private readonly handle;
    private constructor();
    get left(): number;
    set left(value: number);
    get top(): number;
    set top(value: number);
    get right(): number;
    set right(value: number);
    get bottom(): number;
    set bottom(value: number);
    get ZERO(): IntRect;
    get size(): IntVector2;
    get width(): number;
    get height(): number;
    Size(): IntVector2;
    Width(): number;
    Height(): number;
    IsInside(point: IntVector2): number;
    Clip(rect: IntRect): void;
    Merge(rect: IntRect): void;
    static new(left: number, top: number, right: number, bottom: number): IntRect;
    static new(min: IntVector2, max: IntVector2): IntRect;
    static new(): IntRect;
}
export type IntRect = IntRectInstance;
export declare function IntRect(left: number, top: number, right: number, bottom: number): IntRect;
export declare function IntRect(min: IntVector2, max: IntVector2): IntRect;
export declare function IntRect(): IntRect;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class BoundingBoxInstance {
    private readonly handle;
    private constructor();
    get min(): Vector3;
    get max(): Vector3;
    get center(): Vector3;
    get size(): Vector3;
    get halfSize(): Vector3;
    Define(box: BoundingBox): void;
    Merge(point: Vector3): void;
    Clip(box: BoundingBox): void;
    Transform(transform: Matrix3): void;
    Clear(): void;
    Defined(): boolean;
    Center(): Vector3;
    Size(): Vector3;
    HalfSize(): Vector3;
    Transformed(transform: Matrix3): BoundingBox;
    Projected(projection: Matrix4): Rect;
    DistanceToPoint(point: Vector3): number;
    IsInside(point: Vector3): number;
    IsInsideFast(box: BoundingBox): number;
    ToString(): string;
    static new(box: BoundingBox): BoundingBox;
    static new(rect: Rect): BoundingBox;
    static new(min: Vector3, max: Vector3): BoundingBox;
    static new(min: number, max: number): BoundingBox;
    static new(frustum: Frustum): BoundingBox;
    static new(poly: Polyhedron): BoundingBox;
    static new(sphere: Sphere): BoundingBox;
    static new(): BoundingBox;
    DefineByRect(rect: Rect): void;
    DefineByVector3AndVector3(min: Vector3, max: Vector3): void;
    DefineByMinAndMax(min: number, max: number): void;
    DefineByVector3(point: Vector3): void;
    DefineByFrustum(frustum: Frustum): void;
    DefineByPolyhedron(poly: Polyhedron): void;
    DefineBySphere(sphere: Sphere): void;
    MergeByBoundingBox(box: BoundingBox): void;
    MergeByFrustum(frustum: Frustum): void;
    MergeByPolyhedron(poly: Polyhedron): void;
    MergeBySphere(sphere: Sphere): void;
    TransformByMatrix3x4(transform: Matrix3x4): void;
    IsInsideByBoundingBox(box: BoundingBox): number;
    IsInsideBySphere(sphere: Sphere): number;
    TransformedByMatrix3x4(transform: Matrix3x4): BoundingBox;
    IsInsideFastBySphere(sphere: Sphere): number;
}
export type BoundingBox = BoundingBoxInstance;
export declare function BoundingBox(box: BoundingBox): BoundingBox;
export declare function BoundingBox(rect: Rect): BoundingBox;
export declare function BoundingBox(min: Vector3, max: Vector3): BoundingBox;
export declare function BoundingBox(min: number, max: number): BoundingBox;
export declare function BoundingBox(frustum: Frustum): BoundingBox;
export declare function BoundingBox(poly: Polyhedron): BoundingBox;
export declare function BoundingBox(sphere: Sphere): BoundingBox;
export declare function BoundingBox(): BoundingBox;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RayInstance {
    private readonly handle;
    private constructor();
    get origin(): Vector3;
    get direction(): Vector3;
    Define(origin: Vector3, direction: Vector3): void;
    Project(point: Vector3): Vector3;
    Distance(point: Vector3): number;
    ClosestPoint(ray: Ray): Vector3;
    HitDistance(plane: Plane): number;
    Transformed(transform: Matrix3x4): Ray;
    static new(origin: Vector3, direction: Vector3): Ray;
    static new(ray: Ray): Ray;
    static new(): Ray;
    HitDistanceByBoundingBox(box: BoundingBox): number;
    HitDistanceByFrustum(frustum: Frustum, ...options: [solidInside?: boolean]): number;
    HitDistanceBySphere(sphere: Sphere): number;
    HitDistanceByVector3(v0: Vector3, v1: Vector3, v2: Vector3): number;
}
export type Ray = RayInstance;
export declare function Ray(origin: Vector3, direction: Vector3): Ray;
export declare function Ray(ray: Ray): Ray;
export declare function Ray(): Ray;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PlaneInstance {
    private readonly handle;
    private constructor();
    get normal(): Vector3;
    get absNormal(): Vector3;
    get d(): number;
    get reflectionMatrix(): Matrix3x4;
    get UP(): Plane;
    Define(v0: Vector3, v1: Vector3, v2: Vector3): void;
    Transform(transform: Matrix3): void;
    Project(point: Vector3): Vector3;
    Distance(point: Vector3): number;
    Reflect(direction: Vector3): Vector3;
    ReflectionMatrix(): Matrix3x4;
    Transformed(transform: Matrix3): Plane;
    ToVector4(): Vector4;
    static new(plane: Plane): Plane;
    static new(v0: Vector3, v1: Vector3, v2: Vector3): Plane;
    static new(normal: Vector3, point: Vector3): Plane;
    static new(plane: Vector4): Plane;
    static new(): Plane;
    DefineByVector3AndVector3(normal: Vector3, point: Vector3): void;
    DefineByVector4(plane: Vector4): void;
    TransformByMatrix3x4(transform: Matrix3x4): void;
    TransformByMatrix4(transform: Matrix4): void;
    TransformedByMatrix3x4(transform: Matrix3x4): Plane;
    TransformedByMatrix4(transform: Matrix4): Plane;
}
export type Plane = PlaneInstance;
export declare function Plane(plane: Plane): Plane;
export declare function Plane(v0: Vector3, v1: Vector3, v2: Vector3): Plane;
export declare function Plane(normal: Vector3, point: Vector3): Plane;
export declare function Plane(plane: Vector4): Plane;
export declare function Plane(): Plane;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class FrustumInstance {
    private readonly handle;
    private constructor();
    Define(projection: Matrix4): void;
    DefineSplit(projection: Matrix4, near: number, far: number): void;
    Transform(transform: Matrix3): void;
    IsInside(point: Vector3): number;
    IsInsideFast(sphere: Sphere): number;
    Distance(point: Vector3): number;
    Transformed(transform: Matrix3): Frustum;
    Projected(transform: Matrix4): Rect;
    UpdatePlanes(): void;
    static new(frustum: Frustum): Frustum;
    static new(): Frustum;
    TransformByMatrix3x4(transform: Matrix3x4): void;
    IsInsideBySphere(sphere: Sphere): number;
    IsInsideByBoundingBox(box: BoundingBox): number;
    DefineByFov(fov: number, aspectRatio: number, zoom: number, nearZ: number, farZ: number): void;
    DefineByFov(fov: number, aspectRatio: number, zoom: number, nearZ: number, farZ: number, transform: Matrix3x4): void;
    DefineByVector3(near: Vector3, far: Vector3): void;
    DefineByVector3(near: Vector3, far: Vector3, transform: Matrix3x4): void;
    DefineByBoundingBox(box: BoundingBox): void;
    DefineByBoundingBox(box: BoundingBox, transform: Matrix3x4): void;
    DefineOrtho(orthoSize: number, aspectRatio: number, zoom: number, nearZ: number, farZ: number): void;
    DefineOrtho(orthoSize: number, aspectRatio: number, zoom: number, nearZ: number, farZ: number, transform: Matrix3x4): void;
    IsInsideFastByBoundingBox(box: BoundingBox): number;
    TransformedByMatrix3x4(transform: Matrix3x4): Frustum;
}
export type Frustum = FrustumInstance;
export declare function Frustum(frustum: Frustum): Frustum;
export declare function Frustum(): Frustum;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class SphereInstance {
    private readonly handle;
    private constructor();
    get center(): Vector3;
    get radius(): number;
    Define(sphere: Sphere): void;
    Merge(point: Vector3): void;
    Clear(): void;
    Defined(): boolean;
    IsInside(point: Vector3): number;
    IsInsideFast(sphere: Sphere): number;
    Distance(point: Vector3): number;
    GetLocalPoint(theta: number, phi: number): Vector3;
    GetPoint(theta: number, phi: number): Vector3;
    static new(sphere: Sphere): Sphere;
    static new(center: Vector3, radius: number): Sphere;
    static new(box: BoundingBox): Sphere;
    static new(frustum: Frustum): Sphere;
    static new(poly: Polyhedron): Sphere;
    static new(): Sphere;
    DefineByVector3AndRadius(center: Vector3, radius: number): void;
    DefineByBoundingBox(box: BoundingBox): void;
    DefineByFrustum(frustum: Frustum): void;
    DefineByPolyhedron(poly: Polyhedron): void;
    MergeByBoundingBox(box: BoundingBox): void;
    MergeByFrustum(frustum: Frustum): void;
    MergeByPolyhedron(poly: Polyhedron): void;
    MergeBySphere(sphere: Sphere): void;
    IsInsideBySphere(sphere: Sphere): number;
    IsInsideByBoundingBox(box: BoundingBox): number;
    IsInsideFastByBoundingBox(box: BoundingBox): number;
}
export type Sphere = SphereInstance;
export declare function Sphere(sphere: Sphere): Sphere;
export declare function Sphere(center: Vector3, radius: number): Sphere;
export declare function Sphere(box: BoundingBox): Sphere;
export declare function Sphere(frustum: Frustum): Sphere;
export declare function Sphere(poly: Polyhedron): Sphere;
export declare function Sphere(): Sphere;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class PolyhedronInstance {
    private readonly handle;
    private constructor();
    get empty(): boolean;
    Define(box: BoundingBox): void;
    AddFace(v0: Vector3, v1: Vector3, v2: Vector3): void;
    Clip(plane: Plane): void;
    Clear(): void;
    Transform(transform: Matrix3): void;
    Transformed(transform: Matrix3): Polyhedron;
    Empty(): boolean;
    static new(polyhedron: Polyhedron): Polyhedron;
    static new(box: BoundingBox): Polyhedron;
    static new(frustum: Frustum): Polyhedron;
    static new(): Polyhedron;
    DefineByFrustum(frustum: Frustum): void;
    TransformByMatrix3x4(transform: Matrix3x4): void;
    AddFaceByVector3(v0: Vector3, v1: Vector3, v2: Vector3, v3: Vector3): void;
    ClipByBoundingBox(box: BoundingBox): void;
    ClipByFrustum(box: Frustum): void;
    TransformedByMatrix3x4(transform: Matrix3x4): Polyhedron;
}
export type Polyhedron = PolyhedronInstance;
export declare function Polyhedron(polyhedron: Polyhedron): Polyhedron;
export declare function Polyhedron(box: BoundingBox): Polyhedron;
export declare function Polyhedron(frustum: Frustum): Polyhedron;
export declare function Polyhedron(): Polyhedron;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class StringHashInstance {
    private readonly handle;
    private constructor();
    get value(): number;
    Value(): number;
    ToString(): string;
    ToHash(): number;
    Calculate(str: string, ...options: [hash?: number]): number;
    static new(str: string): StringHash;
    static new(): StringHash;
    static copy(hash: StringHash): StringHash;
    get ZERO(): StringHash;
}
export type StringHash = StringHashInstance;
export declare function StringHash(text: string): StringHash;
export declare function CopyStringHash(hash: StringHash): StringHash;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare class RandomGeneratorInstance {
    private readonly handle;
    private constructor();
    SetSeed(seed: number): void;
    GetState(): number;
    SetState(state: number): void;
    NextUInt(): number;
    Next(): number;
    Range(min: number, max: number): number;
    RangeInt(min: number, max: number): number;
    Normal(...options: [mean?: number, stddev?: number]): number;
    Hash(text: string): number;
    static new(...options: [seed?: number]): RandomGenerator;
}
export type RandomGenerator = RandomGeneratorInstance;
export declare function RandomGenerator(...options: [seed?: number]): RandomGenerator;
export declare function GetSafeAreaInsets(...options: [calcScale?: boolean]): Rect;
export declare function ToColor(source: string): Color;
export declare function ToIntRect(source: string): IntRect;
export declare function ToIntVector2(source: string): IntVector2;
export declare function ToIntVector3(source: string): IntVector3;
export declare function ToQuaternion(source: string): Quaternion;
export declare function ToRect(source: string): Rect;
export declare function ToVector2(source: string): Vector2;
export declare function ToVector3(source: string): Vector3;
export declare function ToVector4(source: string, ...options: [allowMissingCoords?: boolean]): Vector4;
export declare function ToMatrix3(source: string): Matrix3;
export declare function ToMatrix3x4(source: string): Matrix3x4;
export declare function ToMatrix4(source: string): Matrix4;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorLerp(lhs: Vector2, rhs: Vector2, t: Vector2): Vector2;
export declare function VectorLerp(lhs: Vector3, rhs: Vector3, t: Vector3): Vector3;
export declare function VectorLerp(lhs: Vector4, rhs: Vector4, t: Vector4): Vector4;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorMin(lhs: Vector2, rhs: Vector2): Vector2;
export declare function VectorMin(lhs: IntVector2, rhs: IntVector2): IntVector2;
export declare function VectorMin(lhs: Vector3, rhs: Vector3): Vector3;
export declare function VectorMin(lhs: IntVector3, rhs: IntVector3): IntVector3;
export declare function VectorMin(lhs: Vector4, rhs: Vector4): Vector4;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorMax(lhs: Vector2, rhs: Vector2): Vector2;
export declare function VectorMax(lhs: IntVector2, rhs: IntVector2): IntVector2;
export declare function VectorMax(lhs: Vector3, rhs: Vector3): Vector3;
export declare function VectorMax(lhs: IntVector3, rhs: IntVector3): IntVector3;
export declare function VectorMax(lhs: Vector4, rhs: Vector4): Vector4;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorFloor(vec: Vector2): Vector2;
export declare function VectorFloor(vec: Vector3): Vector3;
export declare function VectorFloor(vec: Vector4): Vector4;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorRound(vec: Vector2): Vector2;
export declare function VectorRound(vec: Vector3): Vector3;
export declare function VectorRound(vec: Vector4): Vector4;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorCeil(vec: Vector2): Vector2;
export declare function VectorCeil(vec: Vector3): Vector3;
export declare function VectorCeil(vec: Vector4): Vector4;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorFloorToInt(vec: Vector2): IntVector2;
export declare function VectorFloorToInt(vec: Vector3): IntVector3;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorRoundToInt(vec: Vector2): IntVector2;
export declare function VectorRoundToInt(vec: Vector3): IntVector3;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function VectorCeilToInt(vec: Vector2): IntVector2;
export declare function VectorCeilToInt(vec: Vector3): IntVector3;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function StableRandom(seed: Vector2): number;
export declare function StableRandom(seed: number): number;
export declare function StableRandom(seed: Vector3): number;
/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export declare function EmptyStringHash(): StringHash;
