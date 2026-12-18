/** @noSelf */
declare module 'maker' {
  interface SceneArchive {
    Save(
      destination: File | VectorBuffer,
      scene: Scene,
      options?: unknown,
    ): [boolean, string | undefined]
    Load(source: File | VectorBuffer, options?: unknown): [Scene | undefined, unknown]
  }
  const SceneArchive: {}
  const sceneArchive: SceneArchive
}
