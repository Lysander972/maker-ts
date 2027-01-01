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
    Seek(seekTime: number): LuaMultiReturn<[undefined]>
    Play(sound: Sound): LuaMultiReturn<[undefined]>
    Play(sound: Sound, frequency: number): LuaMultiReturn<[undefined]>
    Play(sound: Sound, frequency: number, gain: number): LuaMultiReturn<[undefined]>
    Play(
      sound: Sound,
      frequency: number,
      gain: number,
      panning: number,
    ): LuaMultiReturn<[undefined]>
    PlayInSync(sound: Sound, reference: SoundSource): LuaMultiReturn<[undefined]>
    Stop(): LuaMultiReturn<[undefined]>
    StopImmediate(): LuaMultiReturn<[undefined]>
    SetDeclickEnabled(enable: boolean): LuaMultiReturn<[undefined]>
    GetDeclickEnabled(): boolean
    SetSoundType(type: string): LuaMultiReturn<[undefined]>
    SetFrequency(frequency: number): LuaMultiReturn<[undefined]>
    SetGain(gain: number): LuaMultiReturn<[undefined]>
    SetAttenuation(attenuation: number): LuaMultiReturn<[undefined]>
    SetPanning(panning: number): LuaMultiReturn<[undefined]>
    SetAutoRemoveMode(mode: AutoRemoveMode): LuaMultiReturn<[undefined]>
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
