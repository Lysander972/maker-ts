/** @noSelf */
declare module 'maker/internal' {
  interface Animatable extends Omit<
    Serializable,
    | 'animationEnabled'
    | 'objectAnimation'
    | 'SetAnimationEnabled'
    | 'SetAnimationTime'
    | 'SetObjectAnimation'
    | 'SetAttributeAnimation'
    | 'SetAttributeAnimationWrapMode'
    | 'SetAttributeAnimationSpeed'
    | 'SetAttributeAnimationTime'
    | 'RemoveObjectAnimation'
    | 'RemoveAttributeAnimation'
    | 'GetAnimationEnabled'
    | 'GetObjectAnimation'
    | 'GetAttributeAnimation'
    | 'GetAttributeAnimationWrapMode'
    | 'GetAttributeAnimationSpeed'
    | 'GetAttributeAnimationTime'
  > {
    animationEnabled: boolean
    objectAnimation: ObjectAnimation
    SetAnimationEnabled(enable: boolean): undefined
    SetAnimationTime(time: number): undefined
    SetObjectAnimation(objectAnimation: ObjectAnimation): undefined
    SetAttributeAnimation(
      name: string,
      attributeAnimation: ValueAnimation,
      wrapMode?: WrapMode,
      speed?: number,
    ): undefined
    SetAttributeAnimationWrapMode(name: string, wrapMode: WrapMode): undefined
    SetAttributeAnimationSpeed(name: string, speed: number): undefined
    SetAttributeAnimationTime(name: string, time: number): undefined
    RemoveObjectAnimation(): undefined
    RemoveAttributeAnimation(name: string): undefined
    GetAnimationEnabled(): boolean
    GetObjectAnimation(): ObjectAnimation
    GetAttributeAnimation(name: string): ValueAnimation
    GetAttributeAnimationWrapMode(name: string): WrapMode
    GetAttributeAnimationSpeed(name: string): number
    GetAttributeAnimationTime(name: string): number
  }
  const Animatable: {}
}
