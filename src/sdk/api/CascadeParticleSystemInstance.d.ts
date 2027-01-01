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
