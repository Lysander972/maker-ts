// Widgets/Sprite.lua
interface MakerSpriteProps extends MakerWidgetProps {
  // ---@field sheet? SpriteSheet|string A ready SpriteSheet (or path); takes priority over src. Mutually exclusive with src (if both given, src is ignored)
  readonly sheet?: string
  // ---@field src? string Single-atlas JSON path (auto-loads via cached SpriteSheet.Load). All animations in its `animations` array register as named animations — preferred layout
  readonly src?: string
  // ---@field defaultAnimation? string Which registered animation to auto-play on mount (paired with autoPlay). If omitted, the first registered animation plays
  readonly defaultAnimation?: string
  // ---@field frame? string Frame key for static display (e.g. "idle_0001"); calls GotoAndStop internally
  readonly frame?: string
  // ---@field loop? boolean Override loop for the played animation. Unset (nil) = respect each animation's own data `repeat` (idle loops, jump plays once, ...). true = force loop, false = force play-once
  readonly loop?: boolean
  // ---@field speed? number Playback speed multiplier (default: 1.0)
  readonly speed?: number
  // ---@field autoPlay? boolean Auto-play on load (default: true; ignored when frame is set)
  readonly autoPlay?: boolean
  // ---@field objectFit? "contain"|"cover"|"fill"|"none" Display fitting mode (default: "contain")
  readonly objectFit?: 'contain' | 'cover' | 'fill' | 'none'
  // ---@field objectPosition? table|string In-box content alignment (CSS object-position). Default: center. Independent of pivot
  readonly objectPosition?: MakerUiTable | string
  // ---@field applyPivotInAbsolute? boolean When position is "absolute": register the pivot point at left/top (per-frame synced translate) AND set transformOrigin to "top-left" so rotate/scale pivot around the foot. Default: false. No effect in flow
  readonly applyPivotInAbsolute?: boolean
  // ---@field flipX? boolean Horizontal flip
  readonly flipX?: boolean
  // ---@field flipY? boolean Vertical flip
  readonly flipY?: boolean
}
declare function Sprite(props: MakerSpriteProps): MakerUiPage
