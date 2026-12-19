# Maker Lua 接口声明问题

核对版本为 Maker Dev Kit `20261211-031648`。下列路径相对于 `workspaces/maker-empty/urhox-libs/UI/`。行号对应这个版本。升级时由运行时测试重新读取源文件并比对版本、字段和实现。

| 接口 | 官方声明和实现差异 | 影响 |
| --- | --- | --- |
| Widget.backgroundFit | `Core/Widget.lua` 第 139 行只写 fill、contain、cover。第 1915 行的设置方法另列 none。第 3864、3884 行的渲染函数支持 sliced。 `Core/UIInspector/Schema.lua` 第 108 行漏列 sliced。 | 仅按字段或 Inspector 生成类型会拒绝九宫格。必须同时指定 sliced 和 backgroundSlice。 |
| Widget.backgroundSlice | `Core/Widget.lua` 第 140 行只标注 table，说明里写了四个方向。第 3976 行起按上、右、下、左下标读取，源图和目标共用边宽。Inspector 没有这个字段。 | 单靠 table 无法检查长度和方向。两侧切边占满源图时，渲染器会跳过零面积的中间区域。 |
| Widget.position | `Core/Widget.lua` 第 127 和 215 行重复声明同一属性，分别列出 relative、absolute 和 ScrollView 内的 sticky。 | 按字段名覆盖会丢失取值。 |
| Widget.flexWrap | `Core/UIInspector/Schema.lua` 第 98 行使用 nowrap，`Core/Widget.lua` 第 97 行和 `Core/Style.lua` 第 67、132 行使用 no-wrap。 | Inspector 与布局映射拼写不同。 |
| Widget.cursor | `Core/Widget.lua` 第 214 行和 `Core/UI.lua` 第 196 行支持 crosshair。Inspector 未列出。 | 按 Inspector 生成会漏掉十字光标。 |
| Widget.pointerEvents | `Core/Widget.lua` 第 201 行列出 box-only，`Core/UIInspector/Schema.lua` 第 126 行缺少此项。 | 两套官方声明给出的范围不同。 |
| Button.variant | `Widgets/Button.lua` 第 17、80 行声明并使用 error，`Core/UIInspector/Schema.lua` 第 225 行未列出。 | 只按 Inspector 会拒绝 error。 |
| Alert.variant | `Widgets/Alert.lua` 第 20 行声明 filled、outlined、standard 并称默认为 filled，第 89 行的实际默认值为 standard。Inspector 第 334 行列的是另一组颜色。 | 默认样式和类型提示均可能错误。 |
| Badge.variant | `Widgets/Badge.lua` 第 13 行列出 warning 和 error，第 62 行默认 error。Inspector 第 345 行漏掉两者。 | 默认值本身无法通过 Inspector 枚举。 |
| Chip.variant | `Widgets/Chip.lua` 第 14、93 行使用 filled、outlined、soft，默认 filled。Inspector 第 361 行列出 primary、secondary、outline。 | 按 Inspector 生成的类型会拒绝默认值。 |
| Stepper.onChange | `Widgets/Stepper.lua` 第 56 行只声明 self 和 step，第 670、672 行实际还传 oldStep。 | 按注解提取会丢失变化前的步骤。 |
| Menu.onItemClick | `Widgets/Menu.lua` 第 50 行声明两个参数，第 333、734 行实际还传入第三个参数 index。 | 选择菜单项时应能取得索引。 |
| Avatar.size | `Widgets/Avatar.lua` 第 16 行支持 xs 至 xl 和数值，Inspector 仅提供 sm、md、lg。 | 按 Inspector 生成会排除两档尺寸和数值。 |
| Spine | `Widgets/Spine.lua` 第 4 行继承 Widget，缺少 SpineProps 声明。第 42、44、84 行读取 skin、animation 和 flipX。 | 只提取 Props 注解会漏掉可用属性。 |

九宫格可用一张带边框的图片复现。给 Panel 指定 `backgroundFit="sliced"` 和 `backgroundSlice={[8, 12, 16, 20]}`，加宽面板后左右边宽分别为 20 和 12。使用 fill 时走整图拉伸。

