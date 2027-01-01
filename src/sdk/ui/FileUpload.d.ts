// Widgets/FileUpload.lua
/** FileUpload 控件支持的事件回调。 */
interface MakerFileUploadEvents extends MakerWidgetEvents {
  // ---@field onFileSelect? fun(upload: FileUpload, file: table) File selection callback
  /** File selection callback */
  readonly onFileSelect: (
    this: void,
    upload: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerFileUploadProps
    },
    file: MakerUiTable,
  ) => void
  // ---@field onFileRemove? fun(upload: FileUpload, file: table) File removal callback
  /** File removal callback */
  readonly onFileRemove: (
    this: void,
    upload: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerFileUploadProps
    },
    file: MakerUiTable,
  ) => void
  // ---@field onUploadProgress? fun(upload: FileUpload, file: table, progress: number) Progress callback
  /** Progress callback */
  readonly onUploadProgress: (
    this: void,
    upload: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerFileUploadProps
    },
    file: MakerUiTable,
    progress: number,
  ) => void
  // ---@field onUploadComplete? fun(upload: FileUpload, file: table) Upload complete callback
  /** Upload complete callback */
  readonly onUploadComplete: (
    this: void,
    upload: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerFileUploadProps
    },
    file: MakerUiTable,
  ) => void
  // ---@field onError? fun(upload: FileUpload, message: string) Error callback
  /** Error callback */
  readonly onError: (
    this: void,
    upload: MakerRuntimeWidget & {
      /** 当前控件实例的属性集合。 */
      readonly props: MakerFileUploadProps
    },
    message: string,
  ) => void
}
/** 按控件标签索引可用事件及其回调签名。 */
interface MakerEventSchema {
  /** FileUpload 控件可绑定的事件及回调类型。 */
  readonly FileUpload: MakerFileUploadEvents
}
/** FileUpload 控件可配置的布局、样式和行为属性。 */
interface MakerFileUploadProps extends MakerWidgetProps, MakerEventFields<MakerFileUploadEvents> {
  // ---@field iconOffsetY? number Dropzone icon center offset from the zone center (default: -16).
  /** Dropzone icon center offset from the zone center (default: -16). */
  readonly iconOffsetY?: number
  // ---@field labelOffsetY? number Dropzone label offset from the zone center; omitted preserves legacy layout.
  /** Dropzone label offset from the zone center; omitted preserves legacy layout. */
  readonly labelOffsetY?: number
  // ---@field labelFontSize? number Dropzone label font size in points; defaults to body.
  /** Dropzone label font size in points; defaults to body. */
  readonly labelFontSize?: number
  // ---@field hintGap? number Distance from label to hint in logical pixels (default: 18).
  /** Distance from label to hint in logical pixels (default: 18). */
  readonly hintGap?: number
  // ---@field variant? string "dropzone" | "button" | "inline" (default: "dropzone")
  /** "dropzone" | "button" | "inline" (default: "dropzone") */
  readonly variant?: 'dropzone' | 'button' | 'inline'
  // ---@field multiple? boolean Allow multiple file selection (default: false)
  /** Allow multiple file selection (default: false) */
  readonly multiple?: boolean
  // ---@field accept? string Accepted file types e.g. "image/*", ".pdf,.doc" (default: "*")
  /** Accepted file types e.g. "image/*", ".pdf,.doc" (default: "*") */
  readonly accept?: string
  // ---@field maxSize? number Max file size in bytes
  /** Max file size in bytes */
  readonly maxSize?: number
  // ---@field maxFiles? number Max number of files (default: 10)
  /** Max number of files (default: 10) */
  readonly maxFiles?: number
  // ---@field showFileList? boolean Show uploaded file list (default: true)
  /** Show uploaded file list (default: true) */
  readonly showFileList?: boolean
  // ---@field showProgress? boolean Show upload progress (default: false)
  /** Show upload progress (default: false) */
  readonly showProgress?: boolean
  // ---@field icon? string Upload icon (default: "📁")
  /** Upload icon (default: "📁") */
  readonly icon?: string
  // ---@field label? string Upload label text
  /** Upload label text */
  readonly label?: string
  // ---@field hint? string Hint text below label
  /** Hint text below label */
  readonly hint?: string
  // ---@field disabled? boolean Disabled state (default: false)
  /** Disabled state (default: false) */
  readonly disabled?: boolean
  // ---@field showHeader? boolean Show header section above dropzone (default: false)
  /** Show header section above dropzone (default: false) */
  readonly showHeader?: boolean
  // ---@field headerText? string Header text (default: "Upload area")
  /** Header text (default: "Upload area") */
  readonly headerText?: string
  // ---@field dropzoneHeight? number Drop zone height (default: 100)
  /** Drop zone height (default: 100) */
  readonly dropzoneHeight?: number
  // ---@field dropzoneBgColor? RGBAColor|string Drop zone background color (default: surfaceAlt)
  /** Drop zone background color (default: surfaceAlt) */
  readonly dropzoneBgColor?: readonly [number, number, number, number?] | string
  // ---@field dropzoneBorderColor? RGBAColor|string Drop zone border color
  /** Drop zone border color */
  readonly dropzoneBorderColor?: readonly [number, number, number, number?] | string
  // ---@field dropzoneBorderWidth? number Drop zone border width (default: 2)
  /** Drop zone border width (default: 2) */
  readonly dropzoneBorderWidth?: number
  // ---@field dropzoneHoverBorderColor? RGBAColor|string Drop zone hover border color
  /** Drop zone hover border color */
  readonly dropzoneHoverBorderColor?: readonly [number, number, number, number?] | string
  // ---@field dropzoneDraggingBorderColor? RGBAColor|string Drop zone dragging border color
  /** Drop zone dragging border color */
  readonly dropzoneDraggingBorderColor?: readonly [number, number, number, number?] | string
  // ---@field dropzoneBorderStyle? string "solid" | "dashed" (default: "dashed")
  /** "solid" | "dashed" (default: "dashed") */
  readonly dropzoneBorderStyle?: 'solid' | 'dashed'
  // ---@field iconSize? number Icon wrapper size (default: 46)
  /** Icon wrapper size (default: 46) */
  readonly iconSize?: number
  // ---@field iconBgColor? RGBAColor|string Icon wrapper background color
  /** Icon wrapper background color */
  readonly iconBgColor?: readonly [number, number, number, number?] | string
  // ---@field iconColor? RGBAColor|string Icon color (default: textSecondary)
  /** Icon color (default: textSecondary) */
  readonly iconColor?: readonly [number, number, number, number?] | string
  // ---@field iconRadius? number Icon wrapper corner radius (default: 12)
  /** Icon wrapper corner radius (default: 12) */
  readonly iconRadius?: number
  // ---@field labelFontWeight? string Label font weight (default: fontWeight)
  /** Label font weight (default: fontWeight) */
  readonly labelFontWeight?: string
  // ---@field labelTextColor? RGBAColor|string Label text color
  /** Label text color */
  readonly labelTextColor?: readonly [number, number, number, number?] | string
  // ---@field hintTextColor? RGBAColor|string Hint text color
  /** Hint text color */
  readonly hintTextColor?: readonly [number, number, number, number?] | string
}
/** 在 TSX 布局中声明 FileUpload 控件。 */
declare class FileUpload extends MakerWidgetComponent<MakerFileUploadProps> {}
