/** @noSelf */
declare module 'maker/internal' {
  /** CascadePoolMethod enum values */
  type CascadePoolMethod = number
  /** 不使用对象池（默认）。 */
  const CASCADE_POOL_NONE: CascadePoolMethod
  /** 从对象池取用，播放完成后自动归还。 */
  const CASCADE_POOL_AUTO_RELEASE: CascadePoolMethod
  /** 从对象池取用，由调用方 ReleaseToPool 归还。 */
  const CASCADE_POOL_MANUAL_RELEASE: CascadePoolMethod
}
