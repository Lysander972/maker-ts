/** @noSelf */
declare module 'maker/internal' {
  type TransportProtocol = number
  const TRANSPORT_SLIKENET: TransportProtocol
  const TRANSPORT_WEBSOCKET: TransportProtocol
  const TRANSPORT_KCP: TransportProtocol
  function TransportIsSupported(protocol: TransportProtocol): boolean
}
