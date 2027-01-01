import * as ApiMath from './math.js'
import * as ApiResources from './resources.js'
import * as Raw from 'maker/internal'
import { checkSdkReturn } from './checkSdkReturn.js'
import * as Resources from './resources.js'
import * as SceneObjects from './scene.js'
import * as Rendering from './rendering.js'
import * as Services from './services.js'
import * as Widgets from './widgets.js'
import * as Events from './events.js'
import {
  ObjectAnimationInstance,
  ValueAnimationInstance,
  VariantInstance,
  type ObjectAnimation,
  type ValueAnimation,
  type Variant,
} from './resources.js'
/**
 * 由引擎按引用计数管理生命周期的对象。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class RefCountedInstance {
  /** @internal */
  public readonly native: Raw.RefCounted
  private constructor(value: Raw.RefCounted) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.RefCounted): RefCountedInstance {
    return new RefCountedInstance(value)
  }
  /**
   * Manually delete the C++ object (tolua++ method)
   * This is needed for objects returned from functions that transfer ownership to Lua
   */
  public delete(): void {
    this.native.delete()
  }
}
/** 由引擎按引用计数管理生命周期的对象。 */
export type RefCounted = RefCountedInstance

/**
 * 支持事件收发和类型查询的引擎对象。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class EngineObjectInstance {
  /** @internal */
  public readonly native: Raw.Object
  private constructor(value: Raw.Object) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Object): EngineObjectInstance {
    return new EngineObjectInstance(value)
  }
  /** The EngineObject type name. */
  public get typeName(): string {
    return this.native.typeName
  }
  /** The EngineObject category. */
  public get category(): string {
    return this.native.category
  }
  /** 返回引擎注册的类型名称。 */
  public GetTypeName(): string {
    return Services.FontManagerInstance.objectTypeName(this.native)
  }
  /** Return EngineObject category. */
  public GetCategory(): string {
    return checkSdkReturn(
      this.native.GetCategory(),
      'Object:GetCategory .emmylua/Object.d.lua:17 #1',
      { kind: 'string' },
    )
  }
  /** Set EngineObject block events. */
  public SetBlockEvents(block: boolean): void {
    const [result] = this.native.SetBlockEvents(block)
    checkSdkReturn(result, 'Object:SetBlockEvents .emmylua/Object.d.lua:21 #1', { kind: 'nil' })
  }
  /** Return EngineObject block events. */
  public GetBlockEvents(): boolean {
    return checkSdkReturn(
      this.native.GetBlockEvents(),
      'Object:GetBlockEvents .emmylua/Object.d.lua:24 #1',
      { kind: 'boolean' },
    )
  }
  /** 释放当前对象持有的资源。 */
  public Dispose(): void {
    const [result] = this.native.Dispose()
    checkSdkReturn(result, 'Object:Dispose .emmylua/Object.d.lua:27 #1', {
      kind: 'nil',
    })
  }
  /** Check for subscribed to event on EngineObject. */
  public HasSubscribedToEvent(eventName: string): boolean {
    return checkSdkReturn(
      this.native.HasSubscribedToEvent(eventName),
      'Object:HasSubscribedToEvent .emmylua/Object.d.lua:36 #1',
      { kind: 'boolean' },
    )
  }
  /** The EngineObject type. */
  public get type(): ApiMath.StringHashInstance {
    return readHash(this.native.type)
  }

  /** 返回当前值的类型标识。 */
  public GetType(): ApiMath.StringHashInstance {
    return readHash(
      checkSdkReturn(this.native.GetType(), 'Object:GetType .emmylua/Object.d.lua:11 #1', {
        kind: 'union',
        alternatives: [{ kind: 'StringHash', classes: ['StringHash'] }, { kind: 'string' }],
      }),
    )
  }

  /** Check for subscribed to event from on EngineObject. */
  public HasSubscribedToEventFrom(sender: EngineObjectInstance, eventName: string): boolean {
    return checkSdkReturn(
      this.native.HasSubscribedToEvent(sender.native, eventName),
      'Object:HasSubscribedToEvent .emmylua/Object.d.lua:41 #1',
      { kind: 'boolean' },
    )
  }

  /** Send EngineObject event. */
  public SendEvent(name: string, data?: Resources.VariantMap): void {
    const [result] = this.native.SendEvent(name, data?.native)
    checkSdkReturn(result, 'Object:SendEvent .emmylua/Object.d.lua:32 #1', { kind: 'nil' })
  }
}
/** 支持事件收发和类型查询的引擎对象。 */
export type EngineObject = EngineObjectInstance

/**
 * Animatable，继承自 Serializable。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class AnimatableInstance {
  /** @internal */
  public readonly native: Raw.Animatable
  private constructor(value: Raw.Animatable) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.Animatable): AnimatableInstance {
    return new AnimatableInstance(value)
  }
  /** 是否启用了动画。 */
  public get animationEnabled(): boolean {
    return this.native.animationEnabled
  }
  /** Enable or disable animation for Animatable. */
  public set animationEnabled(value: boolean) {
    this.native.animationEnabled = value
  }
  /** The Animatable object animation. */
  public get objectAnimation(): ObjectAnimation {
    return ObjectAnimationInstance.wrap(this.native.objectAnimation)
  }
  /** Set the Animatable object animation. */
  public set objectAnimation(value: ObjectAnimation) {
    this.native.objectAnimation = value.native
  }
  /** Set Animatable animation enabled. */
  public SetAnimationEnabled(enable: boolean): void {
    const [result] = this.native.SetAnimationEnabled(enable)
    checkSdkReturn(result, 'Animatable:SetAnimationEnabled .emmylua/Animatable.d.lua:12 #1', {
      kind: 'nil',
    })
  }
  /** Set Animatable animation time. */
  public SetAnimationTime(time: number): void {
    const [result] = this.native.SetAnimationTime(time)
    checkSdkReturn(result, 'Animatable:SetAnimationTime .emmylua/Animatable.d.lua:16 #1', {
      kind: 'nil',
    })
  }
  /** Set Animatable object animation. */
  public SetObjectAnimation(objectAnimation: ObjectAnimation): void {
    const [result] = this.native.SetObjectAnimation(objectAnimation.native)
    checkSdkReturn(result, 'Animatable:SetObjectAnimation .emmylua/Animatable.d.lua:20 #1', {
      kind: 'nil',
    })
  }
  /** Set Animatable attribute animation. */
  public SetAttributeAnimation(
    name: string,
    attributeAnimation: ValueAnimation,
    ...options: [wrapMode?: number, speed?: number]
  ): void {
    const [result] = this.native.SetAttributeAnimation(name, attributeAnimation.native, ...options)
    checkSdkReturn(result, 'Animatable:SetAttributeAnimation .emmylua/Animatable.d.lua:27 #1', {
      kind: 'nil',
    })
  }
  /** Set Animatable attribute animation wrap mode. */
  public SetAttributeAnimationWrapMode(name: string, wrapMode: number): void {
    const [result] = this.native.SetAttributeAnimationWrapMode(name, wrapMode)
    checkSdkReturn(
      result,
      'Animatable:SetAttributeAnimationWrapMode .emmylua/Animatable.d.lua:32 #1',
      { kind: 'nil' },
    )
  }
  /** Set Animatable attribute animation speed. */
  public SetAttributeAnimationSpeed(name: string, speed: number): void {
    const [result] = this.native.SetAttributeAnimationSpeed(name, speed)
    checkSdkReturn(
      result,
      'Animatable:SetAttributeAnimationSpeed .emmylua/Animatable.d.lua:37 #1',
      { kind: 'nil' },
    )
  }
  /** Set Animatable attribute animation time. */
  public SetAttributeAnimationTime(name: string, time: number): void {
    const [result] = this.native.SetAttributeAnimationTime(name, time)
    checkSdkReturn(result, 'Animatable:SetAttributeAnimationTime .emmylua/Animatable.d.lua:42 #1', {
      kind: 'nil',
    })
  }
  /** Remove Animatable object animation. */
  public RemoveObjectAnimation(): void {
    const [result] = this.native.RemoveObjectAnimation()
    checkSdkReturn(result, 'Animatable:RemoveObjectAnimation .emmylua/Animatable.d.lua:45 #1', {
      kind: 'nil',
    })
  }
  /** Remove Animatable attribute animation. */
  public RemoveAttributeAnimation(name: string): void {
    const [result] = this.native.RemoveAttributeAnimation(name)
    checkSdkReturn(result, 'Animatable:RemoveAttributeAnimation .emmylua/Animatable.d.lua:49 #1', {
      kind: 'nil',
    })
  }
  /** Return Animatable animation enabled. */
  public GetAnimationEnabled(): boolean {
    return checkSdkReturn(
      this.native.GetAnimationEnabled(),
      'Animatable:GetAnimationEnabled .emmylua/Animatable.d.lua:52 #1',
      { kind: 'boolean' },
    )
  }
  /** Return Animatable object animation. */
  public GetObjectAnimation(): ObjectAnimation {
    return ObjectAnimationInstance.wrap(
      checkSdkReturn(
        this.native.GetObjectAnimation(),
        'Animatable:GetObjectAnimation .emmylua/Animatable.d.lua:55 #1',
        { kind: 'ObjectAnimation', classes: ['ObjectAnimation'] },
      ),
    )
  }
  /** Return Animatable attribute animation. */
  public GetAttributeAnimation(name: string): ValueAnimation {
    return ValueAnimationInstance.wrap(
      checkSdkReturn(
        this.native.GetAttributeAnimation(name),
        'Animatable:GetAttributeAnimation .emmylua/Animatable.d.lua:59 #1',
        { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
      ),
    )
  }
  /** Return Animatable attribute animation wrap mode. */
  public GetAttributeAnimationWrapMode(name: string): number {
    return checkSdkReturn(
      this.native.GetAttributeAnimationWrapMode(name),
      'Animatable:GetAttributeAnimationWrapMode .emmylua/Animatable.d.lua:63 #1',
      { kind: 'integer' },
    )
  }
  /** Return Animatable attribute animation speed. */
  public GetAttributeAnimationSpeed(name: string): number {
    return checkSdkReturn(
      this.native.GetAttributeAnimationSpeed(name),
      'Animatable:GetAttributeAnimationSpeed .emmylua/Animatable.d.lua:67 #1',
      { kind: 'number' },
    )
  }
  /** Return Animatable attribute animation time. */
  public GetAttributeAnimationTime(name: string): number {
    return checkSdkReturn(
      this.native.GetAttributeAnimationTime(name),
      'Animatable:GetAttributeAnimationTime .emmylua/Animatable.d.lua:71 #1',
      { kind: 'number' },
    )
  }
}
/** 以 AnimatableInstance 访问 Animatable 的属性和实例方法。 */
export type Animatable = AnimatableInstance

