import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/NanoVGTypes
// ---@class NVGcolor
// ---@field r number Red component (0.0-1.0)
// ---@field g number Green component (0.0-1.0)
// ---@field b number Blue component (0.0-1.0)
// ---@field a number Alpha component (0.0-1.0)
// ---@class NVGpaint
// ---@field xform number[] Transform matrix (6 floats)
// ---@field extent number[] Extent (2 floats: width, height)
// ---@field radius number Radius
// ---@field feather number Feather
// ---@field innerColor NVGcolor Inner color (for image pattern: tints the image via multiply in shader)
// ---@field outerColor NVGcolor Outer color
// ---@field image integer Image handle
// ---@class NVGglyphPosition
// ---@field str string Character position in string
// ---@field x number X position of the glyph
// ---@field minx number Left bound of the glyph
// ---@field maxx number Right bound of the glyph
// ---@class NVGtextRow
// ---@field start string Start of the row
// ---@field end string End of the row
// ---@field next string Next row start
// ---@field width number Logical width of the row
// ---@field minx number Actual left bound of the row
// ---@field maxx number Actual right bound of the row
// -- Global functions
// --- Create color from RGB values (0-255). Alpha will be set to 255.
// ---@param r number -- unsigned char
// ---@param g number -- unsigned char
// ---@param b number -- unsigned char
// ---@return NVGcolor
// --- Create color from RGB float values (0.0-1.0). Alpha will be set to 1.0.
// ---@param r number
// ---@param g number
// ---@param b number
// ---@return NVGcolor
// --- Create color from RGBA values (0-255).
// ---@param r number -- unsigned char
// ---@param g number -- unsigned char
// ---@param b number -- unsigned char
// ---@param a number -- unsigned char
// ---@return NVGcolor
// --- Create color from RGBA float values (0.0-1.0).
// ---@param r number
// ---@param g number
// ---@param b number
// ---@param a number
// ---@return NVGcolor
// --- Linearly interpolate from color c0 to c1.
// ---@param c0 NVGcolor
// ---@param c1 NVGcolor
// ---@param u number
// ---@return NVGcolor
// --- Set transparency of a color (0-255).
// ---@param c0 NVGcolor
// ---@param a number -- unsigned char
// ---@return NVGcolor
// --- Set transparency of a color (0.0-1.0).
// ---@param c0 NVGcolor
// ---@param a number
// ---@return NVGcolor
// --- Create color from HSL (0.0-1.0). Alpha will be set to 255.
// ---@param h number
// ---@param s number
// ---@param l number
// ---@return NVGcolor
// --- Create color from HSLA. HSL in range [0.0-1.0], alpha in range [0-255].
// ---@param h number
// ---@param s number
// ---@param l number
// ---@param a number -- unsigned char
// ---@return NVGcolor
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'NVGcolor',
      documentation: '',
      invocation: 'global',
      declaration: 'NVGcolor',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 6,
      kind: 'field',
      owner: 'NVGcolor',
      name: 'r',
      documentation: '',
      invocation: 'instance',
      declaration: 'r number Red component (0.0-1.0)',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 7,
      kind: 'field',
      owner: 'NVGcolor',
      name: 'g',
      documentation: '',
      invocation: 'instance',
      declaration: 'g number Green component (0.0-1.0)',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 8,
      kind: 'field',
      owner: 'NVGcolor',
      name: 'b',
      documentation: '',
      invocation: 'instance',
      declaration: 'b number Blue component (0.0-1.0)',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 9,
      kind: 'field',
      owner: 'NVGcolor',
      name: 'a',
      documentation: '',
      invocation: 'instance',
      declaration: 'a number Alpha component (0.0-1.0)',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'NVGcolor',
      documentation: '',
      invocation: 'global',
      declaration: 'NVGcolor = {}',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 13,
      kind: 'class',
      owner: '',
      name: 'NVGpaint',
      documentation: '',
      invocation: 'global',
      declaration: 'NVGpaint',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 14,
      kind: 'field',
      owner: 'NVGpaint',
      name: 'xform',
      documentation: '',
      invocation: 'instance',
      declaration: 'xform number[] Transform matrix (6 floats)',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 15,
      kind: 'field',
      owner: 'NVGpaint',
      name: 'extent',
      documentation: '',
      invocation: 'instance',
      declaration: 'extent number[] Extent (2 floats: width, height)',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 16,
      kind: 'field',
      owner: 'NVGpaint',
      name: 'radius',
      documentation: '',
      invocation: 'instance',
      declaration: 'radius number Radius',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 17,
      kind: 'field',
      owner: 'NVGpaint',
      name: 'feather',
      documentation: '',
      invocation: 'instance',
      declaration: 'feather number Feather',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 18,
      kind: 'field',
      owner: 'NVGpaint',
      name: 'innerColor',
      documentation: '',
      invocation: 'instance',
      declaration:
        'innerColor NVGcolor Inner color (for image pattern: tints the image via multiply in shader)',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 19,
      kind: 'field',
      owner: 'NVGpaint',
      name: 'outerColor',
      documentation: '',
      invocation: 'instance',
      declaration: 'outerColor NVGcolor Outer color',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 20,
      kind: 'field',
      owner: 'NVGpaint',
      name: 'image',
      documentation: '',
      invocation: 'instance',
      declaration: 'image integer Image handle',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'NVGpaint',
      documentation: '',
      invocation: 'global',
      declaration: 'NVGpaint = {}',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 24,
      kind: 'class',
      owner: '',
      name: 'NVGglyphPosition',
      documentation: '',
      invocation: 'global',
      declaration: 'NVGglyphPosition',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 25,
      kind: 'field',
      owner: 'NVGglyphPosition',
      name: 'str',
      documentation: '',
      invocation: 'instance',
      declaration: 'str string Character position in string',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 26,
      kind: 'field',
      owner: 'NVGglyphPosition',
      name: 'x',
      documentation: '',
      invocation: 'instance',
      declaration: 'x number X position of the glyph',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 27,
      kind: 'field',
      owner: 'NVGglyphPosition',
      name: 'minx',
      documentation: '',
      invocation: 'instance',
      declaration: 'minx number Left bound of the glyph',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 28,
      kind: 'field',
      owner: 'NVGglyphPosition',
      name: 'maxx',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxx number Right bound of the glyph',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 29,
      kind: 'value',
      owner: '',
      name: 'NVGglyphPosition',
      documentation: '',
      invocation: 'global',
      declaration: 'NVGglyphPosition = {}',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 32,
      kind: 'class',
      owner: '',
      name: 'NVGtextRow',
      documentation: '',
      invocation: 'global',
      declaration: 'NVGtextRow',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 33,
      kind: 'field',
      owner: 'NVGtextRow',
      name: 'start',
      documentation: '',
      invocation: 'instance',
      declaration: 'start string Start of the row',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 34,
      kind: 'field',
      owner: 'NVGtextRow',
      name: 'end',
      documentation: '',
      invocation: 'instance',
      declaration: 'end string End of the row',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 35,
      kind: 'field',
      owner: 'NVGtextRow',
      name: 'next',
      documentation: '',
      invocation: 'instance',
      declaration: 'next string Next row start',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 36,
      kind: 'field',
      owner: 'NVGtextRow',
      name: 'width',
      documentation: '',
      invocation: 'instance',
      declaration: 'width number Logical width of the row',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 37,
      kind: 'field',
      owner: 'NVGtextRow',
      name: 'minx',
      documentation: '',
      invocation: 'instance',
      declaration: 'minx number Actual left bound of the row',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 38,
      kind: 'field',
      owner: 'NVGtextRow',
      name: 'maxx',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxx number Actual right bound of the row',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 39,
      kind: 'value',
      owner: '',
      name: 'NVGtextRow',
      documentation: '',
      invocation: 'global',
      declaration: 'NVGtextRow = {}',
      annotations: [],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 48,
      kind: 'function',
      owner: '',
      name: 'nvgRGB',
      documentation: 'Create color from RGB values (0-255). Alpha will be set to 255.',
      invocation: 'global',
      declaration: 'nvgRGB(r, g, b) end',
      annotations: [
        '@param r number -- unsigned char',
        '@param g number -- unsigned char',
        '@param b number -- unsigned char',
        '@return NVGcolor',
      ],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 55,
      kind: 'function',
      owner: '',
      name: 'nvgRGBf',
      documentation: 'Create color from RGB float values (0.0-1.0). Alpha will be set to 1.0.',
      invocation: 'global',
      declaration: 'nvgRGBf(r, g, b) end',
      annotations: ['@param r number', '@param g number', '@param b number', '@return NVGcolor'],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 63,
      kind: 'function',
      owner: '',
      name: 'nvgRGBA',
      documentation: 'Create color from RGBA values (0-255).',
      invocation: 'global',
      declaration: 'nvgRGBA(r, g, b, a) end',
      annotations: [
        '@param r number -- unsigned char',
        '@param g number -- unsigned char',
        '@param b number -- unsigned char',
        '@param a number -- unsigned char',
        '@return NVGcolor',
      ],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 71,
      kind: 'function',
      owner: '',
      name: 'nvgRGBAf',
      documentation: 'Create color from RGBA float values (0.0-1.0).',
      invocation: 'global',
      declaration: 'nvgRGBAf(r, g, b, a) end',
      annotations: [
        '@param r number',
        '@param g number',
        '@param b number',
        '@param a number',
        '@return NVGcolor',
      ],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 78,
      kind: 'function',
      owner: '',
      name: 'nvgLerpRGBA',
      documentation: 'Linearly interpolate from color c0 to c1.',
      invocation: 'global',
      declaration: 'nvgLerpRGBA(c0, c1, u) end',
      annotations: [
        '@param c0 NVGcolor',
        '@param c1 NVGcolor',
        '@param u number',
        '@return NVGcolor',
      ],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 84,
      kind: 'function',
      owner: '',
      name: 'nvgTransRGBA',
      documentation: 'Set transparency of a color (0-255).',
      invocation: 'global',
      declaration: 'nvgTransRGBA(c0, a) end',
      annotations: ['@param c0 NVGcolor', '@param a number -- unsigned char', '@return NVGcolor'],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 90,
      kind: 'function',
      owner: '',
      name: 'nvgTransRGBAf',
      documentation: 'Set transparency of a color (0.0-1.0).',
      invocation: 'global',
      declaration: 'nvgTransRGBAf(c0, a) end',
      annotations: ['@param c0 NVGcolor', '@param a number', '@return NVGcolor'],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 97,
      kind: 'function',
      owner: '',
      name: 'nvgHSL',
      documentation: 'Create color from HSL (0.0-1.0). Alpha will be set to 255.',
      invocation: 'global',
      declaration: 'nvgHSL(h, s, l) end',
      annotations: ['@param h number', '@param s number', '@param l number', '@return NVGcolor'],
    },
    {
      source: '.emmylua/NanoVGTypes.d.lua',
      line: 105,
      kind: 'function',
      owner: '',
      name: 'nvgHSLA',
      documentation: 'Create color from HSLA. HSL in range [0.0-1.0], alpha in range [0-255].',
      invocation: 'global',
      declaration: 'nvgHSLA(h, s, l, a) end',
      annotations: [
        '@param h number',
        '@param s number',
        '@param l number',
        '@param a number -- unsigned char',
        '@return NVGcolor',
      ],
    },
  ]
}
