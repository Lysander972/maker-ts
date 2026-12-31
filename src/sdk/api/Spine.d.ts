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
    SetX(x: number): undefined
    SetY(y: number): undefined
    GetRotation(): number
    SetRotation(degrees: number): undefined
    GetScaleX(): number
    GetScaleY(): number
    SetScaleX(sx: number): undefined
    SetScaleY(sy: number): undefined
    GetWorldX(): number
    GetWorldY(): number
    GetWorldRotation(): number
    GetWorldScaleX(): number
    GetWorldScaleY(): number
    SetAppliedValid(valid: boolean): undefined
    IsActive(): boolean
    GetParent(): SpineBone
    WorldToLocal(worldX: number, worldY: number): undefined
    LocalToWorld(localX: number, localY: number): undefined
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
    GetColor(): undefined
    SetColor(r: number, g: number, b: number, a: number): undefined
    GetDarkColor(): undefined
    SetDarkColor(r: number, g: number, b: number): undefined
    SetToSetupPose(): undefined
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
    Unload(): undefined
    Update(dt: number): undefined
    UpdateWorldTransform(): undefined
    SetAnimation(trackIndex: number, name: string, loop: boolean): boolean
    AddAnimation(trackIndex: number, name: string, loop: boolean, delay: number): boolean
    SetEmptyAnimation(trackIndex: number, mixDuration: number): undefined
    AddEmptyAnimation(trackIndex: number, mixDuration: number, delay: number): undefined
    ClearTrack(trackIndex: number): undefined
    ClearTracks(): undefined
    SetDefaultMix(duration: number): undefined
    SetSpeed(speed: number): undefined
    GetSpeed(): number
    SetTimeScale(timeScale: number): undefined
    GetTimeScale(): number
    SetFlipX(flip: boolean): undefined
    SetFlipY(flip: boolean): undefined
    SetSkin(skinName: string): undefined
    SetToSetupPose(): undefined
    SetBonesToSetupPose(): undefined
    SetSlotsToSetupPose(): undefined
    SetPosition(x: number, y: number): undefined
    SetScale(scaleX: number, scaleY: number): undefined
    FindBone(name: string): SpineBone
    FindSlot(name: string): SpineSlot
    SetColor(r: number, g: number, b: number, a?: number): undefined
    GetColor(): undefined
    GetDataWidth(): number
    GetDataHeight(): number
    GetDataX(): number
    GetDataY(): number
    IsLoaded(): boolean
    IsAnimationComplete(trackIndex: number): boolean
    GetTrackTime(trackIndex: number): number
    GetAnimationDuration(trackIndex: number): number
    GetTrackAlpha(trackIndex: number): number
    SetTrackAlpha(trackIndex: number, alpha: number): undefined
    SetPremultipliedAlpha(pma: boolean): undefined
    IsPremultipliedAlpha(): boolean
    GetAnimationNames(): ReadonlyArray<string>
    GetSkinNames(): ReadonlyArray<string>
    GetBoneNames(): ReadonlyArray<string>
    GetSlotNames(): ReadonlyArray<string>
    SetAttachment(slotName: string, attachmentName: string): undefined
    SetMix(fromAnim: string, toAnim: string, duration: number): undefined
    SetCompleteListener(fn: (...args: unknown[]) => unknown): undefined
    SetStartListener(fn: (...args: unknown[]) => unknown): undefined
    SetEndListener(fn: (...args: unknown[]) => unknown): undefined
    SetDisposeListener(fn: (...args: unknown[]) => unknown): undefined
    SetEventListener(fn: (...args: unknown[]) => unknown): undefined
  }
  const SpineInstance: {}
  function nvgSpineCreate(ctx: NVGContextWrapper): SpineInstance
  function nvgSpineRender(ctx: NVGContextWrapper, instance: SpineInstance): undefined
  function nvgGetRenderStats(ctx: NVGContextWrapper): number
}
