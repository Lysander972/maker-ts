/** @noSelf */
declare module 'maker/internal' {
  interface AnimationSet2D extends Omit<
    Resource,
    'numAnimations' | 'GetNumAnimations' | 'GetAnimation'
  > {
    numAnimations: number
    GetNumAnimations(): number
    GetAnimation(index: number): string
  }
  const AnimationSet2D: {}
}
