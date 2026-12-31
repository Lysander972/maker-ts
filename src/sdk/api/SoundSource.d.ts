/** @noSelf */
declare module 'maker/internal' {
  interface SoundSource extends Omit<
    Component,
    | 'sound'
    | 'soundType'
    | 'timePosition'
    | 'frequency'
    | 'gain'
    | 'attenuation'
    | 'panning'
    | 'autoRemoveMode'
    | 'playing'
    | 'fadingIn'
    | 'fadingOut'
    | 'declickEnabled'
    | 'Seek'
    | 'Play'
    | 'Play'
    | 'Play'
    | 'Play'
    | 'PlayInSync'
    | 'Stop'
    | 'StopImmediate'
    | 'SetDeclickEnabled'
    | 'GetDeclickEnabled'
    | 'SetSoundType'
    | 'SetFrequency'
    | 'SetGain'
    | 'SetAttenuation'
    | 'SetPanning'
    | 'SetAutoRemoveMode'
    | 'GetSound'
    | 'GetSoundType'
    | 'GetTimePosition'
    | 'GetFrequency'
    | 'GetGain'
    | 'GetAttenuation'
    | 'GetPanning'
    | 'GetAutoRemoveMode'
    | 'IsPlaying'
    | 'IsFadingIn'
    | 'IsFadingOut'
  > {
    sound: Sound
    soundType: string
    timePosition: number
    frequency: number
    gain: number
    attenuation: number
    panning: number
    autoRemoveMode: AutoRemoveMode
    playing: boolean
    fadingIn: boolean
    fadingOut: boolean
    declickEnabled: boolean
    Seek(seekTime: number): undefined
    Play(sound: Sound): undefined
    Play(sound: Sound, frequency: number): undefined
    Play(sound: Sound, frequency: number, gain: number): undefined
    Play(sound: Sound, frequency: number, gain: number, panning: number): undefined
    PlayInSync(sound: Sound, reference: SoundSource): undefined
    Stop(): undefined
    StopImmediate(): undefined
    SetDeclickEnabled(enable: boolean): undefined
    GetDeclickEnabled(): boolean
    SetSoundType(type: string): undefined
    SetFrequency(frequency: number): undefined
    SetGain(gain: number): undefined
    SetAttenuation(attenuation: number): undefined
    SetPanning(panning: number): undefined
    SetAutoRemoveMode(mode: AutoRemoveMode): undefined
    GetSound(): Sound
    GetSoundType(): string
    GetTimePosition(): number
    GetFrequency(): number
    GetGain(): number
    GetAttenuation(): number
    GetPanning(): number
    GetAutoRemoveMode(): AutoRemoveMode
    IsPlaying(): boolean
    IsFadingIn(): boolean
    IsFadingOut(): boolean
  }
  const SoundSource: {}
}
