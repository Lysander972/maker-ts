import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Graphics/Renderer
// ---@class Renderer
// ---@field numViewports integer
// ---@field defaultRenderPath RenderPath
// ---@field defaultTechnique Technique
// ---@field hdrRendering boolean
// ---@field specularLighting boolean
// ---@field drawShadows boolean
// ---@field textureAnisotropy integer
// ---@field textureFilterMode TextureFilterMode
// ---@field textureQuality MaterialQuality
// ---@field materialQuality MaterialQuality
// ---@field shadowMapSize integer
// ---@field shadowQuality ShadowQuality
// ---@field shadowPCFSamples integer
// ---@field shadowSoftness number
// ---@field vsmMultiSample integer
// ---@field reuseShadowMaps boolean
// ---@field temporalShadows boolean
// ---@field temporalShadowMaxAtlases integer
// ---@field temporalShadowMaxBytes integer
// ---@field temporalShadowFarUpdates integer
// ---@field maxShadowMaps integer
// ---@field dynamicInstancing boolean
// ---@field numExtraInstancingBufferElements integer
// ---@field minInstances integer
// ---@field maxSortedInstances integer
// ---@field maxOccluderTriangles integer
// ---@field occlusionBufferSize integer
// ---@field occluderSizeThreshold number
// ---@field threadedOcclusion boolean
// ---@field mobileShadowBiasMul number
// ---@field mobileShadowBiasAdd number
// ---@field mobileNormalOffsetMul number
// ---@field numViews integer
// ---@field numPrimitives integer
// ---@field numBatches integer
// ---@field defaultZone Zone
// ---@field defaultMaterial Material
// ---@field defaultLightRamp Texture2D
// ---@field defaultLightSpot Texture2D
// --- Dump ready atmosphere LUTs as raw float DDS files asynchronously; the output directory must exist.
// --- Returns false while the scene has no matching ready atmosphere version.
// ---@param scene Scene
// ---@param pathPrefix string
// ---@return boolean
// ---@param num integer
// ---@return nil
// ---@param index integer
// ---@param viewport Viewport
// ---@return nil
// ---@param renderPath RenderPath
// ---@return nil
// ---@param file XMLFile
// ---@return nil
// ---@param technique Technique
// ---@return nil
// ---@param enable boolean
// ---@return nil
// --- Limit the shorter side of the main scene view in pixels; zero or negative disables scaling.
// --- Applies next frame, preserves aspect ratio, never supersamples, and leaves UI and explicit texture targets unchanged.
// --- Only viewport 0 rendering to the backbuffer scales, and only when its RenderPath has no renderui commands.
// ---@param pixels integer
// ---@return nil
// --- Return the scene resolution limit; zero means native output resolution.
// ---@return integer
// ---@param enable boolean
// ---@return nil
// ---@param level integer
// ---@return nil
// ---@param mode TextureFilterMode
// ---@return nil
// ---@param quality MaterialQuality
// ---@return nil
// ---@param quality MaterialQuality
// ---@return nil
// ---@param enable boolean
// ---@return nil
// --- Enable clustered spot/point shadows for surfaces and froxel fog. Defaults on for desktop and off for mobile.
// --- The global shadow setting and backend capabilities also determine whether shadows are generated.
// --- Changes take effect during the next View update; queue shader keys and froxel history follow the effective state.
// ---@param enable boolean
// ---@return nil
// --- Enable reuse of unchanged clustered local shadow maps. Defaults to true on all platforms.
// --- Changes take effect during the next View update. Disabling forces depth redraws without disabling shadow sampling.
// ---@param enable boolean
// ---@return nil
// --- Set the per-View clustered local shadow light limit. Defaults to 8 on desktop and 4 on mobile.
// --- Negative values clamp to zero; zero selects no local shadows. Cached lights also count toward the limit.
// --- Changes take effect during the next View update without resizing the atlas or discarding cached depth.
// ---@param maxLights integer
// ---@return nil
// --- Set the per-View clustered local shadow face limit. Defaults to 48 on desktop and 6 on mobile.
// --- Spot lights cost one face; point and rect lights cost six. Negative values clamp to zero.
// --- Changes take effect during the next View update; actual selection also depends on the light limit and atlas space.
// ---@param maxFaces integer
// ---@return nil
// ---@param size integer
// ---@return nil
// ---@param quality ShadowQuality
// ---@return nil
// ---@param samples integer
// ---@return nil
// --- Set the directional shadow cascade layout: SHADOW_CASCADE_DESKTOP allows up to 4 cascades, SHADOW_CASCADE_MOBILE
// --- up to 2. Defaults to desktop on desktop and web builds and mobile on mobile builds. A layout other than the build
// --- default compiles the shadow shader programs (both stages) on demand. Changing it reloads shaders and resets shadow
// --- maps; light split distances are kept and the extra splits fold into the last active cascade.
// ---@param layout ShadowCascadeLayout
// ---@return nil
// --- Return the directional shadow cascade layout.
// ---@return ShadowCascadeLayout
// --- Return the directional shadow cascade count limit of the current layout (4 desktop, 2 mobile).
// ---@return integer
// ---@param shadowSoftness number
// ---@return nil
// ---@param minVariance number
// ---@param lightBleedingReduction number
// ---@return nil
// ---@param multiSample integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// --- Set the global temporal-shadow kill switch; lights remain opt-in.
// ---@param enable boolean
// ---@return nil
// --- Return the current temporal shadows setting.
// ---@return boolean
// --- Set the persistent atlas limit in 0..2, effective at the next frame boundary.
// ---@param count integer
// ---@return nil
// --- Return the current temporal shadow max atlases setting.
// ---@return integer
// --- Set the persistent atlas budget in 0..268435456 bytes. Defaults to 134217728 bytes, excluding screen history and ordinary shadow maps.
// ---@param bytes integer
// ---@return nil
// --- Return the current temporal shadow max bytes setting.
// ---@return integer
// --- Return the resident persistent directional atlas count.
// ---@return integer
// --- Return accounted persistent atlas bytes, excluding ordinary maps and screen history.
// ---@return integer
// --- Return scheduled, reused, hard-required tile counts and executed caster queries for this renderer frame.
// ---@return Vector4
// --- Return examined dirty regions per atlas, marked cascades, dirty-priority selections, and overflowed atlas snapshots.
// ---@return Vector4
// --- Set the shared normal far-cascade update budget per prepared view in 0..8.
// ---@param count integer
// ---@return nil
// --- Return the current temporal shadow far updates setting.
// ---@return integer
// --- Measurement override: when nonzero, update exactly the cascades whose bits are set (bit i = cascade i) plus
// --- hard-invalidated ones every frame, ignoring periods, dirty priority and the far budget. Zero restores normal scheduling.
// --- Measurement only; not intended for shipping content.
// ---@param mask integer
// ---@return nil
// --- Return the measurement update-mask override; zero means normal scheduling.
// ---@return integer
// --- Opt-in prototype: far cascades (C1 and beyond) of Temporal lights copy a static depth source, then draw only the
// --- remaining casters. Default false. Unsupported or over-budget requests retain ordinary Temporal rendering. The source
// --- scrolls with camera translation and repairs changed members locally; drift along the light direction or a light
// --- rotation starts a new generation, built over several updates.
// ---@param enable boolean
// ---@return nil
// --- Return whether static sources are requested; individual entries may fall back.
// ---@return boolean
// --- Return this frame's source build bands (each new generation is rasterized in several), F copies, batches drawn
// --- into sources and batches drawn into F after skipping source members.
// ---@return Vector4
// --- Return this frame's source scrolls, redrawn regions, redrawn texels in thousands and members pruned after leaving
// --- the window.
// ---@return Vector4
// --- Return this frame's source repairs: dirty footprints of forgotten members repaired, repair regions, repaired texels
// --- in thousands, and repairs too large to do locally that rebuilt the source instead.
// ---@return Vector4
// --- Return far-cascade hard-update causes for this renderer frame: invalid state, projection coverage misses,
// --- camera translation that may cross caster distance limits, and light direction changes.
// ---@return Vector4
// --- Enable independent full-resolution temporal PCF visibility for each eligible shading View. Defaults to false.
// --- Requires deferred depth, normals and object velocity; unsupported paths keep sampling the atlas directly.
// ---@param enable boolean
// ---@return nil
// --- Return whether the independent deferred visibility filter is requested.
// ---@return boolean
// --- Set the total screen-history budget shared by all Views in 0..268435456 bytes. Defaults to 67108864 bytes.
// --- Over-budget Views fall back without lowering resolution or consuming the depth-atlas budget.
// ---@param bytes integer
// ---@return nil
// --- Return the total full-resolution screen-history byte budget shared by all Views.
// ---@return integer
// --- Return total allocated bytes, successful resolves, resets and fallbacks across all Views this renderer frame.
// ---@return Vector4
// ---@param shadowMaps integer
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param elements integer
// ---@return nil
// ---@param instances integer
// ---@return nil
// ---@param instances integer
// ---@return nil
// ---@param triangles integer
// ---@return nil
// ---@param size integer
// ---@return nil
// ---@param screenSize number
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param mul number
// ---@return nil
// ---@param add number
// ---@return nil
// ---@param mul number
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param mode integer
// ---@return nil
// ---@param pixels integer
// ---@return nil
// ---@param slices integer
// ---@return nil
// ---@param quality VolumetricFogQuality
// ---@return nil
// ---@param weight number
// ---@return nil
// ---@param value number
// ---@return nil
// ---@return nil
// ---@return integer
// ---@param index integer
// ---@return Viewport
// ---@param scene Scene
// ---@param index integer
// ---@return Viewport
// ---@return RenderPath
// ---@return Technique
// ---@return boolean
// ---@return boolean
// ---@return boolean
// --- Return the requested clustered local shadow setting, before global and backend capability checks.
// ---@return boolean
// --- Return whether reuse of unchanged clustered local shadow maps is enabled.
// ---@return boolean
// --- Return the requested per-View clustered local shadow light limit, before atlas capacity checks.
// ---@return integer
// --- Return the requested per-View clustered local shadow face limit, including cached faces.
// ---@return integer
// ---@return integer
// ---@return TextureFilterMode
// ---@return MaterialQuality
// ---@return MaterialQuality
// ---@return integer
// ---@return ShadowQuality
// ---@return integer
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return VolumetricFogQuality
// ---@return number
// ---@return number
// ---@return number
// ---@return Vector2
// ---@return integer
// ---@return boolean
// ---@return integer
// ---@return boolean
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return number
// ---@return boolean
// ---@return number
// ---@return number
// ---@return number
// ---@return integer
// ---@return integer
// ---@return integer
// ---@param allViews? boolean
// ---@return integer
// ---@param allViews? boolean
// ---@return integer
// ---@param allViews? boolean
// ---@return integer
// ---@param allViews? boolean
// ---@return integer
// ---@return Zone
// ---@return Material
// ---@return Texture2D
// ---@return Texture2D
// ---@param depthTest boolean
// ---@return nil
// -- Global functions
// ---@return Renderer
// -- Global variables
// ---@type Renderer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Renderer.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Renderer',
      documentation: '',
      invocation: 'global',
      declaration: 'Renderer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Renderer',
      name: 'numViewports',
      documentation: '',
      invocation: 'instance',
      declaration: 'numViewports integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Renderer',
      name: 'defaultRenderPath',
      documentation: '',
      invocation: 'instance',
      declaration: 'defaultRenderPath RenderPath',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Renderer',
      name: 'defaultTechnique',
      documentation: '',
      invocation: 'instance',
      declaration: 'defaultTechnique Technique',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Renderer',
      name: 'hdrRendering',
      documentation: '',
      invocation: 'instance',
      declaration: 'hdrRendering boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Renderer',
      name: 'specularLighting',
      documentation: '',
      invocation: 'instance',
      declaration: 'specularLighting boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Renderer',
      name: 'drawShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'drawShadows boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Renderer',
      name: 'textureAnisotropy',
      documentation: '',
      invocation: 'instance',
      declaration: 'textureAnisotropy integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Renderer',
      name: 'textureFilterMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'textureFilterMode TextureFilterMode',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Renderer',
      name: 'textureQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'textureQuality MaterialQuality',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Renderer',
      name: 'materialQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'materialQuality MaterialQuality',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 16,
      kind: 'field',
      owner: 'Renderer',
      name: 'shadowMapSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowMapSize integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Renderer',
      name: 'shadowQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowQuality ShadowQuality',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Renderer',
      name: 'shadowPCFSamples',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowPCFSamples integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Renderer',
      name: 'shadowSoftness',
      documentation: '',
      invocation: 'instance',
      declaration: 'shadowSoftness number',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Renderer',
      name: 'vsmMultiSample',
      documentation: '',
      invocation: 'instance',
      declaration: 'vsmMultiSample integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Renderer',
      name: 'reuseShadowMaps',
      documentation: '',
      invocation: 'instance',
      declaration: 'reuseShadowMaps boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 22,
      kind: 'field',
      owner: 'Renderer',
      name: 'temporalShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'temporalShadows boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 23,
      kind: 'field',
      owner: 'Renderer',
      name: 'temporalShadowMaxAtlases',
      documentation: '',
      invocation: 'instance',
      declaration: 'temporalShadowMaxAtlases integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 24,
      kind: 'field',
      owner: 'Renderer',
      name: 'temporalShadowMaxBytes',
      documentation: '',
      invocation: 'instance',
      declaration: 'temporalShadowMaxBytes integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 25,
      kind: 'field',
      owner: 'Renderer',
      name: 'temporalShadowFarUpdates',
      documentation: '',
      invocation: 'instance',
      declaration: 'temporalShadowFarUpdates integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 26,
      kind: 'field',
      owner: 'Renderer',
      name: 'maxShadowMaps',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxShadowMaps integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 27,
      kind: 'field',
      owner: 'Renderer',
      name: 'dynamicInstancing',
      documentation: '',
      invocation: 'instance',
      declaration: 'dynamicInstancing boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 28,
      kind: 'field',
      owner: 'Renderer',
      name: 'numExtraInstancingBufferElements',
      documentation: '',
      invocation: 'instance',
      declaration: 'numExtraInstancingBufferElements integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 29,
      kind: 'field',
      owner: 'Renderer',
      name: 'minInstances',
      documentation: '',
      invocation: 'instance',
      declaration: 'minInstances integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 30,
      kind: 'field',
      owner: 'Renderer',
      name: 'maxSortedInstances',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxSortedInstances integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 31,
      kind: 'field',
      owner: 'Renderer',
      name: 'maxOccluderTriangles',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxOccluderTriangles integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 32,
      kind: 'field',
      owner: 'Renderer',
      name: 'occlusionBufferSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'occlusionBufferSize integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 33,
      kind: 'field',
      owner: 'Renderer',
      name: 'occluderSizeThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'occluderSizeThreshold number',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 34,
      kind: 'field',
      owner: 'Renderer',
      name: 'threadedOcclusion',
      documentation: '',
      invocation: 'instance',
      declaration: 'threadedOcclusion boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 35,
      kind: 'field',
      owner: 'Renderer',
      name: 'mobileShadowBiasMul',
      documentation: '',
      invocation: 'instance',
      declaration: 'mobileShadowBiasMul number',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 36,
      kind: 'field',
      owner: 'Renderer',
      name: 'mobileShadowBiasAdd',
      documentation: '',
      invocation: 'instance',
      declaration: 'mobileShadowBiasAdd number',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 37,
      kind: 'field',
      owner: 'Renderer',
      name: 'mobileNormalOffsetMul',
      documentation: '',
      invocation: 'instance',
      declaration: 'mobileNormalOffsetMul number',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 38,
      kind: 'field',
      owner: 'Renderer',
      name: 'numViews',
      documentation: '',
      invocation: 'instance',
      declaration: 'numViews integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 39,
      kind: 'field',
      owner: 'Renderer',
      name: 'numPrimitives',
      documentation: '',
      invocation: 'instance',
      declaration: 'numPrimitives integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 40,
      kind: 'field',
      owner: 'Renderer',
      name: 'numBatches',
      documentation: '',
      invocation: 'instance',
      declaration: 'numBatches integer',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 41,
      kind: 'field',
      owner: 'Renderer',
      name: 'defaultZone',
      documentation: '',
      invocation: 'instance',
      declaration: 'defaultZone Zone',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 42,
      kind: 'field',
      owner: 'Renderer',
      name: 'defaultMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'defaultMaterial Material',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 43,
      kind: 'field',
      owner: 'Renderer',
      name: 'defaultLightRamp',
      documentation: '',
      invocation: 'instance',
      declaration: 'defaultLightRamp Texture2D',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 44,
      kind: 'field',
      owner: 'Renderer',
      name: 'defaultLightSpot',
      documentation: '',
      invocation: 'instance',
      declaration: 'defaultLightSpot Texture2D',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 45,
      kind: 'value',
      owner: '',
      name: 'Renderer',
      documentation: '',
      invocation: 'global',
      declaration: 'Renderer = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 52,
      kind: 'function',
      owner: 'Renderer',
      name: 'DumpSkyAtmosphereLuts',
      documentation:
        'Dump ready atmosphere LUTs as raw float DDS files asynchronously; the output directory must exist.\nReturns false while the scene has no matching ready atmosphere version.',
      invocation: 'instance',
      declaration: 'Renderer:DumpSkyAtmosphereLuts(scene, pathPrefix) end',
      annotations: ['@param scene Scene', '@param pathPrefix string', '@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 56,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetNumViewports',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetNumViewports(num) end',
      annotations: ['@param num integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 61,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetViewport',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetViewport(index, viewport) end',
      annotations: ['@param index integer', '@param viewport Viewport', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 65,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetDefaultRenderPath',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetDefaultRenderPath(renderPath) end',
      annotations: ['@param renderPath RenderPath', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 69,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetDefaultRenderPath',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetDefaultRenderPath(file) end',
      annotations: ['@param file XMLFile', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 73,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetDefaultTechnique',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetDefaultTechnique(technique) end',
      annotations: ['@param technique Technique', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 77,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetHDRRendering',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetHDRRendering(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 84,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetMaxRenderShortSide',
      documentation:
        'Limit the shorter side of the main scene view in pixels; zero or negative disables scaling.\nApplies next frame, preserves aspect ratio, never supersamples, and leaves UI and explicit texture targets unchanged.\nOnly viewport 0 rendering to the backbuffer scales, and only when its RenderPath has no renderui commands.',
      invocation: 'instance',
      declaration: 'Renderer:SetMaxRenderShortSide(pixels) end',
      annotations: ['@param pixels integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 88,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetMaxRenderShortSide',
      documentation: 'Return the scene resolution limit; zero means native output resolution.',
      invocation: 'instance',
      declaration: 'Renderer:GetMaxRenderShortSide() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 92,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetSpecularLighting',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetSpecularLighting(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 96,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetTextureAnisotropy',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetTextureAnisotropy(level) end',
      annotations: ['@param level integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 100,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetTextureFilterMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetTextureFilterMode(mode) end',
      annotations: ['@param mode TextureFilterMode', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 104,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetTextureQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetTextureQuality(quality) end',
      annotations: ['@param quality MaterialQuality', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 108,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetMaterialQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetMaterialQuality(quality) end',
      annotations: ['@param quality MaterialQuality', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 112,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetDrawShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetDrawShadows(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 119,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetClusterLocalShadowsEnabled',
      documentation:
        'Enable clustered spot/point shadows for surfaces and froxel fog. Defaults on for desktop and off for mobile.\nThe global shadow setting and backend capabilities also determine whether shadows are generated.\nChanges take effect during the next View update; queue shader keys and froxel history follow the effective state.',
      invocation: 'instance',
      declaration: 'Renderer:SetClusterLocalShadowsEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 125,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetClusterLocalShadowCacheEnabled',
      documentation:
        'Enable reuse of unchanged clustered local shadow maps. Defaults to true on all platforms.\nChanges take effect during the next View update. Disabling forces depth redraws without disabling shadow sampling.',
      invocation: 'instance',
      declaration: 'Renderer:SetClusterLocalShadowCacheEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 132,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetClusterLocalShadowMaxLights',
      documentation:
        'Set the per-View clustered local shadow light limit. Defaults to 8 on desktop and 4 on mobile.\nNegative values clamp to zero; zero selects no local shadows. Cached lights also count toward the limit.\nChanges take effect during the next View update without resizing the atlas or discarding cached depth.',
      invocation: 'instance',
      declaration: 'Renderer:SetClusterLocalShadowMaxLights(maxLights) end',
      annotations: ['@param maxLights integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 139,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetClusterLocalShadowMaxFaces',
      documentation:
        'Set the per-View clustered local shadow face limit. Defaults to 48 on desktop and 6 on mobile.\nSpot lights cost one face; point and rect lights cost six. Negative values clamp to zero.\nChanges take effect during the next View update; actual selection also depends on the light limit and atlas space.',
      invocation: 'instance',
      declaration: 'Renderer:SetClusterLocalShadowMaxFaces(maxFaces) end',
      annotations: ['@param maxFaces integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 143,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetShadowMapSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetShadowMapSize(size) end',
      annotations: ['@param size integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 147,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetShadowQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetShadowQuality(quality) end',
      annotations: ['@param quality ShadowQuality', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 151,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetShadowPCFSamples',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetShadowPCFSamples(samples) end',
      annotations: ['@param samples integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 159,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetShadowCascadeLayout',
      documentation:
        'Set the directional shadow cascade layout: SHADOW_CASCADE_DESKTOP allows up to 4 cascades, SHADOW_CASCADE_MOBILE\nup to 2. Defaults to desktop on desktop and web builds and mobile on mobile builds. A layout other than the build\ndefault compiles the shadow shader programs (both stages) on demand. Changing it reloads shaders and resets shadow\nmaps; light split distances are kept and the extra splits fold into the last active cascade.',
      invocation: 'instance',
      declaration: 'Renderer:SetShadowCascadeLayout(layout) end',
      annotations: ['@param layout ShadowCascadeLayout', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 163,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetShadowCascadeLayout',
      documentation: 'Return the directional shadow cascade layout.',
      invocation: 'instance',
      declaration: 'Renderer:GetShadowCascadeLayout() end',
      annotations: ['@return ShadowCascadeLayout'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 167,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetMaxShadowCascades',
      documentation:
        'Return the directional shadow cascade count limit of the current layout (4 desktop, 2 mobile).',
      invocation: 'instance',
      declaration: 'Renderer:GetMaxShadowCascades() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 171,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetShadowSoftness',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetShadowSoftness(shadowSoftness) end',
      annotations: ['@param shadowSoftness number', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 176,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetVSMShadowParameters',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetVSMShadowParameters(minVariance, lightBleedingReduction) end',
      annotations: [
        '@param minVariance number',
        '@param lightBleedingReduction number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 180,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetVSMMultiSample',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetVSMMultiSample(multiSample) end',
      annotations: ['@param multiSample integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 184,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetReuseShadowMaps',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetReuseShadowMaps(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 189,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetTemporalShadows',
      documentation: 'Set the global temporal-shadow kill switch; lights remain opt-in.',
      invocation: 'instance',
      declaration: 'Renderer:SetTemporalShadows(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 193,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadows',
      documentation: 'Return the current temporal shadows setting.',
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadows() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 198,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetTemporalShadowMaxAtlases',
      documentation:
        'Set the persistent atlas limit in 0..2, effective at the next frame boundary.',
      invocation: 'instance',
      declaration: 'Renderer:SetTemporalShadowMaxAtlases(count) end',
      annotations: ['@param count integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 202,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowMaxAtlases',
      documentation: 'Return the current temporal shadow max atlases setting.',
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowMaxAtlases() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 207,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetTemporalShadowMaxBytes',
      documentation:
        'Set the persistent atlas budget in 0..268435456 bytes. Defaults to 134217728 bytes, excluding screen history and ordinary shadow maps.',
      invocation: 'instance',
      declaration: 'Renderer:SetTemporalShadowMaxBytes(bytes) end',
      annotations: ['@param bytes integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 211,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowMaxBytes',
      documentation: 'Return the current temporal shadow max bytes setting.',
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowMaxBytes() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 215,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetNumTemporalShadowAtlases',
      documentation: 'Return the resident persistent directional atlas count.',
      invocation: 'instance',
      declaration: 'Renderer:GetNumTemporalShadowAtlases() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 219,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowMemoryUse',
      documentation:
        'Return accounted persistent atlas bytes, excluding ordinary maps and screen history.',
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowMemoryUse() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 223,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowStatistics',
      documentation:
        'Return scheduled, reused, hard-required tile counts and executed caster queries for this renderer frame.',
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowStatistics() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 227,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowDirtyStatistics',
      documentation:
        'Return examined dirty regions per atlas, marked cascades, dirty-priority selections, and overflowed atlas snapshots.',
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowDirtyStatistics() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 232,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetTemporalShadowFarUpdates',
      documentation: 'Set the shared normal far-cascade update budget per prepared view in 0..8.',
      invocation: 'instance',
      declaration: 'Renderer:SetTemporalShadowFarUpdates(count) end',
      annotations: ['@param count integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 236,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowFarUpdates',
      documentation: 'Return the current temporal shadow far updates setting.',
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowFarUpdates() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 243,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetTemporalShadowForcedUpdateMask',
      documentation:
        'Measurement override: when nonzero, update exactly the cascades whose bits are set (bit i = cascade i) plus\nhard-invalidated ones every frame, ignoring periods, dirty priority and the far budget. Zero restores normal scheduling.\nMeasurement only; not intended for shipping content.',
      invocation: 'instance',
      declaration: 'Renderer:SetTemporalShadowForcedUpdateMask(mask) end',
      annotations: ['@param mask integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 247,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowForcedUpdateMask',
      documentation: 'Return the measurement update-mask override; zero means normal scheduling.',
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowForcedUpdateMask() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 255,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetTemporalShadowStaticCache',
      documentation:
        'Opt-in prototype: far cascades (C1 and beyond) of Temporal lights copy a static depth source, then draw only the\nremaining casters. Default false. Unsupported or over-budget requests retain ordinary Temporal rendering. The source\nscrolls with camera translation and repairs changed members locally; drift along the light direction or a light\nrotation starts a new generation, built over several updates.',
      invocation: 'instance',
      declaration: 'Renderer:SetTemporalShadowStaticCache(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 259,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowStaticCache',
      documentation:
        'Return whether static sources are requested; individual entries may fall back.',
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowStaticCache() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 264,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowStaticCacheStatistics',
      documentation:
        "Return this frame's source build bands (each new generation is rasterized in several), F copies, batches drawn\ninto sources and batches drawn into F after skipping source members.",
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowStaticCacheStatistics() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 269,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowStaticScrollStatistics',
      documentation:
        "Return this frame's source scrolls, redrawn regions, redrawn texels in thousands and members pruned after leaving\nthe window.",
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowStaticScrollStatistics() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 274,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowStaticRepairStatistics',
      documentation:
        "Return this frame's source repairs: dirty footprints of forgotten members repaired, repair regions, repaired texels\nin thousands, and repairs too large to do locally that rebuilt the source instead.",
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowStaticRepairStatistics() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 279,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowHardReasonStatistics',
      documentation:
        'Return far-cascade hard-update causes for this renderer frame: invalid state, projection coverage misses,\ncamera translation that may cross caster distance limits, and light direction changes.',
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowHardReasonStatistics() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 285,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetTemporalShadowFilter',
      documentation:
        'Enable independent full-resolution temporal PCF visibility for each eligible shading View. Defaults to false.\nRequires deferred depth, normals and object velocity; unsupported paths keep sampling the atlas directly.',
      invocation: 'instance',
      declaration: 'Renderer:SetTemporalShadowFilter(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 289,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowFilter',
      documentation: 'Return whether the independent deferred visibility filter is requested.',
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowFilter() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 295,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetTemporalShadowHistoryBytes',
      documentation:
        'Set the total screen-history budget shared by all Views in 0..268435456 bytes. Defaults to 67108864 bytes.\nOver-budget Views fall back without lowering resolution or consuming the depth-atlas budget.',
      invocation: 'instance',
      declaration: 'Renderer:SetTemporalShadowHistoryBytes(bytes) end',
      annotations: ['@param bytes integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 299,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowHistoryBytes',
      documentation:
        'Return the total full-resolution screen-history byte budget shared by all Views.',
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowHistoryBytes() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 303,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTemporalShadowFilterStatistics',
      documentation:
        'Return total allocated bytes, successful resolves, resets and fallbacks across all Views this renderer frame.',
      invocation: 'instance',
      declaration: 'Renderer:GetTemporalShadowFilterStatistics() end',
      annotations: ['@return Vector4'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 307,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetMaxShadowMaps',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetMaxShadowMaps(shadowMaps) end',
      annotations: ['@param shadowMaps integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 311,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetDynamicInstancing',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetDynamicInstancing(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 315,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetNumExtraInstancingBufferElements',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetNumExtraInstancingBufferElements(elements) end',
      annotations: ['@param elements integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 319,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetMinInstances',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetMinInstances(instances) end',
      annotations: ['@param instances integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 323,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetMaxSortedInstances',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetMaxSortedInstances(instances) end',
      annotations: ['@param instances integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 327,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetMaxOccluderTriangles',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetMaxOccluderTriangles(triangles) end',
      annotations: ['@param triangles integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 331,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetOcclusionBufferSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetOcclusionBufferSize(size) end',
      annotations: ['@param size integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 335,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetOccluderSizeThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetOccluderSizeThreshold(screenSize) end',
      annotations: ['@param screenSize number', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 339,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetThreadedOcclusion',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetThreadedOcclusion(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 343,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetMobileShadowBiasMul',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetMobileShadowBiasMul(mul) end',
      annotations: ['@param mul number', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 347,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetMobileShadowBiasAdd',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetMobileShadowBiasAdd(add) end',
      annotations: ['@param add number', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 351,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetMobileNormalOffsetMul',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetMobileNormalOffsetMul(mul) end',
      annotations: ['@param mul number', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 355,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetVolumetricFogFroxelEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetVolumetricFogFroxelEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 359,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetWaterMediumHalfResolution',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetWaterMediumHalfResolution(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 363,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetVolumetricFogConservativeDepthEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetVolumetricFogConservativeDepthEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 367,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetVolumetricFogDebugMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetVolumetricFogDebugMode(mode) end',
      annotations: ['@param mode integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 371,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetVolumetricFogGridPixelSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetVolumetricFogGridPixelSize(pixels) end',
      annotations: ['@param pixels integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 375,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetVolumetricFogGridSizeZ',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetVolumetricFogGridSizeZ(slices) end',
      annotations: ['@param slices integer', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 379,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetVolumetricFogQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetVolumetricFogQuality(quality) end',
      annotations: ['@param quality VolumetricFogQuality', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 383,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetVolumetricFogHistoryWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetVolumetricFogHistoryWeight(weight) end',
      annotations: ['@param weight number', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 387,
      kind: 'function',
      owner: 'Renderer',
      name: 'SetVolumetricFogLightSoftFading',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:SetVolumetricFogLightSoftFading(value) end',
      annotations: ['@param value number', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 390,
      kind: 'function',
      owner: 'Renderer',
      name: 'ReloadShaders',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:ReloadShaders() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 393,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetNumViewports',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetNumViewports() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 397,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetViewport',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetViewport(index) end',
      annotations: ['@param index integer', '@return Viewport'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 402,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetViewportForScene',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetViewportForScene(scene, index) end',
      annotations: ['@param scene Scene', '@param index integer', '@return Viewport'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 405,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetDefaultRenderPath',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetDefaultRenderPath() end',
      annotations: ['@return RenderPath'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 408,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetDefaultTechnique',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetDefaultTechnique() end',
      annotations: ['@return Technique'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 411,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetHDRRendering',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetHDRRendering() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 414,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetSpecularLighting',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetSpecularLighting() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 417,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetDrawShadows',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetDrawShadows() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 421,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetClusterLocalShadowsEnabled',
      documentation:
        'Return the requested clustered local shadow setting, before global and backend capability checks.',
      invocation: 'instance',
      declaration: 'Renderer:GetClusterLocalShadowsEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 425,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetClusterLocalShadowCacheEnabled',
      documentation: 'Return whether reuse of unchanged clustered local shadow maps is enabled.',
      invocation: 'instance',
      declaration: 'Renderer:GetClusterLocalShadowCacheEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 429,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetClusterLocalShadowMaxLights',
      documentation:
        'Return the requested per-View clustered local shadow light limit, before atlas capacity checks.',
      invocation: 'instance',
      declaration: 'Renderer:GetClusterLocalShadowMaxLights() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 433,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetClusterLocalShadowMaxFaces',
      documentation:
        'Return the requested per-View clustered local shadow face limit, including cached faces.',
      invocation: 'instance',
      declaration: 'Renderer:GetClusterLocalShadowMaxFaces() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 436,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTextureAnisotropy',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetTextureAnisotropy() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 439,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTextureFilterMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetTextureFilterMode() end',
      annotations: ['@return TextureFilterMode'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 442,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetTextureQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetTextureQuality() end',
      annotations: ['@return MaterialQuality'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 445,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetMaterialQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetMaterialQuality() end',
      annotations: ['@return MaterialQuality'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 448,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetShadowMapSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetShadowMapSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 451,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetShadowQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetShadowQuality() end',
      annotations: ['@return ShadowQuality'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 454,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetShadowPCFSamples',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetShadowPCFSamples() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 457,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetVolumetricFogFroxelEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetVolumetricFogFroxelEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 460,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetWaterMediumHalfResolution',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetWaterMediumHalfResolution() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 463,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetVolumetricFogConservativeDepthEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetVolumetricFogConservativeDepthEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 466,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetVolumetricFogDebugMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetVolumetricFogDebugMode() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 469,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetVolumetricFogGridPixelSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetVolumetricFogGridPixelSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 472,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetVolumetricFogGridSizeZ',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetVolumetricFogGridSizeZ() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 475,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetVolumetricFogQuality',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetVolumetricFogQuality() end',
      annotations: ['@return VolumetricFogQuality'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 478,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetVolumetricFogHistoryWeight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetVolumetricFogHistoryWeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 481,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetVolumetricFogLightSoftFading',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetVolumetricFogLightSoftFading() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 484,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetShadowSoftness',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetShadowSoftness() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 487,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetVSMShadowParameters',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetVSMShadowParameters() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 490,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetVSMMultiSample',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetVSMMultiSample() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 493,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetReuseShadowMaps',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetReuseShadowMaps() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 496,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetMaxShadowMaps',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetMaxShadowMaps() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 499,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetDynamicInstancing',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetDynamicInstancing() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 502,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetNumExtraInstancingBufferElements',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetNumExtraInstancingBufferElements() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 505,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetMinInstances',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetMinInstances() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 508,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetMaxSortedInstances',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetMaxSortedInstances() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 511,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetMaxOccluderTriangles',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetMaxOccluderTriangles() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 514,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetOcclusionBufferSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetOcclusionBufferSize() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 517,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetOccluderSizeThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetOccluderSizeThreshold() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 520,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetThreadedOcclusion',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetThreadedOcclusion() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 523,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetMobileShadowBiasMul',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetMobileShadowBiasMul() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 526,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetMobileShadowBiasAdd',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetMobileShadowBiasAdd() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 529,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetMobileNormalOffsetMul',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetMobileNormalOffsetMul() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 532,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetNumViews',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetNumViews() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 535,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetNumPrimitives',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetNumPrimitives() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 538,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetNumBatches',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetNumBatches() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 542,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetNumGeometries',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetNumGeometries(allViews) end',
      annotations: ['@param allViews? boolean', '@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 546,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetNumLights',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetNumLights(allViews) end',
      annotations: ['@param allViews? boolean', '@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 550,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetNumShadowMaps',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetNumShadowMaps(allViews) end',
      annotations: ['@param allViews? boolean', '@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 554,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetNumOccluders',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetNumOccluders(allViews) end',
      annotations: ['@param allViews? boolean', '@return integer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 557,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetDefaultZone',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetDefaultZone() end',
      annotations: ['@return Zone'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 560,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetDefaultMaterial',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetDefaultMaterial() end',
      annotations: ['@return Material'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 563,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetDefaultLightRamp',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetDefaultLightRamp() end',
      annotations: ['@return Texture2D'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 566,
      kind: 'function',
      owner: 'Renderer',
      name: 'GetDefaultLightSpot',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:GetDefaultLightSpot() end',
      annotations: ['@return Texture2D'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 570,
      kind: 'function',
      owner: 'Renderer',
      name: 'DrawDebugGeometry',
      documentation: '',
      invocation: 'instance',
      declaration: 'Renderer:DrawDebugGeometry(depthTest) end',
      annotations: ['@param depthTest boolean', '@return nil'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 575,
      kind: 'function',
      owner: '',
      name: 'GetRenderer',
      documentation: '',
      invocation: 'global',
      declaration: 'GetRenderer() end',
      annotations: ['@return Renderer'],
    },
    {
      source: '.emmylua/Renderer.d.lua',
      line: 579,
      kind: 'value',
      owner: '',
      name: 'renderer',
      documentation: '',
      invocation: 'global',
      declaration: 'renderer = nil',
      annotations: ['@type Renderer'],
    },
  ]
}
