// @need implementation: impl-ts-game-cases
import type { ButtonClickHandler, PointerHandler } from 'maker/ui'

interface Props {
  down: PointerHandler
  up: PointerHandler
  toggle: ButtonClickHandler
  reset: ButtonClickHandler
}

export default function Screen({ down, up, toggle, reset }: Props) {
  return (
    <Panel
      width="100%"
      height="100%"
      flexDirection="column"
      alignItems="center"
      gap={10}
      backgroundColor="#10332f"
    >
      <Panel width={296} flexDirection="row" alignItems="center" justifyContent="space-between">
        <Label text="贪吃蛇" fontWeight="bold" fontSize={30} fontColor="#e2ffef" />
        <Label id="stats" fontSize={18} fontColor="#97edab" />
      </Panel>
      <Label id="hint" fontSize={15} fontColor="#e2ffef" />
      <Panel flexGrow={1} width="100%" alignItems="center" justifyContent="center">
        <Panel width="100%" aspectRatio={1} maxHeight="100%">
          <Panel
            id="grid"
            width="100%"
            height="100%"
            backgroundColor="#123a34"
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
          backgroundColor="#97edab"
          textColor="#10332f"
          onClick={toggle}
        />
        <Button
          id="reset"
          text="重开"
          width={140}
          height={42}
          backgroundColor="#21564b"
          borderColor="#97edab"
          textColor="#97edab"
          onClick={reset}
        />
      </Panel>
    </Panel>
  )
}
