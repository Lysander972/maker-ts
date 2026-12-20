// @need implementation: impl-ts-game-cases
import type { ButtonClickHandler, PointerHandler } from 'maker/ui'

interface Props {
  down: PointerHandler
  up: PointerHandler
  reset: ButtonClickHandler
}

export default function Screen({ down, up, reset }: Props) {
  return (
    <Panel
      width="100%"
      height="100%"
      flexDirection="column"
      alignItems="center"
      gap={10}
      backgroundColor="#281f20"
    >
      <Panel width={296} flexDirection="row" alignItems="center" justifyContent="space-between">
        <Label text="2048" fontWeight="bold" fontSize={30} fontColor="#fff2d6" />
        <Label id="stats" fontSize={18} fontColor="#ffb460" />
      </Panel>
      <Label id="hint" fontSize={15} fontColor="#fff2d6" />
      <Panel flexGrow={1} width="100%" alignItems="center" justifyContent="center">
        <Panel width="100%" aspectRatio={1} maxHeight="100%">
          <Panel
            id="grid"
            width="100%"
            height="100%"
            backgroundColor="#3b2e2b"
            borderRadius={14}
            padding={6}
            flexDirection="column"
            gap={6}
          />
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
      </Panel>
      <Button
        id="reset"
        text="重开"
        width={290}
        height={42}
        backgroundColor="#51382e"
        borderColor="#ffb460"
        textColor="#ffb460"
        onClick={reset}
      />
    </Panel>
  )
}
