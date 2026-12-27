/**
 * @need implementation: impl-ts-game-cases
 */
import type { ButtonClickHandler, PointerHandler } from 'maker/ui'

interface Props {
  down: PointerHandler
  up: PointerHandler
  reset: ButtonClickHandler
}

export default function Screen({ down, up, reset }: Props): JSX.Element {
  return (
    <Panel width="100%" height="100%" backgroundColor="#fff7e9">
      <Panel
        id="heading"
        position="absolute"
        height={58}
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
      >
        <Label
          text="2048"
          fontWeight="bold"
          fontSize={40}
          fontColor="#482817"
          padding={0}
          lineHeight={1}
        />
        <Label
          id="stats"
          minWidth={100}
          height={42}
          padding={0}
          textAlign="center"
          verticalAlign="middle"
          borderRadius={13}
          backgroundColor="#ffe1ab"
          fontSize={16}
          fontWeight="bold"
          fontColor="#482817"
        />
      </Panel>
      <Label
        id="hint"
        position="absolute"
        height={36}
        padding={0}
        textAlign="center"
        verticalAlign="middle"
        fontSize={15}
        fontColor="#936447"
      />
      <Panel id="surface" position="absolute" borderRadius={16} backgroundColor="#b99175">
        <Panel id="grid" position="absolute" left={0} top={0} width="100%" height="100%" />
        <Panel
          id="pad"
          position="absolute"
          left={0}
          top={0}
          width="100%"
          height="100%"
          backgroundColor="#ffffff00"
          onPointerDown={down}
          onPointerUp={up}
        />
      </Panel>

      <Panel id="actions" position="absolute" height={58} flexDirection="row" gap={12}>
        <Button
          id="reset"
          text="重开"
          flexBasis={0}
          flexGrow={1}
          minWidth={0}
          height="100%"
          padding={0}
          borderRadius={15}
          backgroundColor="#ffad45"
          textColor="#482817"
          fontSize={18}
          fontWeight="bold"
          onClick={reset}
        />
      </Panel>
    </Panel>
  )
}
