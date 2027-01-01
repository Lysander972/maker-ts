import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'

/**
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
  public get x(): number {
    return this.native.x
  }
  public set x(value: number) {
    this.native.x = value
  }
  public get y(): number {
    return this.native.y
  }
  public set y(value: number) {
    this.native.y = value
  }
  public get length(): number {
    return this.native.length
  }
  public get lengthSquared(): number {
    return this.native.lengthSquared
  }
  public get normalized(): Vector2 {
    return Vector2Instance.wrap(this.native.normalized)
  }
  public get abs(): Vector2 {
    return Vector2Instance.wrap(this.native.abs)
  }
  public get ZERO(): Vector2 {
    return Vector2Instance.wrap(this.native.ZERO)
  }
  public get LEFT(): Vector2 {
    return Vector2Instance.wrap(this.native.LEFT)
  }
  public get RIGHT(): Vector2 {
    return Vector2Instance.wrap(this.native.RIGHT)
  }
  public get UP(): Vector2 {
    return Vector2Instance.wrap(this.native.UP)
  }
  public get DOWN(): Vector2 {
    return Vector2Instance.wrap(this.native.DOWN)
  }
  public get ONE(): Vector2 {
    return Vector2Instance.wrap(this.native.ONE)
  }
  public Length(): number {
    return checkSdkReturn(this.native.Length(), 'Vector2:Length .emmylua/Vector2.d.lua:39 #1', {
      kind: 'number',
    })
  }
  public LengthSquared(): number {
    return checkSdkReturn(
      this.native.LengthSquared(),
      'Vector2:LengthSquared .emmylua/Vector2.d.lua:42 #1',
      { kind: 'number' },
    )
  }
  public DotProduct(rhs: Vector2): number {
    return checkSdkReturn(
      this.native.DotProduct(rhs.native),
      'Vector2:DotProduct .emmylua/Vector2.d.lua:46 #1',
      { kind: 'number' },
    )
  }
  public AbsDotProduct(rhs: Vector2): number {
    return checkSdkReturn(
      this.native.AbsDotProduct(rhs.native),
      'Vector2:AbsDotProduct .emmylua/Vector2.d.lua:50 #1',
      { kind: 'number' },
    )
  }
  public ProjectOntoAxis(axis: Vector2): number {
    return checkSdkReturn(
      this.native.ProjectOntoAxis(axis.native),
      'Vector2:ProjectOntoAxis .emmylua/Vector2.d.lua:54 #1',
      { kind: 'number' },
    )
  }
  public Angle(rhs: Vector2): number {
    return checkSdkReturn(
      this.native.Angle(rhs.native),
      'Vector2:Angle .emmylua/Vector2.d.lua:58 #1',
      { kind: 'number' },
    )
  }
  public Abs(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.Abs(), 'Vector2:Abs .emmylua/Vector2.d.lua:61 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  public Lerp(rhs: Vector2, t: number): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.Lerp(rhs.native, t), 'Vector2:Lerp .emmylua/Vector2.d.lua:66 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  public Equals(rhs: Vector2): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Vector2:Equals .emmylua/Vector2.d.lua:70 #1',
      { kind: 'boolean' },
    )
  }
  public IsNaN(): boolean {
    return checkSdkReturn(this.native.IsNaN(), 'Vector2:IsNaN .emmylua/Vector2.d.lua:73 #1', {
      kind: 'boolean',
    })
  }
  public Normalized(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.Normalized(), 'Vector2:Normalized .emmylua/Vector2.d.lua:76 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  public ToString(): string {
    return checkSdkReturn(this.native.ToString(), 'Vector2:ToString .emmylua/Vector2.d.lua:79 #1', {
      kind: 'string',
    })
  }
  public static new(...args: [vector: Vector2]): Vector2
  public static new(...args: [x: number, y: number]): Vector2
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
export type Vector2 = Vector2Instance
export function Vector2(...args: [vector: Vector2]): Vector2
export function Vector2(...args: [x: number, y: number]): Vector2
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
  public get x(): number {
    return this.native.x
  }
  public set x(value: number) {
    this.native.x = value
  }
  public get y(): number {
    return this.native.y
  }
  public set y(value: number) {
    this.native.y = value
  }
  public get z(): number {
    return this.native.z
  }
  public set z(value: number) {
    this.native.z = value
  }
  public get length(): number {
    return this.native.length
  }
  public get lengthSquared(): number {
    return this.native.lengthSquared
  }
  public get normalized(): Vector3 {
    return Vector3Instance.wrap(this.native.normalized)
  }
  public get abs(): Vector3 {
    return Vector3Instance.wrap(this.native.abs)
  }
  public get ZERO(): Vector3 {
    return Vector3Instance.wrap(this.native.ZERO)
  }
  public get LEFT(): Vector3 {
    return Vector3Instance.wrap(this.native.LEFT)
  }
  public get RIGHT(): Vector3 {
    return Vector3Instance.wrap(this.native.RIGHT)
  }
  public get UP(): Vector3 {
    return Vector3Instance.wrap(this.native.UP)
  }
  public get DOWN(): Vector3 {
    return Vector3Instance.wrap(this.native.DOWN)
  }
  public get FORWARD(): Vector3 {
    return Vector3Instance.wrap(this.native.FORWARD)
  }
  public get BACK(): Vector3 {
    return Vector3Instance.wrap(this.native.BACK)
  }
  public get ONE(): Vector3 {
    return Vector3Instance.wrap(this.native.ONE)
  }
  public Length(): number {
    return checkSdkReturn(this.native.Length(), 'Vector3:Length .emmylua/Vector3.d.lua:51 #1', {
      kind: 'number',
    })
  }
  public LengthSquared(): number {
    return checkSdkReturn(
      this.native.LengthSquared(),
      'Vector3:LengthSquared .emmylua/Vector3.d.lua:54 #1',
      { kind: 'number' },
    )
  }
  public DotProduct(rhs: Vector3): number {
    return checkSdkReturn(
      this.native.DotProduct(rhs.native),
      'Vector3:DotProduct .emmylua/Vector3.d.lua:58 #1',
      { kind: 'number' },
    )
  }
  public AbsDotProduct(rhs: Vector3): number {
    return checkSdkReturn(
      this.native.AbsDotProduct(rhs.native),
      'Vector3:AbsDotProduct .emmylua/Vector3.d.lua:62 #1',
      { kind: 'number' },
    )
  }
  public ProjectOntoAxis(axis: Vector3): number {
    return checkSdkReturn(
      this.native.ProjectOntoAxis(axis.native),
      'Vector3:ProjectOntoAxis .emmylua/Vector3.d.lua:66 #1',
      { kind: 'number' },
    )
  }
  public ProjectOntoPlane(origin: Vector3, normal: Vector3): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ProjectOntoPlane(origin.native, normal.native),
        'Vector3:ProjectOntoPlane .emmylua/Vector3.d.lua:71 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public ProjectOntoLine(from: Vector3, to: Vector3, ...options: [clamped?: boolean]): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ProjectOntoLine(from.native, to.native, ...options),
        'Vector3:ProjectOntoLine .emmylua/Vector3.d.lua:77 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public DistanceToPoint(point: Vector3): number {
    return checkSdkReturn(
      this.native.DistanceToPoint(point.native),
      'Vector3:DistanceToPoint .emmylua/Vector3.d.lua:81 #1',
      { kind: 'number' },
    )
  }
  public DistanceToPlane(origin: Vector3, normal: Vector3): number {
    return checkSdkReturn(
      this.native.DistanceToPlane(origin.native, normal.native),
      'Vector3:DistanceToPlane .emmylua/Vector3.d.lua:86 #1',
      { kind: 'number' },
    )
  }
  public Orthogonalize(axis: Vector3): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.Orthogonalize(axis.native),
        'Vector3:Orthogonalize .emmylua/Vector3.d.lua:90 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public CrossProduct(rhs: Vector3): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.CrossProduct(rhs.native),
        'Vector3:CrossProduct .emmylua/Vector3.d.lua:94 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public Abs(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Abs(), 'Vector3:Abs .emmylua/Vector3.d.lua:97 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  public Lerp(rhs: Vector3, t: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.Lerp(rhs.native, t),
        'Vector3:Lerp .emmylua/Vector3.d.lua:102 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public Equals(rhs: Vector3): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Vector3:Equals .emmylua/Vector3.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  public IsNaN(): boolean {
    return checkSdkReturn(this.native.IsNaN(), 'Vector3:IsNaN .emmylua/Vector3.d.lua:109 #1', {
      kind: 'boolean',
    })
  }
  public Angle(rhs: Vector3): number {
    return checkSdkReturn(
      this.native.Angle(rhs.native),
      'Vector3:Angle .emmylua/Vector3.d.lua:113 #1',
      { kind: 'number' },
    )
  }
  public Normalized(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Normalized(), 'Vector3:Normalized .emmylua/Vector3.d.lua:116 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'Vector3:ToString .emmylua/Vector3.d.lua:119 #1',
      { kind: 'string' },
    )
  }
  public static new(...args: [vector: Vector3]): Vector3
  public static new(...args: [vector: Vector2, z: number]): Vector3
  public static new(...args: [vector: Vector2]): Vector3
  public static new(...args: [x: number, y: number, z: number]): Vector3
  public static new(...args: [x: number, y: number]): Vector3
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
export type Vector3 = Vector3Instance
export function Vector3(...args: [vector: Vector3]): Vector3
export function Vector3(...args: [vector: Vector2, z: number]): Vector3
export function Vector3(...args: [vector: Vector2]): Vector3
export function Vector3(...args: [x: number, y: number, z: number]): Vector3
export function Vector3(...args: [x: number, y: number]): Vector3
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
  public get x(): number {
    return this.native.x
  }
  public set x(value: number) {
    this.native.x = value
  }
  public get y(): number {
    return this.native.y
  }
  public set y(value: number) {
    this.native.y = value
  }
  public get z(): number {
    return this.native.z
  }
  public set z(value: number) {
    this.native.z = value
  }
  public get w(): number {
    return this.native.w
  }
  public set w(value: number) {
    this.native.w = value
  }
  public get abs(): Vector4 {
    return Vector4Instance.wrap(this.native.abs)
  }
  public get ZERO(): Vector4 {
    return Vector4Instance.wrap(this.native.ZERO)
  }
  public get ONE(): Vector4 {
    return Vector4Instance.wrap(this.native.ONE)
  }
  public DotProduct(rhs: Vector4): number {
    return checkSdkReturn(
      this.native.DotProduct(rhs.native),
      'Vector4:DotProduct .emmylua/Vector4.d.lua:38 #1',
      { kind: 'number' },
    )
  }
  public AbsDotProduct(rhs: Vector4): number {
    return checkSdkReturn(
      this.native.AbsDotProduct(rhs.native),
      'Vector4:AbsDotProduct .emmylua/Vector4.d.lua:42 #1',
      { kind: 'number' },
    )
  }
  public ProjectOntoAxis(axis: Vector3): number {
    return checkSdkReturn(
      this.native.ProjectOntoAxis(axis.native),
      'Vector4:ProjectOntoAxis .emmylua/Vector4.d.lua:46 #1',
      { kind: 'number' },
    )
  }
  public Abs(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(this.native.Abs(), 'Vector4:Abs .emmylua/Vector4.d.lua:49 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  public Lerp(rhs: Vector4, t: number): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(this.native.Lerp(rhs.native, t), 'Vector4:Lerp .emmylua/Vector4.d.lua:54 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  public Equals(rhs: Vector4): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Vector4:Equals .emmylua/Vector4.d.lua:58 #1',
      { kind: 'boolean' },
    )
  }
  public IsNaN(): boolean {
    return checkSdkReturn(this.native.IsNaN(), 'Vector4:IsNaN .emmylua/Vector4.d.lua:61 #1', {
      kind: 'boolean',
    })
  }
  public ToString(): string {
    return checkSdkReturn(this.native.ToString(), 'Vector4:ToString .emmylua/Vector4.d.lua:64 #1', {
      kind: 'string',
    })
  }
  public static new(...args: [vector: Vector4]): Vector4
  public static new(...args: [vector: Vector3, w: number]): Vector4
  public static new(...args: [x: number, y: number, z: number, w: number]): Vector4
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
export type Vector4 = Vector4Instance
export function Vector4(...args: [vector: Vector4]): Vector4
export function Vector4(...args: [vector: Vector3, w: number]): Vector4
export function Vector4(...args: [x: number, y: number, z: number, w: number]): Vector4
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
  public get x(): number {
    return this.native.x
  }
  public set x(value: number) {
    this.native.x = value
  }
  public get y(): number {
    return this.native.y
  }
  public set y(value: number) {
    this.native.y = value
  }
  public get ZERO(): IntVector2 {
    return IntVector2Instance.wrap(this.native.ZERO)
  }
  public get LEFT(): IntVector2 {
    return IntVector2Instance.wrap(this.native.LEFT)
  }
  public get RIGHT(): IntVector2 {
    return IntVector2Instance.wrap(this.native.RIGHT)
  }
  public get UP(): IntVector2 {
    return IntVector2Instance.wrap(this.native.UP)
  }
  public get DOWN(): IntVector2 {
    return IntVector2Instance.wrap(this.native.DOWN)
  }
  public get ONE(): IntVector2 {
    return IntVector2Instance.wrap(this.native.ONE)
  }
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'IntVector2:ToString .emmylua/Vector2.d.lua:112 #1',
      { kind: 'string' },
    )
  }
  public ToHash(): number {
    return checkSdkReturn(this.native.ToHash(), 'IntVector2:ToHash .emmylua/Vector2.d.lua:115 #1', {
      kind: 'integer',
    })
  }
  public Length(): number {
    return checkSdkReturn(this.native.Length(), 'IntVector2:Length .emmylua/Vector2.d.lua:118 #1', {
      kind: 'number',
    })
  }
  public static new(...args: [x: number, y: number]): IntVector2
  public static new(...args: [rhs: IntVector2]): IntVector2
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
export type IntVector2 = IntVector2Instance
export function IntVector2(...args: [x: number, y: number]): IntVector2
export function IntVector2(...args: [rhs: IntVector2]): IntVector2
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
  public get x(): number {
    return this.native.x
  }
  public set x(value: number) {
    this.native.x = value
  }
  public get y(): number {
    return this.native.y
  }
  public set y(value: number) {
    this.native.y = value
  }
  public get z(): number {
    return this.native.z
  }
  public set z(value: number) {
    this.native.z = value
  }
  public get ZERO(): IntVector3 {
    return IntVector3Instance.wrap(this.native.ZERO)
  }
  public get LEFT(): IntVector3 {
    return IntVector3Instance.wrap(this.native.LEFT)
  }
  public get RIGHT(): IntVector3 {
    return IntVector3Instance.wrap(this.native.RIGHT)
  }
  public get UP(): IntVector3 {
    return IntVector3Instance.wrap(this.native.UP)
  }
  public get DOWN(): IntVector3 {
    return IntVector3Instance.wrap(this.native.DOWN)
  }
  public get FORWARD(): IntVector3 {
    return IntVector3Instance.wrap(this.native.FORWARD)
  }
  public get BACK(): IntVector3 {
    return IntVector3Instance.wrap(this.native.BACK)
  }
  public get ONE(): IntVector3 {
    return IntVector3Instance.wrap(this.native.ONE)
  }
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'IntVector3:ToString .emmylua/Vector3.d.lua:155 #1',
      { kind: 'string' },
    )
  }
  public ToHash(): number {
    return checkSdkReturn(this.native.ToHash(), 'IntVector3:ToHash .emmylua/Vector3.d.lua:158 #1', {
      kind: 'integer',
    })
  }
  public Length(): number {
    return checkSdkReturn(this.native.Length(), 'IntVector3:Length .emmylua/Vector3.d.lua:161 #1', {
      kind: 'number',
    })
  }
  public static new(...args: [x: number, y: number, z: number]): IntVector3
  public static new(...args: [rhs: IntVector3]): IntVector3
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
export type IntVector3 = IntVector3Instance
export function IntVector3(...args: [x: number, y: number, z: number]): IntVector3
export function IntVector3(...args: [rhs: IntVector3]): IntVector3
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
  public get r(): number {
    return this.native.r
  }
  public set r(value: number) {
    this.native.r = value
  }
  public get g(): number {
    return this.native.g
  }
  public set g(value: number) {
    this.native.g = value
  }
  public get b(): number {
    return this.native.b
  }
  public set b(value: number) {
    this.native.b = value
  }
  public get a(): number {
    return this.native.a
  }
  public set a(value: number) {
    this.native.a = value
  }
  public get sumRGB(): number {
    return this.native.sumRGB
  }
  public get average(): number {
    return this.native.average
  }
  public get luma(): number {
    return this.native.luma
  }
  public get chroma(): number {
    return this.native.chroma
  }
  public get hue(): number {
    return this.native.hue
  }
  public get saturationHSL(): number {
    return this.native.saturationHSL
  }
  public get saturationHSV(): number {
    return this.native.saturationHSV
  }
  public get value(): number {
    return this.native.value
  }
  public get lightness(): number {
    return this.native.lightness
  }
  public get maxRGB(): number {
    return this.native.maxRGB
  }
  public get minRGB(): number {
    return this.native.minRGB
  }
  public get range(): number {
    return this.native.range
  }
  public get abs(): Color {
    return ColorInstance.wrap(this.native.abs)
  }
  public get WHITE(): Color {
    return ColorInstance.wrap(this.native.WHITE)
  }
  public get GRAY(): Color {
    return ColorInstance.wrap(this.native.GRAY)
  }
  public get BLACK(): Color {
    return ColorInstance.wrap(this.native.BLACK)
  }
  public get RED(): Color {
    return ColorInstance.wrap(this.native.RED)
  }
  public get GREEN(): Color {
    return ColorInstance.wrap(this.native.GREEN)
  }
  public get BLUE(): Color {
    return ColorInstance.wrap(this.native.BLUE)
  }
  public get CYAN(): Color {
    return ColorInstance.wrap(this.native.CYAN)
  }
  public get MAGENTA(): Color {
    return ColorInstance.wrap(this.native.MAGENTA)
  }
  public get YELLOW(): Color {
    return ColorInstance.wrap(this.native.YELLOW)
  }
  public get TRANSPARENT_BLACK(): Color {
    return ColorInstance.wrap(this.native.TRANSPARENT_BLACK)
  }
  public ToUInt(): number {
    return checkSdkReturn(this.native.ToUInt(), 'Color:ToUInt .emmylua/Color.d.lua:56 #1', {
      kind: 'integer',
    })
  }
  public ToHSL(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.ToHSL(), 'Color:ToHSL .emmylua/Color.d.lua:59 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  public ToHSV(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.ToHSV(), 'Color:ToHSV .emmylua/Color.d.lua:62 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  public FromUInt(color: number): void {
    const [result] = this.native.FromUInt(color)
    checkSdkReturn(result, 'Color:FromUInt .emmylua/Color.d.lua:66 #1', {
      kind: 'nil',
    })
  }
  public FromHSL(h: number, s: number, l: number, a: number): void {
    const [result] = this.native.FromHSL(h, s, l, a)
    checkSdkReturn(result, 'Color:FromHSL .emmylua/Color.d.lua:73 #1', {
      kind: 'nil',
    })
  }
  public FromHSV(h: number, s: number, v: number, a: number): void {
    const [result] = this.native.FromHSV(h, s, v, a)
    checkSdkReturn(result, 'Color:FromHSV .emmylua/Color.d.lua:80 #1', {
      kind: 'nil',
    })
  }
  public ToVector3(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.ToVector3(), 'Color:ToVector3 .emmylua/Color.d.lua:83 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  public ToVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(this.native.ToVector4(), 'Color:ToVector4 .emmylua/Color.d.lua:86 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  public SumRGB(): number {
    return checkSdkReturn(this.native.SumRGB(), 'Color:SumRGB .emmylua/Color.d.lua:89 #1', {
      kind: 'number',
    })
  }
  public Average(): number {
    return checkSdkReturn(this.native.Average(), 'Color:Average .emmylua/Color.d.lua:92 #1', {
      kind: 'number',
    })
  }
  public Luma(): number {
    return checkSdkReturn(this.native.Luma(), 'Color:Luma .emmylua/Color.d.lua:95 #1', {
      kind: 'number',
    })
  }
  public Chroma(): number {
    return checkSdkReturn(this.native.Chroma(), 'Color:Chroma .emmylua/Color.d.lua:98 #1', {
      kind: 'number',
    })
  }
  public Hue(): number {
    return checkSdkReturn(this.native.Hue(), 'Color:Hue .emmylua/Color.d.lua:101 #1', {
      kind: 'number',
    })
  }
  public SaturationHSL(): number {
    return checkSdkReturn(
      this.native.SaturationHSL(),
      'Color:SaturationHSL .emmylua/Color.d.lua:104 #1',
      { kind: 'number' },
    )
  }
  public SaturationHSV(): number {
    return checkSdkReturn(
      this.native.SaturationHSV(),
      'Color:SaturationHSV .emmylua/Color.d.lua:107 #1',
      { kind: 'number' },
    )
  }
  public Value(): number {
    return checkSdkReturn(this.native.Value(), 'Color:Value .emmylua/Color.d.lua:110 #1', {
      kind: 'number',
    })
  }
  public Lightness(): number {
    return checkSdkReturn(this.native.Lightness(), 'Color:Lightness .emmylua/Color.d.lua:113 #1', {
      kind: 'number',
    })
  }
  public MaxRGB(): number {
    return checkSdkReturn(this.native.MaxRGB(), 'Color:MaxRGB .emmylua/Color.d.lua:116 #1', {
      kind: 'number',
    })
  }
  public MinRGB(): number {
    return checkSdkReturn(this.native.MinRGB(), 'Color:MinRGB .emmylua/Color.d.lua:119 #1', {
      kind: 'number',
    })
  }
  public Range(): number {
    return checkSdkReturn(this.native.Range(), 'Color:Range .emmylua/Color.d.lua:122 #1', {
      kind: 'number',
    })
  }
  public Clip(...options: [clipAlpha?: boolean]): void {
    const [result] = this.native.Clip(...options)
    checkSdkReturn(result, 'Color:Clip .emmylua/Color.d.lua:126 #1', {
      kind: 'nil',
    })
  }
  public Invert(...options: [invertAlpha?: boolean]): void {
    const [result] = this.native.Invert(...options)
    checkSdkReturn(result, 'Color:Invert .emmylua/Color.d.lua:130 #1', {
      kind: 'nil',
    })
  }
  public Lerp(rhs: Color, t: number): Color {
    return ColorInstance.wrap(
      checkSdkReturn(this.native.Lerp(rhs.native, t), 'Color:Lerp .emmylua/Color.d.lua:135 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  public Abs(): Color {
    return ColorInstance.wrap(
      checkSdkReturn(this.native.Abs(), 'Color:Abs .emmylua/Color.d.lua:138 #1', {
        kind: 'Color',
        classes: ['Color'],
      }),
    )
  }
  public Equals(rhs: Color): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Color:Equals .emmylua/Color.d.lua:142 #1',
      { kind: 'boolean' },
    )
  }
  public ToString(): string {
    return checkSdkReturn(this.native.ToString(), 'Color:ToString .emmylua/Color.d.lua:145 #1', {
      kind: 'string',
    })
  }
  public static new(...args: [color: Color]): Color
  public static new(...args: [color: Color, a: number]): Color
  public static new(...args: [r: number, g: number, b: number]): Color
  public static new(...args: [r: number, g: number, b: number, a: number]): Color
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
export type Color = ColorInstance
export function Color(...args: [color: Color]): Color
export function Color(...args: [color: Color, a: number]): Color
export function Color(...args: [r: number, g: number, b: number]): Color
export function Color(...args: [r: number, g: number, b: number, a: number]): Color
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
  public get w(): number {
    return this.native.w
  }
  public set w(value: number) {
    this.native.w = value
  }
  public get x(): number {
    return this.native.x
  }
  public set x(value: number) {
    this.native.x = value
  }
  public get y(): number {
    return this.native.y
  }
  public set y(value: number) {
    this.native.y = value
  }
  public get z(): number {
    return this.native.z
  }
  public set z(value: number) {
    this.native.z = value
  }
  public get lengthSquared(): number {
    return this.native.lengthSquared
  }
  public get normalized(): Quaternion {
    return QuaternionInstance.wrap(this.native.normalized)
  }
  public get conjugate(): Quaternion {
    return QuaternionInstance.wrap(this.native.conjugate)
  }
  public get eulerAngles(): Vector3 {
    return Vector3Instance.wrap(this.native.eulerAngles)
  }
  public get yawAngle(): number {
    return this.native.yawAngle
  }
  public get pitchAngle(): number {
    return this.native.pitchAngle
  }
  public get rollAngle(): number {
    return this.native.rollAngle
  }
  public get axis(): Vector3 {
    return Vector3Instance.wrap(this.native.axis)
  }
  public get angle(): number {
    return this.native.angle
  }
  public get rotationMatrix(): Matrix3 {
    return Matrix3Instance.wrap(this.native.rotationMatrix)
  }
  public get IDENTITY(): Quaternion {
    return QuaternionInstance.wrap(this.native.IDENTITY)
  }
  public FromAngleAxis(angle: number, axis: Vector3): void {
    const [result] = this.native.FromAngleAxis(angle, axis.native)
    checkSdkReturn(result, 'Quaternion:FromAngleAxis .emmylua/Quaternion.d.lua:60 #1', {
      kind: 'nil',
    })
  }
  public FromEulerAngles(x: number, y: number, z: number): void {
    const [result] = this.native.FromEulerAngles(x, y, z)
    checkSdkReturn(result, 'Quaternion:FromEulerAngles .emmylua/Quaternion.d.lua:66 #1', {
      kind: 'nil',
    })
  }
  public FromRotationTo(start: Vector3, end_: Vector3): void {
    const [result] = this.native.FromRotationTo(start.native, end_.native)
    checkSdkReturn(result, 'Quaternion:FromRotationTo .emmylua/Quaternion.d.lua:71 #1', {
      kind: 'nil',
    })
  }
  public FromAxes(xAxis: Vector3, yAxis: Vector3, zAxis: Vector3): void {
    const [result] = this.native.FromAxes(xAxis.native, yAxis.native, zAxis.native)
    checkSdkReturn(result, 'Quaternion:FromAxes .emmylua/Quaternion.d.lua:77 #1', { kind: 'nil' })
  }
  public FromRotationMatrix(matrix: Matrix3): void {
    const [result] = this.native.FromRotationMatrix(matrix.native)
    checkSdkReturn(result, 'Quaternion:FromRotationMatrix .emmylua/Quaternion.d.lua:81 #1', {
      kind: 'nil',
    })
  }
  public Normalize(): void {
    const [result] = this.native.Normalize()
    checkSdkReturn(result, 'Quaternion:Normalize .emmylua/Quaternion.d.lua:89 #1', { kind: 'nil' })
  }
  public Normalized(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.Normalized(),
        'Quaternion:Normalized .emmylua/Quaternion.d.lua:92 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public Inverse(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(this.native.Inverse(), 'Quaternion:Inverse .emmylua/Quaternion.d.lua:95 #1', {
        kind: 'Quaternion',
        classes: ['Quaternion'],
      }),
    )
  }
  public LengthSquared(): number {
    return checkSdkReturn(
      this.native.LengthSquared(),
      'Quaternion:LengthSquared .emmylua/Quaternion.d.lua:98 #1',
      { kind: 'number' },
    )
  }
  public DotProduct(rhs: Quaternion): number {
    return checkSdkReturn(
      this.native.DotProduct(rhs.native),
      'Quaternion:DotProduct .emmylua/Quaternion.d.lua:102 #1',
      { kind: 'number' },
    )
  }
  public Equals(rhs: Quaternion): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Quaternion:Equals .emmylua/Quaternion.d.lua:106 #1',
      { kind: 'boolean' },
    )
  }
  public IsNaN(): boolean {
    return checkSdkReturn(
      this.native.IsNaN(),
      'Quaternion:IsNaN .emmylua/Quaternion.d.lua:109 #1',
      { kind: 'boolean' },
    )
  }
  public Conjugate(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.Conjugate(),
        'Quaternion:Conjugate .emmylua/Quaternion.d.lua:112 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public EulerAngles(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.EulerAngles(),
        'Quaternion:EulerAngles .emmylua/Quaternion.d.lua:115 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public YawAngle(): number {
    return checkSdkReturn(
      this.native.YawAngle(),
      'Quaternion:YawAngle .emmylua/Quaternion.d.lua:118 #1',
      { kind: 'number' },
    )
  }
  public PitchAngle(): number {
    return checkSdkReturn(
      this.native.PitchAngle(),
      'Quaternion:PitchAngle .emmylua/Quaternion.d.lua:121 #1',
      { kind: 'number' },
    )
  }
  public RollAngle(): number {
    return checkSdkReturn(
      this.native.RollAngle(),
      'Quaternion:RollAngle .emmylua/Quaternion.d.lua:124 #1',
      { kind: 'number' },
    )
  }
  public Axis(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Axis(), 'Quaternion:Axis .emmylua/Quaternion.d.lua:127 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  public Angle(): number {
    return checkSdkReturn(
      this.native.Angle(),
      'Quaternion:Angle .emmylua/Quaternion.d.lua:130 #1',
      { kind: 'number' },
    )
  }
  public RotationMatrix(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.RotationMatrix(),
        'Quaternion:RotationMatrix .emmylua/Quaternion.d.lua:133 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  public Slerp(rhs: Quaternion, t: number): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.Slerp(rhs.native, t),
        'Quaternion:Slerp .emmylua/Quaternion.d.lua:138 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public Nlerp(rhs: Quaternion, t: number, shortestPath: boolean): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(
        this.native.Nlerp(rhs.native, t, shortestPath),
        'Quaternion:Nlerp .emmylua/Quaternion.d.lua:144 #1',
        { kind: 'Quaternion', classes: ['Quaternion'] },
      ),
    )
  }
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'Quaternion:ToString .emmylua/Quaternion.d.lua:147 #1',
      { kind: 'string' },
    )
  }
  public static new(...args: [quat: Quaternion]): Quaternion
  public static new(...args: [w: number, x: number, y: number, z: number]): Quaternion
  public static new(...args: [angle: number, axis: Vector3]): Quaternion
  public static new(...args: [angle: number]): Quaternion
  public static new(...args: [x: number, y: number, z: number]): Quaternion
  public static new(...args: [start: Vector3, endValue: Vector3]): Quaternion
  public static new(...args: [xAxis: Vector3, yAxis: Vector3, zAxis: Vector3]): Quaternion
  public static new(...args: [matrix: Matrix3]): Quaternion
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
  public FromLookRotation(...args: [direction: Vector3]): boolean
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
export type Quaternion = QuaternionInstance
export function Quaternion(...args: [quat: Quaternion]): Quaternion
export function Quaternion(...args: [w: number, x: number, y: number, z: number]): Quaternion
export function Quaternion(...args: [angle: number, axis: Vector3]): Quaternion
export function Quaternion(...args: [angle: number]): Quaternion
export function Quaternion(...args: [x: number, y: number, z: number]): Quaternion
export function Quaternion(...args: [start: Vector3, endValue: Vector3]): Quaternion
export function Quaternion(...args: [xAxis: Vector3, yAxis: Vector3, zAxis: Vector3]): Quaternion
export function Quaternion(...args: [matrix: Matrix3]): Quaternion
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
  public get m00(): number {
    return this.native.m00
  }
  public get m01(): number {
    return this.native.m01
  }
  public get m10(): number {
    return this.native.m10
  }
  public get m11(): number {
    return this.native.m11
  }
  public get ZERO(): Matrix2 {
    return Matrix2Instance.wrap(this.native.ZERO)
  }
  public get IDENTITY(): Matrix2 {
    return Matrix2Instance.wrap(this.native.IDENTITY)
  }
  public SetScale(scale: Vector2): void {
    const [result] = this.native.SetScale(scale.native)
    checkSdkReturn(result, 'Matrix2:SetScale .emmylua/Matrix2.d.lua:31 #1', { kind: 'nil' })
  }
  public Scale(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.Scale(), 'Matrix2:Scale .emmylua/Matrix2.d.lua:38 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  public Transpose(): Matrix2 {
    return Matrix2Instance.wrap(
      checkSdkReturn(this.native.Transpose(), 'Matrix2:Transpose .emmylua/Matrix2.d.lua:41 #1', {
        kind: 'Matrix2',
        classes: ['Matrix2'],
      }),
    )
  }
  public Scaled(scale: Vector2): Matrix2 {
    return Matrix2Instance.wrap(
      checkSdkReturn(
        this.native.Scaled(scale.native),
        'Matrix2:Scaled .emmylua/Matrix2.d.lua:45 #1',
        { kind: 'Matrix2', classes: ['Matrix2'] },
      ),
    )
  }
  public Equals(rhs: Matrix2): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Matrix2:Equals .emmylua/Matrix2.d.lua:49 #1',
      { kind: 'boolean' },
    )
  }
  public Inverse(): Matrix2 {
    return Matrix2Instance.wrap(
      checkSdkReturn(this.native.Inverse(), 'Matrix2:Inverse .emmylua/Matrix2.d.lua:52 #1', {
        kind: 'Matrix2',
        classes: ['Matrix2'],
      }),
    )
  }
  public ToString(): string {
    return checkSdkReturn(this.native.ToString(), 'Matrix2:ToString .emmylua/Matrix2.d.lua:55 #1', {
      kind: 'string',
    })
  }
  public static new(...args: [matrix: Matrix2]): Matrix2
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
  public SetScaleByScale(scale: number): void {
    const [result] = this.native.SetScale(scale)
    checkSdkReturn(result, 'Matrix2:SetScale .emmylua/Matrix2.d.lua:35 #1', {
      kind: 'nil',
    })
  }
}
export type Matrix2 = Matrix2Instance
export function Matrix2(...args: [matrix: Matrix2]): Matrix2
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
  public get m00(): number {
    return this.native.m00
  }
  public get m01(): number {
    return this.native.m01
  }
  public get m02(): number {
    return this.native.m02
  }
  public get m10(): number {
    return this.native.m10
  }
  public get m11(): number {
    return this.native.m11
  }
  public get m12(): number {
    return this.native.m12
  }
  public get m20(): number {
    return this.native.m20
  }
  public get m21(): number {
    return this.native.m21
  }
  public get m22(): number {
    return this.native.m22
  }
  public get scale(): Vector3 {
    return Vector3Instance.wrap(this.native.scale)
  }
  public set scale(value: Vector3) {
    this.native.scale = value.native
  }
  public get transpose(): Matrix3 {
    return Matrix3Instance.wrap(this.native.transpose)
  }
  public get inverse(): Matrix3 {
    return Matrix3Instance.wrap(this.native.inverse)
  }
  public get ZERO(): Matrix3 {
    return Matrix3Instance.wrap(this.native.ZERO)
  }
  public get IDENTITY(): Matrix3 {
    return Matrix3Instance.wrap(this.native.IDENTITY)
  }
  public SetScale(scale: Vector3): void {
    const [result] = this.native.SetScale(scale.native)
    checkSdkReturn(result, 'Matrix3:SetScale .emmylua/Matrix3.d.lua:39 #1', { kind: 'nil' })
  }
  public Scale(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Scale(), 'Matrix3:Scale .emmylua/Matrix3.d.lua:46 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  public Transpose(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(this.native.Transpose(), 'Matrix3:Transpose .emmylua/Matrix3.d.lua:49 #1', {
        kind: 'Matrix3',
        classes: ['Matrix3'],
      }),
    )
  }
  public Scaled(scale: Vector3): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.Scaled(scale.native),
        'Matrix3:Scaled .emmylua/Matrix3.d.lua:53 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  public Equals(rhs: Matrix3): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Matrix3:Equals .emmylua/Matrix3.d.lua:57 #1',
      { kind: 'boolean' },
    )
  }
  public Inverse(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(this.native.Inverse(), 'Matrix3:Inverse .emmylua/Matrix3.d.lua:60 #1', {
        kind: 'Matrix3',
        classes: ['Matrix3'],
      }),
    )
  }
  public ToString(): string {
    return checkSdkReturn(this.native.ToString(), 'Matrix3:ToString .emmylua/Matrix3.d.lua:63 #1', {
      kind: 'string',
    })
  }
  public static new(...args: [matrix: Matrix3]): Matrix3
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
  public SetScaleByScale(scale: number): void {
    const [result] = this.native.SetScale(scale)
    checkSdkReturn(result, 'Matrix3:SetScale .emmylua/Matrix3.d.lua:43 #1', {
      kind: 'nil',
    })
  }
}
export type Matrix3 = Matrix3Instance
export function Matrix3(...args: [matrix: Matrix3]): Matrix3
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
  public get m00(): number {
    return this.native.m00
  }
  public get m01(): number {
    return this.native.m01
  }
  public get m02(): number {
    return this.native.m02
  }
  public get m03(): number {
    return this.native.m03
  }
  public get m10(): number {
    return this.native.m10
  }
  public get m11(): number {
    return this.native.m11
  }
  public get m12(): number {
    return this.native.m12
  }
  public get m13(): number {
    return this.native.m13
  }
  public get m20(): number {
    return this.native.m20
  }
  public get m21(): number {
    return this.native.m21
  }
  public get m22(): number {
    return this.native.m22
  }
  public get m23(): number {
    return this.native.m23
  }
  public get rotationMatrix(): Matrix3 {
    return Matrix3Instance.wrap(this.native.rotationMatrix)
  }
  public get translation(): Vector3 {
    return Vector3Instance.wrap(this.native.translation)
  }
  public set translation(value: Vector3) {
    this.native.translation = value.native
  }
  public get rotation(): Quaternion {
    return QuaternionInstance.wrap(this.native.rotation)
  }
  public get scale(): Vector3 {
    return Vector3Instance.wrap(this.native.scale)
  }
  public set scale(value: Vector3) {
    this.native.scale = value.native
  }
  public get ZERO(): Matrix3x4 {
    return Matrix3x4Instance.wrap(this.native.ZERO)
  }
  public get IDENTITY(): Matrix3x4 {
    return Matrix3x4Instance.wrap(this.native.IDENTITY)
  }
  public SetTranslation(translation: Vector3): void {
    const [result] = this.native.SetTranslation(translation.native)
    checkSdkReturn(result, 'Matrix3x4:SetTranslation .emmylua/Matrix3x4.d.lua:59 #1', {
      kind: 'nil',
    })
  }
  public SetRotation(rotation: Matrix3): void {
    const [result] = this.native.SetRotation(rotation.native)
    checkSdkReturn(result, 'Matrix3x4:SetRotation .emmylua/Matrix3x4.d.lua:63 #1', { kind: 'nil' })
  }
  public SetScale(scale: Vector3): void {
    const [result] = this.native.SetScale(scale.native)
    checkSdkReturn(result, 'Matrix3x4:SetScale .emmylua/Matrix3x4.d.lua:67 #1', { kind: 'nil' })
  }
  public ToMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.ToMatrix3(),
        'Matrix3x4:ToMatrix3 .emmylua/Matrix3x4.d.lua:74 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  public ToMatrix4(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(
        this.native.ToMatrix4(),
        'Matrix3x4:ToMatrix4 .emmylua/Matrix3x4.d.lua:77 #1',
        { kind: 'Matrix4', classes: ['Matrix4'] },
      ),
    )
  }
  public RotationMatrix(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.RotationMatrix(),
        'Matrix3x4:RotationMatrix .emmylua/Matrix3x4.d.lua:80 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  public Translation(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.Translation(),
        'Matrix3x4:Translation .emmylua/Matrix3x4.d.lua:83 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public Rotation(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(this.native.Rotation(), 'Matrix3x4:Rotation .emmylua/Matrix3x4.d.lua:86 #1', {
        kind: 'Quaternion',
        classes: ['Quaternion'],
      }),
    )
  }
  public Scale(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Scale(), 'Matrix3x4:Scale .emmylua/Matrix3x4.d.lua:89 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  public Equals(rhs: Matrix3x4): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Matrix3x4:Equals .emmylua/Matrix3x4.d.lua:93 #1',
      { kind: 'boolean' },
    )
  }
  public Decompose(translation: Vector3, rotation: Quaternion, scale: Vector3): void {
    const [result] = this.native.Decompose(translation.native, rotation.native, scale.native)
    checkSdkReturn(result, 'Matrix3x4:Decompose .emmylua/Matrix3x4.d.lua:99 #1', { kind: 'nil' })
  }
  public Inverse(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(this.native.Inverse(), 'Matrix3x4:Inverse .emmylua/Matrix3x4.d.lua:102 #1', {
        kind: 'Matrix3x4',
        classes: ['Matrix3x4'],
      }),
    )
  }
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'Matrix3x4:ToString .emmylua/Matrix3x4.d.lua:105 #1',
      { kind: 'string' },
    )
  }
  public static new(...args: [matrix: Matrix3x4]): Matrix3x4
  public static new(...args: [matrix: Matrix3]): Matrix3x4
  public static new(...args: [matrix: Matrix4]): Matrix3x4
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
  public static new(...args: [translation: Vector3, rotation: Quaternion, scale: number]): Matrix3x4
  public static new(
    ...args: [translation: Vector3, rotation: Quaternion, scale: Vector3]
  ): Matrix3x4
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
  public SetScaleByScale(scale: number): void {
    const [result] = this.native.SetScale(scale)
    checkSdkReturn(result, 'Matrix3x4:SetScale .emmylua/Matrix3x4.d.lua:71 #1', { kind: 'nil' })
  }
}
export type Matrix3x4 = Matrix3x4Instance
export function Matrix3x4(...args: [matrix: Matrix3x4]): Matrix3x4
export function Matrix3x4(...args: [matrix: Matrix3]): Matrix3x4
export function Matrix3x4(...args: [matrix: Matrix4]): Matrix3x4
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
export function Matrix3x4(
  ...args: [translation: Vector3, rotation: Quaternion, scale: number]
): Matrix3x4
export function Matrix3x4(
  ...args: [translation: Vector3, rotation: Quaternion, scale: Vector3]
): Matrix3x4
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
  public get m00(): number {
    return this.native.m00
  }
  public get m01(): number {
    return this.native.m01
  }
  public get m02(): number {
    return this.native.m02
  }
  public get m03(): number {
    return this.native.m03
  }
  public get m10(): number {
    return this.native.m10
  }
  public get m11(): number {
    return this.native.m11
  }
  public get m12(): number {
    return this.native.m12
  }
  public get m13(): number {
    return this.native.m13
  }
  public get m20(): number {
    return this.native.m20
  }
  public get m21(): number {
    return this.native.m21
  }
  public get m22(): number {
    return this.native.m22
  }
  public get m23(): number {
    return this.native.m23
  }
  public get m30(): number {
    return this.native.m30
  }
  public get m31(): number {
    return this.native.m31
  }
  public get m32(): number {
    return this.native.m32
  }
  public get m33(): number {
    return this.native.m33
  }
  public get rotationMatrix(): Matrix3 {
    return Matrix3Instance.wrap(this.native.rotationMatrix)
  }
  public get translation(): Vector3 {
    return Vector3Instance.wrap(this.native.translation)
  }
  public set translation(value: Vector3) {
    this.native.translation = value.native
  }
  public get rotation(): Quaternion {
    return QuaternionInstance.wrap(this.native.rotation)
  }
  public get scale(): Vector3 {
    return Vector3Instance.wrap(this.native.scale)
  }
  public set scale(value: Vector3) {
    this.native.scale = value.native
  }
  public get transpose(): Matrix4 {
    return Matrix4Instance.wrap(this.native.transpose)
  }
  public get inverse(): Matrix4 {
    return Matrix4Instance.wrap(this.native.inverse)
  }
  public get ZERO(): Matrix4 {
    return Matrix4Instance.wrap(this.native.ZERO)
  }
  public get IDENTITY(): Matrix4 {
    return Matrix4Instance.wrap(this.native.IDENTITY)
  }
  public SetTranslation(translation: Vector3): void {
    const [result] = this.native.SetTranslation(translation.native)
    checkSdkReturn(result, 'Matrix4:SetTranslation .emmylua/Matrix4.d.lua:54 #1', { kind: 'nil' })
  }
  public SetRotation(rotation: Matrix3): void {
    const [result] = this.native.SetRotation(rotation.native)
    checkSdkReturn(result, 'Matrix4:SetRotation .emmylua/Matrix4.d.lua:58 #1', { kind: 'nil' })
  }
  public SetScale(scale: Vector3): void {
    const [result] = this.native.SetScale(scale.native)
    checkSdkReturn(result, 'Matrix4:SetScale .emmylua/Matrix4.d.lua:62 #1', { kind: 'nil' })
  }
  public ToMatrix3(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(this.native.ToMatrix3(), 'Matrix4:ToMatrix3 .emmylua/Matrix4.d.lua:69 #1', {
        kind: 'Matrix3',
        classes: ['Matrix3'],
      }),
    )
  }
  public RotationMatrix(): Matrix3 {
    return Matrix3Instance.wrap(
      checkSdkReturn(
        this.native.RotationMatrix(),
        'Matrix4:RotationMatrix .emmylua/Matrix4.d.lua:72 #1',
        { kind: 'Matrix3', classes: ['Matrix3'] },
      ),
    )
  }
  public Translation(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.Translation(),
        'Matrix4:Translation .emmylua/Matrix4.d.lua:75 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public Rotation(): Quaternion {
    return QuaternionInstance.wrap(
      checkSdkReturn(this.native.Rotation(), 'Matrix4:Rotation .emmylua/Matrix4.d.lua:78 #1', {
        kind: 'Quaternion',
        classes: ['Quaternion'],
      }),
    )
  }
  public Scale(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Scale(), 'Matrix4:Scale .emmylua/Matrix4.d.lua:81 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  public Transpose(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(this.native.Transpose(), 'Matrix4:Transpose .emmylua/Matrix4.d.lua:84 #1', {
        kind: 'Matrix4',
        classes: ['Matrix4'],
      }),
    )
  }
  public Equals(rhs: Matrix4): boolean {
    return checkSdkReturn(
      this.native.Equals(rhs.native),
      'Matrix4:Equals .emmylua/Matrix4.d.lua:88 #1',
      { kind: 'boolean' },
    )
  }
  public Decompose(translation: Vector3, rotation: Quaternion, scale: Vector3): void {
    const [result] = this.native.Decompose(translation.native, rotation.native, scale.native)
    checkSdkReturn(result, 'Matrix4:Decompose .emmylua/Matrix4.d.lua:94 #1', { kind: 'nil' })
  }
  public Inverse(): Matrix4 {
    return Matrix4Instance.wrap(
      checkSdkReturn(this.native.Inverse(), 'Matrix4:Inverse .emmylua/Matrix4.d.lua:97 #1', {
        kind: 'Matrix4',
        classes: ['Matrix4'],
      }),
    )
  }
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'Matrix4:ToString .emmylua/Matrix4.d.lua:100 #1',
      { kind: 'string' },
    )
  }
  public static new(...args: [matrix: Matrix4]): Matrix4
  public static new(...args: [matrix: Matrix3]): Matrix4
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
  public SetScaleByScale(scale: number): void {
    const [result] = this.native.SetScale(scale)
    checkSdkReturn(result, 'Matrix4:SetScale .emmylua/Matrix4.d.lua:66 #1', {
      kind: 'nil',
    })
  }
}
export type Matrix4 = Matrix4Instance
export function Matrix4(...args: [matrix: Matrix4]): Matrix4
export function Matrix4(...args: [matrix: Matrix3]): Matrix4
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
  public get min(): Vector2 {
    return Vector2Instance.wrap(this.native.min)
  }
  public get max(): Vector2 {
    return Vector2Instance.wrap(this.native.max)
  }
  public get FULL(): Rect {
    return RectInstance.wrap(this.native.FULL)
  }
  public get POSITIVE(): Rect {
    return RectInstance.wrap(this.native.POSITIVE)
  }
  public get ZERO(): Rect {
    return RectInstance.wrap(this.native.ZERO)
  }
  public get center(): Vector2 {
    return Vector2Instance.wrap(this.native.center)
  }
  public get size(): Vector2 {
    return Vector2Instance.wrap(this.native.size)
  }
  public get halfSize(): Vector2 {
    return Vector2Instance.wrap(this.native.halfSize)
  }
  public Define(rect: Rect): void {
    const [result] = this.native.Define(rect.native)
    checkSdkReturn(result, 'Rect:Define .emmylua/Rect.d.lua:34 #1', {
      kind: 'nil',
    })
  }
  public Merge(point: Vector2): void {
    const [result] = this.native.Merge(point.native)
    checkSdkReturn(result, 'Rect:Merge .emmylua/Rect.d.lua:47 #1', {
      kind: 'nil',
    })
  }
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'Rect:Clear .emmylua/Rect.d.lua:54 #1', { kind: 'nil' })
  }
  public Clip(rect: Rect): void {
    const [result] = this.native.Clip(rect.native)
    checkSdkReturn(result, 'Rect:Clip .emmylua/Rect.d.lua:58 #1', {
      kind: 'nil',
    })
  }
  public Defined(): boolean {
    return checkSdkReturn(this.native.Defined(), 'Rect:Defined .emmylua/Rect.d.lua:61 #1', {
      kind: 'boolean',
    })
  }
  public Center(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.Center(), 'Rect:Center .emmylua/Rect.d.lua:64 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  public Size(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.Size(), 'Rect:Size .emmylua/Rect.d.lua:67 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  public HalfSize(): Vector2 {
    return Vector2Instance.wrap(
      checkSdkReturn(this.native.HalfSize(), 'Rect:HalfSize .emmylua/Rect.d.lua:70 #1', {
        kind: 'Vector2',
        classes: ['Vector2'],
      }),
    )
  }
  public Equals(rhs: Rect): boolean {
    return checkSdkReturn(this.native.Equals(rhs.native), 'Rect:Equals .emmylua/Rect.d.lua:74 #1', {
      kind: 'boolean',
    })
  }
  public IsInside(point: Vector2): number {
    return checkSdkReturn(
      this.native.IsInside(point.native),
      'Rect:IsInside .emmylua/Rect.d.lua:78 #1',
      { kind: 'integer' },
    )
  }
  public ToVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(this.native.ToVector4(), 'Rect:ToVector4 .emmylua/Rect.d.lua:85 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  public ToString(): string {
    return checkSdkReturn(this.native.ToString(), 'Rect:ToString .emmylua/Rect.d.lua:88 #1', {
      kind: 'string',
    })
  }
  public static new(...args: [rect: Rect]): Rect
  public static new(...args: [min: Vector2, max: Vector2]): Rect
  public static new(...args: [left: number, top: number, right: number, bottom: number]): Rect
  public static new(...args: [vector: Vector4]): Rect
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
  public DefineByVector2AndVector2(min: Vector2, max: Vector2): void {
    const [result] = this.native.Define(min.native, max.native)
    checkSdkReturn(result, 'Rect:Define .emmylua/Rect.d.lua:39 #1', { kind: 'nil' })
  }
  public DefineByVector2(point: Vector2): void {
    const [result] = this.native.Define(point.native)
    checkSdkReturn(result, 'Rect:Define .emmylua/Rect.d.lua:43 #1', {
      kind: 'nil',
    })
  }
  public MergeByRect(rect: Rect): void {
    const [result] = this.native.Merge(rect.native)
    checkSdkReturn(result, 'Rect:Merge .emmylua/Rect.d.lua:51 #1', {
      kind: 'nil',
    })
  }
  public IsInsideByRect(rect: Rect): number {
    return checkSdkReturn(
      this.native.IsInside(rect.native),
      'Rect:IsInside .emmylua/Rect.d.lua:82 #1',
      { kind: 'integer' },
    )
  }
}
export type Rect = RectInstance
export function Rect(...args: [rect: Rect]): Rect
export function Rect(...args: [min: Vector2, max: Vector2]): Rect
export function Rect(...args: [left: number, top: number, right: number, bottom: number]): Rect
export function Rect(...args: [vector: Vector4]): Rect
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
  public get left(): number {
    return this.native.left
  }
  public set left(value: number) {
    this.native.left = value
  }
  public get top(): number {
    return this.native.top
  }
  public set top(value: number) {
    this.native.top = value
  }
  public get right(): number {
    return this.native.right
  }
  public set right(value: number) {
    this.native.right = value
  }
  public get bottom(): number {
    return this.native.bottom
  }
  public set bottom(value: number) {
    this.native.bottom = value
  }
  public get ZERO(): IntRect {
    return IntRectInstance.wrap(this.native.ZERO)
  }
  public get size(): IntVector2 {
    return IntVector2Instance.wrap(this.native.size)
  }
  public get width(): number {
    return this.native.width
  }
  public get height(): number {
    return this.native.height
  }
  public Size(): IntVector2 {
    return IntVector2Instance.wrap(
      checkSdkReturn(this.native.Size(), 'IntRect:Size .emmylua/Rect.d.lua:114 #1', {
        kind: 'IntVector2',
        classes: ['IntVector2'],
      }),
    )
  }
  public Width(): number {
    return checkSdkReturn(this.native.Width(), 'IntRect:Width .emmylua/Rect.d.lua:117 #1', {
      kind: 'integer',
    })
  }
  public Height(): number {
    return checkSdkReturn(this.native.Height(), 'IntRect:Height .emmylua/Rect.d.lua:120 #1', {
      kind: 'integer',
    })
  }
  public IsInside(point: IntVector2): number {
    return checkSdkReturn(
      this.native.IsInside(point.native),
      'IntRect:IsInside .emmylua/Rect.d.lua:124 #1',
      { kind: 'integer' },
    )
  }
  public Clip(rect: IntRect): void {
    const [result] = this.native.Clip(rect.native)
    checkSdkReturn(result, 'IntRect:Clip .emmylua/Rect.d.lua:128 #1', {
      kind: 'nil',
    })
  }
  public Merge(rect: IntRect): void {
    const [result] = this.native.Merge(rect.native)
    checkSdkReturn(result, 'IntRect:Merge .emmylua/Rect.d.lua:132 #1', {
      kind: 'nil',
    })
  }
  public static new(left: number, top: number, right: number, bottom: number): IntRect
  public static new(min: IntVector2, max: IntVector2): IntRect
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
export type IntRect = IntRectInstance
export function IntRect(left: number, top: number, right: number, bottom: number): IntRect
export function IntRect(min: IntVector2, max: IntVector2): IntRect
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
  public get min(): Vector3 {
    return Vector3Instance.wrap(this.native.min)
  }
  public get max(): Vector3 {
    return Vector3Instance.wrap(this.native.max)
  }
  public get center(): Vector3 {
    return Vector3Instance.wrap(this.native.center)
  }
  public get size(): Vector3 {
    return Vector3Instance.wrap(this.native.size)
  }
  public get halfSize(): Vector3 {
    return Vector3Instance.wrap(this.native.halfSize)
  }
  public Define(box: BoundingBox): void {
    const [result] = this.native.Define(box.native)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:40 #1', { kind: 'nil' })
  }
  public Merge(point: Vector3): void {
    const [result] = this.native.Merge(point.native)
    checkSdkReturn(result, 'BoundingBox:Merge .emmylua/BoundingBox.d.lua:74 #1', { kind: 'nil' })
  }
  public Clip(box: BoundingBox): void {
    const [result] = this.native.Clip(box.native)
    checkSdkReturn(result, 'BoundingBox:Clip .emmylua/BoundingBox.d.lua:94 #1', { kind: 'nil' })
  }
  public Transform(transform: Matrix3): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'BoundingBox:Transform .emmylua/BoundingBox.d.lua:98 #1', {
      kind: 'nil',
    })
  }
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'BoundingBox:Clear .emmylua/BoundingBox.d.lua:105 #1', {
      kind: 'nil',
    })
  }
  public Defined(): boolean {
    return checkSdkReturn(
      this.native.Defined(),
      'BoundingBox:Defined .emmylua/BoundingBox.d.lua:108 #1',
      { kind: 'boolean' },
    )
  }
  public Center(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Center(), 'BoundingBox:Center .emmylua/BoundingBox.d.lua:111 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  public Size(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Size(), 'BoundingBox:Size .emmylua/BoundingBox.d.lua:114 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  public HalfSize(): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.HalfSize(),
        'BoundingBox:HalfSize .emmylua/BoundingBox.d.lua:117 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public Transformed(transform: Matrix3): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'BoundingBox:Transformed .emmylua/BoundingBox.d.lua:121 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }
  public Projected(projection: Matrix4): Rect {
    return RectInstance.wrap(
      checkSdkReturn(
        this.native.Projected(projection.native),
        'BoundingBox:Projected .emmylua/BoundingBox.d.lua:129 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  public DistanceToPoint(point: Vector3): number {
    return checkSdkReturn(
      this.native.DistanceToPoint(point.native),
      'BoundingBox:DistanceToPoint .emmylua/BoundingBox.d.lua:133 #1',
      { kind: 'number' },
    )
  }
  public IsInside(point: Vector3): number {
    return checkSdkReturn(
      this.native.IsInside(point.native),
      'BoundingBox:IsInside .emmylua/BoundingBox.d.lua:137 #1',
      { kind: 'integer' },
    )
  }
  public IsInsideFast(box: BoundingBox): number {
    return checkSdkReturn(
      this.native.IsInsideFast(box.native),
      'BoundingBox:IsInsideFast .emmylua/BoundingBox.d.lua:149 #1',
      { kind: 'integer' },
    )
  }
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'BoundingBox:ToString .emmylua/BoundingBox.d.lua:156 #1',
      { kind: 'string' },
    )
  }
  public static new(...args: [box: BoundingBox]): BoundingBox
  public static new(...args: [rect: Rect]): BoundingBox
  public static new(...args: [min: Vector3, max: Vector3]): BoundingBox
  public static new(...args: [min: number, max: number]): BoundingBox
  public static new(...args: [frustum: Frustum]): BoundingBox
  public static new(...args: [poly: Polyhedron]): BoundingBox
  public static new(...args: [sphere: Sphere]): BoundingBox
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
  public DefineByRect(rect: Rect): void {
    const [result] = this.native.Define(rect.native)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:44 #1', { kind: 'nil' })
  }
  public DefineByVector3AndVector3(min: Vector3, max: Vector3): void {
    const [result] = this.native.Define(min.native, max.native)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:49 #1', { kind: 'nil' })
  }
  public DefineByMinAndMax(min: number, max: number): void {
    const [result] = this.native.Define(min, max)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:54 #1', { kind: 'nil' })
  }
  public DefineByVector3(point: Vector3): void {
    const [result] = this.native.Define(point.native)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:58 #1', { kind: 'nil' })
  }
  public DefineByFrustum(frustum: Frustum): void {
    const [result] = this.native.Define(frustum.native)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:62 #1', { kind: 'nil' })
  }
  public DefineByPolyhedron(poly: Polyhedron): void {
    const [result] = this.native.Define(poly.native)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:66 #1', { kind: 'nil' })
  }
  public DefineBySphere(sphere: Sphere): void {
    const [result] = this.native.Define(sphere.native)
    checkSdkReturn(result, 'BoundingBox:Define .emmylua/BoundingBox.d.lua:70 #1', { kind: 'nil' })
  }
  public MergeByBoundingBox(box: BoundingBox): void {
    const [result] = this.native.Merge(box.native)
    checkSdkReturn(result, 'BoundingBox:Merge .emmylua/BoundingBox.d.lua:78 #1', { kind: 'nil' })
  }
  public MergeByFrustum(frustum: Frustum): void {
    const [result] = this.native.Merge(frustum.native)
    checkSdkReturn(result, 'BoundingBox:Merge .emmylua/BoundingBox.d.lua:82 #1', { kind: 'nil' })
  }
  public MergeByPolyhedron(poly: Polyhedron): void {
    const [result] = this.native.Merge(poly.native)
    checkSdkReturn(result, 'BoundingBox:Merge .emmylua/BoundingBox.d.lua:86 #1', { kind: 'nil' })
  }
  public MergeBySphere(sphere: Sphere): void {
    const [result] = this.native.Merge(sphere.native)
    checkSdkReturn(result, 'BoundingBox:Merge .emmylua/BoundingBox.d.lua:90 #1', { kind: 'nil' })
  }
  public TransformByMatrix3x4(transform: Matrix3x4): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'BoundingBox:Transform .emmylua/BoundingBox.d.lua:102 #1', {
      kind: 'nil',
    })
  }
  public IsInsideByBoundingBox(box: BoundingBox): number {
    return checkSdkReturn(
      this.native.IsInside(box.native),
      'BoundingBox:IsInside .emmylua/BoundingBox.d.lua:141 #1',
      { kind: 'integer' },
    )
  }
  public IsInsideBySphere(sphere: Sphere): number {
    return checkSdkReturn(
      this.native.IsInside(sphere.native),
      'BoundingBox:IsInside .emmylua/BoundingBox.d.lua:145 #1',
      { kind: 'integer' },
    )
  }
  public TransformedByMatrix3x4(transform: Matrix3x4): BoundingBox {
    return BoundingBoxInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'BoundingBox:Transformed .emmylua/BoundingBox.d.lua:125 #1',
        { kind: 'BoundingBox', classes: ['BoundingBox'] },
      ),
    )
  }

  public IsInsideFastBySphere(sphere: Sphere): number {
    return checkSdkReturn(
      this.native.IsInsideFast(sphere.native),
      'BoundingBox:IsInsideFast .emmylua/BoundingBox.d.lua:153 #1',
      { kind: 'integer' },
    )
  }
}
export type BoundingBox = BoundingBoxInstance
export function BoundingBox(...args: [box: BoundingBox]): BoundingBox
export function BoundingBox(...args: [rect: Rect]): BoundingBox
export function BoundingBox(...args: [min: Vector3, max: Vector3]): BoundingBox
export function BoundingBox(...args: [min: number, max: number]): BoundingBox
export function BoundingBox(...args: [frustum: Frustum]): BoundingBox
export function BoundingBox(...args: [poly: Polyhedron]): BoundingBox
export function BoundingBox(...args: [sphere: Sphere]): BoundingBox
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
  public get origin(): Vector3 {
    return Vector3Instance.wrap(this.native.origin)
  }
  public get direction(): Vector3 {
    return Vector3Instance.wrap(this.native.direction)
  }
  public Define(origin: Vector3, direction: Vector3): void {
    const [result] = this.native.Define(origin.native, direction.native)
    checkSdkReturn(result, 'Ray:Define .emmylua/Ray.d.lua:23 #1', { kind: 'nil' })
  }
  public Project(point: Vector3): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(this.native.Project(point.native), 'Ray:Project .emmylua/Ray.d.lua:27 #1', {
        kind: 'Vector3',
        classes: ['Vector3'],
      }),
    )
  }
  public Distance(point: Vector3): number {
    return checkSdkReturn(
      this.native.Distance(point.native),
      'Ray:Distance .emmylua/Ray.d.lua:31 #1',
      { kind: 'number' },
    )
  }
  public ClosestPoint(ray: Ray): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.ClosestPoint(ray.native),
        'Ray:ClosestPoint .emmylua/Ray.d.lua:35 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public HitDistance(plane: Plane): number {
    return checkSdkReturn(
      this.native.HitDistance(plane.native),
      'Ray:HitDistance .emmylua/Ray.d.lua:39 #1',
      { kind: 'number' },
    )
  }
  public Transformed(transform: Matrix3x4): Ray {
    return RayInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'Ray:Transformed .emmylua/Ray.d.lua:62 #1',
        { kind: 'Ray', classes: ['Ray'] },
      ),
    )
  }
  public static new(...args: [origin: Vector3, direction: Vector3]): Ray
  public static new(...args: [ray: Ray]): Ray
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
  public HitDistanceByBoundingBox(box: BoundingBox): number {
    return checkSdkReturn(
      this.native.HitDistance(box.native),
      'Ray:HitDistance .emmylua/Ray.d.lua:43 #1',
      { kind: 'number' },
    )
  }

  public HitDistanceByFrustum(frustum: Frustum, ...options: [solidInside?: boolean]): number {
    return checkSdkReturn(
      this.native.HitDistance(frustum.native, ...options),
      'Ray:HitDistance .emmylua/Ray.d.lua:48 #1',
      { kind: 'number' },
    )
  }

  public HitDistanceBySphere(sphere: Sphere): number {
    return checkSdkReturn(
      this.native.HitDistance(sphere.native),
      'Ray:HitDistance .emmylua/Ray.d.lua:52 #1',
      { kind: 'number' },
    )
  }

  public HitDistanceByVector3(v0: Vector3, v1: Vector3, v2: Vector3): number {
    return checkSdkReturn(
      this.native.HitDistance(v0.native, v1.native, v2.native),
      'Ray:HitDistance .emmylua/Ray.d.lua:58 #1',
      { kind: 'number' },
    )
  }
}
export type Ray = RayInstance
export function Ray(...args: [origin: Vector3, direction: Vector3]): Ray
export function Ray(...args: [ray: Ray]): Ray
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
  public get normal(): Vector3 {
    return Vector3Instance.wrap(this.native.normal)
  }
  public get absNormal(): Vector3 {
    return Vector3Instance.wrap(this.native.absNormal)
  }
  public get d(): number {
    return this.native.d
  }
  public get reflectionMatrix(): Matrix3x4 {
    return Matrix3x4Instance.wrap(this.native.reflectionMatrix)
  }
  public get UP(): Plane {
    return PlaneInstance.wrap(this.native.UP)
  }
  public Define(v0: Vector3, v1: Vector3, v2: Vector3): void {
    const [result] = this.native.Define(v0.native, v1.native, v2.native)
    checkSdkReturn(result, 'Plane:Define .emmylua/Plane.d.lua:32 #1', { kind: 'nil' })
  }
  public Transform(transform: Matrix3): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'Plane:Transform .emmylua/Plane.d.lua:45 #1', { kind: 'nil' })
  }
  public Project(point: Vector3): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.Project(point.native),
        'Plane:Project .emmylua/Plane.d.lua:57 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public Distance(point: Vector3): number {
    return checkSdkReturn(
      this.native.Distance(point.native),
      'Plane:Distance .emmylua/Plane.d.lua:61 #1',
      { kind: 'number' },
    )
  }
  public Reflect(direction: Vector3): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.Reflect(direction.native),
        'Plane:Reflect .emmylua/Plane.d.lua:65 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public ReflectionMatrix(): Matrix3x4 {
    return Matrix3x4Instance.wrap(
      checkSdkReturn(
        this.native.ReflectionMatrix(),
        'Plane:ReflectionMatrix .emmylua/Plane.d.lua:68 #1',
        { kind: 'Matrix3x4', classes: ['Matrix3x4'] },
      ),
    )
  }
  public Transformed(transform: Matrix3): Plane {
    return PlaneInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'Plane:Transformed .emmylua/Plane.d.lua:72 #1',
        { kind: 'Plane', classes: ['Plane'] },
      ),
    )
  }
  public ToVector4(): Vector4 {
    return Vector4Instance.wrap(
      checkSdkReturn(this.native.ToVector4(), 'Plane:ToVector4 .emmylua/Plane.d.lua:83 #1', {
        kind: 'Vector4',
        classes: ['Vector4'],
      }),
    )
  }
  public static new(...args: [plane: Plane]): Plane
  public static new(...args: [v0: Vector3, v1: Vector3, v2: Vector3]): Plane
  public static new(...args: [normal: Vector3, point: Vector3]): Plane
  public static new(...args: [plane: Vector4]): Plane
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
  public DefineByVector3AndVector3(normal: Vector3, point: Vector3): void {
    const [result] = this.native.Define(normal.native, point.native)
    checkSdkReturn(result, 'Plane:Define .emmylua/Plane.d.lua:37 #1', { kind: 'nil' })
  }
  public DefineByVector4(plane: Vector4): void {
    const [result] = this.native.Define(plane.native)
    checkSdkReturn(result, 'Plane:Define .emmylua/Plane.d.lua:41 #1', {
      kind: 'nil',
    })
  }
  public TransformByMatrix3x4(transform: Matrix3x4): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'Plane:Transform .emmylua/Plane.d.lua:49 #1', { kind: 'nil' })
  }
  public TransformByMatrix4(transform: Matrix4): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'Plane:Transform .emmylua/Plane.d.lua:53 #1', { kind: 'nil' })
  }
  public TransformedByMatrix3x4(transform: Matrix3x4): Plane {
    return PlaneInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'Plane:Transformed .emmylua/Plane.d.lua:76 #1',
        { kind: 'Plane', classes: ['Plane'] },
      ),
    )
  }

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
export type Plane = PlaneInstance
export function Plane(...args: [plane: Plane]): Plane
export function Plane(...args: [v0: Vector3, v1: Vector3, v2: Vector3]): Plane
export function Plane(...args: [normal: Vector3, point: Vector3]): Plane
export function Plane(...args: [plane: Vector4]): Plane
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
  public Define(projection: Matrix4): void {
    const [result] = this.native.Define(projection.native)
    checkSdkReturn(result, 'Frustum:Define .emmylua/Frustum.d.lua:52 #1', { kind: 'nil' })
  }
  public DefineSplit(projection: Matrix4, near: number, far: number): void {
    const [result] = this.native.DefineSplit(projection.native, near, far)
    checkSdkReturn(result, 'Frustum:DefineSplit .emmylua/Frustum.d.lua:67 #1', { kind: 'nil' })
  }
  public Transform(transform: Matrix3): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'Frustum:Transform .emmylua/Frustum.d.lua:71 #1', { kind: 'nil' })
  }
  public IsInside(point: Vector3): number {
    return checkSdkReturn(
      this.native.IsInside(point.native),
      'Frustum:IsInside .emmylua/Frustum.d.lua:79 #1',
      { kind: 'integer' },
    )
  }
  public IsInsideFast(sphere: Sphere): number {
    return checkSdkReturn(
      this.native.IsInsideFast(sphere.native),
      'Frustum:IsInsideFast .emmylua/Frustum.d.lua:91 #1',
      { kind: 'integer' },
    )
  }
  public Distance(point: Vector3): number {
    return checkSdkReturn(
      this.native.Distance(point.native),
      'Frustum:Distance .emmylua/Frustum.d.lua:99 #1',
      { kind: 'number' },
    )
  }
  public Transformed(transform: Matrix3): Frustum {
    return FrustumInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'Frustum:Transformed .emmylua/Frustum.d.lua:103 #1',
        { kind: 'Frustum', classes: ['Frustum'] },
      ),
    )
  }
  public Projected(transform: Matrix4): Rect {
    return RectInstance.wrap(
      checkSdkReturn(
        this.native.Projected(transform.native),
        'Frustum:Projected .emmylua/Frustum.d.lua:111 #1',
        { kind: 'Rect', classes: ['Rect'] },
      ),
    )
  }
  public UpdatePlanes(): void {
    const [result] = this.native.UpdatePlanes()
    checkSdkReturn(result, 'Frustum:UpdatePlanes .emmylua/Frustum.d.lua:114 #1', { kind: 'nil' })
  }
  public static new(...args: [frustum: Frustum]): Frustum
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
  public TransformByMatrix3x4(transform: Matrix3x4): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'Frustum:Transform .emmylua/Frustum.d.lua:75 #1', { kind: 'nil' })
  }
  public IsInsideBySphere(sphere: Sphere): number {
    return checkSdkReturn(
      this.native.IsInside(sphere.native),
      'Frustum:IsInside .emmylua/Frustum.d.lua:83 #1',
      { kind: 'integer' },
    )
  }
  public IsInsideByBoundingBox(box: BoundingBox): number {
    return checkSdkReturn(
      this.native.IsInside(box.native),
      'Frustum:IsInside .emmylua/Frustum.d.lua:87 #1',
      { kind: 'integer' },
    )
  }
  public DefineByFov(
    ...args: [fov: number, aspectRatio: number, zoom: number, nearZ: number, farZ: number]
  ): void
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

  public DefineByVector3(...args: [near: Vector3, far: Vector3]): void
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

  public DefineByBoundingBox(...args: [box: BoundingBox]): void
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

  public DefineOrtho(
    ...args: [orthoSize: number, aspectRatio: number, zoom: number, nearZ: number, farZ: number]
  ): void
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

  public IsInsideFastByBoundingBox(box: BoundingBox): number {
    return checkSdkReturn(
      this.native.IsInsideFast(box.native),
      'Frustum:IsInsideFast .emmylua/Frustum.d.lua:95 #1',
      { kind: 'integer' },
    )
  }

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
export type Frustum = FrustumInstance
export function Frustum(...args: [frustum: Frustum]): Frustum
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
  public get center(): Vector3 {
    return Vector3Instance.wrap(this.native.center)
  }
  public get radius(): number {
    return this.native.radius
  }
  public Define(sphere: Sphere): void {
    const [result] = this.native.Define(sphere.native)
    checkSdkReturn(result, 'Sphere:Define .emmylua/Sphere.d.lua:31 #1', {
      kind: 'nil',
    })
  }
  public Merge(point: Vector3): void {
    const [result] = this.native.Merge(point.native)
    checkSdkReturn(result, 'Sphere:Merge .emmylua/Sphere.d.lua:52 #1', {
      kind: 'nil',
    })
  }
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'Sphere:Clear .emmylua/Sphere.d.lua:71 #1', { kind: 'nil' })
  }
  public Defined(): boolean {
    return checkSdkReturn(this.native.Defined(), 'Sphere:Defined .emmylua/Sphere.d.lua:74 #1', {
      kind: 'boolean',
    })
  }
  public IsInside(point: Vector3): number {
    return checkSdkReturn(
      this.native.IsInside(point.native),
      'Sphere:IsInside .emmylua/Sphere.d.lua:78 #1',
      { kind: 'integer' },
    )
  }
  public IsInsideFast(sphere: Sphere): number {
    return checkSdkReturn(
      this.native.IsInsideFast(sphere.native),
      'Sphere:IsInsideFast .emmylua/Sphere.d.lua:90 #1',
      { kind: 'integer' },
    )
  }
  public Distance(point: Vector3): number {
    return checkSdkReturn(
      this.native.Distance(point.native),
      'Sphere:Distance .emmylua/Sphere.d.lua:98 #1',
      { kind: 'number' },
    )
  }
  public GetLocalPoint(theta: number, phi: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetLocalPoint(theta, phi),
        'Sphere:GetLocalPoint .emmylua/Sphere.d.lua:103 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public GetPoint(theta: number, phi: number): Vector3 {
    return Vector3Instance.wrap(
      checkSdkReturn(
        this.native.GetPoint(theta, phi),
        'Sphere:GetPoint .emmylua/Sphere.d.lua:108 #1',
        { kind: 'Vector3', classes: ['Vector3'] },
      ),
    )
  }
  public static new(...args: [sphere: Sphere]): Sphere
  public static new(...args: [center: Vector3, radius: number]): Sphere
  public static new(...args: [box: BoundingBox]): Sphere
  public static new(...args: [frustum: Frustum]): Sphere
  public static new(...args: [poly: Polyhedron]): Sphere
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
  public DefineByVector3AndRadius(center: Vector3, radius: number): void {
    const [result] = this.native.Define(center.native, radius)
    checkSdkReturn(result, 'Sphere:Define .emmylua/Sphere.d.lua:36 #1', { kind: 'nil' })
  }
  public DefineByBoundingBox(box: BoundingBox): void {
    const [result] = this.native.Define(box.native)
    checkSdkReturn(result, 'Sphere:Define .emmylua/Sphere.d.lua:40 #1', {
      kind: 'nil',
    })
  }
  public DefineByFrustum(frustum: Frustum): void {
    const [result] = this.native.Define(frustum.native)
    checkSdkReturn(result, 'Sphere:Define .emmylua/Sphere.d.lua:44 #1', { kind: 'nil' })
  }
  public DefineByPolyhedron(poly: Polyhedron): void {
    const [result] = this.native.Define(poly.native)
    checkSdkReturn(result, 'Sphere:Define .emmylua/Sphere.d.lua:48 #1', {
      kind: 'nil',
    })
  }
  public MergeByBoundingBox(box: BoundingBox): void {
    const [result] = this.native.Merge(box.native)
    checkSdkReturn(result, 'Sphere:Merge .emmylua/Sphere.d.lua:56 #1', {
      kind: 'nil',
    })
  }
  public MergeByFrustum(frustum: Frustum): void {
    const [result] = this.native.Merge(frustum.native)
    checkSdkReturn(result, 'Sphere:Merge .emmylua/Sphere.d.lua:60 #1', {
      kind: 'nil',
    })
  }
  public MergeByPolyhedron(poly: Polyhedron): void {
    const [result] = this.native.Merge(poly.native)
    checkSdkReturn(result, 'Sphere:Merge .emmylua/Sphere.d.lua:64 #1', {
      kind: 'nil',
    })
  }
  public MergeBySphere(sphere: Sphere): void {
    const [result] = this.native.Merge(sphere.native)
    checkSdkReturn(result, 'Sphere:Merge .emmylua/Sphere.d.lua:68 #1', {
      kind: 'nil',
    })
  }
  public IsInsideBySphere(sphere: Sphere): number {
    return checkSdkReturn(
      this.native.IsInside(sphere.native),
      'Sphere:IsInside .emmylua/Sphere.d.lua:82 #1',
      { kind: 'integer' },
    )
  }
  public IsInsideByBoundingBox(box: BoundingBox): number {
    return checkSdkReturn(
      this.native.IsInside(box.native),
      'Sphere:IsInside .emmylua/Sphere.d.lua:86 #1',
      { kind: 'integer' },
    )
  }
  public IsInsideFastByBoundingBox(box: BoundingBox): number {
    return checkSdkReturn(
      this.native.IsInsideFast(box.native),
      'Sphere:IsInsideFast .emmylua/Sphere.d.lua:94 #1',
      { kind: 'integer' },
    )
  }
}
export type Sphere = SphereInstance
export function Sphere(...args: [sphere: Sphere]): Sphere
export function Sphere(...args: [center: Vector3, radius: number]): Sphere
export function Sphere(...args: [box: BoundingBox]): Sphere
export function Sphere(...args: [frustum: Frustum]): Sphere
export function Sphere(...args: [poly: Polyhedron]): Sphere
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
  public get empty(): boolean {
    return this.native.empty
  }
  public Define(box: BoundingBox): void {
    const [result] = this.native.Define(box.native)
    checkSdkReturn(result, 'Polyhedron:Define .emmylua/Polyhedron.d.lua:23 #1', { kind: 'nil' })
  }
  public AddFace(v0: Vector3, v1: Vector3, v2: Vector3): void {
    const [result] = this.native.AddFace(v0.native, v1.native, v2.native)
    checkSdkReturn(result, 'Polyhedron:AddFace .emmylua/Polyhedron.d.lua:33 #1', { kind: 'nil' })
  }
  public Clip(plane: Plane): void {
    const [result] = this.native.Clip(plane.native)
    checkSdkReturn(result, 'Polyhedron:Clip .emmylua/Polyhedron.d.lua:44 #1', { kind: 'nil' })
  }
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'Polyhedron:Clear .emmylua/Polyhedron.d.lua:55 #1', {
      kind: 'nil',
    })
  }
  public Transform(transform: Matrix3): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'Polyhedron:Transform .emmylua/Polyhedron.d.lua:59 #1', { kind: 'nil' })
  }
  public Transformed(transform: Matrix3): Polyhedron {
    return PolyhedronInstance.wrap(
      checkSdkReturn(
        this.native.Transformed(transform.native),
        'Polyhedron:Transformed .emmylua/Polyhedron.d.lua:67 #1',
        { kind: 'Polyhedron', classes: ['Polyhedron'] },
      ),
    )
  }
  public Empty(): boolean {
    return checkSdkReturn(this.native.Empty(), 'Polyhedron:Empty .emmylua/Polyhedron.d.lua:74 #1', {
      kind: 'boolean',
    })
  }
  public static new(...args: [polyhedron: Polyhedron]): Polyhedron
  public static new(...args: [box: BoundingBox]): Polyhedron
  public static new(...args: [frustum: Frustum]): Polyhedron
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
  public DefineByFrustum(frustum: Frustum): void {
    const [result] = this.native.Define(frustum.native)
    checkSdkReturn(result, 'Polyhedron:Define .emmylua/Polyhedron.d.lua:27 #1', { kind: 'nil' })
  }
  public TransformByMatrix3x4(transform: Matrix3x4): void {
    const [result] = this.native.Transform(transform.native)
    checkSdkReturn(result, 'Polyhedron:Transform .emmylua/Polyhedron.d.lua:63 #1', { kind: 'nil' })
  }
  public AddFaceByVector3(v0: Vector3, v1: Vector3, v2: Vector3, v3: Vector3): void {
    const [result] = this.native.AddFace(v0.native, v1.native, v2.native, v3.native)
    checkSdkReturn(result, 'Polyhedron:AddFace .emmylua/Polyhedron.d.lua:40 #1', { kind: 'nil' })
  }

  public ClipByBoundingBox(box: BoundingBox): void {
    const [result] = this.native.Clip(box.native)
    checkSdkReturn(result, 'Polyhedron:Clip .emmylua/Polyhedron.d.lua:48 #1', { kind: 'nil' })
  }

  public ClipByFrustum(box: Frustum): void {
    const [result] = this.native.Clip(box.native)
    checkSdkReturn(result, 'Polyhedron:Clip .emmylua/Polyhedron.d.lua:52 #1', { kind: 'nil' })
  }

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
export type Polyhedron = PolyhedronInstance
export function Polyhedron(...args: [polyhedron: Polyhedron]): Polyhedron
export function Polyhedron(...args: [box: BoundingBox]): Polyhedron
export function Polyhedron(...args: [frustum: Frustum]): Polyhedron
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
  public get value(): number {
    return this.native.value
  }
  public Value(): number {
    return checkSdkReturn(this.native.Value(), 'StringHash:Value .emmylua/StringHash.d.lua:23 #1', {
      kind: 'integer',
    })
  }
  public ToString(): string {
    return checkSdkReturn(
      this.native.ToString(),
      'StringHash:ToString .emmylua/StringHash.d.lua:26 #1',
      { kind: 'string' },
    )
  }
  public ToHash(): number {
    return checkSdkReturn(
      this.native.ToHash(),
      'StringHash:ToHash .emmylua/StringHash.d.lua:29 #1',
      { kind: 'integer' },
    )
  }
  public Calculate(str: string, ...options: [hash?: number]): number {
    return checkSdkReturn(
      this.native.Calculate(str, ...options),
      'StringHash:Calculate .emmylua/StringHash.d.lua:34 #1',
      { kind: 'integer' },
    )
  }
  public static new(...args: [str: string]): StringHash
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
  public static copy(hash: StringHash): StringHash {
    return StringHashInstance.wrap(
      checkSdkReturn(
        Raw.StringHash.new(hash.native),
        'StringHash.new .emmylua/StringHash.d.lua:16 #1',
        { kind: 'StringHash', classes: ['StringHash'] },
      ),
    )
  }
  public get ZERO(): StringHash {
    const hash = this.native.ZERO
    return typeof hash === 'string' ? StringHash(hash) : StringHashInstance.wrap(hash)
  }
}
export type StringHash = StringHashInstance
export function StringHash(text: string): StringHash {
  return StringHashInstance.wrap(
    checkSdkReturn(Raw.StringHash(text), 'StringHash .emmylua/StringHash.d.lua:7 #1', {
      kind: 'StringHash',
      classes: ['StringHash'],
    }),
  )
}
export function CopyStringHash(hash: StringHash): StringHash {
  return StringHashInstance.wrap(
    checkSdkReturn(Raw.StringHash(hash.native), 'StringHash .emmylua/StringHash.d.lua:6 #1', {
      kind: 'StringHash',
      classes: ['StringHash'],
    }),
  )
}

/**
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
  public SetSeed(seed: number): void {
    const [result] = this.native.SetSeed(seed)
    checkSdkReturn(result, 'RandomGenerator:SetSeed .emmylua/RandomGenerator.d.lua:17 #1', {
      kind: 'nil',
    })
  }
  public GetState(): number {
    return checkSdkReturn(
      this.native.GetState(),
      'RandomGenerator:GetState .emmylua/RandomGenerator.d.lua:22 #1',
      { kind: 'integer' },
    )
  }
  public SetState(state: number): void {
    const [result] = this.native.SetState(state)
    checkSdkReturn(result, 'RandomGenerator:SetState .emmylua/RandomGenerator.d.lua:27 #1', {
      kind: 'nil',
    })
  }
  public NextUInt(): number {
    return checkSdkReturn(
      this.native.NextUInt(),
      'RandomGenerator:NextUInt .emmylua/RandomGenerator.d.lua:31 #1',
      { kind: 'integer' },
    )
  }
  public Next(): number {
    return checkSdkReturn(
      this.native.Next(),
      'RandomGenerator:Next .emmylua/RandomGenerator.d.lua:35 #1',
      { kind: 'number' },
    )
  }
  public Range(min: number, max: number): number {
    return checkSdkReturn(
      this.native.Range(min, max),
      'RandomGenerator:Range .emmylua/RandomGenerator.d.lua:41 #1',
      { kind: 'number' },
    )
  }
  public RangeInt(min: number, max: number): number {
    return checkSdkReturn(
      this.native.RangeInt(min, max),
      'RandomGenerator:RangeInt .emmylua/RandomGenerator.d.lua:47 #1',
      { kind: 'integer' },
    )
  }
  public Normal(...options: [mean?: number, stddev?: number]): number {
    return checkSdkReturn(
      this.native.Normal(...options),
      'RandomGenerator:Normal .emmylua/RandomGenerator.d.lua:53 #1',
      { kind: 'number' },
    )
  }
  public Hash(text: string): number {
    return checkSdkReturn(
      this.native.Hash(text),
      'RandomGenerator:Hash .emmylua/RandomGenerator.d.lua:58 #1',
      { kind: 'integer' },
    )
  }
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
export type RandomGenerator = RandomGeneratorInstance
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
export function GetSafeAreaInsets(...options: [calcScale?: boolean]): Rect {
  return RectInstance.wrap(
    checkSdkReturn(
      Raw.GetSafeAreaInsets(...options),
      'GetSafeAreaInsets .emmylua/Common.d.lua:10 #1',
      { kind: 'Rect', classes: ['Rect'] },
    ),
  )
}
export function ToColor(source: string): Color {
  return ColorInstance.wrap(
    checkSdkReturn(Raw.ToColor(source), 'ToColor .emmylua/StringUtils.d.lua:35 #1', {
      kind: 'Color',
      classes: ['Color'],
    }),
  )
}
export function ToIntRect(source: string): IntRect {
  return IntRectInstance.wrap(
    checkSdkReturn(Raw.ToIntRect(source), 'ToIntRect .emmylua/StringUtils.d.lua:39 #1', {
      kind: 'IntRect',
      classes: ['IntRect'],
    }),
  )
}
export function ToIntVector2(source: string): IntVector2 {
  return IntVector2Instance.wrap(
    checkSdkReturn(Raw.ToIntVector2(source), 'ToIntVector2 .emmylua/StringUtils.d.lua:43 #1', {
      kind: 'IntVector2',
      classes: ['IntVector2'],
    }),
  )
}
export function ToIntVector3(source: string): IntVector3 {
  return IntVector3Instance.wrap(
    checkSdkReturn(Raw.ToIntVector3(source), 'ToIntVector3 .emmylua/StringUtils.d.lua:47 #1', {
      kind: 'IntVector3',
      classes: ['IntVector3'],
    }),
  )
}
export function ToQuaternion(source: string): Quaternion {
  return QuaternionInstance.wrap(
    checkSdkReturn(Raw.ToQuaternion(source), 'ToQuaternion .emmylua/StringUtils.d.lua:51 #1', {
      kind: 'Quaternion',
      classes: ['Quaternion'],
    }),
  )
}
export function ToRect(source: string): Rect {
  return RectInstance.wrap(
    checkSdkReturn(Raw.ToRect(source), 'ToRect .emmylua/StringUtils.d.lua:55 #1', {
      kind: 'Rect',
      classes: ['Rect'],
    }),
  )
}
export function ToVector2(source: string): Vector2 {
  return Vector2Instance.wrap(
    checkSdkReturn(Raw.ToVector2(source), 'ToVector2 .emmylua/StringUtils.d.lua:59 #1', {
      kind: 'Vector2',
      classes: ['Vector2'],
    }),
  )
}
export function ToVector3(source: string): Vector3 {
  return Vector3Instance.wrap(
    checkSdkReturn(Raw.ToVector3(source), 'ToVector3 .emmylua/StringUtils.d.lua:63 #1', {
      kind: 'Vector3',
      classes: ['Vector3'],
    }),
  )
}
export function ToVector4(source: string, ...options: [allowMissingCoords?: boolean]): Vector4 {
  return Vector4Instance.wrap(
    checkSdkReturn(
      Raw.ToVector4(source, ...options),
      'ToVector4 .emmylua/StringUtils.d.lua:68 #1',
      { kind: 'Vector4', classes: ['Vector4'] },
    ),
  )
}
export function ToMatrix3(source: string): Matrix3 {
  return Matrix3Instance.wrap(
    checkSdkReturn(Raw.ToMatrix3(source), 'ToMatrix3 .emmylua/StringUtils.d.lua:72 #1', {
      kind: 'Matrix3',
      classes: ['Matrix3'],
    }),
  )
}
export function ToMatrix3x4(source: string): Matrix3x4 {
  return Matrix3x4Instance.wrap(
    checkSdkReturn(Raw.ToMatrix3x4(source), 'ToMatrix3x4 .emmylua/StringUtils.d.lua:76 #1', {
      kind: 'Matrix3x4',
      classes: ['Matrix3x4'],
    }),
  )
}
export function ToMatrix4(source: string): Matrix4 {
  return Matrix4Instance.wrap(
    checkSdkReturn(Raw.ToMatrix4(source), 'ToMatrix4 .emmylua/StringUtils.d.lua:80 #1', {
      kind: 'Matrix4',
      classes: ['Matrix4'],
    }),
  )
}

/**
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorLerp(lhs: Vector2, rhs: Vector2, t: Vector2): Vector2
export function VectorLerp(lhs: Vector3, rhs: Vector3, t: Vector3): Vector3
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
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorMin(lhs: Vector2, rhs: Vector2): Vector2
export function VectorMin(lhs: IntVector2, rhs: IntVector2): IntVector2
export function VectorMin(lhs: Vector3, rhs: Vector3): Vector3
export function VectorMin(lhs: IntVector3, rhs: IntVector3): IntVector3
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
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorMax(lhs: Vector2, rhs: Vector2): Vector2
export function VectorMax(lhs: IntVector2, rhs: IntVector2): IntVector2
export function VectorMax(lhs: Vector3, rhs: Vector3): Vector3
export function VectorMax(lhs: IntVector3, rhs: IntVector3): IntVector3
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
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorFloor(vec: Vector2): Vector2
export function VectorFloor(vec: Vector3): Vector3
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
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorRound(vec: Vector2): Vector2
export function VectorRound(vec: Vector3): Vector3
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
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorCeil(vec: Vector2): Vector2
export function VectorCeil(vec: Vector3): Vector3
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
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorFloorToInt(vec: Vector2): IntVector2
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
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorRoundToInt(vec: Vector2): IntVector2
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
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function VectorCeilToInt(vec: Vector2): IntVector2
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
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function StableRandom(...args: [seed: Vector2]): number
export function StableRandom(...args: [seed: number]): number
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