/**
 * Parameter context，继承自 Object。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export class ParameterContextInstance {
  /** @internal */
  public readonly native: Raw.ParameterContext
  private constructor(value: Raw.ParameterContext) {
    this.native = value
  }
  /** @internal */
  public static wrap(value: Raw.ParameterContext): ParameterContextInstance {
    return new ParameterContextInstance(value)
  }
  /** Check for parameter on ParameterContext. */
  public HasParameter(name: string): boolean {
    return checkSdkReturn(
      this.native.HasParameter(name),
      'ParameterContext:HasParameter .emmylua/ParameterContext.d.lua:29 #1',
      { kind: 'boolean' },
    )
  }
  /** Set ParameterContext float. */
  public SetFloat(name: string, value: number): void {
    const [result] = this.native.SetFloat(name, value)
    checkSdkReturn(result, 'ParameterContext:SetFloat .emmylua/ParameterContext.d.lua:34 #1', {
      kind: 'nil',
    })
  }
  /** Set ParameterContext int. */
  public SetInt(name: string, value: number): void {
    const [result] = this.native.SetInt(name, value)
    checkSdkReturn(result, 'ParameterContext:SetInt .emmylua/ParameterContext.d.lua:39 #1', {
      kind: 'nil',
    })
  }
  /** Set ParameterContext bool. */
  public SetBool(name: string, value: boolean): void {
    const [result] = this.native.SetBool(name, value)
    checkSdkReturn(result, 'ParameterContext:SetBool .emmylua/ParameterContext.d.lua:44 #1', {
      kind: 'nil',
    })
  }
  /** Set ParameterContext trigger. */
  public SetTrigger(name: string): void {
    const [result] = this.native.SetTrigger(name)
    checkSdkReturn(result, 'ParameterContext:SetTrigger .emmylua/ParameterContext.d.lua:48 #1', {
      kind: 'nil',
    })
  }
  /** Return ParameterContext float. */
  public GetFloat(name: string): number {
    return checkSdkReturn(
      this.native.GetFloat(name),
      'ParameterContext:GetFloat .emmylua/ParameterContext.d.lua:52 #1',
      { kind: 'number' },
    )
  }
  /** Return ParameterContext int. */
  public GetInt(name: string): number {
    return checkSdkReturn(
      this.native.GetInt(name),
      'ParameterContext:GetInt .emmylua/ParameterContext.d.lua:56 #1',
      { kind: 'integer' },
    )
  }
  /** Return ParameterContext bool. */
  public GetBool(name: string): boolean {
    return checkSdkReturn(
      this.native.GetBool(name),
      'ParameterContext:GetBool .emmylua/ParameterContext.d.lua:60 #1',
      { kind: 'boolean' },
    )
  }
  /** Check whether ParameterContext is trigger activated. */
  public IsTriggerActivated(name: string): boolean {
    return checkSdkReturn(
      this.native.IsTriggerActivated(name),
      'ParameterContext:IsTriggerActivated .emmylua/ParameterContext.d.lua:64 #1',
      { kind: 'boolean' },
    )
  }
  /** 读取当前值。 */
  public GetValue(name: string): Variant {
    return VariantInstance.wrap(
      checkSdkReturn(
        this.native.GetValue(name),
        'ParameterContext:GetValue .emmylua/ParameterContext.d.lua:73 #1',
        { kind: 'Variant', classes: ['Variant'] },
      ),
    )
  }
  /** 清空当前内容。 */
  public Clear(): void {
    const [result] = this.native.Clear()
    checkSdkReturn(result, 'ParameterContext:Clear .emmylua/ParameterContext.d.lua:76 #1', {
      kind: 'nil',
    })
  }
  /** 恢复对象的默认属性值。 */
  public ResetToDefaults(): void {
    const [result] = this.native.ResetToDefaults()
    checkSdkReturn(
      result,
      'ParameterContext:ResetToDefaults .emmylua/ParameterContext.d.lua:79 #1',
      { kind: 'nil' },
    )
  }
  /** Reset ParameterContext triggers. */
  public ResetTriggers(): void {
    const [result] = this.native.ResetTriggers()
    checkSdkReturn(result, 'ParameterContext:ResetTriggers .emmylua/ParameterContext.d.lua:82 #1', {
      kind: 'nil',
    })
  }
  /** Debug print on ParameterContext. */
  public DebugPrint(): void {
    const [result] = this.native.DebugPrint()
    checkSdkReturn(result, 'ParameterContext:DebugPrint .emmylua/ParameterContext.d.lua:85 #1', {
      kind: 'nil',
    })
  }
  /** 写入当前值。 */
  public SetValue(name: string, value: ApiResources.VariantInstance): void {
    const [result] = this.native.SetValue(name, value.native)
    checkSdkReturn(result, 'ParameterContext:SetValue .emmylua/ParameterContext.d.lua:69 #1', {
      kind: 'nil',
    })
  }

  /** Define ParameterContext parameter. */
  public DefineParameter(
    name: string,
    kind: number,
    value?: Resources.Variant,
    min?: number,
    max?: number,
  ): void {
    const [result] = this.native.DefineParameter(name, kind, value?.native, min, max)
    checkSdkReturn(
      result,
      'ParameterContext:DefineParameter .emmylua/ParameterContext.d.lua:25 #1',
      { kind: 'nil' },
    )
  }
}
/** 以 ParameterContextInstance 访问 ParameterContext 的属性和实例方法。 */
export type ParameterContext = ParameterContextInstance
/** 按引擎类型名解析 Variant 中的对象指针。 */
interface PointerTypes {
  /** 以类型名 AimOffset 查询时返回的引擎对象类型。 */
  readonly AimOffset: SceneObjects.AimOffset
  /** 以类型名 Animatable 查询时返回的引擎对象类型。 */
  readonly Animatable: Animatable
  /** 以类型名 AnimatedModel 查询时返回的引擎对象类型。 */
  readonly AnimatedModel: SceneObjects.AnimatedModel
  /** 以类型名 AnimatedSprite2D 查询时返回的引擎对象类型。 */
  readonly AnimatedSprite2D: SceneObjects.AnimatedSprite2D
  /** 以类型名 Animation 查询时返回的引擎对象类型。 */
  readonly Animation: Resources.Animation
  /** 以类型名 AnimationController 查询时返回的引擎对象类型。 */
  readonly AnimationController: SceneObjects.AnimationController
  /** 以类型名 AnimationSet2D 查询时返回的引擎对象类型。 */
  readonly AnimationSet2D: Resources.AnimationSet2D
  /** 以类型名 AnimationStateMachine 查询时返回的引擎对象类型。 */
  readonly AnimationStateMachine: SceneObjects.AnimationStateMachine
  /** 以类型名 Audio 查询时返回的引擎对象类型。 */
  readonly Audio: Resources.Audio
  /** 以类型名 AudioBiquadEffect 查询时返回的引擎对象类型。 */
  readonly AudioBiquadEffect: Resources.AudioBiquadEffect
  /** 以类型名 AudioBuffer 查询时返回的引擎对象类型。 */
  readonly AudioBuffer: Resources.AudioBuffer
  /** 以类型名 AudioCompressorEffect 查询时返回的引擎对象类型。 */
  readonly AudioCompressorEffect: Resources.AudioCompressorEffect
  /** 以类型名 AudioEffect 查询时返回的引擎对象类型。 */
  readonly AudioEffect: Resources.AudioEffect
  /** 以类型名 AudioGainEffect 查询时返回的引擎对象类型。 */
  readonly AudioGainEffect: Resources.AudioGainEffect
  /** 以类型名 AudioReverbEffect 查询时返回的引擎对象类型。 */
  readonly AudioReverbEffect: Resources.AudioReverbEffect
  /** 以类型名 AudioSoftClipEffect 查询时返回的引擎对象类型。 */
  readonly AudioSoftClipEffect: Resources.AudioSoftClipEffect
  /** 以类型名 BillboardSet 查询时返回的引擎对象类型。 */
  readonly BillboardSet: SceneObjects.BillboardSet
  /** 以类型名 BlendSpace1D 查询时返回的引擎对象类型。 */
  readonly BlendSpace1D: Resources.BlendSpace1D
  /** 以类型名 BlendSpace2D 查询时返回的引擎对象类型。 */
  readonly BlendSpace2D: Resources.BlendSpace2D
  /** 以类型名 BlendSpaceBase 查询时返回的引擎对象类型。 */
  readonly BlendSpaceBase: Resources.BlendSpaceBase
  /** 以类型名 BlendSpaceResource 查询时返回的引擎对象类型。 */
  readonly BlendSpaceResource: Resources.BlendSpaceResource
  /** 以类型名 BorderImage 查询时返回的引擎对象类型。 */
  readonly BorderImage: Widgets.BorderImage
  /** 以类型名 Button 查询时返回的引擎对象类型。 */
  readonly Button: Widgets.Button
  /** 以类型名 CPUTexture 查询时返回的引擎对象类型。 */
  readonly CPUTexture: Resources.CPUTexture
  /** 以类型名 Camera 查询时返回的引擎对象类型。 */
  readonly Camera: SceneObjects.Camera
  /** 以类型名 CascadeParticleSystem 查询时返回的引擎对象类型。 */
  readonly CascadeParticleSystem: Resources.CascadeParticleSystem
  /** 以类型名 CascadeParticleSystemInstance 查询时返回的引擎对象类型。 */
  readonly CascadeParticleSystemInstance: SceneObjects.CascadeParticleSystemInstance
  /** 以类型名 CharacterComponent 查询时返回的引擎对象类型。 */
  readonly CharacterComponent: SceneObjects.CharacterComponent
  /** 以类型名 CheckBox 查询时返回的引擎对象类型。 */
  readonly CheckBox: Widgets.CheckBox
  /** 以类型名 CollisionBox2D 查询时返回的引擎对象类型。 */
  readonly CollisionBox2D: SceneObjects.CollisionBox2D
  /** 以类型名 CollisionChain2D 查询时返回的引擎对象类型。 */
  readonly CollisionChain2D: SceneObjects.CollisionChain2D
  /** 以类型名 CollisionCircle2D 查询时返回的引擎对象类型。 */
  readonly CollisionCircle2D: SceneObjects.CollisionCircle2D
  /** 以类型名 CollisionEdge2D 查询时返回的引擎对象类型。 */
  readonly CollisionEdge2D: SceneObjects.CollisionEdge2D
  /** 以类型名 CollisionPolygon2D 查询时返回的引擎对象类型。 */
  readonly CollisionPolygon2D: SceneObjects.CollisionPolygon2D
  /** 以类型名 CollisionShape 查询时返回的引擎对象类型。 */
  readonly CollisionShape: SceneObjects.CollisionShape
  /** 以类型名 CollisionShape2D 查询时返回的引擎对象类型。 */
  readonly CollisionShape2D: SceneObjects.CollisionShape2D
  /** 以类型名 ColorLUT 查询时返回的引擎对象类型。 */
  readonly ColorLUT: Resources.ColorLUT
  /** 以类型名 Component 查询时返回的引擎对象类型。 */
  readonly Component: SceneObjects.Component
  /** 以类型名 ComputeBuffer 查询时返回的引擎对象类型。 */
  readonly ComputeBuffer: Rendering.ComputeBuffer
  /** 以类型名 ComputeDispatch 查询时返回的引擎对象类型。 */
  readonly ComputeDispatch: Rendering.ComputeDispatch
  /** 以类型名 ComputeReadback 查询时返回的引擎对象类型。 */
  readonly ComputeReadback: Rendering.ComputeReadback
  /** 以类型名 Connection 查询时返回的引擎对象类型。 */
  readonly Connection: Services.Connection
  /** 以类型名 Console 查询时返回的引擎对象类型。 */
  readonly Console: Services.Console
  /** 以类型名 Constraint 查询时返回的引擎对象类型。 */
  readonly Constraint: SceneObjects.Constraint
  /** 以类型名 Constraint2D 查询时返回的引擎对象类型。 */
  readonly Constraint2D: SceneObjects.Constraint2D
  /** 以类型名 ConstraintDistance2D 查询时返回的引擎对象类型。 */
  readonly ConstraintDistance2D: SceneObjects.ConstraintDistance2D
  /** 以类型名 ConstraintFriction2D 查询时返回的引擎对象类型。 */
  readonly ConstraintFriction2D: SceneObjects.ConstraintFriction2D
  /** 以类型名 ConstraintGear2D 查询时返回的引擎对象类型。 */
  readonly ConstraintGear2D: SceneObjects.ConstraintGear2D
  /** 以类型名 ConstraintMotor2D 查询时返回的引擎对象类型。 */
  readonly ConstraintMotor2D: SceneObjects.ConstraintMotor2D
  /** 以类型名 ConstraintMouse2D 查询时返回的引擎对象类型。 */
  readonly ConstraintMouse2D: SceneObjects.ConstraintMouse2D
  /** 以类型名 ConstraintPrismatic2D 查询时返回的引擎对象类型。 */
  readonly ConstraintPrismatic2D: SceneObjects.ConstraintPrismatic2D
  /** 以类型名 ConstraintPulley2D 查询时返回的引擎对象类型。 */
  readonly ConstraintPulley2D: SceneObjects.ConstraintPulley2D
  /** 以类型名 ConstraintRevolute2D 查询时返回的引擎对象类型。 */
  readonly ConstraintRevolute2D: SceneObjects.ConstraintRevolute2D
  /** 以类型名 ConstraintRope2D 查询时返回的引擎对象类型。 */
  readonly ConstraintRope2D: SceneObjects.ConstraintRope2D
  /** 以类型名 ConstraintWeld2D 查询时返回的引擎对象类型。 */
  readonly ConstraintWeld2D: SceneObjects.ConstraintWeld2D
  /** 以类型名 ConstraintWheel2D 查询时返回的引擎对象类型。 */
  readonly ConstraintWheel2D: SceneObjects.ConstraintWheel2D
  /** 以类型名 CrowdAgent 查询时返回的引擎对象类型。 */
  readonly CrowdAgent: SceneObjects.CrowdAgent
  /** 以类型名 CrowdManager 查询时返回的引擎对象类型。 */
  readonly CrowdManager: SceneObjects.CrowdManager
  /** 以类型名 Cursor 查询时返回的引擎对象类型。 */
  readonly Cursor: Widgets.Cursor
  /** 以类型名 CustomGeometry 查询时返回的引擎对象类型。 */
  readonly CustomGeometry: SceneObjects.CustomGeometry
  /** 以类型名 Database 查询时返回的引擎对象类型。 */
  readonly Database: Services.Database
  /** 以类型名 DbConnection 查询时返回的引擎对象类型。 */
  readonly DbConnection: Services.DbConnection
  /** 以类型名 DebugHud 查询时返回的引擎对象类型。 */
  readonly DebugHud: Services.DebugHud
  /** 以类型名 DebugRenderer 查询时返回的引擎对象类型。 */
  readonly DebugRenderer: SceneObjects.DebugRenderer
  /** 以类型名 DecalSet 查询时返回的引擎对象类型。 */
  readonly DecalSet: SceneObjects.DecalSet
  /** 以类型名 DepthOfField 查询时返回的引擎对象类型。 */
  readonly DepthOfField: SceneObjects.DepthOfField
  /** 以类型名 DownloadManager 查询时返回的引擎对象类型。 */
  readonly DownloadManager: Services.DownloadManager
  /** 以类型名 DownloadTask 查询时返回的引擎对象类型。 */
  readonly DownloadTask: Services.DownloadTask
  /** 以类型名 Drawable 查询时返回的引擎对象类型。 */
  readonly Drawable: SceneObjects.Drawable
  /** 以类型名 Drawable2D 查询时返回的引擎对象类型。 */
  readonly Drawable2D: SceneObjects.Drawable2D
  /** 以类型名 DropDownList 查询时返回的引擎对象类型。 */
  readonly DropDownList: Widgets.DropDownList
  /** 以类型名 DynamicNavigationMesh 查询时返回的引擎对象类型。 */
  readonly DynamicNavigationMesh: SceneObjects.DynamicNavigationMesh
  /** 以类型名 Engine 查询时返回的引擎对象类型。 */
  readonly Engine: Services.Engine
  /** 以类型名 FFTWaterSurface 查询时返回的引擎对象类型。 */
  readonly FFTWaterSurface: SceneObjects.FFTWaterSurface
  /** 以类型名 File 查询时返回的引擎对象类型。 */
  readonly File: Resources.File
  /** 以类型名 FileSelector 查询时返回的引擎对象类型。 */
  readonly FileSelector: Services.FileSelector
  /** 以类型名 FileSystem 查询时返回的引擎对象类型。 */
  readonly FileSystem: Resources.FileSystem
  /** 以类型名 Font 查询时返回的引擎对象类型。 */
  readonly Font: Resources.Font
  /** 以类型名 FontManager 查询时返回的引擎对象类型。 */
  readonly FontManager: Services.FontManager
  /** 以类型名 Geometry 查询时返回的引擎对象类型。 */
  readonly Geometry: Resources.Geometry
  /** 以类型名 GerstnerWaterSurface 查询时返回的引擎对象类型。 */
  readonly GerstnerWaterSurface: SceneObjects.GerstnerWaterSurface
  /** 以类型名 Graphics 查询时返回的引擎对象类型。 */
  readonly Graphics: Services.Graphics
  /** 以类型名 GrassField 查询时返回的引擎对象类型。 */
  readonly GrassField: SceneObjects.GrassField
  /** 以类型名 HierarchyContainer 查询时返回的引擎对象类型。 */
  readonly HierarchyContainer: Widgets.HierarchyContainer
  /** 以类型名 HttpClient 查询时返回的引擎对象类型。 */
  readonly HttpClient: Services.HttpClient
  /** 以类型名 HttpManager 查询时返回的引擎对象类型。 */
  readonly HttpManager: Services.HttpManager
  /** 以类型名 HttpRequest 查询时返回的引擎对象类型。 */
  readonly HttpRequest: Services.HttpRequest
  /** 以类型名 IKConstraint 查询时返回的引擎对象类型。 */
  readonly IKConstraint: SceneObjects.IKConstraint
  /** 以类型名 IKEffector 查询时返回的引擎对象类型。 */
  readonly IKEffector: SceneObjects.IKEffector
  /** 以类型名 IKSolver 查询时返回的引擎对象类型。 */
  readonly IKSolver: SceneObjects.IKSolver
  /** 以类型名 Image 查询时返回的引擎对象类型。 */
  readonly Image: Resources.Image
  /** 以类型名 IndexBuffer 查询时返回的引擎对象类型。 */
  readonly IndexBuffer: Resources.IndexBuffer
  /** 以类型名 Input 查询时返回的引擎对象类型。 */
  readonly Input: Services.Input
  /** 以类型名 JSONFile 查询时返回的引擎对象类型。 */
  readonly JSONFile: Resources.JSONFile
  /** 以类型名 KawaiiPhysics 查询时返回的引擎对象类型。 */
  readonly KawaiiPhysics: SceneObjects.KawaiiPhysics
  /** 以类型名 KinematicCharacterController 查询时返回的引擎对象类型。 */
  readonly KinematicCharacterController: SceneObjects.KinematicCharacterController
  /** 以类型名 Light 查询时返回的引擎对象类型。 */
  readonly Light: SceneObjects.Light
  /** 以类型名 LineEdit 查询时返回的引擎对象类型。 */
  readonly LineEdit: Widgets.LineEdit
  /** 以类型名 ListView 查询时返回的引擎对象类型。 */
  readonly ListView: Widgets.ListView
  /** 以类型名 LocalFogVolume 查询时返回的引擎对象类型。 */
  readonly LocalFogVolume: SceneObjects.LocalFogVolume
  /** 以类型名 Localization 查询时返回的引擎对象类型。 */
  readonly Localization: Services.Localization
  /** 以类型名 Log 查询时返回的引擎对象类型。 */
  readonly Log: Services.Log
  /** 以类型名 LogicComponent 查询时返回的引擎对象类型。 */
  readonly LogicComponent: SceneObjects.LogicComponent
  /** 以类型名 LuaScriptInstance 查询时返回的引擎对象类型。 */
  readonly LuaScriptInstance: SceneObjects.LuaScriptInstance
  /** 以类型名 Material 查询时返回的引擎对象类型。 */
  readonly Material: Resources.Material
  /** 以类型名 Menu 查询时返回的引擎对象类型。 */
  readonly Menu: Widgets.Menu
  /** 以类型名 MergedStaticModel 查询时返回的引擎对象类型。 */
  readonly MergedStaticModel: SceneObjects.MergedStaticModel
  /** 以类型名 MessageBox 查询时返回的引擎对象类型。 */
  readonly MessageBox: Widgets.MessageBox
  /** 以类型名 Model 查询时返回的引擎对象类型。 */
  readonly Model: Resources.Model
  /** 以类型名 NamedPipe 查询时返回的引擎对象类型。 */
  readonly NamedPipe: Services.NamedPipe
  /** 以类型名 NavArea 查询时返回的引擎对象类型。 */
  readonly NavArea: SceneObjects.NavArea
  /** 以类型名 Navigable 查询时返回的引擎对象类型。 */
  readonly Navigable: SceneObjects.Navigable
  /** 以类型名 NavigationMesh 查询时返回的引擎对象类型。 */
  readonly NavigationMesh: SceneObjects.NavigationMesh
  /** 以类型名 NetworkPriority 查询时返回的引擎对象类型。 */
  readonly NetworkPriority: SceneObjects.NetworkPriority
  /** 以类型名 Node 查询时返回的引擎对象类型。 */
  readonly Node: SceneObjects.Node
  /** 以类型名 Object 查询时返回的引擎对象类型。 */
  readonly Object: EngineObject
  /** 以类型名 ObjectAnimation 查询时返回的引擎对象类型。 */
  readonly ObjectAnimation: Resources.ObjectAnimation
  /** 以类型名 Obstacle 查询时返回的引擎对象类型。 */
  readonly Obstacle: SceneObjects.Obstacle
  /** 以类型名 Octree 查询时返回的引擎对象类型。 */
  readonly Octree: SceneObjects.Octree
  /** 以类型名 OffMeshConnection 查询时返回的引擎对象类型。 */
  readonly OffMeshConnection: SceneObjects.OffMeshConnection
  /** 以类型名 PackageFile 查询时返回的引擎对象类型。 */
  readonly PackageFile: Resources.PackageFile
  /** 以类型名 Paintable 查询时返回的引擎对象类型。 */
  readonly Paintable: SceneObjects.Paintable
  /** 以类型名 ParameterContext 查询时返回的引擎对象类型。 */
  readonly ParameterContext: ParameterContext
  /** 以类型名 ParticleEffect 查询时返回的引擎对象类型。 */
  readonly ParticleEffect: Resources.ParticleEffect
  /** 以类型名 ParticleEffect2D 查询时返回的引擎对象类型。 */
  readonly ParticleEffect2D: Resources.ParticleEffect2D
  /** 以类型名 ParticleEmitter 查询时返回的引擎对象类型。 */
  readonly ParticleEmitter: SceneObjects.ParticleEmitter
  /** 以类型名 ParticleEmitter2D 查询时返回的引擎对象类型。 */
  readonly ParticleEmitter2D: SceneObjects.ParticleEmitter2D
  /** 以类型名 Pass 查询时返回的引擎对象类型。 */
  readonly Pass: Resources.Pass
  /** 以类型名 PhysicsWorld 查询时返回的引擎对象类型。 */
  readonly PhysicsWorld: SceneObjects.PhysicsWorld
  /** 以类型名 PhysicsWorld2D 查询时返回的引擎对象类型。 */
  readonly PhysicsWorld2D: SceneObjects.PhysicsWorld2D
  /** 以类型名 PlaneWaterSurface 查询时返回的引擎对象类型。 */
  readonly PlaneWaterSurface: SceneObjects.PlaneWaterSurface
  /** 以类型名 PrefabReference 查询时返回的引擎对象类型。 */
  readonly PrefabReference: SceneObjects.PrefabReference
  /** 以类型名 PrefabResource 查询时返回的引擎对象类型。 */
  readonly PrefabResource: Resources.PrefabResource
  /** 以类型名 ProceduralGeometry 查询时返回的引擎对象类型。 */
  readonly ProceduralGeometry: Rendering.ProceduralGeometry
  /** 以类型名 ProceduralSky 查询时返回的引擎对象类型。 */
  readonly ProceduralSky: SceneObjects.ProceduralSky
  /** 以类型名 ProgressBar 查询时返回的引擎对象类型。 */
  readonly ProgressBar: Widgets.ProgressBar
  /** 以类型名 RaycastVehicle 查询时返回的引擎对象类型。 */
  readonly RaycastVehicle: SceneObjects.RaycastVehicle
  /** 以类型名 RefCounted 查询时返回的引擎对象类型。 */
  readonly RefCounted: RefCounted
  /** 以类型名 Renderer2D 查询时返回的引擎对象类型。 */
  readonly Renderer2D: SceneObjects.Renderer2D
  /** 以类型名 Resource 查询时返回的引擎对象类型。 */
  readonly Resource: Resources.Resource
  /** 以类型名 ResourceWithMetadata 查询时返回的引擎对象类型。 */
  readonly ResourceWithMetadata: Resources.ResourceWithMetadata
  /** 以类型名 RibbonTrail 查询时返回的引擎对象类型。 */
  readonly RibbonTrail: SceneObjects.RibbonTrail
  /** 以类型名 RigidBody 查询时返回的引擎对象类型。 */
  readonly RigidBody: SceneObjects.RigidBody
  /** 以类型名 RigidBody2D 查询时返回的引擎对象类型。 */
  readonly RigidBody2D: SceneObjects.RigidBody2D
  /** 以类型名 RuntimeDebugger 查询时返回的引擎对象类型。 */
  readonly RuntimeDebugger: Services.RuntimeDebugger
  /** 以类型名 Scene 查询时返回的引擎对象类型。 */
  readonly Scene: SceneObjects.Scene
  /** 以类型名 ScrollBar 查询时返回的引擎对象类型。 */
  readonly ScrollBar: Widgets.ScrollBar
  /** 以类型名 ScrollView 查询时返回的引擎对象类型。 */
  readonly ScrollView: Widgets.ScrollView
  /** 以类型名 Serializable 查询时返回的引擎对象类型。 */
  readonly Serializable: Events.Serializable
  /** 以类型名 SkinTextureBuffer 查询时返回的引擎对象类型。 */
  readonly SkinTextureBuffer: SceneObjects.SkinTextureBuffer
  /** 以类型名 SkyAtmosphere 查询时返回的引擎对象类型。 */
  readonly SkyAtmosphere: SceneObjects.SkyAtmosphere
  /** 以类型名 SkyLightCapture 查询时返回的引擎对象类型。 */
  readonly SkyLightCapture: SceneObjects.SkyLightCapture
  /** 以类型名 Skybox 查询时返回的引擎对象类型。 */
  readonly Skybox: SceneObjects.Skybox
  /** 以类型名 Slider 查询时返回的引擎对象类型。 */
  readonly Slider: Widgets.Slider
  /** 以类型名 Sound 查询时返回的引擎对象类型。 */
  readonly Sound: Resources.Sound
  /** 以类型名 SoundListener 查询时返回的引擎对象类型。 */
  readonly SoundListener: SceneObjects.SoundListener
  /** 以类型名 SoundSource 查询时返回的引擎对象类型。 */
  readonly SoundSource: SceneObjects.SoundSource
  /** 以类型名 SoundSource3D 查询时返回的引擎对象类型。 */
  readonly SoundSource3D: SceneObjects.SoundSource3D
  /** 以类型名 SpineBone 查询时返回的引擎对象类型。 */
  readonly SpineBone: Rendering.SpineBone
  /** 以类型名 SpineInstance 查询时返回的引擎对象类型。 */
  readonly SpineInstance: Rendering.SpineInstance
  /** 以类型名 SpineSlot 查询时返回的引擎对象类型。 */
  readonly SpineSlot: Rendering.SpineSlot
  /** 以类型名 SplinePath 查询时返回的引擎对象类型。 */
  readonly SplinePath: SceneObjects.SplinePath
  /** 以类型名 Sprite 查询时返回的引擎对象类型。 */
  readonly Sprite: SceneObjects.Sprite
  /** 以类型名 Sprite2D 查询时返回的引擎对象类型。 */
  readonly Sprite2D: Resources.Sprite2D
  /** 以类型名 SpriteSheet2D 查询时返回的引擎对象类型。 */
  readonly SpriteSheet2D: Resources.SpriteSheet2D
  /** 以类型名 StaticModel 查询时返回的引擎对象类型。 */
  readonly StaticModel: SceneObjects.StaticModel
  /** 以类型名 StaticModelGroup 查询时返回的引擎对象类型。 */
  readonly StaticModelGroup: SceneObjects.StaticModelGroup
  /** 以类型名 StaticModelMerger 查询时返回的引擎对象类型。 */
  readonly StaticModelMerger: SceneObjects.StaticModelMerger
  /** 以类型名 StaticSprite2D 查询时返回的引擎对象类型。 */
  readonly StaticSprite2D: SceneObjects.StaticSprite2D
  /** 以类型名 StretchableSprite2D 查询时返回的引擎对象类型。 */
  readonly StretchableSprite2D: SceneObjects.StretchableSprite2D
  /** 以类型名 SurfaceShader 查询时返回的引擎对象类型。 */
  readonly SurfaceShader: Resources.SurfaceShader
  /** 以类型名 SvgElement 查询时返回的引擎对象类型。 */
  readonly SvgElement: Resources.SvgElement
  /** 以类型名 SvgInstance 查询时返回的引擎对象类型。 */
  readonly SvgInstance: Resources.SvgInstance
  /** 以类型名 SvgResource 查询时返回的引擎对象类型。 */
  readonly SvgResource: Resources.SvgResource
  /** 以类型名 Technique 查询时返回的引擎对象类型。 */
  readonly Technique: Resources.Technique
  /** 以类型名 Terrain 查询时返回的引擎对象类型。 */
  readonly Terrain: SceneObjects.Terrain
  /** 以类型名 TerrainPatch 查询时返回的引擎对象类型。 */
  readonly TerrainPatch: SceneObjects.TerrainPatch
  /** 以类型名 Text 查询时返回的引擎对象类型。 */
  readonly Text: SceneObjects.Text
  /** 以类型名 Text3D 查询时返回的引擎对象类型。 */
  readonly Text3D: SceneObjects.Text3D
  /** 以类型名 Texture 查询时返回的引擎对象类型。 */
  readonly Texture: Resources.Texture
  /** 以类型名 Texture2D 查询时返回的引擎对象类型。 */
  readonly Texture2D: Resources.Texture2D
  /** 以类型名 Texture2DArray 查询时返回的引擎对象类型。 */
  readonly Texture2DArray: Resources.Texture2DArray
  /** 以类型名 Texture3D 查询时返回的引擎对象类型。 */
  readonly Texture3D: Resources.Texture3D
  /** 以类型名 TextureCube 查询时返回的引擎对象类型。 */
  readonly TextureCube: Resources.TextureCube
  /** 以类型名 TileMap2D 查询时返回的引擎对象类型。 */
  readonly TileMap2D: SceneObjects.TileMap2D
  /** 以类型名 TileMapLayer2D 查询时返回的引擎对象类型。 */
  readonly TileMapLayer2D: SceneObjects.TileMapLayer2D
  /** 以类型名 Time 查询时返回的引擎对象类型。 */
  readonly Time: Services.Time
  /** 以类型名 TmxFile2D 查询时返回的引擎对象类型。 */
  readonly TmxFile2D: Resources.TmxFile2D
  /** 以类型名 ToolTip 查询时返回的引擎对象类型。 */
  readonly ToolTip: Widgets.ToolTip
  /** 以类型名 UI 查询时返回的引擎对象类型。 */
  readonly UI: Widgets.UI
  /** 以类型名 UIComponent 查询时返回的引擎对象类型。 */
  readonly UIComponent: SceneObjects.UIComponent
  /** 以类型名 UIElement 查询时返回的引擎对象类型。 */
  readonly UIElement: SceneObjects.UIElement
  /** 以类型名 UISelectable 查询时返回的引擎对象类型。 */
  readonly UISelectable: Widgets.UISelectable
  /** 以类型名 ValueAnimation 查询时返回的引擎对象类型。 */
  readonly ValueAnimation: Resources.ValueAnimation
  /** 以类型名 VertexBuffer 查询时返回的引擎对象类型。 */
  readonly VertexBuffer: Resources.VertexBuffer
  /** 以类型名 VideoPlayer 查询时返回的引擎对象类型。 */
  readonly VideoPlayer: Rendering.VideoPlayer
  /** 以类型名 VideoTexture 查询时返回的引擎对象类型。 */
  readonly VideoTexture: Resources.VideoTexture
  /** 以类型名 View3D 查询时返回的引擎对象类型。 */
  readonly View3D: Widgets.View3D
  /** 以类型名 VolumetricCloud 查询时返回的引擎对象类型。 */
  readonly VolumetricCloud: SceneObjects.VolumetricCloud
  /** 以类型名 VoxelAssembly 查询时返回的引擎对象类型。 */
  readonly VoxelAssembly: SceneObjects.VoxelAssembly
  /** 以类型名 VoxelCharacterController 查询时返回的引擎对象类型。 */
  readonly VoxelCharacterController: SceneObjects.VoxelCharacterController
  /** 以类型名 VoxelConstraint 查询时返回的引擎对象类型。 */
  readonly VoxelConstraint: SceneObjects.VoxelConstraint
  /** 以类型名 VoxelModel 查询时返回的引擎对象类型。 */
  readonly VoxelModel: Resources.VoxelModel
  /** 以类型名 VoxelPhysicsWorld 查询时返回的引擎对象类型。 */
  readonly VoxelPhysicsWorld: SceneObjects.VoxelPhysicsWorld
  /** 以类型名 VoxelRollingContact 查询时返回的引擎对象类型。 */
  readonly VoxelRollingContact: SceneObjects.VoxelRollingContact
  /** 以类型名 VoxelVehicle 查询时返回的引擎对象类型。 */
  readonly VoxelVehicle: SceneObjects.VoxelVehicle
  /** 以类型名 VoxelVolume 查询时返回的引擎对象类型。 */
  readonly VoxelVolume: SceneObjects.VoxelVolume
  /** 以类型名 WaterBody 查询时返回的引擎对象类型。 */
  readonly WaterBody: SceneObjects.WaterBody
  /** 以类型名 WaterSurface 查询时返回的引擎对象类型。 */
  readonly WaterSurface: SceneObjects.WaterSurface
  /** 以类型名 WaterViewState 查询时返回的引擎对象类型。 */
  readonly WaterViewState: Resources.WaterViewState
  /** 以类型名 WaterWorld 查询时返回的引擎对象类型。 */
  readonly WaterWorld: SceneObjects.WaterWorld
  /** 以类型名 Window 查询时返回的引擎对象类型。 */
  readonly Window: Widgets.Window
  /** 以类型名 WorldPartitionCell 查询时返回的引擎对象类型。 */
  readonly WorldPartitionCell: SceneObjects.WorldPartitionCell
  /** 以类型名 WorldPartitionComponent 查询时返回的引擎对象类型。 */
  readonly WorldPartitionComponent: SceneObjects.WorldPartitionComponent
  /** 以类型名 XMLFile 查询时返回的引擎对象类型。 */
  readonly XMLFile: Resources.XMLFile
  /** 以类型名 Zone 查询时返回的引擎对象类型。 */
  readonly Zone: SceneObjects.Zone
}

