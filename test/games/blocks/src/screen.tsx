// @need implementation: impl-ts-game-cases
import type { ButtonClickHandler, PointerHandler } from 'maker/ui'

interface Props {
  down: PointerHandler
  move: PointerHandler
  up: PointerHandler
  toggle: ButtonClickHandler
  reset: ButtonClickHandler
}

export default function Screen({ down, move, up, toggle, reset }: Props) {
  return (
    <Panel
      width="100%"
      height="100%"
      flexDirection="column"
      alignItems="center"
      gap={10}
      backgroundColor="#201a37"
    >
      <Panel width={296} flexDirection="row" alignItems="center" justifyContent="space-between">
        <Label text="星屿落块" fontWeight="bold" fontSize={30} fontColor="#f4eeff" />
        <Label id="stats" fontSize={18} fontColor="#9eefff" />
      </Panel>
      <Label id="hint" fontSize={15} fontColor="#f4eeff" />
      <Panel
        flexGrow={1}
        flexBasis={0}
        minHeight={0}
        width="100%"
        alignItems="center"
        justifyContent="center"
      >
        <Panel height="100%" aspectRatio={0.6667} maxWidth="100%">
          <Panel
            id="grid"
            width="100%"
            height="100%"
            backgroundColor="#17132b"
            borderRadius={14}
            padding={6}
            flexDirection="column"
            gap={2}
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
            onPointerMove={move}
            onPointerUp={up}
          />
        </Panel>
      </Panel>
      <Panel flexDirection="row" gap={8}>
        <Button
          id="play"
          text="开始"
          width={140}
          height={42}
          backgroundColor="#9eefff"
          textColor="#201a37"
          onClick={toggle}
        />
        <Button
          id="reset"
          text="重开"
          width={140}
          height={42}
          backgroundColor="#3b325d"
          borderColor="#9eefff"
          textColor="#9eefff"
          onClick={reset}
        />
      </Panel>
    </Panel>
  )
}
