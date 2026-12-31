/** @noSelf */
declare module 'maker/internal' {
  interface Network {
    updateFps: number
    simulatedLatency: number
    simulatedPacketLoss: number
    clientConnectionTimeout: number
    serverConnectionTimeout: number
    pausedTimeout: number
    replicateRemovalOnDetach: boolean
    serverConnection: Connection
    serverRunning: boolean
    packageCacheDir: string
    Connect(address: string, port: number, scene?: Scene, identity?: VariantMap): boolean
    ConnectWithTransport(
      address: string,
      port: number,
      scene: Scene,
      protocol: TransportProtocol,
      identity?: VariantMap,
    ): boolean
    Disconnect(waitMSec?: number): undefined
    StartServer(port: number): boolean
    StartServerWithTransport(port: number, protocol: TransportProtocol): boolean
    AddServerTransport(port: number, protocol: TransportProtocol): boolean
    StopServerTransport(protocol: TransportProtocol): boolean
    StopServer(): undefined
    GetTransportProtocol(): TransportProtocol
    GetServerTransportProtocols(): ReadonlyArray<number>
    IsServerTransportRunning(protocol: TransportProtocol): boolean
    SetPreferredTransport(protocol: TransportProtocol): undefined
    BroadcastMessage(
      msgID: number,
      reliable: boolean,
      inOrder: boolean,
      msg: VectorBuffer,
      contentID?: number,
    ): undefined
    BroadcastRemoteEvent(
      eventType: StringHash | string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): undefined
    BroadcastRemoteEvent(eventType: string, inOrder: boolean, eventData?: VariantMap): undefined
    BroadcastRemoteEvent(
      scene: Scene,
      eventType: StringHash | string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): undefined
    BroadcastRemoteEvent(
      scene: Scene,
      eventType: string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): undefined
    BroadcastRemoteEvent(
      node: Node,
      eventType: StringHash | string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): undefined
    BroadcastRemoteEvent(
      node: Node,
      eventType: string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): undefined
    SetUpdateFps(fps: number): undefined
    SetSimulatedLatency(ms: number): undefined
    SetSimulatedPacketLoss(loss: number): undefined
    SetClientConnectionTimeout(timeoutMs: number): undefined
    GetClientConnectionTimeout(): number
    SetServerConnectionTimeout(timeoutMs: number): undefined
    GetServerConnectionTimeout(): number
    SetPausedTimeout(timeoutMs: number): undefined
    GetPausedTimeout(): number
    SetReplicateRemovalOnDetach(enable: boolean): undefined
    GetReplicateRemovalOnDetach(): boolean
    RegisterRemoteEvent(eventType: StringHash | string): undefined
    RegisterRemoteEvent(eventType: string): undefined
    UnregisterRemoteEvent(eventType: StringHash | string): undefined
    UnregisterRemoteEvent(eventType: string): undefined
    UnregisterAllRemoteEvents(): undefined
    SetPackageCacheDir(path: string): undefined
    SendPackageToClients(scene: Scene, package: PackageFile): undefined
    MakeHttpRequest(url: string, verb?: string, headers?: ReadonlyArray<string>): HttpRequest
    GetUpdateFps(): number
    GetSimulatedLatency(): number
    GetSimulatedPacketLoss(): number
    GetServerConnection(): Connection
    IsReconnectSession(): boolean
    GetSessionId(): string
    IsServerRunning(): boolean
    CheckRemoteEvent(eventType: StringHash | string): boolean
    GetPackageCacheDir(): string
    GetClientConnections(): ReadonlyArray<Connection>
    SetPassword(password: string): undefined
    StartNATClient(): undefined
    GetGUID(): string
    DiscoverHosts(port: number): undefined
    SetDiscoveryBeacon(data: VariantMap): undefined
    SetNATServerInfo(address: string, port: number): undefined
    AttemptNATPunchtrough(guid: string, scene?: Scene, identity?: VariantMap): undefined
  }
  const Network: {}
  function GetNetwork(): Network
  const NETWORK_AUTO_SEND_IDENTITY: boolean
  const network: Network
}
