/** @noSelf */
declare module 'maker/internal' {
  /** EmitterType2D enum values */
  type EmitterType2D = number
  const EMITTER_TYPE_GRAVITY: EmitterType2D
  const EMITTER_TYPE_RADIAL: EmitterType2D
  interface ParticleEffect2D extends Omit<Resource, 'Clone'> {
    Clone(cloneName?: string): ParticleEffect2D
  }
  const ParticleEffect2D: {}
}
