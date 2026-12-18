// @need implementation: impl-ts-game-cases
export default (
  <Panel
    width="100%"
    height="100%"
    alignItems="center"
    justifyContent="center"
    flexDirection="column"
    gap={10}
    backgroundColor="#281f20"
  >
    <Panel width={296} flexDirection="row" alignItems="center" justifyContent="space-between">
      <Label text="2048" fontWeight="bold" fontSize={30} fontColor="#fff2d6" />
      <Label id="stats" fontSize={18} fontColor="#ffb460" />
    </Panel>
    <Label id="hint" fontSize={15} fontColor="#fff2d6" />
    <Panel
      id="grid"
      backgroundColor="#3b2e2b"
      borderRadius={14}
      padding={6}
      flexDirection="column"
      gap={6}
    />
    <Panel
      id="controls"
      flexDirection="row"
      flexWrap="wrap"
      justifyContent="center"
      width={296}
      gap={6}
    />
    <Panel flexDirection="row" gap={8}>
      <Button
        id="reset"
        text="重开"
        width={290}
        height={42}
        backgroundColor="#51382e"
        borderColor="#ffb460"
        textColor="#ffb460"
        onClick="$reset"
      />
    </Panel>
  </Panel>
)
