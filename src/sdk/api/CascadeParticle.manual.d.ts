/** @noSelf */
declare module 'maker/internal' {
  interface CascadeParticle {}
  const CascadeParticle: CascadeParticle & {
    /**
     * 在场景中按世界坐标创建粒子实例（UE UGameplayStatics::SpawnEmitterAtLocation）。
     * @param template - 由 cache:GetResource("CascadeParticleSystem", ref) 加载
     * @param autoDestroy - 播放完成后移除实例节点，默认 true；池化生成时忽略
     * @param poolMethod - 对象池方式，默认 CASCADE_POOL_NONE；CASCADE_POOL_AUTO_RELEASE 播放完成后自动归还，CASCADE_POOL_MANUAL_RELEASE 由 ReleaseToPool 归还
     * @param autoActivate - 创建后立即播放，默认 true
     * @noSelf
     */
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
    /**
     * 在父节点下按局部坐标创建粒子实例，跟随父节点移动（UE UGameplayStatics::SpawnEmitterAttached）。
     * @param autoDestroy - 播放完成后移除实例节点，默认 true；池化生成时忽略
     * @param poolMethod - 对象池方式，默认 CASCADE_POOL_NONE；池化生成要求父节点属于场景
     * @param autoActivate - 创建后立即播放，默认 true
     * @noSelf
     */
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
