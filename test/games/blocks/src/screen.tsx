// @need implementation: impl-ts-game-cases
export default (
  <Panel
    width="100%"
    height="100%"
    alignItems="center"
    justifyContent="center"
    flexDirection="column"
    gap={10}
    backgroundColor="#201a37"
  >
    <Panel width={296} flexDirection="row" alignItems="center" justifyContent="space-between">
      <Label text="星屿落块" fontWeight="bold" fontSize={30} fontColor="#f4eeff" />
      <Label id="stats" fontSize={18} fontColor="#9eefff" />
    </Panel>
    <Label id="hint" fontSize={15} fontColor="#f4eeff" />
    <Panel
      id="grid"
      backgroundColor="#17132b"
      borderRadius={14}
      padding={6}
      flexDirection="column"
      gap={2}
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
        id="play"
        text="开始"
        width={140}
        height={42}
        backgroundColor="#9eefff"
        textColor="#201a37"
        onClick="$toggle"
      />
      <Button
        id="reset"
        text="重开"
        width={140}
        height={42}
        backgroundColor="#3b325d"
        borderColor="#9eefff"
        textColor="#9eefff"
        onClick="$reset"
      />
    </Panel>
  </Panel>
)
