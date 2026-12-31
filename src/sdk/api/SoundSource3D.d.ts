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
    ): undefined
    SetAngleAttenuation(innerAngle: number, outerAngle: number): undefined
    SetNearDistance(distance: number): undefined
    SetFarDistance(distance: number): undefined
    SetInnerAngle(angle: number): undefined
    SetOuterAngle(angle: number): undefined
    SetRolloffFactor(factor: number): undefined
    SetDistanceModel(model: SoundDistanceModel): undefined
    SetPanningModel(model: SoundPanningModel): undefined
    CalculateAttenuation(): undefined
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
