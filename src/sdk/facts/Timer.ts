import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Core/Timer
// ---@class Time : Object
// ---@field frameNumber integer
// ---@field timeStep number
// ---@field timerPeriod integer
// ---@field elapsedTime number
// ---@return integer
// ---@return number
// ---@return integer
// ---@return number
// ---@return number
// ---@return integer
// ---@return integer
// ---@return integer
// ---@return string
// ---@param mSec integer
// ---@return nil
// -- Global functions
// ---@return Time
// -- Global variables
// ---@type Time
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Timer.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'Time',
      documentation: '',
      invocation: 'global',
      declaration: 'Time : Object',
      annotations: [],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 6,
      kind: 'field',
      owner: 'Time',
      name: 'frameNumber',
      documentation: '',
      invocation: 'instance',
      declaration: 'frameNumber integer',
      annotations: [],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 7,
      kind: 'field',
      owner: 'Time',
      name: 'timeStep',
      documentation: '',
      invocation: 'instance',
      declaration: 'timeStep number',
      annotations: [],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 8,
      kind: 'field',
      owner: 'Time',
      name: 'timerPeriod',
      documentation: '',
      invocation: 'instance',
      declaration: 'timerPeriod integer',
      annotations: [],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 9,
      kind: 'field',
      owner: 'Time',
      name: 'elapsedTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'elapsedTime number',
      annotations: [],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'Time',
      documentation: '',
      invocation: 'global',
      declaration: 'Time = {}',
      annotations: [],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 13,
      kind: 'function',
      owner: 'Time',
      name: 'GetFrameNumber',
      documentation: '',
      invocation: 'instance',
      declaration: 'Time:GetFrameNumber() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 16,
      kind: 'function',
      owner: 'Time',
      name: 'GetTimeStep',
      documentation: '',
      invocation: 'instance',
      declaration: 'Time:GetTimeStep() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 19,
      kind: 'function',
      owner: 'Time',
      name: 'GetTimerPeriod',
      documentation: '',
      invocation: 'instance',
      declaration: 'Time:GetTimerPeriod() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 22,
      kind: 'function',
      owner: 'Time',
      name: 'GetElapsedTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'Time:GetElapsedTime() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 25,
      kind: 'function',
      owner: 'Time',
      name: 'GetFramesPerSecond',
      documentation: '',
      invocation: 'instance',
      declaration: 'Time:GetFramesPerSecond() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 28,
      kind: 'function',
      owner: 'Time',
      name: 'GetSystemTime',
      documentation: '',
      invocation: 'class',
      declaration: 'Time.GetSystemTime(self) end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 31,
      kind: 'function',
      owner: 'Time',
      name: 'GetTimeSinceEpoch',
      documentation: '',
      invocation: 'class',
      declaration: 'Time.GetTimeSinceEpoch(self) end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 34,
      kind: 'function',
      owner: 'Time',
      name: 'GetTimeSinceEpochMs',
      documentation: '',
      invocation: 'class',
      declaration: 'Time.GetTimeSinceEpochMs(self) end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 37,
      kind: 'function',
      owner: 'Time',
      name: 'GetTimeStamp',
      documentation: '',
      invocation: 'class',
      declaration: 'Time.GetTimeStamp(self) end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 41,
      kind: 'function',
      owner: 'Time',
      name: 'Sleep',
      documentation: '',
      invocation: 'class',
      declaration: 'Time.Sleep(self, mSec) end',
      annotations: ['@param mSec integer', '@return nil'],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 46,
      kind: 'function',
      owner: '',
      name: 'GetTime',
      documentation: '',
      invocation: 'global',
      declaration: 'GetTime() end',
      annotations: ['@return Time'],
    },
    {
      source: '.emmylua/Timer.d.lua',
      line: 50,
      kind: 'value',
      owner: '',
      name: 'time',
      documentation: '',
      invocation: 'global',
      declaration: 'time = nil',
      annotations: ['@type Time'],
    },
  ]
}
