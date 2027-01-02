/** @noSelf */
declare module 'maker/internal' {
  /** EmitterType enum values */
  type EmitterType = number
  const EMITTER_SPHERE: EmitterType
  const EMITTER_BOX: EmitterType
  interface ColorFrame {
    color: Color
    time: number
    Interpolate(next: ColorFrame, time: number): Color
  }
  const ColorFrame: {
    /** @luaParameterTypes Color */
    (color: Color): ColorFrame
    /** @luaParameterTypes Color,number */
    (color: Color, time: number): ColorFrame
    (): ColorFrame
    /**
     * @luaParameterTypes Color
     * @noSelf
     */
    'new'(color: Color): ColorFrame
    /**
     * @luaParameterTypes Color,number
     * @noSelf
     */
    'new'(color: Color, time: number): ColorFrame
    /** @noSelf */
    'new'(): ColorFrame
  }
  interface TextureFrame {
    uv: Rect
    time: number
  }
  const TextureFrame: {
    (): TextureFrame
    /** @noSelf */
    'new'(): TextureFrame
  }
  interface ParticleEffect extends Omit<
    Resource,
    | 'material'
    | 'numParticles'
    | 'updateInvisible'
    | 'relative'
    | 'scaled'
    | 'sorted'
    | 'fixedScreenSize'
    | 'animationLodBias'
    | 'emitterType'
    | 'emitterSize'
    | 'minDirection'
    | 'maxDirection'
    | 'constantForce'
    | 'dampingForce'
    | 'activeTime'
    | 'inactiveTime'
    | 'minEmissionRate'
    | 'maxEmissionRate'
    | 'minParticleSize'
    | 'maxParticleSize'
    | 'minTimeToLive'
    | 'maxTimeToLive'
    | 'minVelocity'
    | 'maxVelocity'
    | 'minRotation'
    | 'maxRotation'
    | 'minRotationSpeed'
    | 'maxRotationSpeed'
    | 'sizeAdd'
    | 'sizeMul'
    | 'numColorFrames'
    | 'numTextureFrames'
    | 'SetMaterial'
    | 'SetNumParticles'
    | 'SetUpdateInvisible'
    | 'SetRelative'
    | 'SetScaled'
    | 'SetSorted'
    | 'SetFixedScreenSize'
    | 'SetAnimationLodBias'
    | 'SetEmitterType'
    | 'SetEmitterSize'
    | 'SetMinDirection'
    | 'SetMaxDirection'
    | 'SetConstantForce'
    | 'SetDampingForce'
    | 'SetActiveTime'
    | 'SetInactiveTime'
    | 'SetMinEmissionRate'
    | 'SetMaxEmissionRate'
    | 'SetMinParticleSize'
    | 'SetMaxParticleSize'
    | 'SetMinTimeToLive'
    | 'SetMaxTimeToLive'
    | 'SetMinVelocity'
    | 'SetMaxVelocity'
    | 'SetMinRotation'
    | 'SetMaxRotation'
    | 'SetMinRotationSpeed'
    | 'SetMaxRotationSpeed'
    | 'SetSizeAdd'
    | 'SetSizeMul'
    | 'AddColorTime'
    | 'AddColorFrame'
    | 'RemoveColorFrame'
    | 'SetColorFrame'
    | 'SetNumColorFrames'
    | 'SortColorFrames'
    | 'AddTextureTime'
    | 'AddTextureFrame'
    | 'RemoveTextureFrame'
    | 'SetTextureFrame'
    | 'SetNumTextureFrames'
    | 'SortTextureFrames'
    | 'Clone'
    | 'GetMaterial'
    | 'GetNumParticles'
    | 'GetUpdateInvisible'
    | 'IsRelative'
    | 'IsScaled'
    | 'IsSorted'
    | 'IsFixedScreenSize'
    | 'GetAnimationLodBias'
    | 'GetEmitterType'
    | 'GetEmitterSize'
    | 'GetMinDirection'
    | 'GetMaxDirection'
    | 'GetConstantForce'
    | 'GetDampingForce'
    | 'GetActiveTime'
    | 'GetInactiveTime'
    | 'GetMinEmissionRate'
    | 'GetMaxEmissionRate'
    | 'GetMinParticleSize'
    | 'GetMaxParticleSize'
    | 'GetMinTimeToLive'
    | 'GetMaxTimeToLive'
    | 'GetMinVelocity'
    | 'GetMaxVelocity'
    | 'GetMinRotation'
    | 'GetMaxRotation'
    | 'GetMinRotationSpeed'
    | 'GetMaxRotationSpeed'
    | 'GetSizeAdd'
    | 'GetSizeMul'
    | 'GetNumColorFrames'
    | 'GetColorFrame'
    | 'GetNumTextureFrames'
    | 'GetTextureFrame'
  > {
    material: Material
    numParticles: number
    updateInvisible: boolean
    relative: boolean
    scaled: boolean
    sorted: boolean
    fixedScreenSize: boolean
    animationLodBias: number
    emitterType: EmitterType
    emitterSize: Vector3
    minDirection: Vector3
    maxDirection: Vector3
    constantForce: Vector3
    dampingForce: number
    activeTime: number
    inactiveTime: number
    minEmissionRate: number
    maxEmissionRate: number
    minParticleSize: Vector2
    maxParticleSize: Vector2
    minTimeToLive: number
    maxTimeToLive: number
    minVelocity: number
    maxVelocity: number
    minRotation: number
    maxRotation: number
    minRotationSpeed: number
    maxRotationSpeed: number
    sizeAdd: number
    sizeMul: number
    numColorFrames: number
    numTextureFrames: number
    SetMaterial(material: Material): LuaMultiReturn<[undefined]>
    SetNumParticles(num: number): LuaMultiReturn<[undefined]>
    SetUpdateInvisible(enable: boolean): LuaMultiReturn<[undefined]>
    SetRelative(enable: boolean): LuaMultiReturn<[undefined]>
    SetScaled(enable: boolean): LuaMultiReturn<[undefined]>
    SetSorted(enable: boolean): LuaMultiReturn<[undefined]>
    SetFixedScreenSize(enable: boolean): LuaMultiReturn<[undefined]>
    SetAnimationLodBias(lodBias: number): LuaMultiReturn<[undefined]>
    SetEmitterType(type: EmitterType): LuaMultiReturn<[undefined]>
    SetEmitterSize(size: Vector3): LuaMultiReturn<[undefined]>
    SetMinDirection(direction: Vector3): LuaMultiReturn<[undefined]>
    SetMaxDirection(direction: Vector3): LuaMultiReturn<[undefined]>
    SetConstantForce(force: Vector3): LuaMultiReturn<[undefined]>
    SetDampingForce(force: number): LuaMultiReturn<[undefined]>
    SetActiveTime(time: number): LuaMultiReturn<[undefined]>
    SetInactiveTime(time: number): LuaMultiReturn<[undefined]>
    SetMinEmissionRate(rate: number): LuaMultiReturn<[undefined]>
    SetMaxEmissionRate(rate: number): LuaMultiReturn<[undefined]>
    SetMinParticleSize(size: Vector2): LuaMultiReturn<[undefined]>
    SetMaxParticleSize(size: Vector2): LuaMultiReturn<[undefined]>
    SetMinTimeToLive(time: number): LuaMultiReturn<[undefined]>
    SetMaxTimeToLive(time: number): LuaMultiReturn<[undefined]>
    SetMinVelocity(velocity: number): LuaMultiReturn<[undefined]>
    SetMaxVelocity(velocity: number): LuaMultiReturn<[undefined]>
    SetMinRotation(rotation: number): LuaMultiReturn<[undefined]>
    SetMaxRotation(rotation: number): LuaMultiReturn<[undefined]>
    SetMinRotationSpeed(speed: number): LuaMultiReturn<[undefined]>
    SetMaxRotationSpeed(speed: number): LuaMultiReturn<[undefined]>
    SetSizeAdd(sizeAdd: number): LuaMultiReturn<[undefined]>
    SetSizeMul(sizeMul: number): LuaMultiReturn<[undefined]>
    AddColorTime(color: Color, time: number): LuaMultiReturn<[undefined]>
    AddColorFrame(colorFrame: ColorFrame): LuaMultiReturn<[undefined]>
    RemoveColorFrame(index: number): LuaMultiReturn<[undefined]>
    SetColorFrame(index: number, colorFrame: ColorFrame): LuaMultiReturn<[undefined]>
    SetNumColorFrames(number: number): LuaMultiReturn<[undefined]>
    SortColorFrames(): LuaMultiReturn<[undefined]>
    AddTextureTime(uv: Rect, time: number): LuaMultiReturn<[undefined]>
    AddTextureFrame(textureFrame: TextureFrame): LuaMultiReturn<[undefined]>
    RemoveTextureFrame(index: number): LuaMultiReturn<[undefined]>
    SetTextureFrame(index: number, textureFrame: TextureFrame): LuaMultiReturn<[undefined]>
    SetNumTextureFrames(number: number): LuaMultiReturn<[undefined]>
    SortTextureFrames(): LuaMultiReturn<[undefined]>
    Clone(cloneName?: string): ParticleEffect
    GetMaterial(): Material
    GetNumParticles(): number
    GetUpdateInvisible(): boolean
    IsRelative(): boolean
    IsScaled(): boolean
    IsSorted(): boolean
    IsFixedScreenSize(): boolean
    GetAnimationLodBias(): number
    GetEmitterType(): EmitterType
    GetEmitterSize(): Vector3
    GetMinDirection(): Vector3
    GetMaxDirection(): Vector3
    GetConstantForce(): Vector3
    GetDampingForce(): number
    GetActiveTime(): number
    GetInactiveTime(): number
    GetMinEmissionRate(): number
    GetMaxEmissionRate(): number
    GetMinParticleSize(): Vector2
    GetMaxParticleSize(): Vector2
    GetMinTimeToLive(): number
    GetMaxTimeToLive(): number
    GetMinVelocity(): number
    GetMaxVelocity(): number
    GetMinRotation(): number
    GetMaxRotation(): number
    GetMinRotationSpeed(): number
    GetMaxRotationSpeed(): number
    GetSizeAdd(): number
    GetSizeMul(): number
    GetNumColorFrames(): number
    GetColorFrame(index: number): ColorFrame
    GetNumTextureFrames(): number
    GetTextureFrame(index: number): TextureFrame
  }
  const ParticleEffect: {
    (): ParticleEffect
    /** @noSelf */
    'new'(): ParticleEffect
  }
}
