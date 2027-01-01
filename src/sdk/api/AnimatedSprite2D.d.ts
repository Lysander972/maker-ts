/** @noSelf */
declare module 'maker/internal' {
  /** LoopMode2D enum values */
  type LoopMode2D = number
  const LM_DEFAULT: LoopMode2D
  const LM_FORCE_LOOPED: LoopMode2D
  const LM_FORCE_CLAMPED: LoopMode2D
  interface AnimatedSprite2D extends Omit<
    StaticSprite2D,
    | 'speed'
    | 'entity'
    | 'animation'
    | 'animationSet'
    | 'loopMode'
    | 'SetAnimationSet'
    | 'SetEntity'
    | 'SetAnimation'
    | 'SetLoopMode'
    | 'SetSpeed'
    | 'GetAnimationSet'
    | 'GetEntity'
    | 'GetAnimation'
    | 'GetLoopMode'
    | 'GetSpeed'
  > {
    speed: number
    entity: string
    animation: string
    animationSet: AnimationSet2D
    loopMode: LoopMode2D
    SetAnimationSet(animationSet: AnimationSet2D): LuaMultiReturn<[undefined]>
    SetEntity(entity: string): LuaMultiReturn<[undefined]>
    SetAnimation(name: string, loopMode?: LoopMode2D): LuaMultiReturn<[undefined]>
    SetLoopMode(loopMode: LoopMode2D): LuaMultiReturn<[undefined]>
    SetSpeed(speed: number): LuaMultiReturn<[undefined]>
    GetAnimationSet(): AnimationSet2D
    GetEntity(): string
    GetAnimation(): string
    GetLoopMode(): LoopMode2D
    GetSpeed(): number
  }
  const AnimatedSprite2D: {}
}
