/** @noSelf */
declare module 'maker' {
  interface CascadeParticleSystem extends Omit<Resource, 'GetNumEmitters'> {
    GetNumEmitters(): number
  }
  const CascadeParticleSystem: {}
}
