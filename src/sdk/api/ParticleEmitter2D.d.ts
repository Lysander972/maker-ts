/** @noSelf */
declare module 'maker/internal' {
  interface ParticleEmitter2D extends Omit<
    Drawable2D,
    | 'effect'
    | 'sprite'
    | 'blendMode'
    | 'emitting'
    | 'SetEffect'
    | 'SetSprite'
    | 'SetBlendMode'
    | 'SetEmitting'
    | 'GetEffect'
    | 'GetSprite'
    | 'GetBlendMode'
    | 'IsEmitting'
  > {
    effect: ParticleEffect2D
    sprite: Sprite2D
    blendMode: BlendMode
    emitting: boolean
    SetEffect(effect: ParticleEffect2D): undefined
    SetSprite(sprite: Sprite2D): undefined
    SetBlendMode(blendMode: BlendMode): undefined
    SetEmitting(emitting: boolean): undefined
    GetEffect(): ParticleEffect2D
    GetSprite(): Sprite2D
    GetBlendMode(): BlendMode
    IsEmitting(): boolean
  }
  const ParticleEmitter2D: {}
}
