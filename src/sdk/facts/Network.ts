import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Network/Network
// ---@class Network
// ---@field updateFps integer
// ---@field simulatedLatency integer
// ---@field simulatedPacketLoss number
// ---@field clientConnectionTimeout integer
// ---@field serverConnectionTimeout integer
// ---@field pausedTimeout integer
// ---@field replicateRemovalOnDetach boolean
// ---@field serverConnection Connection
// ---@field serverRunning boolean
// ---@field packageCacheDir string
// ---@param address string
// ---@param port integer -- unsigned short
// ---@param scene? Scene
// ---@param identity? VariantMap
// ---@return boolean
// ---@param address string
// ---@param port integer -- unsigned short
// ---@param scene Scene
// ---@param protocol TransportProtocol
// ---@param identity? VariantMap
// ---@return boolean
// ---@param waitMSec? integer
// ---@return nil
// ---@param port integer -- unsigned short
// ---@return boolean
// ---@param port integer -- unsigned short
// ---@param protocol TransportProtocol
// ---@return boolean
// ---@param port integer -- unsigned short
// ---@param protocol TransportProtocol
// ---@return boolean
// ---@param protocol TransportProtocol
// ---@return boolean
// ---@return nil
// ---@return TransportProtocol
// ---@return integer[]
// ---@param protocol TransportProtocol
// ---@return boolean
// ---@param protocol TransportProtocol
// ---@return nil
// ---@param msgID integer
// ---@param reliable boolean
// ---@param inOrder boolean
// ---@param msg VectorBuffer
// ---@param contentID? integer
// ---@return nil
// ---@param eventType StringHash|string
// ---@param inOrder boolean
// ---@param eventData? VariantMap
// ---@return nil
// ---@param eventType string
// ---@param inOrder boolean
// ---@param eventData? VariantMap
// ---@return nil
// ---@param scene Scene
// ---@param eventType StringHash|string
// ---@param inOrder boolean
// ---@param eventData? VariantMap
// ---@return nil
// ---@param scene Scene
// ---@param eventType string
// ---@param inOrder boolean
// ---@param eventData? VariantMap
// ---@return nil
// ---@param node Node
// ---@param eventType StringHash|string
// ---@param inOrder boolean
// ---@param eventData? VariantMap
// ---@return nil
// ---@param node Node
// ---@param eventType string
// ---@param inOrder boolean
// ---@param eventData? VariantMap
// ---@return nil
// ---@param fps integer
// ---@return nil
// ---@param ms integer
// ---@return nil
// ---@param loss number
// ---@return nil
// ---@param timeoutMs integer
// ---@return nil
// ---@return integer
// ---@param timeoutMs integer
// ---@return nil
// ---@return integer
// ---@param timeoutMs integer
// ---@return nil
// ---@return integer
// --- Replicate node/component removal as soon as the object leaves the scene, even if Lua still references it.
// --- Default false (legacy: removal is sent only after the object is destroyed). Enable on both server and client.
// ---@param enable boolean
// ---@return nil
// --- Return whether node/component removal is replicated as soon as the object leaves the scene.
// ---@return boolean
// ---@param eventType StringHash|string
// ---@return nil
// ---@param eventType string
// ---@return nil
// ---@param eventType StringHash|string
// ---@return nil
// ---@param eventType string
// ---@return nil
// ---@return nil
// ---@param path string
// ---@return nil
// ---@param scene Scene
// ---@param package PackageFile
// ---@return nil
// ---@param url string
// ---@param verb? string
// ---@param headers? string[]
// ---@return HttpRequest
// ---@return integer
// ---@return integer
// ---@return number
// ---@return Connection
// ---@return boolean
// ---@return string
// ---@return boolean
// ---@param eventType StringHash|string
// ---@return boolean
// ---@return string
// ---@return Connection[]
// ---@param password string
// ---@return nil
// ---@return nil
// ---@return string
// ---@param port integer
// ---@return nil
// ---@param data VariantMap
// ---@return nil
// ---@param address string
// ---@param port integer -- unsigned short
// ---@return nil
// ---@param guid string
// ---@param scene? Scene
// ---@param identity? VariantMap
// ---@return nil
// -- Global functions
// ---@return Network
// -- Global variables
// ---@type boolean
// ---@type Network
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Network.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Network',
      documentation: '',
      invocation: 'global',
      declaration: 'Network',
      annotations: [],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Network',
      name: 'updateFps',
      documentation: '',
      invocation: 'instance',
      declaration: 'updateFps integer',
      annotations: [],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Network',
      name: 'simulatedLatency',
      documentation: '',
      invocation: 'instance',
      declaration: 'simulatedLatency integer',
      annotations: [],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Network',
      name: 'simulatedPacketLoss',
      documentation: '',
      invocation: 'instance',
      declaration: 'simulatedPacketLoss number',
      annotations: [],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Network',
      name: 'clientConnectionTimeout',
      documentation: '',
      invocation: 'instance',
      declaration: 'clientConnectionTimeout integer',
      annotations: [],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 10,
      kind: 'field',
      owner: 'Network',
      name: 'serverConnectionTimeout',
      documentation: '',
      invocation: 'instance',
      declaration: 'serverConnectionTimeout integer',
      annotations: [],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 11,
      kind: 'field',
      owner: 'Network',
      name: 'pausedTimeout',
      documentation: '',
      invocation: 'instance',
      declaration: 'pausedTimeout integer',
      annotations: [],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 12,
      kind: 'field',
      owner: 'Network',
      name: 'replicateRemovalOnDetach',
      documentation: '',
      invocation: 'instance',
      declaration: 'replicateRemovalOnDetach boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 13,
      kind: 'field',
      owner: 'Network',
      name: 'serverConnection',
      documentation: '',
      invocation: 'instance',
      declaration: 'serverConnection Connection',
      annotations: [],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 14,
      kind: 'field',
      owner: 'Network',
      name: 'serverRunning',
      documentation: '',
      invocation: 'instance',
      declaration: 'serverRunning boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 15,
      kind: 'field',
      owner: 'Network',
      name: 'packageCacheDir',
      documentation: '',
      invocation: 'instance',
      declaration: 'packageCacheDir string',
      annotations: [],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 16,
      kind: 'value',
      owner: '',
      name: 'Network',
      documentation: '',
      invocation: 'global',
      declaration: 'Network = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 23,
      kind: 'function',
      owner: 'Network',
      name: 'Connect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:Connect(address, port, scene, identity) end',
      annotations: [
        '@param address string',
        '@param port integer -- unsigned short',
        '@param scene? Scene',
        '@param identity? VariantMap',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 31,
      kind: 'function',
      owner: 'Network',
      name: 'ConnectWithTransport',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:ConnectWithTransport(address, port, scene, protocol, identity) end',
      annotations: [
        '@param address string',
        '@param port integer -- unsigned short',
        '@param scene Scene',
        '@param protocol TransportProtocol',
        '@param identity? VariantMap',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 35,
      kind: 'function',
      owner: 'Network',
      name: 'Disconnect',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:Disconnect(waitMSec) end',
      annotations: ['@param waitMSec? integer', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 39,
      kind: 'function',
      owner: 'Network',
      name: 'StartServer',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:StartServer(port) end',
      annotations: ['@param port integer -- unsigned short', '@return boolean'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 44,
      kind: 'function',
      owner: 'Network',
      name: 'StartServerWithTransport',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:StartServerWithTransport(port, protocol) end',
      annotations: [
        '@param port integer -- unsigned short',
        '@param protocol TransportProtocol',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 49,
      kind: 'function',
      owner: 'Network',
      name: 'AddServerTransport',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:AddServerTransport(port, protocol) end',
      annotations: [
        '@param port integer -- unsigned short',
        '@param protocol TransportProtocol',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 53,
      kind: 'function',
      owner: 'Network',
      name: 'StopServerTransport',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:StopServerTransport(protocol) end',
      annotations: ['@param protocol TransportProtocol', '@return boolean'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 56,
      kind: 'function',
      owner: 'Network',
      name: 'StopServer',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:StopServer() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 59,
      kind: 'function',
      owner: 'Network',
      name: 'GetTransportProtocol',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:GetTransportProtocol() end',
      annotations: ['@return TransportProtocol'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 62,
      kind: 'function',
      owner: 'Network',
      name: 'GetServerTransportProtocols',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:GetServerTransportProtocols() end',
      annotations: ['@return integer[]'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 66,
      kind: 'function',
      owner: 'Network',
      name: 'IsServerTransportRunning',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:IsServerTransportRunning(protocol) end',
      annotations: ['@param protocol TransportProtocol', '@return boolean'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 70,
      kind: 'function',
      owner: 'Network',
      name: 'SetPreferredTransport',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:SetPreferredTransport(protocol) end',
      annotations: ['@param protocol TransportProtocol', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 78,
      kind: 'function',
      owner: 'Network',
      name: 'BroadcastMessage',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:BroadcastMessage(msgID, reliable, inOrder, msg, contentID) end',
      annotations: [
        '@param msgID integer',
        '@param reliable boolean',
        '@param inOrder boolean',
        '@param msg VectorBuffer',
        '@param contentID? integer',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 84,
      kind: 'function',
      owner: 'Network',
      name: 'BroadcastRemoteEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:BroadcastRemoteEvent(eventType, inOrder, eventData) end',
      annotations: [
        '@param eventType StringHash|string',
        '@param inOrder boolean',
        '@param eventData? VariantMap',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 90,
      kind: 'function',
      owner: 'Network',
      name: 'BroadcastRemoteEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:BroadcastRemoteEvent(eventType, inOrder, eventData) end',
      annotations: [
        '@param eventType string',
        '@param inOrder boolean',
        '@param eventData? VariantMap',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 97,
      kind: 'function',
      owner: 'Network',
      name: 'BroadcastRemoteEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:BroadcastRemoteEvent(scene, eventType, inOrder, eventData) end',
      annotations: [
        '@param scene Scene',
        '@param eventType StringHash|string',
        '@param inOrder boolean',
        '@param eventData? VariantMap',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 104,
      kind: 'function',
      owner: 'Network',
      name: 'BroadcastRemoteEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:BroadcastRemoteEvent(scene, eventType, inOrder, eventData) end',
      annotations: [
        '@param scene Scene',
        '@param eventType string',
        '@param inOrder boolean',
        '@param eventData? VariantMap',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 111,
      kind: 'function',
      owner: 'Network',
      name: 'BroadcastRemoteEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:BroadcastRemoteEvent(node, eventType, inOrder, eventData) end',
      annotations: [
        '@param node Node',
        '@param eventType StringHash|string',
        '@param inOrder boolean',
        '@param eventData? VariantMap',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 118,
      kind: 'function',
      owner: 'Network',
      name: 'BroadcastRemoteEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:BroadcastRemoteEvent(node, eventType, inOrder, eventData) end',
      annotations: [
        '@param node Node',
        '@param eventType string',
        '@param inOrder boolean',
        '@param eventData? VariantMap',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 122,
      kind: 'function',
      owner: 'Network',
      name: 'SetUpdateFps',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:SetUpdateFps(fps) end',
      annotations: ['@param fps integer', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 126,
      kind: 'function',
      owner: 'Network',
      name: 'SetSimulatedLatency',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:SetSimulatedLatency(ms) end',
      annotations: ['@param ms integer', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 130,
      kind: 'function',
      owner: 'Network',
      name: 'SetSimulatedPacketLoss',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:SetSimulatedPacketLoss(loss) end',
      annotations: ['@param loss number', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 134,
      kind: 'function',
      owner: 'Network',
      name: 'SetClientConnectionTimeout',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:SetClientConnectionTimeout(timeoutMs) end',
      annotations: ['@param timeoutMs integer', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 137,
      kind: 'function',
      owner: 'Network',
      name: 'GetClientConnectionTimeout',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:GetClientConnectionTimeout() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 141,
      kind: 'function',
      owner: 'Network',
      name: 'SetServerConnectionTimeout',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:SetServerConnectionTimeout(timeoutMs) end',
      annotations: ['@param timeoutMs integer', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 144,
      kind: 'function',
      owner: 'Network',
      name: 'GetServerConnectionTimeout',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:GetServerConnectionTimeout() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 148,
      kind: 'function',
      owner: 'Network',
      name: 'SetPausedTimeout',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:SetPausedTimeout(timeoutMs) end',
      annotations: ['@param timeoutMs integer', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 151,
      kind: 'function',
      owner: 'Network',
      name: 'GetPausedTimeout',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:GetPausedTimeout() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 157,
      kind: 'function',
      owner: 'Network',
      name: 'SetReplicateRemovalOnDetach',
      documentation:
        'Replicate node/component removal as soon as the object leaves the scene, even if Lua still references it.\nDefault false (legacy: removal is sent only after the object is destroyed). Enable on both server and client.',
      invocation: 'instance',
      declaration: 'Network:SetReplicateRemovalOnDetach(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 161,
      kind: 'function',
      owner: 'Network',
      name: 'GetReplicateRemovalOnDetach',
      documentation:
        'Return whether node/component removal is replicated as soon as the object leaves the scene.',
      invocation: 'instance',
      declaration: 'Network:GetReplicateRemovalOnDetach() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 165,
      kind: 'function',
      owner: 'Network',
      name: 'RegisterRemoteEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:RegisterRemoteEvent(eventType) end',
      annotations: ['@param eventType StringHash|string', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 169,
      kind: 'function',
      owner: 'Network',
      name: 'RegisterRemoteEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:RegisterRemoteEvent(eventType) end',
      annotations: ['@param eventType string', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 173,
      kind: 'function',
      owner: 'Network',
      name: 'UnregisterRemoteEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:UnregisterRemoteEvent(eventType) end',
      annotations: ['@param eventType StringHash|string', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 177,
      kind: 'function',
      owner: 'Network',
      name: 'UnregisterRemoteEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:UnregisterRemoteEvent(eventType) end',
      annotations: ['@param eventType string', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 180,
      kind: 'function',
      owner: 'Network',
      name: 'UnregisterAllRemoteEvents',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:UnregisterAllRemoteEvents() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 184,
      kind: 'function',
      owner: 'Network',
      name: 'SetPackageCacheDir',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:SetPackageCacheDir(path) end',
      annotations: ['@param path string', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 189,
      kind: 'function',
      owner: 'Network',
      name: 'SendPackageToClients',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:SendPackageToClients(scene, package) end',
      annotations: ['@param scene Scene', '@param package PackageFile', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 195,
      kind: 'function',
      owner: 'Network',
      name: 'MakeHttpRequest',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:MakeHttpRequest(url, verb, headers) end',
      annotations: [
        '@param url string',
        '@param verb? string',
        '@param headers? string[]',
        '@return HttpRequest',
      ],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 198,
      kind: 'function',
      owner: 'Network',
      name: 'GetUpdateFps',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:GetUpdateFps() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 201,
      kind: 'function',
      owner: 'Network',
      name: 'GetSimulatedLatency',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:GetSimulatedLatency() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 204,
      kind: 'function',
      owner: 'Network',
      name: 'GetSimulatedPacketLoss',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:GetSimulatedPacketLoss() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 207,
      kind: 'function',
      owner: 'Network',
      name: 'GetServerConnection',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:GetServerConnection() end',
      annotations: ['@return Connection'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 210,
      kind: 'function',
      owner: 'Network',
      name: 'IsReconnectSession',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:IsReconnectSession() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 213,
      kind: 'function',
      owner: 'Network',
      name: 'GetSessionId',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:GetSessionId() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 216,
      kind: 'function',
      owner: 'Network',
      name: 'IsServerRunning',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:IsServerRunning() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 220,
      kind: 'function',
      owner: 'Network',
      name: 'CheckRemoteEvent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:CheckRemoteEvent(eventType) end',
      annotations: ['@param eventType StringHash|string', '@return boolean'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 223,
      kind: 'function',
      owner: 'Network',
      name: 'GetPackageCacheDir',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:GetPackageCacheDir() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 226,
      kind: 'function',
      owner: 'Network',
      name: 'GetClientConnections',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:GetClientConnections() end',
      annotations: ['@return Connection[]'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 230,
      kind: 'function',
      owner: 'Network',
      name: 'SetPassword',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:SetPassword(password) end',
      annotations: ['@param password string', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 233,
      kind: 'function',
      owner: 'Network',
      name: 'StartNATClient',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:StartNATClient() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 236,
      kind: 'function',
      owner: 'Network',
      name: 'GetGUID',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:GetGUID() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 240,
      kind: 'function',
      owner: 'Network',
      name: 'DiscoverHosts',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:DiscoverHosts(port) end',
      annotations: ['@param port integer', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 244,
      kind: 'function',
      owner: 'Network',
      name: 'SetDiscoveryBeacon',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:SetDiscoveryBeacon(data) end',
      annotations: ['@param data VariantMap', '@return nil'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 249,
      kind: 'function',
      owner: 'Network',
      name: 'SetNATServerInfo',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:SetNATServerInfo(address, port) end',
      annotations: [
        '@param address string',
        '@param port integer -- unsigned short',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 255,
      kind: 'function',
      owner: 'Network',
      name: 'AttemptNATPunchtrough',
      documentation: '',
      invocation: 'instance',
      declaration: 'Network:AttemptNATPunchtrough(guid, scene, identity) end',
      annotations: [
        '@param guid string',
        '@param scene? Scene',
        '@param identity? VariantMap',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 260,
      kind: 'function',
      owner: '',
      name: 'GetNetwork',
      documentation: '',
      invocation: 'global',
      declaration: 'GetNetwork() end',
      annotations: ['@return Network'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 264,
      kind: 'value',
      owner: '',
      name: 'NETWORK_AUTO_SEND_IDENTITY',
      documentation: '',
      invocation: 'global',
      declaration: 'NETWORK_AUTO_SEND_IDENTITY = nil',
      annotations: ['@type boolean'],
    },
    {
      source: '.emmylua/Network.d.lua',
      line: 266,
      kind: 'value',
      owner: '',
      name: 'network',
      documentation: '',
      invocation: 'global',
      declaration: 'network = nil',
      annotations: ['@type Network'],
    },
  ]
}
