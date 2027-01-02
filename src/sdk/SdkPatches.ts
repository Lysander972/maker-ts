import { Option } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

export interface DeclarationPatch {
  readonly file: string
  readonly line: number
  readonly before: string
  readonly after: string
}

/**
 * 同一行只允许一项替换，保留返回值检查使用的原始行号。
 * @need implementation: impl-sdk-patches
 */
export class SdkPatches {
  private constructor() {}
  public static readonly output: string = resolve('_build/sdk/.emmylua')
  public static readonly registry: readonly DeclarationPatch[] = [
    // Web Runtime 的类表方法需要显式 self，点号无参调用和实例接收者均报错。
    {
      file: 'Graphics.d.lua',
      line: 311,
      before: 'function Graphics:GetAlphaFormat() end',
      after: 'function Graphics.GetAlphaFormat(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 314,
      before: 'function Graphics:GetLuminanceFormat() end',
      after: 'function Graphics.GetLuminanceFormat(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 317,
      before: 'function Graphics:GetLuminanceAlphaFormat() end',
      after: 'function Graphics.GetLuminanceAlphaFormat(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 320,
      before: 'function Graphics:GetRGBFormat() end',
      after: 'function Graphics.GetRGBFormat(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 323,
      before: 'function Graphics:GetRGBAFormat() end',
      after: 'function Graphics.GetRGBAFormat(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 326,
      before: 'function Graphics:GetRGBA16Format() end',
      after: 'function Graphics.GetRGBA16Format(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 329,
      before: 'function Graphics:GetRGBAFloat16Format() end',
      after: 'function Graphics.GetRGBAFloat16Format(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 332,
      before: 'function Graphics:GetRGBAFloat32Format() end',
      after: 'function Graphics.GetRGBAFloat32Format(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 335,
      before: 'function Graphics:GetRG16Format() end',
      after: 'function Graphics.GetRG16Format(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 338,
      before: 'function Graphics:GetRGFloat16Format() end',
      after: 'function Graphics.GetRGFloat16Format(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 341,
      before: 'function Graphics:GetRGFloat32Format() end',
      after: 'function Graphics.GetRGFloat32Format(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 344,
      before: 'function Graphics:GetFloat16Format() end',
      after: 'function Graphics.GetFloat16Format(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 347,
      before: 'function Graphics:GetFloat32Format() end',
      after: 'function Graphics.GetFloat32Format(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 350,
      before: 'function Graphics:GetLinearDepthFormat() end',
      after: 'function Graphics.GetLinearDepthFormat(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 353,
      before: 'function Graphics:GetDepthStencilFormat() end',
      after: 'function Graphics.GetDepthStencilFormat(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 356,
      before: 'function Graphics:GetReadableDepthFormat() end',
      after: 'function Graphics.GetReadableDepthFormat(self) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 360,
      before: 'function Graphics:GetFormat(formatName) end',
      after: 'function Graphics.GetFormat(self, formatName) end',
    },
    {
      file: 'Graphics.d.lua',
      line: 363,
      before: 'function Graphics:GetMaxBones() end',
      after: 'function Graphics.GetMaxBones(self) end',
    },
    {
      file: 'Timer.d.lua',
      line: 34,
      before: 'function Time:GetTimeSinceEpochMs() end',
      after: 'function Time.GetTimeSinceEpochMs(self) end',
    },
    // Web 缺少平台宿主，音源未分配资源时返回 nil。
    { file: 'Achievement.d.lua', line: 85, before: '---@type SDK', after: '---@type SDK?' },
    {
      file: 'SoundSource.d.lua',
      line: 7,
      before: '---@field sound Sound Resource currently assigned to the source.',
      after: '---@field sound Sound? Resource currently assigned to the source.',
    },
    {
      file: 'SoundSource.d.lua',
      line: 113,
      before: '---@return Sound',
      after: '---@return Sound?',
    },
    // 工厂返回原型，挂载以后才有 node 和 instance。
    {
      file: 'LuaScriptObject.manual.d.lua',
      line: 137,
      before: '---@return LuaScriptObject # A new script object class',
      after: '---@return {GetNode: function} # A new script object class',
    },
    {
      file: 'LuaScriptObject.manual.d.lua',
      line: 9,
      before: '---@class LuaScriptObject',
      after: '---@class LuaScriptObject : table',
    },
    // tolua.type 在根、子项和空常量上保留 const 限定。
    {
      file: 'JSONFile.d.lua',
      line: 20,
      before: '---@return JSONValue',
      after: '---@return JSONValue # const',
    },
    {
      file: 'JSONValue.d.lua',
      line: 208,
      before: '---@return JSONValue',
      after: '---@return JSONValue # const',
    },
    {
      file: 'JSONValue.d.lua',
      line: 49,
      before: '---@field EMPTY JSONValue',
      after: '---@field EMPTY JSONValue # const',
    },
    {
      file: 'JSONValue.d.lua',
      line: 47,
      before: '---@overload fun(value: JSONValue): JSONValue',
      after: '---@overload fun(value: JSONValue): JSONValue # const value',
    },
    {
      file: 'JSONValue.d.lua',
      line: 69,
      before: '---@overload fun(self: JSONValue, value: JSONValue): JSONValue',
      after: '---@overload fun(self: JSONValue, value: JSONValue): JSONValue # const value',
    },
    {
      file: 'JSONValue.d.lua',
      line: 41,
      before: '---@class JSONValue',
      after:
        '---@class JSONValue # const members EMPTY,emptyArray,emptyObject,null,valueType,numberType,valueTypeName,numberTypeName,GetValueType,GetNumberType,GetValueTypeName,GetNumberTypeName,IsNull,IsBool,IsNumber,IsString,IsArray,IsObject,GetBool,GetInt,GetUInt,GetFloat,GetDouble,GetString,GetArray,GetObject,GetVariant,GetVariantMap,Size,Get,Contains',
    },
    {
      file: 'FileSystem.d.lua',
      line: 67,
      before: '---@return string',
      after: '---@return string # Web Runtime: not allowed',
    },
    {
      file: 'FileSystem.d.lua',
      line: 99,
      before: '---@return string',
      after: '---@return string # Web Runtime: not allowed',
    },
    {
      file: 'FileSystem.d.lua',
      line: 102,
      before: '---@return string',
      after: '---@return string # Web Runtime: not allowed',
    },
    {
      file: 'FileSystem.d.lua',
      line: 110,
      before: '---@return string',
      after: '---@return string # Web Runtime: not allowed',
    },
    {
      file: 'HttpManager.d.lua',
      line: 17,
      before: '---@return integer',
      after: '---@return integer # Web Runtime: not allowed',
    },
    {
      file: 'Timer.d.lua',
      line: 28,
      before: 'function Time:GetSystemTime() end',
      after: 'function Time.GetSystemTime(self) end',
    },
    {
      file: 'Timer.d.lua',
      line: 31,
      before: 'function Time:GetTimeSinceEpoch() end',
      after: 'function Time.GetTimeSinceEpoch(self) end',
    },
    {
      file: 'Timer.d.lua',
      line: 37,
      before: 'function Time:GetTimeStamp() end',
      after: 'function Time.GetTimeStamp(self) end',
    },
    {
      file: 'Timer.d.lua',
      line: 41,
      before: 'function Time:Sleep(mSec) end',
      after: 'function Time.Sleep(self, mSec) end',
    },
  ]
  public static write(sources: ReadonlyMap<string, string>): void {
    mkdirSync(SdkPatches.output, { recursive: true })
    for (const [file, text] of sources) writeFileSync(join(SdkPatches.output, file), text)
    assert.deepEqual(
      readdirSync(SdkPatches.output).sort(),
      Array.from(sources.keys()),
      SdkPatches.output,
    )
    for (const [file, source] of sources)
      assert.equal(readFileSync(join(SdkPatches.output, file), 'utf8'), source, file)
  }
  public static apply(
    files: ReadonlyMap<string, string>,
    patches: readonly DeclarationPatch[],
  ): ReadonlyMap<string, string> {
    const result: Map<string, string> = new Map(files)
    for (const [file, changes] of Map.groupBy(
      patches,
      (item: DeclarationPatch): string => item.file,
    )) {
      const source: Option<string> = Option.fromUndefined(files.get(file))
      assert.ok(source.isSome(), 'SDK 补丁缺少原文 ' + file)
      const lines: string[] = source.get().split('\n')
      const used: Set<number> = new Set()
      for (const change of changes) {
        const location: string = file + ':' + String(change.line)
        assert.ok(!used.has(change.line), location + ' 重复补丁')
        used.add(change.line)
        const original: Option<string> = Option.fromUndefined(lines[change.line - 1])
        assert.ok(original.isSome(), location + ' 补丁原文失配')
        assert.equal(original.get(), change.before, location + ' 补丁原文失配')
        assert.notEqual(change.before, change.after, location + ' 空补丁')
        assert.ok(
          !change.after.includes('\n') && !change.after.includes('\r'),
          location + ' 必须保留行号',
        )
        lines[change.line - 1] = change.after
      }
      result.set(file, lines.join('\n'))
    }
    return result
  }
}
