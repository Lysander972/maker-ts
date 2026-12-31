/** @noSelf */
declare module 'maker/internal' {
  type CascadeTrailWidthMode = number
  const CASCADE_TRAIL_WIDTH_FROM_CENTRE: CascadeTrailWidthMode
  const CASCADE_TRAIL_WIDTH_FROM_FIRST: CascadeTrailWidthMode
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
    GetBeamEndPoint(emitterIndex: number): LuaMultiReturn<[boolean, Vector3 | undefined]>
    GetBeamSourcePoint(
      emitterIndex: number,
      sourceIndex: number,
    ): LuaMultiReturn<[boolean, Vector3 | undefined]>
    GetBeamSourceTangent(
      emitterIndex: number,
      sourceIndex: number,
    ): LuaMultiReturn<[boolean, Vector3 | undefined]>
    GetBeamSourceStrength(
      emitterIndex: number,
      sourceIndex: number,
    ): LuaMultiReturn<[boolean, number | undefined]>
    GetBeamTargetPoint(
      emitterIndex: number,
      targetIndex: number,
    ): LuaMultiReturn<[boolean, Vector3 | undefined]>
    GetBeamTargetTangent(
      emitterIndex: number,
      targetIndex: number,
    ): LuaMultiReturn<[boolean, Vector3 | undefined]>
    GetBeamTargetStrength(
      emitterIndex: number,
      targetIndex: number,
    ): LuaMultiReturn<[boolean, number | undefined]>
    Activate(reset?: boolean): undefined
    Deactivate(): undefined
    SetActive(active: boolean, reset?: boolean): undefined
    ToggleActive(): undefined
    IsActive(): boolean
    SetAutoDestroy(autoDestroy: boolean): undefined
    GetAutoDestroy(): boolean
    GetAutoActivate(): boolean
    ReleaseToPool(): undefined
    GetPoolMethod(): CascadePoolMethod
    SetTemplate(system: CascadeParticleSystem): undefined
    GetTemplate(): CascadeParticleSystem
    SetEmitterEnable(emitterName: string, enable: boolean): undefined
    GetNumActiveParticles(): number
    SetAnimationLodBias(bias: number): undefined
    GetAnimationLodBias(): number
    SetFloatParameter(name: string, value: number): undefined
    SetIntParameter(name: string, value: number): undefined
    SetBoolParameter(name: string, value: boolean): undefined
    SetVectorParameter(name: string, value: Vector3): undefined
    SetColorParameter(name: string, value: Color): undefined
    SetBeamEndPoint(emitterIndex: number, point: Vector3): undefined
    SetBeamSourcePoint(emitterIndex: number, point: Vector3, sourceIndex: number): undefined
    SetBeamSourceTangent(emitterIndex: number, tangent: Vector3, sourceIndex: number): undefined
    SetBeamSourceStrength(emitterIndex: number, strength: number, sourceIndex: number): undefined
    SetBeamTargetPoint(emitterIndex: number, point: Vector3, targetIndex: number): undefined
    SetBeamTargetTangent(emitterIndex: number, tangent: Vector3, targetIndex: number): undefined
    SetBeamTargetStrength(emitterIndex: number, strength: number, targetIndex: number): undefined
    BeginTrails(
      firstSocketName: string,
      secondSocketName: string,
      widthMode: CascadeTrailWidthMode,
      width: number,
    ): undefined
    EndTrails(): undefined
    SetTrailSourceData(
      firstSocketName: string,
      secondSocketName: string,
      widthMode: CascadeTrailWidthMode,
      width: number,
    ): undefined
  }
  const CascadeParticleSystemInstance: {}
}
