/** @noSelf */
declare module 'maker/internal' {
  /** CascadeTrailWidthMode enum values */
  type CascadeTrailWidthMode = number
  /** 两挂点的中点不动，向两侧缩放。 */
  const CASCADE_TRAIL_WIDTH_FROM_CENTRE: CascadeTrailWidthMode
  /** 第一挂点一侧不动。 */
  const CASCADE_TRAIL_WIDTH_FROM_FIRST: CascadeTrailWidthMode
  /** 第二挂点一侧不动。 */
  const CASCADE_TRAIL_WIDTH_FROM_SECOND: CascadeTrailWidthMode
  interface CascadeParticleSystemInstance extends Omit<
    Component,
    | 'GetBeamEndPoint'
    | 'GetBeamSourcePoint'
    | 'GetBeamSourceTangent'
    | 'GetBeamSourceStrength'
    | 'GetBeamTargetPoint'
    | 'GetBeamTargetTangent'
    | 'GetBeamTargetStrength'
    | 'Activate'
    | 'Deactivate'
    | 'SetActive'
    | 'ToggleActive'
    | 'IsActive'
    | 'SetAutoDestroy'
    | 'GetAutoDestroy'
    | 'GetAutoActivate'
    | 'ReleaseToPool'
    | 'GetPoolMethod'
    | 'SetTemplate'
    | 'GetTemplate'
    | 'SetEmitterEnable'
    | 'GetNumActiveParticles'
    | 'SetAnimationLodBias'
    | 'GetAnimationLodBias'
    | 'SetFloatParameter'
    | 'SetIntParameter'
    | 'SetBoolParameter'
    | 'SetVectorParameter'
    | 'SetColorParameter'
    | 'SetBeamEndPoint'
    | 'SetBeamSourcePoint'
    | 'SetBeamSourceTangent'
    | 'SetBeamSourceStrength'
    | 'SetBeamTargetPoint'
    | 'SetBeamTargetTangent'
    | 'SetBeamTargetStrength'
    | 'BeginTrails'
    | 'EndTrails'
    | 'SetTrailSourceData'
  > {
    /**
     * 读取终点（第 0 个目标点）；未设置时返回 false, nil。
     * @returns ok、point
     */
    GetBeamEndPoint(emitterIndex: number): LuaMultiReturn<[boolean, Vector3 | undefined]>
    /**
     * 读取第 sourceIndex 个源点；未设置时返回 false, nil。
     * @returns ok、point
     */
    GetBeamSourcePoint(
      emitterIndex: number,
      sourceIndex: number,
    ): LuaMultiReturn<[boolean, Vector3 | undefined]>
    /**
     * 读取第 sourceIndex 个源点切线；未设置时返回 false, nil。
     * @returns ok、tangent
     */
    GetBeamSourceTangent(
      emitterIndex: number,
      sourceIndex: number,
    ): LuaMultiReturn<[boolean, Vector3 | undefined]>
    /**
     * 读取第 sourceIndex 个源点强度；未设置时返回 false, nil。
     * @returns ok、strength
     */
    GetBeamSourceStrength(
      emitterIndex: number,
      sourceIndex: number,
    ): LuaMultiReturn<[boolean, number | undefined]>
    /**
     * 读取第 targetIndex 个目标点；未设置时返回 false, nil。
     * @returns ok、point
     */
    GetBeamTargetPoint(
      emitterIndex: number,
      targetIndex: number,
    ): LuaMultiReturn<[boolean, Vector3 | undefined]>
    /**
     * 读取第 targetIndex 个目标点切线；未设置时返回 false, nil。
     * @returns ok、tangent
     */
    GetBeamTargetTangent(
      emitterIndex: number,
      targetIndex: number,
    ): LuaMultiReturn<[boolean, Vector3 | undefined]>
    /**
     * 读取第 targetIndex 个目标点强度；未设置时返回 false, nil。
     * @returns ok、strength
     */
    GetBeamTargetStrength(
      emitterIndex: number,
      targetIndex: number,
    ): LuaMultiReturn<[boolean, number | undefined]>
    Activate(reset?: boolean): LuaMultiReturn<[undefined]>
    Deactivate(): LuaMultiReturn<[undefined]>
    SetActive(active: boolean, reset?: boolean): LuaMultiReturn<[undefined]>
    ToggleActive(): LuaMultiReturn<[undefined]>
    IsActive(): boolean
    SetAutoDestroy(autoDestroy: boolean): LuaMultiReturn<[undefined]>
    GetAutoDestroy(): boolean
    GetAutoActivate(): boolean
    ReleaseToPool(): LuaMultiReturn<[undefined]>
    GetPoolMethod(): CascadePoolMethod
    SetTemplate(system: CascadeParticleSystem): LuaMultiReturn<[undefined]>
    GetTemplate(): CascadeParticleSystem
    SetEmitterEnable(emitterName: string, enable: boolean): LuaMultiReturn<[undefined]>
    GetNumActiveParticles(): number
    SetAnimationLodBias(bias: number): LuaMultiReturn<[undefined]>
    GetAnimationLodBias(): number
    SetFloatParameter(name: string, value: number): LuaMultiReturn<[undefined]>
    SetIntParameter(name: string, value: number): LuaMultiReturn<[undefined]>
    SetBoolParameter(name: string, value: boolean): LuaMultiReturn<[undefined]>
    SetVectorParameter(name: string, value: Vector3): LuaMultiReturn<[undefined]>
    SetColorParameter(name: string, value: Color): LuaMultiReturn<[undefined]>
    SetBeamEndPoint(emitterIndex: number, point: Vector3): LuaMultiReturn<[undefined]>
    SetBeamSourcePoint(
      emitterIndex: number,
      point: Vector3,
      sourceIndex: number,
    ): LuaMultiReturn<[undefined]>
    SetBeamSourceTangent(
      emitterIndex: number,
      tangent: Vector3,
      sourceIndex: number,
    ): LuaMultiReturn<[undefined]>
    SetBeamSourceStrength(
      emitterIndex: number,
      strength: number,
      sourceIndex: number,
    ): LuaMultiReturn<[undefined]>
    SetBeamTargetPoint(
      emitterIndex: number,
      point: Vector3,
      targetIndex: number,
    ): LuaMultiReturn<[undefined]>
    SetBeamTargetTangent(
      emitterIndex: number,
      tangent: Vector3,
      targetIndex: number,
    ): LuaMultiReturn<[undefined]>
    SetBeamTargetStrength(
      emitterIndex: number,
      strength: number,
      targetIndex: number,
    ): LuaMultiReturn<[undefined]>
    BeginTrails(
      firstSocketName: string,
      secondSocketName: string,
      widthMode: CascadeTrailWidthMode,
      width: number,
    ): LuaMultiReturn<[undefined]>
    EndTrails(): LuaMultiReturn<[undefined]>
    SetTrailSourceData(
      firstSocketName: string,
      secondSocketName: string,
      widthMode: CascadeTrailWidthMode,
      width: number,
    ): LuaMultiReturn<[undefined]>
  }
  const CascadeParticleSystemInstance: {}
}