## 引擎形参错序

以下函数的 `@param` 顺序与同文件函数签名不同。左侧为注解顺序，右侧为函数顺序。生成器以函数形参定位每个类型，保留原始 SDK 输入。

- `AudioBuffer:AddGrains .emmylua/AudioBuffer.d.lua:202 [options,random,count] / 206 [random,count,options]`
- `AudioBuffer:AddNoise .emmylua/AudioBuffer.d.lua:164 [gain,random] / 167 [random,gain]`
- `AudioBuffer:AddOscillator .emmylua/AudioBuffer.d.lua:180 [frequency,gain,wave,phase] / 185 [wave,frequency,phase,gain]`
- `AudioBuffer:AddSin .emmylua/AudioBuffer.d.lua:156 [gain,phase,multiplier,offset] / 161 [phase,multiplier,offset,gain]`
- `AudioBuffer:Biquad .emmylua/AudioBuffer.d.lua:212 [frequency,q,options,type] / 217 [type,frequency,q,options]`
- `ComputeDispatch:SetShaderParameter .emmylua/ComputeDispatch.d.lua:89 [value,name] / 92 [name,value]`
- `Drawable:SetInstanceShaderParameter .emmylua/Drawable.d.lua:29 [value,name] / 32 [name,value]`
- `SceneArchive:Save .emmylua/SceneArchive.d.lua:10 [destination,scene,options] / 15 [scene,destination,options]`

## 检查和补丁

`pnpm run sync-ui` 从本机 Maker 读取原始资料，核对补丁和输入后更新对应的 TSX 声明。`pnpm run sync-sdk` 从 SDK 生成引擎声明。`pnpm run test:static` 对照版本锁、原始声明和交付类型。运行时 CI 还对照本机 `workspaces/maker-empty/`。官方版本 `20261211-031648` 与 `20261219-110454` 在此次扫描的 539 份 Lua 和 Markdown 文件中内容相同。

[临时补丁注册表](test/maker-ui-patches.json) 按来源和成员登记原值、修正和依据。升级先核对原始输入。出现「可淘汰」时删除对应记录，出现「复核」时对照新的官方定义。更换快照不会自动接受差异。

## 需核对的线索

同名类可由多个文件扩展，文档示例也可能使用继承成员或局部变量。以下线索单列，未作为补丁依据。

- `形参 Tabs:RenderTab urhox-libs/UI/Widgets/Tabs.lua:374 [edgeRadius] / 375 [nvg,tab,x,y,width,height,isActive,isHovered,isDisabled,variant,orientation,edgeRadius]`
- `形参 Widget:Extend urhox-libs/UI/Core/Widget.lua:263 [self,name] / 266 [name]`
- `形参 Widget:RenderPerSideBorders urhox-libs/UI/Core/Widget.lua:3169 [nvg,l] / 3171 [nvg,l,radius,overrideColor]`
- `文档调用未见同名声明 Button.Extend urhox-libs/UI/README.md:951`
- `文档调用未见同名声明 Button.HitTest urhox-libs/UI/README.md:300`
- `文档调用未见同名声明 LobbyControl.ShowDialog engine-docs/recipes/custom-lobby.md:185`
- `文档调用未见同名声明 LobbyControl.ShowError engine-docs/recipes/custom-lobby.md:183`
- `文档调用未见同名声明 LobbyControl.ShowKickedDialog engine-docs/recipes/custom-lobby.md:184`
- `文档调用未见同名声明 UI.Animate urhox-libs/UI/README.md:1543`
- `文档调用未见同名声明 UI.GetTheme urhox-libs/UI/README.md:604`
- `文档调用未见同名声明 UI.Scale engine-docs/recipes/ui.md:208`
- `文档调用未见同名声明 UI.SetLocale urhox-libs/UI/README.md:1562`
- `文档调用未见同名声明 UI.SetTheme urhox-libs/UI/README.md:603`
- `文档调用未见同名声明 UI.T urhox-libs/UI/README.md:1563`
- `文档调用未见同名声明 UI.new urhox-libs/Profiler/README.md:32`
- `文档调用未见同名声明 Vector2.Normalize engine-docs/lua-scripting-guide.md:26`
- `文档调用未见同名声明 Vector3.Normalize engine-docs/lua-scripting-guide.md:26`
- `重复字段 WidgetProps.position urhox-libs/UI/Core/Widget.lua:127 / urhox-libs/UI/Core/Widget.lua:215`
- `重复签名 Graphics:Raise() ---@return nil .emmylua/Graphics.d.lua:125 / .emmylua/Graphics.d.lua:128`
- `重复签名 PrintLine(str,error) ---@param str string ---@param error? boolean ---@return nil .emmylua/ProcessUtils.d.lua:22 / .emmylua/ProcessUtils.d.lua:27`
- `重复类 JSONArray .emmylua/JSONValue.d.lua:37 / .emmylua/__manual_types.d.lua:40`
- `重复类 JSONObject .emmylua/JSONValue.d.lua:33 / .emmylua/__manual_types.d.lua:43`
- `重复类 Model .emmylua/Model.d.lua:11 / .emmylua/__manual_types.d.lua:118`
- `重复类 ModelMorph .emmylua/Model.d.lua:5 / .emmylua/__manual_types.d.lua:58`
- `重复类 SDK .emmylua/Achievement.d.lua:21 / .emmylua/Leaderboard.d.lua:17`
- `重复类 TileMap2D .emmylua/TileMap2D.d.lua:5 / .emmylua/__manual_types.d.lua:132`
- `重复类 Variant .emmylua/Variant.d.lua:107 / .emmylua/Variant.manual.d.lua:88`
- `重复类 VariantMap .emmylua/Variant.d.lua:272 / .emmylua/Variant.manual.d.lua:105`

