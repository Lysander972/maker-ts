/** @noSelf */
declare module 'maker' {
  interface SceneArchive {
    Save(
      scene: Scene,
      destination: File | VectorBuffer,
      options?: unknown,
    ): [boolean, string | undefined]
    Load(source: File | VectorBuffer, options?: unknown): [Scene | undefined, unknown]
  }
  const SceneArchive: {}
  const sceneArchive: SceneArchive
}
