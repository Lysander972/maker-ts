import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from UI/Svg
// ---@class SvgResource : Resource
// ---@class SvgElement : RefCounted
// ---@field valid boolean Whether the instance still owns this element generation.
// ---@field id string Original SVG id; empty for anonymous or invalid elements.
// ---@field tagName string Parsed SVG tag name; empty after invalidation.
// ---@field localName string Local SVG tag name; empty after invalidation.
// ---@field parentElement SvgElement Parent instance element; nil at the root or after invalidation.
// ---@field transformOrigin Vector2 Local script origin, excluding authored transforms; writes use SetTransformOrigin.
// ---@field translate Vector2 Local script translation, excluding authored transforms; writes use SetTranslate.
// ---@field rotate number Script rotation in degrees, excluding authored transforms; writes use SetRotate.
// ---@field scale Vector2 Script scale, excluding authored transforms; writes use SetScale.
// ---@field fill string Evaluated CSS paint string; accepts colors, none, currentColor and local url(#id) with fallback. For Color use SetFill.
// ---@field stroke string Evaluated CSS stroke paint string; same syntax as fill. For Color use SetStroke.
// ---@field color Color Evaluated currentColor value copied as Color; writes use SetColor. Use SetColor(string) for CSS colors.
// ---@field stopColor string CSS color or currentColor string; for Color use SetStopColor. Other paint syntax is unsupported.
// ---@field stopOpacity number Finite stop opacity in [0,1]; invalid writes are ignored.
// ---@field colorInterpolation "sRGB"|"linearRGB"|"auto"|"" Gradient interpolation only; auto reads as sRGB, empty after invalidation. Invalid writes are ignored.
// ---@field opacity number Evaluated element opacity; writes use SetOpacity.
// ---@field display string Evaluated inline/none display eligibility; writes use SetDisplay.
// ---@field visibility string Evaluated visibility, independent of display; writes use SetVisibility.
// ---@field pointerEvents "none"|"auto"|"visiblePainted"|"visibleFill"|"visibleStroke"|"visible"|"painted"|"fill"|"stroke"|"all"|"" Hit-test eligibility; bounding-box is unsupported. Writes use SetPointerEvents; invalid writes are ignored.
// ---@field strokeLinecap "butt"|"round"|"square"|"" Stroke endpoint shape. Writes use SetStrokeLinecap; invalid writes are ignored.
// ---@field strokeLinejoin "miter"|"round"|"bevel"|"" Stroke corner shape; arcs and miter-clip are unsupported. Writes use SetStrokeLinejoin; invalid writes are ignored.
// ---@field fillRule "nonzero"|"evenodd"|"" Fill winding rule. Writes use SetFillRule; invalid writes are ignored.
// ---@field clipRule "nonzero"|"evenodd"|"" Winding rule for geometry inside a clipPath. Writes use SetClipRule; invalid writes are ignored.
// ---@field paintOrder "normal"|"fill"|"stroke"|"markers"|"fill stroke"|"fill markers"|"stroke fill"|"stroke markers"|"markers fill"|"markers stroke"|"fill stroke markers"|"fill markers stroke"|"stroke fill markers"|"stroke markers fill"|"markers fill stroke"|"markers stroke fill"|"" Paint order; markers tokens are accepted but markers are not rendered. Reads normalize to fill stroke or stroke fill. Writes use SetPaintOrder; invalid writes are ignored.
// ---@field fillOpacity number Fill opacity in [0,1], excluding group compositing. Writes use SetFillOpacity; invalid writes are ignored.
// ---@field strokeOpacity number Stroke opacity in [0,1], excluding group compositing. Writes use SetStrokeOpacity; invalid writes are ignored.
// ---@field strokeMiterlimit number Stroke miter limit, at least 1. Writes use SetStrokeMiterlimit; invalid writes are ignored.
// ---@field clipPath string Evaluated none/url(#id); writes accept local references and resolve missing/wrong-type targets to none.
// ---@field strokeWidth number Evaluated nonnegative user-unit width; use SetStrokeWidth(string) for units and percentages.
// ---@field strokeDashoffset number Evaluated signed user-unit dash offset; use SetStrokeDashoffset(string) for units and percentages.
// ---@field strokeDasharray number[] Copied user-unit lengths (at most 256 nonnegative values); empty means none. Use SetStrokeDasharray(string) for units.
// ---@field overflow "visible"|"hidden"|"scroll"|"auto"|"" Viewport overflow; scroll reads as hidden and auto reads as visible. Empty after invalidation; invalid writes are ignored.
// ---@field cubicPathPoints Vector2[] Normalized cubic points copied into a Lua array; writes use SetCubicPathPoints with fixed topology.
// --- Return false after the owning instance is destroyed, unloaded or reloaded.
// ---@return boolean
// --- Return the original SVG id.
// ---@return string
// --- Return the parsed SVG tag name; empty after invalidation.
// ---@return string
// --- Return the local tag name; supported SVG element names have no prefix.
// ---@return string
// --- Return the containing instance node, or nil at the root.
// ---@return SvgElement
// --- Find a descendant within this group or use instance.
// ---@param id string
// ---@return SvgElement
// --- Set the local script rotation/scale pivot.
// ---@param x number
// ---@param y number
// ---@return boolean
// --- Set the local script rotation/scale origin through the scalar setter.
// ---@param origin Vector2
// ---@return boolean
// --- Return the local script rotation/scale origin, excluding authored transforms; zero after invalidation.
// ---@return Vector2
// --- Set the local script translation modifier.
// ---@param x number
// ---@param y number
// ---@return boolean
// --- Set the local script translation modifier through the scalar setter.
// ---@param translate Vector2
// ---@return boolean
// --- Return the local script translation modifier, excluding authored transforms; zero after invalidation.
// ---@return Vector2
// --- Set clockwise script rotation in degrees.
// ---@param degrees number
// ---@return boolean
// --- Return script rotation in degrees, excluding authored transforms; zero after invalidation.
// ---@return number
// --- Set the local script scale modifier.
// ---@param x number
// ---@param y number
// ---@return boolean
// --- Set the local script scale modifier through the scalar setter.
// ---@param scale Vector2
// ---@return boolean
// --- Return the local script scale modifier, excluding authored transforms; one after invalidation.
// ---@return Vector2
// --- Override the complete local matrix, preserving underlying animation.
// ---@param a number
// ---@param b number
// ---@param c number
// ---@param d number
// ---@param e number
// ---@param f number
// ---@return boolean
// --- Restore the animated matrix times the script modifier.
// ---@return boolean
// --- Override fill with a solid Color, including descendants that inherit fill.
// ---@param color Color
// ---@return boolean
// --- Override fill with a CSS color, none, currentColor or url(#id) with an optional color/none fallback.
// --- External paint servers are unsupported. Invalid input or handles return false without changes.
// ---@param value string
// ---@return boolean
// --- Return evaluated paint with symbolic values and fallback preserved; empty after invalidation.
// ---@return string
// --- Override stroke with a finite solid color; invalid input or handles return false without changes.
// ---@param color Color
// ---@return boolean
// --- Override stroke with the same supported syntax as SetFill(String).
// ---@param value string
// ---@return boolean
// --- Return evaluated stroke paint; empty after invalidation.
// ---@return string
// --- Override inherited currentColor with a finite solid color; return false without changes on failure.
// ---@param color Color
// ---@return boolean
// --- Override inherited currentColor with a supported CSS color; CSS-wide keywords are not accepted.
// ---@param value string
// ---@return boolean
// --- Return evaluated currentColor, excluding paint opacity; transparent black after invalidation.
// ---@return Color
// --- Override stop-color with a finite solid color, clearing currentColor; return false on failure.
// ---@param color Color
// ---@return boolean
// --- Override stop-color with a supported CSS color or currentColor; invalid values are rejected.
// ---@param value string
// ---@return boolean
// --- Return evaluated stop-color, preserving currentColor; empty after invalidation.
// ---@return string
// --- Override stop opacity with a finite value in [0,1]; return false without changes on failure.
// ---@param value number
// ---@return boolean
// --- Return evaluated stop opacity, excluding the color's alpha; zero after invalidation.
// ---@return number
// --- Override inherited gradient interpolation with sRGB, linearRGB or auto (resolved to sRGB).
// --- Return false for invalid input or handles; this does not enable other SVG interpolation effects.
// ---@param value "sRGB"|"linearRGB"|"auto"
// ---@return boolean
// --- Return evaluated sRGB/linearRGB gradient interpolation; empty after invalidation.
// ---@return "sRGB"|"linearRGB"|""
// --- Remove fill override and restore the current animated/inherited value.
// ---@return boolean
// --- Set element/group opacity in [0,1].
// ---@param opacity number
// ---@return boolean
// --- Return evaluated element opacity, excluding ancestor group compositing; zero after invalidation.
// ---@return number
// --- Set subtree display eligibility with inline or none; reject invalid values without changes.
// ---@param display string
// ---@return boolean
// --- Return evaluated subtree display eligibility as inline or none; empty after invalidation.
// ---@return string
// --- Return evaluated visible/hidden, normalizing collapse to hidden; empty after invalidation.
// ---@return string
// --- Override inherited/animated visibility with visible, hidden or collapse; reject invalid input/handles.
// ---@param visibility string
// ---@return boolean
// --- Hit-test eligibility; bounding-box is unsupported.
// --- Override this instance; invalid input/handles return false without changes.
// ---@param value "none"|"auto"|"visiblePainted"|"visibleFill"|"visibleStroke"|"visible"|"painted"|"fill"|"stroke"|"all"
// ---@return boolean
// --- Return the evaluated value; empty after invalidation.
// ---@return "none"|"auto"|"visiblePainted"|"visibleFill"|"visibleStroke"|"visible"|"painted"|"fill"|"stroke"|"all"|""
// --- Stroke endpoint shape.
// --- Override this instance; invalid input/handles return false without changes.
// ---@param value "butt"|"round"|"square"
// ---@return boolean
// --- Return the evaluated value; empty after invalidation.
// ---@return "butt"|"round"|"square"|""
// --- Stroke corner shape; arcs and miter-clip are unsupported.
// --- Override this instance; invalid input/handles return false without changes.
// ---@param value "miter"|"round"|"bevel"
// ---@return boolean
// --- Return the evaluated value; empty after invalidation.
// ---@return "miter"|"round"|"bevel"|""
// --- Fill winding rule.
// --- Override this instance; invalid input/handles return false without changes.
// ---@param value "nonzero"|"evenodd"
// ---@return boolean
// --- Return the evaluated value; empty after invalidation.
// ---@return "nonzero"|"evenodd"|""
// --- Winding rule for geometry inside a clipPath.
// --- Override this instance; invalid input/handles return false without changes.
// ---@param value "nonzero"|"evenodd"
// ---@return boolean
// --- Return the evaluated value; empty after invalidation.
// ---@return "nonzero"|"evenodd"|""
// --- Paint order; markers tokens are accepted but markers are not rendered. Reads normalize to fill stroke or stroke fill.
// --- Override this instance; invalid input/handles return false without changes.
// ---@param value "normal"|"fill"|"stroke"|"markers"|"fill stroke"|"fill markers"|"stroke fill"|"stroke markers"|"markers fill"|"markers stroke"|"fill stroke markers"|"fill markers stroke"|"stroke fill markers"|"stroke markers fill"|"markers fill stroke"|"markers stroke fill"
// ---@return boolean
// --- Return the evaluated value; empty after invalidation.
// ---@return "fill stroke"|"stroke fill"|""
// --- Fill opacity in [0,1], excluding group compositing.
// --- Override this instance; invalid input/handles return false without changes.
// ---@param value number
// ---@return boolean
// --- Return the evaluated value; zero after invalidation.
// ---@return number
// --- Stroke opacity in [0,1], excluding group compositing.
// --- Override this instance; invalid input/handles return false without changes.
// ---@param value number
// ---@return boolean
// --- Return the evaluated value; zero after invalidation.
// ---@return number
// --- Stroke miter limit, at least 1.
// --- Override this instance; invalid input/handles return false without changes.
// ---@param value number
// ---@return boolean
// --- Return the evaluated value; zero after invalidation.
// ---@return number
// --- Override clipping with none or a local url(#id), accepting optional quotes and whitespace.
// --- Missing/non-clipPath targets resolve to none as during loading; malformed/external values are rejected.
// ---@param value string
// ---@return boolean
// --- Return evaluated none/url(#id), or empty after invalidation; clip-path does not inherit by default.
// ---@return string
// --- Override stroke width with a nonnegative length. Supports unitless, px/pt/pc/mm/cm/in/em/ex and percent.
// --- Percentages follow the current viewport diagonal; em/ex use the declaring element's loaded font size.
// ---@param value string
// ---@return boolean
// --- Override stroke width with finite nonnegative SVG user units; return false without changes on failure.
// ---@param value number
// ---@return boolean
// --- Return evaluated stroke width in SVG user units; zero after invalidation.
// ---@return number
// --- Override dash offset with the same length syntax as stroke width, including negative lengths/percentages.
// ---@param value string
// ---@return boolean
// --- Override dash offset with finite SVG user units, including negative values; return false on failure.
// ---@param value number
// ---@return boolean
// --- Return evaluated dash offset in SVG user units; zero after invalidation.
// ---@return number
// --- Override dashes with none or up to 256 comma/space-separated lengths using stroke width's units.
// --- Retain percentages through inheritance and viewport changes; invalid input leaves the override unchanged.
// ---@param value string
// ---@return boolean
// --- Override dashes with up to 256 finite nonnegative user-unit lengths; an empty array means none.
// --- Odd lists repeat during stroking, and all-zero lists produce a solid stroke. Return false on failure.
// ---@param values number[]
// ---@return boolean
// --- Return a copy of evaluated dash lengths in user units; empty for none or after invalidation.
// ---@return number[]
// --- Override viewport overflow; scroll clips like hidden and auto resolves to visible. No scrolling UI is created.
// --- Invalid input/handles return false without changes; only viewport containers clip.
// ---@param value "visible"|"hidden"|"scroll"|"auto"
// ---@return boolean
// --- Return evaluated visible/hidden overflow; empty after invalidation.
// ---@return "visible"|"hidden"|""
// --- Remove one script override by its SVG property name, restoring authored/animated/inherited style.
// --- Other overrides are retained; unsupported names or invalid handles return false.
// ---@param property "fill"|"stroke"|"color"|"opacity"|"fill-opacity"|"stroke-opacity"|"stroke-width"|"stroke-miterlimit"|"stroke-dasharray"|"stroke-dashoffset"|"paint-order"|"stroke-linecap"|"stroke-linejoin"|"fill-rule"|"clip-rule"|"visibility"|"display"|"clip-path"|"pointer-events"|"stop-color"|"stop-opacity"|"overflow"|"color-interpolation"
// ---@return boolean
// --- Replace instance line geometry without changing the shared resource.
// ---@param x1 number
// ---@param y1 number
// ---@param x2 number
// ---@param y2 number
// ---@return boolean
// --- Return normalized cubic control points in subpath order.
// ---@return Vector2[]
// --- Set points using exactly the current normalized subpath layout.
// ---@param points Vector2[]
// ---@return boolean
// --- Bind SVG values/keyTimes lists once for native sampling; no per-frame parsing.
// ---@param property string
// ---@param values string
// ---@param keyTimes string
// ---@param duration number
// ---@param loop boolean
// ---@param transformType? string
// ---@return boolean
// ---@class SvgInstance : Object
// ---@field currentTime number Non-wrapped time in seconds; writes use SetCurrentTime without changing playback state.
// ---@field playbackRate number Nonnegative timeline multiplier; writes use SetPlaybackRate.
// ---@field animationsPaused boolean Whether timeline advancement is paused; use PauseAnimations/UnpauseAnimations to change it.
// ---@field loaded boolean Whether a document is loaded.
// ---@field error string Most recent load or rendering error.
// ---@field width number Root viewport width in SVG logical units.
// ---@field height number Root viewport height in SVG logical units.
// --- Load a .svg resource; failure preserves the previous document and node handles.
// ---@param path string
// ---@return boolean
// --- Unload and invalidate all existing node handles.
// ---@return nil
// --- Advance the playing clock by nonnegative seconds.
// ---@param dt number
// ---@return nil
// --- Evaluate an absolute nonnegative time without changing playback state.
// ---@param seconds number
// ---@return boolean
// --- Resume Update-driven playback.
// ---@return nil
// --- PauseAnimations clock advancement.
// ---@return nil
// --- Set a finite nonnegative playback multiplier.
// ---@param speed number
// ---@return boolean
// --- Return the nonnegative timeline multiplier.
// ---@return number
// --- Return the unwrapped time in seconds.
// ---@return number
// --- Return whether timeline advancement is paused.
// ---@return boolean
// --- Return whether a document is loaded.
// ---@return boolean
// --- Return the most recent error.
// ---@return string
// --- Return the SVG viewport width.
// ---@return number
// --- Return the SVG viewport height.
// ---@return number
// --- Find an instance node by SVG id.
// ---@param id string
// ---@return SvgElement
// --- Pick in SVG viewport coordinates; tolerance is in viewport units and should account for display scale.
// --- Return the first ElementsFromPoint result, including an eligible root SVG in blank space, or nil.
// --- The viewport's right and bottom edges are excluded.
// --- Hits inside a use instance return its outermost use host in the loaded document.
// --- pointer-events="bounding-box" is unsupported; that declaration is ignored.
// ---@param x number
// ---@param y number
// ---@param tolerance? number
// ---@return SvgElement
// --- Return all eligible elements, topmost first and without duplicates, using ElementFromPoint's content hit rules.
// --- The root SVG viewport is included last, even in blank space, subject to display, visibility, pointer-events and clipping.
// --- The viewport's right and bottom edges are excluded. pointer-events="bounding-box" is unsupported and ignored.
// --- Each use instance contributes its outermost use host once, rather than its shadow-tree descendants.
// --- Coordinates are in SVG viewport units; tolerance defaults to 0.1. No prior draw is required.
// --- Return an empty array for no hits, an unloaded instance or invalid coordinates/tolerance.
// ---@param x number
// ---@param y number
// ---@param tolerance? number
// ---@return SvgElement[]
// -- Global functions
// --- Create an independent SVG instance, registering its resource type in the canvas's context if needed.
// ---@param ctx NVGContextWrapper
// ---@return SvgInstance
// --- Draw into an active NanoVG frame, preserving state but not an unfinished path.
// ---@param ctx NVGContextWrapper
// ---@param instance SvgInstance
// ---@return boolean
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Svg.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'SvgResource',
      documentation: '',
      invocation: 'global',
      declaration: 'SvgResource : Resource',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 6,
      kind: 'value',
      owner: '',
      name: 'SvgResource',
      documentation: '',
      invocation: 'global',
      declaration: 'SvgResource = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 9,
      kind: 'class',
      owner: '',
      name: 'SvgElement',
      documentation: '',
      invocation: 'global',
      declaration: 'SvgElement : RefCounted',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 10,
      kind: 'field',
      owner: 'SvgElement',
      name: 'valid',
      documentation: '',
      invocation: 'instance',
      declaration: 'valid boolean Whether the instance still owns this element generation.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 11,
      kind: 'field',
      owner: 'SvgElement',
      name: 'id',
      documentation: '',
      invocation: 'instance',
      declaration: 'id string Original SVG id; empty for anonymous or invalid elements.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 12,
      kind: 'field',
      owner: 'SvgElement',
      name: 'tagName',
      documentation: '',
      invocation: 'instance',
      declaration: 'tagName string Parsed SVG tag name; empty after invalidation.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 13,
      kind: 'field',
      owner: 'SvgElement',
      name: 'localName',
      documentation: '',
      invocation: 'instance',
      declaration: 'localName string Local SVG tag name; empty after invalidation.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 14,
      kind: 'field',
      owner: 'SvgElement',
      name: 'parentElement',
      documentation: '',
      invocation: 'instance',
      declaration:
        'parentElement SvgElement Parent instance element; nil at the root or after invalidation.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 15,
      kind: 'field',
      owner: 'SvgElement',
      name: 'transformOrigin',
      documentation: '',
      invocation: 'instance',
      declaration:
        'transformOrigin Vector2 Local script origin, excluding authored transforms; writes use SetTransformOrigin.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 16,
      kind: 'field',
      owner: 'SvgElement',
      name: 'translate',
      documentation: '',
      invocation: 'instance',
      declaration:
        'translate Vector2 Local script translation, excluding authored transforms; writes use SetTranslate.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 17,
      kind: 'field',
      owner: 'SvgElement',
      name: 'rotate',
      documentation: '',
      invocation: 'instance',
      declaration:
        'rotate number Script rotation in degrees, excluding authored transforms; writes use SetRotate.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 18,
      kind: 'field',
      owner: 'SvgElement',
      name: 'scale',
      documentation: '',
      invocation: 'instance',
      declaration:
        'scale Vector2 Script scale, excluding authored transforms; writes use SetScale.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 19,
      kind: 'field',
      owner: 'SvgElement',
      name: 'fill',
      documentation: '',
      invocation: 'instance',
      declaration:
        'fill string Evaluated CSS paint string; accepts colors, none, currentColor and local url(#id) with fallback. For Color use SetFill.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 20,
      kind: 'field',
      owner: 'SvgElement',
      name: 'stroke',
      documentation: '',
      invocation: 'instance',
      declaration:
        'stroke string Evaluated CSS stroke paint string; same syntax as fill. For Color use SetStroke.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 21,
      kind: 'field',
      owner: 'SvgElement',
      name: 'color',
      documentation: '',
      invocation: 'instance',
      declaration:
        'color Color Evaluated currentColor value copied as Color; writes use SetColor. Use SetColor(string) for CSS colors.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 22,
      kind: 'field',
      owner: 'SvgElement',
      name: 'stopColor',
      documentation: '',
      invocation: 'instance',
      declaration:
        'stopColor string CSS color or currentColor string; for Color use SetStopColor. Other paint syntax is unsupported.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 23,
      kind: 'field',
      owner: 'SvgElement',
      name: 'stopOpacity',
      documentation: '',
      invocation: 'instance',
      declaration: 'stopOpacity number Finite stop opacity in [0,1]; invalid writes are ignored.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 24,
      kind: 'field',
      owner: 'SvgElement',
      name: 'colorInterpolation',
      documentation: '',
      invocation: 'instance',
      declaration:
        'colorInterpolation "sRGB"|"linearRGB"|"auto"|"" Gradient interpolation only; auto reads as sRGB, empty after invalidation. Invalid writes are ignored.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 25,
      kind: 'field',
      owner: 'SvgElement',
      name: 'opacity',
      documentation: '',
      invocation: 'instance',
      declaration: 'opacity number Evaluated element opacity; writes use SetOpacity.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 26,
      kind: 'field',
      owner: 'SvgElement',
      name: 'display',
      documentation: '',
      invocation: 'instance',
      declaration:
        'display string Evaluated inline/none display eligibility; writes use SetDisplay.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 27,
      kind: 'field',
      owner: 'SvgElement',
      name: 'visibility',
      documentation: '',
      invocation: 'instance',
      declaration:
        'visibility string Evaluated visibility, independent of display; writes use SetVisibility.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 28,
      kind: 'field',
      owner: 'SvgElement',
      name: 'pointerEvents',
      documentation: '',
      invocation: 'instance',
      declaration:
        'pointerEvents "none"|"auto"|"visiblePainted"|"visibleFill"|"visibleStroke"|"visible"|"painted"|"fill"|"stroke"|"all"|"" Hit-test eligibility; bounding-box is unsupported. Writes use SetPointerEvents; invalid writes are ignored.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 29,
      kind: 'field',
      owner: 'SvgElement',
      name: 'strokeLinecap',
      documentation: '',
      invocation: 'instance',
      declaration:
        'strokeLinecap "butt"|"round"|"square"|"" Stroke endpoint shape. Writes use SetStrokeLinecap; invalid writes are ignored.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 30,
      kind: 'field',
      owner: 'SvgElement',
      name: 'strokeLinejoin',
      documentation: '',
      invocation: 'instance',
      declaration:
        'strokeLinejoin "miter"|"round"|"bevel"|"" Stroke corner shape; arcs and miter-clip are unsupported. Writes use SetStrokeLinejoin; invalid writes are ignored.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 31,
      kind: 'field',
      owner: 'SvgElement',
      name: 'fillRule',
      documentation: '',
      invocation: 'instance',
      declaration:
        'fillRule "nonzero"|"evenodd"|"" Fill winding rule. Writes use SetFillRule; invalid writes are ignored.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 32,
      kind: 'field',
      owner: 'SvgElement',
      name: 'clipRule',
      documentation: '',
      invocation: 'instance',
      declaration:
        'clipRule "nonzero"|"evenodd"|"" Winding rule for geometry inside a clipPath. Writes use SetClipRule; invalid writes are ignored.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 33,
      kind: 'field',
      owner: 'SvgElement',
      name: 'paintOrder',
      documentation: '',
      invocation: 'instance',
      declaration:
        'paintOrder "normal"|"fill"|"stroke"|"markers"|"fill stroke"|"fill markers"|"stroke fill"|"stroke markers"|"markers fill"|"markers stroke"|"fill stroke markers"|"fill markers stroke"|"stroke fill markers"|"stroke markers fill"|"markers fill stroke"|"markers stroke fill"|"" Paint order; markers tokens are accepted but markers are not rendered. Reads normalize to fill stroke or stroke fill. Writes use SetPaintOrder; invalid writes are ignored.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 34,
      kind: 'field',
      owner: 'SvgElement',
      name: 'fillOpacity',
      documentation: '',
      invocation: 'instance',
      declaration:
        'fillOpacity number Fill opacity in [0,1], excluding group compositing. Writes use SetFillOpacity; invalid writes are ignored.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 35,
      kind: 'field',
      owner: 'SvgElement',
      name: 'strokeOpacity',
      documentation: '',
      invocation: 'instance',
      declaration:
        'strokeOpacity number Stroke opacity in [0,1], excluding group compositing. Writes use SetStrokeOpacity; invalid writes are ignored.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 36,
      kind: 'field',
      owner: 'SvgElement',
      name: 'strokeMiterlimit',
      documentation: '',
      invocation: 'instance',
      declaration:
        'strokeMiterlimit number Stroke miter limit, at least 1. Writes use SetStrokeMiterlimit; invalid writes are ignored.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 37,
      kind: 'field',
      owner: 'SvgElement',
      name: 'clipPath',
      documentation: '',
      invocation: 'instance',
      declaration:
        'clipPath string Evaluated none/url(#id); writes accept local references and resolve missing/wrong-type targets to none.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 38,
      kind: 'field',
      owner: 'SvgElement',
      name: 'strokeWidth',
      documentation: '',
      invocation: 'instance',
      declaration:
        'strokeWidth number Evaluated nonnegative user-unit width; use SetStrokeWidth(string) for units and percentages.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 39,
      kind: 'field',
      owner: 'SvgElement',
      name: 'strokeDashoffset',
      documentation: '',
      invocation: 'instance',
      declaration:
        'strokeDashoffset number Evaluated signed user-unit dash offset; use SetStrokeDashoffset(string) for units and percentages.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 40,
      kind: 'field',
      owner: 'SvgElement',
      name: 'strokeDasharray',
      documentation: '',
      invocation: 'instance',
      declaration:
        'strokeDasharray number[] Copied user-unit lengths (at most 256 nonnegative values); empty means none. Use SetStrokeDasharray(string) for units.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 41,
      kind: 'field',
      owner: 'SvgElement',
      name: 'overflow',
      documentation: '',
      invocation: 'instance',
      declaration:
        'overflow "visible"|"hidden"|"scroll"|"auto"|"" Viewport overflow; scroll reads as hidden and auto reads as visible. Empty after invalidation; invalid writes are ignored.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 42,
      kind: 'field',
      owner: 'SvgElement',
      name: 'cubicPathPoints',
      documentation: '',
      invocation: 'instance',
      declaration:
        'cubicPathPoints Vector2[] Normalized cubic points copied into a Lua array; writes use SetCubicPathPoints with fixed topology.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 43,
      kind: 'value',
      owner: '',
      name: 'SvgElement',
      documentation: '',
      invocation: 'global',
      declaration: 'SvgElement = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 47,
      kind: 'function',
      owner: 'SvgElement',
      name: 'IsValid',
      documentation: 'Return false after the owning instance is destroyed, unloaded or reloaded.',
      invocation: 'instance',
      declaration: 'SvgElement:IsValid() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 51,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetId',
      documentation: 'Return the original SVG id.',
      invocation: 'instance',
      declaration: 'SvgElement:GetId() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 55,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetTagName',
      documentation: 'Return the parsed SVG tag name; empty after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetTagName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 59,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetLocalName',
      documentation: 'Return the local tag name; supported SVG element names have no prefix.',
      invocation: 'instance',
      declaration: 'SvgElement:GetLocalName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 63,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetParentElement',
      documentation: 'Return the containing instance node, or nil at the root.',
      invocation: 'instance',
      declaration: 'SvgElement:GetParentElement() end',
      annotations: ['@return SvgElement'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 68,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetElementById',
      documentation: 'Find a descendant within this group or use instance.',
      invocation: 'instance',
      declaration: 'SvgElement:GetElementById(id) end',
      annotations: ['@param id string', '@return SvgElement'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 74,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetTransformOrigin',
      documentation: 'Set the local script rotation/scale pivot.',
      invocation: 'instance',
      declaration: 'SvgElement:SetTransformOrigin(x, y) end',
      annotations: ['@param x number', '@param y number', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 79,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetTransformOrigin',
      documentation: 'Set the local script rotation/scale origin through the scalar setter.',
      invocation: 'instance',
      declaration: 'SvgElement:SetTransformOrigin(origin) end',
      annotations: ['@param origin Vector2', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 83,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetTransformOrigin',
      documentation:
        'Return the local script rotation/scale origin, excluding authored transforms; zero after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetTransformOrigin() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 89,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetTranslate',
      documentation: 'Set the local script translation modifier.',
      invocation: 'instance',
      declaration: 'SvgElement:SetTranslate(x, y) end',
      annotations: ['@param x number', '@param y number', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 94,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetTranslate',
      documentation: 'Set the local script translation modifier through the scalar setter.',
      invocation: 'instance',
      declaration: 'SvgElement:SetTranslate(translate) end',
      annotations: ['@param translate Vector2', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 98,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetTranslate',
      documentation:
        'Return the local script translation modifier, excluding authored transforms; zero after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetTranslate() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 103,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetRotate',
      documentation: 'Set clockwise script rotation in degrees.',
      invocation: 'instance',
      declaration: 'SvgElement:SetRotate(degrees) end',
      annotations: ['@param degrees number', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 107,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetRotate',
      documentation:
        'Return script rotation in degrees, excluding authored transforms; zero after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetRotate() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 113,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetScale',
      documentation: 'Set the local script scale modifier.',
      invocation: 'instance',
      declaration: 'SvgElement:SetScale(x, y) end',
      annotations: ['@param x number', '@param y number', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 118,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetScale',
      documentation: 'Set the local script scale modifier through the scalar setter.',
      invocation: 'instance',
      declaration: 'SvgElement:SetScale(scale) end',
      annotations: ['@param scale Vector2', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 122,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetScale',
      documentation:
        'Return the local script scale modifier, excluding authored transforms; one after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetScale() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 132,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetTransformOverride',
      documentation: 'Override the complete local matrix, preserving underlying animation.',
      invocation: 'instance',
      declaration: 'SvgElement:SetTransformOverride(a, b, c, d, e, f) end',
      annotations: [
        '@param a number',
        '@param b number',
        '@param c number',
        '@param d number',
        '@param e number',
        '@param f number',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 136,
      kind: 'function',
      owner: 'SvgElement',
      name: 'ClearTransformOverride',
      documentation: 'Restore the animated matrix times the script modifier.',
      invocation: 'instance',
      declaration: 'SvgElement:ClearTransformOverride() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 141,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetFill',
      documentation: 'Override fill with a solid Color, including descendants that inherit fill.',
      invocation: 'instance',
      declaration: 'SvgElement:SetFill(color) end',
      annotations: ['@param color Color', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 147,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetFill',
      documentation:
        'Override fill with a CSS color, none, currentColor or url(#id) with an optional color/none fallback.\nExternal paint servers are unsupported. Invalid input or handles return false without changes.',
      invocation: 'instance',
      declaration: 'SvgElement:SetFill(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 151,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetFill',
      documentation:
        'Return evaluated paint with symbolic values and fallback preserved; empty after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetFill() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 156,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStroke',
      documentation:
        'Override stroke with a finite solid color; invalid input or handles return false without changes.',
      invocation: 'instance',
      declaration: 'SvgElement:SetStroke(color) end',
      annotations: ['@param color Color', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 161,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStroke',
      documentation: 'Override stroke with the same supported syntax as SetFill(String).',
      invocation: 'instance',
      declaration: 'SvgElement:SetStroke(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 165,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetStroke',
      documentation: 'Return evaluated stroke paint; empty after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetStroke() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 170,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetColor',
      documentation:
        'Override inherited currentColor with a finite solid color; return false without changes on failure.',
      invocation: 'instance',
      declaration: 'SvgElement:SetColor(color) end',
      annotations: ['@param color Color', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 175,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetColor',
      documentation:
        'Override inherited currentColor with a supported CSS color; CSS-wide keywords are not accepted.',
      invocation: 'instance',
      declaration: 'SvgElement:SetColor(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 179,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetColor',
      documentation:
        'Return evaluated currentColor, excluding paint opacity; transparent black after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetColor() end',
      annotations: ['@return Color'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 184,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStopColor',
      documentation:
        'Override stop-color with a finite solid color, clearing currentColor; return false on failure.',
      invocation: 'instance',
      declaration: 'SvgElement:SetStopColor(color) end',
      annotations: ['@param color Color', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 189,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStopColor',
      documentation:
        'Override stop-color with a supported CSS color or currentColor; invalid values are rejected.',
      invocation: 'instance',
      declaration: 'SvgElement:SetStopColor(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 193,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetStopColor',
      documentation:
        'Return evaluated stop-color, preserving currentColor; empty after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetStopColor() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 198,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStopOpacity',
      documentation:
        'Override stop opacity with a finite value in [0,1]; return false without changes on failure.',
      invocation: 'instance',
      declaration: 'SvgElement:SetStopOpacity(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 202,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetStopOpacity',
      documentation:
        "Return evaluated stop opacity, excluding the color's alpha; zero after invalidation.",
      invocation: 'instance',
      declaration: 'SvgElement:GetStopOpacity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 208,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetColorInterpolation',
      documentation:
        'Override inherited gradient interpolation with sRGB, linearRGB or auto (resolved to sRGB).\nReturn false for invalid input or handles; this does not enable other SVG interpolation effects.',
      invocation: 'instance',
      declaration: 'SvgElement:SetColorInterpolation(value) end',
      annotations: ['@param value "sRGB"|"linearRGB"|"auto"', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 212,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetColorInterpolation',
      documentation:
        'Return evaluated sRGB/linearRGB gradient interpolation; empty after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetColorInterpolation() end',
      annotations: ['@return "sRGB"|"linearRGB"|""'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 216,
      kind: 'function',
      owner: 'SvgElement',
      name: 'ClearFillOverride',
      documentation: 'Remove fill override and restore the current animated/inherited value.',
      invocation: 'instance',
      declaration: 'SvgElement:ClearFillOverride() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 221,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetOpacity',
      documentation: 'Set element/group opacity in [0,1].',
      invocation: 'instance',
      declaration: 'SvgElement:SetOpacity(opacity) end',
      annotations: ['@param opacity number', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 225,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetOpacity',
      documentation:
        'Return evaluated element opacity, excluding ancestor group compositing; zero after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetOpacity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 230,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetDisplay',
      documentation:
        'Set subtree display eligibility with inline or none; reject invalid values without changes.',
      invocation: 'instance',
      declaration: 'SvgElement:SetDisplay(display) end',
      annotations: ['@param display string', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 234,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetDisplay',
      documentation:
        'Return evaluated subtree display eligibility as inline or none; empty after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetDisplay() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 238,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetVisibility',
      documentation:
        'Return evaluated visible/hidden, normalizing collapse to hidden; empty after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetVisibility() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 243,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetVisibility',
      documentation:
        'Override inherited/animated visibility with visible, hidden or collapse; reject invalid input/handles.',
      invocation: 'instance',
      declaration: 'SvgElement:SetVisibility(visibility) end',
      annotations: ['@param visibility string', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 249,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetPointerEvents',
      documentation:
        'Hit-test eligibility; bounding-box is unsupported.\nOverride this instance; invalid input/handles return false without changes.',
      invocation: 'instance',
      declaration: 'SvgElement:SetPointerEvents(value) end',
      annotations: [
        '@param value "none"|"auto"|"visiblePainted"|"visibleFill"|"visibleStroke"|"visible"|"painted"|"fill"|"stroke"|"all"',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 253,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetPointerEvents',
      documentation: 'Return the evaluated value; empty after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetPointerEvents() end',
      annotations: [
        '@return "none"|"auto"|"visiblePainted"|"visibleFill"|"visibleStroke"|"visible"|"painted"|"fill"|"stroke"|"all"|""',
      ],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 259,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStrokeLinecap',
      documentation:
        'Stroke endpoint shape.\nOverride this instance; invalid input/handles return false without changes.',
      invocation: 'instance',
      declaration: 'SvgElement:SetStrokeLinecap(value) end',
      annotations: ['@param value "butt"|"round"|"square"', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 263,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetStrokeLinecap',
      documentation: 'Return the evaluated value; empty after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetStrokeLinecap() end',
      annotations: ['@return "butt"|"round"|"square"|""'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 269,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStrokeLinejoin',
      documentation:
        'Stroke corner shape; arcs and miter-clip are unsupported.\nOverride this instance; invalid input/handles return false without changes.',
      invocation: 'instance',
      declaration: 'SvgElement:SetStrokeLinejoin(value) end',
      annotations: ['@param value "miter"|"round"|"bevel"', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 273,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetStrokeLinejoin',
      documentation: 'Return the evaluated value; empty after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetStrokeLinejoin() end',
      annotations: ['@return "miter"|"round"|"bevel"|""'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 279,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetFillRule',
      documentation:
        'Fill winding rule.\nOverride this instance; invalid input/handles return false without changes.',
      invocation: 'instance',
      declaration: 'SvgElement:SetFillRule(value) end',
      annotations: ['@param value "nonzero"|"evenodd"', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 283,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetFillRule',
      documentation: 'Return the evaluated value; empty after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetFillRule() end',
      annotations: ['@return "nonzero"|"evenodd"|""'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 289,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetClipRule',
      documentation:
        'Winding rule for geometry inside a clipPath.\nOverride this instance; invalid input/handles return false without changes.',
      invocation: 'instance',
      declaration: 'SvgElement:SetClipRule(value) end',
      annotations: ['@param value "nonzero"|"evenodd"', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 293,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetClipRule',
      documentation: 'Return the evaluated value; empty after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetClipRule() end',
      annotations: ['@return "nonzero"|"evenodd"|""'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 299,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetPaintOrder',
      documentation:
        'Paint order; markers tokens are accepted but markers are not rendered. Reads normalize to fill stroke or stroke fill.\nOverride this instance; invalid input/handles return false without changes.',
      invocation: 'instance',
      declaration: 'SvgElement:SetPaintOrder(value) end',
      annotations: [
        '@param value "normal"|"fill"|"stroke"|"markers"|"fill stroke"|"fill markers"|"stroke fill"|"stroke markers"|"markers fill"|"markers stroke"|"fill stroke markers"|"fill markers stroke"|"stroke fill markers"|"stroke markers fill"|"markers fill stroke"|"markers stroke fill"',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 303,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetPaintOrder',
      documentation: 'Return the evaluated value; empty after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetPaintOrder() end',
      annotations: ['@return "fill stroke"|"stroke fill"|""'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 309,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetFillOpacity',
      documentation:
        'Fill opacity in [0,1], excluding group compositing.\nOverride this instance; invalid input/handles return false without changes.',
      invocation: 'instance',
      declaration: 'SvgElement:SetFillOpacity(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 313,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetFillOpacity',
      documentation: 'Return the evaluated value; zero after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetFillOpacity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 319,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStrokeOpacity',
      documentation:
        'Stroke opacity in [0,1], excluding group compositing.\nOverride this instance; invalid input/handles return false without changes.',
      invocation: 'instance',
      declaration: 'SvgElement:SetStrokeOpacity(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 323,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetStrokeOpacity',
      documentation: 'Return the evaluated value; zero after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetStrokeOpacity() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 329,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStrokeMiterlimit',
      documentation:
        'Stroke miter limit, at least 1.\nOverride this instance; invalid input/handles return false without changes.',
      invocation: 'instance',
      declaration: 'SvgElement:SetStrokeMiterlimit(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 333,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetStrokeMiterlimit',
      documentation: 'Return the evaluated value; zero after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetStrokeMiterlimit() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 339,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetClipPath',
      documentation:
        'Override clipping with none or a local url(#id), accepting optional quotes and whitespace.\nMissing/non-clipPath targets resolve to none as during loading; malformed/external values are rejected.',
      invocation: 'instance',
      declaration: 'SvgElement:SetClipPath(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 343,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetClipPath',
      documentation:
        'Return evaluated none/url(#id), or empty after invalidation; clip-path does not inherit by default.',
      invocation: 'instance',
      declaration: 'SvgElement:GetClipPath() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 349,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStrokeWidth',
      documentation:
        "Override stroke width with a nonnegative length. Supports unitless, px/pt/pc/mm/cm/in/em/ex and percent.\nPercentages follow the current viewport diagonal; em/ex use the declaring element's loaded font size.",
      invocation: 'instance',
      declaration: 'SvgElement:SetStrokeWidth(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 354,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStrokeWidth',
      documentation:
        'Override stroke width with finite nonnegative SVG user units; return false without changes on failure.',
      invocation: 'instance',
      declaration: 'SvgElement:SetStrokeWidth(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 358,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetStrokeWidth',
      documentation: 'Return evaluated stroke width in SVG user units; zero after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetStrokeWidth() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 363,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStrokeDashoffset',
      documentation:
        'Override dash offset with the same length syntax as stroke width, including negative lengths/percentages.',
      invocation: 'instance',
      declaration: 'SvgElement:SetStrokeDashoffset(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 368,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStrokeDashoffset',
      documentation:
        'Override dash offset with finite SVG user units, including negative values; return false on failure.',
      invocation: 'instance',
      declaration: 'SvgElement:SetStrokeDashoffset(value) end',
      annotations: ['@param value number', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 372,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetStrokeDashoffset',
      documentation: 'Return evaluated dash offset in SVG user units; zero after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetStrokeDashoffset() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 378,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStrokeDasharray',
      documentation:
        "Override dashes with none or up to 256 comma/space-separated lengths using stroke width's units.\nRetain percentages through inheritance and viewport changes; invalid input leaves the override unchanged.",
      invocation: 'instance',
      declaration: 'SvgElement:SetStrokeDasharray(value) end',
      annotations: ['@param value string', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 384,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetStrokeDasharray',
      documentation:
        'Override dashes with up to 256 finite nonnegative user-unit lengths; an empty array means none.\nOdd lists repeat during stroking, and all-zero lists produce a solid stroke. Return false on failure.',
      invocation: 'instance',
      declaration: 'SvgElement:SetStrokeDasharray(values) end',
      annotations: ['@param values number[]', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 388,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetStrokeDasharray',
      documentation:
        'Return a copy of evaluated dash lengths in user units; empty for none or after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetStrokeDasharray() end',
      annotations: ['@return number[]'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 394,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetOverflow',
      documentation:
        'Override viewport overflow; scroll clips like hidden and auto resolves to visible. No scrolling UI is created.\nInvalid input/handles return false without changes; only viewport containers clip.',
      invocation: 'instance',
      declaration: 'SvgElement:SetOverflow(value) end',
      annotations: ['@param value "visible"|"hidden"|"scroll"|"auto"', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 398,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetOverflow',
      documentation: 'Return evaluated visible/hidden overflow; empty after invalidation.',
      invocation: 'instance',
      declaration: 'SvgElement:GetOverflow() end',
      annotations: ['@return "visible"|"hidden"|""'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 404,
      kind: 'function',
      owner: 'SvgElement',
      name: 'ClearStyleOverride',
      documentation:
        'Remove one script override by its SVG property name, restoring authored/animated/inherited style.\nOther overrides are retained; unsupported names or invalid handles return false.',
      invocation: 'instance',
      declaration: 'SvgElement:ClearStyleOverride(property) end',
      annotations: [
        '@param property "fill"|"stroke"|"color"|"opacity"|"fill-opacity"|"stroke-opacity"|"stroke-width"|"stroke-miterlimit"|"stroke-dasharray"|"stroke-dashoffset"|"paint-order"|"stroke-linecap"|"stroke-linejoin"|"fill-rule"|"clip-rule"|"visibility"|"display"|"clip-path"|"pointer-events"|"stop-color"|"stop-opacity"|"overflow"|"color-interpolation"',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 412,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetLine',
      documentation: 'Replace instance line geometry without changing the shared resource.',
      invocation: 'instance',
      declaration: 'SvgElement:SetLine(x1, y1, x2, y2) end',
      annotations: [
        '@param x1 number',
        '@param y1 number',
        '@param x2 number',
        '@param y2 number',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 416,
      kind: 'function',
      owner: 'SvgElement',
      name: 'GetCubicPathPoints',
      documentation: 'Return normalized cubic control points in subpath order.',
      invocation: 'instance',
      declaration: 'SvgElement:GetCubicPathPoints() end',
      annotations: ['@return Vector2[]'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 421,
      kind: 'function',
      owner: 'SvgElement',
      name: 'SetCubicPathPoints',
      documentation: 'Set points using exactly the current normalized subpath layout.',
      invocation: 'instance',
      declaration: 'SvgElement:SetCubicPathPoints(points) end',
      annotations: ['@param points Vector2[]', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 431,
      kind: 'function',
      owner: 'SvgElement',
      name: 'BindKeyframes',
      documentation:
        'Bind SVG values/keyTimes lists once for native sampling; no per-frame parsing.',
      invocation: 'instance',
      declaration:
        'SvgElement:BindKeyframes(property, values, keyTimes, duration, loop, transformType) end',
      annotations: [
        '@param property string',
        '@param values string',
        '@param keyTimes string',
        '@param duration number',
        '@param loop boolean',
        '@param transformType? string',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 434,
      kind: 'class',
      owner: '',
      name: 'SvgInstance',
      documentation: '',
      invocation: 'global',
      declaration: 'SvgInstance : Object',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 435,
      kind: 'field',
      owner: 'SvgInstance',
      name: 'currentTime',
      documentation: '',
      invocation: 'instance',
      declaration:
        'currentTime number Non-wrapped time in seconds; writes use SetCurrentTime without changing playback state.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 436,
      kind: 'field',
      owner: 'SvgInstance',
      name: 'playbackRate',
      documentation: '',
      invocation: 'instance',
      declaration:
        'playbackRate number Nonnegative timeline multiplier; writes use SetPlaybackRate.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 437,
      kind: 'field',
      owner: 'SvgInstance',
      name: 'animationsPaused',
      documentation: '',
      invocation: 'instance',
      declaration:
        'animationsPaused boolean Whether timeline advancement is paused; use PauseAnimations/UnpauseAnimations to change it.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 438,
      kind: 'field',
      owner: 'SvgInstance',
      name: 'loaded',
      documentation: '',
      invocation: 'instance',
      declaration: 'loaded boolean Whether a document is loaded.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 439,
      kind: 'field',
      owner: 'SvgInstance',
      name: 'error',
      documentation: '',
      invocation: 'instance',
      declaration: 'error string Most recent load or rendering error.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 440,
      kind: 'field',
      owner: 'SvgInstance',
      name: 'width',
      documentation: '',
      invocation: 'instance',
      declaration: 'width number Root viewport width in SVG logical units.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 441,
      kind: 'field',
      owner: 'SvgInstance',
      name: 'height',
      documentation: '',
      invocation: 'instance',
      declaration: 'height number Root viewport height in SVG logical units.',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 442,
      kind: 'value',
      owner: '',
      name: 'SvgInstance',
      documentation: '',
      invocation: 'global',
      declaration: 'SvgInstance = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 447,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'Load',
      documentation:
        'Load a .svg resource; failure preserves the previous document and node handles.',
      invocation: 'instance',
      declaration: 'SvgInstance:Load(path) end',
      annotations: ['@param path string', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 451,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'Unload',
      documentation: 'Unload and invalidate all existing node handles.',
      invocation: 'instance',
      declaration: 'SvgInstance:Unload() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 456,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'Update',
      documentation: 'Advance the playing clock by nonnegative seconds.',
      invocation: 'instance',
      declaration: 'SvgInstance:Update(dt) end',
      annotations: ['@param dt number', '@return nil'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 461,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'SetCurrentTime',
      documentation: 'Evaluate an absolute nonnegative time without changing playback state.',
      invocation: 'instance',
      declaration: 'SvgInstance:SetCurrentTime(seconds) end',
      annotations: ['@param seconds number', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 465,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'UnpauseAnimations',
      documentation: 'Resume Update-driven playback.',
      invocation: 'instance',
      declaration: 'SvgInstance:UnpauseAnimations() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 469,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'PauseAnimations',
      documentation: 'PauseAnimations clock advancement.',
      invocation: 'instance',
      declaration: 'SvgInstance:PauseAnimations() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 474,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'SetPlaybackRate',
      documentation: 'Set a finite nonnegative playback multiplier.',
      invocation: 'instance',
      declaration: 'SvgInstance:SetPlaybackRate(speed) end',
      annotations: ['@param speed number', '@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 478,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'GetPlaybackRate',
      documentation: 'Return the nonnegative timeline multiplier.',
      invocation: 'instance',
      declaration: 'SvgInstance:GetPlaybackRate() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 482,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'GetCurrentTime',
      documentation: 'Return the unwrapped time in seconds.',
      invocation: 'instance',
      declaration: 'SvgInstance:GetCurrentTime() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 486,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'AnimationsPaused',
      documentation: 'Return whether timeline advancement is paused.',
      invocation: 'instance',
      declaration: 'SvgInstance:AnimationsPaused() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 490,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'IsLoaded',
      documentation: 'Return whether a document is loaded.',
      invocation: 'instance',
      declaration: 'SvgInstance:IsLoaded() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 494,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'GetError',
      documentation: 'Return the most recent error.',
      invocation: 'instance',
      declaration: 'SvgInstance:GetError() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 498,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'GetWidth',
      documentation: 'Return the SVG viewport width.',
      invocation: 'instance',
      declaration: 'SvgInstance:GetWidth() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 502,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'GetHeight',
      documentation: 'Return the SVG viewport height.',
      invocation: 'instance',
      declaration: 'SvgInstance:GetHeight() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 507,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'GetElementById',
      documentation: 'Find an instance node by SVG id.',
      invocation: 'instance',
      declaration: 'SvgInstance:GetElementById(id) end',
      annotations: ['@param id string', '@return SvgElement'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 518,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'ElementFromPoint',
      documentation:
        'Pick in SVG viewport coordinates; tolerance is in viewport units and should account for display scale.\nReturn the first ElementsFromPoint result, including an eligible root SVG in blank space, or nil.\nThe viewport\'s right and bottom edges are excluded.\nHits inside a use instance return its outermost use host in the loaded document.\npointer-events="bounding-box" is unsupported; that declaration is ignored.',
      invocation: 'instance',
      declaration: 'SvgInstance:ElementFromPoint(x, y, tolerance) end',
      annotations: [
        '@param x number',
        '@param y number',
        '@param tolerance? number',
        '@return SvgElement',
      ],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 530,
      kind: 'function',
      owner: 'SvgInstance',
      name: 'ElementsFromPoint',
      documentation:
        'Return all eligible elements, topmost first and without duplicates, using ElementFromPoint\'s content hit rules.\nThe root SVG viewport is included last, even in blank space, subject to display, visibility, pointer-events and clipping.\nThe viewport\'s right and bottom edges are excluded. pointer-events="bounding-box" is unsupported and ignored.\nEach use instance contributes its outermost use host once, rather than its shadow-tree descendants.\nCoordinates are in SVG viewport units; tolerance defaults to 0.1. No prior draw is required.\nReturn an empty array for no hits, an unloaded instance or invalid coordinates/tolerance.',
      invocation: 'instance',
      declaration: 'SvgInstance:ElementsFromPoint(x, y, tolerance) end',
      annotations: [
        '@param x number',
        '@param y number',
        '@param tolerance? number',
        '@return SvgElement[]',
      ],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 537,
      kind: 'function',
      owner: '',
      name: 'nvgSvgCreate',
      documentation:
        "Create an independent SVG instance, registering its resource type in the canvas's context if needed.",
      invocation: 'global',
      declaration: 'nvgSvgCreate(ctx) end',
      annotations: ['@param ctx NVGContextWrapper', '@return SvgInstance'],
    },
    {
      source: '.emmylua/Svg.d.lua',
      line: 543,
      kind: 'function',
      owner: '',
      name: 'nvgSvgRender',
      documentation:
        'Draw into an active NanoVG frame, preserving state but not an unfinished path.',
      invocation: 'global',
      declaration: 'nvgSvgRender(ctx, instance) end',
      annotations: [
        '@param ctx NVGContextWrapper',
        '@param instance SvgInstance',
        '@return boolean',
      ],
    },
  ]
}
