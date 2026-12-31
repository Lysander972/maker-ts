/** @noSelf */
declare module 'maker/internal' {
  interface CascadeParticleSystem extends Omit<Resource, 'GetNumEmitters'> {
    GetNumEmitters(): number
  }
  const CascadeParticleSystem: {}
}
