/** @noSelf */
declare module 'maker/internal' {
  interface SpineBone extends Omit<
    RefCounted,
    | 'IsValid'
    | 'GetName'
    | 'GetX'
    | 'GetY'
    | 'SetX'
    | 'SetY'
    | 'GetRotation'
    | 'SetRotation'
    | 'GetScaleX'
    | 'GetScaleY'
    | 'SetScaleX'
    | 'SetScaleY'
    | 'GetWorldX'
    | 'GetWorldY'
    | 'GetWorldRotation'
    | 'GetWorldScaleX'
    | 'GetWorldScaleY'
    | 'SetAppliedValid'
    | 'IsActive'
    | 'GetParent'
    | 'WorldToLocal'
    | 'LocalToWorld'
  > {
    IsValid(): boolean
    GetName(): string
    GetX(): number
    GetY(): number
    SetX(x: number): LuaMultiReturn<[undefined]>
    SetY(y: number): LuaMultiReturn<[undefined]>
    GetRotation(): number
    SetRotation(degrees: number): LuaMultiReturn<[undefined]>
    GetScaleX(): number
    GetScaleY(): number
    SetScaleX(sx: number): LuaMultiReturn<[undefined]>
    SetScaleY(sy: number): LuaMultiReturn<[undefined]>
    GetWorldX(): number
    GetWorldY(): number
    GetWorldRotation(): number
    GetWorldScaleX(): number
    GetWorldScaleY(): number
    SetAppliedValid(valid: boolean): LuaMultiReturn<[undefined]>
    IsActive(): boolean
    GetParent(): SpineBone
    WorldToLocal(worldX: number, worldY: number): LuaMultiReturn<[undefined]>
    LocalToWorld(localX: number, localY: number): LuaMultiReturn<[undefined]>
  }
  const SpineBone: {}
  interface SpineSlot extends Omit<
    RefCounted,
    | 'IsValid'
    | 'GetName'
    | 'GetBone'
    | 'HasDarkColor'
    | 'GetColor'
    | 'SetColor'
    | 'GetDarkColor'
    | 'SetDarkColor'
    | 'SetToSetupPose'
  > {
    IsValid(): boolean
    GetName(): string
    GetBone(): SpineBone
    HasDarkColor(): boolean
    GetColor(): LuaMultiReturn<[undefined]>
    SetColor(r: number, g: number, b: number, a: number): LuaMultiReturn<[undefined]>
    GetDarkColor(): LuaMultiReturn<[undefined]>
    SetDarkColor(r: number, g: number, b: number): LuaMultiReturn<[undefined]>
    SetToSetupPose(): LuaMultiReturn<[undefined]>
  }
  const SpineSlot: {}
  interface SpineInstance extends Omit<
    Object,
    | 'Load'
    | 'Unload'
    | 'Update'
    | 'UpdateWorldTransform'
    | 'SetAnimation'
    | 'AddAnimation'
    | 'SetEmptyAnimation'
    | 'AddEmptyAnimation'
    | 'ClearTrack'
    | 'ClearTracks'
    | 'SetDefaultMix'
    | 'SetSpeed'
    | 'GetSpeed'
    | 'SetTimeScale'
    | 'GetTimeScale'
    | 'SetFlipX'
    | 'SetFlipY'
    | 'SetSkin'
    | 'SetToSetupPose'
    | 'SetBonesToSetupPose'
    | 'SetSlotsToSetupPose'
    | 'SetPosition'
    | 'SetScale'
    | 'FindBone'
    | 'FindSlot'
    | 'SetColor'
    | 'GetColor'
    | 'GetDataWidth'
    | 'GetDataHeight'
    | 'GetDataX'
    | 'GetDataY'
    | 'IsLoaded'
    | 'IsAnimationComplete'
    | 'GetTrackTime'
    | 'GetAnimationDuration'
    | 'GetTrackAlpha'
    | 'SetTrackAlpha'
    | 'SetPremultipliedAlpha'
    | 'IsPremultipliedAlpha'
    | 'GetAnimationNames'
    | 'GetSkinNames'
    | 'GetBoneNames'
    | 'GetSlotNames'
    | 'SetAttachment'
    | 'SetMix'
    | 'SetCompleteListener'
    | 'SetStartListener'
    | 'SetEndListener'
    | 'SetDisposeListener'
    | 'SetEventListener'
  > {
    Load(skeletonPath: string): boolean
    Unload(): LuaMultiReturn<[undefined]>
    Update(dt: number): LuaMultiReturn<[undefined]>
    UpdateWorldTransform(): LuaMultiReturn<[undefined]>
    SetAnimation(trackIndex: number, name: string, loop: boolean): boolean
    AddAnimation(trackIndex: number, name: string, loop: boolean, delay: number): boolean
    SetEmptyAnimation(trackIndex: number, mixDuration: number): LuaMultiReturn<[undefined]>
    AddEmptyAnimation(
      trackIndex: number,
      mixDuration: number,
      delay: number,
    ): LuaMultiReturn<[undefined]>
    ClearTrack(trackIndex: number): LuaMultiReturn<[undefined]>
    ClearTracks(): LuaMultiReturn<[undefined]>
    SetDefaultMix(duration: number): LuaMultiReturn<[undefined]>
    SetSpeed(speed: number): LuaMultiReturn<[undefined]>
    GetSpeed(): number
    SetTimeScale(timeScale: number): LuaMultiReturn<[undefined]>
    GetTimeScale(): number
    SetFlipX(flip: boolean): LuaMultiReturn<[undefined]>
    SetFlipY(flip: boolean): LuaMultiReturn<[undefined]>
    SetSkin(skinName: string): LuaMultiReturn<[undefined]>
    SetToSetupPose(): LuaMultiReturn<[undefined]>
    SetBonesToSetupPose(): LuaMultiReturn<[undefined]>
    SetSlotsToSetupPose(): LuaMultiReturn<[undefined]>
    SetPosition(x: number, y: number): LuaMultiReturn<[undefined]>
    SetScale(scaleX: number, scaleY: number): LuaMultiReturn<[undefined]>
    FindBone(name: string): SpineBone
    FindSlot(name: string): SpineSlot
    SetColor(r: number, g: number, b: number, a?: number): LuaMultiReturn<[undefined]>
    GetColor(): LuaMultiReturn<[undefined]>
    GetDataWidth(): number
    GetDataHeight(): number
    GetDataX(): number
    GetDataY(): number
    IsLoaded(): boolean
    IsAnimationComplete(trackIndex: number): boolean
    GetTrackTime(trackIndex: number): number
    GetAnimationDuration(trackIndex: number): number
    GetTrackAlpha(trackIndex: number): number
    SetTrackAlpha(trackIndex: number, alpha: number): LuaMultiReturn<[undefined]>
    SetPremultipliedAlpha(pma: boolean): LuaMultiReturn<[undefined]>
    IsPremultipliedAlpha(): boolean
    GetAnimationNames(): ReadonlyArray<string>
    GetSkinNames(): ReadonlyArray<string>
    GetBoneNames(): ReadonlyArray<string>
    GetSlotNames(): ReadonlyArray<string>
    SetAttachment(slotName: string, attachmentName: string): LuaMultiReturn<[undefined]>
    SetMix(fromAnim: string, toAnim: string, duration: number): LuaMultiReturn<[undefined]>
    SetCompleteListener(fn: (...args: unknown[]) => unknown): LuaMultiReturn<[undefined]>
    SetStartListener(fn: (...args: unknown[]) => unknown): LuaMultiReturn<[undefined]>
    SetEndListener(fn: (...args: unknown[]) => unknown): LuaMultiReturn<[undefined]>
    SetDisposeListener(fn: (...args: unknown[]) => unknown): LuaMultiReturn<[undefined]>
    SetEventListener(fn: (...args: unknown[]) => unknown): LuaMultiReturn<[undefined]>
  }
  const SpineInstance: {}
  function nvgSpineCreate(ctx: NVGContextWrapper): SpineInstance
  function nvgSpineRender(
    ctx: NVGContextWrapper,
    instance: SpineInstance,
  ): LuaMultiReturn<[undefined]>
  function nvgGetRenderStats(ctx: NVGContextWrapper): number
}
