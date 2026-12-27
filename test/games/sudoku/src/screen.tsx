/**
 * @need implementation: impl-ts-game-cases
 */
import type { ButtonClickHandler } from 'maker/ui'

interface Props {
  erase: ButtonClickHandler
  reset: ButtonClickHandler
}

export default function Screen({ erase, reset }: Props): JSX.Element {
  return (
    <Panel width="100%" height="100%" backgroundColor="#edf4ff">
      <Panel
        id="heading"
        position="absolute"
        height={58}
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
      >
        <Label
          text="九宫数独"
          fontWeight="bold"
          fontSize={28}
          fontColor="#132f56"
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
          backgroundColor="#d6e7ff"
          fontSize={16}
          fontWeight="bold"
          fontColor="#132f56"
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
        fontColor="#496588"
      />
      <Panel id="surface" position="absolute" borderRadius={6} backgroundColor="#284c7a">
        <Panel id="grid" position="absolute" left={0} top={0} width="100%" height="100%" />
      </Panel>
      <Panel id="digits" position="absolute" />
      <Panel id="actions" position="absolute" height={58} flexDirection="row" gap={12}>
        <Button
          id="erase"
          text="擦除"
          flexBasis={0}
          flexGrow={1}
          minWidth={0}
          height="100%"
          padding={0}
          borderRadius={15}
          backgroundColor="#2664cb"
          textColor="#ffffff"
          fontWeight="bold"
          fontSize={18}
          onClick={erase}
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
          backgroundColor="#d8e6fc"
          textColor="#132f56"
          fontSize={18}
          fontWeight="bold"
          onClick={reset}
        />
      </Panel>
    </Panel>
  )
}
