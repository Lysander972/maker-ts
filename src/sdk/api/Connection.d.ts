/** @noSelf */
declare module 'maker/internal' {
  /** SceneSyncMode enum values */
  type SceneSyncMode = number
  const SCENE_SYNC_DEFAULT: SceneSyncMode
  const SCENE_SYNC_SERVER_REPLICATED: SceneSyncMode
  interface RemoteEvent {
    senderID: number
    eventType: StringHash | string
    eventData: VariantMap
    inOrder: boolean
  }
  const RemoteEvent: {}
  interface Connection extends Omit<
    Object,
    | 'identity'
    | 'scene'
    | 'controls'
    | 'timeStamp'
    | 'position'
    | 'rotation'
    | 'client'
    | 'connected'
    | 'connectPending'
    | 'sceneLoaded'
    | 'logStatistics'
    | 'address'
    | 'port'
    | 'roundTripTime'
    | 'lastHeardTime'
    | 'bytesInPerSec'
    | 'bytesOutPerSec'
    | 'packetsInPerSec'
    | 'packetsOutPerSec'
    | 'numDownloads'
    | 'downloadName'
    | 'downloadProgress'
    | 'pulseButtonMask'
    | 'SendMessage'
    | 'SendRemoteEvent'
    | 'SendRemoteEvent'
    | 'SendRemoteEvent'
    | 'SendRemoteEvent'
    | 'SetScene'
    | 'SetScene'
    | 'GetSceneSyncMode'
    | 'SetIdentity'
    | 'SetControls'
    | 'SetPosition'
    | 'SetRotation'
    | 'SetConnectPending'
    | 'SetLogStatistics'
    | 'Disconnect'
    | 'SendPackageToClient'
    | 'SetPulseButtonMask'
    | 'GetPulseButtonMask'
    | 'GetIdentity'
    | 'GetScene'
    | 'GetControls'
    | 'GetTimeStamp'
    | 'GetPosition'
    | 'GetRotation'
    | 'IsClient'
    | 'IsConnected'
    | 'IsConnectPending'
    | 'IsSceneLoaded'
    | 'GetLogStatistics'
    | 'GetAddress'
    | 'GetPort'
    | 'GetRoundTripTime'
    | 'GetLastHeardTime'
    | 'GetBytesInPerSec'
    | 'GetBytesOutPerSec'
    | 'GetPacketsInPerSec'
    | 'GetPacketsOutPerSec'
    | 'ToString'
    | 'GetNumDownloads'
    | 'GetDownloadName'
    | 'GetDownloadProgress'
  > {
    identity: VariantMap
    scene: Scene
    controls: Controls
    /** unsigned char */
    timeStamp: number
    position: Vector3
    rotation: Quaternion
    client: boolean
    connected: boolean
    connectPending: boolean
    sceneLoaded: boolean
    logStatistics: boolean
    address: string
    /** unsigned short */
    port: number
    roundTripTime: number
    lastHeardTime: number
    bytesInPerSec: number
    bytesOutPerSec: number
    packetsInPerSec: number
    packetsOutPerSec: number
    numDownloads: number
    downloadName: string
    downloadProgress: number
    pulseButtonMask: number
    SendMessage(
      msgID: number,
      reliable: boolean,
      inOrder: boolean,
      msg: VectorBuffer,
    ): LuaMultiReturn<[undefined]>
    SendRemoteEvent(
      eventType: StringHash | string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): LuaMultiReturn<[undefined]>
    SendRemoteEvent(
      eventType: string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): LuaMultiReturn<[undefined]>
    SendRemoteEvent(
      node: Node,
      eventType: StringHash | string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): LuaMultiReturn<[undefined]>
    SendRemoteEvent(
      node: Node,
      eventType: string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): LuaMultiReturn<[undefined]>
    SetScene(newScene: Scene): LuaMultiReturn<[undefined]>
    SetScene(newScene: Scene, mode: SceneSyncMode): LuaMultiReturn<[undefined]>
    GetSceneSyncMode(): SceneSyncMode
    SetIdentity(identity: VariantMap): LuaMultiReturn<[undefined]>
    SetControls(newControls: Controls): LuaMultiReturn<[undefined]>
    SetPosition(position: Vector3): LuaMultiReturn<[undefined]>
    SetRotation(rotation: Quaternion): LuaMultiReturn<[undefined]>
    SetConnectPending(connectPending: boolean): LuaMultiReturn<[undefined]>
    SetLogStatistics(enable: boolean): LuaMultiReturn<[undefined]>
    Disconnect(waitMSec?: number): LuaMultiReturn<[undefined]>
    SendPackageToClient(package: PackageFile): LuaMultiReturn<[undefined]>
    SetPulseButtonMask(mask: number): LuaMultiReturn<[undefined]>
    GetPulseButtonMask(): number
    GetIdentity(): VariantMap
    GetScene(): Scene
    GetControls(): Controls
    GetTimeStamp(): number
    GetPosition(): Vector3
    GetRotation(): Quaternion
    IsClient(): boolean
    IsConnected(): boolean
    IsConnectPending(): boolean
    IsSceneLoaded(): boolean
    GetLogStatistics(): boolean
    GetAddress(): string
    GetPort(): number
    GetRoundTripTime(): number
    GetLastHeardTime(): number
    GetBytesInPerSec(): number
    GetBytesOutPerSec(): number
    GetPacketsInPerSec(): number
    GetPacketsOutPerSec(): number
    ToString(): string
    GetNumDownloads(): number
    GetDownloadName(): string
    GetDownloadProgress(): number
  }
  const Connection: {}
}
