// Widgets/Skeleton.lua
/** Skeleton 控件可配置的布局、样式和行为属性。 */
interface MakerSkeletonProps extends MakerWidgetProps {
  // ---@field variant? string "text" | "rectangular" | "circular" | "rounded" (default: "text")
  /** "text" | "rectangular" | "circular" | "rounded" (default: "text") */
  readonly variant?: 'text' | 'rectangular' | 'circular' | 'rounded'
  // ---@field animation? string "pulse" | "wave" | "none" (default: "pulse")
  /** "pulse" | "wave" | "none" (default: "pulse") */
  readonly animation?: 'pulse' | 'wave' | 'none'
  // ---@field lines? number Number of text lines for text variant (default: 1)
  /** Number of text lines for text variant (default: 1) */
  readonly lines?: number
  // ---@field lineHeight? number Height of each text line (default: 16)
  /** Height of each text line (default: 16) */
  readonly lineHeight?: number
  // ---@field lineSpacing? number Spacing between text lines (default: 8)
  /** Spacing between text lines (default: 8) */
  readonly lineSpacing?: number
  // ---@field lastLineWidth? string|number Width of the last line e.g. "60%" (default: "80%")
  /** Width of the last line e.g. "60%" (default: "80%") */
  readonly lastLineWidth?: string | number
  // ---@field baseColor? RGBAColor|string Skeleton block base color
  /** Skeleton block base color */
  readonly baseColor?: readonly [number, number, number, number?] | string
  // ---@field highlightColor? RGBAColor|string Skeleton animation highlight color
  /** Skeleton animation highlight color */
  readonly highlightColor?: readonly [number, number, number, number?] | string
}
/** 在 TSX 布局中声明 Skeleton 控件。 */
declare class Skeleton extends MakerWidgetComponent<MakerSkeletonProps> {}
