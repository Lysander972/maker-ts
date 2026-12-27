/**
 * @need implementation: impl-ts-game-cases
 */
import type { ButtonClickHandler, PointerHandler } from 'maker/ui'

interface Props {
  down: PointerHandler
  move: PointerHandler
  up: PointerHandler
  cancel: PointerHandler
  toggle: ButtonClickHandler
  reset: ButtonClickHandler
}

export default function Screen({ down, move, up, cancel, toggle, reset }: Props): JSX.Element {
  return (
    <Panel width="100%" height="100%" backgroundColor="#11132a">
      <Panel
        id="heading"
        position="absolute"
        height={58}
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
      >
        <Label
          text="方块消行"
          fontWeight="bold"
          fontSize={31}
          fontColor="#f6f5ff"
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
          backgroundColor="#272d53"
          fontSize={16}
          fontWeight="bold"
          fontColor="#f6f5ff"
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
        fontColor="#bbc3ec"
      />
      <Panel id="surface" position="absolute" borderRadius={16} backgroundColor="#090d20">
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
          onPointerMove={move}
          onPointerCancel={cancel}
          onPointerUp={up}
        />
      </Panel>

      <Panel id="actions" position="absolute" height={58} flexDirection="row" gap={12}>
        <Button
          id="play"
          text="开始"
          flexBasis={0}
          flexGrow={1}
          minWidth={0}
          height="100%"
          padding={0}
          borderRadius={15}
          backgroundColor="#69e4e4"
          textColor="#11132a"
          fontWeight="bold"
          fontSize={18}
          onClick={toggle}
        />
        <Button
          id="reset"
          text="重开"
          flexBasis={0}
          flexGrow={1}
          minWidth={0}
          height="100%"
          padding={0}
          borderRadius={15}
          backgroundColor="#2b2f57"
          textColor="#f6f5ff"
          fontSize={18}
          fontWeight="bold"
          onClick={reset}
        />
      </Panel>
    </Panel>
  )
}