/**
 * 按指定的引擎类型名读取 Variant 中保存的对象指针。
 * @need implementation: impl-sdk-option-boundary
 * @need implementation: impl-sdk-return-contract
 */
export function GetVariantPointer<K extends keyof PointerTypes>(
  value: Resources.Variant,
  type: K,
): PointerTypes[K]
export function GetVariantPointer(value: Resources.Variant, type: keyof PointerTypes) {
  switch (type) {
    case 'AimOffset':
      return SceneObjects.AimOffsetInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AimOffset'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AimOffset', classes: ['AimOffset'] },
        ),
      )
    case 'Animatable':
      return AnimatableInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Animatable'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Animatable',
            classes: [
              'Animatable',
              'AimOffset',
              'AnimatedModel',
              'AnimatedSprite2D',
              'AnimationController',
              'AnimationStateMachine',
              'BillboardSet',
              'BorderImage',
              'Button',
              'Camera',
              'CascadeParticleSystemInstance',
              'CharacterComponent',
              'CheckBox',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
              'CollisionShape',
              'CollisionShape2D',
              'Component',
              'Constraint',
              'Constraint2D',
              'ConstraintDistance2D',
              'ConstraintFriction2D',
              'ConstraintGear2D',
              'ConstraintMotor2D',
              'ConstraintMouse2D',
              'ConstraintPrismatic2D',
              'ConstraintPulley2D',
              'ConstraintRevolute2D',
              'ConstraintRope2D',
              'ConstraintWeld2D',
              'ConstraintWheel2D',
              'CrowdAgent',
              'CrowdManager',
              'Cursor',
              'CustomGeometry',
              'DebugRenderer',
              'DecalSet',
              'DepthOfField',
              'Drawable',
              'Drawable2D',
              'DropDownList',
              'DynamicNavigationMesh',
              'GrassField',
              'IKConstraint',
              'IKEffector',
              'IKSolver',
              'KawaiiPhysics',
              'KinematicCharacterController',
              'Light',
              'LineEdit',
              'HierarchyContainer',
              'ListView',
              'LocalFogVolume',
              'LuaScriptInstance',
              'Menu',
              'NavArea',
              'Navigable',
              'NavigationMesh',
              'NetworkPriority',
              'Node',
              'Obstacle',
              'Octree',
              'OffMeshConnection',
              'Paintable',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'PhysicsWorld',
              'PhysicsWorld2D',
              'PrefabReference',
              'ProceduralSky',
              'ProgressBar',
              'RaycastVehicle',
              'Renderer2D',
              'RibbonTrail',
              'RigidBody',
              'RigidBody2D',
              'Scene',
              'ScrollBar',
              'ScrollView',
              'SkinTextureBuffer',
              'SkyAtmosphere',
              'SkyLightCapture',
              'Skybox',
              'Slider',
              'SoundListener',
              'SoundSource',
              'SoundSource3D',
              'SplinePath',
              'Sprite',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticModelMerger',
              'StaticSprite2D',
              'StretchableSprite2D',
              'Terrain',
              'TerrainPatch',
              'Text',
              'Text3D',
              'TileMap2D',
              'TileMapLayer2D',
              'ToolTip',
              'UIComponent',
              'UIElement',
              'UISelectable',
              'View3D',
              'VolumetricCloud',
              'VoxelAssembly',
              'VoxelCharacterController',
              'VoxelConstraint',
              'VoxelPhysicsWorld',
              'VoxelRollingContact',
              'VoxelVehicle',
              'VoxelVolume',
              'WaterSurface',
              'PlaneWaterSurface',
              'GerstnerWaterSurface',
              'FFTWaterSurface',
              'WaterBody',
              'WaterWorld',
              'Window',
              'WorldPartitionComponent',
              'WorldPartitionCell',
              'Zone',
              'LogicComponent',
            ],
          },
        ),
      )
    case 'AnimatedModel':
      return SceneObjects.AnimatedModelInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AnimatedModel'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AnimatedModel', classes: ['AnimatedModel'] },
        ),
      )
    case 'AnimatedSprite2D':
      return SceneObjects.AnimatedSprite2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AnimatedSprite2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AnimatedSprite2D', classes: ['AnimatedSprite2D'] },
        ),
      )
    case 'Animation':
      return Resources.AnimationInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Animation'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Animation', classes: ['Animation'] },
        ),
      )
    case 'AnimationController':
      return SceneObjects.AnimationControllerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AnimationController'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AnimationController', classes: ['AnimationController'] },
        ),
      )
    case 'AnimationSet2D':
      return Resources.AnimationSet2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AnimationSet2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AnimationSet2D', classes: ['AnimationSet2D'] },
        ),
      )
    case 'AnimationStateMachine':
      return SceneObjects.AnimationStateMachineInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AnimationStateMachine'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AnimationStateMachine', classes: ['AnimationStateMachine'] },
        ),
      )
    case 'Audio':
      return Resources.AudioInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Audio'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Audio', classes: ['Audio'] },
        ),
      )
    case 'AudioBiquadEffect':
      return Resources.AudioBiquadEffectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AudioBiquadEffect'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AudioBiquadEffect', classes: ['AudioBiquadEffect'] },
        ),
      )
    case 'AudioBuffer':
      return Resources.AudioBufferInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AudioBuffer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AudioBuffer', classes: ['AudioBuffer'] },
        ),
      )
    case 'AudioCompressorEffect':
      return Resources.AudioCompressorEffectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AudioCompressorEffect'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AudioCompressorEffect', classes: ['AudioCompressorEffect'] },
        ),
      )
    case 'AudioEffect':
      return Resources.AudioEffectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AudioEffect'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'AudioEffect',
            classes: [
              'AudioEffect',
              'AudioGainEffect',
              'AudioBiquadEffect',
              'AudioCompressorEffect',
              'AudioSoftClipEffect',
              'AudioReverbEffect',
            ],
          },
        ),
      )
    case 'AudioGainEffect':
      return Resources.AudioGainEffectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AudioGainEffect'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AudioGainEffect', classes: ['AudioGainEffect'] },
        ),
      )
    case 'AudioReverbEffect':
      return Resources.AudioReverbEffectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AudioReverbEffect'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AudioReverbEffect', classes: ['AudioReverbEffect'] },
        ),
      )
    case 'AudioSoftClipEffect':
      return Resources.AudioSoftClipEffectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('AudioSoftClipEffect'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'AudioSoftClipEffect', classes: ['AudioSoftClipEffect'] },
        ),
      )
    case 'BillboardSet':
      return SceneObjects.BillboardSetInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('BillboardSet'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'BillboardSet', classes: ['BillboardSet', 'ParticleEmitter'] },
        ),
      )
    case 'BlendSpace1D':
      return Resources.BlendSpace1DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('BlendSpace1D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'BlendSpace1D', classes: ['BlendSpace1D'] },
        ),
      )
    case 'BlendSpace2D':
      return Resources.BlendSpace2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('BlendSpace2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'BlendSpace2D', classes: ['BlendSpace2D'] },
        ),
      )
    case 'BlendSpaceBase':
      return Resources.BlendSpaceBaseInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('BlendSpaceBase'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'BlendSpaceBase', classes: ['BlendSpaceBase', 'BlendSpace1D', 'BlendSpace2D'] },
        ),
      )
    case 'BlendSpaceResource':
      return Resources.BlendSpaceResourceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('BlendSpaceResource'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'BlendSpaceResource', classes: ['BlendSpaceResource'] },
        ),
      )
    case 'BorderImage':
      return Widgets.BorderImageInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('BorderImage'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'BorderImage',
            classes: [
              'BorderImage',
              'Button',
              'CheckBox',
              'Cursor',
              'DropDownList',
              'LineEdit',
              'Menu',
              'ProgressBar',
              'ScrollBar',
              'Slider',
              'View3D',
              'Window',
            ],
          },
        ),
      )
    case 'Button':
      return Widgets.ButtonInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Button'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Button', classes: ['Button', 'DropDownList', 'Menu'] },
        ),
      )
    case 'CPUTexture':
      return Resources.CPUTextureInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CPUTexture'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CPUTexture', classes: ['CPUTexture'] },
        ),
      )
    case 'Camera':
      return SceneObjects.CameraInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Camera'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Camera', classes: ['Camera'] },
        ),
      )
    case 'CascadeParticleSystem':
      return Resources.CascadeParticleSystemResource.wrap(
        checkSdkReturn(
          value.native.GetPtr('CascadeParticleSystem'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CascadeParticleSystem', classes: ['CascadeParticleSystem'] },
        ),
      )
    case 'CascadeParticleSystemInstance':
      return SceneObjects.CascadeParticleSystemInstanceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CascadeParticleSystemInstance'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CascadeParticleSystemInstance', classes: ['CascadeParticleSystemInstance'] },
        ),
      )
    case 'CharacterComponent':
      return SceneObjects.CharacterComponentInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CharacterComponent'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CharacterComponent', classes: ['CharacterComponent'] },
        ),
      )
    case 'CheckBox':
      return Widgets.CheckBoxInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CheckBox'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CheckBox', classes: ['CheckBox'] },
        ),
      )
    case 'CollisionBox2D':
      return SceneObjects.CollisionBox2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CollisionBox2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CollisionBox2D', classes: ['CollisionBox2D'] },
        ),
      )
    case 'CollisionChain2D':
      return SceneObjects.CollisionChain2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CollisionChain2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CollisionChain2D', classes: ['CollisionChain2D'] },
        ),
      )
    case 'CollisionCircle2D':
      return SceneObjects.CollisionCircle2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CollisionCircle2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CollisionCircle2D', classes: ['CollisionCircle2D'] },
        ),
      )
    case 'CollisionEdge2D':
      return SceneObjects.CollisionEdge2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CollisionEdge2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CollisionEdge2D', classes: ['CollisionEdge2D'] },
        ),
      )
    case 'CollisionPolygon2D':
      return SceneObjects.CollisionPolygon2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CollisionPolygon2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CollisionPolygon2D', classes: ['CollisionPolygon2D'] },
        ),
      )
    case 'CollisionShape':
      return SceneObjects.CollisionShapeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CollisionShape'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CollisionShape', classes: ['CollisionShape'] },
        ),
      )
    case 'CollisionShape2D':
      return SceneObjects.CollisionShape2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CollisionShape2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'CollisionShape2D',
            classes: [
              'CollisionShape2D',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
            ],
          },
        ),
      )
    case 'ColorLUT':
      return Resources.ColorLUTInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ColorLUT'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ColorLUT', classes: ['ColorLUT'] },
        ),
      )
    case 'Component':
      return SceneObjects.ComponentInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Component'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Component',
            classes: [
              'Component',
              'AimOffset',
              'AnimatedModel',
              'AnimatedSprite2D',
              'AnimationController',
              'AnimationStateMachine',
              'BillboardSet',
              'Camera',
              'CascadeParticleSystemInstance',
              'CharacterComponent',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
              'CollisionShape',
              'CollisionShape2D',
              'Constraint',
              'Constraint2D',
              'ConstraintDistance2D',
              'ConstraintFriction2D',
              'ConstraintGear2D',
              'ConstraintMotor2D',
              'ConstraintMouse2D',
              'ConstraintPrismatic2D',
              'ConstraintPulley2D',
              'ConstraintRevolute2D',
              'ConstraintRope2D',
              'ConstraintWeld2D',
              'ConstraintWheel2D',
              'CrowdAgent',
              'CrowdManager',
              'CustomGeometry',
              'DebugRenderer',
              'DecalSet',
              'DepthOfField',
              'Drawable',
              'Drawable2D',
              'DynamicNavigationMesh',
              'GrassField',
              'IKConstraint',
              'IKEffector',
              'IKSolver',
              'KawaiiPhysics',
              'KinematicCharacterController',
              'Light',
              'LocalFogVolume',
              'LuaScriptInstance',
              'NavArea',
              'Navigable',
              'NavigationMesh',
              'NetworkPriority',
              'Obstacle',
              'Octree',
              'OffMeshConnection',
              'Paintable',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'PhysicsWorld',
              'PhysicsWorld2D',
              'PrefabReference',
              'ProceduralSky',
              'RaycastVehicle',
              'Renderer2D',
              'RibbonTrail',
              'RigidBody',
              'RigidBody2D',
              'SkinTextureBuffer',
              'SkyAtmosphere',
              'SkyLightCapture',
              'Skybox',
              'SoundListener',
              'SoundSource',
              'SoundSource3D',
              'SplinePath',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticModelMerger',
              'StaticSprite2D',
              'StretchableSprite2D',
              'Terrain',
              'TerrainPatch',
              'Text3D',
              'TileMap2D',
              'TileMapLayer2D',
              'UIComponent',
              'VolumetricCloud',
              'VoxelAssembly',
              'VoxelCharacterController',
              'VoxelConstraint',
              'VoxelPhysicsWorld',
              'VoxelRollingContact',
              'VoxelVehicle',
              'VoxelVolume',
              'WaterSurface',
              'PlaneWaterSurface',
              'GerstnerWaterSurface',
              'FFTWaterSurface',
              'WaterBody',
              'WaterWorld',
              'WorldPartitionComponent',
              'WorldPartitionCell',
              'Zone',
              'LogicComponent',
            ],
          },
        ),
      )
    case 'ComputeBuffer':
      return Rendering.ComputeBufferInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ComputeBuffer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ComputeBuffer', classes: ['ComputeBuffer'] },
        ),
      )
    case 'ComputeDispatch':
      return Rendering.ComputeDispatchInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ComputeDispatch'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ComputeDispatch', classes: ['ComputeDispatch'] },
        ),
      )
    case 'ComputeReadback':
      return Rendering.ComputeReadbackInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ComputeReadback'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ComputeReadback', classes: ['ComputeReadback'] },
        ),
      )
    case 'Connection':
      return Services.ConnectionInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Connection'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Connection', classes: ['Connection'] },
        ),
      )
    case 'Console':
      return Services.ConsoleInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Console'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Console', classes: ['Console'] },
        ),
      )
    case 'Constraint':
      return SceneObjects.ConstraintInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Constraint'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Constraint', classes: ['Constraint'] },
        ),
      )
    case 'Constraint2D':
      return SceneObjects.Constraint2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Constraint2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Constraint2D',
            classes: [
              'Constraint2D',
              'ConstraintDistance2D',
              'ConstraintFriction2D',
              'ConstraintGear2D',
              'ConstraintMotor2D',
              'ConstraintMouse2D',
              'ConstraintPrismatic2D',
              'ConstraintPulley2D',
              'ConstraintRevolute2D',
              'ConstraintRope2D',
              'ConstraintWeld2D',
              'ConstraintWheel2D',
            ],
          },
        ),
      )
    case 'ConstraintDistance2D':
      return SceneObjects.ConstraintDistance2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintDistance2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintDistance2D', classes: ['ConstraintDistance2D'] },
        ),
      )
    case 'ConstraintFriction2D':
      return SceneObjects.ConstraintFriction2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintFriction2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintFriction2D', classes: ['ConstraintFriction2D'] },
        ),
      )
    case 'ConstraintGear2D':
      return SceneObjects.ConstraintGear2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintGear2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintGear2D', classes: ['ConstraintGear2D'] },
        ),
      )
    case 'ConstraintMotor2D':
      return SceneObjects.ConstraintMotor2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintMotor2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintMotor2D', classes: ['ConstraintMotor2D'] },
        ),
      )
    case 'ConstraintMouse2D':
      return SceneObjects.ConstraintMouse2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintMouse2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintMouse2D', classes: ['ConstraintMouse2D'] },
        ),
      )
    case 'ConstraintPrismatic2D':
      return SceneObjects.ConstraintPrismatic2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintPrismatic2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintPrismatic2D', classes: ['ConstraintPrismatic2D'] },
        ),
      )
    case 'ConstraintPulley2D':
      return SceneObjects.ConstraintPulley2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintPulley2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintPulley2D', classes: ['ConstraintPulley2D'] },
        ),
      )
    case 'ConstraintRevolute2D':
      return SceneObjects.ConstraintRevolute2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintRevolute2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintRevolute2D', classes: ['ConstraintRevolute2D'] },
        ),
      )
    case 'ConstraintRope2D':
      return SceneObjects.ConstraintRope2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintRope2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintRope2D', classes: ['ConstraintRope2D'] },
        ),
      )
    case 'ConstraintWeld2D':
      return SceneObjects.ConstraintWeld2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintWeld2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintWeld2D', classes: ['ConstraintWeld2D'] },
        ),
      )
    case 'ConstraintWheel2D':
      return SceneObjects.ConstraintWheel2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ConstraintWheel2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ConstraintWheel2D', classes: ['ConstraintWheel2D'] },
        ),
      )
    case 'CrowdAgent':
      return SceneObjects.CrowdAgentInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CrowdAgent'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CrowdAgent', classes: ['CrowdAgent'] },
        ),
      )
    case 'CrowdManager':
      return SceneObjects.CrowdManagerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CrowdManager'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CrowdManager', classes: ['CrowdManager'] },
        ),
      )
    case 'Cursor':
      return Widgets.CursorInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Cursor'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Cursor', classes: ['Cursor'] },
        ),
      )
    case 'CustomGeometry':
      return SceneObjects.CustomGeometryInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('CustomGeometry'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'CustomGeometry', classes: ['CustomGeometry'] },
        ),
      )
    case 'Database':
      return Services.DatabaseInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Database'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Database', classes: ['Database'] },
        ),
      )
    case 'DbConnection':
      return Services.DbConnectionInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DbConnection'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DbConnection', classes: ['DbConnection'] },
        ),
      )
    case 'DebugHud':
      return Services.DebugHudInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DebugHud'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DebugHud', classes: ['DebugHud'] },
        ),
      )
    case 'DebugRenderer':
      return SceneObjects.DebugRendererInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DebugRenderer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DebugRenderer', classes: ['DebugRenderer'] },
        ),
      )
    case 'DecalSet':
      return SceneObjects.DecalSetInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DecalSet'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DecalSet', classes: ['DecalSet'] },
        ),
      )
    case 'DepthOfField':
      return SceneObjects.DepthOfFieldInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DepthOfField'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DepthOfField', classes: ['DepthOfField'] },
        ),
      )
    case 'DownloadManager':
      return Services.DownloadManagerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DownloadManager'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DownloadManager', classes: ['DownloadManager'] },
        ),
      )
    case 'DownloadTask':
      return Services.DownloadTaskInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DownloadTask'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DownloadTask', classes: ['DownloadTask'] },
        ),
      )
    case 'Drawable':
      return SceneObjects.DrawableInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Drawable'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Drawable',
            classes: [
              'Drawable',
              'AnimatedModel',
              'AnimatedSprite2D',
              'BillboardSet',
              'CustomGeometry',
              'DecalSet',
              'Drawable2D',
              'GrassField',
              'Light',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'Renderer2D',
              'RibbonTrail',
              'Skybox',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticSprite2D',
              'StretchableSprite2D',
              'TerrainPatch',
              'Text3D',
              'Zone',
            ],
          },
        ),
      )
    case 'Drawable2D':
      return SceneObjects.Drawable2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Drawable2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Drawable2D',
            classes: [
              'Drawable2D',
              'AnimatedSprite2D',
              'ParticleEmitter2D',
              'StaticSprite2D',
              'StretchableSprite2D',
            ],
          },
        ),
      )
    case 'DropDownList':
      return Widgets.DropDownListInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DropDownList'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DropDownList', classes: ['DropDownList'] },
        ),
      )
    case 'DynamicNavigationMesh':
      return SceneObjects.DynamicNavigationMeshInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('DynamicNavigationMesh'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'DynamicNavigationMesh', classes: ['DynamicNavigationMesh'] },
        ),
      )
    case 'Engine':
      return Services.EngineInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Engine'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Engine', classes: ['Engine'] },
        ),
      )
    case 'FFTWaterSurface':
      return SceneObjects.FFTWaterSurfaceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('FFTWaterSurface'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'FFTWaterSurface', classes: ['FFTWaterSurface'] },
        ),
      )
    case 'File':
      return Resources.FileInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('File'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'File', classes: ['File'] },
        ),
      )
    case 'FileSelector':
      return Services.FileSelectorInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('FileSelector'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'FileSelector', classes: ['FileSelector'] },
        ),
      )
    case 'FileSystem':
      return Resources.FileSystemInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('FileSystem'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'FileSystem', classes: ['FileSystem'] },
        ),
      )
    case 'Font':
      return Resources.FontInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Font'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Font', classes: ['Font'] },
        ),
      )
    case 'FontManager':
      return Services.FontManagerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('FontManager'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'FontManager', classes: ['FontManager'] },
        ),
      )
    case 'Geometry':
      return Resources.GeometryInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Geometry'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Geometry', classes: ['Geometry'] },
        ),
      )
    case 'GerstnerWaterSurface':
      return SceneObjects.GerstnerWaterSurfaceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('GerstnerWaterSurface'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'GerstnerWaterSurface', classes: ['GerstnerWaterSurface'] },
        ),
      )
    case 'Graphics':
      return Services.GraphicsInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Graphics'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Graphics', classes: ['Graphics'] },
        ),
      )
    case 'GrassField':
      return SceneObjects.GrassFieldInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('GrassField'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'GrassField', classes: ['GrassField'] },
        ),
      )
    case 'HierarchyContainer':
      return Widgets.HierarchyContainerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('HierarchyContainer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'HierarchyContainer', classes: ['HierarchyContainer'] },
        ),
      )
    case 'HttpClient':
      return Services.HttpClientInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('HttpClient'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'HttpClient', classes: ['HttpClient'] },
        ),
      )
    case 'HttpManager':
      return Services.HttpManagerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('HttpManager'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'HttpManager', classes: ['HttpManager'] },
        ),
      )
    case 'HttpRequest':
      return Services.HttpRequestInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('HttpRequest'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'HttpRequest', classes: ['HttpRequest'] },
        ),
      )
    case 'IKConstraint':
      return SceneObjects.IKConstraintInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('IKConstraint'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'IKConstraint', classes: ['IKConstraint'] },
        ),
      )
    case 'IKEffector':
      return SceneObjects.IKEffectorInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('IKEffector'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'IKEffector', classes: ['IKEffector'] },
        ),
      )
    case 'IKSolver':
      return SceneObjects.IKSolverInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('IKSolver'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'IKSolver', classes: ['IKSolver'] },
        ),
      )
    case 'Image':
      return Resources.ImageInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Image'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Image', classes: ['Image'] },
        ),
      )
    case 'IndexBuffer':
      return Resources.IndexBufferInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('IndexBuffer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'IndexBuffer', classes: ['IndexBuffer'] },
        ),
      )
    case 'Input':
      return Services.InputInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Input'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Input', classes: ['Input'] },
        ),
      )
    case 'JSONFile':
      return Resources.JSONFileInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('JSONFile'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'JSONFile', classes: ['JSONFile'] },
        ),
      )
    case 'KawaiiPhysics':
      return SceneObjects.KawaiiPhysicsInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('KawaiiPhysics'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'KawaiiPhysics', classes: ['KawaiiPhysics'] },
        ),
      )
    case 'KinematicCharacterController':
      return SceneObjects.KinematicCharacterControllerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('KinematicCharacterController'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'KinematicCharacterController', classes: ['KinematicCharacterController'] },
        ),
      )
    case 'Light':
      return SceneObjects.LightInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Light'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Light', classes: ['Light'] },
        ),
      )
    case 'LineEdit':
      return Widgets.LineEditInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('LineEdit'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'LineEdit', classes: ['LineEdit'] },
        ),
      )
    case 'ListView':
      return Widgets.ListViewInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ListView'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ListView', classes: ['ListView'] },
        ),
      )
    case 'LocalFogVolume':
      return SceneObjects.LocalFogVolumeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('LocalFogVolume'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'LocalFogVolume', classes: ['LocalFogVolume'] },
        ),
      )
    case 'Localization':
      return Services.LocalizationInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Localization'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Localization', classes: ['Localization'] },
        ),
      )
    case 'Log':
      return Services.LogInstance.wrap(
        checkSdkReturn(value.native.GetPtr('Log'), 'Variant:GetPtr .emmylua/Variant.d.lua:129 #1', {
          kind: 'Log',
          classes: ['Log'],
        }),
      )
    case 'LogicComponent':
      return SceneObjects.LogicComponentInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('LogicComponent'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'LogicComponent', classes: ['LogicComponent', 'RaycastVehicle'] },
        ),
      )
    case 'LuaScriptInstance':
      return SceneObjects.LuaScriptInstanceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('LuaScriptInstance'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'LuaScriptInstance', classes: ['LuaScriptInstance'] },
        ),
      )
    case 'Material':
      return Resources.MaterialInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Material'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Material', classes: ['Material'] },
        ),
      )
    case 'Menu':
      return Widgets.MenuInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Menu'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Menu', classes: ['Menu', 'DropDownList'] },
        ),
      )
    case 'MergedStaticModel':
      return SceneObjects.MergedStaticModelInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('MergedStaticModel'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'MergedStaticModel', classes: ['MergedStaticModel'] },
        ),
      )
    case 'MessageBox':
      return Widgets.MessageBoxInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('MessageBox'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'MessageBox', classes: ['MessageBox'] },
        ),
      )
    case 'Model':
      return Resources.ModelInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Model'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Model', classes: ['Model'] },
        ),
      )
    case 'NamedPipe':
      return Services.NamedPipeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('NamedPipe'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'NamedPipe', classes: ['NamedPipe'] },
        ),
      )
    case 'NavArea':
      return SceneObjects.NavAreaInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('NavArea'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'NavArea', classes: ['NavArea'] },
        ),
      )
    case 'Navigable':
      return SceneObjects.NavigableInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Navigable'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Navigable', classes: ['Navigable'] },
        ),
      )
    case 'NavigationMesh':
      return SceneObjects.NavigationMeshInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('NavigationMesh'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'NavigationMesh', classes: ['NavigationMesh', 'DynamicNavigationMesh'] },
        ),
      )
    case 'NetworkPriority':
      return SceneObjects.NetworkPriorityInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('NetworkPriority'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'NetworkPriority', classes: ['NetworkPriority'] },
        ),
      )
    case 'Node':
      return SceneObjects.NodeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Node'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Node', classes: ['Node', 'Scene'] },
        ),
      )
    case 'Object':
      return EngineObjectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Object'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Object',
            classes: [
              'Object',
              'AimOffset',
              'Animatable',
              'AnimatedModel',
              'AnimatedSprite2D',
              'Animation',
              'AnimationController',
              'AnimationSet2D',
              'AnimationStateMachine',
              'Audio',
              'BillboardSet',
              'BlendSpaceBase',
              'BlendSpaceResource',
              'BlendSpace1D',
              'BlendSpace2D',
              'BorderImage',
              'Button',
              'CPUTexture',
              'Camera',
              'CascadeParticleSystem',
              'CascadeParticleSystemInstance',
              'CharacterComponent',
              'CheckBox',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
              'CollisionShape',
              'CollisionShape2D',
              'ColorLUT',
              'Component',
              'ComputeReadback',
              'ComputeBuffer',
              'ComputeDispatch',
              'Connection',
              'Console',
              'Constraint',
              'Constraint2D',
              'ConstraintDistance2D',
              'ConstraintFriction2D',
              'ConstraintGear2D',
              'ConstraintMotor2D',
              'ConstraintMouse2D',
              'ConstraintPrismatic2D',
              'ConstraintPulley2D',
              'ConstraintRevolute2D',
              'ConstraintRope2D',
              'ConstraintWeld2D',
              'ConstraintWheel2D',
              'CrowdAgent',
              'CrowdManager',
              'Cursor',
              'CustomGeometry',
              'Database',
              'DbConnection',
              'DebugHud',
              'DebugRenderer',
              'DecalSet',
              'DepthOfField',
              'DownloadManager',
              'Drawable',
              'Drawable2D',
              'DropDownList',
              'DynamicNavigationMesh',
              'Engine',
              'File',
              'FileSelector',
              'FileSystem',
              'Font',
              'FontManager',
              'Geometry',
              'Graphics',
              'GrassField',
              'HttpManager',
              'IKConstraint',
              'IKEffector',
              'IKSolver',
              'Image',
              'IndexBuffer',
              'Input',
              'JSONFile',
              'KawaiiPhysics',
              'KinematicCharacterController',
              'Light',
              'LineEdit',
              'HierarchyContainer',
              'ListView',
              'LocalFogVolume',
              'Localization',
              'Log',
              'LuaScriptInstance',
              'SurfaceShader',
              'Material',
              'Menu',
              'MessageBox',
              'Model',
              'NamedPipe',
              'NVGContextWrapper',
              'NavArea',
              'Navigable',
              'NavigationMesh',
              'NetworkPriority',
              'Node',
              'ObjectAnimation',
              'Obstacle',
              'Octree',
              'OffMeshConnection',
              'PackageFile',
              'Paintable',
              'ParameterContext',
              'ParticleEffect',
              'ParticleEffect2D',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'PhysicsWorld',
              'PhysicsWorld2D',
              'PrefabReference',
              'PrefabResource',
              'ProceduralSky',
              'ProgressBar',
              'RaycastVehicle',
              'Renderer2D',
              'Resource',
              'ResourceWithMetadata',
              'RibbonTrail',
              'RigidBody',
              'RigidBody2D',
              'RuntimeDebugger',
              'Scene',
              'ScrollBar',
              'ScrollView',
              'Serializable',
              'SkinTextureBuffer',
              'SkyAtmosphere',
              'SkyLightCapture',
              'Skybox',
              'Slider',
              'Sound',
              'SoundListener',
              'SoundSource',
              'SoundSource3D',
              'SpineInstance',
              'SplinePath',
              'Sprite',
              'Sprite2D',
              'SpriteSheet2D',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticModelMerger',
              'StaticSprite2D',
              'StretchableSprite2D',
              'SvgResource',
              'SvgInstance',
              'Technique',
              'Terrain',
              'TerrainPatch',
              'Text',
              'Text3D',
              'Texture',
              'Texture2D',
              'Texture2DArray',
              'Texture3D',
              'TextureCube',
              'TileMap2D',
              'TileMapLayer2D',
              'Time',
              'TmxFile2D',
              'ToolTip',
              'UI',
              'UIComponent',
              'UIElement',
              'UISelectable',
              'ValueAnimation',
              'VertexBuffer',
              'VideoTexture',
              'VideoPlayer',
              'View3D',
              'VolumetricCloud',
              'VoxelAssembly',
              'VoxelCharacterController',
              'VoxelConstraint',
              'VoxelModel',
              'VoxelPhysicsWorld',
              'VoxelRollingContact',
              'VoxelVehicle',
              'VoxelVolume',
              'WaterSurface',
              'PlaneWaterSurface',
              'GerstnerWaterSurface',
              'FFTWaterSurface',
              'WaterBody',
              'WaterWorld',
              'WaterViewState',
              'Window',
              'WorldPartitionComponent',
              'WorldPartitionCell',
              'XMLFile',
              'Zone',
              'LogicComponent',
              'LuaFile',
            ],
          },
        ),
      )
    case 'ObjectAnimation':
      return Resources.ObjectAnimationInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ObjectAnimation'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ObjectAnimation', classes: ['ObjectAnimation'] },
        ),
      )
    case 'Obstacle':
      return SceneObjects.ObstacleInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Obstacle'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Obstacle', classes: ['Obstacle'] },
        ),
      )
    case 'Octree':
      return SceneObjects.OctreeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Octree'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Octree', classes: ['Octree'] },
        ),
      )
    case 'OffMeshConnection':
      return SceneObjects.OffMeshConnectionInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('OffMeshConnection'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'OffMeshConnection', classes: ['OffMeshConnection'] },
        ),
      )
    case 'PackageFile':
      return Resources.PackageFileInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('PackageFile'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'PackageFile', classes: ['PackageFile'] },
        ),
      )
    case 'Paintable':
      return SceneObjects.PaintableInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Paintable'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Paintable', classes: ['Paintable'] },
        ),
      )
    case 'ParameterContext':
      return ParameterContextInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ParameterContext'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ParameterContext', classes: ['ParameterContext'] },
        ),
      )
    case 'ParticleEffect':
      return Resources.ParticleEffectInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ParticleEffect'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ParticleEffect', classes: ['ParticleEffect'] },
        ),
      )
    case 'ParticleEffect2D':
      return Resources.ParticleEffect2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ParticleEffect2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ParticleEffect2D', classes: ['ParticleEffect2D'] },
        ),
      )
    case 'ParticleEmitter':
      return SceneObjects.ParticleEmitterInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ParticleEmitter'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ParticleEmitter', classes: ['ParticleEmitter'] },
        ),
      )
    case 'ParticleEmitter2D':
      return SceneObjects.ParticleEmitter2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ParticleEmitter2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ParticleEmitter2D', classes: ['ParticleEmitter2D'] },
        ),
      )
    case 'Pass':
      return Resources.PassInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Pass'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Pass', classes: ['Pass'] },
        ),
      )
    case 'PhysicsWorld':
      return SceneObjects.PhysicsWorldInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('PhysicsWorld'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'PhysicsWorld', classes: ['PhysicsWorld'] },
        ),
      )
    case 'PhysicsWorld2D':
      return SceneObjects.PhysicsWorld2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('PhysicsWorld2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'PhysicsWorld2D', classes: ['PhysicsWorld2D'] },
        ),
      )
    case 'PlaneWaterSurface':
      return SceneObjects.PlaneWaterSurfaceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('PlaneWaterSurface'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'PlaneWaterSurface', classes: ['PlaneWaterSurface'] },
        ),
      )
    case 'PrefabReference':
      return SceneObjects.PrefabReferenceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('PrefabReference'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'PrefabReference', classes: ['PrefabReference'] },
        ),
      )
    case 'PrefabResource':
      return Resources.PrefabResourceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('PrefabResource'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'PrefabResource', classes: ['PrefabResource'] },
        ),
      )
    case 'ProceduralGeometry':
      return Rendering.ProceduralGeometryInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ProceduralGeometry'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ProceduralGeometry', classes: ['ProceduralGeometry'] },
        ),
      )
    case 'ProceduralSky':
      return SceneObjects.ProceduralSkyInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ProceduralSky'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ProceduralSky', classes: ['ProceduralSky'] },
        ),
      )
    case 'ProgressBar':
      return Widgets.ProgressBarInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ProgressBar'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ProgressBar', classes: ['ProgressBar'] },
        ),
      )
    case 'RaycastVehicle':
      return SceneObjects.RaycastVehicleInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('RaycastVehicle'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'RaycastVehicle', classes: ['RaycastVehicle'] },
        ),
      )
    case 'RefCounted':
      return RefCountedInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('RefCounted'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'RefCounted',
            classes: [
              'RefCounted',
              'AimOffset',
              'Animatable',
              'AnimatedModel',
              'AnimatedSprite2D',
              'Animation',
              'AnimationController',
              'AnimationSet2D',
              'AnimationStateMachine',
              'Audio',
              'AudioBuffer',
              'AudioEffect',
              'AudioGainEffect',
              'AudioBiquadEffect',
              'AudioCompressorEffect',
              'AudioSoftClipEffect',
              'AudioReverbEffect',
              'BillboardSet',
              'BlendSpaceBase',
              'BlendSpaceResource',
              'BlendSpace1D',
              'BlendSpace2D',
              'BorderImage',
              'Button',
              'CPUTexture',
              'Camera',
              'CascadeParticleSystem',
              'CascadeParticleSystemInstance',
              'CharacterComponent',
              'CheckBox',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
              'CollisionShape',
              'CollisionShape2D',
              'ColorLUT',
              'Component',
              'ComputeReadback',
              'ComputeBuffer',
              'ComputeDispatch',
              'Connection',
              'Console',
              'Constraint',
              'Constraint2D',
              'ConstraintDistance2D',
              'ConstraintFriction2D',
              'ConstraintGear2D',
              'ConstraintMotor2D',
              'ConstraintMouse2D',
              'ConstraintPrismatic2D',
              'ConstraintPulley2D',
              'ConstraintRevolute2D',
              'ConstraintRope2D',
              'ConstraintWeld2D',
              'ConstraintWheel2D',
              'CrowdAgent',
              'CrowdManager',
              'Cursor',
              'CustomGeometry',
              'Database',
              'DbConnection',
              'DebugHud',
              'DebugRenderer',
              'DecalSet',
              'DepthOfField',
              'DownloadTask',
              'DownloadManager',
              'Drawable',
              'Drawable2D',
              'DropDownList',
              'DynamicNavigationMesh',
              'Engine',
              'File',
              'FileSelector',
              'FileSystem',
              'Font',
              'FontManager',
              'Geometry',
              'Graphics',
              'GrassField',
              'HttpClient',
              'HttpManager',
              'HttpRequest',
              'IKConstraint',
              'IKEffector',
              'IKSolver',
              'Image',
              'IndexBuffer',
              'Input',
              'JSONFile',
              'KawaiiPhysics',
              'KinematicCharacterController',
              'Light',
              'LineEdit',
              'HierarchyContainer',
              'ListView',
              'LocalFogVolume',
              'Localization',
              'Log',
              'LuaScriptInstance',
              'SurfaceShader',
              'Material',
              'Menu',
              'MessageBox',
              'Model',
              'NamedPipe',
              'NVGContextWrapper',
              'NavArea',
              'Navigable',
              'NavigationMesh',
              'NetworkPriority',
              'Node',
              'Object',
              'ObjectAnimation',
              'Obstacle',
              'Octree',
              'OffMeshConnection',
              'PackageFile',
              'Paintable',
              'ParameterContext',
              'ParticleEffect',
              'ParticleEffect2D',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'PhysicsWorld',
              'PhysicsWorld2D',
              'PrefabReference',
              'PrefabResource',
              'ProceduralGeometry',
              'ProceduralSky',
              'ProgressBar',
              'RaycastVehicle',
              'Renderer2D',
              'Resource',
              'ResourceWithMetadata',
              'RibbonTrail',
              'RigidBody',
              'RigidBody2D',
              'RuntimeDebugger',
              'Scene',
              'ScrollBar',
              'ScrollView',
              'Serializable',
              'SkinTextureBuffer',
              'SkyAtmosphere',
              'SkyLightCapture',
              'Skybox',
              'Slider',
              'Sound',
              'SoundListener',
              'SoundSource',
              'SoundSource3D',
              'SpineBone',
              'SpineSlot',
              'SpineInstance',
              'SplinePath',
              'Sprite',
              'Sprite2D',
              'SpriteSheet2D',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticModelMerger',
              'StaticSprite2D',
              'StretchableSprite2D',
              'SvgResource',
              'SvgElement',
              'SvgInstance',
              'Pass',
              'Technique',
              'Terrain',
              'TerrainPatch',
              'Text',
              'Text3D',
              'Texture',
              'Texture2D',
              'Texture2DArray',
              'Texture3D',
              'TextureCube',
              'TileMap2D',
              'TileMapLayer2D',
              'Time',
              'TmxFile2D',
              'ToolTip',
              'UI',
              'UIComponent',
              'UIElement',
              'UISelectable',
              'ValueAnimation',
              'VertexBuffer',
              'VideoTexture',
              'VideoPlayer',
              'View3D',
              'VolumetricCloud',
              'VoxelAssembly',
              'VoxelCharacterController',
              'VoxelConstraint',
              'VoxelModel',
              'VoxelPhysicsWorld',
              'VoxelRollingContact',
              'VoxelVehicle',
              'VoxelVolume',
              'WaterSurface',
              'PlaneWaterSurface',
              'GerstnerWaterSurface',
              'FFTWaterSurface',
              'WaterBody',
              'WaterWorld',
              'WaterViewState',
              'Window',
              'WorldPartitionComponent',
              'WorldPartitionCell',
              'XMLFile',
              'Zone',
              'LogicComponent',
              'LuaFile',
            ],
          },
        ),
      )
    case 'Renderer2D':
      return SceneObjects.Renderer2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Renderer2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Renderer2D', classes: ['Renderer2D'] },
        ),
      )
    case 'Resource':
      return Resources.ResourceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Resource'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Resource',
            classes: [
              'Resource',
              'Animation',
              'AnimationSet2D',
              'BlendSpaceResource',
              'CPUTexture',
              'CascadeParticleSystem',
              'ColorLUT',
              'Font',
              'Image',
              'JSONFile',
              'SurfaceShader',
              'Material',
              'Model',
              'ObjectAnimation',
              'ParticleEffect',
              'ParticleEffect2D',
              'PrefabResource',
              'ResourceWithMetadata',
              'Sound',
              'Sprite2D',
              'SpriteSheet2D',
              'SvgResource',
              'Technique',
              'Texture',
              'Texture2D',
              'Texture2DArray',
              'Texture3D',
              'TextureCube',
              'TmxFile2D',
              'ValueAnimation',
              'VideoTexture',
              'VoxelModel',
              'XMLFile',
              'LuaFile',
            ],
          },
        ),
      )
    case 'ResourceWithMetadata':
      return Resources.ResourceWithMetadataInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ResourceWithMetadata'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'ResourceWithMetadata',
            classes: [
              'ResourceWithMetadata',
              'Animation',
              'Model',
              'Sound',
              'Texture',
              'Texture2D',
              'Texture2DArray',
              'Texture3D',
              'TextureCube',
              'VideoTexture',
            ],
          },
        ),
      )
    case 'RibbonTrail':
      return SceneObjects.RibbonTrailInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('RibbonTrail'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'RibbonTrail', classes: ['RibbonTrail'] },
        ),
      )
    case 'RigidBody':
      return SceneObjects.RigidBodyInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('RigidBody'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'RigidBody', classes: ['RigidBody'] },
        ),
      )
    case 'RigidBody2D':
      return SceneObjects.RigidBody2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('RigidBody2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'RigidBody2D', classes: ['RigidBody2D'] },
        ),
      )
    case 'RuntimeDebugger':
      return Services.RuntimeDebuggerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('RuntimeDebugger'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'RuntimeDebugger', classes: ['RuntimeDebugger'] },
        ),
      )
    case 'Scene':
      return SceneObjects.SceneInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Scene'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Scene', classes: ['Scene'] },
        ),
      )
    case 'ScrollBar':
      return Widgets.ScrollBarInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ScrollBar'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ScrollBar', classes: ['ScrollBar'] },
        ),
      )
    case 'ScrollView':
      return Widgets.ScrollViewInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ScrollView'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ScrollView', classes: ['ScrollView', 'ListView'] },
        ),
      )
    case 'Serializable':
      return Events.SerializableInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Serializable'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Serializable',
            classes: [
              'Serializable',
              'AimOffset',
              'Animatable',
              'AnimatedModel',
              'AnimatedSprite2D',
              'AnimationController',
              'AnimationStateMachine',
              'BillboardSet',
              'BorderImage',
              'Button',
              'Camera',
              'CascadeParticleSystemInstance',
              'CharacterComponent',
              'CheckBox',
              'CollisionBox2D',
              'CollisionChain2D',
              'CollisionCircle2D',
              'CollisionEdge2D',
              'CollisionPolygon2D',
              'CollisionShape',
              'CollisionShape2D',
              'Component',
              'Constraint',
              'Constraint2D',
              'ConstraintDistance2D',
              'ConstraintFriction2D',
              'ConstraintGear2D',
              'ConstraintMotor2D',
              'ConstraintMouse2D',
              'ConstraintPrismatic2D',
              'ConstraintPulley2D',
              'ConstraintRevolute2D',
              'ConstraintRope2D',
              'ConstraintWeld2D',
              'ConstraintWheel2D',
              'CrowdAgent',
              'CrowdManager',
              'Cursor',
              'CustomGeometry',
              'DebugRenderer',
              'DecalSet',
              'DepthOfField',
              'Drawable',
              'Drawable2D',
              'DropDownList',
              'DynamicNavigationMesh',
              'GrassField',
              'IKConstraint',
              'IKEffector',
              'IKSolver',
              'KawaiiPhysics',
              'KinematicCharacterController',
              'Light',
              'LineEdit',
              'HierarchyContainer',
              'ListView',
              'LocalFogVolume',
              'LuaScriptInstance',
              'Menu',
              'NavArea',
              'Navigable',
              'NavigationMesh',
              'NetworkPriority',
              'Node',
              'Obstacle',
              'Octree',
              'OffMeshConnection',
              'Paintable',
              'ParticleEmitter',
              'ParticleEmitter2D',
              'PhysicsWorld',
              'PhysicsWorld2D',
              'PrefabReference',
              'ProceduralSky',
              'ProgressBar',
              'RaycastVehicle',
              'Renderer2D',
              'RibbonTrail',
              'RigidBody',
              'RigidBody2D',
              'Scene',
              'ScrollBar',
              'ScrollView',
              'SkinTextureBuffer',
              'SkyAtmosphere',
              'SkyLightCapture',
              'Skybox',
              'Slider',
              'SoundListener',
              'SoundSource',
              'SoundSource3D',
              'SplinePath',
              'Sprite',
              'StaticModel',
              'StaticModelGroup',
              'MergedStaticModel',
              'StaticModelMerger',
              'StaticSprite2D',
              'StretchableSprite2D',
              'Terrain',
              'TerrainPatch',
              'Text',
              'Text3D',
              'TileMap2D',
              'TileMapLayer2D',
              'ToolTip',
              'UIComponent',
              'UIElement',
              'UISelectable',
              'View3D',
              'VolumetricCloud',
              'VoxelAssembly',
              'VoxelCharacterController',
              'VoxelConstraint',
              'VoxelPhysicsWorld',
              'VoxelRollingContact',
              'VoxelVehicle',
              'VoxelVolume',
              'WaterSurface',
              'PlaneWaterSurface',
              'GerstnerWaterSurface',
              'FFTWaterSurface',
              'WaterBody',
              'WaterWorld',
              'Window',
              'WorldPartitionComponent',
              'WorldPartitionCell',
              'Zone',
              'LogicComponent',
            ],
          },
        ),
      )
    case 'SkinTextureBuffer':
      return SceneObjects.SkinTextureBufferInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SkinTextureBuffer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SkinTextureBuffer', classes: ['SkinTextureBuffer'] },
        ),
      )
    case 'SkyAtmosphere':
      return SceneObjects.SkyAtmosphereInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SkyAtmosphere'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SkyAtmosphere', classes: ['SkyAtmosphere'] },
        ),
      )
    case 'SkyLightCapture':
      return SceneObjects.SkyLightCaptureInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SkyLightCapture'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SkyLightCapture', classes: ['SkyLightCapture'] },
        ),
      )
    case 'Skybox':
      return SceneObjects.SkyboxInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Skybox'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Skybox', classes: ['Skybox'] },
        ),
      )
    case 'Slider':
      return Widgets.SliderInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Slider'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Slider', classes: ['Slider'] },
        ),
      )
    case 'Sound':
      return Resources.SoundInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Sound'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Sound', classes: ['Sound'] },
        ),
      )
    case 'SoundListener':
      return SceneObjects.SoundListenerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SoundListener'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SoundListener', classes: ['SoundListener'] },
        ),
      )
    case 'SoundSource':
      return SceneObjects.SoundSourceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SoundSource'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SoundSource', classes: ['SoundSource', 'SoundSource3D'] },
        ),
      )
    case 'SoundSource3D':
      return SceneObjects.SoundSource3DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SoundSource3D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SoundSource3D', classes: ['SoundSource3D'] },
        ),
      )
    case 'SpineBone':
      return Rendering.SpineBoneInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SpineBone'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SpineBone', classes: ['SpineBone'] },
        ),
      )
    case 'SpineInstance':
      return Rendering.SpineInstanceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SpineInstance'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SpineInstance', classes: ['SpineInstance'] },
        ),
      )
    case 'SpineSlot':
      return Rendering.SpineSlotInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SpineSlot'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SpineSlot', classes: ['SpineSlot'] },
        ),
      )
    case 'SplinePath':
      return SceneObjects.SplinePathInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SplinePath'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SplinePath', classes: ['SplinePath'] },
        ),
      )
    case 'Sprite':
      return SceneObjects.SpriteInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Sprite'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Sprite', classes: ['Sprite'] },
        ),
      )
    case 'Sprite2D':
      return Resources.Sprite2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Sprite2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Sprite2D', classes: ['Sprite2D'] },
        ),
      )
    case 'SpriteSheet2D':
      return Resources.SpriteSheet2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SpriteSheet2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SpriteSheet2D', classes: ['SpriteSheet2D'] },
        ),
      )
    case 'StaticModel':
      return SceneObjects.StaticModelInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('StaticModel'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'StaticModel',
            classes: [
              'StaticModel',
              'AnimatedModel',
              'Skybox',
              'StaticModelGroup',
              'MergedStaticModel',
            ],
          },
        ),
      )
    case 'StaticModelGroup':
      return SceneObjects.StaticModelGroupInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('StaticModelGroup'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'StaticModelGroup', classes: ['StaticModelGroup'] },
        ),
      )
    case 'StaticModelMerger':
      return SceneObjects.StaticModelMergerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('StaticModelMerger'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'StaticModelMerger', classes: ['StaticModelMerger'] },
        ),
      )
    case 'StaticSprite2D':
      return SceneObjects.StaticSprite2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('StaticSprite2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'StaticSprite2D',
            classes: ['StaticSprite2D', 'AnimatedSprite2D', 'StretchableSprite2D'],
          },
        ),
      )
    case 'StretchableSprite2D':
      return SceneObjects.StretchableSprite2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('StretchableSprite2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'StretchableSprite2D', classes: ['StretchableSprite2D'] },
        ),
      )
    case 'SurfaceShader':
      return Resources.SurfaceShaderInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SurfaceShader'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SurfaceShader', classes: ['SurfaceShader'] },
        ),
      )
    case 'SvgElement':
      return Resources.SvgElementInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SvgElement'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SvgElement', classes: ['SvgElement'] },
        ),
      )
    case 'SvgInstance':
      return Resources.SvgInstanceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SvgInstance'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SvgInstance', classes: ['SvgInstance'] },
        ),
      )
    case 'SvgResource':
      return Resources.SvgResourceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('SvgResource'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'SvgResource', classes: ['SvgResource'] },
        ),
      )
    case 'Technique':
      return Resources.TechniqueInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Technique'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Technique', classes: ['Technique'] },
        ),
      )
    case 'Terrain':
      return SceneObjects.TerrainInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Terrain'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Terrain', classes: ['Terrain'] },
        ),
      )
    case 'TerrainPatch':
      return SceneObjects.TerrainPatchInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('TerrainPatch'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'TerrainPatch', classes: ['TerrainPatch'] },
        ),
      )
    case 'Text':
      return SceneObjects.TextInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Text'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Text', classes: ['Text'] },
        ),
      )
    case 'Text3D':
      return SceneObjects.Text3DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Text3D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Text3D', classes: ['Text3D'] },
        ),
      )
    case 'Texture':
      return Resources.TextureInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Texture'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'Texture',
            classes: [
              'Texture',
              'Texture2D',
              'Texture2DArray',
              'Texture3D',
              'TextureCube',
              'VideoTexture',
            ],
          },
        ),
      )
    case 'Texture2D':
      return Resources.Texture2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Texture2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Texture2D', classes: ['Texture2D', 'VideoTexture'] },
        ),
      )
    case 'Texture2DArray':
      return Resources.Texture2DArrayInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Texture2DArray'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Texture2DArray', classes: ['Texture2DArray'] },
        ),
      )
    case 'Texture3D':
      return Resources.Texture3DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Texture3D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Texture3D', classes: ['Texture3D'] },
        ),
      )
    case 'TextureCube':
      return Resources.TextureCubeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('TextureCube'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'TextureCube', classes: ['TextureCube'] },
        ),
      )
    case 'TileMap2D':
      return SceneObjects.TileMap2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('TileMap2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'TileMap2D', classes: ['TileMap2D'] },
        ),
      )
    case 'TileMapLayer2D':
      return SceneObjects.TileMapLayer2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('TileMapLayer2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'TileMapLayer2D', classes: ['TileMapLayer2D'] },
        ),
      )
    case 'Time':
      return Services.TimeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Time'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Time', classes: ['Time'] },
        ),
      )
    case 'TmxFile2D':
      return Resources.TmxFile2DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('TmxFile2D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'TmxFile2D', classes: ['TmxFile2D'] },
        ),
      )
    case 'ToolTip':
      return Widgets.ToolTipInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ToolTip'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ToolTip', classes: ['ToolTip'] },
        ),
      )
    case 'UI':
      return Widgets.UIInstance.wrap(
        checkSdkReturn(value.native.GetPtr('UI'), 'Variant:GetPtr .emmylua/Variant.d.lua:129 #1', {
          kind: 'UI',
          classes: ['UI'],
        }),
      )
    case 'UIComponent':
      return SceneObjects.UIComponentInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('UIComponent'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'UIComponent', classes: ['UIComponent'] },
        ),
      )
    case 'UIElement':
      return SceneObjects.UIElementInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('UIElement'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'UIElement',
            classes: [
              'UIElement',
              'BorderImage',
              'Button',
              'CheckBox',
              'Cursor',
              'DropDownList',
              'LineEdit',
              'HierarchyContainer',
              'ListView',
              'Menu',
              'ProgressBar',
              'ScrollBar',
              'ScrollView',
              'Slider',
              'Sprite',
              'Text',
              'ToolTip',
              'UISelectable',
              'View3D',
              'Window',
            ],
          },
        ),
      )
    case 'UISelectable':
      return Widgets.UISelectableInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('UISelectable'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'UISelectable', classes: ['UISelectable', 'Text'] },
        ),
      )
    case 'ValueAnimation':
      return Resources.ValueAnimationInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('ValueAnimation'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'ValueAnimation', classes: ['ValueAnimation'] },
        ),
      )
    case 'VertexBuffer':
      return Resources.VertexBufferInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VertexBuffer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VertexBuffer', classes: ['VertexBuffer'] },
        ),
      )
    case 'VideoPlayer':
      return Rendering.VideoPlayerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VideoPlayer'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VideoPlayer', classes: ['VideoPlayer'] },
        ),
      )
    case 'VideoTexture':
      return Resources.VideoTextureInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VideoTexture'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VideoTexture', classes: ['VideoTexture'] },
        ),
      )
    case 'View3D':
      return Widgets.View3DInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('View3D'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'View3D', classes: ['View3D'] },
        ),
      )
    case 'VolumetricCloud':
      return SceneObjects.VolumetricCloudInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VolumetricCloud'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VolumetricCloud', classes: ['VolumetricCloud'] },
        ),
      )
    case 'VoxelAssembly':
      return SceneObjects.VoxelAssemblyInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelAssembly'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelAssembly', classes: ['VoxelAssembly'] },
        ),
      )
    case 'VoxelCharacterController':
      return SceneObjects.VoxelCharacterControllerInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelCharacterController'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelCharacterController', classes: ['VoxelCharacterController'] },
        ),
      )
    case 'VoxelConstraint':
      return SceneObjects.VoxelConstraintInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelConstraint'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelConstraint', classes: ['VoxelConstraint'] },
        ),
      )
    case 'VoxelModel':
      return Resources.VoxelModelInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelModel'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelModel', classes: ['VoxelModel'] },
        ),
      )
    case 'VoxelPhysicsWorld':
      return SceneObjects.VoxelPhysicsWorldInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelPhysicsWorld'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelPhysicsWorld', classes: ['VoxelPhysicsWorld'] },
        ),
      )
    case 'VoxelRollingContact':
      return SceneObjects.VoxelRollingContactInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelRollingContact'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelRollingContact', classes: ['VoxelRollingContact'] },
        ),
      )
    case 'VoxelVehicle':
      return SceneObjects.VoxelVehicleInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelVehicle'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelVehicle', classes: ['VoxelVehicle'] },
        ),
      )
    case 'VoxelVolume':
      return SceneObjects.VoxelVolumeInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('VoxelVolume'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'VoxelVolume', classes: ['VoxelVolume'] },
        ),
      )
    case 'WaterBody':
      return SceneObjects.WaterBodyInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('WaterBody'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'WaterBody', classes: ['WaterBody'] },
        ),
      )
    case 'WaterSurface':
      return SceneObjects.WaterSurfaceInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('WaterSurface'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          {
            kind: 'WaterSurface',
            classes: [
              'WaterSurface',
              'PlaneWaterSurface',
              'GerstnerWaterSurface',
              'FFTWaterSurface',
            ],
          },
        ),
      )
    case 'WaterViewState':
      return Resources.WaterViewStateInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('WaterViewState'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'WaterViewState', classes: ['WaterViewState'] },
        ),
      )
    case 'WaterWorld':
      return SceneObjects.WaterWorldInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('WaterWorld'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'WaterWorld', classes: ['WaterWorld'] },
        ),
      )
    case 'Window':
      return Widgets.WindowInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Window'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Window', classes: ['Window', 'View3D'] },
        ),
      )
    case 'WorldPartitionCell':
      return SceneObjects.WorldPartitionCellInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('WorldPartitionCell'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'WorldPartitionCell', classes: ['WorldPartitionCell'] },
        ),
      )
    case 'WorldPartitionComponent':
      return SceneObjects.WorldPartitionComponentInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('WorldPartitionComponent'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'WorldPartitionComponent', classes: ['WorldPartitionComponent'] },
        ),
      )
    case 'XMLFile':
      return Resources.XMLFileInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('XMLFile'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'XMLFile', classes: ['XMLFile'] },
        ),
      )
    case 'Zone':
      return SceneObjects.ZoneInstance.wrap(
        checkSdkReturn(
          value.native.GetPtr('Zone'),
          'Variant:GetPtr .emmylua/Variant.d.lua:129 #1',
          { kind: 'Zone', classes: ['Zone'] },
        ),
      )
  }
}

function readHash(value: Raw.StringHash | string): ApiMath.StringHash {
  return typeof value === 'string'
    ? ApiMath.StringHash(value)
    : ApiMath.StringHashInstance.wrap(value)
}
