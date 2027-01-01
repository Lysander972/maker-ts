/** @noSelf */
declare module 'maker/internal' {
  interface Audio extends Omit<
    Object,
    | 'sampleSize'
    | 'mixRate'
    | 'interpolation'
    | 'stereo'
    | 'playing'
    | 'initialized'
    | 'listener'
    | 'SetMode'
    | 'Play'
    | 'Stop'
    | 'SetMasterGain'
    | 'PauseSoundType'
    | 'ResumeSoundType'
    | 'ResumeAll'
    | 'SetListener'
    | 'StopSound'
    | 'SetBusOutput'
    | 'GetBusOutput'
    | 'AddBusEffect'
    | 'RemoveBusEffect'
    | 'ClearBusEffects'
    | 'GetNumBusEffects'
    | 'GetBusEffect'
    | 'SetBusSend'
    | 'GetBusSend'
    | 'GetSampleSize'
    | 'GetMixRate'
    | 'GetInterpolation'
    | 'IsStereo'
    | 'IsPlaying'
    | 'IsInitialized'
    | 'HasMasterGain'
    | 'GetMasterGain'
    | 'IsSoundTypePaused'
    | 'GetListener'
    | 'GetSoundSources'
  > {
    sampleSize: number
    mixRate: number
    interpolation: boolean
    stereo: boolean
    playing: boolean
    initialized: boolean
    listener: SoundListener
    SetMode(
      bufferLengthMSec: number,
      mixRate: number,
      stereo: boolean,
      interpolation?: boolean,
    ): boolean
    Play(): boolean
    Stop(): LuaMultiReturn<[undefined]>
    SetMasterGain(type: string, gain: number): LuaMultiReturn<[undefined]>
    PauseSoundType(type: string): LuaMultiReturn<[undefined]>
    ResumeSoundType(type: string): LuaMultiReturn<[undefined]>
    ResumeAll(): LuaMultiReturn<[undefined]>
    SetListener(listener: SoundListener): LuaMultiReturn<[undefined]>
    StopSound(sound: Sound): LuaMultiReturn<[undefined]>
    SetBusOutput(bus: string, target: string): boolean
    GetBusOutput(bus: string): string
    AddBusEffect(bus: string, effect: AudioEffect): boolean
    RemoveBusEffect(bus: string, effect: AudioEffect): boolean
    ClearBusEffects(bus: string): LuaMultiReturn<[undefined]>
    GetNumBusEffects(bus: string): number
    GetBusEffect(bus: string, index: number): AudioEffect | undefined
    SetBusSend(bus: string, target: string, gain: number): boolean
    GetBusSend(bus: string, target: string): number
    GetSampleSize(): number
    GetMixRate(): number
    GetInterpolation(): boolean
    IsStereo(): boolean
    IsPlaying(): boolean
    IsInitialized(): boolean
    HasMasterGain(type: string): boolean
    GetMasterGain(type: string): number
    IsSoundTypePaused(type: string): boolean
    GetListener(): SoundListener
    GetSoundSources(): ReadonlyArray<SoundSource>
  }
  const Audio: {}
  function GetAudio(): Audio
  const SOUND_MASTER: string
  const SOUND_EFFECT: string
  const SOUND_AMBIENT: string
  const SOUND_VOICE: string
  const SOUND_MUSIC: string
  const audio: Audio
}
