/** @noSelf */
declare module 'maker/internal' {
  interface PrefabResource extends Omit<Resource, 'GetRootElement' | 'GetXMLFile'> {
    /** Return the prefab's root node element. */
    GetRootElement(): XMLElement
    /** Return the XML resource that owns the prefab definition. */
    GetXMLFile(): XMLFile
  }
  const PrefabResource: {}
}
