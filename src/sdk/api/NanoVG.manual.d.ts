/** @noSelf */
declare module 'maker/internal' {
  /**
   * NanoVG context wrapper (manages BGFX integration)
   * Inherits from Object so it can be used with SubscribeToEvent
   */
  interface NVGContextWrapper extends Omit<Object, never> {}
  const NVGContextWrapper: {}
  /** Deprecated compat alias, use NVGContextWrapper. */
  type NVGcontext = NVGContextWrapper
  /** Get or create the global NanoVG context (lazy singleton, AI-friendly alias for nvgCreate). */
  function GetNanoVGContext(): NVGContextWrapper
}
