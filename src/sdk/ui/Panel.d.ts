// Widgets/Panel.lua
/** Panel 控件可配置的布局、样式和行为属性。 */
interface MakerPanelProps extends MakerWidgetProps, MakerContainer {}
/** 在 TSX 布局中声明 Panel 控件。 */
declare class Panel extends MakerWidgetComponent<MakerPanelProps> {}
