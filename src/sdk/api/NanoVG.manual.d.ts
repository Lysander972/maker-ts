/** @noSelf */
declare module 'maker/internal' {
  interface NVGContextWrapper extends Omit<Object, never> {}
  const NVGContextWrapper: {}
  type NVGcontext = NVGContextWrapper
  function GetNanoVGContext(): NVGContextWrapper
}
