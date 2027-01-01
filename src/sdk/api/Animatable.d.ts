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
    SetAnimationEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    SetAnimationTime(time: number): LuaMultiReturn<[undefined]>
    SetObjectAnimation(objectAnimation: ObjectAnimation): LuaMultiReturn<[undefined]>
    SetAttributeAnimation(
      name: string,
      attributeAnimation: ValueAnimation,
      wrapMode?: WrapMode,
      speed?: number,
    ): LuaMultiReturn<[undefined]>
    SetAttributeAnimationWrapMode(name: string, wrapMode: WrapMode): LuaMultiReturn<[undefined]>
    SetAttributeAnimationSpeed(name: string, speed: number): LuaMultiReturn<[undefined]>
    SetAttributeAnimationTime(name: string, time: number): LuaMultiReturn<[undefined]>
    RemoveObjectAnimation(): LuaMultiReturn<[undefined]>
    RemoveAttributeAnimation(name: string): LuaMultiReturn<[undefined]>
    GetAnimationEnabled(): boolean
    GetObjectAnimation(): ObjectAnimation
    GetAttributeAnimation(name: string): ValueAnimation
    GetAttributeAnimationWrapMode(name: string): WrapMode
    GetAttributeAnimationSpeed(name: string): number
    GetAttributeAnimationTime(name: string): number
  }
  const Animatable: {}
}
