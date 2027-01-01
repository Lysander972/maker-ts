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
    SetEffect(effect: ParticleEffect): LuaMultiReturn<[undefined]>
    SetNumParticles(num: number): LuaMultiReturn<[undefined]>
    SetEmitting(enable: boolean): LuaMultiReturn<[undefined]>
    SetSerializeParticles(enable: boolean): LuaMultiReturn<[undefined]>
    SetAutoRemoveMode(mode: AutoRemoveMode): LuaMultiReturn<[undefined]>
    ResetEmissionTimer(): LuaMultiReturn<[undefined]>
    RemoveAllParticles(): LuaMultiReturn<[undefined]>
    Reset(): LuaMultiReturn<[undefined]>
    ApplyEffect(): LuaMultiReturn<[undefined]>
    GetEffect(): ParticleEffect
    GetNumParticles(): number
    IsEmitting(): boolean
    GetSerializeParticles(): boolean
    GetAutoRemoveMode(): AutoRemoveMode
  }
  const ParticleEmitter: {}
}
