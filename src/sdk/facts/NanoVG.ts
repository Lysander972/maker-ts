import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/NanoVG
// --- NVGsizeMethod enum values
// ---@alias NVGsizeMethod integer
// ---@type NVGsizeMethod
// ---@type NVGsizeMethod
// --- NVGtextScaleMode enum values
// ---@alias NVGtextScaleMode integer
// ---@type NVGtextScaleMode
// ---@type NVGtextScaleMode
// -- Global functions
// --- Create NanoVG context (automatically manages BGFX ViewId).
// ---@param edgeAntiAlias integer Enable edge anti-aliasing (0=off, 1=on)
// ---@return NVGContextWrapper # NanoVG context
// --- Delete NanoVG context.
// --- The handle is invalid afterwards; set the variable to nil. Calling nvgDelete on the same
// --- handle again is ignored with a warning instead of freeing the context twice.
// ---@param ctx NVGContextWrapper NanoVG context
// ---@return nil
// --- Set NanoVG bloom enable.
// ---@param wrapper NVGContextWrapper Wrapped context
// ---@param enable boolean Whether bloom is enabled
// ---@return nil
// --- Set NanoVG color space.
// ---@param wrapper NVGContextWrapper Wrapped context
// ---@param colorSpace NVGColorSpace Color space to use
// ---@return nil
// --- Set NanoVG context render to texture.
// ---@param ctx NVGContextWrapper Wrapped context
// ---@param renderTarget Texture2D Render texture; pass nil explicitly to clear it
// ---@return nil
// --- Set NanoVG render order (priority).
// --- Lower values render first (at bottom), higher values render last (on top).
// ---@param ctx NVGContextWrapper Wrapped context
// ---@param renderOrder integer Render priority value
// ---@return nil
// --- Begin drawing a new frame (automatically sets ViewId from Graphics subsystem).
// ---@param ctx NVGContextWrapper NanoVG context
// ---@param windowWidth number Window width in pixels
// ---@param windowHeight number Window height in pixels
// ---@param devicePixelRatio? number Device pixel ratio; defaults to 1
// ---@return nil
// --- Cancel drawing the current frame.
// ---@param ctx NVGContextWrapper NanoVG context
// ---@return nil
// --- End drawing flushing remaining render state.
// ---@param ctx NVGContextWrapper NanoVG context
// ---@return nil
// --- Set the composite operation.
// ---@param ctx NVGContextWrapper
// ---@param op integer
// ---@return nil
// --- Set the composite operation with custom pixel arithmetic.
// ---@param ctx NVGContextWrapper
// ---@param sfactor integer
// ---@param dfactor integer
// ---@return nil
// --- Set the composite operation with custom pixel arithmetic for RGB and alpha separately.
// ---@param ctx NVGContextWrapper
// ---@param srcRGB integer
// ---@param dstRGB integer
// ---@param srcAlpha integer
// ---@param dstAlpha integer
// ---@return nil
// --- Push and save the current render state into a state stack.
// ---@param ctx NVGContextWrapper
// ---@return nil
// --- Pop and restore current render state.
// ---@param ctx NVGContextWrapper
// ---@return nil
// --- Reset current render state to default values.
// ---@param ctx NVGContextWrapper
// ---@return nil
// --- Set whether to draw antialias for stroke and fill.
// ---@param ctx NVGContextWrapper
// ---@param enabled integer
// ---@return nil
// ---@param ctx NVGContextWrapper
// ---@param enabled integer
// ---@return nil
// --- Set current stroke style to a solid color.
// ---@param ctx NVGContextWrapper
// ---@param color NVGcolor
// ---@return nil
// --- Set current stroke style to a paint.
// ---@param ctx NVGContextWrapper
// ---@param paint NVGpaint
// ---@return nil
// --- Set current fill style to a solid color.
// ---@param ctx NVGContextWrapper
// ---@param color NVGcolor
// ---@return nil
// --- Set current fill style to a paint.
// ---@param ctx NVGContextWrapper
// ---@param paint NVGpaint
// ---@return nil
// --- Set the miter limit of the stroke style.
// ---@param ctx NVGContextWrapper
// ---@param limit number
// ---@return nil
// --- Set the stroke width of the stroke style.
// ---@param ctx NVGContextWrapper
// ---@param size number
// ---@return nil
// --- Set how the end of the line (cap) is drawn.
// ---@param ctx NVGContextWrapper
// ---@param cap integer
// ---@return nil
// --- Set how sharp path corners are drawn.
// ---@param ctx NVGContextWrapper
// ---@param join integer
// ---@return nil
// --- Set the transparency applied to all rendered shapes.
// ---@param ctx NVGContextWrapper
// ---@param alpha number
// ---@return nil
// --- Reset current transform to identity matrix.
// ---@param ctx NVGContextWrapper
// ---@return nil
// --- Premultiply current coordinate system by specified matrix.
// ---@param ctx NVGContextWrapper
// ---@param a number
// ---@param b number
// ---@param c number
// ---@param d number
// ---@param e number
// ---@param f number
// ---@return nil
// --- Translate current coordinate system.
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@return nil
// --- Rotate current coordinate system (angle in radians).
// ---@param ctx NVGContextWrapper
// ---@param angle number
// ---@return nil
// --- Skew the current coordinate system along X axis (angle in radians).
// ---@param ctx NVGContextWrapper
// ---@param angle number
// ---@return nil
// --- Skew the current coordinate system along Y axis (angle in radians).
// ---@param ctx NVGContextWrapper
// ---@param angle number
// ---@return nil
// --- Scale the current coordinate system.
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@return nil
// --- Store the top part (a-f) of the current transformation matrix.
// ---@param ctx NVGContextWrapper
// ---@param xform table
// ---@return nil
// --- Set the transform to identity matrix.
// ---@param dst table
// ---@return nil
// --- Set the transform to translation matrix.
// ---@param dst table
// ---@param tx number
// ---@param ty number
// ---@return nil
// --- Set the transform to scale matrix.
// ---@param dst table
// ---@param sx number
// ---@param sy number
// ---@return nil
// --- Set the transform to rotate matrix (angle in radians).
// ---@param dst table
// ---@param a number
// ---@return nil
// --- Set the transform to skew-x matrix (angle in radians).
// ---@param dst table
// ---@param a number
// ---@return nil
// --- Set the transform to skew-y matrix (angle in radians).
// ---@param dst table
// ---@param a number
// ---@return nil
// --- Convert degrees to radians.
// ---@param deg number
// ---@return number
// --- Convert radians to degrees.
// ---@param rad number
// ---@return number
// --- Creates image by loading it from disk.
// --- Supports all formats including GPU compressed textures (DDS, KTX, PVR, ETC, ASTC).
// ---@param ctx NVGContextWrapper NanoVG context
// ---@param path string File path to the image
// ---@param imageFlags? integer Defaults to 0 (no flags). Image flags (combination of NVGimageFlags: NVG_IMAGE_GENERATE_MIPMAPS, NVG_IMAGE_REPEATX, NVG_IMAGE_REPEATY, NVG_IMAGE_FLIPY, NVG_IMAGE_PREMULTIPLIED, NVG_IMAGE_NEAREST)
// ---@return integer # Image handle, or -1 on failure
// --- Returns the dimensions of a created image.
// ---@param ctx NVGContextWrapper NanoVG context
// ---@param image integer Image handle
// ---@return integer # w
// ---@return integer # h
// --- Deletes created image.
// ---@param ctx NVGContextWrapper
// ---@param image integer Image handle to delete
// ---@return nil
// --- Creates image from a Texture2D for video playback or render-target sampling.
// --- Render targets are normalized to NanoVG image orientation internally.
// ---@param ctx NVGContextWrapper NanoVG context
// ---@param texture Texture2D Texture2D pointer to wrap as a NanoVG image
// ---@return integer # Image handle, or 0 on failure/unsupported platform
// --- Delete a video image created by nvgCreateVideo.
// ---@param ctx NVGContextWrapper NanoVG context
// ---@param image integer Image handle to delete
// ---@return nil
// --- Create and return a linear gradient.
// ---@param ctx NVGContextWrapper
// ---@param sx number
// ---@param sy number
// ---@param ex number
// ---@param ey number
// ---@param icol NVGcolor
// ---@param ocol NVGcolor
// ---@return NVGpaint
// --- Create and return a box gradient.
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@param w number
// ---@param h number
// ---@param r number
// ---@param f number
// ---@param icol NVGcolor
// ---@param ocol NVGcolor
// ---@return NVGpaint
// --- Create and return a box gradient with Gaussian (erf) falloff, matching CSS box-shadow / outer glow.
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@param w number
// ---@param h number
// ---@param r number
// ---@param f number
// ---@param icol NVGcolor
// ---@param ocol NVGcolor
// ---@return NVGpaint
// --- Create and return a radial gradient.
// ---@param ctx NVGContextWrapper
// ---@param cx number
// ---@param cy number
// ---@param inr number
// ---@param outr number
// ---@param icol NVGcolor
// ---@param ocol NVGcolor
// ---@return NVGpaint
// --- Create and return an image pattern.
// ---@param ctx NVGContextWrapper
// ---@param ox number
// ---@param oy number
// ---@param ex number
// ---@param ey number
// ---@param angle number
// ---@param image integer
// ---@param alpha number
// ---@return NVGpaint
// --- Create and return a tinted image pattern. The color tints the image (multiplied in shader).
// ---@param ctx NVGContextWrapper
// ---@param ox number
// ---@param oy number
// ---@param ex number
// ---@param ey number
// ---@param angle number
// ---@param image integer
// ---@param color NVGcolor
// ---@return NVGpaint
// --- Set the current scissor rectangle.
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@param w number
// ---@param h number
// ---@return nil
// --- Intersect current scissor rectangle with the specified rectangle.
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@param w number
// ---@param h number
// ---@return nil
// --- Reset and disable scissoring.
// ---@param ctx NVGContextWrapper
// ---@return nil
// --- Clear the current path and sub-paths.
// ---@param ctx NVGContextWrapper
// ---@return nil
// --- Start new sub-path with specified point as first point.
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@return nil
// --- Add line segment from the last point in the path to the specified point.
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@return nil
// --- Add cubic bezier segment from last point in the path.
// ---@param ctx NVGContextWrapper
// ---@param c1x number
// ---@param c1y number
// ---@param c2x number
// ---@param c2y number
// ---@param x number
// ---@param y number
// ---@return nil
// --- Add quadratic bezier segment from last point in the path.
// ---@param ctx NVGContextWrapper
// ---@param cx number
// ---@param cy number
// ---@param x number
// ---@param y number
// ---@return nil
// --- Add an arc segment at the corner defined by the last path point.
// ---@param ctx NVGContextWrapper
// ---@param x1 number
// ---@param y1 number
// ---@param x2 number
// ---@param y2 number
// ---@param radius number
// ---@return nil
// --- Close current sub-path with a line segment.
// ---@param ctx NVGContextWrapper
// ---@return nil
// --- Set the current sub-path winding.
// ---@param ctx NVGContextWrapper
// ---@param dir integer
// ---@return nil
// --- Create new circle arc shaped sub-path.
// ---@param ctx NVGContextWrapper
// ---@param cx number
// ---@param cy number
// ---@param r number
// ---@param a0 number
// ---@param a1 number
// ---@param dir integer
// ---@return nil
// --- Create new ellipse arc shaped sub-path.
// ---@param ctx NVGContextWrapper
// ---@param cx number
// ---@param cy number
// ---@param rx number
// ---@param ry number
// ---@param rotation number
// ---@param a0 number
// ---@param a1 number
// ---@param dir integer
// ---@return nil
// --- Create new rectangle shaped sub-path.
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@param w number
// ---@param h number
// ---@return nil
// --- Create new rounded rectangle shaped sub-path.
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@param w number
// ---@param h number
// ---@param r number
// ---@return nil
// --- Create new rounded rectangle shaped sub-path with varying radii for each corner.
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@param w number
// ---@param h number
// ---@param radTopLeft number
// ---@param radTopRight number
// ---@param radBottomRight number
// ---@param radBottomLeft number
// ---@return nil
// --- Create new ellipse shaped sub-path.
// ---@param ctx NVGContextWrapper
// ---@param cx number
// ---@param cy number
// ---@param rx number
// ---@param ry number
// ---@return nil
// --- Create new circle shaped sub-path.
// ---@param ctx NVGContextWrapper
// ---@param cx number
// ---@param cy number
// ---@param r number
// ---@return nil
// --- Fill the current path with current fill style.
// ---@param ctx NVGContextWrapper
// ---@return nil
// --- Stroke the current path with current stroke style.
// ---@param ctx NVGContextWrapper
// ---@return nil
// --- Create font by loading it from the disk. Returns handle to the font.
// ---@param ctx NVGContextWrapper
// ---@param name string Name used to identify the font
// ---@param filename string Resource path of the font file
// ---@return integer
// --- Delete a loaded font by handle. Returns 1 when deleted, or 0 for an invalid handle.
// ---@param ctx NVGContextWrapper
// ---@param font integer Font handle to delete
// ---@return integer
// --- Find a loaded font of specified name. Returns handle to it, or -1 if not found.
// ---@param ctx NVGContextWrapper
// ---@param name string
// ---@return integer
// --- Add a fallback font by handle.
// ---@param ctx NVGContextWrapper
// ---@param baseFont integer
// ---@param fallbackFont integer
// ---@return integer
// --- Add a fallback font by name.
// ---@param ctx NVGContextWrapper
// ---@param baseFont string
// ---@param fallbackFont string
// ---@return integer
// --- Set the font size of current text style.
// ---@param ctx NVGContextWrapper
// ---@param size number
// ---@return nil
// --- Get the font size of current text style.
// ---@param ctx NVGContextWrapper
// ---@return number
// --- Set the blur of current text style.
// ---@param ctx NVGContextWrapper
// ---@param blur number
// ---@return nil
// --- Set the letter spacing of current text style.
// ---@param ctx NVGContextWrapper
// ---@param spacing number
// ---@return nil
// --- Set the proportional line height of current text style.
// ---@param ctx NVGContextWrapper
// ---@param lineHeight number
// ---@return nil
// --- Set the text align of current text style.
// ---@param ctx NVGContextWrapper
// ---@param align integer
// ---@return nil
// --- Set the font face based on specified id of current text style.
// ---@param ctx NVGContextWrapper
// ---@param font integer
// ---@return nil
// --- Set the font face based on specified name of current text style.
// ---@param ctx NVGContextWrapper
// ---@param font string
// ---@return nil
// --- Set whether to use FreeType's auto-hinter (FT_LOAD_FORCE_AUTOHINT).
// --- Default is disabled (0), which uses the font's built-in hints.
// ---@param ctx NVGContextWrapper
// ---@param enabled integer
// ---@return nil
// --- Get whether FreeType's auto-hinter is enabled.
// ---@param ctx NVGContextWrapper
// ---@return integer
// --- Set the font size method for FreeType.
// --- NVG_SIZE_PIXEL (0): Use FT_Set_Pixel_Sizes (default).
// --- NVG_SIZE_CHAR (1): Use FT_Set_Char_Size with 96 DPI.
// ---@param ctx NVGContextWrapper
// ---@param method integer
// ---@return nil
// --- Get the current font size method.
// ---@param ctx NVGContextWrapper
// ---@return integer
// --- Set the text scale mode. Controls how font size is computed when a widget has a transform.
// --- NVG_TEXT_SCALE_FULL (0, default): fontSize includes xform scale - sharp but may jitter during animations.
// --- NVG_TEXT_SCALE_DPR_ONLY (1): fontSize uses only DPR - smooth animations, slightly blurry when scaled.
// --- This state is saved/restored with nvgSave/nvgRestore.
// ---@param ctx NVGContextWrapper
// ---@param mode integer
// ---@return nil
// --- Draw text string at specified location. Returns horizontal advance.
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@param string string
// ---@param end_? string
// ---@return number
// --- Draw multi-line text string at specified location wrapped at the specified width.
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@param breakRowWidth number
// ---@param string string
// ---@param end_? string
// ---@return nil
// --- Measure text string. If bounds table is passed, it is reused (no allocation).
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@param string string
// ---@param bounds? number[] Optional reusable bounds table
// ---@return number advance
// ---@return number[]? bounds {xmin, ymin, xmax, ymax}
// ---@overload fun(ctx: NVGContextWrapper, x: number, y: number, string: string, endStr?: nil, bounds?: number[]): number, number[]?
// --- Measure multi-line text string. If bounds table is passed, it is reused (no allocation).
// ---@param ctx NVGContextWrapper
// ---@param x number
// ---@param y number
// ---@param breakRowWidth number
// ---@param string string
// ---@param bounds? number[] Optional reusable bounds table
// ---@return number[] bounds {xmin, ymin, xmax, ymax}
// ---@overload fun(ctx: NVGContextWrapper, x: number, y: number, breakRowWidth: number, string: string, endStr: nil, bounds: number[]): number[]
// --- Returns the vertical metrics based on the current text style.
// ---@param ctx NVGContextWrapper
// ---@return number ascender
// ---@return number descender
// ---@return number lineHeight
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'NVGsizeMethod',
      documentation: 'NVGsizeMethod enum values',
      invocation: 'global',
      declaration: 'NVGsizeMethod integer',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'NVG_SIZE_PIXEL',
      documentation: '',
      invocation: 'global',
      declaration: 'NVG_SIZE_PIXEL = 0',
      annotations: ['@type NVGsizeMethod'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'NVG_SIZE_CHAR',
      documentation: '',
      invocation: 'global',
      declaration: 'NVG_SIZE_CHAR = 1',
      annotations: ['@type NVGsizeMethod'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 14,
      kind: 'alias',
      owner: '',
      name: 'NVGtextScaleMode',
      documentation: 'NVGtextScaleMode enum values',
      invocation: 'global',
      declaration: 'NVGtextScaleMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'NVG_TEXT_SCALE_FULL',
      documentation: '',
      invocation: 'global',
      declaration: 'NVG_TEXT_SCALE_FULL = 0',
      annotations: ['@type NVGtextScaleMode'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'NVG_TEXT_SCALE_DPR_ONLY',
      documentation: '',
      invocation: 'global',
      declaration: 'NVG_TEXT_SCALE_DPR_ONLY = 1',
      annotations: ['@type NVGtextScaleMode'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 25,
      kind: 'function',
      owner: '',
      name: 'nvgCreate',
      documentation: 'Create NanoVG context (automatically manages BGFX ViewId).',
      invocation: 'global',
      declaration: 'nvgCreate(edgeAntiAlias) end',
      annotations: [
        '@param edgeAntiAlias integer Enable edge anti-aliasing (0=off, 1=on)',
        '@return NVGContextWrapper # NanoVG context',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 32,
      kind: 'function',
      owner: '',
      name: 'nvgDelete',
      documentation:
        'Delete NanoVG context.\nThe handle is invalid afterwards; set the variable to nil. Calling nvgDelete on the same\nhandle again is ignored with a warning instead of freeing the context twice.',
      invocation: 'global',
      declaration: 'nvgDelete(ctx) end',
      annotations: ['@param ctx NVGContextWrapper NanoVG context', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 38,
      kind: 'function',
      owner: '',
      name: 'nvgSetBloomEnabled',
      documentation: 'Set NanoVG bloom enable.',
      invocation: 'global',
      declaration: 'nvgSetBloomEnabled(wrapper, enable) end',
      annotations: [
        '@param wrapper NVGContextWrapper Wrapped context',
        '@param enable boolean Whether bloom is enabled',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 44,
      kind: 'function',
      owner: '',
      name: 'nvgSetColorSpace',
      documentation: 'Set NanoVG color space.',
      invocation: 'global',
      declaration: 'nvgSetColorSpace(wrapper, colorSpace) end',
      annotations: [
        '@param wrapper NVGContextWrapper Wrapped context',
        '@param colorSpace NVGColorSpace Color space to use',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 50,
      kind: 'function',
      owner: '',
      name: 'nvgSetRenderTarget',
      documentation: 'Set NanoVG context render to texture.',
      invocation: 'global',
      declaration: 'nvgSetRenderTarget(ctx, renderTarget) end',
      annotations: [
        '@param ctx NVGContextWrapper Wrapped context',
        '@param renderTarget Texture2D Render texture; pass nil explicitly to clear it',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 57,
      kind: 'function',
      owner: '',
      name: 'nvgSetRenderOrder',
      documentation:
        'Set NanoVG render order (priority).\nLower values render first (at bottom), higher values render last (on top).',
      invocation: 'global',
      declaration: 'nvgSetRenderOrder(ctx, renderOrder) end',
      annotations: [
        '@param ctx NVGContextWrapper Wrapped context',
        '@param renderOrder integer Render priority value',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 65,
      kind: 'function',
      owner: '',
      name: 'nvgBeginFrame',
      documentation:
        'Begin drawing a new frame (automatically sets ViewId from Graphics subsystem).',
      invocation: 'global',
      declaration: 'nvgBeginFrame(ctx, windowWidth, windowHeight, devicePixelRatio) end',
      annotations: [
        '@param ctx NVGContextWrapper NanoVG context',
        '@param windowWidth number Window width in pixels',
        '@param windowHeight number Window height in pixels',
        '@param devicePixelRatio? number Device pixel ratio; defaults to 1',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 70,
      kind: 'function',
      owner: '',
      name: 'nvgCancelFrame',
      documentation: 'Cancel drawing the current frame.',
      invocation: 'global',
      declaration: 'nvgCancelFrame(ctx) end',
      annotations: ['@param ctx NVGContextWrapper NanoVG context', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 75,
      kind: 'function',
      owner: '',
      name: 'nvgEndFrame',
      documentation: 'End drawing flushing remaining render state.',
      invocation: 'global',
      declaration: 'nvgEndFrame(ctx) end',
      annotations: ['@param ctx NVGContextWrapper NanoVG context', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 81,
      kind: 'function',
      owner: '',
      name: 'nvgGlobalCompositeOperation',
      documentation: 'Set the composite operation.',
      invocation: 'global',
      declaration: 'nvgGlobalCompositeOperation(ctx, op) end',
      annotations: ['@param ctx NVGContextWrapper', '@param op integer', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 88,
      kind: 'function',
      owner: '',
      name: 'nvgGlobalCompositeBlendFunc',
      documentation: 'Set the composite operation with custom pixel arithmetic.',
      invocation: 'global',
      declaration: 'nvgGlobalCompositeBlendFunc(ctx, sfactor, dfactor) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param sfactor integer',
        '@param dfactor integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 97,
      kind: 'function',
      owner: '',
      name: 'nvgGlobalCompositeBlendFuncSeparate',
      documentation:
        'Set the composite operation with custom pixel arithmetic for RGB and alpha separately.',
      invocation: 'global',
      declaration:
        'nvgGlobalCompositeBlendFuncSeparate(ctx, srcRGB, dstRGB, srcAlpha, dstAlpha) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param srcRGB integer',
        '@param dstRGB integer',
        '@param srcAlpha integer',
        '@param dstAlpha integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 102,
      kind: 'function',
      owner: '',
      name: 'nvgSave',
      documentation: 'Push and save the current render state into a state stack.',
      invocation: 'global',
      declaration: 'nvgSave(ctx) end',
      annotations: ['@param ctx NVGContextWrapper', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 107,
      kind: 'function',
      owner: '',
      name: 'nvgRestore',
      documentation: 'Pop and restore current render state.',
      invocation: 'global',
      declaration: 'nvgRestore(ctx) end',
      annotations: ['@param ctx NVGContextWrapper', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 112,
      kind: 'function',
      owner: '',
      name: 'nvgReset',
      documentation: 'Reset current render state to default values.',
      invocation: 'global',
      declaration: 'nvgReset(ctx) end',
      annotations: ['@param ctx NVGContextWrapper', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 118,
      kind: 'function',
      owner: '',
      name: 'nvgShapeAntiAlias',
      documentation: 'Set whether to draw antialias for stroke and fill.',
      invocation: 'global',
      declaration: 'nvgShapeAntiAlias(ctx, enabled) end',
      annotations: ['@param ctx NVGContextWrapper', '@param enabled integer', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 123,
      kind: 'function',
      owner: '',
      name: 'nvgFillThinDedup',
      documentation: '',
      invocation: 'global',
      declaration: 'nvgFillThinDedup(ctx, enabled) end',
      annotations: ['@param ctx NVGContextWrapper', '@param enabled integer', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 129,
      kind: 'function',
      owner: '',
      name: 'nvgStrokeColor',
      documentation: 'Set current stroke style to a solid color.',
      invocation: 'global',
      declaration: 'nvgStrokeColor(ctx, color) end',
      annotations: ['@param ctx NVGContextWrapper', '@param color NVGcolor', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 135,
      kind: 'function',
      owner: '',
      name: 'nvgStrokePaint',
      documentation: 'Set current stroke style to a paint.',
      invocation: 'global',
      declaration: 'nvgStrokePaint(ctx, paint) end',
      annotations: ['@param ctx NVGContextWrapper', '@param paint NVGpaint', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 141,
      kind: 'function',
      owner: '',
      name: 'nvgFillColor',
      documentation: 'Set current fill style to a solid color.',
      invocation: 'global',
      declaration: 'nvgFillColor(ctx, color) end',
      annotations: ['@param ctx NVGContextWrapper', '@param color NVGcolor', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 147,
      kind: 'function',
      owner: '',
      name: 'nvgFillPaint',
      documentation: 'Set current fill style to a paint.',
      invocation: 'global',
      declaration: 'nvgFillPaint(ctx, paint) end',
      annotations: ['@param ctx NVGContextWrapper', '@param paint NVGpaint', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 153,
      kind: 'function',
      owner: '',
      name: 'nvgMiterLimit',
      documentation: 'Set the miter limit of the stroke style.',
      invocation: 'global',
      declaration: 'nvgMiterLimit(ctx, limit) end',
      annotations: ['@param ctx NVGContextWrapper', '@param limit number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 159,
      kind: 'function',
      owner: '',
      name: 'nvgStrokeWidth',
      documentation: 'Set the stroke width of the stroke style.',
      invocation: 'global',
      declaration: 'nvgStrokeWidth(ctx, size) end',
      annotations: ['@param ctx NVGContextWrapper', '@param size number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 165,
      kind: 'function',
      owner: '',
      name: 'nvgLineCap',
      documentation: 'Set how the end of the line (cap) is drawn.',
      invocation: 'global',
      declaration: 'nvgLineCap(ctx, cap) end',
      annotations: ['@param ctx NVGContextWrapper', '@param cap integer', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 171,
      kind: 'function',
      owner: '',
      name: 'nvgLineJoin',
      documentation: 'Set how sharp path corners are drawn.',
      invocation: 'global',
      declaration: 'nvgLineJoin(ctx, join) end',
      annotations: ['@param ctx NVGContextWrapper', '@param join integer', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 177,
      kind: 'function',
      owner: '',
      name: 'nvgGlobalAlpha',
      documentation: 'Set the transparency applied to all rendered shapes.',
      invocation: 'global',
      declaration: 'nvgGlobalAlpha(ctx, alpha) end',
      annotations: ['@param ctx NVGContextWrapper', '@param alpha number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 182,
      kind: 'function',
      owner: '',
      name: 'nvgResetTransform',
      documentation: 'Reset current transform to identity matrix.',
      invocation: 'global',
      declaration: 'nvgResetTransform(ctx) end',
      annotations: ['@param ctx NVGContextWrapper', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 193,
      kind: 'function',
      owner: '',
      name: 'nvgTransform',
      documentation: 'Premultiply current coordinate system by specified matrix.',
      invocation: 'global',
      declaration: 'nvgTransform(ctx, a, b, c, d, e, f) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param a number',
        '@param b number',
        '@param c number',
        '@param d number',
        '@param e number',
        '@param f number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 200,
      kind: 'function',
      owner: '',
      name: 'nvgTranslate',
      documentation: 'Translate current coordinate system.',
      invocation: 'global',
      declaration: 'nvgTranslate(ctx, x, y) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 206,
      kind: 'function',
      owner: '',
      name: 'nvgRotate',
      documentation: 'Rotate current coordinate system (angle in radians).',
      invocation: 'global',
      declaration: 'nvgRotate(ctx, angle) end',
      annotations: ['@param ctx NVGContextWrapper', '@param angle number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 212,
      kind: 'function',
      owner: '',
      name: 'nvgSkewX',
      documentation: 'Skew the current coordinate system along X axis (angle in radians).',
      invocation: 'global',
      declaration: 'nvgSkewX(ctx, angle) end',
      annotations: ['@param ctx NVGContextWrapper', '@param angle number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 218,
      kind: 'function',
      owner: '',
      name: 'nvgSkewY',
      documentation: 'Skew the current coordinate system along Y axis (angle in radians).',
      invocation: 'global',
      declaration: 'nvgSkewY(ctx, angle) end',
      annotations: ['@param ctx NVGContextWrapper', '@param angle number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 225,
      kind: 'function',
      owner: '',
      name: 'nvgScale',
      documentation: 'Scale the current coordinate system.',
      invocation: 'global',
      declaration: 'nvgScale(ctx, x, y) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 231,
      kind: 'function',
      owner: '',
      name: 'nvgCurrentTransform',
      documentation: 'Store the top part (a-f) of the current transformation matrix.',
      invocation: 'global',
      declaration: 'nvgCurrentTransform(ctx, xform) end',
      annotations: ['@param ctx NVGContextWrapper', '@param xform table', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 236,
      kind: 'function',
      owner: '',
      name: 'nvgTransformIdentity',
      documentation: 'Set the transform to identity matrix.',
      invocation: 'global',
      declaration: 'nvgTransformIdentity(dst) end',
      annotations: ['@param dst table', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 243,
      kind: 'function',
      owner: '',
      name: 'nvgTransformTranslate',
      documentation: 'Set the transform to translation matrix.',
      invocation: 'global',
      declaration: 'nvgTransformTranslate(dst, tx, ty) end',
      annotations: ['@param dst table', '@param tx number', '@param ty number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 250,
      kind: 'function',
      owner: '',
      name: 'nvgTransformScale',
      documentation: 'Set the transform to scale matrix.',
      invocation: 'global',
      declaration: 'nvgTransformScale(dst, sx, sy) end',
      annotations: ['@param dst table', '@param sx number', '@param sy number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 256,
      kind: 'function',
      owner: '',
      name: 'nvgTransformRotate',
      documentation: 'Set the transform to rotate matrix (angle in radians).',
      invocation: 'global',
      declaration: 'nvgTransformRotate(dst, a) end',
      annotations: ['@param dst table', '@param a number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 262,
      kind: 'function',
      owner: '',
      name: 'nvgTransformSkewX',
      documentation: 'Set the transform to skew-x matrix (angle in radians).',
      invocation: 'global',
      declaration: 'nvgTransformSkewX(dst, a) end',
      annotations: ['@param dst table', '@param a number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 268,
      kind: 'function',
      owner: '',
      name: 'nvgTransformSkewY',
      documentation: 'Set the transform to skew-y matrix (angle in radians).',
      invocation: 'global',
      declaration: 'nvgTransformSkewY(dst, a) end',
      annotations: ['@param dst table', '@param a number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 273,
      kind: 'function',
      owner: '',
      name: 'nvgDegToRad',
      documentation: 'Convert degrees to radians.',
      invocation: 'global',
      declaration: 'nvgDegToRad(deg) end',
      annotations: ['@param deg number', '@return number'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 278,
      kind: 'function',
      owner: '',
      name: 'nvgRadToDeg',
      documentation: 'Convert radians to degrees.',
      invocation: 'global',
      declaration: 'nvgRadToDeg(rad) end',
      annotations: ['@param rad number', '@return number'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 286,
      kind: 'function',
      owner: '',
      name: 'nvgCreateImage',
      documentation:
        'Creates image by loading it from disk.\nSupports all formats including GPU compressed textures (DDS, KTX, PVR, ETC, ASTC).',
      invocation: 'global',
      declaration: 'nvgCreateImage(ctx, path, imageFlags) end',
      annotations: [
        '@param ctx NVGContextWrapper NanoVG context',
        '@param path string File path to the image',
        '@param imageFlags? integer Defaults to 0 (no flags). Image flags (combination of NVGimageFlags: NVG_IMAGE_GENERATE_MIPMAPS, NVG_IMAGE_REPEATX, NVG_IMAGE_REPEATY, NVG_IMAGE_FLIPY, NVG_IMAGE_PREMULTIPLIED, NVG_IMAGE_NEAREST)',
        '@return integer # Image handle, or -1 on failure',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 293,
      kind: 'function',
      owner: '',
      name: 'nvgImageSize',
      documentation: 'Returns the dimensions of a created image.',
      invocation: 'global',
      declaration: 'nvgImageSize(ctx, image) end',
      annotations: [
        '@param ctx NVGContextWrapper NanoVG context',
        '@param image integer Image handle',
        '@return integer # w',
        '@return integer # h',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 299,
      kind: 'function',
      owner: '',
      name: 'nvgDeleteImage',
      documentation: 'Deletes created image.',
      invocation: 'global',
      declaration: 'nvgDeleteImage(ctx, image) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param image integer Image handle to delete',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 306,
      kind: 'function',
      owner: '',
      name: 'nvgCreateVideo',
      documentation:
        'Creates image from a Texture2D for video playback or render-target sampling.\nRender targets are normalized to NanoVG image orientation internally.',
      invocation: 'global',
      declaration: 'nvgCreateVideo(ctx, texture) end',
      annotations: [
        '@param ctx NVGContextWrapper NanoVG context',
        '@param texture Texture2D Texture2D pointer to wrap as a NanoVG image',
        '@return integer # Image handle, or 0 on failure/unsupported platform',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 312,
      kind: 'function',
      owner: '',
      name: 'nvgDeleteVideo',
      documentation: 'Delete a video image created by nvgCreateVideo.',
      invocation: 'global',
      declaration: 'nvgDeleteVideo(ctx, image) end',
      annotations: [
        '@param ctx NVGContextWrapper NanoVG context',
        '@param image integer Image handle to delete',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 323,
      kind: 'function',
      owner: '',
      name: 'nvgLinearGradient',
      documentation: 'Create and return a linear gradient.',
      invocation: 'global',
      declaration: 'nvgLinearGradient(ctx, sx, sy, ex, ey, icol, ocol) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param sx number',
        '@param sy number',
        '@param ex number',
        '@param ey number',
        '@param icol NVGcolor',
        '@param ocol NVGcolor',
        '@return NVGpaint',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 336,
      kind: 'function',
      owner: '',
      name: 'nvgBoxGradient',
      documentation: 'Create and return a box gradient.',
      invocation: 'global',
      declaration: 'nvgBoxGradient(ctx, x, y, w, h, r, f, icol, ocol) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@param w number',
        '@param h number',
        '@param r number',
        '@param f number',
        '@param icol NVGcolor',
        '@param ocol NVGcolor',
        '@return NVGpaint',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 349,
      kind: 'function',
      owner: '',
      name: 'nvgBoxGradientGaussian',
      documentation:
        'Create and return a box gradient with Gaussian (erf) falloff, matching CSS box-shadow / outer glow.',
      invocation: 'global',
      declaration: 'nvgBoxGradientGaussian(ctx, x, y, w, h, r, f, icol, ocol) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@param w number',
        '@param h number',
        '@param r number',
        '@param f number',
        '@param icol NVGcolor',
        '@param ocol NVGcolor',
        '@return NVGpaint',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 360,
      kind: 'function',
      owner: '',
      name: 'nvgRadialGradient',
      documentation: 'Create and return a radial gradient.',
      invocation: 'global',
      declaration: 'nvgRadialGradient(ctx, cx, cy, inr, outr, icol, ocol) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param cx number',
        '@param cy number',
        '@param inr number',
        '@param outr number',
        '@param icol NVGcolor',
        '@param ocol NVGcolor',
        '@return NVGpaint',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 372,
      kind: 'function',
      owner: '',
      name: 'nvgImagePattern',
      documentation: 'Create and return an image pattern.',
      invocation: 'global',
      declaration: 'nvgImagePattern(ctx, ox, oy, ex, ey, angle, image, alpha) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param ox number',
        '@param oy number',
        '@param ex number',
        '@param ey number',
        '@param angle number',
        '@param image integer',
        '@param alpha number',
        '@return NVGpaint',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 384,
      kind: 'function',
      owner: '',
      name: 'nvgImagePatternTinted',
      documentation:
        'Create and return a tinted image pattern. The color tints the image (multiplied in shader).',
      invocation: 'global',
      declaration: 'nvgImagePatternTinted(ctx, ox, oy, ex, ey, angle, image, color) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param ox number',
        '@param oy number',
        '@param ex number',
        '@param ey number',
        '@param angle number',
        '@param image integer',
        '@param color NVGcolor',
        '@return NVGpaint',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 393,
      kind: 'function',
      owner: '',
      name: 'nvgScissor',
      documentation: 'Set the current scissor rectangle.',
      invocation: 'global',
      declaration: 'nvgScissor(ctx, x, y, w, h) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@param w number',
        '@param h number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 402,
      kind: 'function',
      owner: '',
      name: 'nvgIntersectScissor',
      documentation: 'Intersect current scissor rectangle with the specified rectangle.',
      invocation: 'global',
      declaration: 'nvgIntersectScissor(ctx, x, y, w, h) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@param w number',
        '@param h number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 407,
      kind: 'function',
      owner: '',
      name: 'nvgResetScissor',
      documentation: 'Reset and disable scissoring.',
      invocation: 'global',
      declaration: 'nvgResetScissor(ctx) end',
      annotations: ['@param ctx NVGContextWrapper', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 412,
      kind: 'function',
      owner: '',
      name: 'nvgBeginPath',
      documentation: 'Clear the current path and sub-paths.',
      invocation: 'global',
      declaration: 'nvgBeginPath(ctx) end',
      annotations: ['@param ctx NVGContextWrapper', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 419,
      kind: 'function',
      owner: '',
      name: 'nvgMoveTo',
      documentation: 'Start new sub-path with specified point as first point.',
      invocation: 'global',
      declaration: 'nvgMoveTo(ctx, x, y) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 426,
      kind: 'function',
      owner: '',
      name: 'nvgLineTo',
      documentation: 'Add line segment from the last point in the path to the specified point.',
      invocation: 'global',
      declaration: 'nvgLineTo(ctx, x, y) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 437,
      kind: 'function',
      owner: '',
      name: 'nvgBezierTo',
      documentation: 'Add cubic bezier segment from last point in the path.',
      invocation: 'global',
      declaration: 'nvgBezierTo(ctx, c1x, c1y, c2x, c2y, x, y) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param c1x number',
        '@param c1y number',
        '@param c2x number',
        '@param c2y number',
        '@param x number',
        '@param y number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 446,
      kind: 'function',
      owner: '',
      name: 'nvgQuadTo',
      documentation: 'Add quadratic bezier segment from last point in the path.',
      invocation: 'global',
      declaration: 'nvgQuadTo(ctx, cx, cy, x, y) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param cx number',
        '@param cy number',
        '@param x number',
        '@param y number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 456,
      kind: 'function',
      owner: '',
      name: 'nvgArcTo',
      documentation: 'Add an arc segment at the corner defined by the last path point.',
      invocation: 'global',
      declaration: 'nvgArcTo(ctx, x1, y1, x2, y2, radius) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x1 number',
        '@param y1 number',
        '@param x2 number',
        '@param y2 number',
        '@param radius number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 461,
      kind: 'function',
      owner: '',
      name: 'nvgClosePath',
      documentation: 'Close current sub-path with a line segment.',
      invocation: 'global',
      declaration: 'nvgClosePath(ctx) end',
      annotations: ['@param ctx NVGContextWrapper', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 467,
      kind: 'function',
      owner: '',
      name: 'nvgPathWinding',
      documentation: 'Set the current sub-path winding.',
      invocation: 'global',
      declaration: 'nvgPathWinding(ctx, dir) end',
      annotations: ['@param ctx NVGContextWrapper', '@param dir integer', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 478,
      kind: 'function',
      owner: '',
      name: 'nvgArc',
      documentation: 'Create new circle arc shaped sub-path.',
      invocation: 'global',
      declaration: 'nvgArc(ctx, cx, cy, r, a0, a1, dir) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param cx number',
        '@param cy number',
        '@param r number',
        '@param a0 number',
        '@param a1 number',
        '@param dir integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 491,
      kind: 'function',
      owner: '',
      name: 'nvgEllipseArc',
      documentation: 'Create new ellipse arc shaped sub-path.',
      invocation: 'global',
      declaration: 'nvgEllipseArc(ctx, cx, cy, rx, ry, rotation, a0, a1, dir) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param cx number',
        '@param cy number',
        '@param rx number',
        '@param ry number',
        '@param rotation number',
        '@param a0 number',
        '@param a1 number',
        '@param dir integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 500,
      kind: 'function',
      owner: '',
      name: 'nvgRect',
      documentation: 'Create new rectangle shaped sub-path.',
      invocation: 'global',
      declaration: 'nvgRect(ctx, x, y, w, h) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@param w number',
        '@param h number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 510,
      kind: 'function',
      owner: '',
      name: 'nvgRoundedRect',
      documentation: 'Create new rounded rectangle shaped sub-path.',
      invocation: 'global',
      declaration: 'nvgRoundedRect(ctx, x, y, w, h, r) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@param w number',
        '@param h number',
        '@param r number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 523,
      kind: 'function',
      owner: '',
      name: 'nvgRoundedRectVarying',
      documentation:
        'Create new rounded rectangle shaped sub-path with varying radii for each corner.',
      invocation: 'global',
      declaration:
        'nvgRoundedRectVarying(ctx, x, y, w, h, radTopLeft, radTopRight, radBottomRight, radBottomLeft) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@param w number',
        '@param h number',
        '@param radTopLeft number',
        '@param radTopRight number',
        '@param radBottomRight number',
        '@param radBottomLeft number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 532,
      kind: 'function',
      owner: '',
      name: 'nvgEllipse',
      documentation: 'Create new ellipse shaped sub-path.',
      invocation: 'global',
      declaration: 'nvgEllipse(ctx, cx, cy, rx, ry) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param cx number',
        '@param cy number',
        '@param rx number',
        '@param ry number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 540,
      kind: 'function',
      owner: '',
      name: 'nvgCircle',
      documentation: 'Create new circle shaped sub-path.',
      invocation: 'global',
      declaration: 'nvgCircle(ctx, cx, cy, r) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param cx number',
        '@param cy number',
        '@param r number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 545,
      kind: 'function',
      owner: '',
      name: 'nvgFill',
      documentation: 'Fill the current path with current fill style.',
      invocation: 'global',
      declaration: 'nvgFill(ctx) end',
      annotations: ['@param ctx NVGContextWrapper', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 550,
      kind: 'function',
      owner: '',
      name: 'nvgStroke',
      documentation: 'Stroke the current path with current stroke style.',
      invocation: 'global',
      declaration: 'nvgStroke(ctx) end',
      annotations: ['@param ctx NVGContextWrapper', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 557,
      kind: 'function',
      owner: '',
      name: 'nvgCreateFont',
      documentation: 'Create font by loading it from the disk. Returns handle to the font.',
      invocation: 'global',
      declaration: 'nvgCreateFont(ctx, name, filename) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param name string Name used to identify the font',
        '@param filename string Resource path of the font file',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 563,
      kind: 'function',
      owner: '',
      name: 'nvgDeleteFont',
      documentation:
        'Delete a loaded font by handle. Returns 1 when deleted, or 0 for an invalid handle.',
      invocation: 'global',
      declaration: 'nvgDeleteFont(ctx, font) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param font integer Font handle to delete',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 569,
      kind: 'function',
      owner: '',
      name: 'nvgFindFont',
      documentation:
        'Find a loaded font of specified name. Returns handle to it, or -1 if not found.',
      invocation: 'global',
      declaration: 'nvgFindFont(ctx, name) end',
      annotations: ['@param ctx NVGContextWrapper', '@param name string', '@return integer'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 576,
      kind: 'function',
      owner: '',
      name: 'nvgAddFallbackFontId',
      documentation: 'Add a fallback font by handle.',
      invocation: 'global',
      declaration: 'nvgAddFallbackFontId(ctx, baseFont, fallbackFont) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param baseFont integer',
        '@param fallbackFont integer',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 583,
      kind: 'function',
      owner: '',
      name: 'nvgAddFallbackFont',
      documentation: 'Add a fallback font by name.',
      invocation: 'global',
      declaration: 'nvgAddFallbackFont(ctx, baseFont, fallbackFont) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param baseFont string',
        '@param fallbackFont string',
        '@return integer',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 589,
      kind: 'function',
      owner: '',
      name: 'nvgFontSize',
      documentation: 'Set the font size of current text style.',
      invocation: 'global',
      declaration: 'nvgFontSize(ctx, size) end',
      annotations: ['@param ctx NVGContextWrapper', '@param size number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 594,
      kind: 'function',
      owner: '',
      name: 'nvgGetFontSize',
      documentation: 'Get the font size of current text style.',
      invocation: 'global',
      declaration: 'nvgGetFontSize(ctx) end',
      annotations: ['@param ctx NVGContextWrapper', '@return number'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 600,
      kind: 'function',
      owner: '',
      name: 'nvgFontBlur',
      documentation: 'Set the blur of current text style.',
      invocation: 'global',
      declaration: 'nvgFontBlur(ctx, blur) end',
      annotations: ['@param ctx NVGContextWrapper', '@param blur number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 606,
      kind: 'function',
      owner: '',
      name: 'nvgTextLetterSpacing',
      documentation: 'Set the letter spacing of current text style.',
      invocation: 'global',
      declaration: 'nvgTextLetterSpacing(ctx, spacing) end',
      annotations: ['@param ctx NVGContextWrapper', '@param spacing number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 612,
      kind: 'function',
      owner: '',
      name: 'nvgTextLineHeight',
      documentation: 'Set the proportional line height of current text style.',
      invocation: 'global',
      declaration: 'nvgTextLineHeight(ctx, lineHeight) end',
      annotations: ['@param ctx NVGContextWrapper', '@param lineHeight number', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 618,
      kind: 'function',
      owner: '',
      name: 'nvgTextAlign',
      documentation: 'Set the text align of current text style.',
      invocation: 'global',
      declaration: 'nvgTextAlign(ctx, align) end',
      annotations: ['@param ctx NVGContextWrapper', '@param align integer', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 624,
      kind: 'function',
      owner: '',
      name: 'nvgFontFaceId',
      documentation: 'Set the font face based on specified id of current text style.',
      invocation: 'global',
      declaration: 'nvgFontFaceId(ctx, font) end',
      annotations: ['@param ctx NVGContextWrapper', '@param font integer', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 630,
      kind: 'function',
      owner: '',
      name: 'nvgFontFace',
      documentation: 'Set the font face based on specified name of current text style.',
      invocation: 'global',
      declaration: 'nvgFontFace(ctx, font) end',
      annotations: ['@param ctx NVGContextWrapper', '@param font string', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 637,
      kind: 'function',
      owner: '',
      name: 'nvgForceAutoHint',
      documentation:
        "Set whether to use FreeType's auto-hinter (FT_LOAD_FORCE_AUTOHINT).\nDefault is disabled (0), which uses the font's built-in hints.",
      invocation: 'global',
      declaration: 'nvgForceAutoHint(ctx, enabled) end',
      annotations: ['@param ctx NVGContextWrapper', '@param enabled integer', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 642,
      kind: 'function',
      owner: '',
      name: 'nvgGetForceAutoHint',
      documentation: "Get whether FreeType's auto-hinter is enabled.",
      invocation: 'global',
      declaration: 'nvgGetForceAutoHint(ctx) end',
      annotations: ['@param ctx NVGContextWrapper', '@return integer'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 650,
      kind: 'function',
      owner: '',
      name: 'nvgFontSizeMethod',
      documentation:
        'Set the font size method for FreeType.\nNVG_SIZE_PIXEL (0): Use FT_Set_Pixel_Sizes (default).\nNVG_SIZE_CHAR (1): Use FT_Set_Char_Size with 96 DPI.',
      invocation: 'global',
      declaration: 'nvgFontSizeMethod(ctx, method) end',
      annotations: ['@param ctx NVGContextWrapper', '@param method integer', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 655,
      kind: 'function',
      owner: '',
      name: 'nvgGetFontSizeMethod',
      documentation: 'Get the current font size method.',
      invocation: 'global',
      declaration: 'nvgGetFontSizeMethod(ctx) end',
      annotations: ['@param ctx NVGContextWrapper', '@return integer'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 664,
      kind: 'function',
      owner: '',
      name: 'nvgTextScaleMode',
      documentation:
        'Set the text scale mode. Controls how font size is computed when a widget has a transform.\nNVG_TEXT_SCALE_FULL (0, default): fontSize includes xform scale - sharp but may jitter during animations.\nNVG_TEXT_SCALE_DPR_ONLY (1): fontSize uses only DPR - smooth animations, slightly blurry when scaled.\nThis state is saved/restored with nvgSave/nvgRestore.',
      invocation: 'global',
      declaration: 'nvgTextScaleMode(ctx, mode) end',
      annotations: ['@param ctx NVGContextWrapper', '@param mode integer', '@return nil'],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 673,
      kind: 'function',
      owner: '',
      name: 'nvgText',
      documentation: 'Draw text string at specified location. Returns horizontal advance.',
      invocation: 'global',
      declaration: 'nvgText(ctx, x, y, string, end_) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@param string string',
        '@param end_? string',
        '@return number',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 683,
      kind: 'function',
      owner: '',
      name: 'nvgTextBox',
      documentation:
        'Draw multi-line text string at specified location wrapped at the specified width.',
      invocation: 'global',
      declaration: 'nvgTextBox(ctx, x, y, breakRowWidth, string, end_) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@param breakRowWidth number',
        '@param string string',
        '@param end_? string',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 694,
      kind: 'function',
      owner: '',
      name: 'nvgTextBounds',
      documentation:
        'Measure text string. If bounds table is passed, it is reused (no allocation).',
      invocation: 'global',
      declaration: 'nvgTextBounds(ctx, x, y, string, bounds) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@param string string',
        '@param bounds? number[] Optional reusable bounds table',
        '@return number advance',
        '@return number[]? bounds {xmin, ymin, xmax, ymax}',
        '@overload fun(ctx: NVGContextWrapper, x: number, y: number, string: string, endStr?: nil, bounds?: number[]): number, number[]?',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 705,
      kind: 'function',
      owner: '',
      name: 'nvgTextBoxBounds',
      documentation:
        'Measure multi-line text string. If bounds table is passed, it is reused (no allocation).',
      invocation: 'global',
      declaration: 'nvgTextBoxBounds(ctx, x, y, breakRowWidth, string, bounds) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param x number',
        '@param y number',
        '@param breakRowWidth number',
        '@param string string',
        '@param bounds? number[] Optional reusable bounds table',
        '@return number[] bounds {xmin, ymin, xmax, ymax}',
        '@overload fun(ctx: NVGContextWrapper, x: number, y: number, breakRowWidth: number, string: string, endStr: nil, bounds: number[]): number[]',
      ],
    },
    {
      source: '.emmylua/NanoVG.d.lua',
      line: 712,
      kind: 'function',
      owner: '',
      name: 'nvgTextMetrics',
      documentation: 'Returns the vertical metrics based on the current text style.',
      invocation: 'global',
      declaration: 'nvgTextMetrics(ctx) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@return number ascender',
        '@return number descender',
        '@return number lineHeight',
      ],
    },
  ]
}
