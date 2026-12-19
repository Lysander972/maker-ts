// @need implementation: impl-ts-game-cases
export default (
  <Panel
    width="100%"
    height="100%"
    alignItems="center"
    justifyContent="center"
    flexDirection="column"
    gap={10}
    backgroundColor="#10332f"
  >
    <Panel width={296} flexDirection="row" alignItems="center" justifyContent="space-between">
      <Label text="贪吃蛇" fontWeight="bold" fontSize={30} fontColor="#e2ffef" />
      <Label id="stats" fontSize={18} fontColor="#97edab" />
    </Panel>
    <Label id="hint" fontSize={15} fontColor="#e2ffef" />
    <Panel width={298} height={298}>
      <Panel
        id="grid"
        width={298}
        height={298}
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
        width={298}
        height={298}
        backgroundColor="#ffffff00"
        onPointerDown="$down"
        onPointerUp="$up"
      />
    </Panel>
    <Panel flexDirection="row" gap={8}>
      <Button
        id="play"
        text="开始"
        width={140}
        height={42}
        backgroundColor="#97edab"
        textColor="#10332f"
        onClick="$toggle"
      />
      <Button
        id="reset"
        text="重开"
        width={140}
        height={42}
        backgroundColor="#21564b"
        borderColor="#97edab"
        textColor="#97edab"
        onClick="$reset"
      />
    </Panel>
  </Panel>
)
