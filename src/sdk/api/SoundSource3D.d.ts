/** @noSelf */
declare module 'maker/internal' {
  /** SoundDistanceModel enum values */
  type SoundDistanceModel = number
  const DISTANCE_LINEAR: SoundDistanceModel
  const DISTANCE_INVERSE: SoundDistanceModel
  const DISTANCE_EXPONENTIAL: SoundDistanceModel
  /** SoundPanningModel enum values */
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
    /** Near distance in world units. */
    nearDistance: number
    /** Far distance in world units; outside it the source is silent. */
    farDistance: number
    /** Inner cone angle in degrees. */
    innerAngle: number
    /** Outer cone angle in degrees. */
    outerAngle: number
    /** Positive distance rolloff exponent. */
    rolloffFactor: number
    /** Distance model: DISTANCE_LINEAR, DISTANCE_INVERSE or DISTANCE_EXPONENTIAL. */
    distanceModel: SoundDistanceModel
    /** Panning model: PANNING_LINEAR or PANNING_EQUAL_POWER. */
    panningModel: SoundPanningModel
    /**
     * Set near/far distance attenuation in world units. Outside farDistance the source is silent.
     * rolloffFactor controls the curve and is clamped to a positive minimum.
     */
    SetDistanceAttenuation(
      nearDistance: number,
      farDistance: number,
      rolloffFactor: number,
    ): LuaMultiReturn<[undefined]>
    /** Set directional attenuation angles in degrees. 360 degrees disables directional attenuation. */
    SetAngleAttenuation(innerAngle: number, outerAngle: number): LuaMultiReturn<[undefined]>
    /** Set the distance inside which the source is not attenuated. */
    SetNearDistance(distance: number): LuaMultiReturn<[undefined]>
    /** Set the distance outside which the source is fully attenuated. */
    SetFarDistance(distance: number): LuaMultiReturn<[undefined]>
    /** Set the inner cone angle in degrees. The default 360 is omnidirectional. */
    SetInnerAngle(angle: number): LuaMultiReturn<[undefined]>
    /** Set the outer cone angle in degrees. Outside this cone the source is fully attenuated. */
    SetOuterAngle(angle: number): LuaMultiReturn<[undefined]>
    /** Set the positive distance rolloff exponent. */
    SetRolloffFactor(factor: number): LuaMultiReturn<[undefined]>
    /**
     * Set how the source attenuates with distance d. DISTANCE_LINEAR (default): (1 - (d - near) / (far - near)) ^ rolloff,
     * silent beyond far. DISTANCE_INVERSE: near / (near + rolloff * (max(d, near) - near)). DISTANCE_EXPONENTIAL:
     * (max(d, near) / near) ^ -rolloff. The last two match WebAudio, ignore far and need a near distance above 0.
     */
    SetDistanceModel(model: SoundDistanceModel): LuaMultiReturn<[undefined]>
    /**
     * Set how the source pans. PANNING_LINEAR (default) is louder at the sides than in front; PANNING_EQUAL_POWER
     * matches WebAudio's PannerNode and keeps the power constant (0.71 per channel in front).
     */
    SetPanningModel(model: SoundPanningModel): LuaMultiReturn<[undefined]>
    /**
     * Recalculate attenuation and panning from the current source and listener transforms.
     * SoundSource3D::Update calls this automatically; manual calls are only needed after immediate custom changes.
     */
    CalculateAttenuation(): LuaMultiReturn<[undefined]>
    /** Return the near distance in world units. */
    GetNearDistance(): number
    /** Return the far distance in world units. */
    GetFarDistance(): number
    /** Return the inner cone angle in degrees. */
    GetInnerAngle(): number
    /** Return the outer cone angle in degrees. */
    GetOuterAngle(): number
    /** Return the rolloff exponent. The historical method name contains a spelling error. */
    RollAngleoffFactor(): number
    /** Return the distance model. */
    GetDistanceModel(): SoundDistanceModel
    /** Return the panning model. */
    GetPanningModel(): SoundPanningModel
  }
  const SoundSource3D: {}
}
