/** @noSelf */
declare module 'maker/internal' {
  interface Serializable extends Omit<
    Object,
    | 'temporary'
    | 'SetTemporary'
    | 'IsTemporary'
    | 'SetInterceptNetworkUpdate'
    | 'GetInterceptNetworkUpdate'
    | 'ApplyAttributes'
    | 'GetAttributeInfo'
    | 'SetAttribute'
    | 'SetAttribute'
    | 'GetAttribute'
    | 'GetAttribute'
    | 'GetAttributeDefault'
    | 'GetAttributeDefault'
    | 'GetNumAttributes'
  > {
    temporary: boolean
    SetTemporary(enable: boolean): LuaMultiReturn<[undefined]>
    IsTemporary(): boolean
    SetInterceptNetworkUpdate(attributeName: string, enable: boolean): LuaMultiReturn<[undefined]>
    GetInterceptNetworkUpdate(attributeName: string): boolean
    ApplyAttributes(): LuaMultiReturn<[undefined]>
    GetAttributeInfo(index: number): AttributeInfo
    SetAttribute(index: number, value: VariantInput): boolean
    SetAttribute(name: string, value: VariantInput): boolean
    GetAttribute(index: number): Variant
    GetAttribute(name: string): Variant
    GetAttributeDefault(index: number): Variant
    GetAttributeDefault(name: string): Variant
    GetNumAttributes(): number
  }
  const Serializable: {}
}
