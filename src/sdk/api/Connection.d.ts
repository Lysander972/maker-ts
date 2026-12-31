/** @noSelf */
declare module 'maker/internal' {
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
    timeStamp: number
    position: Vector3
    rotation: Quaternion
    client: boolean
    connected: boolean
    connectPending: boolean
    sceneLoaded: boolean
    logStatistics: boolean
    address: string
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
    SendMessage(msgID: number, reliable: boolean, inOrder: boolean, msg: VectorBuffer): undefined
    SendRemoteEvent(
      eventType: StringHash | string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): undefined
    SendRemoteEvent(eventType: string, inOrder: boolean, eventData?: VariantMap): undefined
    SendRemoteEvent(
      node: Node,
      eventType: StringHash | string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): undefined
    SendRemoteEvent(
      node: Node,
      eventType: string,
      inOrder: boolean,
      eventData?: VariantMap,
    ): undefined
    SetScene(newScene: Scene): undefined
    SetScene(newScene: Scene, mode: SceneSyncMode): undefined
    GetSceneSyncMode(): SceneSyncMode
    SetIdentity(identity: VariantMap): undefined
    SetControls(newControls: Controls): undefined
    SetPosition(position: Vector3): undefined
    SetRotation(rotation: Quaternion): undefined
    SetConnectPending(connectPending: boolean): undefined
    SetLogStatistics(enable: boolean): undefined
    Disconnect(waitMSec?: number): undefined
    SendPackageToClient(package: PackageFile): undefined
    SetPulseButtonMask(mask: number): undefined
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
