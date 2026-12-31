/** @noSelf */
declare module 'maker/internal' {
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
    ): undefined
    RemoveAttributeAnimation(name: string): undefined
    RemoveAttributeAnimation(attributeAnimation: ValueAnimation): undefined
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
