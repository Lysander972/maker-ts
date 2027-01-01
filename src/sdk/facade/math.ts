import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'

/**
 * 二维向量。读取节点属性得到副本，修改分量后需整体写回。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Vector2Instance {
  private readonly handle: Raw.Vector2
  private constructor(value: Raw.Vector2) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Vector2 {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Vector2): Vector2Instance {
    return new Vector2Instance(value)
  }
  /** X 轴分量。 */
  public get x(): number {
    return this.native.x
  }
  /** 设置X 轴分量。 */
  public set x(value: number) {
    this.native.x = value
  }
  /** Y 轴分量。 */
  public get y(): number {
    return this.native.y
  }
  /** 设置Y 轴分量。 */
  public set y(value: number) {
    this.native.y = value
  }
  /** 长度。 */
  public get length(): number {
    return this.native.length
  }
  /** 长度的平方。 */
  public get lengthSquared(): number {
    return this.native.lengthSquared
  }
  /** 归一化后的副本。 */
  public get normalized(): Vector2 {
    return Vector2Instance.wrap(this.native.normalized)
  }
  /** 各分量取绝对值后的结果。 */
  public get abs(): Vector2 {
    return Vector2Instance.wrap(this.native.abs)
  }
  /** 各分量均为零的向量。 */
  public get ZERO(): Vector2 {
    return Vector2Instance.wrap(this.native.ZERO)
  }
  /** 沿 X 轴负方向的单位向量。 */
  public get LEFT(): Vector2 {
    return Vector2Instance.wrap(this.native.LEFT)
  }
  /** 沿 X 轴正方向的单位向量。 */
  public get RIGHT(): Vector2 {
    return Vector2Instance.wrap(this.native.RIGHT)
  }
  /** 沿 Y 轴正方向的单位向量。 */
  public get UP(): Vector2 {
    return Vector2Instance.wrap(this.native.UP)
  }
  /** 沿 Y 轴负方向的单位向量。 */
  public get DOWN(): Vector2 {
    return Vector2Instance.wrap(this.native.DOWN)
  }
  /** 各分量均为一的向量。 */
  public get ONE(): Vector2 {
    return Vector2Instance.wrap(this.native.ONE)
  }
  /** 返回向量长度。 */
  public Length(): number {
    return checkSdkReturn(this.native.Length(), 'Vector2:Length .emmylua/Vector2.d.lua:39 #1', {
      kind: 'number',
    })
  }
  /** 返回长度的平方，比较距离时可省去开方。 */
  public LengthSquared(): number {
    return checkSdkReturn(
      this.native.LengthSquared(),
      'Vector2:LengthSquared .emmylua/Vector2.d.lua:42 #1',
      { kind: 'number' },
    )
  }
  /** 返回与另一个向量的点积。 */
  public DotProduct(rhs: Vector2): number {
    return checkSdkReturn(
      this.native.DotProduct(rhs.native),
      'Vector2:DotProduct .emmylua/Vector2.d.lua:46 #1',
      { kind: 'number' },
    )
  }
  /** 返回各分量乘积的绝对值之和。 */
  public AbsDotProduct(rhs: Vector2): number {
    return checkSdkReturn(
      this.native.AbsDotProduct(rhs.native),
      'Vector2:AbsDotProduct .emmylua/Vector2.d.lua:50 #1',
      { kind: 'number' },
    )
  }
  /** 返回向量在指定轴上的投影长度。 */
  public ProjectOntoAxis(axis: Vector2): number {
    return checkSdkReturn(
      this.native.ProjectOntoAxis(axis.native),
      'Vector2:ProjectOntoAxis .emmylua/Vector2.d.lua:54 #1',
      { kind: 'number' },
    )
  }
  /** 返回两个二维向量的夹角，单位为度。 */
  public Angle(rhs: Vector2): number {
    return checkSdkReturn(
      this.native.Angle(rhs.native),
      'Vector2:Angle .emmylua/Vector2.d.lua:58 #1',
      { kind: 'number' },
    )
  }
  /** Abs on Vector2. */
  public Abs(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.Abs(), 'Vector2:Abs .emmylua/Vector2.d.lua:61 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  /** 按插值系数 t 在两个值之间做线性插值。 */
  public Lerp(rhs: Vector2, t: number): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.Lerp(rhs.native, t), 'Vector2:Lerp .emmylua/Vector2.d.lua:66 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  /** 比较两个值是否相等。 */
  public Equals(rhs: Vector2): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Vector2:Equals .emmylua/Vector2.d.lua:70 #1',
      { kind: 'boolean' },
    )
  }
  /** 检查数值或分量中是否存在 NaN。 */
  public IsNaN(): boolean {
    return checkSdkReturn(this.native.IsNaN(), 'Vector2:IsNaN .emmylua/Vector2.d.lua:73 #1', {
      kind: 'boolean',
    })
  }
  /** 返回归一化后的副本，原值保持不变。 */
  public Normalized(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.Normalized(), 'Vector2:Normalized .emmylua/Vector2.d.lua:76 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(this.native.ToString(), 'Vector2:ToString .emmylua/Vector2.d.lua:79 #1', {
      kind: 'string',
    })
  }
  /** 从已有的 Vector2 创建副本。 */
  public static new(...args: [vector: Vector2]): Vector2
  /** 用 x、y 创建 Vector2。 */
  public static new(...args: [x: number, y: number]): Vector2
  /** 创建二维零向量。 */
  public static new(...args: []): Vector2
  public static new(...args: [vector: Vector2] | [x: number, y: number] | []): Vector2 {
    switch (args.length) {
      case 0: {
        return Vector2Instance.wrap(
          checkSdkReturn(Raw.Vector2.new(), 'Vector2.new .emmylua/Vector2.d.lua:36 #1', {
            kind: 'Vector2',
            classes: ['Vector2'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        return Vector2Instance.wrap(
          checkSdkReturn(Raw.Vector2.new(v0.native), 'Vector2.new .emmylua/Vector2.d.lua:32 #1', {
            kind: 'Vector2',
            classes: ['Vector2'],
          }),
        )
      }
      case 2: {
        const [v0, v1] = args
        return Vector2Instance.wrap(
          checkSdkReturn(Raw.Vector2.new(v0, v1), 'Vector2.new .emmylua/Vector2.d.lua:34 #1', {
            kind: 'Vector2',
            classes: ['Vector2'],
          }),
        )
      }
    }
  }
}
/** 二维向量。读取节点属性得到副本，修改分量后需整体写回。 */
export type Vector2 = Vector2Instance
/** 从已有的 Vector2 创建副本。 */
export function Vector2(...args: [vector: Vector2]): Vector2
/** 用 x、y 创建 Vector2。 */
export function Vector2(...args: [x: number, y: number]): Vector2
/** 创建二维零向量。 */
export function Vector2(...args: []): Vector2
export function Vector2(...args: [vector: Vector2] | [x: number, y: number] | []): Vector2 {
  switch (args.length) {
    case 0: {
      return Vector2Instance.wrap(
        checkSdkReturn(Raw.Vector2(), 'Vector2 .emmylua/Vector2.d.lua:8 #1', {
          kind: 'Vector2',
          classes: ['Vector2'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      return Vector2Instance.wrap(
        checkSdkReturn(Raw.Vector2(v0.native), 'Vector2 .emmylua/Vector2.d.lua:6 #1', {
          kind: 'Vector2',
          classes: ['Vector2'],
        }),
      )
    }
    case 2: {
      const [v0, v1] = args
      return Vector2Instance.wrap(
        checkSdkReturn(Raw.Vector2(v0, v1), 'Vector2 .emmylua/Vector2.d.lua:7 #1', {
          kind: 'Vector2',
          classes: ['Vector2'],
        }),
      )
    }
  }
}

/**
 * 三维向量。世界坐标中 Y 轴向上，正 Z 轴向前。读取节点位置后需整体写回。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Vector3Instance {
  private readonly handle: Raw.Vector3
  private constructor(value: Raw.Vector3) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Vector3 {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Vector3): Vector3Instance {
    return new Vector3Instance(value)
  }
  /** X 轴分量。 */
  public get x(): number {
    return this.native.x
  }
  /** 设置X 轴分量。 */
  public set x(value: number) {
    this.native.x = value
  }
  /** Y 轴分量。 */
  public get y(): number {
    return this.native.y
  }
  /** 设置Y 轴分量。 */
  public set y(value: number) {
    this.native.y = value
  }
  /** Z 轴分量。 */
  public get z(): number {
    return this.native.z
  }
  /** 设置Z 轴分量。 */
  public set z(value: number) {
    this.native.z = value
  }
  /** 长度。 */
  public get length(): number {
    return this.native.length
  }
  /** 长度的平方。 */
  public get lengthSquared(): number {
    return this.native.lengthSquared
  }
  /** 归一化后的副本。 */
  public get normalized(): Vector3 {
    return Vector3Instance.wrap(this.native.normalized)
  }
  /** 各分量取绝对值后的结果。 */
  public get abs(): Vector3 {
    return Vector3Instance.wrap(this.native.abs)
  }
  /** 各分量均为零的向量。 */
  public get ZERO(): Vector3 {
    return Vector3Instance.wrap(this.native.ZERO)
  }
  /** 沿 X 轴负方向的单位向量。 */
  public get LEFT(): Vector3 {
    return Vector3Instance.wrap(this.native.LEFT)
  }
  /** 沿 X 轴正方向的单位向量。 */
  public get RIGHT(): Vector3 {
    return Vector3Instance.wrap(this.native.RIGHT)
  }
  /** 沿 Y 轴正方向的单位向量。 */
  public get UP(): Vector3 {
    return Vector3Instance.wrap(this.native.UP)
  }
  /** 沿 Y 轴负方向的单位向量。 */
  public get DOWN(): Vector3 {
    return Vector3Instance.wrap(this.native.DOWN)
  }
  /** 沿 Z 轴正方向的单位向量。 */
  public get FORWARD(): Vector3 {
    return Vector3Instance.wrap(this.native.FORWARD)
  }
  /** 沿 Z 轴负方向的单位向量。 */
  public get BACK(): Vector3 {
    return Vector3Instance.wrap(this.native.BACK)
  }
  /** 各分量均为一的向量。 */
  public get ONE(): Vector3 {
    return Vector3Instance.wrap(this.native.ONE)
  }
  /** 返回向量长度。 */
  public Length(): number {
    return checkSdkReturn(this.native.Length(), 'Vector3:Length .emmylua/Vector3.d.lua:51 #1', {
      kind: 'number',
    })
  }
  /** 返回长度的平方，比较距离时可省去开方。 */
  public LengthSquared(): number {
    return checkSdkReturn(
      this.native.LengthSquared(),
      'Vector3:LengthSquared .emmylua/Vector3.d.lua:54 #1',
      { kind: 'number' },
    )
  }
  /** 返回与另一个向量的点积。 */
  public DotProduct(rhs: Vector3): number {
    return checkSdkReturn(
      this.native.DotProduct(rhs.native),
      'Vector3:DotProduct .emmylua/Vector3.d.lua:58 #1',
      { kind: 'number' },
    )
  }
  /** 返回各分量乘积的绝对值之和。 */
  public AbsDotProduct(rhs: Vector3): number {
    return checkSdkReturn(
      this.native.AbsDotProduct(rhs.native),
      'Vector3:AbsDotProduct .emmylua/Vector3.d.lua:62 #1',
      { kind: 'number' },
    )
  }
  /** 返回向量在指定轴上的投影长度。 */
  public ProjectOntoAxis(axis: Vector3): number {
    return checkSdkReturn(
      this.native.ProjectOntoAxis(axis.native),
      'Vector3:ProjectOntoAxis .emmylua/Vector3.d.lua:66 #1',
      { kind: 'number' },
    )
  }
  /** 把点投影到给定的平面上。 */
  public ProjectOntoPlane(origin: Vector3, normal: Vector3): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ProjectOntoPlane(origin.native, normal.native),
        'Vector3:ProjectOntoPlane .emmylua/Vector3.d.lua:71 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** 将点投影到两点确定的直线上，启用 clamped 可将结果限制在线段内。 */
  public ProjectOntoLine(from: Vector3, to: Vector3, ...options: [clamped?: boolean]): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ProjectOntoLine(from.native, to.native, ...options),
        'Vector3:ProjectOntoLine .emmylua/Vector3.d.lua:77 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** 返回到指定点的距离。 */
  public DistanceToPoint(point: Vector3): number {
    return checkSdkReturn(
      this.native.DistanceToPoint(point.native),
      'Vector3:DistanceToPoint .emmylua/Vector3.d.lua:81 #1',
      { kind: 'number' },
    )
  }
  /** 返回到指定平面的距离。 */
  public DistanceToPlane(origin: Vector3, normal: Vector3): number {
    return checkSdkReturn(
      this.native.DistanceToPlane(origin.native, normal.native),
      'Vector3:DistanceToPlane .emmylua/Vector3.d.lua:86 #1',
      { kind: 'number' },
    )
  }
  /** 返回与指定轴正交的单位向量。 */
  public Orthogonalize(axis: Vector3): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.Orthogonalize(axis.native),
        'Vector3:Orthogonalize .emmylua/Vector3.d.lua:90 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** 返回与另一个向量的叉积。 */
  public CrossProduct(rhs: Vector3): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.CrossProduct(rhs.native),
        'Vector3:CrossProduct .emmylua/Vector3.d.lua:94 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Abs on Vector3. */
  public Abs(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Abs(), 'Vector3:Abs .emmylua/Vector3.d.lua:97 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** 按插值系数 t 在两个值之间做线性插值。 */
  public Lerp(rhs: Vector3, t: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.Lerp(rhs.native, t),
        'Vector3:Lerp .emmylua/Vector3.d.lua:102 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** 比较两个值是否相等。 */
  public Equals(rhs: Vector3): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Vector3:Equals .emmylua/Vector3.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  /** 检查数值或分量中是否存在 NaN。 */
  public IsNaN(): boolean {
    return checkSdkReturn(this.native.IsNaN(), 'Vector3:IsNaN .emmylua/Vector3.d.lua:109 #1', {
      kind: 'boolean',
    })
  }
  /** 返回两个三维向量的夹角，单位为度。 */
  public Angle(rhs: Vector3): number {
    return checkSdkReturn(
      this.native.Angle(rhs.native),
      'Vector3:Angle .emmylua/Vector3.d.lua:113 #1',
      { kind: 'number' },
    )
  }
  /** 返回归一化后的副本，原值保持不变。 */
  public Normalized(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Normalized(), 'Vector3:Normalized .emmylua/Vector3.d.lua:116 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'Vector3:ToString .emmylua/Vector3.d.lua:119 #1',
      { kind: 'string' },
    )
  }
  /** 从已有的 Vector3 创建副本。 */
  public static new(...args: [vector: Vector3]): Vector3
  /** 以二维向量提供 X 和 Y 分量，另行指定 Z 分量。 */
  public static new(...args: [vector: Vector2, z: number]): Vector3
  /** 从二维坐标创建三维向量，Z 分量为 0。 */
  public static new(...args: [vector: Vector2]): Vector3
  /** 用 x、y、z 创建 Vector3。 */
  public static new(...args: [x: number, y: number, z: number]): Vector3
  /** 从二维坐标创建三维向量，Z 分量为 0。 */
  public static new(...args: [x: number, y: number]): Vector3
  /** 创建三维零向量。 */
  public static new(...args: []): Vector3
  public static new(
    ...args:
      | [vector: Vector3]
      | [vector: Vector2, z: number]
      | [vector: Vector2]
      | [x: number, y: number, z: number]
      | [x: number, y: number]
      | []
  ): Vector3 {
    switch (args.length) {
      case 0: {
        return Vector3Instance.wrap(
          checkSdkReturn(Raw.Vector3.new(), 'Vector3.new .emmylua/Vector3.d.lua:48 #1', {
            kind: 'Vector3',
            classes: ['Vector3'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        if (v0 instanceof Vector3Instance)
          return Vector3Instance.wrap(
            checkSdkReturn(Raw.Vector3.new(v0.native), 'Vector3.new .emmylua/Vector3.d.lua:38 #1', {
              kind: 'Vector3',
              classes: ['Vector3'],
            }),
          )
        return Vector3Instance.wrap(
          checkSdkReturn(Raw.Vector3.new(v0.native), 'Vector3.new .emmylua/Vector3.d.lua:42 #1', {
            kind: 'Vector3',
            classes: ['Vector3'],
          }),
        )
      }
      case 2: {
        const [v0, v1] = args
        if (v0 instanceof Vector2Instance)
          return Vector3Instance.wrap(
            checkSdkReturn(
              Raw.Vector3.new(v0.native, v1),
              'Vector3.new .emmylua/Vector3.d.lua:40 #1',
              { kind: 'Vector3', classes: ['Vector3'] },
            ),
          )
        return Vector3Instance.wrap(
          checkSdkReturn(Raw.Vector3.new(v0, v1), 'Vector3.new .emmylua/Vector3.d.lua:46 #1', {
            kind: 'Vector3',
            classes: ['Vector3'],
          }),
        )
      }
      case 3: {
        const [v0, v1, v2] = args
        return Vector3Instance.wrap(
          checkSdkReturn(Raw.Vector3.new(v0, v1, v2), 'Vector3.new .emmylua/Vector3.d.lua:44 #1', {
            kind: 'Vector3',
            classes: ['Vector3'],
          }),
        )
      }
    }
  }
}
/** 三维向量。世界坐标中 Y 轴向上，正 Z 轴向前。读取节点位置后需整体写回。 */
export type Vector3 = Vector3Instance
/** 从已有的 Vector3 创建副本。 */
export function Vector3(...args: [vector: Vector3]): Vector3
/** 以二维向量提供 X 和 Y 分量，另行指定 Z 分量。 */
export function Vector3(...args: [vector: Vector2, z: number]): Vector3
/** 从二维坐标创建三维向量，Z 分量为 0。 */
export function Vector3(...args: [vector: Vector2]): Vector3
/** 用 x、y、z 创建 Vector3。 */
export function Vector3(...args: [x: number, y: number, z: number]): Vector3
/** 从二维坐标创建三维向量，Z 分量为 0。 */
export function Vector3(...args: [x: number, y: number]): Vector3
/** 创建三维零向量。 */
export function Vector3(...args: []): Vector3
export function Vector3(
  ...args:
    | [vector: Vector3]
    | [vector: Vector2, z: number]
    | [vector: Vector2]
    | [x: number, y: number, z: number]
    | [x: number, y: number]
    | []
): Vector3 {
  switch (args.length) {
    case 0: {
      return Vector3Instance.wrap(
        checkSdkReturn(Raw.Vector3(), 'Vector3 .emmylua/Vector3.d.lua:11 #1', {
          kind: 'Vector3',
          classes: ['Vector3'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      if (v0 instanceof Vector3Instance)
        return Vector3Instance.wrap(
          checkSdkReturn(Raw.Vector3(v0.native), 'Vector3 .emmylua/Vector3.d.lua:6 #1', {
            kind: 'Vector3',
            classes: ['Vector3'],
          }),
        )
      return Vector3Instance.wrap(
        checkSdkReturn(Raw.Vector3(v0.native), 'Vector3 .emmylua/Vector3.d.lua:8 #1', {
          kind: 'Vector3',
          classes: ['Vector3'],
        }),
      )
    }
    case 2: {
      const [v0, v1] = args
      if (v0 instanceof Vector2Instance)
        return Vector3Instance.wrap(
          checkSdkReturn(Raw.Vector3(v0.native, v1), 'Vector3 .emmylua/Vector3.d.lua:7 #1', {
            kind: 'Vector3',
            classes: ['Vector3'],
          }),
        )
      return Vector3Instance.wrap(
        checkSdkReturn(Raw.Vector3(v0, v1), 'Vector3 .emmylua/Vector3.d.lua:10 #1', {
          kind: 'Vector3',
          classes: ['Vector3'],
        }),
      )
    }
    case 3: {
      const [v0, v1, v2] = args
      return Vector3Instance.wrap(
        checkSdkReturn(Raw.Vector3(v0, v1, v2), 'Vector3 .emmylua/Vector3.d.lua:9 #1', {
          kind: 'Vector3',
          classes: ['Vector3'],
        }),
      )
    }
  }
}

/**
 * 四分量向量，可表示齐次坐标。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Vector4Instance {
  private readonly handle: Raw.Vector4
  private constructor(value: Raw.Vector4) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Vector4 {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Vector4): Vector4Instance {
    return new Vector4Instance(value)
  }
  /** X 轴分量。 */
  public get x(): number {
    return this.native.x
  }
  /** 设置X 轴分量。 */
  public set x(value: number) {
    this.native.x = value
  }
  /** Y 轴分量。 */
  public get y(): number {
    return this.native.y
  }
  /** 设置Y 轴分量。 */
  public set y(value: number) {
    this.native.y = value
  }
  /** Z 轴分量。 */
  public get z(): number {
    return this.native.z
  }
  /** 设置Z 轴分量。 */
  public set z(value: number) {
    this.native.z = value
  }
  /** W 分量。 */
  public get w(): number {
    return this.native.w
  }
  /** 设置W 分量。 */
  public set w(value: number) {
    this.native.w = value
  }
  /** 各分量取绝对值后的结果。 */
  public get abs(): Vector4 {
    return Vector4Instance.wrap(this.native.abs)
  }
  /** 各分量均为零的向量。 */
  public get ZERO(): Vector4 {
    return Vector4Instance.wrap(this.native.ZERO)
  }
  /** 各分量均为一的向量。 */
  public get ONE(): Vector4 {
    return Vector4Instance.wrap(this.native.ONE)
  }
  /** 返回与另一个向量的点积。 */
  public DotProduct(rhs: Vector4): number {
    return checkSdkReturn(
      this.native.DotProduct(rhs.native),
      'Vector4:DotProduct .emmylua/Vector4.d.lua:38 #1',
      { kind: 'number' },
    )
  }
  /** 返回各分量乘积的绝对值之和。 */
  public AbsDotProduct(rhs: Vector4): number {
    return checkSdkReturn(
      this.native.AbsDotProduct(rhs.native),
      'Vector4:AbsDotProduct .emmylua/Vector4.d.lua:42 #1',
      { kind: 'number' },
    )
  }
  /** 返回向量在指定轴上的投影长度。 */
  public ProjectOntoAxis(axis: Vector3): number {
    return checkSdkReturn(
      this.native.ProjectOntoAxis(axis.native),
      'Vector4:ProjectOntoAxis .emmylua/Vector4.d.lua:46 #1',
      { kind: 'number' },
    )
  }
  /** Abs on Vector4. */
  public Abs(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(this.native.Abs(), 'Vector4:Abs .emmylua/Vector4.d.lua:49 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  /** 按插值系数 t 在两个值之间做线性插值。 */
  public Lerp(rhs: Vector4, t: number): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(this.native.Lerp(rhs.native, t), 'Vector4:Lerp .emmylua/Vector4.d.lua:54 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  /** 比较两个值是否相等。 */
  public Equals(rhs: Vector4): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Vector4:Equals .emmylua/Vector4.d.lua:58 #1',
      { kind: 'boolean' },
    )
  }
  /** 检查数值或分量中是否存在 NaN。 */
  public IsNaN(): boolean {
    return checkSdkReturn(this.native.IsNaN(), 'Vector4:IsNaN .emmylua/Vector4.d.lua:61 #1', {
      kind: 'boolean',
    })
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(this.native.ToString(), 'Vector4:ToString .emmylua/Vector4.d.lua:64 #1', {
      kind: 'string',
    })
  }
  /** 从已有的 Vector4 创建副本。 */
  public static new(...args: [vector: Vector4]): Vector4
  /** 用 vector、w 创建 Vector4。 */
  public static new(...args: [vector: Vector3, w: number]): Vector4
  /** 用 x、y、z、w 创建 Vector4。 */
  public static new(...args: [x: number, y: number, z: number, w: number]): Vector4
  /** 创建使用默认参数的 Vector4。 */
  public static new(...args: []): Vector4
  public static new(
    ...args:
      | [vector: Vector4]
      | [vector: Vector3, w: number]
      | [x: number, y: number, z: number, w: number]
      | []
  ): Vector4 {
    switch (args.length) {
      case 0: {
        return Vector4Instance.wrap(
          checkSdkReturn(Raw.Vector4.new(), 'Vector4.new .emmylua/Vector4.d.lua:34 #1', {
            kind: 'Vector4',
            classes: ['Vector4'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        return Vector4Instance.wrap(
          checkSdkReturn(Raw.Vector4.new(v0.native), 'Vector4.new .emmylua/Vector4.d.lua:28 #1', {
            kind: 'Vector4',
            classes: ['Vector4'],
          }),
        )
      }
      case 2: {
        const [v0, v1] = args
        return Vector4Instance.wrap(
          checkSdkReturn(
            Raw.Vector4.new(v0.native, v1),
            'Vector4.new .emmylua/Vector4.d.lua:30 #1',
            { kind: 'Vector4', classes: ['Vector4'] },
          ),
        )
      }
      case 4: {
        const [v0, v1, v2, v3] = args
        return Vector4Instance.wrap(
          checkSdkReturn(
            Raw.Vector4.new(v0, v1, v2, v3),
            'Vector4.new .emmylua/Vector4.d.lua:32 #1',
            { kind: 'Vector4', classes: ['Vector4'] },
          ),
        )
      }
    }
  }
}
/** 四分量向量，可表示齐次坐标。 */
export type Vector4 = Vector4Instance
/** 从已有的 Vector4 创建副本。 */
export function Vector4(...args: [vector: Vector4]): Vector4
/** 用 vector、w 创建 Vector4。 */
export function Vector4(...args: [vector: Vector3, w: number]): Vector4
/** 用 x、y、z、w 创建 Vector4。 */
export function Vector4(...args: [x: number, y: number, z: number, w: number]): Vector4
/** 创建使用默认参数的 Vector4。 */
export function Vector4(...args: []): Vector4
export function Vector4(
  ...args:
    | [vector: Vector4]
    | [vector: Vector3, w: number]
    | [x: number, y: number, z: number, w: number]
    | []
): Vector4 {
  switch (args.length) {
    case 0: {
      return Vector4Instance.wrap(
        checkSdkReturn(Raw.Vector4(), 'Vector4 .emmylua/Vector4.d.lua:9 #1', {
          kind: 'Vector4',
          classes: ['Vector4'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      return Vector4Instance.wrap(
        checkSdkReturn(Raw.Vector4(v0.native), 'Vector4 .emmylua/Vector4.d.lua:6 #1', {
          kind: 'Vector4',
          classes: ['Vector4'],
        }),
      )
    }
    case 2: {
      const [v0, v1] = args
      return Vector4Instance.wrap(
        checkSdkReturn(Raw.Vector4(v0.native, v1), 'Vector4 .emmylua/Vector4.d.lua:7 #1', {
          kind: 'Vector4',
          classes: ['Vector4'],
        }),
      )
    }
    case 4: {
      const [v0, v1, v2, v3] = args
      return Vector4Instance.wrap(
        checkSdkReturn(Raw.Vector4(v0, v1, v2, v3), 'Vector4 .emmylua/Vector4.d.lua:8 #1', {
          kind: 'Vector4',
          classes: ['Vector4'],
        }),
      )
    }
  }
}

/**
 * 二维整数向量，常用于像素坐标或尺寸。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class IntVector2Instance {
  private readonly handle: Raw.IntVector2
  private constructor(value: Raw.IntVector2) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.IntVector2 {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.IntVector2): IntVector2Instance {
    return new IntVector2Instance(value)
  }
  /** X 轴分量。 */
  public get x(): number {
    return this.native.x
  }
  /** 设置X 轴分量。 */
  public set x(value: number) {
    this.native.x = value
  }
  /** Y 轴分量。 */
  public get y(): number {
    return this.native.y
  }
  /** 设置Y 轴分量。 */
  public set y(value: number) {
    this.native.y = value
  }
  /** 各分量均为零的向量。 */
  public get ZERO(): IntVector2 {
    return IntVector2Instance.wrap(this.native.ZERO)
  }
  /** 沿 X 轴负方向的单位向量。 */
  public get LEFT(): IntVector2 {
    return IntVector2Instance.wrap(this.native.LEFT)
  }
  /** 沿 X 轴正方向的单位向量。 */
  public get RIGHT(): IntVector2 {
    return IntVector2Instance.wrap(this.native.RIGHT)
  }
  /** 沿 Y 轴正方向的单位向量。 */
  public get UP(): IntVector2 {
    return IntVector2Instance.wrap(this.native.UP)
  }
  /** 沿 Y 轴负方向的单位向量。 */
  public get DOWN(): IntVector2 {
    return IntVector2Instance.wrap(this.native.DOWN)
  }
  /** 各分量均为一的向量。 */
  public get ONE(): IntVector2 {
    return IntVector2Instance.wrap(this.native.ONE)
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'IntVector2:ToString .emmylua/Vector2.d.lua:112 #1',
      { kind: 'string' },
    )
  }
  /** 计算当前值的哈希。 */
  public ToHash(): number {
    return checkSdkReturn(this.native.ToHash(), 'IntVector2:ToHash .emmylua/Vector2.d.lua:115 #1', {
      kind: 'integer',
    })
  }
  /** 返回向量长度。 */
  public Length(): number {
    return checkSdkReturn(this.native.Length(), 'IntVector2:Length .emmylua/Vector2.d.lua:118 #1', {
      kind: 'number',
    })
  }
  /** 用 x、y 创建 IntVector2。 */
  public static new(...args: [x: number, y: number]): IntVector2
  /** 从已有的 IntVector2 创建副本。 */
  public static new(...args: [rhs: IntVector2]): IntVector2
  /** 创建使用默认参数的 IntVector2。 */
  public static new(...args: []): IntVector2
  public static new(...args: [x: number, y: number] | [rhs: IntVector2] | []): IntVector2 {
    switch (args.length) {
      case 0: {
        return IntVector2Instance.wrap(
          checkSdkReturn(Raw.IntVector2.new(), 'IntVector2.new .emmylua/Vector2.d.lua:109 #1', {
            kind: 'IntVector2',
            classes: ['IntVector2'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        return IntVector2Instance.wrap(
          checkSdkReturn(
            Raw.IntVector2.new(v0.native),
            'IntVector2.new .emmylua/Vector2.d.lua:107 #1',
            { kind: 'IntVector2', classes: ['IntVector2'] },
          ),
        )
      }
      case 2: {
        const [v0, v1] = args
        return IntVector2Instance.wrap(
          checkSdkReturn(
            Raw.IntVector2.new(v0, v1),
            'IntVector2.new .emmylua/Vector2.d.lua:105 #1',
            { kind: 'IntVector2', classes: ['IntVector2'] },
          ),
        )
      }
    }
  }
}
/** 二维整数向量，常用于像素坐标或尺寸。 */
export type IntVector2 = IntVector2Instance
/** 用 x、y 创建 IntVector2。 */
export function IntVector2(...args: [x: number, y: number]): IntVector2
/** 从已有的 IntVector2 创建副本。 */
export function IntVector2(...args: [rhs: IntVector2]): IntVector2
/** 创建使用默认参数的 IntVector2。 */
export function IntVector2(...args: []): IntVector2
export function IntVector2(...args: [x: number, y: number] | [rhs: IntVector2] | []): IntVector2 {
  switch (args.length) {
    case 0: {
      return IntVector2Instance.wrap(
        checkSdkReturn(Raw.IntVector2(), 'IntVector2 .emmylua/Vector2.d.lua:86 #1', {
          kind: 'IntVector2',
          classes: ['IntVector2'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      return IntVector2Instance.wrap(
        checkSdkReturn(Raw.IntVector2(v0.native), 'IntVector2 .emmylua/Vector2.d.lua:85 #1', {
          kind: 'IntVector2',
          classes: ['IntVector2'],
        }),
      )
    }
    case 2: {
      const [v0, v1] = args
      return IntVector2Instance.wrap(
        checkSdkReturn(Raw.IntVector2(v0, v1), 'IntVector2 .emmylua/Vector2.d.lua:84 #1', {
          kind: 'IntVector2',
          classes: ['IntVector2'],
        }),
      )
    }
  }
}

/**
 * 三维整数向量，常用于网格坐标。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class IntVector3Instance {
  private readonly handle: Raw.IntVector3
  private constructor(value: Raw.IntVector3) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.IntVector3 {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.IntVector3): IntVector3Instance {
    return new IntVector3Instance(value)
  }
  /** X 轴分量。 */
  public get x(): number {
    return this.native.x
  }
  /** 设置X 轴分量。 */
  public set x(value: number) {
    this.native.x = value
  }
  /** Y 轴分量。 */
  public get y(): number {
    return this.native.y
  }
  /** 设置Y 轴分量。 */
  public set y(value: number) {
    this.native.y = value
  }
  /** Z 轴分量。 */
  public get z(): number {
    return this.native.z
  }
  /** 设置Z 轴分量。 */
  public set z(value: number) {
    this.native.z = value
  }
  /** 各分量均为零的向量。 */
  public get ZERO(): IntVector3 {
    return IntVector3Instance.wrap(this.native.ZERO)
  }
  /** 沿 X 轴负方向的单位向量。 */
  public get LEFT(): IntVector3 {
    return IntVector3Instance.wrap(this.native.LEFT)
  }
  /** 沿 X 轴正方向的单位向量。 */
  public get RIGHT(): IntVector3 {
    return IntVector3Instance.wrap(this.native.RIGHT)
  }
  /** 沿 Y 轴正方向的单位向量。 */
  public get UP(): IntVector3 {
    return IntVector3Instance.wrap(this.native.UP)
  }
  /** 沿 Y 轴负方向的单位向量。 */
  public get DOWN(): IntVector3 {
    return IntVector3Instance.wrap(this.native.DOWN)
  }
  /** 沿 Z 轴正方向的单位向量。 */
  public get FORWARD(): IntVector3 {
    return IntVector3Instance.wrap(this.native.FORWARD)
  }
  /** 沿 Z 轴负方向的单位向量。 */
  public get BACK(): IntVector3 {
    return IntVector3Instance.wrap(this.native.BACK)
  }
  /** 各分量均为一的向量。 */
  public get ONE(): IntVector3 {
    return IntVector3Instance.wrap(this.native.ONE)
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'IntVector3:ToString .emmylua/Vector3.d.lua:155 #1',
      { kind: 'string' },
    )
  }
  /** 计算当前值的哈希。 */
  public ToHash(): number {
    return checkSdkReturn(this.native.ToHash(), 'IntVector3:ToHash .emmylua/Vector3.d.lua:158 #1', {
      kind: 'integer',
    })
  }
  /** 返回向量长度。 */
  public Length(): number {
    return checkSdkReturn(this.native.Length(), 'IntVector3:Length .emmylua/Vector3.d.lua:161 #1', {
      kind: 'number',
    })
  }
  /** 用 x、y、z 创建 IntVector3。 */
  public static new(...args: [x: number, y: number, z: number]): IntVector3
  /** 从已有的 IntVector3 创建副本。 */
  public static new(...args: [rhs: IntVector3]): IntVector3
  /** 创建使用默认参数的 IntVector3。 */
  public static new(...args: []): IntVector3
  public static new(
    ...args: [x: number, y: number, z: number] | [rhs: IntVector3] | []
  ): IntVector3 {
    switch (args.length) {
      case 0: {
        return IntVector3Instance.wrap(
          checkSdkReturn(Raw.IntVector3.new(), 'IntVector3.new .emmylua/Vector3.d.lua:152 #1', {
            kind: 'IntVector3',
            classes: ['IntVector3'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        return IntVector3Instance.wrap(
          checkSdkReturn(
            Raw.IntVector3.new(v0.native),
            'IntVector3.new .emmylua/Vector3.d.lua:150 #1',
            { kind: 'IntVector3', classes: ['IntVector3'] },
          ),
        )
      }
      case 3: {
        const [v0, v1, v2] = args
        return IntVector3Instance.wrap(
          checkSdkReturn(
            Raw.IntVector3.new(v0, v1, v2),
            'IntVector3.new .emmylua/Vector3.d.lua:148 #1',
            { kind: 'IntVector3', classes: ['IntVector3'] },
          ),
        )
      }
    }
  }
}
/** 三维整数向量，常用于网格坐标。 */
export type IntVector3 = IntVector3Instance
/** 用 x、y、z 创建 IntVector3。 */
export function IntVector3(...args: [x: number, y: number, z: number]): IntVector3
/** 从已有的 IntVector3 创建副本。 */
export function IntVector3(...args: [rhs: IntVector3]): IntVector3
/** 创建使用默认参数的 IntVector3。 */
export function IntVector3(...args: []): IntVector3
export function IntVector3(
  ...args: [x: number, y: number, z: number] | [rhs: IntVector3] | []
): IntVector3 {
  switch (args.length) {
    case 0: {
      return IntVector3Instance.wrap(
        checkSdkReturn(Raw.IntVector3(), 'IntVector3 .emmylua/Vector3.d.lua:126 #1', {
          kind: 'IntVector3',
          classes: ['IntVector3'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      return IntVector3Instance.wrap(
        checkSdkReturn(Raw.IntVector3(v0.native), 'IntVector3 .emmylua/Vector3.d.lua:125 #1', {
          kind: 'IntVector3',
          classes: ['IntVector3'],
        }),
      )
    }
    case 3: {
      const [v0, v1, v2] = args
      return IntVector3Instance.wrap(
        checkSdkReturn(Raw.IntVector3(v0, v1, v2), 'IntVector3 .emmylua/Vector3.d.lua:124 #1', {
          kind: 'IntVector3',
          classes: ['IntVector3'],
        }),
      )
    }
  }
}

/**
 * 包含红、绿、蓝和透明度分量的颜色。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ColorInstance {
  private readonly handle: Raw.Color
  private constructor(value: Raw.Color) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Color {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Color): ColorInstance {
    return new ColorInstance(value)
  }
  /** 红色分量。 */
  public get r(): number {
    return this.native.r
  }
  /** 设置红色分量。 */
  public set r(value: number) {
    this.native.r = value
  }
  /** 绿色分量。 */
  public get g(): number {
    return this.native.g
  }
  /** 设置绿色分量。 */
  public set g(value: number) {
    this.native.g = value
  }
  /** 蓝色分量。 */
  public get b(): number {
    return this.native.b
  }
  /** 设置蓝色分量。 */
  public set b(value: number) {
    this.native.b = value
  }
  /** 透明度分量。 */
  public get a(): number {
    return this.native.a
  }
  /** 设置透明度分量。 */
  public set a(value: number) {
    this.native.a = value
  }
  /** The Color sum RGB. */
  public get sumRGB(): number {
    return this.native.sumRGB
  }
  /** The Color average. */
  public get average(): number {
    return this.native.average
  }
  /** The Color luma. */
  public get luma(): number {
    return this.native.luma
  }
  /** The Color chroma. */
  public get chroma(): number {
    return this.native.chroma
  }
  /** The Color hue. */
  public get hue(): number {
    return this.native.hue
  }
  /** The Color saturation HSL. */
  public get saturationHSL(): number {
    return this.native.saturationHSL
  }
  /** The Color saturation HSV. */
  public get saturationHSV(): number {
    return this.native.saturationHSV
  }
  /** 当前值。 */
  public get value(): number {
    return this.native.value
  }
  /** The Color lightness. */
  public get lightness(): number {
    return this.native.lightness
  }
  /** The Color maximum RGB. */
  public get maxRGB(): number {
    return this.native.maxRGB
  }
  /** The Color minimum RGB. */
  public get minRGB(): number {
    return this.native.minRGB
  }
  /** The Color range. */
  public get range(): number {
    return this.native.range
  }
  /** 各分量取绝对值后的结果。 */
  public get abs(): Color {
    return ColorInstance.wrap(this.native.abs)
  }
  /** The Color WHITE. */
  public get WHITE(): Color {
    return ColorInstance.wrap(this.native.WHITE)
  }
  /** The Color GRAY. */
  public get GRAY(): Color {
    return ColorInstance.wrap(this.native.GRAY)
  }
  /** The Color BLACK. */
  public get BLACK(): Color {
    return ColorInstance.wrap(this.native.BLACK)
  }
  /** The Color RED. */
  public get RED(): Color {
    return ColorInstance.wrap(this.native.RED)
  }
  /** The Color GREEN. */
  public get GREEN(): Color {
    return ColorInstance.wrap(this.native.GREEN)
  }
  /** The Color BLUE. */
  public get BLUE(): Color {
    return ColorInstance.wrap(this.native.BLUE)
  }
  /** The Color CYAN. */
  public get CYAN(): Color {
    return ColorInstance.wrap(this.native.CYAN)
  }
  /** The Color MAGENTA. */
  public get MAGENTA(): Color {
    return ColorInstance.wrap(this.native.MAGENTA)
  }
  /** The Color YELLOW. */
  public get YELLOW(): Color {
    return ColorInstance.wrap(this.native.YELLOW)
  }
  /** The Color TRANSPARENT BLACK. */
  public get TRANSPARENT_BLACK(): Color {
    return ColorInstance.wrap(this.native.TRANSPARENT_BLACK)
  }
  /** 将当前值转换为无符号整数。 */
  public ToUInt(): number {
    return checkSdkReturn(this.native.ToUInt(), 'Color:ToUInt .emmylua/Color.d.lua:56 #1', {
      kind: 'integer',
    })
  }
  /** Convert to HSL. */
  public ToHSL(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.ToHSL(), 'Color:ToHSL .emmylua/Color.d.lua:59 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** Convert to HSV. */
  public ToHSV(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.ToHSV(), 'Color:ToHSV .emmylua/Color.d.lua:62 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** Initialize from U int. */
  public FromUInt(color: number): void {
    const [result] = this.native.FromUInt(color)
    checkSdkReturn(result, 'Color:FromUInt .emmylua/Color.d.lua:66 #1', {
      kind: 'nil',
    })
  }
  /** Initialize from HSL. */
  public FromHSL(h: number, s: number, l: number, a: number): void {
    const [result] = this.native.FromHSL(h, s, l, a)
    checkSdkReturn(result, 'Color:FromHSL .emmylua/Color.d.lua:73 #1', {
      kind: 'nil',
    })
  }
  /** Initialize from HSV. */
  public FromHSV(h: number, s: number, v: number, a: number): void {
    const [result] = this.native.FromHSV(h, s, v, a)
    checkSdkReturn(result, 'Color:FromHSV .emmylua/Color.d.lua:80 #1', {
      kind: 'nil',
    })
  }
  /** Convert to vector3. */
  public ToVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.ToVector3(), 'Color:ToVector3 .emmylua/Color.d.lua:83 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** Convert to vector4. */
  public ToVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(this.native.ToVector4(), 'Color:ToVector4 .emmylua/Color.d.lua:86 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  /** Sum RGB on Color. */
  public SumRGB(): number {
    return checkSdkReturn(this.native.SumRGB(), 'Color:SumRGB .emmylua/Color.d.lua:89 #1', {
      kind: 'number',
    })
  }
  /** Average on Color. */
  public Average(): number {
    return checkSdkReturn(this.native.Average(), 'Color:Average .emmylua/Color.d.lua:92 #1', {
      kind: 'number',
    })
  }
  /** Luma on Color. */
  public Luma(): number {
    return checkSdkReturn(this.native.Luma(), 'Color:Luma .emmylua/Color.d.lua:95 #1', {
      kind: 'number',
    })
  }
  /** Chroma on Color. */
  public Chroma(): number {
    return checkSdkReturn(this.native.Chroma(), 'Color:Chroma .emmylua/Color.d.lua:98 #1', {
      kind: 'number',
    })
  }
  /** Hue on Color. */
  public Hue(): number {
    return checkSdkReturn(this.native.Hue(), 'Color:Hue .emmylua/Color.d.lua:101 #1', {
      kind: 'number',
    })
  }
  /** Saturation HSL on Color. */
  public SaturationHSL(): number {
    return checkSdkReturn(
      this.native.SaturationHSL(),
      'Color:SaturationHSL .emmylua/Color.d.lua:104 #1',
      { kind: 'number' },
    )
  }
  /** Saturation HSV on Color. */
  public SaturationHSV(): number {
    return checkSdkReturn(
      this.native.SaturationHSV(),
      'Color:SaturationHSV .emmylua/Color.d.lua:107 #1',
      { kind: 'number' },
    )
  }
  /** Value on Color. */
  public Value(): number {
    return checkSdkReturn(this.native.Value(), 'Color:Value .emmylua/Color.d.lua:110 #1', {
      kind: 'number',
    })
  }
  /** Lightness on Color. */
  public Lightness(): number {
    return checkSdkReturn(this.native.Lightness(), 'Color:Lightness .emmylua/Color.d.lua:113 #1', {
      kind: 'number',
    })
  }
  /** Maximum RGB on Color. */
  public MaxRGB(): number {
    return checkSdkReturn(this.native.MaxRGB(), 'Color:MaxRGB .emmylua/Color.d.lua:116 #1', {
      kind: 'number',
    })
  }
  /** Minimum RGB on Color. */
  public MinRGB(): number {
    return checkSdkReturn(this.native.MinRGB(), 'Color:MinRGB .emmylua/Color.d.lua:119 #1', {
      kind: 'number',
    })
  }
  /** Range on Color. */
  public Range(): number {
    return checkSdkReturn(this.native.Range(), 'Color:Range .emmylua/Color.d.lua:122 #1', {
      kind: 'number',
    })
  }
  /** Clip on Color using clipAlpha. */
  public Clip(...options: [clipAlpha?: boolean]): void {
    const [result] = this.native.Clip(...options)
    checkSdkReturn(result, 'Color:Clip .emmylua/Color.d.lua:126 #1', {
      kind: 'nil',
    })
  }
  /** Invert on Color using invertAlpha. */
  public Invert(...options: [invertAlpha?: boolean]): void {
    const [result] = this.native.Invert(...options)
    checkSdkReturn(result, 'Color:Invert .emmylua/Color.d.lua:130 #1', {
      kind: 'nil',
    })
  }
  /** 按插值系数 t 在两个值之间做线性插值。 */
  public Lerp(rhs: Color, t: number): Color {
    return ColorInstance.wrap(
      checkSdkReturn(this.native.Lerp(rhs.native, t), 'Color:Lerp .emmylua/Color.d.lua:135 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  /** Abs on Color. */
  public Abs(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(this.native.Abs(), 'Color:Abs .emmylua/Color.d.lua:138 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  /** 比较两个值是否相等。 */
  public Equals(rhs: Color): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Color:Equals .emmylua/Color.d.lua:142 #1',
      { kind: 'boolean' },
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(this.native.ToString(), 'Color:ToString .emmylua/Color.d.lua:145 #1', {
      kind: 'string',
    })
  }
  /** 从已有的 Color 创建副本。 */
  public static new(...args: [color: Color]): Color
  /** 用 color、a 创建 Color。 */
  public static new(...args: [color: Color, a: number]): Color
  /** 用 r、g、b 创建 Color。 */
  public static new(...args: [r: number, g: number, b: number]): Color
  /** 用 r、g、b、a 创建 Color。 */
  public static new(...args: [r: number, g: number, b: number, a: number]): Color
  /** 创建使用默认参数的 Color。 */
  public static new(...args: []): Color
  public static new(
    ...args:
      | [color: Color]
      | [color: Color, a: number]
      | [r: number, g: number, b: number]
      | [r: number, g: number, b: number, a: number]
      | []
  ): Color {
    switch (args.length) {
      case 0: {
        return ColorInstance.wrap(
          checkSdkReturn(Raw.Color.new(), 'Color.new .emmylua/Color.d.lua:53 #1', {
            kind: 'Color',
            classes: ['Color'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        return ColorInstance.wrap(
          checkSdkReturn(Raw.Color.new(v0.native), 'Color.new .emmylua/Color.d.lua:45 #1', {
            kind: 'Color',
            classes: ['Color'],
          }),
        )
      }
      case 2: {
        const [v0, v1] = args
        return ColorInstance.wrap(
          checkSdkReturn(Raw.Color.new(v0.native, v1), 'Color.new .emmylua/Color.d.lua:47 #1', {
            kind: 'Color',
            classes: ['Color'],
          }),
        )
      }
      case 3: {
        const [v0, v1, v2] = args
        return ColorInstance.wrap(
          checkSdkReturn(Raw.Color.new(v0, v1, v2), 'Color.new .emmylua/Color.d.lua:49 #1', {
            kind: 'Color',
            classes: ['Color'],
          }),
        )
      }
      case 4: {
        const [v0, v1, v2, v3] = args
        return ColorInstance.wrap(
          checkSdkReturn(Raw.Color.new(v0, v1, v2, v3), 'Color.new .emmylua/Color.d.lua:51 #1', {
            kind: 'Color',
            classes: ['Color'],
          }),
        )
      }
    }
  }
}
/** 包含红、绿、蓝和透明度分量的颜色。 */
export type Color = ColorInstance
/** 从已有的 Color 创建副本。 */
export function Color(...args: [color: Color]): Color
/** 用 color、a 创建 Color。 */
export function Color(...args: [color: Color, a: number]): Color
/** 用 r、g、b 创建 Color。 */
export function Color(...args: [r: number, g: number, b: number]): Color
/** 用 r、g、b、a 创建 Color。 */
export function Color(...args: [r: number, g: number, b: number, a: number]): Color
/** 创建使用默认参数的 Color。 */
export function Color(...args: []): Color
export function Color(
  ...args:
    | [color: Color]
    | [color: Color, a: number]
    | [r: number, g: number, b: number]
    | [r: number, g: number, b: number, a: number]
    | []
): Color {
  switch (args.length) {
    case 0: {
      return ColorInstance.wrap(
        checkSdkReturn(Raw.Color(), 'Color .emmylua/Color.d.lua:10 #1', {
          kind: 'Color',
          classes: ['Color'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      return ColorInstance.wrap(
        checkSdkReturn(Raw.Color(v0.native), 'Color .emmylua/Color.d.lua:6 #1', {
          kind: 'Color',
          classes: ['Color'],
        }),
      )
    }
    case 2: {
      const [v0, v1] = args
      return ColorInstance.wrap(
        checkSdkReturn(Raw.Color(v0.native, v1), 'Color .emmylua/Color.d.lua:7 #1', {
          kind: 'Color',
          classes: ['Color'],
        }),
      )
    }
    case 3: {
      const [v0, v1, v2] = args
      return ColorInstance.wrap(
        checkSdkReturn(Raw.Color(v0, v1, v2), 'Color .emmylua/Color.d.lua:8 #1', {
          kind: 'Color',
          classes: ['Color'],
        }),
      )
    }
    case 4: {
      const [v0, v1, v2, v3] = args
      return ColorInstance.wrap(
        checkSdkReturn(Raw.Color(v0, v1, v2, v3), 'Color .emmylua/Color.d.lua:9 #1', {
          kind: 'Color',
          classes: ['Color'],
        }),
      )
    }
  }
}

/**
 * 表示三维旋转的四元数。欧拉角以度为单位。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class QuaternionInstance {
  private readonly handle: Raw.Quaternion
  private constructor(value: Raw.Quaternion) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Quaternion {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Quaternion): QuaternionInstance {
    return new QuaternionInstance(value)
  }
  /** 四元数的实部。 */
  public get w(): number {
    return this.native.w
  }
  /** 四元数的实部。 */
  public set w(value: number) {
    this.native.w = value
  }
  /** X 轴分量。 */
  public get x(): number {
    return this.native.x
  }
  /** 设置X 轴分量。 */
  public set x(value: number) {
    this.native.x = value
  }
  /** Y 轴分量。 */
  public get y(): number {
    return this.native.y
  }
  /** 设置Y 轴分量。 */
  public set y(value: number) {
    this.native.y = value
  }
  /** Z 轴分量。 */
  public get z(): number {
    return this.native.z
  }
  /** 设置Z 轴分量。 */
  public set z(value: number) {
    this.native.z = value
  }
  /** 长度的平方。 */
  public get lengthSquared(): number {
    return this.native.lengthSquared
  }
  /** 归一化后的副本。 */
  public get normalized(): Quaternion {
    return QuaternionInstance.wrap(this.native.normalized)
  }
  /** The Quaternion conjugate. */
  public get conjugate(): Quaternion {
    return QuaternionInstance.wrap(this.native.conjugate)
  }
  /** The Quaternion euler angles. */
  public get eulerAngles(): Vector3 {
    return Vector3Instance.wrap(this.native.eulerAngles)
  }
  /** The Quaternion yaw angle. */
  public get yawAngle(): number {
    return this.native.yawAngle
  }
  /** The Quaternion pitch angle. */
  public get pitchAngle(): number {
    return this.native.pitchAngle
  }
  /** The Quaternion roll angle. */
  public get rollAngle(): number {
    return this.native.rollAngle
  }
  /** The Quaternion axis. */
  public get axis(): Vector3 {
    return Vector3Instance.wrap(this.native.axis)
  }
  /** The Quaternion angle. */
  public get angle(): number {
    return this.native.angle
  }
  /** The Quaternion rotation matrix. */
  public get rotationMatrix(): Matrix3 {
    return Matrix3Instance.wrap(this.native.rotationMatrix)
  }
  /** The Quaternion IDENTITY. */
  public get IDENTITY(): Quaternion {
    return QuaternionInstance.wrap(this.native.IDENTITY)
  }
  /** Initialize from angle axis. */
  public FromAngleAxis(angle: number, axis: Vector3): void {
    const [result] = this.native.FromAngleAxis(angle, axis.native)
    checkSdkReturn(result, 'Quaternion:FromAngleAxis .emmylua/Quaternion.d.lua:60 #1', {
      kind: 'nil',
    })
  }
  /** 根据以度表示的欧拉角设置旋转。 */
  public FromEulerAngles(x: number, y: number, z: number): void {
    const [result] = this.native.FromEulerAngles(x, y, z)
    checkSdkReturn(result, 'Quaternion:FromEulerAngles .emmylua/Quaternion.d.lua:66 #1', {
      kind: 'nil',
    })
  }
  /** Initialize from rotation to. */
  public FromRotationTo(start: Vector3, end_: Vector3): void {
    const [result] = this.native.FromRotationTo(start.native, end_.native)
    checkSdkReturn(result, 'Quaternion:FromRotationTo .emmylua/Quaternion.d.lua:71 #1', {
      kind: 'nil',
    })
  }
  /** Initialize from axes. */
  public FromAxes(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): void {
    const [result] = this.native.FromAxes(xAxis.native, yAxis.native, zAxis.native)
    checkSdkReturn(result, 'Quaternion:FromAxes .emmylua/Quaternion.d.lua:77 #1', { kind: 'nil' })
  }
  /** Initialize from rotation matrix. */
  public FromRotationMatrix(matrix: Matrix3): void {
    const [result] = this.native.FromRotationMatrix(matrix.native)
    checkSdkReturn(result, 'Quaternion:FromRotationMatrix .emmylua/Quaternion.d.lua:81 #1', {
      kind: 'nil',
    })
  }
  /** Normalize on Quaternion. */
  public Normalize(): void {
    const [result] = this.native.Normalize()
    checkSdkReturn(result, 'Quaternion:Normalize .emmylua/Quaternion.d.lua:89 #1', { kind: 'nil' })
  }
  /** 返回归一化后的副本，原值保持不变。 */
  public Normalized(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.Normalized(),
        'Quaternion:Normalized .emmylua/Quaternion.d.lua:92 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** 返回当前值的逆。 */
  public Inverse(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(this.native.Inverse(), 'Quaternion:Inverse .emmylua/Quaternion.d.lua:95 #1', {
        kind: 'Quaternion',
        classes: ['Quaternion'],
      }),
    )
  }
  /** 返回长度的平方，比较距离时可省去开方。 */
  public LengthSquared(): number {
    return checkSdkReturn(
      this.native.LengthSquared(),
      'Quaternion:LengthSquared .emmylua/Quaternion.d.lua:98 #1',
      { kind: 'number' },
    )
  }
  /** 返回与另一个向量的点积。 */
  public DotProduct(rhs: Quaternion): number {
    return checkSdkReturn(
      this.native.DotProduct(rhs.native),
      'Quaternion:DotProduct .emmylua/Quaternion.d.lua:102 #1',
      { kind: 'number' },
    )
  }
  /** 比较两个值是否相等。 */
  public Equals(rhs: Quaternion): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Quaternion:Equals .emmylua/Quaternion.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  /** 检查数值或分量中是否存在 NaN。 */
  public IsNaN(): boolean {
    return checkSdkReturn(
      this.native.IsNaN(),
      'Quaternion:IsNaN .emmylua/Quaternion.d.lua:109 #1',
      { kind: 'boolean' },
    )
  }
  /** Conjugate on Quaternion. */
  public Conjugate(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.Conjugate(),
        'Quaternion:Conjugate .emmylua/Quaternion.d.lua:112 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** 将旋转转换为以度表示的欧拉角。 */
  public EulerAngles(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.EulerAngles(),
        'Quaternion:EulerAngles .emmylua/Quaternion.d.lua:115 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Yaw angle on Quaternion. */
  public YawAngle(): number {
    return checkSdkReturn(
      this.native.YawAngle(),
      'Quaternion:YawAngle .emmylua/Quaternion.d.lua:118 #1',
      { kind: 'number' },
    )
  }
  /** Pitch angle on Quaternion. */
  public PitchAngle(): number {
    return checkSdkReturn(
      this.native.PitchAngle(),
      'Quaternion:PitchAngle .emmylua/Quaternion.d.lua:121 #1',
      { kind: 'number' },
    )
  }
  /** Roll angle on Quaternion. */
  public RollAngle(): number {
    return checkSdkReturn(
      this.native.RollAngle(),
      'Quaternion:RollAngle .emmylua/Quaternion.d.lua:124 #1',
      { kind: 'number' },
    )
  }
  /** Axis on Quaternion. */
  public Axis(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Axis(), 'Quaternion:Axis .emmylua/Quaternion.d.lua:127 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** 以度为单位返回旋转角。 */
  public Angle(): number {
    return checkSdkReturn(
      this.native.Angle(),
      'Quaternion:Angle .emmylua/Quaternion.d.lua:130 #1',
      { kind: 'number' },
    )
  }
  /** Rotation matrix on Quaternion. */
  public RotationMatrix(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.RotationMatrix(),
        'Quaternion:RotationMatrix .emmylua/Quaternion.d.lua:133 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** 在两个旋转之间做球面线性插值。 */
  public Slerp(rhs: Quaternion, t: number): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.Slerp(rhs.native, t),
        'Quaternion:Slerp .emmylua/Quaternion.d.lua:138 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** 对两个旋转进行线性插值并归一化。 */
  public Nlerp(rhs: Quaternion, t: number, shortestPath: boolean): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.Nlerp(rhs.native, t, shortestPath),
        'Quaternion:Nlerp .emmylua/Quaternion.d.lua:144 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'Quaternion:ToString .emmylua/Quaternion.d.lua:147 #1',
      { kind: 'string' },
    )
  }
  /** 从已有的 Quaternion 创建副本。 */
  public static new(...args: [quat: Quaternion]): Quaternion
  /** 用 w、x、y、z 创建 Quaternion。 */
  public static new(...args: [w: number, x: number, y: number, z: number]): Quaternion
  /** 绕指定轴旋转给定角度，角度以度为单位。 */
  public static new(...args: [angle: number, axis: Vector3]): Quaternion
  /** 用 angle 创建 Quaternion。 */
  public static new(...args: [angle: number]): Quaternion
  /** 按 X、Y、Z 欧拉角创建旋转，单位为度，旋转顺序为 Z、X、Y。 */
  public static new(...args: [x: number, y: number, z: number]): Quaternion
  /** 用 start、endValue 创建 Quaternion。 */
  public static new(...args: [start: Vector3, endValue: Vector3]): Quaternion
  /** 用 xAxis、yAxis、zAxis 创建 Quaternion。 */
  public static new(...args: [xAxis: Vector3, yAxis: Vector3, zAxis: Vector3]): Quaternion
  /** 用 matrix 创建 Quaternion。 */
  public static new(...args: [matrix: Matrix3]): Quaternion
  /** 创建表示无旋转的单位四元数。 */
  public static new(...args: []): Quaternion
  public static new(
    ...args:
      | [quat: Quaternion]
      | [w: number, x: number, y: number, z: number]
      | [angle: number, axis: Vector3]
      | [angle: number]
      | [x: number, y: number, z: number]
      | [start: Vector3, endValue: Vector3]
      | [xAxis: Vector3, yAxis: Vector3, zAxis: Vector3]
      | [matrix: Matrix3]
      | []
  ): Quaternion {
    switch (args.length) {
      case 0: {
        return QuaternionInstance.wrap(
          checkSdkReturn(Raw.Quaternion.new(), 'Quaternion.new .emmylua/Quaternion.d.lua:55 #1', {
            kind: 'Quaternion',
            classes: ['Quaternion'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        if (v0 instanceof QuaternionInstance)
          return QuaternionInstance.wrap(
            checkSdkReturn(
              Raw.Quaternion.new(v0.native),
              'Quaternion.new .emmylua/Quaternion.d.lua:39 #1',
              { kind: 'Quaternion', classes: ['Quaternion'] },
            ),
          )
        if (typeof v0 === 'number')
          return QuaternionInstance.wrap(
            checkSdkReturn(
              Raw.Quaternion.new(v0),
              'Quaternion.new .emmylua/Quaternion.d.lua:45 #1',
              { kind: 'Quaternion', classes: ['Quaternion'] },
            ),
          )
        return QuaternionInstance.wrap(
          checkSdkReturn(
            Raw.Quaternion.new(v0.native),
            'Quaternion.new .emmylua/Quaternion.d.lua:53 #1',
            { kind: 'Quaternion', classes: ['Quaternion'] },
          ),
        )
      }
      case 2: {
        const [v0, v1] = args
        if (typeof v0 === 'number')
          return QuaternionInstance.wrap(
            checkSdkReturn(
              Raw.Quaternion.new(v0, v1.native),
              'Quaternion.new .emmylua/Quaternion.d.lua:43 #1',
              { kind: 'Quaternion', classes: ['Quaternion'] },
            ),
          )
        return QuaternionInstance.wrap(
          checkSdkReturn(
            Raw.Quaternion.new(v0.native, v1.native),
            'Quaternion.new .emmylua/Quaternion.d.lua:49 #1',
            { kind: 'Quaternion', classes: ['Quaternion'] },
          ),
        )
      }
      case 3: {
        function isNumberInput(
          values:
            [x: number, y: number, z: number] | [xAxis: Vector3, yAxis: Vector3, zAxis: Vector3],
        ): values is [x: number, y: number, z: number] {
          return typeof values[0] === 'number'
        }
        if (isNumberInput(args)) {
          const [v0, v1, v2] = args
          return QuaternionInstance.wrap(
            checkSdkReturn(
              Raw.Quaternion.new(v0, v1, v2),
              'Quaternion.new .emmylua/Quaternion.d.lua:47 #1',
              { kind: 'Quaternion', classes: ['Quaternion'] },
            ),
          )
        }
        const [v0, v1, v2] = args
        return QuaternionInstance.wrap(
          checkSdkReturn(
            Raw.Quaternion.new(v0.native, v1.native, v2.native),
            'Quaternion.new .emmylua/Quaternion.d.lua:51 #1',
            { kind: 'Quaternion', classes: ['Quaternion'] },
          ),
        )
      }
      case 4: {
        const [v0, v1, v2, v3] = args
        return QuaternionInstance.wrap(
          checkSdkReturn(
            Raw.Quaternion.new(v0, v1, v2, v3),
            'Quaternion.new .emmylua/Quaternion.d.lua:41 #1',
            { kind: 'Quaternion', classes: ['Quaternion'] },
          ),
        )
      }
    }
  }
  /** Initialize from look rotation. */
  public FromLookRotation(...args: [direction: Vector3]): boolean
  /** Initialize from look rotation. */
  public FromLookRotation(...args: [direction: Vector3, up: Vector3]): boolean
  public FromLookRotation(direction: Vector3, ...options: [] | [up: Vector3]): boolean {
    switch (options.length) {
      case 0: {
        return checkSdkReturn(
          this.native.FromLookRotation(direction.native),
          'Quaternion:FromLookRotation .emmylua/Quaternion.d.lua:86 #1',
          { kind: 'boolean' },
        )
      }
      case 1: {
        const [up] = options
        return checkSdkReturn(
          this.native.FromLookRotation(direction.native, up.native),
          'Quaternion:FromLookRotation .emmylua/Quaternion.d.lua:86 #1',
          { kind: 'boolean' },
        )
      }
    }
  }
}
/** 表示三维旋转的四元数。欧拉角以度为单位。 */
export type Quaternion = QuaternionInstance
/** 从已有的 Quaternion 创建副本。 */
export function Quaternion(...args: [quat: Quaternion]): Quaternion
/** 用 w、x、y、z 创建 Quaternion。 */
export function Quaternion(...args: [w: number, x: number, y: number, z: number]): Quaternion
/** 绕指定轴旋转给定角度，角度以度为单位。 */
export function Quaternion(...args: [angle: number, axis: Vector3]): Quaternion
/** 用 angle 创建 Quaternion。 */
export function Quaternion(...args: [angle: number]): Quaternion
/** 按 X、Y、Z 欧拉角创建旋转，单位为度，旋转顺序为 Z、X、Y。 */
export function Quaternion(...args: [x: number, y: number, z: number]): Quaternion
/** 用 start、endValue 创建 Quaternion。 */
export function Quaternion(...args: [start: Vector3, endValue: Vector3]): Quaternion
/** 用 xAxis、yAxis、zAxis 创建 Quaternion。 */
export function Quaternion(...args: [xAxis: Vector3, yAxis: Vector3, zAxis: Vector3]): Quaternion
/** 用 matrix 创建 Quaternion。 */
export function Quaternion(...args: [matrix: Matrix3]): Quaternion
/** 创建表示无旋转的单位四元数。 */
export function Quaternion(...args: []): Quaternion
export function Quaternion(
  ...args:
    | [quat: Quaternion]
    | [w: number, x: number, y: number, z: number]
    | [angle: number, axis: Vector3]
    | [angle: number]
    | [x: number, y: number, z: number]
    | [start: Vector3, endValue: Vector3]
    | [xAxis: Vector3, yAxis: Vector3, zAxis: Vector3]
    | [matrix: Matrix3]
    | []
): Quaternion {
  switch (args.length) {
    case 0: {
      return QuaternionInstance.wrap(
        checkSdkReturn(Raw.Quaternion(), 'Quaternion .emmylua/Quaternion.d.lua:14 #1', {
          kind: 'Quaternion',
          classes: ['Quaternion'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      if (v0 instanceof QuaternionInstance)
        return QuaternionInstance.wrap(
          checkSdkReturn(Raw.Quaternion(v0.native), 'Quaternion .emmylua/Quaternion.d.lua:6 #1', {
            kind: 'Quaternion',
            classes: ['Quaternion'],
          }),
        )
      if (typeof v0 === 'number')
        return QuaternionInstance.wrap(
          checkSdkReturn(Raw.Quaternion(v0), 'Quaternion .emmylua/Quaternion.d.lua:9 #1', {
            kind: 'Quaternion',
            classes: ['Quaternion'],
          }),
        )
      return QuaternionInstance.wrap(
        checkSdkReturn(Raw.Quaternion(v0.native), 'Quaternion .emmylua/Quaternion.d.lua:13 #1', {
          kind: 'Quaternion',
          classes: ['Quaternion'],
        }),
      )
    }
    case 2: {
      const [v0, v1] = args
      if (typeof v0 === 'number')
        return QuaternionInstance.wrap(
          checkSdkReturn(
            Raw.Quaternion(v0, v1.native),
            'Quaternion .emmylua/Quaternion.d.lua:8 #1',
            { kind: 'Quaternion', classes: ['Quaternion'] },
          ),
        )
      return QuaternionInstance.wrap(
        checkSdkReturn(
          Raw.Quaternion(v0.native, v1.native),
          'Quaternion .emmylua/Quaternion.d.lua:11 #1',
          { kind: 'Quaternion', classes: ['Quaternion'] },
        ),
      )
    }
    case 3: {
      function isNumberInput(
        values:
          [x: number, y: number, z: number] | [xAxis: Vector3, yAxis: Vector3, zAxis: Vector3],
      ): values is [x: number, y: number, z: number] {
        return typeof values[0] === 'number'
      }
      if (isNumberInput(args)) {
        const [v0, v1, v2] = args
        return QuaternionInstance.wrap(
          checkSdkReturn(Raw.Quaternion(v0, v1, v2), 'Quaternion .emmylua/Quaternion.d.lua:10 #1', {
            kind: 'Quaternion',
            classes: ['Quaternion'],
          }),
        )
      }
      const [v0, v1, v2] = args
      return QuaternionInstance.wrap(
        checkSdkReturn(
          Raw.Quaternion(v0.native, v1.native, v2.native),
          'Quaternion .emmylua/Quaternion.d.lua:12 #1',
          { kind: 'Quaternion', classes: ['Quaternion'] },
        ),
      )
    }
    case 4: {
      const [v0, v1, v2, v3] = args
      return QuaternionInstance.wrap(
        checkSdkReturn(
          Raw.Quaternion(v0, v1, v2, v3),
          'Quaternion .emmylua/Quaternion.d.lua:7 #1',
          { kind: 'Quaternion', classes: ['Quaternion'] },
        ),
      )
    }
  }
}

/**
 * Matrix2 math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Matrix2Instance {
  private readonly handle: Raw.Matrix2
  private constructor(value: Raw.Matrix2) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Matrix2 {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Matrix2): Matrix2Instance {
    return new Matrix2Instance(value)
  }
  /** The Matrix2 m00. */
  public get m00(): number {
    return this.native.m00
  }
  /** The Matrix2 m01. */
  public get m01(): number {
    return this.native.m01
  }
  /** The Matrix2 m10. */
  public get m10(): number {
    return this.native.m10
  }
  /** The Matrix2 m11. */
  public get m11(): number {
    return this.native.m11
  }
  /** 各分量均为零的向量。 */
  public get ZERO(): Matrix2 {
    return Matrix2Instance.wrap(this.native.ZERO)
  }
  /** The Matrix2 IDENTITY. */
  public get IDENTITY(): Matrix2 {
    return Matrix2Instance.wrap(this.native.IDENTITY)
  }
  /** 设置当前对象的缩放系数。 */
  public SetScale(scale: Vector2): void {
    const [result] = this.native.SetScale(scale.native)
    checkSdkReturn(result, 'Matrix2:SetScale .emmylua/Matrix2.d.lua:31 #1', { kind: 'nil' })
  }
  /** Scale on Matrix2. */
  public Scale(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.Scale(), 'Matrix2:Scale .emmylua/Matrix2.d.lua:38 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  /** 返回转置后的矩阵。 */
  public Transpose(): Matrix2 {
    return Matrix2Instance.wrap(
      checkSdkReturn(this.native.Transpose(), 'Matrix2:Transpose .emmylua/Matrix2.d.lua:41 #1', {
        kind: 'Matrix2',
        classes: ['Matrix2'],
      }),
    )
  }
  /** 返回按指定分量缩放后的副本。 */
  public Scaled(scale: Vector2): Matrix2 {
    return Matrix2Instance.wrap(
      checkSdkReturn(
        this.native.Scaled(scale.native),
        'Matrix2:Scaled .emmylua/Matrix2.d.lua:45 #1',
        { kind: 'Matrix2', classes: ['Matrix2'] },
      ),
    )
  }
  /** 比较两个值是否相等。 */
  public Equals(rhs: Matrix2): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Matrix2:Equals .emmylua/Matrix2.d.lua:49 #1',
      { kind: 'boolean' },
    )
  }
  /** 返回当前值的逆。 */
  public Inverse(): Matrix2 {
    return Matrix2Instance.wrap(
      checkSdkReturn(this.native.Inverse(), 'Matrix2:Inverse .emmylua/Matrix2.d.lua:52 #1', {
        kind: 'Matrix2',
        classes: ['Matrix2'],
      }),
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(this.native.ToString(), 'Matrix2:ToString .emmylua/Matrix2.d.lua:55 #1', {
      kind: 'string',
    })
  }
  /** 从已有的 Matrix2 创建副本。 */
  public static new(...args: [matrix: Matrix2]): Matrix2
  /** 用 v00、v01、v02、v10、v11、v12、v20、v21、v22 创建 Matrix2。 */
  public static new(
    ...args: [
      v00: number,
      v01: number,
      v02: number,
      v10: number,
      v11: number,
      v12: number,
      v20: number,
      v21: number,
      v22: number,
    ]
  ): Matrix2
  /** 创建使用默认参数的 Matrix2。 */
  public static new(...args: []): Matrix2
  public static new(
    ...args:
      | [matrix: Matrix2]
      | [
          v00: number,
          v01: number,
          v02: number,
          v10: number,
          v11: number,
          v12: number,
          v20: number,
          v21: number,
          v22: number,
        ]
      | []
  ): Matrix2 {
    switch (args.length) {
      case 0: {
        return Matrix2Instance.wrap(
          checkSdkReturn(Raw.Matrix2.new(), 'Matrix2.new .emmylua/Matrix2.d.lua:27 #1', {
            kind: 'Matrix2',
            classes: ['Matrix2'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        return Matrix2Instance.wrap(
          checkSdkReturn(Raw.Matrix2.new(v0.native), 'Matrix2.new .emmylua/Matrix2.d.lua:23 #1', {
            kind: 'Matrix2',
            classes: ['Matrix2'],
          }),
        )
      }
      case 9: {
        const [v0, v1, v2, v3, v4, v5, v6, v7, v8] = args
        return Matrix2Instance.wrap(
          checkSdkReturn(
            Raw.Matrix2.new(v0, v1, v2, v3, v4, v5, v6, v7, v8),
            'Matrix2.new .emmylua/Matrix2.d.lua:25 #1',
            { kind: 'Matrix2', classes: ['Matrix2'] },
          ),
        )
      }
    }
  }
  /** Set Matrix2 scale by scale. */
  public SetScaleByScale(scale: number): void {
    const [result] = this.native.SetScale(scale)
    checkSdkReturn(result, 'Matrix2:SetScale .emmylua/Matrix2.d.lua:35 #1', {
      kind: 'nil',
    })
  }
}
/** 以 Matrix2Instance 访问 Matrix2 的属性和实例方法。 */
export type Matrix2 = Matrix2Instance
/** 从已有的 Matrix2 创建副本。 */
export function Matrix2(...args: [matrix: Matrix2]): Matrix2
/** 用 v00、v01、v02、v10、v11、v12、v20、v21、v22 创建 Matrix2。 */
export function Matrix2(
  ...args: [
    v00: number,
    v01: number,
    v02: number,
    v10: number,
    v11: number,
    v12: number,
    v20: number,
    v21: number,
    v22: number,
  ]
): Matrix2
/** 创建使用默认参数的 Matrix2。 */
export function Matrix2(...args: []): Matrix2
export function Matrix2(
  ...args:
    | [matrix: Matrix2]
    | [
        v00: number,
        v01: number,
        v02: number,
        v10: number,
        v11: number,
        v12: number,
        v20: number,
        v21: number,
        v22: number,
      ]
    | []
): Matrix2 {
  switch (args.length) {
    case 0: {
      return Matrix2Instance.wrap(
        checkSdkReturn(Raw.Matrix2(), 'Matrix2 .emmylua/Matrix2.d.lua:8 #1', {
          kind: 'Matrix2',
          classes: ['Matrix2'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      return Matrix2Instance.wrap(
        checkSdkReturn(Raw.Matrix2(v0.native), 'Matrix2 .emmylua/Matrix2.d.lua:6 #1', {
          kind: 'Matrix2',
          classes: ['Matrix2'],
        }),
      )
    }
    case 9: {
      const [v0, v1, v2, v3, v4, v5, v6, v7, v8] = args
      return Matrix2Instance.wrap(
        checkSdkReturn(
          Raw.Matrix2(v0, v1, v2, v3, v4, v5, v6, v7, v8),
          'Matrix2 .emmylua/Matrix2.d.lua:7 #1',
          { kind: 'Matrix2', classes: ['Matrix2'] },
        ),
      )
    }
  }
}

/**
 * Matrix3 math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Matrix3Instance {
  private readonly handle: Raw.Matrix3
  private constructor(value: Raw.Matrix3) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Matrix3 {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Matrix3): Matrix3Instance {
    return new Matrix3Instance(value)
  }
  /** The Matrix3 m00. */
  public get m00(): number {
    return this.native.m00
  }
  /** The Matrix3 m01. */
  public get m01(): number {
    return this.native.m01
  }
  /** The Matrix3 m02. */
  public get m02(): number {
    return this.native.m02
  }
  /** The Matrix3 m10. */
  public get m10(): number {
    return this.native.m10
  }
  /** The Matrix3 m11. */
  public get m11(): number {
    return this.native.m11
  }
  /** The Matrix3 m12. */
  public get m12(): number {
    return this.native.m12
  }
  /** The Matrix3 m20. */
  public get m20(): number {
    return this.native.m20
  }
  /** The Matrix3 m21. */
  public get m21(): number {
    return this.native.m21
  }
  /** The Matrix3 m22. */
  public get m22(): number {
    return this.native.m22
  }
  /** 缩放系数。 */
  public get scale(): Vector3 {
    return Vector3Instance.wrap(this.native.scale)
  }
  /** 设置缩放系数。 */
  public set scale(value: Vector3) {
    this.native.scale = value.native
  }
  /** The Matrix3 transpose. */
  public get transpose(): Matrix3 {
    return Matrix3Instance.wrap(this.native.transpose)
  }
  /** The Matrix3 inverse. */
  public get inverse(): Matrix3 {
    return Matrix3Instance.wrap(this.native.inverse)
  }
  /** 各分量均为零的向量。 */
  public get ZERO(): Matrix3 {
    return Matrix3Instance.wrap(this.native.ZERO)
  }
  /** The Matrix3 IDENTITY. */
  public get IDENTITY(): Matrix3 {
    return Matrix3Instance.wrap(this.native.IDENTITY)
  }
  /** 设置当前对象的缩放系数。 */
  public SetScale(scale: Vector3): void {
    const [result] = this.native.SetScale(scale.native)
    checkSdkReturn(result, 'Matrix3:SetScale .emmylua/Matrix3.d.lua:39 #1', { kind: 'nil' })
  }
  /** Scale on Matrix3. */
  public Scale(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Scale(), 'Matrix3:Scale .emmylua/Matrix3.d.lua:46 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** 返回转置后的矩阵。 */
  public Transpose(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(this.native.Transpose(), 'Matrix3:Transpose .emmylua/Matrix3.d.lua:49 #1', {
        kind: 'Matrix3',
        classes: ['Matrix3'],
      }),
    )
  }
  /** 返回按指定分量缩放后的副本。 */
  public Scaled(scale: Vector3): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.Scaled(scale.native),
        'Matrix3:Scaled .emmylua/Matrix3.d.lua:53 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** 比较两个值是否相等。 */
  public Equals(rhs: Matrix3): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Matrix3:Equals .emmylua/Matrix3.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
  /** 返回当前值的逆。 */
  public Inverse(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(this.native.Inverse(), 'Matrix3:Inverse .emmylua/Matrix3.d.lua:60 #1', {
        kind: 'Matrix3',
        classes: ['Matrix3'],
      }),
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(this.native.ToString(), 'Matrix3:ToString .emmylua/Matrix3.d.lua:63 #1', {
      kind: 'string',
    })
  }
  /** 从已有的 Matrix3 创建副本。 */
  public static new(...args: [matrix: Matrix3]): Matrix3
  /** 用 v00、v01、v02、v10、v11、v12、v20、v21、v22 创建 Matrix3。 */
  public static new(
    ...args: [
      v00: number,
      v01: number,
      v02: number,
      v10: number,
      v11: number,
      v12: number,
      v20: number,
      v21: number,
      v22: number,
    ]
  ): Matrix3
  /** 创建使用默认参数的 Matrix3。 */
  public static new(...args: []): Matrix3
  public static new(
    ...args:
      | [matrix: Matrix3]
      | [
          v00: number,
          v01: number,
          v02: number,
          v10: number,
          v11: number,
          v12: number,
          v20: number,
          v21: number,
          v22: number,
        ]
      | []
  ): Matrix3 {
    switch (args.length) {
      case 0: {
        return Matrix3Instance.wrap(
          checkSdkReturn(Raw.Matrix3.new(), 'Matrix3.new .emmylua/Matrix3.d.lua:35 #1', {
            kind: 'Matrix3',
            classes: ['Matrix3'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        return Matrix3Instance.wrap(
          checkSdkReturn(Raw.Matrix3.new(v0.native), 'Matrix3.new .emmylua/Matrix3.d.lua:31 #1', {
            kind: 'Matrix3',
            classes: ['Matrix3'],
          }),
        )
      }
      case 9: {
        const [v0, v1, v2, v3, v4, v5, v6, v7, v8] = args
        return Matrix3Instance.wrap(
          checkSdkReturn(
            Raw.Matrix3.new(v0, v1, v2, v3, v4, v5, v6, v7, v8),
            'Matrix3.new .emmylua/Matrix3.d.lua:33 #1',
            { kind: 'Matrix3', classes: ['Matrix3'] },
          ),
        )
      }
    }
  }
  /** Set Matrix3 scale by scale. */
  public SetScaleByScale(scale: number): void {
    const [result] = this.native.SetScale(scale)
    checkSdkReturn(result, 'Matrix3:SetScale .emmylua/Matrix3.d.lua:43 #1', {
      kind: 'nil',
    })
  }
}
/** 以 Matrix3Instance 访问 Matrix3 的属性和实例方法。 */
export type Matrix3 = Matrix3Instance
/** 从已有的 Matrix3 创建副本。 */
export function Matrix3(...args: [matrix: Matrix3]): Matrix3
/** 用 v00、v01、v02、v10、v11、v12、v20、v21、v22 创建 Matrix3。 */
export function Matrix3(
  ...args: [
    v00: number,
    v01: number,
    v02: number,
    v10: number,
    v11: number,
    v12: number,
    v20: number,
    v21: number,
    v22: number,
  ]
): Matrix3
/** 创建使用默认参数的 Matrix3。 */
export function Matrix3(...args: []): Matrix3
export function Matrix3(
  ...args:
    | [matrix: Matrix3]
    | [
        v00: number,
        v01: number,
        v02: number,
        v10: number,
        v11: number,
        v12: number,
        v20: number,
        v21: number,
        v22: number,
      ]
    | []
): Matrix3 {
  switch (args.length) {
    case 0: {
      return Matrix3Instance.wrap(
        checkSdkReturn(Raw.Matrix3(), 'Matrix3 .emmylua/Matrix3.d.lua:8 #1', {
          kind: 'Matrix3',
          classes: ['Matrix3'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      return Matrix3Instance.wrap(
        checkSdkReturn(Raw.Matrix3(v0.native), 'Matrix3 .emmylua/Matrix3.d.lua:6 #1', {
          kind: 'Matrix3',
          classes: ['Matrix3'],
        }),
      )
    }
    case 9: {
      const [v0, v1, v2, v3, v4, v5, v6, v7, v8] = args
      return Matrix3Instance.wrap(
        checkSdkReturn(
          Raw.Matrix3(v0, v1, v2, v3, v4, v5, v6, v7, v8),
          'Matrix3 .emmylua/Matrix3.d.lua:7 #1',
          { kind: 'Matrix3', classes: ['Matrix3'] },
        ),
      )
    }
  }
}

/**
 * Matrix3x4 math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Matrix3x4Instance {
  private readonly handle: Raw.Matrix3x4
  private constructor(value: Raw.Matrix3x4) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Matrix3x4 {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Matrix3x4): Matrix3x4Instance {
    return new Matrix3x4Instance(value)
  }
  /** The Matrix3x4 m00. */
  public get m00(): number {
    return this.native.m00
  }
  /** The Matrix3x4 m01. */
  public get m01(): number {
    return this.native.m01
  }
  /** The Matrix3x4 m02. */
  public get m02(): number {
    return this.native.m02
  }
  /** The Matrix3x4 m03. */
  public get m03(): number {
    return this.native.m03
  }
  /** The Matrix3x4 m10. */
  public get m10(): number {
    return this.native.m10
  }
  /** The Matrix3x4 m11. */
  public get m11(): number {
    return this.native.m11
  }
  /** The Matrix3x4 m12. */
  public get m12(): number {
    return this.native.m12
  }
  /** The Matrix3x4 m13. */
  public get m13(): number {
    return this.native.m13
  }
  /** The Matrix3x4 m20. */
  public get m20(): number {
    return this.native.m20
  }
  /** The Matrix3x4 m21. */
  public get m21(): number {
    return this.native.m21
  }
  /** The Matrix3x4 m22. */
  public get m22(): number {
    return this.native.m22
  }
  /** The Matrix3x4 m23. */
  public get m23(): number {
    return this.native.m23
  }
  /** The Matrix3x4 rotation matrix. */
  public get rotationMatrix(): Matrix3 {
    return Matrix3Instance.wrap(this.native.rotationMatrix)
  }
  /** The Matrix3x4 translation. */
  public get translation(): Vector3 {
    return Vector3Instance.wrap(this.native.translation)
  }
  /** Set the Matrix3x4 translation. */
  public set translation(value: Vector3) {
    this.native.translation = value.native
  }
  /** 相对父级的旋转。 */
  public get rotation(): Quaternion {
    return QuaternionInstance.wrap(this.native.rotation)
  }
  /** 缩放系数。 */
  public get scale(): Vector3 {
    return Vector3Instance.wrap(this.native.scale)
  }
  /** 设置缩放系数。 */
  public set scale(value: Vector3) {
    this.native.scale = value.native
  }
  /** 各分量均为零的向量。 */
  public get ZERO(): Matrix3x4 {
    return Matrix3x4Instance.wrap(this.native.ZERO)
  }
  /** The Matrix3x4 IDENTITY. */
  public get IDENTITY(): Matrix3x4 {
    return Matrix3x4Instance.wrap(this.native.IDENTITY)
  }
  /** Set Matrix3x4 translation. */
  public SetTranslation(translation: Vector3): void {
    const [result] = this.native.SetTranslation(translation.native)
    checkSdkReturn(result, 'Matrix3x4:SetTranslation .emmylua/Matrix3x4.d.lua:59 #1', {
      kind: 'nil',
    })
  }
  /** 设置当前对象的旋转。 */
  public SetRotation(rotation: Matrix3): void {
    const [result] = this.native.SetRotation(rotation.native)
    checkSdkReturn(result, 'Matrix3x4:SetRotation .emmylua/Matrix3x4.d.lua:63 #1', { kind: 'nil' })
  }
  /** 设置当前对象的缩放系数。 */
  public SetScale(scale: Vector3): void {
    const [result] = this.native.SetScale(scale.native)
    checkSdkReturn(result, 'Matrix3x4:SetScale .emmylua/Matrix3x4.d.lua:67 #1', { kind: 'nil' })
  }
  /** Convert to matrix3. */
  public ToMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.ToMatrix3(),
        'Matrix3x4:ToMatrix3 .emmylua/Matrix3x4.d.lua:74 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** Convert to matrix4. */
  public ToMatrix4(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(
        this.native.ToMatrix4(),
        'Matrix3x4:ToMatrix4 .emmylua/Matrix3x4.d.lua:77 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  /** Rotation matrix on Matrix3x4. */
  public RotationMatrix(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.RotationMatrix(),
        'Matrix3x4:RotationMatrix .emmylua/Matrix3x4.d.lua:80 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** Translation on Matrix3x4. */
  public Translation(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.Translation(),
        'Matrix3x4:Translation .emmylua/Matrix3x4.d.lua:83 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Rotation on Matrix3x4. */
  public Rotation(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(this.native.Rotation(), 'Matrix3x4:Rotation .emmylua/Matrix3x4.d.lua:86 #1', {
        kind: 'Quaternion',
        classes: ['Quaternion'],
      }),
    )
  }
  /** Scale on Matrix3x4. */
  public Scale(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Scale(), 'Matrix3x4:Scale .emmylua/Matrix3x4.d.lua:89 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** 比较两个值是否相等。 */
  public Equals(rhs: Matrix3x4): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Matrix3x4:Equals .emmylua/Matrix3x4.d.lua:93 #1',
      { kind: 'boolean' },
    )
  }
  /** 将变换矩阵分解为平移、旋转和缩放。 */
  public Decompose(translation: Vector3, rotation: Quaternion, scale: Vector3): void {
    const [result] = this.native.Decompose(translation.native, rotation.native, scale.native)
    checkSdkReturn(result, 'Matrix3x4:Decompose .emmylua/Matrix3x4.d.lua:99 #1', { kind: 'nil' })
  }
  /** 返回当前值的逆。 */
  public Inverse(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(this.native.Inverse(), 'Matrix3x4:Inverse .emmylua/Matrix3x4.d.lua:102 #1', {
        kind: 'Matrix3x4',
        classes: ['Matrix3x4'],
      }),
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'Matrix3x4:ToString .emmylua/Matrix3x4.d.lua:105 #1',
      { kind: 'string' },
    )
  }
  /** 从已有的 Matrix3x4 创建副本。 */
  public static new(...args: [matrix: Matrix3x4]): Matrix3x4
  /** 用 matrix 创建 Matrix3x4。 */
  public static new(...args: [matrix: Matrix3]): Matrix3x4
  /** 用 matrix 创建 Matrix3x4。 */
  public static new(...args: [matrix: Matrix4]): Matrix3x4
  /** 用 v00、v01、v02、v03、v10、v11、v12、v13、v20、v21、v22、v23 创建 Matrix3x4。 */
  public static new(
    ...args: [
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
    ]
  ): Matrix3x4
  /** 用 translation、rotation、scale 创建 Matrix3x4。 */
  public static new(...args: [translation: Vector3, rotation: Quaternion, scale: number]): Matrix3x4
  /** 用 translation、rotation、scale 创建 Matrix3x4。 */
  public static new(
    ...args: [translation: Vector3, rotation: Quaternion, scale: Vector3]
  ): Matrix3x4
  /** 创建使用默认参数的 Matrix3x4。 */
  public static new(...args: []): Matrix3x4
  public static new(
    ...args:
      | [matrix: Matrix3x4]
      | [matrix: Matrix3]
      | [matrix: Matrix4]
      | [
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
        ]
      | [translation: Vector3, rotation: Quaternion, scale: number]
      | [translation: Vector3, rotation: Quaternion, scale: Vector3]
      | []
  ): Matrix3x4 {
    switch (args.length) {
      case 0: {
        return Matrix3x4Instance.wrap(
          checkSdkReturn(Raw.Matrix3x4.new(), 'Matrix3x4.new .emmylua/Matrix3x4.d.lua:55 #1', {
            kind: 'Matrix3x4',
            classes: ['Matrix3x4'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        if (v0 instanceof Matrix3x4Instance)
          return Matrix3x4Instance.wrap(
            checkSdkReturn(
              Raw.Matrix3x4.new(v0.native),
              'Matrix3x4.new .emmylua/Matrix3x4.d.lua:43 #1',
              { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
            ),
          )
        if (v0 instanceof Matrix3Instance)
          return Matrix3x4Instance.wrap(
            checkSdkReturn(
              Raw.Matrix3x4.new(v0.native),
              'Matrix3x4.new .emmylua/Matrix3x4.d.lua:45 #1',
              { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
            ),
          )
        return Matrix3x4Instance.wrap(
          checkSdkReturn(
            Raw.Matrix3x4.new(v0.native),
            'Matrix3x4.new .emmylua/Matrix3x4.d.lua:47 #1',
            { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
          ),
        )
      }
      case 3: {
        const [v0, v1, v2] = args
        if (typeof v2 === 'number')
          return Matrix3x4Instance.wrap(
            checkSdkReturn(
              Raw.Matrix3x4.new(v0.native, v1.native, v2),
              'Matrix3x4.new .emmylua/Matrix3x4.d.lua:51 #1',
              { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
            ),
          )
        return Matrix3x4Instance.wrap(
          checkSdkReturn(
            Raw.Matrix3x4.new(v0.native, v1.native, v2.native),
            'Matrix3x4.new .emmylua/Matrix3x4.d.lua:53 #1',
            { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
          ),
        )
      }
      case 12: {
        const [v0, v1, v2, v3, v4, v5, v6, v7, v8, v9, v10, v11] = args
        return Matrix3x4Instance.wrap(
          checkSdkReturn(
            Raw.Matrix3x4.new(v0, v1, v2, v3, v4, v5, v6, v7, v8, v9, v10, v11),
            'Matrix3x4.new .emmylua/Matrix3x4.d.lua:49 #1',
            { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
          ),
        )
      }
    }
  }
  /** Set Matrix3x4 scale by scale. */
  public SetScaleByScale(scale: number): void {
    const [result] = this.native.SetScale(scale)
    checkSdkReturn(result, 'Matrix3x4:SetScale .emmylua/Matrix3x4.d.lua:71 #1', { kind: 'nil' })
  }
}
/** 以 Matrix3x4Instance 访问 Matrix3x4 的属性和实例方法。 */
export type Matrix3x4 = Matrix3x4Instance
/** 从已有的 Matrix3x4 创建副本。 */
export function Matrix3x4(...args: [matrix: Matrix3x4]): Matrix3x4
/** 用 matrix 创建 Matrix3x4。 */
export function Matrix3x4(...args: [matrix: Matrix3]): Matrix3x4
/** 用 matrix 创建 Matrix3x4。 */
export function Matrix3x4(...args: [matrix: Matrix4]): Matrix3x4
/** 用 v00、v01、v02、v03、v10、v11、v12、v13、v20、v21、v22、v23 创建 Matrix3x4。 */
export function Matrix3x4(
  ...args: [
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
  ]
): Matrix3x4
/** 用 translation、rotation、scale 创建 Matrix3x4。 */
export function Matrix3x4(
  ...args: [translation: Vector3, rotation: Quaternion, scale: number]
): Matrix3x4
/** 用 translation、rotation、scale 创建 Matrix3x4。 */
export function Matrix3x4(
  ...args: [translation: Vector3, rotation: Quaternion, scale: Vector3]
): Matrix3x4
/** 创建使用默认参数的 Matrix3x4。 */
export function Matrix3x4(...args: []): Matrix3x4
export function Matrix3x4(
  ...args:
    | [matrix: Matrix3x4]
    | [matrix: Matrix3]
    | [matrix: Matrix4]
    | [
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
      ]
    | [translation: Vector3, rotation: Quaternion, scale: number]
    | [translation: Vector3, rotation: Quaternion, scale: Vector3]
    | []
): Matrix3x4 {
  switch (args.length) {
    case 0: {
      return Matrix3x4Instance.wrap(
        checkSdkReturn(Raw.Matrix3x4(), 'Matrix3x4 .emmylua/Matrix3x4.d.lua:12 #1', {
          kind: 'Matrix3x4',
          classes: ['Matrix3x4'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      if (v0 instanceof Matrix3x4Instance)
        return Matrix3x4Instance.wrap(
          checkSdkReturn(Raw.Matrix3x4(v0.native), 'Matrix3x4 .emmylua/Matrix3x4.d.lua:6 #1', {
            kind: 'Matrix3x4',
            classes: ['Matrix3x4'],
          }),
        )
      if (v0 instanceof Matrix3Instance)
        return Matrix3x4Instance.wrap(
          checkSdkReturn(Raw.Matrix3x4(v0.native), 'Matrix3x4 .emmylua/Matrix3x4.d.lua:7 #1', {
            kind: 'Matrix3x4',
            classes: ['Matrix3x4'],
          }),
        )
      return Matrix3x4Instance.wrap(
        checkSdkReturn(Raw.Matrix3x4(v0.native), 'Matrix3x4 .emmylua/Matrix3x4.d.lua:8 #1', {
          kind: 'Matrix3x4',
          classes: ['Matrix3x4'],
        }),
      )
    }
    case 3: {
      const [v0, v1, v2] = args
      if (typeof v2 === 'number')
        return Matrix3x4Instance.wrap(
          checkSdkReturn(
            Raw.Matrix3x4(v0.native, v1.native, v2),
            'Matrix3x4 .emmylua/Matrix3x4.d.lua:10 #1',
            { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
          ),
        )
      return Matrix3x4Instance.wrap(
        checkSdkReturn(
          Raw.Matrix3x4(v0.native, v1.native, v2.native),
          'Matrix3x4 .emmylua/Matrix3x4.d.lua:11 #1',
          { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
        ),
      )
    }
    case 12: {
      const [v0, v1, v2, v3, v4, v5, v6, v7, v8, v9, v10, v11] = args
      return Matrix3x4Instance.wrap(
        checkSdkReturn(
          Raw.Matrix3x4(v0, v1, v2, v3, v4, v5, v6, v7, v8, v9, v10, v11),
          'Matrix3x4 .emmylua/Matrix3x4.d.lua:9 #1',
          { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
        ),
      )
    }
  }
}

/**
 * Matrix4 math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class Matrix4Instance {
  private readonly handle: Raw.Matrix4
  private constructor(value: Raw.Matrix4) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Matrix4 {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Matrix4): Matrix4Instance {
    return new Matrix4Instance(value)
  }
  /** The Matrix4 m00. */
  public get m00(): number {
    return this.native.m00
  }
  /** The Matrix4 m01. */
  public get m01(): number {
    return this.native.m01
  }
  /** The Matrix4 m02. */
  public get m02(): number {
    return this.native.m02
  }
  /** The Matrix4 m03. */
  public get m03(): number {
    return this.native.m03
  }
  /** The Matrix4 m10. */
  public get m10(): number {
    return this.native.m10
  }
  /** The Matrix4 m11. */
  public get m11(): number {
    return this.native.m11
  }
  /** The Matrix4 m12. */
  public get m12(): number {
    return this.native.m12
  }
  /** The Matrix4 m13. */
  public get m13(): number {
    return this.native.m13
  }
  /** The Matrix4 m20. */
  public get m20(): number {
    return this.native.m20
  }
  /** The Matrix4 m21. */
  public get m21(): number {
    return this.native.m21
  }
  /** The Matrix4 m22. */
  public get m22(): number {
    return this.native.m22
  }
  /** The Matrix4 m23. */
  public get m23(): number {
    return this.native.m23
  }
  /** The Matrix4 m30. */
  public get m30(): number {
    return this.native.m30
  }
  /** The Matrix4 m31. */
  public get m31(): number {
    return this.native.m31
  }
  /** The Matrix4 m32. */
  public get m32(): number {
    return this.native.m32
  }
  /** The Matrix4 m33. */
  public get m33(): number {
    return this.native.m33
  }
  /** The Matrix4 rotation matrix. */
  public get rotationMatrix(): Matrix3 {
    return Matrix3Instance.wrap(this.native.rotationMatrix)
  }
  /** The Matrix4 translation. */
  public get translation(): Vector3 {
    return Vector3Instance.wrap(this.native.translation)
  }
  /** Set the Matrix4 translation. */
  public set translation(value: Vector3) {
    this.native.translation = value.native
  }
  /** 相对父级的旋转。 */
  public get rotation(): Quaternion {
    return QuaternionInstance.wrap(this.native.rotation)
  }
  /** 缩放系数。 */
  public get scale(): Vector3 {
    return Vector3Instance.wrap(this.native.scale)
  }
  /** 设置缩放系数。 */
  public set scale(value: Vector3) {
    this.native.scale = value.native
  }
  /** The Matrix4 transpose. */
  public get transpose(): Matrix4 {
    return Matrix4Instance.wrap(this.native.transpose)
  }
  /** The Matrix4 inverse. */
  public get inverse(): Matrix4 {
    return Matrix4Instance.wrap(this.native.inverse)
  }
  /** 各分量均为零的向量。 */
  public get ZERO(): Matrix4 {
    return Matrix4Instance.wrap(this.native.ZERO)
  }
  /** The Matrix4 IDENTITY. */
  public get IDENTITY(): Matrix4 {
    return Matrix4Instance.wrap(this.native.IDENTITY)
  }
  /** Set Matrix4 translation. */
  public SetTranslation(translation: Vector3): void {
    const [result] = this.native.SetTranslation(translation.native)
    checkSdkReturn(result, 'Matrix4:SetTranslation .emmylua/Matrix4.d.lua:54 #1', { kind: 'nil' })
  }
  /** 设置当前对象的旋转。 */
  public SetRotation(rotation: Matrix3): void {
    const [result] = this.native.SetRotation(rotation.native)
    checkSdkReturn(result, 'Matrix4:SetRotation .emmylua/Matrix4.d.lua:58 #1', { kind: 'nil' })
  }
  /** 设置当前对象的缩放系数。 */
  public SetScale(scale: Vector3): void {
    const [result] = this.native.SetScale(scale.native)
    checkSdkReturn(result, 'Matrix4:SetScale .emmylua/Matrix4.d.lua:62 #1', { kind: 'nil' })
  }
  /** Convert to matrix3. */
  public ToMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(this.native.ToMatrix3(), 'Matrix4:ToMatrix3 .emmylua/Matrix4.d.lua:69 #1', {
        kind: 'Matrix3',
        classes: ['Matrix3'],
      }),
    )
  }
  /** Rotation matrix on Matrix4. */
  public RotationMatrix(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.RotationMatrix(),
        'Matrix4:RotationMatrix .emmylua/Matrix4.d.lua:72 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  /** Translation on Matrix4. */
  public Translation(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.Translation(),
        'Matrix4:Translation .emmylua/Matrix4.d.lua:75 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Rotation on Matrix4. */
  public Rotation(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(this.native.Rotation(), 'Matrix4:Rotation .emmylua/Matrix4.d.lua:78 #1', {
        kind: 'Quaternion',
        classes: ['Quaternion'],
      }),
    )
  }
  /** Scale on Matrix4. */
  public Scale(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Scale(), 'Matrix4:Scale .emmylua/Matrix4.d.lua:81 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** 返回转置后的矩阵。 */
  public Transpose(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(this.native.Transpose(), 'Matrix4:Transpose .emmylua/Matrix4.d.lua:84 #1', {
        kind: 'Matrix4',
        classes: ['Matrix4'],
      }),
    )
  }
  /** 比较两个值是否相等。 */
  public Equals(rhs: Matrix4): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Matrix4:Equals .emmylua/Matrix4.d.lua:88 #1',
      { kind: 'boolean' },
    )
  }
  /** 将变换矩阵分解为平移、旋转和缩放。 */
  public Decompose(translation: Vector3, rotation: Quaternion, scale: Vector3): void {
    const [result] = this.native.Decompose(translation.native, rotation.native, scale.native)
    checkSdkReturn(result, 'Matrix4:Decompose .emmylua/Matrix4.d.lua:94 #1', { kind: 'nil' })
  }
  /** 返回当前值的逆。 */
  public Inverse(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(this.native.Inverse(), 'Matrix4:Inverse .emmylua/Matrix4.d.lua:97 #1', {
        kind: 'Matrix4',
        classes: ['Matrix4'],
      }),
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'Matrix4:ToString .emmylua/Matrix4.d.lua:100 #1',
      { kind: 'string' },
    )
  }
  /** 从已有的 Matrix4 创建副本。 */
  public static new(...args: [matrix: Matrix4]): Matrix4
  /** 用 matrix 创建 Matrix4。 */
  public static new(...args: [matrix: Matrix3]): Matrix4
  /** 用 v00、v01、v02、v03、v10、v11、v12、v13、v20、v21、v22、v23、v30、v31、v32、v33 创建 Matrix4。 */
  public static new(
    ...args: [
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
      v33: number,
    ]
  ): Matrix4
  /** 创建使用默认参数的 Matrix4。 */
  public static new(...args: []): Matrix4
  public static new(
    ...args:
      | [matrix: Matrix4]
      | [matrix: Matrix3]
      | [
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
          v33: number,
        ]
      | []
  ): Matrix4 {
    switch (args.length) {
      case 0: {
        return Matrix4Instance.wrap(
          checkSdkReturn(Raw.Matrix4.new(), 'Matrix4.new .emmylua/Matrix4.d.lua:50 #1', {
            kind: 'Matrix4',
            classes: ['Matrix4'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        if (v0 instanceof Matrix4Instance)
          return Matrix4Instance.wrap(
            checkSdkReturn(Raw.Matrix4.new(v0.native), 'Matrix4.new .emmylua/Matrix4.d.lua:44 #1', {
              kind: 'Matrix4',
              classes: ['Matrix4'],
            }),
          )
        return Matrix4Instance.wrap(
          checkSdkReturn(Raw.Matrix4.new(v0.native), 'Matrix4.new .emmylua/Matrix4.d.lua:46 #1', {
            kind: 'Matrix4',
            classes: ['Matrix4'],
          }),
        )
      }
      case 16: {
        const [v0, v1, v2, v3, v4, v5, v6, v7, v8, v9, v10, v11, v12, v13, v14, v15] = args
        return Matrix4Instance.wrap(
          checkSdkReturn(
            Raw.Matrix4.new(v0, v1, v2, v3, v4, v5, v6, v7, v8, v9, v10, v11, v12, v13, v14, v15),
            'Matrix4.new .emmylua/Matrix4.d.lua:48 #1',
            { kind: 'Matrix4', classes: ['Matrix4'] },
          ),
        )
      }
    }
  }
  /** Set Matrix4 scale by scale. */
  public SetScaleByScale(scale: number): void {
    const [result] = this.native.SetScale(scale)
    checkSdkReturn(result, 'Matrix4:SetScale .emmylua/Matrix4.d.lua:66 #1', {
      kind: 'nil',
    })
  }
}
/** 以 Matrix4Instance 访问 Matrix4 的属性和实例方法。 */
export type Matrix4 = Matrix4Instance
/** 从已有的 Matrix4 创建副本。 */
export function Matrix4(...args: [matrix: Matrix4]): Matrix4
/** 用 matrix 创建 Matrix4。 */
export function Matrix4(...args: [matrix: Matrix3]): Matrix4
/** 用 v00、v01、v02、v03、v10、v11、v12、v13、v20、v21、v22、v23、v30、v31、v32、v33 创建 Matrix4。 */
export function Matrix4(
  ...args: [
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
    v33: number,
  ]
): Matrix4
/** 创建使用默认参数的 Matrix4。 */
export function Matrix4(...args: []): Matrix4
export function Matrix4(
  ...args:
    | [matrix: Matrix4]
    | [matrix: Matrix3]
    | [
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
        v33: number,
      ]
    | []
): Matrix4 {
  switch (args.length) {
    case 0: {
      return Matrix4Instance.wrap(
        checkSdkReturn(Raw.Matrix4(), 'Matrix4 .emmylua/Matrix4.d.lua:9 #1', {
          kind: 'Matrix4',
          classes: ['Matrix4'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      if (v0 instanceof Matrix4Instance)
        return Matrix4Instance.wrap(
          checkSdkReturn(Raw.Matrix4(v0.native), 'Matrix4 .emmylua/Matrix4.d.lua:6 #1', {
            kind: 'Matrix4',
            classes: ['Matrix4'],
          }),
        )
      return Matrix4Instance.wrap(
        checkSdkReturn(Raw.Matrix4(v0.native), 'Matrix4 .emmylua/Matrix4.d.lua:7 #1', {
          kind: 'Matrix4',
          classes: ['Matrix4'],
        }),
      )
    }
    case 16: {
      const [v0, v1, v2, v3, v4, v5, v6, v7, v8, v9, v10, v11, v12, v13, v14, v15] = args
      return Matrix4Instance.wrap(
        checkSdkReturn(
          Raw.Matrix4(v0, v1, v2, v3, v4, v5, v6, v7, v8, v9, v10, v11, v12, v13, v14, v15),
          'Matrix4 .emmylua/Matrix4.d.lua:8 #1',
          { kind: 'Matrix4', classes: ['Matrix4'] },
        ),
      )
    }
  }
}

/**
 * 以最小和最大坐标表示的二维矩形。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RectInstance {
  private readonly handle: Raw.Rect
  private constructor(value: Raw.Rect) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Rect {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Rect): RectInstance {
    return new RectInstance(value)
  }
  /** The Rect min. */
  public get min(): Vector2 {
    return Vector2Instance.wrap(this.native.min)
  }
  /** The Rect max. */
  public get max(): Vector2 {
    return Vector2Instance.wrap(this.native.max)
  }
  /** The Rect FULL. */
  public get FULL(): Rect {
    return RectInstance.wrap(this.native.FULL)
  }
  /** The Rect POSITIVE. */
  public get POSITIVE(): Rect {
    return RectInstance.wrap(this.native.POSITIVE)
  }
  /** 各分量均为零的向量。 */
  public get ZERO(): Rect {
    return RectInstance.wrap(this.native.ZERO)
  }
  /** The Rect center. */
  public get center(): Vector2 {
    return Vector2Instance.wrap(this.native.center)
  }
  /** 尺寸或大小。 */
  public get size(): Vector2 {
    return Vector2Instance.wrap(this.native.size)
  }
  /** The Rect half size. */
  public get halfSize(): Vector2 {
    return Vector2Instance.wrap(this.native.halfSize)
  }
  /** Define on Rect using rect. */
  public Define(rect: Rect): void {
    const [result] = this.native.Define(rect.native)
    checkSdkReturn(result, 'Rect:Define .emmylua/Rect.d.lua:34 #1', {
      kind: 'nil',
    })
  }
  /** 扩展当前边界，使其包含给定对象。 */
  public Merge(point: Vector2): void {
    const [result] = this.native.Merge(point.native)
    checkSdkReturn(result, 'Rect:Merge .emmylua/Rect.d.lua:47 #1', {
      kind: 'nil',
    })
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'Rect:Clear .emmylua/Rect.d.lua:54 #1', { kind: 'nil' })
  }
  /** Clip on Rect using rect. */
  public Clip(rect: Rect): void {
    const [result] = this.native.Clip(rect.native)
    checkSdkReturn(result, 'Rect:Clip .emmylua/Rect.d.lua:58 #1', {
      kind: 'nil',
    })
  }
  /** Defined on Rect. */
  public Defined(): boolean {
    return checkSdkReturn(this.native.Defined(), 'Rect:Defined .emmylua/Rect.d.lua:61 #1', {
      kind: 'boolean',
    })
  }
  /** Center on Rect. */
  public Center(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.Center(), 'Rect:Center .emmylua/Rect.d.lua:64 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  /** Size on Rect. */
  public Size(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.Size(), 'Rect:Size .emmylua/Rect.d.lua:67 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  /** Half size on Rect. */
  public HalfSize(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.HalfSize(), 'Rect:HalfSize .emmylua/Rect.d.lua:70 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  /** 比较两个值是否相等。 */
  public Equals(rhs: Rect): boolean {
    return checkSdkReturn(this.native.Equals(rhs.native), 'Rect:Equals .emmylua/Rect.d.lua:74 #1', {
      kind: 'boolean',
    })
  }
  /** 判断几何对象相对于 Rect 的空间关系，返回相交分类。 */
  public IsInside(point: Vector2): number {
    return checkSdkReturn(
      this.native.IsInside(point.native),
      'Rect:IsInside .emmylua/Rect.d.lua:78 #1',
      { kind: 'integer' },
    )
  }
  /** Convert to vector4. */
  public ToVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(this.native.ToVector4(), 'Rect:ToVector4 .emmylua/Rect.d.lua:85 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(this.native.ToString(), 'Rect:ToString .emmylua/Rect.d.lua:88 #1', {
      kind: 'string',
    })
  }
  /** 从已有的 Rect 创建副本。 */
  public static new(...args: [rect: Rect]): Rect
  /** 用 min、max 创建 Rect。 */
  public static new(...args: [min: Vector2, max: Vector2]): Rect
  /** 用 left、top、right、bottom 创建 Rect。 */
  public static new(...args: [left: number, top: number, right: number, bottom: number]): Rect
  /** 用 vector 创建 Rect。 */
  public static new(...args: [vector: Vector4]): Rect
  /** 创建使用默认参数的 Rect。 */
  public static new(...args: []): Rect
  public static new(
    ...args:
      | [rect: Rect]
      | [min: Vector2, max: Vector2]
      | [left: number, top: number, right: number, bottom: number]
      | [vector: Vector4]
      | []
  ): Rect {
    switch (args.length) {
      case 0: {
        return RectInstance.wrap(
          checkSdkReturn(Raw.Rect.new(), 'Rect.new .emmylua/Rect.d.lua:30 #1', {
            kind: 'Rect',
            classes: ['Rect'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        if (v0 instanceof RectInstance)
          return RectInstance.wrap(
            checkSdkReturn(Raw.Rect.new(v0.native), 'Rect.new .emmylua/Rect.d.lua:22 #1', {
              kind: 'Rect',
              classes: ['Rect'],
            }),
          )
        return RectInstance.wrap(
          checkSdkReturn(Raw.Rect.new(v0.native), 'Rect.new .emmylua/Rect.d.lua:28 #1', {
            kind: 'Rect',
            classes: ['Rect'],
          }),
        )
      }
      case 2: {
        const [v0, v1] = args
        return RectInstance.wrap(
          checkSdkReturn(Raw.Rect.new(v0.native, v1.native), 'Rect.new .emmylua/Rect.d.lua:24 #1', {
            kind: 'Rect',
            classes: ['Rect'],
          }),
        )
      }
      case 4: {
        const [v0, v1, v2, v3] = args
        return RectInstance.wrap(
          checkSdkReturn(Raw.Rect.new(v0, v1, v2, v3), 'Rect.new .emmylua/Rect.d.lua:26 #1', {
            kind: 'Rect',
            classes: ['Rect'],
          }),
        )
      }
    }
  }
  /** Define Rect by vector2 and vector2. */
  public DefineByVector2AndVector2(min: Vector2, max: Vector2): void {
    const [result] = this.native.Define(min.native, max.native)
    checkSdkReturn(result, 'Rect:Define .emmylua/Rect.d.lua:39 #1', { kind: 'nil' })
  }
  /** Define Rect by vector2. */
  public DefineByVector2(point: Vector2): void {
    const [result] = this.native.Define(point.native)
    checkSdkReturn(result, 'Rect:Define .emmylua/Rect.d.lua:43 #1', {
      kind: 'nil',
    })
  }
  /** Merge Rect by rect. */
  public MergeByRect(rect: Rect): void {
    const [result] = this.native.Merge(rect.native)
    checkSdkReturn(result, 'Rect:Merge .emmylua/Rect.d.lua:51 #1', {
      kind: 'nil',
    })
  }
  /** 判断几何对象相对于 Rect 的空间关系，返回相交分类。 */
  public IsInsideByRect(rect: Rect): number {
    return checkSdkReturn(
      this.native.IsInside(rect.native),
      'Rect:IsInside .emmylua/Rect.d.lua:82 #1',
      { kind: 'integer' },
    )
  }
}
/** 以最小和最大坐标表示的二维矩形。 */
export type Rect = RectInstance
/** 从已有的 Rect 创建副本。 */
export function Rect(...args: [rect: Rect]): Rect
/** 用 min、max 创建 Rect。 */
export function Rect(...args: [min: Vector2, max: Vector2]): Rect
/** 用 left、top、right、bottom 创建 Rect。 */
export function Rect(...args: [left: number, top: number, right: number, bottom: number]): Rect
/** 用 vector 创建 Rect。 */
export function Rect(...args: [vector: Vector4]): Rect
/** 创建使用默认参数的 Rect。 */
export function Rect(...args: []): Rect
export function Rect(
  ...args:
    | [rect: Rect]
    | [min: Vector2, max: Vector2]
    | [left: number, top: number, right: number, bottom: number]
    | [vector: Vector4]
    | []
): Rect {
  switch (args.length) {
    case 0: {
      return RectInstance.wrap(
        checkSdkReturn(Raw.Rect(), 'Rect .emmylua/Rect.d.lua:10 #1', {
          kind: 'Rect',
          classes: ['Rect'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      if (v0 instanceof RectInstance)
        return RectInstance.wrap(
          checkSdkReturn(Raw.Rect(v0.native), 'Rect .emmylua/Rect.d.lua:6 #1', {
            kind: 'Rect',
            classes: ['Rect'],
          }),
        )
      return RectInstance.wrap(
        checkSdkReturn(Raw.Rect(v0.native), 'Rect .emmylua/Rect.d.lua:9 #1', {
          kind: 'Rect',
          classes: ['Rect'],
        }),
      )
    }
    case 2: {
      const [v0, v1] = args
      return RectInstance.wrap(
        checkSdkReturn(Raw.Rect(v0.native, v1.native), 'Rect .emmylua/Rect.d.lua:7 #1', {
          kind: 'Rect',
          classes: ['Rect'],
        }),
      )
    }
    case 4: {
      const [v0, v1, v2, v3] = args
      return RectInstance.wrap(
        checkSdkReturn(Raw.Rect(v0, v1, v2, v3), 'Rect .emmylua/Rect.d.lua:8 #1', {
          kind: 'Rect',
          classes: ['Rect'],
        }),
      )
    }
  }
}

/**
 * 以左、上、右、下四个整数边界表示的矩形。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class IntRectInstance {
  private readonly handle: Raw.IntRect
  private constructor(value: Raw.IntRect) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.IntRect {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.IntRect): IntRectInstance {
    return new IntRectInstance(value)
  }
  /** 左边界。 */
  public get left(): number {
    return this.native.left
  }
  /** 设置左边界。 */
  public set left(value: number) {
    this.native.left = value
  }
  /** 上边界。 */
  public get top(): number {
    return this.native.top
  }
  /** 设置上边界。 */
  public set top(value: number) {
    this.native.top = value
  }
  /** 右边界。 */
  public get right(): number {
    return this.native.right
  }
  /** 设置右边界。 */
  public set right(value: number) {
    this.native.right = value
  }
  /** 下边界。 */
  public get bottom(): number {
    return this.native.bottom
  }
  /** 设置下边界。 */
  public set bottom(value: number) {
    this.native.bottom = value
  }
  /** 各分量均为零的向量。 */
  public get ZERO(): IntRect {
    return IntRectInstance.wrap(this.native.ZERO)
  }
  /** 尺寸或大小。 */
  public get size(): IntVector2 {
    return IntVector2Instance.wrap(this.native.size)
  }
  /** 宽度。 */
  public get width(): number {
    return this.native.width
  }
  /** 高度。 */
  public get height(): number {
    return this.native.height
  }
  /** Size on IntRect. */
  public Size(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(this.native.Size(), 'IntRect:Size .emmylua/Rect.d.lua:114 #1', {
        kind: 'IntVector2',
        classes: ['IntVector2'],
      }),
    )
  }
  /** Width on IntRect. */
  public Width(): number {
    return checkSdkReturn(this.native.Width(), 'IntRect:Width .emmylua/Rect.d.lua:117 #1', {
      kind: 'integer',
    })
  }
  /** Height on IntRect. */
  public Height(): number {
    return checkSdkReturn(this.native.Height(), 'IntRect:Height .emmylua/Rect.d.lua:120 #1', {
      kind: 'integer',
    })
  }
  /** 判断几何对象相对于 IntRect 的空间关系，返回相交分类。 */
  public IsInside(point: IntVector2): number {
    return checkSdkReturn(
      this.native.IsInside(point.native),
      'IntRect:IsInside .emmylua/Rect.d.lua:124 #1',
      { kind: 'integer' },
    )
  }
  /** Clip on IntRect using rect. */
  public Clip(rect: IntRect): void {
    const [result] = this.native.Clip(rect.native)
    checkSdkReturn(result, 'IntRect:Clip .emmylua/Rect.d.lua:128 #1', {
      kind: 'nil',
    })
  }
  /** 扩展当前边界，使其包含给定对象。 */
  public Merge(rect: IntRect): void {
    const [result] = this.native.Merge(rect.native)
    checkSdkReturn(result, 'IntRect:Merge .emmylua/Rect.d.lua:132 #1', {
      kind: 'nil',
    })
  }
  /** 用 left、top、right、bottom 创建 IntRect。 */
  public static new(left: number, top: number, right: number, bottom: number): IntRect
  /** 用 min、max 创建 IntRect。 */
  public static new(min: IntVector2, max: IntVector2): IntRect
  /** 创建使用默认参数的 IntRect。 */
  public static new(): IntRect
  public static new(
    ...args:
      | [left: number, top: number, right: number, bottom: number]
      | [min: IntVector2, max: IntVector2]
      | []
  ): IntRect {
    switch (args.length) {
      case 0: {
        return IntRectInstance.wrap(
          checkSdkReturn(Raw.IntRect.new(), 'IntRect.new .emmylua/Rect.d.lua:111 #1', {
            kind: 'IntRect',
            classes: ['IntRect'],
          }),
        )
      }
      case 2: {
        const [v0, v1] = args
        return IntRectInstance.wrap(
          checkSdkReturn(
            Raw.IntRect.new(v0.native, v1.native),
            'IntRect.new .emmylua/Rect.d.lua:109 #1',
            { kind: 'IntRect', classes: ['IntRect'] },
          ),
        )
      }
      case 4: {
        const [v0, v1, v2, v3] = args
        return IntRectInstance.wrap(
          checkSdkReturn(
            Raw.IntRect.new(v0, v1, v2, v3),
            'IntRect.new .emmylua/Rect.d.lua:107 #1',
            { kind: 'IntRect', classes: ['IntRect'] },
          ),
        )
      }
    }
  }
}
/** 以左、上、右、下四个整数边界表示的矩形。 */
export type IntRect = IntRectInstance
/** 用 left、top、right、bottom 创建 IntRect。 */
export function IntRect(left: number, top: number, right: number, bottom: number): IntRect
/** 用 min、max 创建 IntRect。 */
export function IntRect(min: IntVector2, max: IntVector2): IntRect
/** 创建使用默认参数的 IntRect。 */
export function IntRect(): IntRect
export function IntRect(
  ...args:
    | [left: number, top: number, right: number, bottom: number]
    | [min: IntVector2, max: IntVector2]
    | []
): IntRect {
  switch (args.length) {
    case 0: {
      return IntRectInstance.wrap(
        checkSdkReturn(Raw.IntRect(), 'IntRect .emmylua/Rect.d.lua:95 #1', {
          kind: 'IntRect',
          classes: ['IntRect'],
        }),
      )
    }
    case 2: {
      const [v0, v1] = args
      return IntRectInstance.wrap(
        checkSdkReturn(Raw.IntRect(v0.native, v1.native), 'IntRect .emmylua/Rect.d.lua:94 #1', {
          kind: 'IntRect',
          classes: ['IntRect'],
        }),
      )
    }
    case 4: {
      const [v0, v1, v2, v3] = args
      return IntRectInstance.wrap(
        checkSdkReturn(Raw.IntRect(v0, v1, v2, v3), 'IntRect .emmylua/Rect.d.lua:93 #1', {
          kind: 'IntRect',
          classes: ['IntRect'],
        }),
      )
    }
  }
}

/**
 * 与坐标轴对齐的三维包围盒。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class BoundingBoxInstance {
  private readonly handle: Raw.BoundingBox
  private constructor(value: Raw.BoundingBox) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.BoundingBox {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.BoundingBox): BoundingBoxInstance {
    return new BoundingBoxInstance(value)
  }
  /** The BoundingBox min. */
  public get min(): Vector3 {
    return Vector3Instance.wrap(this.native.min)
  }
  /** The BoundingBox max. */
  public get max(): Vector3 {
    return Vector3Instance.wrap(this.native.max)
  }
  /** The BoundingBox center. */
  public get center(): Vector3 {
    return Vector3Instance.wrap(this.native.center)
  }
  /** 尺寸或大小。 */
  public get size(): Vector3 {
    return Vector3Instance.wrap(this.native.size)
  }
  /** The BoundingBox half size. */
  public get halfSize(): Vector3 {
    return Vector3Instance.wrap(this.native.halfSize)
  }
  /** Define on BoundingBox using box. */
  public Define(box: BoundingBox): void {
    const [result] = this.native.Define(box.native)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:40 #1', { kind: 'nil' })
  }
  /** 扩展当前边界，使其包含给定对象。 */
  public Merge(point: Vector3): void {
    const [result] = this.native.Merge(point.native)
    checkSdkReturn(result, 'BoundingBox:Merge .emmylua/BoundingBox.d.lua:74 #1', { kind: 'nil' })
  }
  /** Clip on BoundingBox using box. */
  public Clip(box: BoundingBox): void {
    const [result] = this.native.Clip(box.native)
    checkSdkReturn(result, 'BoundingBox:Clip .emmylua/BoundingBox.d.lua:94 #1', { kind: 'nil' })
  }
  /** 将给定的变换应用到当前对象。 */
  public Transform(transform: Matrix3): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'BoundingBox:Transform .emmylua/BoundingBox.d.lua:98 #1', {
      kind: 'nil',
    })
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'BoundingBox:Clear .emmylua/BoundingBox.d.lua:105 #1', {
      kind: 'nil',
    })
  }
  /** Defined on BoundingBox. */
  public Defined(): boolean {
    return checkSdkReturn(
      this.native.Defined(),
      'BoundingBox:Defined .emmylua/BoundingBox.d.lua:108 #1',
      { kind: 'boolean' },
    )
  }
  /** Center on BoundingBox. */
  public Center(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Center(), 'BoundingBox:Center .emmylua/BoundingBox.d.lua:111 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** Size on BoundingBox. */
  public Size(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Size(), 'BoundingBox:Size .emmylua/BoundingBox.d.lua:114 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** Half size on BoundingBox. */
  public HalfSize(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.HalfSize(),
        'BoundingBox:HalfSize .emmylua/BoundingBox.d.lua:117 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** 返回应用指定变换后的副本。 */
  public Transformed(transform: Matrix3): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'BoundingBox:Transformed .emmylua/BoundingBox.d.lua:121 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  /** Projected on BoundingBox using projection. */
  public Projected(projection: Matrix4): Rect {
    return RectInstance.wrap(
      checkSdkReturn(
        this.native.Projected(projection.native),
        'BoundingBox:Projected .emmylua/BoundingBox.d.lua:129 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  /** 返回到指定点的距离。 */
  public DistanceToPoint(point: Vector3): number {
    return checkSdkReturn(
      this.native.DistanceToPoint(point.native),
      'BoundingBox:DistanceToPoint .emmylua/BoundingBox.d.lua:133 #1',
      { kind: 'number' },
    )
  }
  /** 判断几何对象相对于 BoundingBox 的空间关系，返回相交分类。 */
  public IsInside(point: Vector3): number {
    return checkSdkReturn(
      this.native.IsInside(point.native),
      'BoundingBox:IsInside .emmylua/BoundingBox.d.lua:137 #1',
      { kind: 'integer' },
    )
  }
  /** 判断几何对象相对于 BoundingBox 的空间关系，返回相交分类。 */
  public IsInsideFast(box: BoundingBox): number {
    return checkSdkReturn(
      this.native.IsInsideFast(box.native),
      'BoundingBox:IsInsideFast .emmylua/BoundingBox.d.lua:149 #1',
      { kind: 'integer' },
    )
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'BoundingBox:ToString .emmylua/BoundingBox.d.lua:156 #1',
      { kind: 'string' },
    )
  }
  /** 从已有的 BoundingBox 创建副本。 */
  public static new(...args: [box: BoundingBox]): BoundingBox
  /** 用 rect 创建 BoundingBox。 */
  public static new(...args: [rect: Rect]): BoundingBox
  /** 用 min、max 创建 BoundingBox。 */
  public static new(...args: [min: Vector3, max: Vector3]): BoundingBox
  /** 用 min、max 创建 BoundingBox。 */
  public static new(...args: [min: number, max: number]): BoundingBox
  /** 用 frustum 创建 BoundingBox。 */
  public static new(...args: [frustum: Frustum]): BoundingBox
  /** 用 poly 创建 BoundingBox。 */
  public static new(...args: [poly: Polyhedron]): BoundingBox
  /** 用 sphere 创建 BoundingBox。 */
  public static new(...args: [sphere: Sphere]): BoundingBox
  /** 创建使用默认参数的 BoundingBox。 */
  public static new(...args: []): BoundingBox
  public static new(
    ...args:
      | [box: BoundingBox]
      | [rect: Rect]
      | [min: Vector3, max: Vector3]
      | [min: number, max: number]
      | [frustum: Frustum]
      | [poly: Polyhedron]
      | [sphere: Sphere]
      | []
  ): BoundingBox {
    switch (args.length) {
      case 0: {
        return BoundingBoxInstance.wrap(
          checkSdkReturn(
            Raw.BoundingBox.new(),
            'BoundingBox.new .emmylua/BoundingBox.d.lua:36 #1',
            { kind: 'BoundingBox', classes: ['BoundingBox'] },
          ),
        )
      }
      case 1: {
        const [v0] = args
        if (v0 instanceof BoundingBoxInstance)
          return BoundingBoxInstance.wrap(
            checkSdkReturn(
              Raw.BoundingBox.new(v0.native),
              'BoundingBox.new .emmylua/BoundingBox.d.lua:22 #1',
              { kind: 'BoundingBox', classes: ['BoundingBox'] },
            ),
          )
        if (v0 instanceof RectInstance)
          return BoundingBoxInstance.wrap(
            checkSdkReturn(
              Raw.BoundingBox.new(v0.native),
              'BoundingBox.new .emmylua/BoundingBox.d.lua:24 #1',
              { kind: 'BoundingBox', classes: ['BoundingBox'] },
            ),
          )
        if (v0 instanceof FrustumInstance)
          return BoundingBoxInstance.wrap(
            checkSdkReturn(
              Raw.BoundingBox.new(v0.native),
              'BoundingBox.new .emmylua/BoundingBox.d.lua:30 #1',
              { kind: 'BoundingBox', classes: ['BoundingBox'] },
            ),
          )
        if (v0 instanceof PolyhedronInstance)
          return BoundingBoxInstance.wrap(
            checkSdkReturn(
              Raw.BoundingBox.new(v0.native),
              'BoundingBox.new .emmylua/BoundingBox.d.lua:32 #1',
              { kind: 'BoundingBox', classes: ['BoundingBox'] },
            ),
          )
        return BoundingBoxInstance.wrap(
          checkSdkReturn(
            Raw.BoundingBox.new(v0.native),
            'BoundingBox.new .emmylua/BoundingBox.d.lua:34 #1',
            { kind: 'BoundingBox', classes: ['BoundingBox'] },
          ),
        )
      }
      case 2: {
        function isVector3Input(
          values: [min: Vector3, max: Vector3] | [min: number, max: number],
        ): values is [min: Vector3, max: Vector3] {
          return values[0] instanceof Vector3Instance
        }
        if (isVector3Input(args)) {
          const [v0, v1] = args
          return BoundingBoxInstance.wrap(
            checkSdkReturn(
              Raw.BoundingBox.new(v0.native, v1.native),
              'BoundingBox.new .emmylua/BoundingBox.d.lua:26 #1',
              { kind: 'BoundingBox', classes: ['BoundingBox'] },
            ),
          )
        }
        const [v0, v1] = args
        return BoundingBoxInstance.wrap(
          checkSdkReturn(
            Raw.BoundingBox.new(v0, v1),
            'BoundingBox.new .emmylua/BoundingBox.d.lua:28 #1',
            { kind: 'BoundingBox', classes: ['BoundingBox'] },
          ),
        )
      }
    }
  }
  /** Define BoundingBox by rect. */
  public DefineByRect(rect: Rect): void {
    const [result] = this.native.Define(rect.native)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:44 #1', { kind: 'nil' })
  }
  /** Define BoundingBox by vector3 and vector3. */
  public DefineByVector3AndVector3(min: Vector3, max: Vector3): void {
    const [result] = this.native.Define(min.native, max.native)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:49 #1', { kind: 'nil' })
  }
  /** Define BoundingBox by minimum and max. */
  public DefineByMinAndMax(min: number, max: number): void {
    const [result] = this.native.Define(min, max)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:54 #1', { kind: 'nil' })
  }
  /** Define BoundingBox by vector3. */
  public DefineByVector3(point: Vector3): void {
    const [result] = this.native.Define(point.native)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:58 #1', { kind: 'nil' })
  }
  /** Define BoundingBox by frustum. */
  public DefineByFrustum(frustum: Frustum): void {
    const [result] = this.native.Define(frustum.native)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:62 #1', { kind: 'nil' })
  }
  /** Define BoundingBox by polyhedron. */
  public DefineByPolyhedron(poly: Polyhedron): void {
    const [result] = this.native.Define(poly.native)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:66 #1', { kind: 'nil' })
  }
  /** Define BoundingBox by sphere. */
  public DefineBySphere(sphere: Sphere): void {
    const [result] = this.native.Define(sphere.native)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:70 #1', { kind: 'nil' })
  }
  /** Merge BoundingBox by bounding box. */
  public MergeByBoundingBox(box: BoundingBox): void {
    const [result] = this.native.Merge(box.native)
    checkSdkReturn(result, 'BoundingBox:Merge .emmylua/BoundingBox.d.lua:78 #1', { kind: 'nil' })
  }
  /** Merge BoundingBox by frustum. */
  public MergeByFrustum(frustum: Frustum): void {
    const [result] = this.native.Merge(frustum.native)
    checkSdkReturn(result, 'BoundingBox:Merge .emmylua/BoundingBox.d.lua:82 #1', { kind: 'nil' })
  }
  /** Merge BoundingBox by polyhedron. */
  public MergeByPolyhedron(poly: Polyhedron): void {
    const [result] = this.native.Merge(poly.native)
    checkSdkReturn(result, 'BoundingBox:Merge .emmylua/BoundingBox.d.lua:86 #1', { kind: 'nil' })
  }
  /** Merge BoundingBox by sphere. */
  public MergeBySphere(sphere: Sphere): void {
    const [result] = this.native.Merge(sphere.native)
    checkSdkReturn(result, 'BoundingBox:Merge .emmylua/BoundingBox.d.lua:90 #1', { kind: 'nil' })
  }
  /** Transform BoundingBox by matrix3x4. */
  public TransformByMatrix3x4(transform: Matrix3x4): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'BoundingBox:Transform .emmylua/BoundingBox.d.lua:102 #1', {
      kind: 'nil',
    })
  }
  /** 判断几何对象相对于 BoundingBox 的空间关系，返回相交分类。 */
  public IsInsideByBoundingBox(box: BoundingBox): number {
    return checkSdkReturn(
      this.native.IsInside(box.native),
      'BoundingBox:IsInside .emmylua/BoundingBox.d.lua:141 #1',
      { kind: 'integer' },
    )
  }
  /** 判断几何对象相对于 BoundingBox 的空间关系，返回相交分类。 */
  public IsInsideBySphere(sphere: Sphere): number {
    return checkSdkReturn(
      this.native.IsInside(sphere.native),
      'BoundingBox:IsInside .emmylua/BoundingBox.d.lua:145 #1',
      { kind: 'integer' },
    )
  }
  /** Transformed by matrix3x4 on BoundingBox using transform. */
  public TransformedByMatrix3x4(transform: Matrix3x4): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'BoundingBox:Transformed .emmylua/BoundingBox.d.lua:125 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }

  /** 判断几何对象相对于 BoundingBox 的空间关系，返回相交分类。 */
  public IsInsideFastBySphere(sphere: Sphere): number {
    return checkSdkReturn(
      this.native.IsInsideFast(sphere.native),
      'BoundingBox:IsInsideFast .emmylua/BoundingBox.d.lua:153 #1',
      { kind: 'integer' },
    )
  }
}
/** 与坐标轴对齐的三维包围盒。 */
export type BoundingBox = BoundingBoxInstance
/** 从已有的 BoundingBox 创建副本。 */
export function BoundingBox(...args: [box: BoundingBox]): BoundingBox
/** 用 rect 创建 BoundingBox。 */
export function BoundingBox(...args: [rect: Rect]): BoundingBox
/** 用 min、max 创建 BoundingBox。 */
export function BoundingBox(...args: [min: Vector3, max: Vector3]): BoundingBox
/** 用 min、max 创建 BoundingBox。 */
export function BoundingBox(...args: [min: number, max: number]): BoundingBox
/** 用 frustum 创建 BoundingBox。 */
export function BoundingBox(...args: [frustum: Frustum]): BoundingBox
/** 用 poly 创建 BoundingBox。 */
export function BoundingBox(...args: [poly: Polyhedron]): BoundingBox
/** 用 sphere 创建 BoundingBox。 */
export function BoundingBox(...args: [sphere: Sphere]): BoundingBox
/** 创建使用默认参数的 BoundingBox。 */
export function BoundingBox(...args: []): BoundingBox
export function BoundingBox(
  ...args:
    | [box: BoundingBox]
    | [rect: Rect]
    | [min: Vector3, max: Vector3]
    | [min: number, max: number]
    | [frustum: Frustum]
    | [poly: Polyhedron]
    | [sphere: Sphere]
    | []
): BoundingBox {
  switch (args.length) {
    case 0: {
      return BoundingBoxInstance.wrap(
        checkSdkReturn(Raw.BoundingBox(), 'BoundingBox .emmylua/BoundingBox.d.lua:13 #1', {
          kind: 'BoundingBox',
          classes: ['BoundingBox'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      if (v0 instanceof BoundingBoxInstance)
        return BoundingBoxInstance.wrap(
          checkSdkReturn(
            Raw.BoundingBox(v0.native),
            'BoundingBox .emmylua/BoundingBox.d.lua:6 #1',
            { kind: 'BoundingBox', classes: ['BoundingBox'] },
          ),
        )
      if (v0 instanceof RectInstance)
        return BoundingBoxInstance.wrap(
          checkSdkReturn(
            Raw.BoundingBox(v0.native),
            'BoundingBox .emmylua/BoundingBox.d.lua:7 #1',
            { kind: 'BoundingBox', classes: ['BoundingBox'] },
          ),
        )
      if (v0 instanceof FrustumInstance)
        return BoundingBoxInstance.wrap(
          checkSdkReturn(
            Raw.BoundingBox(v0.native),
            'BoundingBox .emmylua/BoundingBox.d.lua:10 #1',
            { kind: 'BoundingBox', classes: ['BoundingBox'] },
          ),
        )
      if (v0 instanceof PolyhedronInstance)
        return BoundingBoxInstance.wrap(
          checkSdkReturn(
            Raw.BoundingBox(v0.native),
            'BoundingBox .emmylua/BoundingBox.d.lua:11 #1',
            { kind: 'BoundingBox', classes: ['BoundingBox'] },
          ),
        )
      return BoundingBoxInstance.wrap(
        checkSdkReturn(Raw.BoundingBox(v0.native), 'BoundingBox .emmylua/BoundingBox.d.lua:12 #1', {
          kind: 'BoundingBox',
          classes: ['BoundingBox'],
        }),
      )
    }
    case 2: {
      function isVector3Input(
        values: [min: Vector3, max: Vector3] | [min: number, max: number],
      ): values is [min: Vector3, max: Vector3] {
        return values[0] instanceof Vector3Instance
      }
      if (isVector3Input(args)) {
        const [v0, v1] = args
        return BoundingBoxInstance.wrap(
          checkSdkReturn(
            Raw.BoundingBox(v0.native, v1.native),
            'BoundingBox .emmylua/BoundingBox.d.lua:8 #1',
            { kind: 'BoundingBox', classes: ['BoundingBox'] },
          ),
        )
      }
      const [v0, v1] = args
      return BoundingBoxInstance.wrap(
        checkSdkReturn(Raw.BoundingBox(v0, v1), 'BoundingBox .emmylua/BoundingBox.d.lua:9 #1', {
          kind: 'BoundingBox',
          classes: ['BoundingBox'],
        }),
      )
    }
  }
}

/**
 * 由起点和方向确定的三维射线。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RayInstance {
  private readonly handle: Raw.Ray
  private constructor(value: Raw.Ray) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Ray {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Ray): RayInstance {
    return new RayInstance(value)
  }
  /** The Ray origin. */
  public get origin(): Vector3 {
    return Vector3Instance.wrap(this.native.origin)
  }
  /** 朝向向量。 */
  public get direction(): Vector3 {
    return Vector3Instance.wrap(this.native.direction)
  }
  /** Define on Ray using origin, direction. */
  public Define(origin: Vector3, direction: Vector3): void {
    const [result] = this.native.Define(origin.native, direction.native)
    checkSdkReturn(result, 'Ray:Define .emmylua/Ray.d.lua:23 #1', { kind: 'nil' })
  }
  /** 计算指定点的投影。 */
  public Project(point: Vector3): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Project(point.native), 'Ray:Project .emmylua/Ray.d.lua:27 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  /** 计算到给定几何对象的距离。 */
  public Distance(point: Vector3): number {
    return checkSdkReturn(
      this.native.Distance(point.native),
      'Ray:Distance .emmylua/Ray.d.lua:31 #1',
      { kind: 'number' },
    )
  }
  /** 计算与另一条射线最近的点。 */
  public ClosestPoint(ray: Ray): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ClosestPoint(ray.native),
        'Ray:ClosestPoint .emmylua/Ray.d.lua:35 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** 返回射线与指定几何对象首次相交的距离。 */
  public HitDistance(plane: Plane): number {
    return checkSdkReturn(
      this.native.HitDistance(plane.native),
      'Ray:HitDistance .emmylua/Ray.d.lua:39 #1',
      { kind: 'number' },
    )
  }
  /** 返回应用指定变换后的副本。 */
  public Transformed(transform: Matrix3x4): Ray {
    return RayInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'Ray:Transformed .emmylua/Ray.d.lua:62 #1',
        { kind: 'Ray', classes: ['Ray'] },
      ),
    )
  }
  /** 用 origin、direction 创建 Ray。 */
  public static new(...args: [origin: Vector3, direction: Vector3]): Ray
  /** 从已有的 Ray 创建副本。 */
  public static new(...args: [ray: Ray]): Ray
  /** 创建使用默认参数的 Ray。 */
  public static new(...args: []): Ray
  public static new(...args: [origin: Vector3, direction: Vector3] | [ray: Ray] | []): Ray {
    switch (args.length) {
      case 0: {
        return RayInstance.wrap(
          checkSdkReturn(Raw.Ray.new(), 'Ray.new .emmylua/Ray.d.lua:18 #1', {
            kind: 'Ray',
            classes: ['Ray'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        return RayInstance.wrap(
          checkSdkReturn(Raw.Ray.new(v0.native), 'Ray.new .emmylua/Ray.d.lua:16 #1', {
            kind: 'Ray',
            classes: ['Ray'],
          }),
        )
      }
      case 2: {
        const [v0, v1] = args
        return RayInstance.wrap(
          checkSdkReturn(Raw.Ray.new(v0.native, v1.native), 'Ray.new .emmylua/Ray.d.lua:14 #1', {
            kind: 'Ray',
            classes: ['Ray'],
          }),
        )
      }
    }
  }
  /** 返回射线与指定几何对象首次相交的距离。 */
  public HitDistanceByBoundingBox(box: BoundingBox): number {
    return checkSdkReturn(
      this.native.HitDistance(box.native),
      'Ray:HitDistance .emmylua/Ray.d.lua:43 #1',
      { kind: 'number' },
    )
  }

  /** 返回射线与指定几何对象首次相交的距离。 */
  public HitDistanceByFrustum(frustum: Frustum, ...options: [solidInside?: boolean]): number {
    return checkSdkReturn(
      this.native.HitDistance(frustum.native, ...options),
      'Ray:HitDistance .emmylua/Ray.d.lua:48 #1',
      { kind: 'number' },
    )
  }

  /** 返回射线与指定几何对象首次相交的距离。 */
  public HitDistanceBySphere(sphere: Sphere): number {
    return checkSdkReturn(
      this.native.HitDistance(sphere.native),
      'Ray:HitDistance .emmylua/Ray.d.lua:52 #1',
      { kind: 'number' },
    )
  }

  /** 返回射线与指定几何对象首次相交的距离。 */
  public HitDistanceByVector3(v0: Vector3, v1: Vector3, v2: Vector3): number {
    return checkSdkReturn(
      this.native.HitDistance(v0.native, v1.native, v2.native),
      'Ray:HitDistance .emmylua/Ray.d.lua:58 #1',
      { kind: 'number' },
    )
  }
}
/** 由起点和方向确定的三维射线。 */
export type Ray = RayInstance
/** 用 origin、direction 创建 Ray。 */
export function Ray(...args: [origin: Vector3, direction: Vector3]): Ray
/** 从已有的 Ray 创建副本。 */
export function Ray(...args: [ray: Ray]): Ray
/** 创建使用默认参数的 Ray。 */
export function Ray(...args: []): Ray
export function Ray(...args: [origin: Vector3, direction: Vector3] | [ray: Ray] | []): Ray {
  switch (args.length) {
    case 0: {
      return RayInstance.wrap(
        checkSdkReturn(Raw.Ray(), 'Ray .emmylua/Ray.d.lua:8 #1', { kind: 'Ray', classes: ['Ray'] }),
      )
    }
    case 1: {
      const [v0] = args
      return RayInstance.wrap(
        checkSdkReturn(Raw.Ray(v0.native), 'Ray .emmylua/Ray.d.lua:7 #1', {
          kind: 'Ray',
          classes: ['Ray'],
        }),
      )
    }
    case 2: {
      const [v0, v1] = args
      return RayInstance.wrap(
        checkSdkReturn(Raw.Ray(v0.native, v1.native), 'Ray .emmylua/Ray.d.lua:6 #1', {
          kind: 'Ray',
          classes: ['Ray'],
        }),
      )
    }
  }
}

/**
 * Plane math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class PlaneInstance {
  private readonly handle: Raw.Plane
  private constructor(value: Raw.Plane) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Plane {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Plane): PlaneInstance {
    return new PlaneInstance(value)
  }
  /** The Plane normal. */
  public get normal(): Vector3 {
    return Vector3Instance.wrap(this.native.normal)
  }
  /** The Plane abs normal. */
  public get absNormal(): Vector3 {
    return Vector3Instance.wrap(this.native.absNormal)
  }
  /** The Plane d. */
  public get d(): number {
    return this.native.d
  }
  /** The Plane reflection matrix. */
  public get reflectionMatrix(): Matrix3x4 {
    return Matrix3x4Instance.wrap(this.native.reflectionMatrix)
  }
  /** 沿 Y 轴正方向的单位向量。 */
  public get UP(): Plane {
    return PlaneInstance.wrap(this.native.UP)
  }
  /** Define on Plane using v0, v1, v2. */
  public Define(v0: Vector3, v1: Vector3, v2: Vector3): void {
    const [result] = this.native.Define(v0.native, v1.native, v2.native)
    checkSdkReturn(result, 'Plane:Define .emmylua/Plane.d.lua:32 #1', { kind: 'nil' })
  }
  /** 将给定的变换应用到当前对象。 */
  public Transform(transform: Matrix3): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'Plane:Transform .emmylua/Plane.d.lua:45 #1', { kind: 'nil' })
  }
  /** 计算指定点的投影。 */
  public Project(point: Vector3): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.Project(point.native),
        'Plane:Project .emmylua/Plane.d.lua:57 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** 计算到给定几何对象的距离。 */
  public Distance(point: Vector3): number {
    return checkSdkReturn(
      this.native.Distance(point.native),
      'Plane:Distance .emmylua/Plane.d.lua:61 #1',
      { kind: 'number' },
    )
  }
  /** 相对于当前平面反射指定向量。 */
  public Reflect(direction: Vector3): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.Reflect(direction.native),
        'Plane:Reflect .emmylua/Plane.d.lua:65 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Reflection matrix on Plane. */
  public ReflectionMatrix(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.ReflectionMatrix(),
        'Plane:ReflectionMatrix .emmylua/Plane.d.lua:68 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  /** 返回应用指定变换后的副本。 */
  public Transformed(transform: Matrix3): Plane {
    return PlaneInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'Plane:Transformed .emmylua/Plane.d.lua:72 #1',
        { kind: 'Plane', classes: ['Plane'] },
      ),
    )
  }
  /** Convert to vector4. */
  public ToVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(this.native.ToVector4(), 'Plane:ToVector4 .emmylua/Plane.d.lua:83 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  /** 从已有的 Plane 创建副本。 */
  public static new(...args: [plane: Plane]): Plane
  /** 用 v0、v1、v2 创建 Plane。 */
  public static new(...args: [v0: Vector3, v1: Vector3, v2: Vector3]): Plane
  /** 用 normal、point 创建 Plane。 */
  public static new(...args: [normal: Vector3, point: Vector3]): Plane
  /** 用 plane 创建 Plane。 */
  public static new(...args: [plane: Vector4]): Plane
  /** 创建使用默认参数的 Plane。 */
  public static new(...args: []): Plane
  public static new(
    ...args:
      | [plane: Plane]
      | [v0: Vector3, v1: Vector3, v2: Vector3]
      | [normal: Vector3, point: Vector3]
      | [plane: Vector4]
      | []
  ): Plane {
    switch (args.length) {
      case 0: {
        return PlaneInstance.wrap(
          checkSdkReturn(Raw.Plane.new(), 'Plane.new .emmylua/Plane.d.lua:26 #1', {
            kind: 'Plane',
            classes: ['Plane'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        if (v0 instanceof PlaneInstance)
          return PlaneInstance.wrap(
            checkSdkReturn(Raw.Plane.new(v0.native), 'Plane.new .emmylua/Plane.d.lua:18 #1', {
              kind: 'Plane',
              classes: ['Plane'],
            }),
          )
        return PlaneInstance.wrap(
          checkSdkReturn(Raw.Plane.new(v0.native), 'Plane.new .emmylua/Plane.d.lua:24 #1', {
            kind: 'Plane',
            classes: ['Plane'],
          }),
        )
      }
      case 2: {
        const [v0, v1] = args
        return PlaneInstance.wrap(
          checkSdkReturn(
            Raw.Plane.new(v0.native, v1.native),
            'Plane.new .emmylua/Plane.d.lua:22 #1',
            { kind: 'Plane', classes: ['Plane'] },
          ),
        )
      }
      case 3: {
        const [v0, v1, v2] = args
        return PlaneInstance.wrap(
          checkSdkReturn(
            Raw.Plane.new(v0.native, v1.native, v2.native),
            'Plane.new .emmylua/Plane.d.lua:20 #1',
            { kind: 'Plane', classes: ['Plane'] },
          ),
        )
      }
    }
  }
  /** Define Plane by vector3 and vector3. */
  public DefineByVector3AndVector3(normal: Vector3, point: Vector3): void {
    const [result] = this.native.Define(normal.native, point.native)
    checkSdkReturn(result, 'Plane:Define .emmylua/Plane.d.lua:37 #1', { kind: 'nil' })
  }
  /** Define Plane by vector4. */
  public DefineByVector4(plane: Vector4): void {
    const [result] = this.native.Define(plane.native)
    checkSdkReturn(result, 'Plane:Define .emmylua/Plane.d.lua:41 #1', {
      kind: 'nil',
    })
  }
  /** Transform Plane by matrix3x4. */
  public TransformByMatrix3x4(transform: Matrix3x4): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'Plane:Transform .emmylua/Plane.d.lua:49 #1', { kind: 'nil' })
  }
  /** Transform Plane by matrix4. */
  public TransformByMatrix4(transform: Matrix4): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'Plane:Transform .emmylua/Plane.d.lua:53 #1', { kind: 'nil' })
  }
  /** Transformed by matrix3x4 on Plane using transform. */
  public TransformedByMatrix3x4(transform: Matrix3x4): Plane {
    return PlaneInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'Plane:Transformed .emmylua/Plane.d.lua:76 #1',
        { kind: 'Plane', classes: ['Plane'] },
      ),
    )
  }

  /** Transformed by matrix4 on Plane using transform. */
  public TransformedByMatrix4(transform: Matrix4): Plane {
    return PlaneInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'Plane:Transformed .emmylua/Plane.d.lua:80 #1',
        { kind: 'Plane', classes: ['Plane'] },
      ),
    )
  }
}
/** 以 PlaneInstance 访问 Plane 的属性和实例方法。 */
export type Plane = PlaneInstance
/** 从已有的 Plane 创建副本。 */
export function Plane(...args: [plane: Plane]): Plane
/** 用 v0、v1、v2 创建 Plane。 */
export function Plane(...args: [v0: Vector3, v1: Vector3, v2: Vector3]): Plane
/** 用 normal、point 创建 Plane。 */
export function Plane(...args: [normal: Vector3, point: Vector3]): Plane
/** 用 plane 创建 Plane。 */
export function Plane(...args: [plane: Vector4]): Plane
/** 创建使用默认参数的 Plane。 */
export function Plane(...args: []): Plane
export function Plane(
  ...args:
    | [plane: Plane]
    | [v0: Vector3, v1: Vector3, v2: Vector3]
    | [normal: Vector3, point: Vector3]
    | [plane: Vector4]
    | []
): Plane {
  switch (args.length) {
    case 0: {
      return PlaneInstance.wrap(
        checkSdkReturn(Raw.Plane(), 'Plane .emmylua/Plane.d.lua:10 #1', {
          kind: 'Plane',
          classes: ['Plane'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      if (v0 instanceof PlaneInstance)
        return PlaneInstance.wrap(
          checkSdkReturn(Raw.Plane(v0.native), 'Plane .emmylua/Plane.d.lua:6 #1', {
            kind: 'Plane',
            classes: ['Plane'],
          }),
        )
      return PlaneInstance.wrap(
        checkSdkReturn(Raw.Plane(v0.native), 'Plane .emmylua/Plane.d.lua:9 #1', {
          kind: 'Plane',
          classes: ['Plane'],
        }),
      )
    }
    case 2: {
      const [v0, v1] = args
      return PlaneInstance.wrap(
        checkSdkReturn(Raw.Plane(v0.native, v1.native), 'Plane .emmylua/Plane.d.lua:8 #1', {
          kind: 'Plane',
          classes: ['Plane'],
        }),
      )
    }
    case 3: {
      const [v0, v1, v2] = args
      return PlaneInstance.wrap(
        checkSdkReturn(
          Raw.Plane(v0.native, v1.native, v2.native),
          'Plane .emmylua/Plane.d.lua:7 #1',
          { kind: 'Plane', classes: ['Plane'] },
        ),
      )
    }
  }
}

/**
 * Frustum math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class FrustumInstance {
  private readonly handle: Raw.Frustum
  private constructor(value: Raw.Frustum) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Frustum {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Frustum): FrustumInstance {
    return new FrustumInstance(value)
  }
  /** Define on Frustum using projection. */
  public Define(projection: Matrix4): void {
    const [result] = this.native.Define(projection.native)
    checkSdkReturn(result, 'Frustum:Define .emmylua/Frustum.d.lua:52 #1', { kind: 'nil' })
  }
  /** Define Frustum split. */
  public DefineSplit(projection: Matrix4, near: number, far: number): void {
    const [result] = this.native.DefineSplit(projection.native, near, far)
    checkSdkReturn(result, 'Frustum:DefineSplit .emmylua/Frustum.d.lua:67 #1', { kind: 'nil' })
  }
  /** 将给定的变换应用到当前对象。 */
  public Transform(transform: Matrix3): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'Frustum:Transform .emmylua/Frustum.d.lua:71 #1', { kind: 'nil' })
  }
  /** 判断几何对象相对于 Frustum 的空间关系，返回相交分类。 */
  public IsInside(point: Vector3): number {
    return checkSdkReturn(
      this.native.IsInside(point.native),
      'Frustum:IsInside .emmylua/Frustum.d.lua:79 #1',
      { kind: 'integer' },
    )
  }
  /** 判断几何对象相对于 Frustum 的空间关系，返回相交分类。 */
  public IsInsideFast(sphere: Sphere): number {
    return checkSdkReturn(
      this.native.IsInsideFast(sphere.native),
      'Frustum:IsInsideFast .emmylua/Frustum.d.lua:91 #1',
      { kind: 'integer' },
    )
  }
  /** 计算到给定几何对象的距离。 */
  public Distance(point: Vector3): number {
    return checkSdkReturn(
      this.native.Distance(point.native),
      'Frustum:Distance .emmylua/Frustum.d.lua:99 #1',
      { kind: 'number' },
    )
  }
  /** 返回应用指定变换后的副本。 */
  public Transformed(transform: Matrix3): Frustum {
    return FrustumInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'Frustum:Transformed .emmylua/Frustum.d.lua:103 #1',
        { kind: 'Frustum', classes: ['Frustum'] },
      ),
    )
  }
  /** Projected on Frustum using transform. */
  public Projected(transform: Matrix4): Rect {
    return RectInstance.wrap(
      checkSdkReturn(
        this.native.Projected(transform.native),
        'Frustum:Projected .emmylua/Frustum.d.lua:111 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  /** Update Frustum planes. */
  public UpdatePlanes(): void {
    const [result] = this.native.UpdatePlanes()
    checkSdkReturn(result, 'Frustum:UpdatePlanes .emmylua/Frustum.d.lua:114 #1', { kind: 'nil' })
  }
  /** 从已有的 Frustum 创建副本。 */
  public static new(...args: [frustum: Frustum]): Frustum
  /** 创建使用默认参数的 Frustum。 */
  public static new(...args: []): Frustum
  public static new(...args: [frustum: Frustum] | []): Frustum {
    switch (args.length) {
      case 0: {
        return FrustumInstance.wrap(
          checkSdkReturn(Raw.Frustum.new(), 'Frustum.new .emmylua/Frustum.d.lua:28 #1', {
            kind: 'Frustum',
            classes: ['Frustum'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        return FrustumInstance.wrap(
          checkSdkReturn(Raw.Frustum.new(v0.native), 'Frustum.new .emmylua/Frustum.d.lua:26 #1', {
            kind: 'Frustum',
            classes: ['Frustum'],
          }),
        )
      }
    }
  }
  /** Transform Frustum by matrix3x4. */
  public TransformByMatrix3x4(transform: Matrix3x4): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'Frustum:Transform .emmylua/Frustum.d.lua:75 #1', { kind: 'nil' })
  }
  /** 判断几何对象相对于 Frustum 的空间关系，返回相交分类。 */
  public IsInsideBySphere(sphere: Sphere): number {
    return checkSdkReturn(
      this.native.IsInside(sphere.native),
      'Frustum:IsInside .emmylua/Frustum.d.lua:83 #1',
      { kind: 'integer' },
    )
  }
  /** 判断几何对象相对于 Frustum 的空间关系，返回相交分类。 */
  public IsInsideByBoundingBox(box: BoundingBox): number {
    return checkSdkReturn(
      this.native.IsInside(box.native),
      'Frustum:IsInside .emmylua/Frustum.d.lua:87 #1',
      { kind: 'integer' },
    )
  }
  /** Define Frustum by fov. */
  public DefineByFov(
    ...args: [fov: number, aspectRatio: number, zoom: number, nearZ: number, farZ: number]
  ): void
  /** Define Frustum by fov. */
  public DefineByFov(
    ...args: [
      fov: number,
      aspectRatio: number,
      zoom: number,
      nearZ: number,
      farZ: number,
      transform: Matrix3x4,
    ]
  ): void
  public DefineByFov(
    fov: number,
    aspectRatio: number,
    zoom: number,
    nearZ: number,
    farZ: number,
    ...options: [] | [transform: Matrix3x4]
  ): void {
    switch (options.length) {
      case 0: {
        const [result] = this.native.Define(fov, aspectRatio, zoom, nearZ, farZ)
        checkSdkReturn(result, 'Frustum:Define .emmylua/Frustum.d.lua:37 #1', { kind: 'nil' })
        return
      }
      case 1: {
        const [transform] = options
        const [result] = this.native.Define(fov, aspectRatio, zoom, nearZ, farZ, transform.native)
        checkSdkReturn(result, 'Frustum:Define .emmylua/Frustum.d.lua:37 #1', { kind: 'nil' })
        return
      }
    }
  }

  /** Define Frustum by vector3. */
  public DefineByVector3(...args: [near: Vector3, far: Vector3]): void
  /** Define Frustum by vector3. */
  public DefineByVector3(...args: [near: Vector3, far: Vector3, transform: Matrix3x4]): void
  public DefineByVector3(
    near: Vector3,
    far: Vector3,
    ...options: [] | [transform: Matrix3x4]
  ): void {
    switch (options.length) {
      case 0: {
        const [result] = this.native.Define(near.native, far.native)
        checkSdkReturn(result, 'Frustum:Define .emmylua/Frustum.d.lua:43 #1', { kind: 'nil' })
        return
      }
      case 1: {
        const [transform] = options
        const [result] = this.native.Define(near.native, far.native, transform.native)
        checkSdkReturn(result, 'Frustum:Define .emmylua/Frustum.d.lua:43 #1', { kind: 'nil' })
        return
      }
    }
  }

  /** Define Frustum by bounding box. */
  public DefineByBoundingBox(...args: [box: BoundingBox]): void
  /** Define Frustum by bounding box. */
  public DefineByBoundingBox(...args: [box: BoundingBox, transform: Matrix3x4]): void
  public DefineByBoundingBox(box: BoundingBox, ...options: [] | [transform: Matrix3x4]): void {
    switch (options.length) {
      case 0: {
        const [result] = this.native.Define(box.native)
        checkSdkReturn(result, 'Frustum:Define .emmylua/Frustum.d.lua:48 #1', { kind: 'nil' })
        return
      }
      case 1: {
        const [transform] = options
        const [result] = this.native.Define(box.native, transform.native)
        checkSdkReturn(result, 'Frustum:Define .emmylua/Frustum.d.lua:48 #1', { kind: 'nil' })
        return
      }
    }
  }

  /** Define Frustum ortho. */
  public DefineOrtho(
    ...args: [orthoSize: number, aspectRatio: number, zoom: number, nearZ: number, farZ: number]
  ): void
  /** Define Frustum ortho. */
  public DefineOrtho(
    ...args: [
      orthoSize: number,
      aspectRatio: number,
      zoom: number,
      nearZ: number,
      farZ: number,
      transform: Matrix3x4,
    ]
  ): void
  public DefineOrtho(
    orthoSize: number,
    aspectRatio: number,
    zoom: number,
    nearZ: number,
    farZ: number,
    ...options: [] | [transform: Matrix3x4]
  ): void {
    switch (options.length) {
      case 0: {
        const [result] = this.native.DefineOrtho(orthoSize, aspectRatio, zoom, nearZ, farZ)
        checkSdkReturn(result, 'Frustum:DefineOrtho .emmylua/Frustum.d.lua:61 #1', { kind: 'nil' })
        return
      }
      case 1: {
        const [transform] = options
        const [result] = this.native.DefineOrtho(
          orthoSize,
          aspectRatio,
          zoom,
          nearZ,
          farZ,
          transform.native,
        )
        checkSdkReturn(result, 'Frustum:DefineOrtho .emmylua/Frustum.d.lua:61 #1', { kind: 'nil' })
        return
      }
    }
  }

  /** 判断几何对象相对于 Frustum 的空间关系，返回相交分类。 */
  public IsInsideFastByBoundingBox(box: BoundingBox): number {
    return checkSdkReturn(
      this.native.IsInsideFast(box.native),
      'Frustum:IsInsideFast .emmylua/Frustum.d.lua:95 #1',
      { kind: 'integer' },
    )
  }

  /** Transformed by matrix3x4 on Frustum using transform. */
  public TransformedByMatrix3x4(transform: Matrix3x4): Frustum {
    return FrustumInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'Frustum:Transformed .emmylua/Frustum.d.lua:107 #1',
        { kind: 'Frustum', classes: ['Frustum'] },
      ),
    )
  }
}
/** 以 FrustumInstance 访问 Frustum 的属性和实例方法。 */
export type Frustum = FrustumInstance
/** 从已有的 Frustum 创建副本。 */
export function Frustum(...args: [frustum: Frustum]): Frustum
/** 创建使用默认参数的 Frustum。 */
export function Frustum(...args: []): Frustum
export function Frustum(...args: [frustum: Frustum] | []): Frustum {
  switch (args.length) {
    case 0: {
      return FrustumInstance.wrap(
        checkSdkReturn(Raw.Frustum(), 'Frustum .emmylua/Frustum.d.lua:23 #1', {
          kind: 'Frustum',
          classes: ['Frustum'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      return FrustumInstance.wrap(
        checkSdkReturn(Raw.Frustum(v0.native), 'Frustum .emmylua/Frustum.d.lua:22 #1', {
          kind: 'Frustum',
          classes: ['Frustum'],
        }),
      )
    }
  }
}

/**
 * Sphere math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class SphereInstance {
  private readonly handle: Raw.Sphere
  private constructor(value: Raw.Sphere) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Sphere {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Sphere): SphereInstance {
    return new SphereInstance(value)
  }
  /** The Sphere center. */
  public get center(): Vector3 {
    return Vector3Instance.wrap(this.native.center)
  }
  /** 半径。 */
  public get radius(): number {
    return this.native.radius
  }
  /** Define on Sphere using sphere. */
  public Define(sphere: Sphere): void {
    const [result] = this.native.Define(sphere.native)
    checkSdkReturn(result, 'Sphere:Define .emmylua/Sphere.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  /** 扩展当前边界，使其包含给定对象。 */
  public Merge(point: Vector3): void {
    const [result] = this.native.Merge(point.native)
    checkSdkReturn(result, 'Sphere:Merge .emmylua/Sphere.d.lua:52 #1', {
      kind: 'nil',
    })
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'Sphere:Clear .emmylua/Sphere.d.lua:71 #1', { kind: 'nil' })
  }
  /** Defined on Sphere. */
  public Defined(): boolean {
    return checkSdkReturn(this.native.Defined(), 'Sphere:Defined .emmylua/Sphere.d.lua:74 #1', {
      kind: 'boolean',
    })
  }
  /** 判断几何对象相对于 Sphere 的空间关系，返回相交分类。 */
  public IsInside(point: Vector3): number {
    return checkSdkReturn(
      this.native.IsInside(point.native),
      'Sphere:IsInside .emmylua/Sphere.d.lua:78 #1',
      { kind: 'integer' },
    )
  }
  /** 判断几何对象相对于 Sphere 的空间关系，返回相交分类。 */
  public IsInsideFast(sphere: Sphere): number {
    return checkSdkReturn(
      this.native.IsInsideFast(sphere.native),
      'Sphere:IsInsideFast .emmylua/Sphere.d.lua:90 #1',
      { kind: 'integer' },
    )
  }
  /** 计算到给定几何对象的距离。 */
  public Distance(point: Vector3): number {
    return checkSdkReturn(
      this.native.Distance(point.native),
      'Sphere:Distance .emmylua/Sphere.d.lua:98 #1',
      { kind: 'number' },
    )
  }
  /** Return Sphere local point. */
  public GetLocalPoint(theta: number, phi: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetLocalPoint(theta, phi),
        'Sphere:GetLocalPoint .emmylua/Sphere.d.lua:103 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** Return Sphere point. */
  public GetPoint(theta: number, phi: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetPoint(theta, phi),
        'Sphere:GetPoint .emmylua/Sphere.d.lua:108 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  /** 从已有的 Sphere 创建副本。 */
  public static new(...args: [sphere: Sphere]): Sphere
  /** 用 center、radius 创建 Sphere。 */
  public static new(...args: [center: Vector3, radius: number]): Sphere
  /** 用 box 创建 Sphere。 */
  public static new(...args: [box: BoundingBox]): Sphere
  /** 用 frustum 创建 Sphere。 */
  public static new(...args: [frustum: Frustum]): Sphere
  /** 用 poly 创建 Sphere。 */
  public static new(...args: [poly: Polyhedron]): Sphere
  /** 创建使用默认参数的 Sphere。 */
  public static new(...args: []): Sphere
  public static new(
    ...args:
      | [sphere: Sphere]
      | [center: Vector3, radius: number]
      | [box: BoundingBox]
      | [frustum: Frustum]
      | [poly: Polyhedron]
      | []
  ): Sphere {
    switch (args.length) {
      case 0: {
        return SphereInstance.wrap(
          checkSdkReturn(Raw.Sphere.new(), 'Sphere.new .emmylua/Sphere.d.lua:27 #1', {
            kind: 'Sphere',
            classes: ['Sphere'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        if (v0 instanceof SphereInstance)
          return SphereInstance.wrap(
            checkSdkReturn(Raw.Sphere.new(v0.native), 'Sphere.new .emmylua/Sphere.d.lua:17 #1', {
              kind: 'Sphere',
              classes: ['Sphere'],
            }),
          )
        if (v0 instanceof BoundingBoxInstance)
          return SphereInstance.wrap(
            checkSdkReturn(Raw.Sphere.new(v0.native), 'Sphere.new .emmylua/Sphere.d.lua:21 #1', {
              kind: 'Sphere',
              classes: ['Sphere'],
            }),
          )
        if (v0 instanceof FrustumInstance)
          return SphereInstance.wrap(
            checkSdkReturn(Raw.Sphere.new(v0.native), 'Sphere.new .emmylua/Sphere.d.lua:23 #1', {
              kind: 'Sphere',
              classes: ['Sphere'],
            }),
          )
        return SphereInstance.wrap(
          checkSdkReturn(Raw.Sphere.new(v0.native), 'Sphere.new .emmylua/Sphere.d.lua:25 #1', {
            kind: 'Sphere',
            classes: ['Sphere'],
          }),
        )
      }
      case 2: {
        const [v0, v1] = args
        return SphereInstance.wrap(
          checkSdkReturn(Raw.Sphere.new(v0.native, v1), 'Sphere.new .emmylua/Sphere.d.lua:19 #1', {
            kind: 'Sphere',
            classes: ['Sphere'],
          }),
        )
      }
    }
  }
  /** Define Sphere by vector3 and radius. */
  public DefineByVector3AndRadius(center: Vector3, radius: number): void {
    const [result] = this.native.Define(center.native, radius)
    checkSdkReturn(result, 'Sphere:Define .emmylua/Sphere.d.lua:36 #1', { kind: 'nil' })
  }
  /** Define Sphere by bounding box. */
  public DefineByBoundingBox(box: BoundingBox): void {
    const [result] = this.native.Define(box.native)
    checkSdkReturn(result, 'Sphere:Define .emmylua/Sphere.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  /** Define Sphere by frustum. */
  public DefineByFrustum(frustum: Frustum): void {
    const [result] = this.native.Define(frustum.native)
    checkSdkReturn(result, 'Sphere:Define .emmylua/Sphere.d.lua:44 #1', { kind: 'nil' })
  }
  /** Define Sphere by polyhedron. */
  public DefineByPolyhedron(poly: Polyhedron): void {
    const [result] = this.native.Define(poly.native)
    checkSdkReturn(result, 'Sphere:Define .emmylua/Sphere.d.lua:48 #1', {
      kind: 'nil',
    })
  }
  /** Merge Sphere by bounding box. */
  public MergeByBoundingBox(box: BoundingBox): void {
    const [result] = this.native.Merge(box.native)
    checkSdkReturn(result, 'Sphere:Merge .emmylua/Sphere.d.lua:56 #1', {
      kind: 'nil',
    })
  }
  /** Merge Sphere by frustum. */
  public MergeByFrustum(frustum: Frustum): void {
    const [result] = this.native.Merge(frustum.native)
    checkSdkReturn(result, 'Sphere:Merge .emmylua/Sphere.d.lua:60 #1', {
      kind: 'nil',
    })
  }
  /** Merge Sphere by polyhedron. */
  public MergeByPolyhedron(poly: Polyhedron): void {
    const [result] = this.native.Merge(poly.native)
    checkSdkReturn(result, 'Sphere:Merge .emmylua/Sphere.d.lua:64 #1', {
      kind: 'nil',
    })
  }
  /** Merge Sphere by sphere. */
  public MergeBySphere(sphere: Sphere): void {
    const [result] = this.native.Merge(sphere.native)
    checkSdkReturn(result, 'Sphere:Merge .emmylua/Sphere.d.lua:68 #1', {
      kind: 'nil',
    })
  }
  /** 判断几何对象相对于 Sphere 的空间关系，返回相交分类。 */
  public IsInsideBySphere(sphere: Sphere): number {
    return checkSdkReturn(
      this.native.IsInside(sphere.native),
      'Sphere:IsInside .emmylua/Sphere.d.lua:82 #1',
      { kind: 'integer' },
    )
  }
  /** 判断几何对象相对于 Sphere 的空间关系，返回相交分类。 */
  public IsInsideByBoundingBox(box: BoundingBox): number {
    return checkSdkReturn(
      this.native.IsInside(box.native),
      'Sphere:IsInside .emmylua/Sphere.d.lua:86 #1',
      { kind: 'integer' },
    )
  }
  /** 判断几何对象相对于 Sphere 的空间关系，返回相交分类。 */
  public IsInsideFastByBoundingBox(box: BoundingBox): number {
    return checkSdkReturn(
      this.native.IsInsideFast(box.native),
      'Sphere:IsInsideFast .emmylua/Sphere.d.lua:94 #1',
      { kind: 'integer' },
    )
  }
}
/** 以 SphereInstance 访问 Sphere 的属性和实例方法。 */
export type Sphere = SphereInstance
/** 从已有的 Sphere 创建副本。 */
export function Sphere(...args: [sphere: Sphere]): Sphere
/** 用 center、radius 创建 Sphere。 */
export function Sphere(...args: [center: Vector3, radius: number]): Sphere
/** 用 box 创建 Sphere。 */
export function Sphere(...args: [box: BoundingBox]): Sphere
/** 用 frustum 创建 Sphere。 */
export function Sphere(...args: [frustum: Frustum]): Sphere
/** 用 poly 创建 Sphere。 */
export function Sphere(...args: [poly: Polyhedron]): Sphere
/** 创建使用默认参数的 Sphere。 */
export function Sphere(...args: []): Sphere
export function Sphere(
  ...args:
    | [sphere: Sphere]
    | [center: Vector3, radius: number]
    | [box: BoundingBox]
    | [frustum: Frustum]
    | [poly: Polyhedron]
    | []
): Sphere {
  switch (args.length) {
    case 0: {
      return SphereInstance.wrap(
        checkSdkReturn(Raw.Sphere(), 'Sphere .emmylua/Sphere.d.lua:11 #1', {
          kind: 'Sphere',
          classes: ['Sphere'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      if (v0 instanceof SphereInstance)
        return SphereInstance.wrap(
          checkSdkReturn(Raw.Sphere(v0.native), 'Sphere .emmylua/Sphere.d.lua:6 #1', {
            kind: 'Sphere',
            classes: ['Sphere'],
          }),
        )
      if (v0 instanceof BoundingBoxInstance)
        return SphereInstance.wrap(
          checkSdkReturn(Raw.Sphere(v0.native), 'Sphere .emmylua/Sphere.d.lua:8 #1', {
            kind: 'Sphere',
            classes: ['Sphere'],
          }),
        )
      if (v0 instanceof FrustumInstance)
        return SphereInstance.wrap(
          checkSdkReturn(Raw.Sphere(v0.native), 'Sphere .emmylua/Sphere.d.lua:9 #1', {
            kind: 'Sphere',
            classes: ['Sphere'],
          }),
        )
      return SphereInstance.wrap(
        checkSdkReturn(Raw.Sphere(v0.native), 'Sphere .emmylua/Sphere.d.lua:10 #1', {
          kind: 'Sphere',
          classes: ['Sphere'],
        }),
      )
    }
    case 2: {
      const [v0, v1] = args
      return SphereInstance.wrap(
        checkSdkReturn(Raw.Sphere(v0.native, v1), 'Sphere .emmylua/Sphere.d.lua:7 #1', {
          kind: 'Sphere',
          classes: ['Sphere'],
        }),
      )
    }
  }
}

/**
 * Polyhedron math type.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class PolyhedronInstance {
  private readonly handle: Raw.Polyhedron
  private constructor(value: Raw.Polyhedron) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.Polyhedron {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.Polyhedron): PolyhedronInstance {
    return new PolyhedronInstance(value)
  }
  /** 是否内容为空。 */
  public get empty(): boolean {
    return this.native.empty
  }
  /** Define on Polyhedron using box. */
  public Define(box: BoundingBox): void {
    const [result] = this.native.Define(box.native)
    checkSdkReturn(result, 'Polyhedron:Define .emmylua/Polyhedron.d.lua:23 #1', { kind: 'nil' })
  }
  /** Add Polyhedron face. */
  public AddFace(v0: Vector3, v1: Vector3, v2: Vector3): void {
    const [result] = this.native.AddFace(v0.native, v1.native, v2.native)
    checkSdkReturn(result, 'Polyhedron:AddFace .emmylua/Polyhedron.d.lua:33 #1', { kind: 'nil' })
  }
  /** Clip on Polyhedron using plane. */
  public Clip(plane: Plane): void {
    const [result] = this.native.Clip(plane.native)
    checkSdkReturn(result, 'Polyhedron:Clip .emmylua/Polyhedron.d.lua:44 #1', { kind: 'nil' })
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'Polyhedron:Clear .emmylua/Polyhedron.d.lua:55 #1', {
      kind: 'nil',
    })
  }
  /** 将给定的变换应用到当前对象。 */
  public Transform(transform: Matrix3): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'Polyhedron:Transform .emmylua/Polyhedron.d.lua:59 #1', { kind: 'nil' })
  }
  /** 返回应用指定变换后的副本。 */
  public Transformed(transform: Matrix3): Polyhedron {
    return PolyhedronInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'Polyhedron:Transformed .emmylua/Polyhedron.d.lua:67 #1',
        { kind: 'Polyhedron', classes: ['Polyhedron'] },
      ),
    )
  }
  /** Empty on Polyhedron. */
  public Empty(): boolean {
    return checkSdkReturn(this.native.Empty(), 'Polyhedron:Empty .emmylua/Polyhedron.d.lua:74 #1', {
      kind: 'boolean',
    })
  }
  /** 从已有的 Polyhedron 创建副本。 */
  public static new(...args: [polyhedron: Polyhedron]): Polyhedron
  /** 用 box 创建 Polyhedron。 */
  public static new(...args: [box: BoundingBox]): Polyhedron
  /** 用 frustum 创建 Polyhedron。 */
  public static new(...args: [frustum: Frustum]): Polyhedron
  /** 创建使用默认参数的 Polyhedron。 */
  public static new(...args: []): Polyhedron
  public static new(
    ...args: [polyhedron: Polyhedron] | [box: BoundingBox] | [frustum: Frustum] | []
  ): Polyhedron {
    switch (args.length) {
      case 0: {
        return PolyhedronInstance.wrap(
          checkSdkReturn(Raw.Polyhedron.new(), 'Polyhedron.new .emmylua/Polyhedron.d.lua:19 #1', {
            kind: 'Polyhedron',
            classes: ['Polyhedron'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        if (v0 instanceof PolyhedronInstance)
          return PolyhedronInstance.wrap(
            checkSdkReturn(
              Raw.Polyhedron.new(v0.native),
              'Polyhedron.new .emmylua/Polyhedron.d.lua:13 #1',
              { kind: 'Polyhedron', classes: ['Polyhedron'] },
            ),
          )
        if (v0 instanceof BoundingBoxInstance)
          return PolyhedronInstance.wrap(
            checkSdkReturn(
              Raw.Polyhedron.new(v0.native),
              'Polyhedron.new .emmylua/Polyhedron.d.lua:15 #1',
              { kind: 'Polyhedron', classes: ['Polyhedron'] },
            ),
          )
        return PolyhedronInstance.wrap(
          checkSdkReturn(
            Raw.Polyhedron.new(v0.native),
            'Polyhedron.new .emmylua/Polyhedron.d.lua:17 #1',
            { kind: 'Polyhedron', classes: ['Polyhedron'] },
          ),
        )
      }
    }
  }
  /** Define Polyhedron by frustum. */
  public DefineByFrustum(frustum: Frustum): void {
    const [result] = this.native.Define(frustum.native)
    checkSdkReturn(result, 'Polyhedron:Define .emmylua/Polyhedron.d.lua:27 #1', { kind: 'nil' })
  }
  /** Transform Polyhedron by matrix3x4. */
  public TransformByMatrix3x4(transform: Matrix3x4): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'Polyhedron:Transform .emmylua/Polyhedron.d.lua:63 #1', { kind: 'nil' })
  }
  /** Add Polyhedron face by vector3. */
  public AddFaceByVector3(v0: Vector3, v1: Vector3, v2: Vector3, v3: Vector3): void {
    const [result] = this.native.AddFace(v0.native, v1.native, v2.native, v3.native)
    checkSdkReturn(result, 'Polyhedron:AddFace .emmylua/Polyhedron.d.lua:40 #1', { kind: 'nil' })
  }

  /** Clip by bounding box on Polyhedron using box. */
  public ClipByBoundingBox(box: BoundingBox): void {
    const [result] = this.native.Clip(box.native)
    checkSdkReturn(result, 'Polyhedron:Clip .emmylua/Polyhedron.d.lua:48 #1', { kind: 'nil' })
  }

  /** Clip by frustum on Polyhedron using box. */
  public ClipByFrustum(box: Frustum): void {
    const [result] = this.native.Clip(box.native)
    checkSdkReturn(result, 'Polyhedron:Clip .emmylua/Polyhedron.d.lua:52 #1', { kind: 'nil' })
  }

  /** Transformed by matrix3x4 on Polyhedron using transform. */
  public TransformedByMatrix3x4(transform: Matrix3x4): Polyhedron {
    return PolyhedronInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'Polyhedron:Transformed .emmylua/Polyhedron.d.lua:71 #1',
        { kind: 'Polyhedron', classes: ['Polyhedron'] },
      ),
    )
  }
}
/** 以 PolyhedronInstance 访问 Polyhedron 的属性和实例方法。 */
export type Polyhedron = PolyhedronInstance
/** 从已有的 Polyhedron 创建副本。 */
export function Polyhedron(...args: [polyhedron: Polyhedron]): Polyhedron
/** 用 box 创建 Polyhedron。 */
export function Polyhedron(...args: [box: BoundingBox]): Polyhedron
/** 用 frustum 创建 Polyhedron。 */
export function Polyhedron(...args: [frustum: Frustum]): Polyhedron
/** 创建使用默认参数的 Polyhedron。 */
export function Polyhedron(...args: []): Polyhedron
export function Polyhedron(
  ...args: [polyhedron: Polyhedron] | [box: BoundingBox] | [frustum: Frustum] | []
): Polyhedron {
  switch (args.length) {
    case 0: {
      return PolyhedronInstance.wrap(
        checkSdkReturn(Raw.Polyhedron(), 'Polyhedron .emmylua/Polyhedron.d.lua:9 #1', {
          kind: 'Polyhedron',
          classes: ['Polyhedron'],
        }),
      )
    }
    case 1: {
      const [v0] = args
      if (v0 instanceof PolyhedronInstance)
        return PolyhedronInstance.wrap(
          checkSdkReturn(Raw.Polyhedron(v0.native), 'Polyhedron .emmylua/Polyhedron.d.lua:6 #1', {
            kind: 'Polyhedron',
            classes: ['Polyhedron'],
          }),
        )
      if (v0 instanceof BoundingBoxInstance)
        return PolyhedronInstance.wrap(
          checkSdkReturn(Raw.Polyhedron(v0.native), 'Polyhedron .emmylua/Polyhedron.d.lua:7 #1', {
            kind: 'Polyhedron',
            classes: ['Polyhedron'],
          }),
        )
      return PolyhedronInstance.wrap(
        checkSdkReturn(Raw.Polyhedron(v0.native), 'Polyhedron .emmylua/Polyhedron.d.lua:8 #1', {
          kind: 'Polyhedron',
          classes: ['Polyhedron'],
        }),
      )
    }
  }
}

/**
 * 用于事件、属性及变量查找的字符串哈希值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class StringHashInstance {
  private readonly handle: Raw.StringHash
  private constructor(value: Raw.StringHash) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.StringHash {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.StringHash): StringHashInstance {
    return new StringHashInstance(value)
  }
  /** 当前值。 */
  public get value(): number {
    return this.native.value
  }
  /** Value on StringHash. */
  public Value(): number {
    return checkSdkReturn(this.native.Value(), 'StringHash:Value .emmylua/StringHash.d.lua:23 #1', {
      kind: 'integer',
    })
  }
  /** 返回当前值的字符串表示。 */
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'StringHash:ToString .emmylua/StringHash.d.lua:26 #1',
      { kind: 'string' },
    )
  }
  /** 计算当前值的哈希。 */
  public ToHash(): number {
    return checkSdkReturn(
      this.native.ToHash(),
      'StringHash:ToHash .emmylua/StringHash.d.lua:29 #1',
      { kind: 'integer' },
    )
  }
  /** Calculate on StringHash using str, hash. */
  public Calculate(str: string, ...options: [hash?: number]): number {
    return checkSdkReturn(
      this.native.Calculate(str, ...options),
      'StringHash:Calculate .emmylua/StringHash.d.lua:34 #1',
      { kind: 'integer' },
    )
  }
  /** 用 str 创建 StringHash。 */
  public static new(...args: [str: string]): StringHash
  /** 创建使用默认参数的 StringHash。 */
  public static new(...args: []): StringHash
  public static new(...args: [str: string] | []): StringHash {
    switch (args.length) {
      case 0: {
        return StringHashInstance.wrap(
          checkSdkReturn(Raw.StringHash.new(), 'StringHash.new .emmylua/StringHash.d.lua:20 #1', {
            kind: 'StringHash',
            classes: ['StringHash'],
          }),
        )
      }
      case 1: {
        const [v0] = args
        return StringHashInstance.wrap(
          checkSdkReturn(Raw.StringHash.new(v0), 'StringHash.new .emmylua/StringHash.d.lua:18 #1', {
            kind: 'StringHash',
            classes: ['StringHash'],
          }),
        )
      }
    }
  }
  /** 从已有值复制数据。 */
  public static copy(hash: StringHash): StringHash {
    return StringHashInstance.wrap(
      checkSdkReturn(
        Raw.StringHash.new(hash.native),
        'StringHash.new .emmylua/StringHash.d.lua:16 #1',
        { kind: 'StringHash', classes: ['StringHash'] },
      ),
    )
  }
  /** 各分量均为零的向量。 */
  public get ZERO(): StringHash {
    const hash = this.native.ZERO
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
}
/** 用于事件、属性及变量查找的字符串哈希值。 */
export type StringHash = StringHashInstance
/** 用 text 创建 StringHash。 */
export function StringHash(text: string): StringHash {
  return StringHashInstance.wrap(
    checkSdkReturn(Raw.StringHash(text), 'StringHash .emmylua/StringHash.d.lua:7 #1', {
      kind: 'StringHash',
      classes: ['StringHash'],
    }),
  )
}
/** Copy string hash. */
export function CopyStringHash(hash: StringHash): StringHash {
  return StringHashInstance.wrap(
    checkSdkReturn(Raw.StringHash(hash.native), 'StringHash .emmylua/StringHash.d.lua:6 #1', {
      kind: 'StringHash',
      classes: ['StringHash'],
    }),
  )
}

/**
 * 可指定种子并保存状态的随机数生成器。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RandomGeneratorInstance {
  private readonly handle: Raw.RandomGenerator
  private constructor(value: Raw.RandomGenerator) {
    this.handle = value
  }
  /** @internal */
  public get native(): Raw.RandomGenerator {
    return this.handle
  }
  /** @internal */
  public static wrap(value: Raw.RandomGenerator): RandomGeneratorInstance {
    return new RandomGeneratorInstance(value)
  }
  /** Restart the sequence from an integer seed. */
  public SetSeed(seed: number): void {
    const [result] = this.native.SetSeed(seed)
    checkSdkReturn(result, 'RandomGenerator:SetSeed .emmylua/RandomGenerator.d.lua:17 #1', {
      kind: 'nil',
    })
  }
  /**
   * Return the internal state as an integer. SetState() with it continues the sequence exactly (save, replay,
   * network sync).
   */
  public GetState(): number {
    return checkSdkReturn(
      this.native.GetState(),
      'RandomGenerator:GetState .emmylua/RandomGenerator.d.lua:22 #1',
      { kind: 'integer' },
    )
  }
  /** Restore a state returned by GetState(). */
  public SetState(state: number): void {
    const [result] = this.native.SetState(state)
    checkSdkReturn(result, 'RandomGenerator:SetState .emmylua/RandomGenerator.d.lua:27 #1', {
      kind: 'nil',
    })
  }
  /** Return the next 32-bit value as an integer (0 to 4294967295). */
  public NextUInt(): number {
    return checkSdkReturn(
      this.native.NextUInt(),
      'RandomGenerator:NextUInt .emmylua/RandomGenerator.d.lua:31 #1',
      { kind: 'integer' },
    )
  }
  /** Return a number in [0, 1). */
  public Next(): number {
    return checkSdkReturn(
      this.native.Next(),
      'RandomGenerator:Next .emmylua/RandomGenerator.d.lua:35 #1',
      { kind: 'number' },
    )
  }
  /** Return a number from min (inclusive) towards max (exclusive). */
  public Range(min: number, max: number): number {
    return checkSdkReturn(
      this.native.Range(min, max),
      'RandomGenerator:Range .emmylua/RandomGenerator.d.lua:41 #1',
      { kind: 'number' },
    )
  }
  /** Return an integer in [min, max], both inclusive and within the 32-bit signed range, without bias. */
  public RangeInt(min: number, max: number): number {
    return checkSdkReturn(
      this.native.RangeInt(min, max),
      'RandomGenerator:RangeInt .emmylua/RandomGenerator.d.lua:47 #1',
      { kind: 'integer' },
    )
  }
  /** Return a normally distributed number with the given mean and standard deviation. */
  public Normal(...options: [mean?: number, stddev?: number]): number {
    return checkSdkReturn(
      this.native.Normal(...options),
      'RandomGenerator:Normal .emmylua/RandomGenerator.d.lua:53 #1',
      { kind: 'number' },
    )
  }
  /** Return the 32-bit FNV-1a hash of a string's bytes as an integer, for turning names into seeds. */
  public Hash(text: string): number {
    return checkSdkReturn(
      this.native.Hash(text),
      'RandomGenerator:Hash .emmylua/RandomGenerator.d.lua:58 #1',
      { kind: 'integer' },
    )
  }
  /** 用 seed 创建 RandomGenerator。 */
  public static new(...options: [seed?: number]): RandomGenerator {
    if (options.length === 0)
      return RandomGeneratorInstance.wrap(
        checkSdkReturn(
          Raw.RandomGenerator.new(),
          'RandomGenerator.new .emmylua/RandomGenerator.d.lua:12 #1',
          { kind: 'RandomGenerator', classes: ['RandomGenerator'] },
        ),
      )
    return RandomGeneratorInstance.wrap(
      checkSdkReturn(
        Raw.RandomGenerator.new(...options),
        'RandomGenerator.new .emmylua/RandomGenerator.d.lua:10 #1',
        { kind: 'RandomGenerator', classes: ['RandomGenerator'] },
      ),
    )
  }
}
/** 可指定种子并保存状态的随机数生成器。 */
export type RandomGenerator = RandomGeneratorInstance
/** 用 seed 创建 RandomGenerator。 */
export function RandomGenerator(...options: [seed?: number]): RandomGenerator {
  if (options.length === 0)
    return RandomGeneratorInstance.wrap(
      checkSdkReturn(Raw.RandomGenerator(), 'RandomGenerator .emmylua/RandomGenerator.d.lua:7 #1', {
        kind: 'RandomGenerator',
        classes: ['RandomGenerator'],
      }),
    )
  return RandomGeneratorInstance.wrap(
    checkSdkReturn(
      Raw.RandomGenerator(...options),
      'RandomGenerator .emmylua/RandomGenerator.d.lua:6 #1',
      { kind: 'RandomGenerator', classes: ['RandomGenerator'] },
    ),
  )
}
/** 读取屏幕安全区域各边的内缩距离。 */
export function GetSafeAreaInsets(...options: [calcScale?: boolean]): Rect {
  return RectInstance.wrap(
    checkSdkReturn(
      Raw.GetSafeAreaInsets(...options),
      'GetSafeAreaInsets .emmylua/Common.d.lua:10 #1',
      { kind: 'Rect', classes: ['Rect'] },
    ),
  )
}
/** Convert to color. */
export function ToColor(source: string): Color {
  return ColorInstance.wrap(
    checkSdkReturn(Raw.ToColor(source), 'ToColor .emmylua/StringUtils.d.lua:35 #1', {
      kind: 'Color',
      classes: ['Color'],
    }),
  )
}
/** Convert to integer rect. */
export function ToIntRect(source: string): IntRect {
  return IntRectInstance.wrap(
    checkSdkReturn(Raw.ToIntRect(source), 'ToIntRect .emmylua/StringUtils.d.lua:39 #1', {
      kind: 'IntRect',
      classes: ['IntRect'],
    }),
  )
}
/** Convert to integer vector2. */
export function ToIntVector2(source: string): IntVector2 {
  return IntVector2Instance.wrap(
    checkSdkReturn(Raw.ToIntVector2(source), 'ToIntVector2 .emmylua/StringUtils.d.lua:43 #1', {
      kind: 'IntVector2',
      classes: ['IntVector2'],
    }),
  )
}
/** Convert to integer vector3. */
export function ToIntVector3(source: string): IntVector3 {
  return IntVector3Instance.wrap(
    checkSdkReturn(Raw.ToIntVector3(source), 'ToIntVector3 .emmylua/StringUtils.d.lua:47 #1', {
      kind: 'IntVector3',
      classes: ['IntVector3'],
    }),
  )
}
/** Convert to quaternion. */
export function ToQuaternion(source: string): Quaternion {
  return QuaternionInstance.wrap(
    checkSdkReturn(Raw.ToQuaternion(source), 'ToQuaternion .emmylua/StringUtils.d.lua:51 #1', {
      kind: 'Quaternion',
      classes: ['Quaternion'],
    }),
  )
}
/** Convert to rect. */
export function ToRect(source: string): Rect {
  return RectInstance.wrap(
    checkSdkReturn(Raw.ToRect(source), 'ToRect .emmylua/StringUtils.d.lua:55 #1', {
      kind: 'Rect',
      classes: ['Rect'],
    }),
  )
}
/** Convert to vector2. */
export function ToVector2(source: string): Vector2 {
  return Vector2Instance.wrap(
    checkSdkReturn(Raw.ToVector2(source), 'ToVector2 .emmylua/StringUtils.d.lua:59 #1', {
      kind: 'Vector2',
      classes: ['Vector2'],
    }),
  )
}
/** Convert to vector3. */
export function ToVector3(source: string): Vector3 {
  return Vector3Instance.wrap(
    checkSdkReturn(Raw.ToVector3(source), 'ToVector3 .emmylua/StringUtils.d.lua:63 #1', {
      kind: 'Vector3',
      classes: ['Vector3'],
    }),
  )
}
/** Convert to vector4. */
export function ToVector4(source: string, ...options: [allowMissingCoords?: boolean]): Vector4 {
  return Vector4Instance.wrap(
    checkSdkReturn(
      Raw.ToVector4(source, ...options),
      'ToVector4 .emmylua/StringUtils.d.lua:68 #1',
      { kind: 'Vector4', classes: ['Vector4'] },
    ),
  )
}
/** Convert to matrix3. */
export function ToMatrix3(source: string): Matrix3 {
  return Matrix3Instance.wrap(
    checkSdkReturn(Raw.ToMatrix3(source), 'ToMatrix3 .emmylua/StringUtils.d.lua:72 #1', {
      kind: 'Matrix3',
      classes: ['Matrix3'],
    }),
  )
}
/** Convert to matrix3x4. */
export function ToMatrix3x4(source: string): Matrix3x4 {
  return Matrix3x4Instance.wrap(
    checkSdkReturn(Raw.ToMatrix3x4(source), 'ToMatrix3x4 .emmylua/StringUtils.d.lua:76 #1', {
      kind: 'Matrix3x4',
      classes: ['Matrix3x4'],
    }),
  )
}
/** Convert to matrix4. */
export function ToMatrix4(source: string): Matrix4 {
  return Matrix4Instance.wrap(
    checkSdkReturn(Raw.ToMatrix4(source), 'ToMatrix4 .emmylua/StringUtils.d.lua:80 #1', {
      kind: 'Matrix4',
      classes: ['Matrix4'],
    }),
  )
}

/**
 * 按分量在线性插值的两个端点之间取值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorLerp(lhs: Vector2, rhs: Vector2, t: Vector2): Vector2
/** 按分量在线性插值的两个端点之间取值。 */
export function VectorLerp(lhs: Vector3, rhs: Vector3, t: Vector3): Vector3
/** 按分量在线性插值的两个端点之间取值。 */
export function VectorLerp(lhs: Vector4, rhs: Vector4, t: Vector4): Vector4
export function VectorLerp(
  ...args:
    | [lhs: Vector2, rhs: Vector2, t: Vector2]
    | [lhs: Vector3, rhs: Vector3, t: Vector3]
    | [lhs: Vector4, rhs: Vector4, t: Vector4]
) {
  function isVector2Input(
    values:
      | [lhs: Vector2, rhs: Vector2, t: Vector2]
      | [lhs: Vector3, rhs: Vector3, t: Vector3]
      | [lhs: Vector4, rhs: Vector4, t: Vector4],
  ): values is [lhs: Vector2, rhs: Vector2, t: Vector2] {
    return values[0] instanceof Vector2Instance
  }
  if (isVector2Input(args)) {
    const [v0, v1, v2] = args
    return Vector2Instance.wrap(
      checkSdkReturn(
        Raw.VectorLerp(v0.native, v1.native, v2.native),
        'VectorLerp .emmylua/Vector2.d.lua:126 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  function isVector3Input(
    values: [lhs: Vector3, rhs: Vector3, t: Vector3] | [lhs: Vector4, rhs: Vector4, t: Vector4],
  ): values is [lhs: Vector3, rhs: Vector3, t: Vector3] {
    return values[0] instanceof Vector3Instance
  }
  if (isVector3Input(args)) {
    const [v0, v1, v2] = args
    return Vector3Instance.wrap(
      checkSdkReturn(
        Raw.VectorLerp(v0.native, v1.native, v2.native),
        'VectorLerp .emmylua/Vector3.d.lua:169 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  const [v0, v1, v2] = args
  return Vector4Instance.wrap(
    checkSdkReturn(
      Raw.VectorLerp(v0.native, v1.native, v2.native),
      'VectorLerp .emmylua/Vector4.d.lua:72 #1',
      { kind: 'Vector4', classes: ['Vector4'] },
    ),
  )
}

/**
 * 取两个向量各分量中的较小值组成新向量。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorMin(lhs: Vector2, rhs: Vector2): Vector2
/** 取两个向量各分量中的较小值组成新向量。 */
export function VectorMin(lhs: IntVector2, rhs: IntVector2): IntVector2
/** 取两个向量各分量中的较小值组成新向量。 */
export function VectorMin(lhs: Vector3, rhs: Vector3): Vector3
/** 取两个向量各分量中的较小值组成新向量。 */
export function VectorMin(lhs: IntVector3, rhs: IntVector3): IntVector3
/** 取两个向量各分量中的较小值组成新向量。 */
export function VectorMin(lhs: Vector4, rhs: Vector4): Vector4
export function VectorMin(
  ...args:
    | [lhs: Vector2, rhs: Vector2]
    | [lhs: IntVector2, rhs: IntVector2]
    | [lhs: Vector3, rhs: Vector3]
    | [lhs: IntVector3, rhs: IntVector3]
    | [lhs: Vector4, rhs: Vector4]
) {
  function isVector2Input(
    values:
      | [lhs: Vector2, rhs: Vector2]
      | [lhs: IntVector2, rhs: IntVector2]
      | [lhs: Vector3, rhs: Vector3]
      | [lhs: IntVector3, rhs: IntVector3]
      | [lhs: Vector4, rhs: Vector4],
  ): values is [lhs: Vector2, rhs: Vector2] {
    return values[0] instanceof Vector2Instance
  }
  if (isVector2Input(args)) {
    const [v0, v1] = args
    return Vector2Instance.wrap(
      checkSdkReturn(
        Raw.VectorMin(v0.native, v1.native),
        'VectorMin .emmylua/Vector2.d.lua:131 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  function isIntVector2Input(
    values:
      | [lhs: IntVector2, rhs: IntVector2]
      | [lhs: Vector3, rhs: Vector3]
      | [lhs: IntVector3, rhs: IntVector3]
      | [lhs: Vector4, rhs: Vector4],
  ): values is [lhs: IntVector2, rhs: IntVector2] {
    return values[0] instanceof IntVector2Instance
  }
  if (isIntVector2Input(args)) {
    const [v0, v1] = args
    return IntVector2Instance.wrap(
      checkSdkReturn(
        Raw.VectorMin(v0.native, v1.native),
        'VectorMin .emmylua/Vector2.d.lua:165 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  function isVector3Input(
    values:
      | [lhs: Vector3, rhs: Vector3]
      | [lhs: IntVector3, rhs: IntVector3]
      | [lhs: Vector4, rhs: Vector4],
  ): values is [lhs: Vector3, rhs: Vector3] {
    return values[0] instanceof Vector3Instance
  }
  if (isVector3Input(args)) {
    const [v0, v1] = args
    return Vector3Instance.wrap(
      checkSdkReturn(
        Raw.VectorMin(v0.native, v1.native),
        'VectorMin .emmylua/Vector3.d.lua:174 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  function isIntVector3Input(
    values: [lhs: IntVector3, rhs: IntVector3] | [lhs: Vector4, rhs: Vector4],
  ): values is [lhs: IntVector3, rhs: IntVector3] {
    return values[0] instanceof IntVector3Instance
  }
  if (isIntVector3Input(args)) {
    const [v0, v1] = args
    return IntVector3Instance.wrap(
      checkSdkReturn(
        Raw.VectorMin(v0.native, v1.native),
        'VectorMin .emmylua/Vector3.d.lua:208 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  const [v0, v1] = args
  return Vector4Instance.wrap(
    checkSdkReturn(Raw.VectorMin(v0.native, v1.native), 'VectorMin .emmylua/Vector4.d.lua:77 #1', {
      kind: 'Vector4',
      classes: ['Vector4'],
    }),
  )
}

/**
 * 取两个向量各分量中的较大值组成新向量。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorMax(lhs: Vector2, rhs: Vector2): Vector2
/** 取两个向量各分量中的较大值组成新向量。 */
export function VectorMax(lhs: IntVector2, rhs: IntVector2): IntVector2
/** 取两个向量各分量中的较大值组成新向量。 */
export function VectorMax(lhs: Vector3, rhs: Vector3): Vector3
/** 取两个向量各分量中的较大值组成新向量。 */
export function VectorMax(lhs: IntVector3, rhs: IntVector3): IntVector3
/** 取两个向量各分量中的较大值组成新向量。 */
export function VectorMax(lhs: Vector4, rhs: Vector4): Vector4
export function VectorMax(
  ...args:
    | [lhs: Vector2, rhs: Vector2]
    | [lhs: IntVector2, rhs: IntVector2]
    | [lhs: Vector3, rhs: Vector3]
    | [lhs: IntVector3, rhs: IntVector3]
    | [lhs: Vector4, rhs: Vector4]
) {
  function isVector2Input(
    values:
      | [lhs: Vector2, rhs: Vector2]
      | [lhs: IntVector2, rhs: IntVector2]
      | [lhs: Vector3, rhs: Vector3]
      | [lhs: IntVector3, rhs: IntVector3]
      | [lhs: Vector4, rhs: Vector4],
  ): values is [lhs: Vector2, rhs: Vector2] {
    return values[0] instanceof Vector2Instance
  }
  if (isVector2Input(args)) {
    const [v0, v1] = args
    return Vector2Instance.wrap(
      checkSdkReturn(
        Raw.VectorMax(v0.native, v1.native),
        'VectorMax .emmylua/Vector2.d.lua:136 #1',
        { kind: 'Vector2', classes: ['Vector2'] },
      ),
    )
  }
  function isIntVector2Input(
    values:
      | [lhs: IntVector2, rhs: IntVector2]
      | [lhs: Vector3, rhs: Vector3]
      | [lhs: IntVector3, rhs: IntVector3]
      | [lhs: Vector4, rhs: Vector4],
  ): values is [lhs: IntVector2, rhs: IntVector2] {
    return values[0] instanceof IntVector2Instance
  }
  if (isIntVector2Input(args)) {
    const [v0, v1] = args
    return IntVector2Instance.wrap(
      checkSdkReturn(
        Raw.VectorMax(v0.native, v1.native),
        'VectorMax .emmylua/Vector2.d.lua:170 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  }
  function isVector3Input(
    values:
      | [lhs: Vector3, rhs: Vector3]
      | [lhs: IntVector3, rhs: IntVector3]
      | [lhs: Vector4, rhs: Vector4],
  ): values is [lhs: Vector3, rhs: Vector3] {
    return values[0] instanceof Vector3Instance
  }
  if (isVector3Input(args)) {
    const [v0, v1] = args
    return Vector3Instance.wrap(
      checkSdkReturn(
        Raw.VectorMax(v0.native, v1.native),
        'VectorMax .emmylua/Vector3.d.lua:179 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  function isIntVector3Input(
    values: [lhs: IntVector3, rhs: IntVector3] | [lhs: Vector4, rhs: Vector4],
  ): values is [lhs: IntVector3, rhs: IntVector3] {
    return values[0] instanceof IntVector3Instance
  }
  if (isIntVector3Input(args)) {
    const [v0, v1] = args
    return IntVector3Instance.wrap(
      checkSdkReturn(
        Raw.VectorMax(v0.native, v1.native),
        'VectorMax .emmylua/Vector3.d.lua:213 #1',
        { kind: 'IntVector3', classes: ['IntVector3'] },
      ),
    )
  }
  const [v0, v1] = args
  return Vector4Instance.wrap(
    checkSdkReturn(Raw.VectorMax(v0.native, v1.native), 'VectorMax .emmylua/Vector4.d.lua:82 #1', {
      kind: 'Vector4',
      classes: ['Vector4'],
    }),
  )
}

/**
 * 对每个向量分量分别向下取整。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorFloor(vec: Vector2): Vector2
/** 对每个向量分量分别向下取整。 */
export function VectorFloor(vec: Vector3): Vector3
/** 对每个向量分量分别向下取整。 */
export function VectorFloor(vec: Vector4): Vector4
export function VectorFloor(...args: [vec: Vector2] | [vec: Vector3] | [vec: Vector4]) {
  const [v0] = args
  if (v0 instanceof Vector2Instance)
    return Vector2Instance.wrap(
      checkSdkReturn(Raw.VectorFloor(v0.native), 'VectorFloor .emmylua/Vector2.d.lua:140 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  if (v0 instanceof Vector3Instance)
    return Vector3Instance.wrap(
      checkSdkReturn(Raw.VectorFloor(v0.native), 'VectorFloor .emmylua/Vector3.d.lua:183 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  return Vector4Instance.wrap(
    checkSdkReturn(Raw.VectorFloor(v0.native), 'VectorFloor .emmylua/Vector4.d.lua:86 #1', {
      kind: 'Vector4',
      classes: ['Vector4'],
    }),
  )
}

/**
 * 对每个向量分量分别四舍五入。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorRound(vec: Vector2): Vector2
/** 对每个向量分量分别四舍五入。 */
export function VectorRound(vec: Vector3): Vector3
/** 对每个向量分量分别四舍五入。 */
export function VectorRound(vec: Vector4): Vector4
export function VectorRound(...args: [vec: Vector2] | [vec: Vector3] | [vec: Vector4]) {
  const [v0] = args
  if (v0 instanceof Vector2Instance)
    return Vector2Instance.wrap(
      checkSdkReturn(Raw.VectorRound(v0.native), 'VectorRound .emmylua/Vector2.d.lua:144 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  if (v0 instanceof Vector3Instance)
    return Vector3Instance.wrap(
      checkSdkReturn(Raw.VectorRound(v0.native), 'VectorRound .emmylua/Vector3.d.lua:187 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  return Vector4Instance.wrap(
    checkSdkReturn(Raw.VectorRound(v0.native), 'VectorRound .emmylua/Vector4.d.lua:90 #1', {
      kind: 'Vector4',
      classes: ['Vector4'],
    }),
  )
}

/**
 * 对每个向量分量分别向上取整。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorCeil(vec: Vector2): Vector2
/** 对每个向量分量分别向上取整。 */
export function VectorCeil(vec: Vector3): Vector3
/** 对每个向量分量分别向上取整。 */
export function VectorCeil(vec: Vector4): Vector4
export function VectorCeil(...args: [vec: Vector2] | [vec: Vector3] | [vec: Vector4]) {
  const [v0] = args
  if (v0 instanceof Vector2Instance)
    return Vector2Instance.wrap(
      checkSdkReturn(Raw.VectorCeil(v0.native), 'VectorCeil .emmylua/Vector2.d.lua:148 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  if (v0 instanceof Vector3Instance)
    return Vector3Instance.wrap(
      checkSdkReturn(Raw.VectorCeil(v0.native), 'VectorCeil .emmylua/Vector3.d.lua:191 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  return Vector4Instance.wrap(
    checkSdkReturn(Raw.VectorCeil(v0.native), 'VectorCeil .emmylua/Vector4.d.lua:94 #1', {
      kind: 'Vector4',
      classes: ['Vector4'],
    }),
  )
}

/**
 * Vector floor to int using vec.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorFloorToInt(vec: Vector2): IntVector2
/** Vector floor to int using vec. */
export function VectorFloorToInt(vec: Vector3): IntVector3
export function VectorFloorToInt(...args: [vec: Vector2] | [vec: Vector3]) {
  const [v0] = args
  if (v0 instanceof Vector2Instance)
    return IntVector2Instance.wrap(
      checkSdkReturn(
        Raw.VectorFloorToInt(v0.native),
        'VectorFloorToInt .emmylua/Vector2.d.lua:152 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  return IntVector3Instance.wrap(
    checkSdkReturn(
      Raw.VectorFloorToInt(v0.native),
      'VectorFloorToInt .emmylua/Vector3.d.lua:195 #1',
      { kind: 'IntVector3', classes: ['IntVector3'] },
    ),
  )
}

/**
 * Vector round to int using vec.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorRoundToInt(vec: Vector2): IntVector2
/** Vector round to int using vec. */
export function VectorRoundToInt(vec: Vector3): IntVector3
export function VectorRoundToInt(...args: [vec: Vector2] | [vec: Vector3]) {
  const [v0] = args
  if (v0 instanceof Vector2Instance)
    return IntVector2Instance.wrap(
      checkSdkReturn(
        Raw.VectorRoundToInt(v0.native),
        'VectorRoundToInt .emmylua/Vector2.d.lua:156 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  return IntVector3Instance.wrap(
    checkSdkReturn(
      Raw.VectorRoundToInt(v0.native),
      'VectorRoundToInt .emmylua/Vector3.d.lua:199 #1',
      { kind: 'IntVector3', classes: ['IntVector3'] },
    ),
  )
}

/**
 * Vector ceil to int using vec.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorCeilToInt(vec: Vector2): IntVector2
/** Vector ceil to int using vec. */
export function VectorCeilToInt(vec: Vector3): IntVector3
export function VectorCeilToInt(...args: [vec: Vector2] | [vec: Vector3]) {
  const [v0] = args
  if (v0 instanceof Vector2Instance)
    return IntVector2Instance.wrap(
      checkSdkReturn(
        Raw.VectorCeilToInt(v0.native),
        'VectorCeilToInt .emmylua/Vector2.d.lua:160 #1',
        { kind: 'IntVector2', classes: ['IntVector2'] },
      ),
    )
  return IntVector3Instance.wrap(
    checkSdkReturn(
      Raw.VectorCeilToInt(v0.native),
      'VectorCeilToInt .emmylua/Vector3.d.lua:203 #1',
      { kind: 'IntVector3', classes: ['IntVector3'] },
    ),
  )
}

/**
 * 根据输入生成可重复的伪随机值。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function StableRandom(...args: [seed: Vector2]): number
/** 根据输入生成可重复的伪随机值。 */
export function StableRandom(...args: [seed: number]): number
/** 根据输入生成可重复的伪随机值。 */
export function StableRandom(...args: [seed: Vector3]): number
export function StableRandom(...args: [seed: Vector2] | [seed: number] | [seed: Vector3]): number {
  const [v0] = args
  if (v0 instanceof Vector2Instance)
    return checkSdkReturn(
      Raw.StableRandom(v0.native),
      'StableRandom .emmylua/Vector2.d.lua:174 #1',
      { kind: 'number' },
    )
  if (typeof v0 === 'number')
    return checkSdkReturn(Raw.StableRandom(v0), 'StableRandom .emmylua/Vector2.d.lua:178 #1', {
      kind: 'number',
    })
  return checkSdkReturn(Raw.StableRandom(v0.native), 'StableRandom .emmylua/Vector3.d.lua:217 #1', {
    kind: 'number',
  })
}

/**
 * Empty string hash.
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function EmptyStringHash(): StringHash {
  return StringHashInstance.wrap(
    checkSdkReturn(Raw.StringHash(), 'StringHash .emmylua/StringHash.d.lua:8 #1', {
      kind: 'StringHash',
      classes: ['StringHash'],
    }),
  )
}
