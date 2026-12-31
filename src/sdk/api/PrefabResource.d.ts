/** @noSelf */
declare module 'maker/internal' {
  interface PrefabResource extends Omit<Resource, 'GetRootElement' | 'GetXMLFile'> {
    GetRootElement(): XMLElement
    GetXMLFile(): XMLFile
  }
  const PrefabResource: {}
}
