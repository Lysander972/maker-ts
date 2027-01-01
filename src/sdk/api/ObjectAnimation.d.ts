/** @noSelf */
declare module 'maker/internal' {
  /** WrapMode enum values */
  type WrapMode = number
  const WM_LOOP: WrapMode
  const WM_ONCE: WrapMode
  const WM_CLAMP: WrapMode
  interface ObjectAnimation extends Omit<
    Resource,
    | 'AddAttributeAnimation'
    | 'RemoveAttributeAnimation'
    | 'RemoveAttributeAnimation'
    | 'GetAttributeAnimation'
    | 'GetAttributeAnimationWrapMode'
    | 'GetAttributeAnimationSpeed'
  > {
    AddAttributeAnimation(
      name: string,
      attributeAnimation: ValueAnimation,
      wrapMode?: WrapMode,
      speed?: number,
    ): LuaMultiReturn<[undefined]>
    RemoveAttributeAnimation(name: string): LuaMultiReturn<[undefined]>
    RemoveAttributeAnimation(attributeAnimation: ValueAnimation): LuaMultiReturn<[undefined]>
    GetAttributeAnimation(name: string): ValueAnimation
    GetAttributeAnimationWrapMode(name: string): WrapMode
    GetAttributeAnimationSpeed(name: string): number
  }
  const ObjectAnimation: {
    (): ObjectAnimation
    /** @noSelf */
    'new'(): ObjectAnimation
  }
}
