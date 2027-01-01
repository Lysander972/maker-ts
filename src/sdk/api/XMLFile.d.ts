/** @noSelf */
declare module 'maker/internal' {
  interface XMLFile extends Omit<
    Resource,
    | 'FromString'
    | 'CreateRoot'
    | 'GetOrCreateRoot'
    | 'GetRoot'
    | 'ToString'
    | 'Patch'
    | 'Patch'
    | 'Save'
  > {
    FromString(source: string): boolean
    CreateRoot(name?: string): XMLElement
    GetOrCreateRoot(name?: string): XMLElement
    GetRoot(name?: string): XMLElement
    ToString(indentation?: string): string
    Patch(patchFile: XMLFile): LuaMultiReturn<[undefined]>
    Patch(patchElement: XMLElement): LuaMultiReturn<[undefined]>
    Save(fileName: string, indentation?: string): boolean
  }
  const XMLFile: {
    (): XMLFile
    /** @noSelf */
    'new'(): XMLFile
  }
}
