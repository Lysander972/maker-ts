/** @noSelf */
declare module 'maker/internal' {
  interface XMLElement {
    EMPTY: XMLElement
    null: boolean
    name: string
    parent: XMLElement
    value: string
    numAttributes: number
    file: XMLFile
    AppendChild(element: XMLElement, asCopy: boolean): boolean
    CreateChild(name: string): XMLElement
    GetOrCreateChild(name: string): XMLElement
    RemoveChild(element: XMLElement): boolean
    RemoveChild(name: string): boolean
    RemoveChildren(name?: string): boolean
    RemoveAttribute(name?: string): boolean
    Remove(): boolean
    SetValue(value: string): boolean
    SetAttribute(name: string, value: string): boolean
    SetAttribute(value: string): boolean
    SetBool(name: string, value: boolean): boolean
    SetBoundingBox(value: BoundingBox): boolean
    SetColor(name: string, value: Color): boolean
    SetFloat(name: string, value: number): boolean
    SetDouble(name: string, value: number): boolean
    SetUInt(name: string, value: number): boolean
    SetInt(name: string, value: number): boolean
    SetUInt64(name: string, value: number): boolean
    SetInt64(name: string, value: number): boolean
    SetIntRect(name: string, value: IntRect): boolean
    SetIntVector2(name: string, value: IntVector2): boolean
    SetIntVector3(name: string, value: IntVector3): boolean
    SetRect(name: string, value: Rect): boolean
    SetQuaternion(name: string, value: Quaternion): boolean
    SetString(name: string, value: string): boolean
    SetVariant(value: VariantInput): boolean
    SetVariantValue(value: VariantInput): boolean
    SetResourceRef(value: ResourceRef): boolean
    SetResourceRefList(value: ResourceRefList): boolean
    SetVector2(name: string, value: Vector2): boolean
    SetVector3(name: string, value: Vector3): boolean
    SetVector4(name: string, value: Vector4): boolean
    SetVectorVariant(name: string, value: VariantInput): boolean
    SetMatrix3(name: string, value: Matrix3): boolean
    SetMatrix3x4(name: string, value: Matrix3x4): boolean
    SetMatrix4(name: string, value: Matrix4): boolean
    IsNull(): boolean
    NotNull(): boolean
    GetName(): string
    HasChild(name: string): boolean
    GetChild(name?: string): XMLElement
    GetNext(name?: string): XMLElement
    GetParent(): XMLElement
    GetNumAttributes(): number
    HasAttribute(name: string): boolean
    GetValue(): string
    GetAttribute(name?: string): string
    GetAttributeLower(name: string): string
    GetAttributeUpper(name: string): string
    GetAttributeNames(): ReadonlyArray<string>
    GetBool(name: string): boolean
    GetBoundingBox(): BoundingBox
    GetColor(name: string): Color
    GetFloat(name: string): number
    GetDouble(name: string): number
    GetUInt(name: string): number
    GetInt(name: string): number
    GetUInt64(name: string): number
    GetInt64(name: string): number
    GetIntRect(name: string): IntRect
    GetIntVector2(name: string): IntVector2
    GetIntVector3(name: string): IntVector3
    GetRect(name: string): Rect
    GetQuaternion(name: string): Quaternion
    GetVariant(): Variant
    GetVariantValue(type: VariantType): Variant
    GetResourceRef(): ResourceRef
    GetResourceRefList(): ResourceRefList
    GetVariantMap(): VariantMap
    GetVector2(name: string): Vector2
    GetVector3(name: string): Vector3
    GetVector4(name: string): Vector4
    GetVector(name: string): Vector4
    GetMatrix3(name: string): Matrix3
    GetMatrix3x4(name: string): Matrix3x4
    GetMatrix4(name: string): Matrix4
    GetFile(): XMLFile
  }
  const XMLElement: {}
}
