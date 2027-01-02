/** @noSelf */
declare module 'maker/internal' {
  interface JSONFile extends Omit<Resource, 'FromString' | 'ToString' | 'GetRoot' | 'Save'> {
    FromString(source: string): boolean
    ToString(indendation?: string): string
    /** @returns const */
    GetRoot(): ConstJSONValue
    Save(fileName: string, indentation?: string): boolean
  }
  const JSONFile: {
    (): JSONFile
    /** @noSelf */
    'new'(): JSONFile
  }
}
