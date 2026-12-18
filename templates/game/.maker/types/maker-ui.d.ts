type MakerUiValue =
  | string
  | number
  | boolean
  | null
  | readonly MakerUiValue[]
  | { readonly [key: string]: MakerUiValue }

interface MakerUiNode {
  readonly __makerUiNode: unique symbol
}

interface MakerUiProps {
  readonly id?: string
  readonly children?: MakerUiNode | readonly MakerUiNode[]
  readonly [property: string]: MakerUiValue | MakerUiNode | readonly MakerUiNode[] | undefined
}

interface MakerUiComponent {
  (props: MakerUiProps): MakerUiNode
}

declare const Panel: MakerUiComponent
declare const Label: MakerUiComponent
declare const Button: MakerUiComponent
declare const NanoVG: MakerUiComponent
declare const SafeAreaView: MakerUiComponent
declare const ScrollView: MakerUiComponent

declare namespace JSX {
  type Element = MakerUiNode
  interface ElementChildrenAttribute {
    children: unknown
  }
}
