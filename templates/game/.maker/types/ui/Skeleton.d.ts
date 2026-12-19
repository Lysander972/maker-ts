// Widgets/Skeleton.lua
interface MakerSkeletonProps extends MakerWidgetProps {
  // ---@field variant? string "text" | "rectangular" | "circular" | "rounded" (default: "text")
  readonly variant?: 'text' | 'rectangular' | 'circular' | 'rounded'
  // ---@field animation? string "pulse" | "wave" | "none" (default: "pulse")
  readonly animation?: 'pulse' | 'wave' | 'none'
  // ---@field lines? number Number of text lines for text variant (default: 1)
  readonly lines?: number
  // ---@field lineHeight? number Height of each text line (default: 16)
  readonly lineHeight?: number
  // ---@field lineSpacing? number Spacing between text lines (default: 8)
  readonly lineSpacing?: number
  // ---@field lastLineWidth? string|number Width of the last line e.g. "60%" (default: "80%")
  readonly lastLineWidth?: string | number
  // ---@field baseColor? RGBAColor|string Skeleton block base color
  readonly baseColor?: readonly [number, number, number, number?] | string
  // ---@field highlightColor? RGBAColor|string Skeleton animation highlight color
  readonly highlightColor?: readonly [number, number, number, number?] | string
}
declare function Skeleton(props: MakerSkeletonProps): MakerUiPage
