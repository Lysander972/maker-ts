/** @noSelf */
declare module 'maker/internal' {
  interface ParticleEmitter extends Omit<
    BillboardSet,
    | 'effect'
    | 'numParticles'
    | 'emitting'
    | 'serializeParticles'
    | 'autoRemoveMode'
    | 'SetEffect'
    | 'SetNumParticles'
    | 'SetEmitting'
    | 'SetSerializeParticles'
    | 'SetAutoRemoveMode'
    | 'ResetEmissionTimer'
    | 'RemoveAllParticles'
    | 'Reset'
    | 'ApplyEffect'
    | 'GetEffect'
    | 'GetNumParticles'
    | 'IsEmitting'
    | 'GetSerializeParticles'
    | 'GetAutoRemoveMode'
  > {
    effect: ParticleEffect
    numParticles: number
    emitting: boolean
    serializeParticles: boolean
    autoRemoveMode: AutoRemoveMode
    SetEffect(effect: ParticleEffect): undefined
    SetNumParticles(num: number): undefined
    SetEmitting(enable: boolean): undefined
    SetSerializeParticles(enable: boolean): undefined
    SetAutoRemoveMode(mode: AutoRemoveMode): undefined
    ResetEmissionTimer(): undefined
    RemoveAllParticles(): undefined
    Reset(): undefined
    ApplyEffect(): undefined
    GetEffect(): ParticleEffect
    GetNumParticles(): number
    IsEmitting(): boolean
    GetSerializeParticles(): boolean
    GetAutoRemoveMode(): AutoRemoveMode
  }
  const ParticleEmitter: {}
}
