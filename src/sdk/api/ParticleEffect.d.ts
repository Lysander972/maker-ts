/** @noSelf */
declare module 'maker/internal' {
  type EmitterType = number
  const EMITTER_SPHERE: EmitterType
  const EMITTER_BOX: EmitterType
  interface ColorFrame {
    color: Color
    time: number
    Interpolate(next: ColorFrame, time: number): Color
  }
  const ColorFrame: {
    (color: Color): ColorFrame
    (color: Color, time: number): ColorFrame
    (): ColorFrame
    /** @noSelf */
    'new'(color: Color): ColorFrame
    /** @noSelf */
    'new'(color: Color): ColorFrame
    /** @noSelf */
    'new'(color: Color, time: number): ColorFrame
    /** @noSelf */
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
    SetMaterial(material: Material): undefined
    SetNumParticles(num: number): undefined
    SetUpdateInvisible(enable: boolean): undefined
    SetRelative(enable: boolean): undefined
    SetScaled(enable: boolean): undefined
    SetSorted(enable: boolean): undefined
    SetFixedScreenSize(enable: boolean): undefined
    SetAnimationLodBias(lodBias: number): undefined
    SetEmitterType(type: EmitterType): undefined
    SetEmitterSize(size: Vector3): undefined
    SetMinDirection(direction: Vector3): undefined
    SetMaxDirection(direction: Vector3): undefined
    SetConstantForce(force: Vector3): undefined
    SetDampingForce(force: number): undefined
    SetActiveTime(time: number): undefined
    SetInactiveTime(time: number): undefined
    SetMinEmissionRate(rate: number): undefined
    SetMaxEmissionRate(rate: number): undefined
    SetMinParticleSize(size: Vector2): undefined
    SetMaxParticleSize(size: Vector2): undefined
    SetMinTimeToLive(time: number): undefined
    SetMaxTimeToLive(time: number): undefined
    SetMinVelocity(velocity: number): undefined
    SetMaxVelocity(velocity: number): undefined
    SetMinRotation(rotation: number): undefined
    SetMaxRotation(rotation: number): undefined
    SetMinRotationSpeed(speed: number): undefined
    SetMaxRotationSpeed(speed: number): undefined
    SetSizeAdd(sizeAdd: number): undefined
    SetSizeMul(sizeMul: number): undefined
    AddColorTime(color: Color, time: number): undefined
    AddColorFrame(colorFrame: ColorFrame): undefined
    RemoveColorFrame(index: number): undefined
    SetColorFrame(index: number, colorFrame: ColorFrame): undefined
    SetNumColorFrames(number: number): undefined
    SortColorFrames(): undefined
    AddTextureTime(uv: Rect, time: number): undefined
    AddTextureFrame(textureFrame: TextureFrame): undefined
    RemoveTextureFrame(index: number): undefined
    SetTextureFrame(index: number, textureFrame: TextureFrame): undefined
    SetNumTextureFrames(number: number): undefined
    SortTextureFrames(): undefined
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
