/** @noSelf */
declare module 'maker/internal' {
  interface Navigable extends Omit<Component, 'recursive' | 'SetRecursive' | 'IsRecursive'> {
    recursive: boolean
    SetRecursive(enable: boolean): LuaMultiReturn<[undefined]>
    IsRecursive(): boolean
  }
  const Navigable: {}
}
