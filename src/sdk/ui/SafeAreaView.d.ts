// Widgets/SafeAreaView.lua
/** SafeAreaView 控件可配置的布局、样式和行为属性。 */
interface MakerSafeAreaViewProps extends MakerWidgetProps, MakerContainer {
  // ---@field edges? string|string[] Which edges to apply safe area: "all" | "none" | "horizontal" | "vertical" | array of "top"/"bottom"/"left"/"right" (default: "all")
  /** Which edges to apply safe area: "all" | "none" | "horizontal" | "vertical" | array of "top"/"bottom"/"left"/"right" (default: "all") */
  readonly edges?: string | ReadonlyArray<string>
  // ---@field mode? string "padding" | "margin" (default: "padding")
  /** "padding" | "margin" (default: "padding") */
  readonly mode?: 'padding' | 'margin'
  // ---@field nativeMenuInset? boolean 是否将 TapTap 胶囊合并进 top inset (default: false)
  /** 是否将 TapTap 胶囊合并进 top inset (default: false) */
  readonly nativeMenuInset?: boolean
}
/** 在 TSX 布局中声明 SafeAreaView 控件。 */
declare class SafeAreaView extends MakerWidgetComponent<MakerSafeAreaViewProps> {}
