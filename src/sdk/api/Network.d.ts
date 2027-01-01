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
    Disconnect(waitMSec?: number): LuaMultiReturn<[undefined]>
    StartServer(port: number): boolean
    StartServerWithTransport(port: number, protocol: TransportProtocol): boolean
    AddServerTransport(port: number, protocol: TransportProtocol): boolean
    StopServerTransport(protocol: TransportProtocol): boolean
    StopServer(): LuaMultiReturn<[undefined]>
    GetTransportProtocol(): TransportProtocol
    GetServerTransportProtocols(): ReadonlyArray<number>
    IsServerTransportRunning(protocol: TransportProtocol): boolean
    SetPreferredTransport(protocol: TransportProtocol): LuaMultiReturn<[undefined]>
    BroadcastMessage(
      msgID: number,
      reliable: boolean,
      inOrder: boolean,
      msg: VectorBuffer,
      contentID?: number,
    ): LuaMultiReturn<[undefined]>
    BroadcastRemoteEvent(
      eventType: StringHash | string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): LuaMultiReturn<[undefined]>
    BroadcastRemoteEvent(
      eventType: string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): LuaMultiReturn<[undefined]>
    BroadcastRemoteEvent(
      scene: Scene,
      eventType: StringHash | string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): LuaMultiReturn<[undefined]>
    BroadcastRemoteEvent(
      scene: Scene,
      eventType: string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): LuaMultiReturn<[undefined]>
    BroadcastRemoteEvent(
      node: Node,
      eventType: StringHash | string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): LuaMultiReturn<[undefined]>
    BroadcastRemoteEvent(
      node: Node,
      eventType: string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): LuaMultiReturn<[undefined]>
    SetUpdateFps(fps: number): LuaMultiReturn<[undefined]>
    SetSimulatedLatency(ms: number): LuaMultiReturn<[undefined]>
    SetSimulatedPacketLoss(loss: number): LuaMultiReturn<[undefined]>
    SetClientConnectionTimeout(timeoutMs: number): LuaMultiReturn<[undefined]>
    GetClientConnectionTimeout(): number
    SetServerConnectionTimeout(timeoutMs: number): LuaMultiReturn<[undefined]>
    GetServerConnectionTimeout(): number
    SetPausedTimeout(timeoutMs: number): LuaMultiReturn<[undefined]>
    GetPausedTimeout(): number
    SetReplicateRemovalOnDetach(enable: boolean): LuaMultiReturn<[undefined]>
    GetReplicateRemovalOnDetach(): boolean
    RegisterRemoteEvent(eventType: StringHash | string): LuaMultiReturn<[undefined]>
    RegisterRemoteEvent(eventType: string): LuaMultiReturn<[undefined]>
    UnregisterRemoteEvent(eventType: StringHash | string): LuaMultiReturn<[undefined]>
    UnregisterRemoteEvent(eventType: string): LuaMultiReturn<[undefined]>
    UnregisterAllRemoteEvents(): LuaMultiReturn<[undefined]>
    SetPackageCacheDir(path: string): LuaMultiReturn<[undefined]>
    SendPackageToClients(scene: Scene, package: PackageFile): LuaMultiReturn<[undefined]>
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
    SetPassword(password: string): LuaMultiReturn<[undefined]>
    StartNATClient(): LuaMultiReturn<[undefined]>
    GetGUID(): string
    DiscoverHosts(port: number): LuaMultiReturn<[undefined]>
    SetDiscoveryBeacon(data: VariantMap): LuaMultiReturn<[undefined]>
    SetNATServerInfo(address: string, port: number): LuaMultiReturn<[undefined]>
    AttemptNATPunchtrough(
      guid: string,
      scene?: Scene,
      identity?: VariantMap,
    ): LuaMultiReturn<[undefined]>
  }
  const Network: {}
  function GetNetwork(): Network
  const NETWORK_AUTO_SEND_IDENTITY: boolean
  const network: Network
}