## 运行时属性和回调

程序对照了 3611 处属性访问。逐条位置见 [运行时使用清单](workspaces/maker-empty-sdk/ui-uses.json)。`missing` 中的 187 项指运行时源码访问、Props 和 Inspector 均未登记的名字，包含主题默认值、组件内部状态及上方已补齐的 Spine 字段。下表按组件列出，便于升级复核。

- **Accordion**　`collapsedTextColor`、`contentBgColor`、`expandedTextColor`、`fontWeight`
- **Alert**　`borderOpacity`、`fontWeight`、`titleGap`
- **Badge**　`badgePaddingX`、`badgePaddingY`、`badgePosition`、`fontWeight`
- **Breadcrumb**　`fontWeight`
- **Calendar**　`fontWeight`、`navBtnBgColor`、`navBtnRadius`、`selectedBgColor`、`selectedBorderColor`、`selectedBorderWidth`、`selectedTextColor`、`todayBorderColor`、`todayTextColor`
- **Carousel**　`arrowBgColor`、`arrowHoverBgColor`、`arrowInset`
- **ChatWindow**　`colors`
- **Checkbox**　`checkedBgColor`、`checkmarkColor`、`fontWeight`、`hoverBorderColor`
- **Chip**　`chipPaddingX`、`chipPaddingY`、`fontWeight`
- **ColorPicker**　`cursorBorderColor`、`cursorRadius`、`cursorWidth`、`fieldBgColor`、`fieldBorderColor`、`fontWeight`、`primaryColor`、`queueOverlay`、`trailingWidth`
- **DatePicker**　`cellBorderRadius`、`closeOnSelect`、`fieldBgColor`、`fieldBorderColor`、`fontWeight`、`icon`、`navBtnBgColor`、`navBtnBorderColor`、`navBtnBorderWidth`、`navBtnRadius`、`selectedBgColor`、`selectedBorderColor`、`selectedBorderWidth`、`selectedTextColor`、`todayBorderColor`、`todayBtnBgColor`、`todayBtnBorderColor`、`todayBtnBorderWidth`、`todayBtnFontSize`、`todayBtnHeight`、`todayBtnTextColor`、`todayBtnWidth`、`todayTextColor`、`trailingWidth`
- **Drawer**　`fontWeight`、`headerBackgroundFit`、`headerBackgroundSlice`、`headerImageTint`、`itemBorderRadius`
- **Dropdown**　`fontWeight`
- **FileUpload**　`fontWeight`
- **List**　`fontWeight`、`itemBgColor`、`itemHoverBgColor`、`itemHoverTextColor`、`itemPressedColor`、`itemSelectedBgColor`、`itemSelectedTextColor`、`itemTextColor`
- **Menu**　`dividerColor`、`dividerInset`、`dividerSpacing`、`dividerWidth`、`fontWeight`、`itemHoverBgColor`、`itemHoverInset`、`itemHoverRadius`、`itemHoverTextColor`
- **Modal**　`contentBgColor`、`fontWeight`、`footerBorderWidth`、`footerFullWidthBorder`、`headerBackgroundFit`、`headerBackgroundSlice`、`headerBgColor`、`headerBorderWidth`、`headerContentGap`、`headerFullWidthBorder`、`headerImageTint`
- **Pagination**　`activeBgColor`、`activeBorderColor`、`activeTextColor`、`buttonBorderWidth`、`fontWeight`、`hoverBorderColor`
- **Popover**　`contentHeight`、`fontSize`、`fontWeight`、`titleFontSize`、`titleFontWeight`、`titleGap`
- **Rating**　`cornerRadius`、`descriptions`、`fontWeight`、`outlineWidth`
- **SkillTree**　`onNodeLock`
- **Slider**　`thumbBorderColor`、`thumbBorderWidth`、`thumbColor`、`trackBgColor`、`trackFillColor`
- **Spine**　`animation`、`defaultMix`、`flipX`、`loop`、`objectFit`、`pma`、`skin`、`speed`、`src`
- **Stepper**　`fontWeight`、`hoverBorderColor`
- **Table**　`cellAlign`、`fontWeight`、`headerAlign`、`headerBgColor`、`headerBorderWidth`、`rowBorderWidth`、`rowEvenBgColor`、`rowHoverBgColor`、`rowOddBgColor`
- **Tabs**　`activeBgColor`、`activeBorderColor`、`fontWeight`
- **TextField**　`fontWeight`
- **TimePicker**　`fieldBgColor`、`fieldBorderColor`、`fontWeight`、`icon`、`selectedBgColor`、`selectedBorderColor`、`selectedBorderWidth`、`selectedTextColor`、`trailingWidth`
- **Timeline**　`activeColor`、`completedColor`、`connectorGap`、`fontWeight`、`pendingColor`
- **Toast**　`accentBarHeight`、`accentBarInset`、`accentBarWidth`、`borderOpacity`、`fontWeight`、`showIcon`、`toastBgColor`
- **Toggle**　`thumbCheckedColor`、`thumbColor`、`thumbHoverColor`、`trackBg`、`trackBorderColor`、`trackCheckedBgColor`、`trackCheckedBorderColor`、`trackCheckedHoverBgColor`、`trackHoverBgColor`、`trackHoverBorderColor`
- **Tooltip**　`fontWeight`、`tooltipBgColor`、`tooltipPadding`
- **Tree**　`arrowColor`、`fontWeight`、`selectedBgOpacity`、`textColor`
- **Widget**　`decorations`、`scrollY`、`variant`

`Rating.lua` 第 134 行的通用回调接收两个参数。第 622 行的带描述快捷构造函数额外传入描述文本，两者调用场景不同。

## 枚举交叉检查

- Alert.variant 注解独有 [filled,outlined,standard] Inspector 独有 [primary,secondary,danger,success]
- Avatar.size 注解独有 [xs,xl] Inspector 独有 []
- Badge.size 注解独有 [] Inspector 独有 [xs]
- Badge.variant 注解独有 [warning,error] Inspector 独有 [danger]
- Button.variant 注解独有 [error] Inspector 独有 [outline,ghost]
- Chip.variant 注解独有 [filled,outlined,soft] Inspector 独有 [primary,secondary,outline]
- Widget.backgroundFit 注解独有 [] Inspector 独有 [none]
- Widget.cursor 注解独有 [crosshair] Inspector 独有 [grab,grabbing]
- Widget.flexWrap 注解独有 [no-wrap] Inspector 独有 [nowrap]
- Widget.pointerEvents 注解独有 [box-only] Inspector 独有 []
