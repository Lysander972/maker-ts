import { assets } from 'maker/assets'
import type { ButtonClickHandler } from 'maker/ui'

interface Props {
  purchase: ButtonClickHandler
}

export default function Shop({ purchase }: Props): JSX.Element {
  return (
    <Panel
      width="100%"
      height="100%"
      flexDirection="column"
      backgroundColor={[26, 32, 52, 255]}
      padding={[16, 16, 16, 16]}
      gap={12}
    >
      <Caption id="title" />
      <Label id="balance" text="20 coins" fontSize={24} />
      <Label id="status" text="Tap Buy to check your balance." />
      <Button id="buy" onClick={purchase} text={assets.data.price$txt} />
      <Label visible={false} text="data/price.txt" />
      <Label id="product" width="100%" fontSize={18} whiteSpace="normal" wordBreak="break-word" />
    </Panel>
  )
}
