/** @noSelf */
declare module 'maker/internal' {
  interface SceneArchive {
    Save(
      scene: Scene,
      destination: File | VectorBuffer,
      options?: unknown,
    ): LuaMultiReturn<[boolean, string | undefined]>
    Load(
      source: File | VectorBuffer,
      options?: unknown,
    ): LuaMultiReturn<[Scene | undefined, unknown]>
  }
  const SceneArchive: {}
  const sceneArchive: SceneArchive
}
