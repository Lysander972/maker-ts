/** @noSelf */
declare module 'maker/internal' {
  interface CascadeParticle {}
  const CascadeParticle: CascadeParticle & {
    /** @noSelf */
    SpawnEmitterAtLocation(
      scene: Scene,
      template: CascadeParticleSystem,
      location: Vector3,
      rotation: Quaternion,
      scale: Vector3,
      autoDestroy?: boolean,
      poolMethod?: CascadePoolMethod,
      autoActivate?: boolean,
    ): CascadeParticleSystemInstance | undefined
    /** @noSelf */
    SpawnEmitterAttached(
      template: CascadeParticleSystem,
      parent: Node,
      location: Vector3,
      rotation: Quaternion,
      scale: Vector3,
      autoDestroy?: boolean,
      poolMethod?: CascadePoolMethod,
      autoActivate?: boolean,
    ): CascadeParticleSystemInstance | undefined
  }
}
