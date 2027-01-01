// Widgets/Sprite.lua
/** Sprite 控件支持的事件回调。 */
interface MakerSpriteEvents extends MakerWidgetEvents {
  // ---@field onComplete? fun(animName: string) Called when non-looping animation ends
  /** Called when non-looping animation ends */
  readonly onComplete: (this: void, animName: string) => void
  // ---@field onLoop? fun(count: number) Called on each loop iteration
  /** Called on each loop iteration */
  readonly onLoop: (this: void, count: number) => void
  // ---@field onFrameChange? fun(frame: number, localFrame: number) Called on frame change
  /** Called on frame change */
  readonly onFrameChange: (this: void, frame: number, localFrame: number) => void
  // ---@field onPlay? fun(name: string, prevName: string|nil) Called right after Play starts an animation — fired once the new animation's size/pivot/box are already updated, so GetCurrentAnimation/GetSourceSize/GetPivot/box read the NEW values (use it to re-layout on switch). name = animation now playing, prevName = previous (nil on first play). Fires on switch/restart, not on an ignored same-animation replay
  /** Called right after Play starts an animation — fired once the new animation's size/pivot/box are already updated, so GetCurrentAnimation/GetSourceSize/GetPivot/box read the NEW values (use it to re-layout on switch). name = animation now playing, prevName = previous (nil on first play). Fires on switch/restart, not on an ignored same-animation replay */
  readonly onPlay: (this: void, name: string, prevName: string | undefined) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** Sprite 控件可绑定的事件及回调类型。 */
  readonly Sprite: MakerSpriteEvents
}
/** Sprite 控件可配置的布局、样式和行为属性。 */
interface MakerSpriteProps extends MakerWidgetProps, MakerEventFields<MakerSpriteEvents> {
  /** Animations for Sprite. */
  readonly animations?:
    | Readonly<Record<string, MakerAsset>>
    | readonly {
        /** 对象名称。 */
        readonly name: string
        /** 要加载的资源路径。 */
        readonly src: MakerAsset
      }[]
  // ---@field sheet? SpriteSheet|string A ready SpriteSheet (or path); takes priority over src. Mutually exclusive with src (if both given, src is ignored)
  /** A ready SpriteSheet (or path); takes priority over src. Mutually exclusive with src (if both given, src is ignored) */
  readonly sheet?: MakerAsset
  // ---@field src? string Single-atlas JSON path (auto-loads via cached SpriteSheet.Load). All animations in its `animations` array register as named animations — preferred layout
  /** Single-atlas JSON path (auto-loads via cached SpriteSheet.Load). All animations in its `animations` array register as named animations — preferred layout */
  readonly src?: MakerAsset
  // ---@field defaultAnimation? string Which registered animation to auto-play on mount (paired with autoPlay). If omitted, the first registered animation plays
  /** Which registered animation to auto-play on mount (paired with autoPlay). If omitted, the first registered animation plays */
  readonly defaultAnimation?: string
  // ---@field frame? string Frame key for static display (e.g. "idle_0001"); calls GotoAndStop internally
  /** Frame key for static display (e.g. "idle_0001"); calls GotoAndStop internally */
  readonly frame?: string
  // ---@field loop? boolean Override loop for the played animation. Unset (nil) = respect each animation's own data `repeat` (idle loops, jump plays once, ...). true = force loop, false = force play-once
  /** Override loop for the played animation. Unset (nil) = respect each animation's own data `repeat` (idle loops, jump plays once, ...). true = force loop, false = force play-once */
  readonly loop?: boolean
  // ---@field speed? number Playback speed multiplier (default: 1.0)
  /** Playback speed multiplier (default: 1.0) */
  readonly speed?: number
  // ---@field autoPlay? boolean Auto-play on load (default: true; ignored when frame is set)
  /** Auto-play on load (default: true; ignored when frame is set) */
  readonly autoPlay?: boolean
  // ---@field objectFit? "contain"|"cover"|"fill"|"none" Display fitting mode (default: "contain")
  /** Display fitting mode (default: "contain") */
  readonly objectFit?: 'contain' | 'cover' | 'fill' | 'none'
  // ---@field objectPosition? table|string In-box content alignment (CSS object-position). Default: center. Independent of pivot
  /** In-box content alignment (CSS object-position). Default: center. Independent of pivot */
  readonly objectPosition?: MakerUiTable | string
  // ---@field applyPivotInAbsolute? boolean When position is "absolute": register the pivot point at left/top (per-frame synced translate) AND set transformOrigin to "top-left" so rotate/scale pivot around the foot. Default: false. No effect in flow
  /** When position is "absolute": register the pivot point at left/top (per-frame synced translate) AND set transformOrigin to "top-left" so rotate/scale pivot around the foot. Default: false. No effect in flow */
  readonly applyPivotInAbsolute?: boolean
  // ---@field flipX? boolean Horizontal flip
  /** Horizontal flip */
  readonly flipX?: boolean
  // ---@field flipY? boolean Vertical flip
  /** Vertical flip */
  readonly flipY?: boolean
}
/** 在 TSX 布局中声明 Sprite 控件。 */
declare class Sprite extends MakerWidgetComponent<MakerSpriteProps> {}
