// Widgets/SafeAreaView.lua
interface MakerSafeAreaViewProps extends MakerWidgetProps, MakerContainer {
  // ---@field edges? string|string[] Which edges to apply safe area: "all" | "none" | "horizontal" | "vertical" | array of "top"/"bottom"/"left"/"right" (default: "all")
  readonly edges?: string | ReadonlyArray<string>
  // ---@field mode? string "padding" | "margin" (default: "padding")
  readonly mode?: 'padding' | 'margin'
  // ---@field nativeMenuInset? boolean 是否将 TapTap 胶囊合并进 top inset (default: false)
  readonly nativeMenuInset?: boolean
}
declare function SafeAreaView(props: MakerSafeAreaViewProps): MakerUiPage
