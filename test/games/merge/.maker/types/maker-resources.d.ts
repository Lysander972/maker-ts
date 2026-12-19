declare module 'maker/assets' {
  export const assets: {
  }
}
interface MakerPageEvents {
readonly "ui/screen.ui.json": {readonly "down":MakerEventHandler<"Panel","onPointerDown">} & {readonly "up":MakerEventHandler<"Panel","onPointerUp">} & {readonly "reset":MakerEventHandler<"Button","onClick">}
}
interface MakerPageNodes {
readonly "stats": MakerRuntimeLabel
readonly "hint": MakerRuntimeLabel
readonly "grid": MakerRuntimeWidget
readonly "pad": MakerRuntimeWidget
readonly "reset": MakerRuntimeButton
}
