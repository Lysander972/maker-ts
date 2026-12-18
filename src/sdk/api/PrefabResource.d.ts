/** @noSelf */
declare module 'maker' {
  interface PrefabResource extends Omit<Resource, 'GetRootElement' | 'GetXMLFile'> {
    GetRootElement(): XMLElement
    GetXMLFile(): XMLFile
  }
  const PrefabResource: {}
}
