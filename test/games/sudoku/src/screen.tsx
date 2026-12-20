// @need implementation: impl-ts-game-cases
import type { ButtonClickHandler } from 'maker/ui'

interface Props {
  erase: ButtonClickHandler
  reset: ButtonClickHandler
}

export default function Screen({ erase, reset }: Props) {
  return (
    <Panel
      width="100%"
      height="100%"
      flexDirection="column"
      alignItems="center"
      gap={10}
      backgroundColor="#edf3fc"
    >
      <Panel width={296} flexDirection="row" alignItems="center" justifyContent="space-between">
        <Label text="数独" fontWeight="bold" fontSize={30} fontColor="#163c62" />
        <Label id="stats" fontSize={18} fontColor="#2762ae" />
      </Panel>
      <Label id="hint" fontSize={15} fontColor="#163c62" />
      <Panel
        flexGrow={1}
        flexBasis={0}
        minHeight={0}
        width="100%"
        alignItems="center"
        justifyContent="center"
      >
        <Panel
          id="grid"
          width="100%"
          aspectRatio={1}
          maxHeight="100%"
          backgroundColor="#476786"
          borderRadius={3}
          padding={3}
          flexDirection="column"
          gap={1}
        />
      </Panel>
      <Panel
        id="digits"
        flexDirection="row"
        flexWrap="wrap"
        justifyContent="center"
        width={296}
        gap={6}
      />
      <Panel flexDirection="row" gap={8}>
        <Button
          id="erase"
          text="擦除"
          width={140}
          height={42}
          backgroundColor="#d5e6ff"
          borderColor="#2762ae"
          textColor="#2762ae"
          onClick={erase}
        />
        <Button
          id="reset"
          text="重开"
          width={140}
          height={42}
          backgroundColor="#d5e6ff"
          borderColor="#2762ae"
          textColor="#2762ae"
          onClick={reset}
        />
      </Panel>
    </Panel>
  )
}
