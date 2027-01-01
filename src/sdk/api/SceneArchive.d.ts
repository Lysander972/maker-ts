/** @noSelf */
declare module 'maker/internal' {
  interface SceneArchive {
    /**
     * Return success and an error string. options.data is bounded cmsgpack data.
     * File streams write directly to disk; VectorBuffer explicitly opts into memory output.
     * @returns success、error
     */
    Save(
      scene: Scene,
      destination: File | VectorBuffer,
      options?: unknown,
    ): LuaMultiReturn<[boolean, string | undefined]>
    /**
     * Return a new Scene and auxiliary data, or nil and an error string.
     * @returns scene、dataOrError
     */
    Load(
      source: File | VectorBuffer,
      options?: unknown,
    ): LuaMultiReturn<[Scene | undefined, unknown]>
  }
  const SceneArchive: {}
  const sceneArchive: SceneArchive
}
