import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/SkyLightCapture
// --- SkyCaptureUpdateMode enum values
// ---@alias SkyCaptureUpdateMode integer
// ---@type SkyCaptureUpdateMode
// ---@type SkyCaptureUpdateMode
// ---@type SkyCaptureUpdateMode
// --- SkyCaptureSource enum values
// ---@alias SkyCaptureSource integer
// ---@type SkyCaptureSource
// ---@type SkyCaptureSource
// ---@class SkyLightCapture : Component
// ---@field includeClouds boolean
// ---@field skybox Skybox
// ---@field captureSource SkyCaptureSource
// ---@field resolution integer
// ---@field timeSliced boolean
// ---@field updateMode SkyCaptureUpdateMode
// ---@field minCaptureInterval number
// ---@field viewMask integer
// ---@field capturedCubemap TextureCube
// ---@field ready boolean
// ---@field capturing boolean
// ---@field completedCaptures integer
// ---@field supported boolean
// --- Include frozen scene clouds in sky captures; default false. With the Skybox source the clouds are composited
// --- over the sky in the frames after it, and need an active SkyAtmosphere (otherwise only the sky is captured).
// ---@param enable boolean
// ---@return nil
// --- Return whether captures include clouds.
// ---@return boolean
// --- Select skybox (default) or active atmosphere. Atmosphere freezes its parameters, lights, LUTs and node
// --- position for each capture. It excludes solar disks and local fog; clouds are included only when IncludeClouds is enabled.
// --- A Skybox whose sky material reads SkyAtmosphere is evaluated at the node position without light disks; without an
// --- active atmosphere nothing is published.
// --- A missing source never falls back.
// ---@param source SkyCaptureSource Radiance source
// ---@return nil
// --- Return the explicit radiance source.
// ---@return SkyCaptureSource
// --- Set the skybox to capture; nil captures the enabled Skybox in the scene inside the view mask.
// --- Keep exactly one enabled skybox inside the view mask: with more, all of them are drawn into the capture,
// --- only one (unspecified which) is watched for changes, and a warning is logged.
// ---@param skybox Skybox|nil Skybox to capture
// ---@return nil
// --- Set the capture face size: a power of two in 16..256, rounded up and clamped. Default 128 (64 on mobile).
// ---@param resolution integer Face size in pixels
// ---@return nil
// --- Spread a capture over several frames (default true) or finish it as soon as the sky has rendered.
// ---@param enable boolean Whether captures are time-sliced
// ---@return nil
// --- Set when captures start. Default SKY_CAPTURE_ON_CHANGE: captures when the sky material, its
// --- parameters or textures change (skies whose shader reads TIME count as always changing), at most every
// --- minCaptureInterval seconds.
// ---@param mode SkyCaptureUpdateMode Update mode
// ---@return nil
// --- Set the minimum seconds between capture starts in ON_CHANGE mode (>= 0, default 0.25). Throttles skies
// --- that change every frame; changes made while waiting are not lost. 0 recaptures back to back.
// ---@param seconds number Minimum interval in seconds
// ---@return nil
// --- Set the view mask of the capture cameras (default all bits). Only skyboxes whose viewMask intersects it
// --- are captured; use the main camera's viewMask to capture the sky that camera sees.
// ---@param mask integer View mask
// ---@return nil
// --- Request a capture, e.g. after rewriting a sky texture with SetData. Ignores the minimum interval;
// --- starts after a running capture. A failed capture (e.g. a sky shader that does not compile) is not retried
// --- automatically until the sky changes; call this to retry.
// ---@return nil
// ---@return Skybox
// ---@return integer
// ---@return boolean
// ---@return SkyCaptureUpdateMode
// ---@return number
// ---@return integer
// --- Latest published prefiltered cubemap, or nil before the first capture completes.
// ---@return TextureCube|nil cubemap Published cubemap
// --- Whether the diffuse SH comes from the capture (false when the device cannot read textures back).
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return integer
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'SkyCaptureUpdateMode',
      documentation: 'SkyCaptureUpdateMode enum values',
      invocation: 'global',
      declaration: 'SkyCaptureUpdateMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'SKY_CAPTURE_MANUAL',
      documentation: '',
      invocation: 'global',
      declaration: 'SKY_CAPTURE_MANUAL = 0',
      annotations: ['@type SkyCaptureUpdateMode'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'SKY_CAPTURE_ON_CHANGE',
      documentation: '',
      invocation: 'global',
      declaration: 'SKY_CAPTURE_ON_CHANGE = SKY_CAPTURE_ON_CHANGE',
      annotations: ['@type SkyCaptureUpdateMode'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'SKY_CAPTURE_CONTINUOUS',
      documentation: '',
      invocation: 'global',
      declaration: 'SKY_CAPTURE_CONTINUOUS = SKY_CAPTURE_CONTINUOUS',
      annotations: ['@type SkyCaptureUpdateMode'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 16,
      kind: 'alias',
      owner: '',
      name: 'SkyCaptureSource',
      documentation: 'SkyCaptureSource enum values',
      invocation: 'global',
      declaration: 'SkyCaptureSource integer',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'SKY_CAPTURE_SKYBOX',
      documentation: '',
      invocation: 'global',
      declaration: 'SKY_CAPTURE_SKYBOX = 0',
      annotations: ['@type SkyCaptureSource'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'SKY_CAPTURE_ATMOSPHERE',
      documentation: '',
      invocation: 'global',
      declaration: 'SKY_CAPTURE_ATMOSPHERE = SKY_CAPTURE_ATMOSPHERE',
      annotations: ['@type SkyCaptureSource'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 23,
      kind: 'class',
      owner: '',
      name: 'SkyLightCapture',
      documentation: '',
      invocation: 'global',
      declaration: 'SkyLightCapture : Component',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 24,
      kind: 'field',
      owner: 'SkyLightCapture',
      name: 'includeClouds',
      documentation: '',
      invocation: 'instance',
      declaration: 'includeClouds boolean',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 25,
      kind: 'field',
      owner: 'SkyLightCapture',
      name: 'skybox',
      documentation: '',
      invocation: 'instance',
      declaration: 'skybox Skybox',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 26,
      kind: 'field',
      owner: 'SkyLightCapture',
      name: 'captureSource',
      documentation: '',
      invocation: 'instance',
      declaration: 'captureSource SkyCaptureSource',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 27,
      kind: 'field',
      owner: 'SkyLightCapture',
      name: 'resolution',
      documentation: '',
      invocation: 'instance',
      declaration: 'resolution integer',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 28,
      kind: 'field',
      owner: 'SkyLightCapture',
      name: 'timeSliced',
      documentation: '',
      invocation: 'instance',
      declaration: 'timeSliced boolean',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 29,
      kind: 'field',
      owner: 'SkyLightCapture',
      name: 'updateMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'updateMode SkyCaptureUpdateMode',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 30,
      kind: 'field',
      owner: 'SkyLightCapture',
      name: 'minCaptureInterval',
      documentation: '',
      invocation: 'instance',
      declaration: 'minCaptureInterval number',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 31,
      kind: 'field',
      owner: 'SkyLightCapture',
      name: 'viewMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'viewMask integer',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 32,
      kind: 'field',
      owner: 'SkyLightCapture',
      name: 'capturedCubemap',
      documentation: '',
      invocation: 'instance',
      declaration: 'capturedCubemap TextureCube',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 33,
      kind: 'field',
      owner: 'SkyLightCapture',
      name: 'ready',
      documentation: '',
      invocation: 'instance',
      declaration: 'ready boolean',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 34,
      kind: 'field',
      owner: 'SkyLightCapture',
      name: 'capturing',
      documentation: '',
      invocation: 'instance',
      declaration: 'capturing boolean',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 35,
      kind: 'field',
      owner: 'SkyLightCapture',
      name: 'completedCaptures',
      documentation: '',
      invocation: 'instance',
      declaration: 'completedCaptures integer',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 36,
      kind: 'field',
      owner: 'SkyLightCapture',
      name: 'supported',
      documentation: '',
      invocation: 'instance',
      declaration: 'supported boolean',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 37,
      kind: 'value',
      owner: '',
      name: 'SkyLightCapture',
      documentation: '',
      invocation: 'global',
      declaration: 'SkyLightCapture = {}',
      annotations: [],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 43,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'SetIncludeClouds',
      documentation:
        'Include frozen scene clouds in sky captures; default false. With the Skybox source the clouds are composited\nover the sky in the frames after it, and need an active SkyAtmosphere (otherwise only the sky is captured).',
      invocation: 'instance',
      declaration: 'SkyLightCapture:SetIncludeClouds(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 47,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'GetIncludeClouds',
      documentation: 'Return whether captures include clouds.',
      invocation: 'instance',
      declaration: 'SkyLightCapture:GetIncludeClouds() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 56,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'SetCaptureSource',
      documentation:
        'Select skybox (default) or active atmosphere. Atmosphere freezes its parameters, lights, LUTs and node\nposition for each capture. It excludes solar disks and local fog; clouds are included only when IncludeClouds is enabled.\nA Skybox whose sky material reads SkyAtmosphere is evaluated at the node position without light disks; without an\nactive atmosphere nothing is published.\nA missing source never falls back.',
      invocation: 'instance',
      declaration: 'SkyLightCapture:SetCaptureSource(source) end',
      annotations: ['@param source SkyCaptureSource Radiance source', '@return nil'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 60,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'GetCaptureSource',
      documentation: 'Return the explicit radiance source.',
      invocation: 'instance',
      declaration: 'SkyLightCapture:GetCaptureSource() end',
      annotations: ['@return SkyCaptureSource'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 67,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'SetSkybox',
      documentation:
        'Set the skybox to capture; nil captures the enabled Skybox in the scene inside the view mask.\nKeep exactly one enabled skybox inside the view mask: with more, all of them are drawn into the capture,\nonly one (unspecified which) is watched for changes, and a warning is logged.',
      invocation: 'instance',
      declaration: 'SkyLightCapture:SetSkybox(skybox) end',
      annotations: ['@param skybox Skybox|nil Skybox to capture', '@return nil'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 72,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'SetResolution',
      documentation:
        'Set the capture face size: a power of two in 16..256, rounded up and clamped. Default 128 (64 on mobile).',
      invocation: 'instance',
      declaration: 'SkyLightCapture:SetResolution(resolution) end',
      annotations: ['@param resolution integer Face size in pixels', '@return nil'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 77,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'SetTimeSliced',
      documentation:
        'Spread a capture over several frames (default true) or finish it as soon as the sky has rendered.',
      invocation: 'instance',
      declaration: 'SkyLightCapture:SetTimeSliced(enable) end',
      annotations: ['@param enable boolean Whether captures are time-sliced', '@return nil'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 84,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'SetUpdateMode',
      documentation:
        'Set when captures start. Default SKY_CAPTURE_ON_CHANGE: captures when the sky material, its\nparameters or textures change (skies whose shader reads TIME count as always changing), at most every\nminCaptureInterval seconds.',
      invocation: 'instance',
      declaration: 'SkyLightCapture:SetUpdateMode(mode) end',
      annotations: ['@param mode SkyCaptureUpdateMode Update mode', '@return nil'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 90,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'SetMinCaptureInterval',
      documentation:
        'Set the minimum seconds between capture starts in ON_CHANGE mode (>= 0, default 0.25). Throttles skies\nthat change every frame; changes made while waiting are not lost. 0 recaptures back to back.',
      invocation: 'instance',
      declaration: 'SkyLightCapture:SetMinCaptureInterval(seconds) end',
      annotations: ['@param seconds number Minimum interval in seconds', '@return nil'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 96,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'SetViewMask',
      documentation:
        "Set the view mask of the capture cameras (default all bits). Only skyboxes whose viewMask intersects it\nare captured; use the main camera's viewMask to capture the sky that camera sees.",
      invocation: 'instance',
      declaration: 'SkyLightCapture:SetViewMask(mask) end',
      annotations: ['@param mask integer View mask', '@return nil'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 102,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'RequestCapture',
      documentation:
        'Request a capture, e.g. after rewriting a sky texture with SetData. Ignores the minimum interval;\nstarts after a running capture. A failed capture (e.g. a sky shader that does not compile) is not retried\nautomatically until the sky changes; call this to retry.',
      invocation: 'instance',
      declaration: 'SkyLightCapture:RequestCapture() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 105,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'GetSkybox',
      documentation: '',
      invocation: 'instance',
      declaration: 'SkyLightCapture:GetSkybox() end',
      annotations: ['@return Skybox'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 108,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'GetResolution',
      documentation: '',
      invocation: 'instance',
      declaration: 'SkyLightCapture:GetResolution() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 111,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'GetTimeSliced',
      documentation: '',
      invocation: 'instance',
      declaration: 'SkyLightCapture:GetTimeSliced() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 114,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'GetUpdateMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'SkyLightCapture:GetUpdateMode() end',
      annotations: ['@return SkyCaptureUpdateMode'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 117,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'GetMinCaptureInterval',
      documentation: '',
      invocation: 'instance',
      declaration: 'SkyLightCapture:GetMinCaptureInterval() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 120,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'GetViewMask',
      documentation: '',
      invocation: 'instance',
      declaration: 'SkyLightCapture:GetViewMask() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 124,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'GetCapturedCubemap',
      documentation:
        'Latest published prefiltered cubemap, or nil before the first capture completes.',
      invocation: 'instance',
      declaration: 'SkyLightCapture:GetCapturedCubemap() end',
      annotations: ['@return TextureCube|nil cubemap Published cubemap'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 128,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'HasCapturedSH',
      documentation:
        'Whether the diffuse SH comes from the capture (false when the device cannot read textures back).',
      invocation: 'instance',
      declaration: 'SkyLightCapture:HasCapturedSH() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 131,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'IsReady',
      documentation: '',
      invocation: 'instance',
      declaration: 'SkyLightCapture:IsReady() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 134,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'IsCapturing',
      documentation: '',
      invocation: 'instance',
      declaration: 'SkyLightCapture:IsCapturing() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 137,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'GetCompletedCaptures',
      documentation: '',
      invocation: 'instance',
      declaration: 'SkyLightCapture:GetCompletedCaptures() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/SkyLightCapture.d.lua',
      line: 140,
      kind: 'function',
      owner: 'SkyLightCapture',
      name: 'IsSupported',
      documentation: '',
      invocation: 'instance',
      declaration: 'SkyLightCapture:IsSupported() end',
      annotations: ['@return boolean'],
    },
  ]
}
