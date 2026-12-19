declare module 'maker/assets' {
  export const assets: {
  }
}
interface MakerPageEvents {
readonly "ui/screen.ui.json": {readonly "erase":MakerEventHandler<"Button","onClick">} & {readonly "reset":MakerEventHandler<"Button","onClick">}
}
interface MakerPageNodes {
readonly "stats": MakerRuntimeLabel
readonly "hint": MakerRuntimeLabel
readonly "grid": MakerRuntimeWidget
readonly "digits": MakerRuntimeWidget
readonly "erase": MakerRuntimeButton
readonly "reset": MakerRuntimeButton
}
