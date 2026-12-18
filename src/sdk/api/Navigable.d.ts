/** @noSelf */
declare module 'maker' {
  interface Navigable extends Omit<Component, 'recursive' | 'SetRecursive' | 'IsRecursive'> {
    recursive: boolean
    SetRecursive(enable: boolean): undefined
    IsRecursive(): boolean
  }
  const Navigable: {}
}
