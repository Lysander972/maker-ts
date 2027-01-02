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
    /** local lx, ly = bone:WorldToLocal(worldX, worldY) */
    WorldToLocal(worldX: number, worldY: number): LuaMultiReturn<[undefined]>
    /** local wx, wy = bone:LocalToWorld(localX, localY) */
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
    /** local r, g, b, a = slot:GetColor() */
    GetColor(): LuaMultiReturn<[undefined]>
    /** slot:SetColor(r, g, b, a) — values 0.0-1.0 */
    SetColor(r: number, g: number, b: number, a: number): LuaMultiReturn<[undefined]>
    /** local r, g, b = slot:GetDarkColor() */
    GetDarkColor(): LuaMultiReturn<[undefined]>
    /** slot:SetDarkColor(r, g, b) — values 0.0-1.0 */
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
    /**
     * instance:SetColor(r, g, b, a) — values 0.0-1.0
     * @param a - Alpha; defaults to 1 (fully opaque)
     */
    SetColor(r: number, g: number, b: number, a?: number): LuaMultiReturn<[undefined]>
    /** local r, g, b, a = instance:GetColor() */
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
    /** instance:SetCompleteListener(function(trackIndex, animName) end) */
    SetCompleteListener(
      fn: (this: void, ...args: unknown[]) => unknown,
    ): LuaMultiReturn<[undefined]>
    /** instance:SetStartListener(function(trackIndex, animName) end) */
    SetStartListener(fn: (this: void, ...args: unknown[]) => unknown): LuaMultiReturn<[undefined]>
    /** instance:SetEndListener(function(trackIndex, animName) end) */
    SetEndListener(fn: (this: void, ...args: unknown[]) => unknown): LuaMultiReturn<[undefined]>
    /** instance:SetDisposeListener(function(trackIndex, animName) end) */
    SetDisposeListener(fn: (this: void, ...args: unknown[]) => unknown): LuaMultiReturn<[undefined]>
    /** instance:SetEventListener(function(trackIndex, eventName, intVal, floatVal, strVal) end) */
    SetEventListener(fn: (this: void, ...args: unknown[]) => unknown): LuaMultiReturn<[undefined]>
  }
  const SpineInstance: {}
  /**
   * Create a new SpineInstance.
   * @param ctx - NanoVG context (used only for context acquisition, not stored)
   * @returns SpineInstance object
   */
  function nvgSpineCreate(ctx: NVGContextWrapper): SpineInstance
  /**
   * Render a SpineInstance into the NanoVG command queue.
   * Must be called between nvgBeginFrame/nvgEndFrame.
   * @param ctx - NanoVG context
   * @param instance - SpineInstance to render
   */
  function nvgSpineRender(
    ctx: NVGContextWrapper,
    instance: SpineInstance,
  ): LuaMultiReturn<[undefined]>
  /**
   * Get NanoVG render stats from last frame.
   * @returns drawCalls, vertexCount
   */
  function nvgGetRenderStats(ctx: NVGContextWrapper): number
}
