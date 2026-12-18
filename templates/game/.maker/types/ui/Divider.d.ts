// Widgets/Divider.lua
interface MakerDividerProps extends MakerWidgetProps {
  // ---@field orientation? string "horizontal" | "vertical" (default: "horizontal")
  readonly orientation?: string
  // ---@field variant? string "solid" | "dashed" | "dotted" (default: "solid")
  readonly variant?: string
  // ---@field thickness? number Line thickness in pixels (default: 1)
  readonly thickness?: number
  // ---@field color? RGBAColor|string Custom color (default: border color)
  readonly color?: readonly [number, number, number, number?] | string
  // ---@field inset? string|number "none" | "left" | "right" | "both" | number
  readonly inset?: string | number
  // ---@field label? string Text label in the middle
  readonly label?: string
  // ---@field labelPosition? string "center" | "left" | "right" (default: "center")
  readonly labelPosition?: string
  // ---@field spacing? number Spacing around the divider (default: 0)
  readonly spacing?: number
}
declare function Divider(props: MakerDividerProps): MakerUiPage
