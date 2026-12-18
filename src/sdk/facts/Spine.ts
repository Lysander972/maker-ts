import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/Spine
// ---@class SpineBone : RefCounted
// ---@return boolean
// ---@return string
// ---@return number
// ---@return number
// ---@param x number
// ---@return nil
// ---@param y number
// ---@return nil
// ---@return number
// ---@param degrees number
// ---@return nil
// ---@return number
// ---@return number
// ---@param sx number
// ---@return nil
// ---@param sy number
// ---@return nil
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@param valid boolean
// ---@return nil
// ---@return boolean
// ---@return SpineBone
// --- local lx, ly = bone:WorldToLocal(worldX, worldY)
// ---@param worldX number
// ---@param worldY number
// ---@return nil
// --- local wx, wy = bone:LocalToWorld(localX, localY)
// ---@param localX number
// ---@param localY number
// ---@return nil
// ---@class SpineSlot : RefCounted
// ---@return boolean
// ---@return string
// ---@return SpineBone
// ---@return boolean
// --- local r, g, b, a = slot:GetColor()
// ---@return nil
// --- slot:SetColor(r, g, b, a) — values 0.0-1.0
// ---@param r number
// ---@param g number
// ---@param b number
// ---@param a number
// ---@return nil
// --- local r, g, b = slot:GetDarkColor()
// ---@return nil
// --- slot:SetDarkColor(r, g, b) — values 0.0-1.0
// ---@param r number
// ---@param g number
// ---@param b number
// ---@return nil
// ---@return nil
// ---@class SpineInstance : Object
// ---@param skeletonPath string
// ---@return boolean
// ---@return nil
// ---@param dt number
// ---@return nil
// ---@return nil
// ---@param trackIndex integer
// ---@param name string
// ---@param loop boolean
// ---@return boolean
// ---@param trackIndex integer
// ---@param name string
// ---@param loop boolean
// ---@param delay number
// ---@return boolean
// ---@param trackIndex integer
// ---@param mixDuration number
// ---@return nil
// ---@param trackIndex integer
// ---@param mixDuration number
// ---@param delay number
// ---@return nil
// ---@param trackIndex integer
// ---@return nil
// ---@return nil
// ---@param duration number
// ---@return nil
// ---@param speed number
// ---@return nil
// ---@return number
// ---@param timeScale number
// ---@return nil
// ---@return number
// ---@param flip boolean
// ---@return nil
// ---@param flip boolean
// ---@return nil
// ---@param skinName string
// ---@return nil
// ---@return nil
// ---@return nil
// ---@return nil
// ---@param x number
// ---@param y number
// ---@return nil
// ---@param scaleX number
// ---@param scaleY number
// ---@return nil
// ---@param name string
// ---@return SpineBone
// ---@param name string
// ---@return SpineSlot
// --- instance:SetColor(r, g, b, a) — values 0.0-1.0
// ---@param r number
// ---@param g number
// ---@param b number
// ---@param a? number Alpha; defaults to 1 (fully opaque)
// ---@return nil
// --- local r, g, b, a = instance:GetColor()
// ---@return nil
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return boolean
// ---@param trackIndex integer
// ---@return boolean
// ---@param trackIndex integer
// ---@return number
// ---@param trackIndex integer
// ---@return number
// ---@param trackIndex integer
// ---@return number
// ---@param trackIndex integer
// ---@param alpha number
// ---@return nil
// ---@param pma boolean
// ---@return nil
// ---@return boolean
// ---@return string[]
// ---@return string[]
// ---@return string[]
// ---@return string[]
// ---@param slotName string
// ---@param attachmentName string
// ---@return nil
// ---@param fromAnim string
// ---@param toAnim string
// ---@param duration number
// ---@return nil
// --- instance:SetCompleteListener(function(trackIndex, animName) end)
// ---@param fn lua_Function
// ---@return nil
// --- instance:SetStartListener(function(trackIndex, animName) end)
// ---@param fn lua_Function
// ---@return nil
// --- instance:SetEndListener(function(trackIndex, animName) end)
// ---@param fn lua_Function
// ---@return nil
// --- instance:SetDisposeListener(function(trackIndex, animName) end)
// ---@param fn lua_Function
// ---@return nil
// --- instance:SetEventListener(function(trackIndex, eventName, intVal, floatVal, strVal) end)
// ---@param fn lua_Function
// ---@return nil
// -- Global functions
// --- Create a new SpineInstance.
// ---@param ctx NVGContextWrapper NanoVG context (used only for context acquisition, not stored)
// ---@return SpineInstance # SpineInstance object
// --- Render a SpineInstance into the NanoVG command queue.
// --- Must be called between nvgBeginFrame/nvgEndFrame.
// ---@param ctx NVGContextWrapper NanoVG context
// ---@param instance SpineInstance SpineInstance to render
// ---@return nil
// --- Get NanoVG render stats from last frame.
// ---@param ctx NVGContextWrapper
// ---@return integer # drawCalls, vertexCount
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Spine.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'SpineBone',
      documentation: '',
      invocation: 'global',
      declaration: 'SpineBone : RefCounted',
      annotations: [],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 6,
      kind: 'value',
      owner: '',
      name: 'SpineBone',
      documentation: '',
      invocation: 'global',
      declaration: 'SpineBone = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 9,
      kind: 'function',
      owner: 'SpineBone',
      name: 'IsValid',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:IsValid() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 12,
      kind: 'function',
      owner: 'SpineBone',
      name: 'GetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:GetName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 15,
      kind: 'function',
      owner: 'SpineBone',
      name: 'GetX',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:GetX() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 18,
      kind: 'function',
      owner: 'SpineBone',
      name: 'GetY',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:GetY() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 22,
      kind: 'function',
      owner: 'SpineBone',
      name: 'SetX',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:SetX(x) end',
      annotations: ['@param x number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 26,
      kind: 'function',
      owner: 'SpineBone',
      name: 'SetY',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:SetY(y) end',
      annotations: ['@param y number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 29,
      kind: 'function',
      owner: 'SpineBone',
      name: 'GetRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:GetRotation() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 33,
      kind: 'function',
      owner: 'SpineBone',
      name: 'SetRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:SetRotation(degrees) end',
      annotations: ['@param degrees number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 36,
      kind: 'function',
      owner: 'SpineBone',
      name: 'GetScaleX',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:GetScaleX() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 39,
      kind: 'function',
      owner: 'SpineBone',
      name: 'GetScaleY',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:GetScaleY() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 43,
      kind: 'function',
      owner: 'SpineBone',
      name: 'SetScaleX',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:SetScaleX(sx) end',
      annotations: ['@param sx number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 47,
      kind: 'function',
      owner: 'SpineBone',
      name: 'SetScaleY',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:SetScaleY(sy) end',
      annotations: ['@param sy number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 50,
      kind: 'function',
      owner: 'SpineBone',
      name: 'GetWorldX',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:GetWorldX() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 53,
      kind: 'function',
      owner: 'SpineBone',
      name: 'GetWorldY',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:GetWorldY() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 56,
      kind: 'function',
      owner: 'SpineBone',
      name: 'GetWorldRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:GetWorldRotation() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 59,
      kind: 'function',
      owner: 'SpineBone',
      name: 'GetWorldScaleX',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:GetWorldScaleX() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 62,
      kind: 'function',
      owner: 'SpineBone',
      name: 'GetWorldScaleY',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:GetWorldScaleY() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 66,
      kind: 'function',
      owner: 'SpineBone',
      name: 'SetAppliedValid',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:SetAppliedValid(valid) end',
      annotations: ['@param valid boolean', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 69,
      kind: 'function',
      owner: 'SpineBone',
      name: 'IsActive',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:IsActive() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 72,
      kind: 'function',
      owner: 'SpineBone',
      name: 'GetParent',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineBone:GetParent() end',
      annotations: ['@return SpineBone'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 78,
      kind: 'function',
      owner: 'SpineBone',
      name: 'WorldToLocal',
      documentation: 'local lx, ly = bone:WorldToLocal(worldX, worldY)',
      invocation: 'instance',
      declaration: 'SpineBone:WorldToLocal(worldX, worldY) end',
      annotations: ['@param worldX number', '@param worldY number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 84,
      kind: 'function',
      owner: 'SpineBone',
      name: 'LocalToWorld',
      documentation: 'local wx, wy = bone:LocalToWorld(localX, localY)',
      invocation: 'instance',
      declaration: 'SpineBone:LocalToWorld(localX, localY) end',
      annotations: ['@param localX number', '@param localY number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 87,
      kind: 'class',
      owner: '',
      name: 'SpineSlot',
      documentation: '',
      invocation: 'global',
      declaration: 'SpineSlot : RefCounted',
      annotations: [],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 88,
      kind: 'value',
      owner: '',
      name: 'SpineSlot',
      documentation: '',
      invocation: 'global',
      declaration: 'SpineSlot = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 91,
      kind: 'function',
      owner: 'SpineSlot',
      name: 'IsValid',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineSlot:IsValid() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 94,
      kind: 'function',
      owner: 'SpineSlot',
      name: 'GetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineSlot:GetName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 97,
      kind: 'function',
      owner: 'SpineSlot',
      name: 'GetBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineSlot:GetBone() end',
      annotations: ['@return SpineBone'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 100,
      kind: 'function',
      owner: 'SpineSlot',
      name: 'HasDarkColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineSlot:HasDarkColor() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 104,
      kind: 'function',
      owner: 'SpineSlot',
      name: 'GetColor',
      documentation: 'local r, g, b, a = slot:GetColor()',
      invocation: 'instance',
      declaration: 'SpineSlot:GetColor() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 112,
      kind: 'function',
      owner: 'SpineSlot',
      name: 'SetColor',
      documentation: 'slot:SetColor(r, g, b, a) — values 0.0-1.0',
      invocation: 'instance',
      declaration: 'SpineSlot:SetColor(r, g, b, a) end',
      annotations: [
        '@param r number',
        '@param g number',
        '@param b number',
        '@param a number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 116,
      kind: 'function',
      owner: 'SpineSlot',
      name: 'GetDarkColor',
      documentation: 'local r, g, b = slot:GetDarkColor()',
      invocation: 'instance',
      declaration: 'SpineSlot:GetDarkColor() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 123,
      kind: 'function',
      owner: 'SpineSlot',
      name: 'SetDarkColor',
      documentation: 'slot:SetDarkColor(r, g, b) — values 0.0-1.0',
      invocation: 'instance',
      declaration: 'SpineSlot:SetDarkColor(r, g, b) end',
      annotations: ['@param r number', '@param g number', '@param b number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 126,
      kind: 'function',
      owner: 'SpineSlot',
      name: 'SetToSetupPose',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineSlot:SetToSetupPose() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 129,
      kind: 'class',
      owner: '',
      name: 'SpineInstance',
      documentation: '',
      invocation: 'global',
      declaration: 'SpineInstance : Object',
      annotations: [],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 130,
      kind: 'value',
      owner: '',
      name: 'SpineInstance',
      documentation: '',
      invocation: 'global',
      declaration: 'SpineInstance = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 134,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'Load',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:Load(skeletonPath) end',
      annotations: ['@param skeletonPath string', '@return boolean'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 137,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'Unload',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:Unload() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 141,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'Update',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:Update(dt) end',
      annotations: ['@param dt number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 144,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'UpdateWorldTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:UpdateWorldTransform() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 150,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetAnimation(trackIndex, name, loop) end',
      annotations: [
        '@param trackIndex integer',
        '@param name string',
        '@param loop boolean',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 157,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'AddAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:AddAnimation(trackIndex, name, loop, delay) end',
      annotations: [
        '@param trackIndex integer',
        '@param name string',
        '@param loop boolean',
        '@param delay number',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 162,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetEmptyAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetEmptyAnimation(trackIndex, mixDuration) end',
      annotations: ['@param trackIndex integer', '@param mixDuration number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 168,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'AddEmptyAnimation',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:AddEmptyAnimation(trackIndex, mixDuration, delay) end',
      annotations: [
        '@param trackIndex integer',
        '@param mixDuration number',
        '@param delay number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 172,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'ClearTrack',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:ClearTrack(trackIndex) end',
      annotations: ['@param trackIndex integer', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 175,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'ClearTracks',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:ClearTracks() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 179,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetDefaultMix',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetDefaultMix(duration) end',
      annotations: ['@param duration number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 183,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetSpeed(speed) end',
      annotations: ['@param speed number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 186,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'GetSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:GetSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 190,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetTimeScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetTimeScale(timeScale) end',
      annotations: ['@param timeScale number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 193,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'GetTimeScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:GetTimeScale() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 197,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetFlipX',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetFlipX(flip) end',
      annotations: ['@param flip boolean', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 201,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetFlipY',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetFlipY(flip) end',
      annotations: ['@param flip boolean', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 205,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetSkin',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetSkin(skinName) end',
      annotations: ['@param skinName string', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 208,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetToSetupPose',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetToSetupPose() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 211,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetBonesToSetupPose',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetBonesToSetupPose() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 214,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetSlotsToSetupPose',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetSlotsToSetupPose() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 219,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetPosition(x, y) end',
      annotations: ['@param x number', '@param y number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 224,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetScale(scaleX, scaleY) end',
      annotations: ['@param scaleX number', '@param scaleY number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 228,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'FindBone',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:FindBone(name) end',
      annotations: ['@param name string', '@return SpineBone'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 232,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'FindSlot',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:FindSlot(name) end',
      annotations: ['@param name string', '@return SpineSlot'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 240,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetColor',
      documentation: 'instance:SetColor(r, g, b, a) — values 0.0-1.0',
      invocation: 'instance',
      declaration: 'SpineInstance:SetColor(r, g, b, a) end',
      annotations: [
        '@param r number',
        '@param g number',
        '@param b number',
        '@param a? number Alpha; defaults to 1 (fully opaque)',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 244,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'GetColor',
      documentation: 'local r, g, b, a = instance:GetColor()',
      invocation: 'instance',
      declaration: 'SpineInstance:GetColor() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 247,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'GetDataWidth',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:GetDataWidth() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 250,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'GetDataHeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:GetDataHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 253,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'GetDataX',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:GetDataX() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 256,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'GetDataY',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:GetDataY() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 259,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'IsLoaded',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:IsLoaded() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 263,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'IsAnimationComplete',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:IsAnimationComplete(trackIndex) end',
      annotations: ['@param trackIndex integer', '@return boolean'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 267,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'GetTrackTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:GetTrackTime(trackIndex) end',
      annotations: ['@param trackIndex integer', '@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 271,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'GetAnimationDuration',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:GetAnimationDuration(trackIndex) end',
      annotations: ['@param trackIndex integer', '@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 275,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'GetTrackAlpha',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:GetTrackAlpha(trackIndex) end',
      annotations: ['@param trackIndex integer', '@return number'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 280,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetTrackAlpha',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetTrackAlpha(trackIndex, alpha) end',
      annotations: ['@param trackIndex integer', '@param alpha number', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 284,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetPremultipliedAlpha',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetPremultipliedAlpha(pma) end',
      annotations: ['@param pma boolean', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 287,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'IsPremultipliedAlpha',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:IsPremultipliedAlpha() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 290,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'GetAnimationNames',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:GetAnimationNames() end',
      annotations: ['@return string[]'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 293,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'GetSkinNames',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:GetSkinNames() end',
      annotations: ['@return string[]'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 296,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'GetBoneNames',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:GetBoneNames() end',
      annotations: ['@return string[]'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 299,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'GetSlotNames',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:GetSlotNames() end',
      annotations: ['@return string[]'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 304,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetAttachment',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetAttachment(slotName, attachmentName) end',
      annotations: ['@param slotName string', '@param attachmentName string', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 310,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetMix',
      documentation: '',
      invocation: 'instance',
      declaration: 'SpineInstance:SetMix(fromAnim, toAnim, duration) end',
      annotations: [
        '@param fromAnim string',
        '@param toAnim string',
        '@param duration number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 315,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetCompleteListener',
      documentation: 'instance:SetCompleteListener(function(trackIndex, animName) end)',
      invocation: 'instance',
      declaration: 'SpineInstance:SetCompleteListener(fn) end',
      annotations: ['@param fn lua_Function', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 320,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetStartListener',
      documentation: 'instance:SetStartListener(function(trackIndex, animName) end)',
      invocation: 'instance',
      declaration: 'SpineInstance:SetStartListener(fn) end',
      annotations: ['@param fn lua_Function', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 325,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetEndListener',
      documentation: 'instance:SetEndListener(function(trackIndex, animName) end)',
      invocation: 'instance',
      declaration: 'SpineInstance:SetEndListener(fn) end',
      annotations: ['@param fn lua_Function', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 330,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetDisposeListener',
      documentation: 'instance:SetDisposeListener(function(trackIndex, animName) end)',
      invocation: 'instance',
      declaration: 'SpineInstance:SetDisposeListener(fn) end',
      annotations: ['@param fn lua_Function', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 335,
      kind: 'function',
      owner: 'SpineInstance',
      name: 'SetEventListener',
      documentation:
        'instance:SetEventListener(function(trackIndex, eventName, intVal, floatVal, strVal) end)',
      invocation: 'instance',
      declaration: 'SpineInstance:SetEventListener(fn) end',
      annotations: ['@param fn lua_Function', '@return nil'],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 342,
      kind: 'function',
      owner: '',
      name: 'nvgSpineCreate',
      documentation: 'Create a new SpineInstance.',
      invocation: 'global',
      declaration: 'nvgSpineCreate(ctx) end',
      annotations: [
        '@param ctx NVGContextWrapper NanoVG context (used only for context acquisition, not stored)',
        '@return SpineInstance # SpineInstance object',
      ],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 349,
      kind: 'function',
      owner: '',
      name: 'nvgSpineRender',
      documentation:
        'Render a SpineInstance into the NanoVG command queue.\nMust be called between nvgBeginFrame/nvgEndFrame.',
      invocation: 'global',
      declaration: 'nvgSpineRender(ctx, instance) end',
      annotations: [
        '@param ctx NVGContextWrapper NanoVG context',
        '@param instance SpineInstance SpineInstance to render',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Spine.d.lua',
      line: 354,
      kind: 'function',
      owner: '',
      name: 'nvgGetRenderStats',
      documentation: 'Get NanoVG render stats from last frame.',
      invocation: 'global',
      declaration: 'nvgGetRenderStats(ctx) end',
      annotations: ['@param ctx NVGContextWrapper', '@return integer # drawCalls, vertexCount'],
    },
  ]
}
