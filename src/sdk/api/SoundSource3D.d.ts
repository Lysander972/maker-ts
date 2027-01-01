/** @noSelf */
declare module 'maker/internal' {
  type SoundDistanceModel = number
  const DISTANCE_LINEAR: SoundDistanceModel
  const DISTANCE_INVERSE: SoundDistanceModel
  const DISTANCE_EXPONENTIAL: SoundDistanceModel
  type SoundPanningModel = number
  const PANNING_LINEAR: SoundPanningModel
  const PANNING_EQUAL_POWER: SoundPanningModel
  interface SoundSource3D extends Omit<
    SoundSource,
    | 'nearDistance'
    | 'farDistance'
    | 'innerAngle'
    | 'outerAngle'
    | 'rolloffFactor'
    | 'distanceModel'
    | 'panningModel'
    | 'SetDistanceAttenuation'
    | 'SetAngleAttenuation'
    | 'SetNearDistance'
    | 'SetFarDistance'
    | 'SetInnerAngle'
    | 'SetOuterAngle'
    | 'SetRolloffFactor'
    | 'SetDistanceModel'
    | 'SetPanningModel'
    | 'CalculateAttenuation'
    | 'GetNearDistance'
    | 'GetFarDistance'
    | 'GetInnerAngle'
    | 'GetOuterAngle'
    | 'RollAngleoffFactor'
    | 'GetDistanceModel'
    | 'GetPanningModel'
  > {
    nearDistance: number
    farDistance: number
    innerAngle: number
    outerAngle: number
    rolloffFactor: number
    distanceModel: SoundDistanceModel
    panningModel: SoundPanningModel
    SetDistanceAttenuation(
      nearDistance: number,
      farDistance: number,
      rolloffFactor: number,
    ): LuaMultiReturn<[undefined]>
    SetAngleAttenuation(innerAngle: number, outerAngle: number): LuaMultiReturn<[undefined]>
    SetNearDistance(distance: number): LuaMultiReturn<[undefined]>
    SetFarDistance(distance: number): LuaMultiReturn<[undefined]>
    SetInnerAngle(angle: number): LuaMultiReturn<[undefined]>
    SetOuterAngle(angle: number): LuaMultiReturn<[undefined]>
    SetRolloffFactor(factor: number): LuaMultiReturn<[undefined]>
    SetDistanceModel(model: SoundDistanceModel): LuaMultiReturn<[undefined]>
    SetPanningModel(model: SoundPanningModel): LuaMultiReturn<[undefined]>
    CalculateAttenuation(): LuaMultiReturn<[undefined]>
    GetNearDistance(): number
    GetFarDistance(): number
    GetInnerAngle(): number
    GetOuterAngle(): number
    RollAngleoffFactor(): number
    GetDistanceModel(): SoundDistanceModel
    GetPanningModel(): SoundPanningModel
  }
  const SoundSource3D: {}
}
