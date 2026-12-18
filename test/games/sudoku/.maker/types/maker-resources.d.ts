declare module 'maker/assets' {
  export const assets: {
  }
}
interface MakerPageEvents {
readonly "ui/screen.ui.json": {readonly "reset":MakerEventHandler<"Button","onClick">}
}
interface MakerPageNodes {
readonly "stats": MakerRuntimeLabel
readonly "hint": MakerRuntimeLabel
readonly "grid": MakerRuntimeWidget
readonly "controls": MakerRuntimeWidget
readonly "reset": MakerRuntimeButton
}
