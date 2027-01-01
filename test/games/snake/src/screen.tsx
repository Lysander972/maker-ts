/**
 * @need implementation: impl-ts-game-cases
 */
import { I18n } from 'maker'
import type { ButtonClickHandler, PointerHandler } from 'maker/ui'

interface Props {
  down: PointerHandler
  up: PointerHandler
  toggle: ButtonClickHandler
  reset: ButtonClickHandler
}

export default function Screen({ down, up, toggle, reset }: Props): JSX.Element {
  return (
    <Panel
      width="100%"
      height="100%"
      backgroundColor="#0b2928"
      backgroundImage={I18n.resource('title')}
    >
      <Panel
        id="heading"
        position="absolute"
        height={58}
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
      >
        <Label
          text="青果贪吃蛇"
          fontWeight="bold"
          fontSize={28}
          fontColor="#efffec"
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
          backgroundColor="#1a433d"
          fontSize={16}
          fontWeight="bold"
          fontColor="#efffec"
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
        fontColor="#abdbcf"
      />
      <Panel id="surface" position="absolute" borderRadius={16} backgroundColor="#103632">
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
          id="play"
          text={I18n.text('start')}
          flexBasis={0}
          flexGrow={1}
          minWidth={0}
          height="100%"
          padding={0}
          borderRadius={15}
          backgroundColor="#baf17b"
          textColor="#0b2928"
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
          backgroundColor="#214a43"
          textColor="#efffec"
          fontSize={18}
          fontWeight="bold"
          onClick={reset}
        />
      </Panel>
    </Panel>
  )
}
