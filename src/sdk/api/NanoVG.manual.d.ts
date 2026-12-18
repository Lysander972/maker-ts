/** @noSelf */
declare module 'maker' {
  interface NVGContextWrapper extends Omit<Object, never> {}
  const NVGContextWrapper: {}
  type NVGcontext = NVGContextWrapper
  function GetNanoVGContext(): NVGContextWrapper
}
