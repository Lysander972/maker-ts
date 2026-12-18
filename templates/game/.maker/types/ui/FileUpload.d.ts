// Widgets/FileUpload.lua
interface MakerFileUploadProps extends MakerWidgetProps {
  // ---@field iconOffsetY? number Dropzone icon center offset from the zone center (default: -16).
  readonly iconOffsetY?: number
  // ---@field labelOffsetY? number Dropzone label offset from the zone center; omitted preserves legacy layout.
  readonly labelOffsetY?: number
  // ---@field labelFontSize? number Dropzone label font size in points; defaults to body.
  readonly labelFontSize?: number
  // ---@field hintGap? number Distance from label to hint in logical pixels (default: 18).
  readonly hintGap?: number
  // ---@field variant? string "dropzone" | "button" | "inline" (default: "dropzone")
  readonly variant?: string
  // ---@field multiple? boolean Allow multiple file selection (default: false)
  readonly multiple?: boolean
  // ---@field accept? string Accepted file types e.g. "image/*", ".pdf,.doc" (default: "*")
  readonly accept?: string
  // ---@field maxSize? number Max file size in bytes
  readonly maxSize?: number
  // ---@field maxFiles? number Max number of files (default: 10)
  readonly maxFiles?: number
  // ---@field showFileList? boolean Show uploaded file list (default: true)
  readonly showFileList?: boolean
  // ---@field showProgress? boolean Show upload progress (default: false)
  readonly showProgress?: boolean
  // ---@field icon? string Upload icon (default: "📁")
  readonly icon?: string
  // ---@field label? string Upload label text
  readonly label?: string
  // ---@field hint? string Hint text below label
  readonly hint?: string
  // ---@field disabled? boolean Disabled state (default: false)
  readonly disabled?: boolean
  // ---@field showHeader? boolean Show header section above dropzone (default: false)
  readonly showHeader?: boolean
  // ---@field headerText? string Header text (default: "Upload area")
  readonly headerText?: string
  // ---@field dropzoneHeight? number Drop zone height (default: 100)
  readonly dropzoneHeight?: number
  // ---@field dropzoneBgColor? RGBAColor|string Drop zone background color (default: surfaceAlt)
  readonly dropzoneBgColor?: readonly [number, number, number, number?] | string
  // ---@field dropzoneBorderColor? RGBAColor|string Drop zone border color
  readonly dropzoneBorderColor?: readonly [number, number, number, number?] | string
  // ---@field dropzoneBorderWidth? number Drop zone border width (default: 2)
  readonly dropzoneBorderWidth?: number
  // ---@field dropzoneHoverBorderColor? RGBAColor|string Drop zone hover border color
  readonly dropzoneHoverBorderColor?: readonly [number, number, number, number?] | string
  // ---@field dropzoneDraggingBorderColor? RGBAColor|string Drop zone dragging border color
  readonly dropzoneDraggingBorderColor?: readonly [number, number, number, number?] | string
  // ---@field dropzoneBorderStyle? string "solid" | "dashed" (default: "dashed")
  readonly dropzoneBorderStyle?: string
  // ---@field iconSize? number Icon wrapper size (default: 46)
  readonly iconSize?: number
  // ---@field iconBgColor? RGBAColor|string Icon wrapper background color
  readonly iconBgColor?: readonly [number, number, number, number?] | string
  // ---@field iconColor? RGBAColor|string Icon color (default: textSecondary)
  readonly iconColor?: readonly [number, number, number, number?] | string
  // ---@field iconRadius? number Icon wrapper corner radius (default: 12)
  readonly iconRadius?: number
  // ---@field labelFontWeight? string Label font weight (default: fontWeight)
  readonly labelFontWeight?: string
  // ---@field labelTextColor? RGBAColor|string Label text color
  readonly labelTextColor?: readonly [number, number, number, number?] | string
  // ---@field hintTextColor? RGBAColor|string Hint text color
  readonly hintTextColor?: readonly [number, number, number, number?] | string
}
declare function FileUpload(props: MakerFileUploadProps): MakerUiPage
