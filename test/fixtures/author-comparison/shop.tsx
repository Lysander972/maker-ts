/**
 * @need implementation: impl-public-site
 */
import type { ButtonClickHandler } from 'maker/ui'

interface Props {
  purchase: ButtonClickHandler
}

export default function Shop({ purchase }: Props) {
  return (
    <Panel
      width="100%"
      height="100%"
      backgroundColor="#152958"
      alignItems="center"
      justifyContent="center"
      gap={10}
    >
      <Label text="TRAIL PACK" fontSize={24} />
      <Button id="buy" text="Buy" width={176} height={48} onClick={purchase} />
      <Label id="status" text="Available" fontSize={18} fontColor="#ffcf46" />
      <Label id="trace" text="Clicks: 0    Callbacks: 0" fontSize={16} />
    </Panel>
  )
}
