import assert from 'node:assert/strict'
import type { DeclarationPatch } from '../src/sdk/SdkPatches.ts'
import type { ValidationReport } from '../src/application/maker/protocol.ts'
import { RuntimeReport } from '../src/application/RuntimeReport.ts'

export interface SdkPatchCase {
  readonly patch: DeclarationPatch
  readonly defect: string
  readonly corrected: string
  readonly engineErrors?: readonly string[]
}

export interface SdkPatchResult {
  readonly id: string
  readonly passed: boolean
  readonly stage: string
  readonly error: string
  readonly observation: string
}

/**
 * 用例独立保存原文与修正，补丁改变后必须重新核对复现输入。
 * @need implementation: impl-sdk-patch-evidence
 */
export class SdkPatchEvidence {
  private constructor() {}

  public static id(patch: DeclarationPatch): string {
    return patch.file + ':' + String(patch.line)
  }

  public static validate(
    patches: readonly DeclarationPatch[],
    cases: readonly SdkPatchCase[],
  ): void {
    const indexed = new Map(cases.map((item) => [SdkPatchEvidence.id(item.patch), item]))
    assert.equal(indexed.size, cases.length, '重复 SDK 补丁用例')
    const locations = new Set(patches.map(SdkPatchEvidence.id))
    assert.equal(locations.size, patches.length, '重复 SDK 补丁')
    for (const patch of patches) {
      const id = SdkPatchEvidence.id(patch)
      const sample = indexed.get(id)
      assert.ok(sample, id + ' 缺少真实引擎复现用例')
      assert.deepEqual(sample.patch, patch, id + ' 用例与补丁失配')
      assert.ok(sample.defect.trim(), id + ' 缺少缺陷复现断言')
      assert.ok(sample.corrected.trim(), id + ' 缺少修正验证断言')
    }
    for (const id of indexed.keys()) assert.ok(locations.has(id), id + ' 用例没有对应补丁')
  }

  public static verify(cases: readonly SdkPatchCase[], results: readonly SdkPatchResult[]): void {
    assert.deepEqual(
      results.map((result) => result.id).toSorted(),
      cases.map((item) => SdkPatchEvidence.id(item.patch)).toSorted(),
      'SDK 补丁复现结果缺失、重复或多余',
    )
    const failures = results.filter(
      (result) => result.passed !== true || result.stage !== 'corrected' || !result.observation,
    )
    assert.deepEqual(
      failures,
      [],
      'SDK 补丁缺陷或修正无法复现\n' + JSON.stringify(failures, null, 2),
    )
  }

  public static verifyReport(report: ValidationReport, cases: readonly SdkPatchCase[]): void {
    const expected = cases.flatMap((sample) =>
      sample.engineErrors === undefined ? [] : sample.engineErrors,
    )
    if (expected.length === 0) {
      assert.ok(RuntimeReport.assessReport(report, 5, true).passed, JSON.stringify(report))
      return
    }
    // 拒绝调用本身会写引擎错误，必须逐条精确匹配，额外或缺失的错误都失败。
    const errors = Object.entries(report.phases).flatMap(([phase, value]) =>
      value.errors.map((error) => ({
        phase,
        category: error.category,
        message: error.message.slice(error.message.indexOf('ERROR: ') + 7),
      })),
    )
    assert.deepEqual(
      errors,
      expected.map((message) => ({ phase: 'init', category: 'engine', message })),
    )
    assert.equal(report.result, 'FAIL')
    assert.ok(report.frames_completed >= 5)
    assert.deepEqual(report.summary, {
      lua_errors: 0,
      resource_errors: 0,
      engine_errors: expected.length,
      total_errors: expected.length,
    })
    assert.deepEqual(report.missing_resources, [])
    assert.deepEqual(report.missing_engine_resources, [])
    assert.equal(report.test_result, 'NOT_RUN')
    for (const [phase, value] of Object.entries(report.phases))
      assert.equal(value.result, phase === 'init' ? 'FAIL' : 'PASS', phase)
  }

  public static source(cases: readonly SdkPatchCase[]): string {
    return `local cjson = require('cjson')
local function bindingError(fn, method, receiver)
  local ok, message = pcall(fn)
  assert(not ok, '原声明已可执行，补丁缺陷无法复现')
  assert(type(message) == 'string' and message:find("error in function '" .. method .. "'", 1, true), tostring(message))
  assert(message:find("argument #1 is '" .. receiver .. "'", 1, true), message)
  return message
end
local function constValue(value)
  assert(tolua.type(value) == 'const JSONValue', tolua.type(value))
  return bindingError(function() value:SetInt(7) end, 'SetInt', 'const JSONValue')
end
local function jsonFile()
  local file = JSONFile()
  assert(file:FromString('{"n":3,"a":[1],"o":{},"b":true,"s":"text"}'))
  return file
end
function Start()
${cases
  .map(
    (sample) => `do
  local stage = 'defect'
  local observation = ''
  local ok, message = xpcall(function()
    ${sample.defect}
    assert(type(observation) == 'string' and #observation > 0, '缺少原声明缺陷的实测结果')
    stage = 'corrected'
    ${sample.corrected}
  end, debug.traceback)
  log:Write(LOG_INFO, 'SDK_PATCH_EVIDENCE ' .. cjson.encode({id=${JSON.stringify(SdkPatchEvidence.id(sample.patch))}, passed=ok, observation=observation, stage=stage, error=ok and '' or tostring(message)}))
end`,
  )
  .join('\n')}
end
`
  }

  public static readonly cases: readonly SdkPatchCase[] = [
    ...[
      [311, 'GetAlphaFormat'],
      [314, 'GetLuminanceFormat'],
      [317, 'GetLuminanceAlphaFormat'],
      [320, 'GetRGBFormat'],
      [323, 'GetRGBAFormat'],
      [326, 'GetRGBA16Format'],
      [329, 'GetRGBAFloat16Format'],
      [332, 'GetRGBAFloat32Format'],
      [335, 'GetRG16Format'],
      [338, 'GetRGFloat16Format'],
      [341, 'GetRGFloat32Format'],
      [344, 'GetFloat16Format'],
      [347, 'GetFloat32Format'],
      [350, 'GetLinearDepthFormat'],
      [353, 'GetDepthStencilFormat'],
      [356, 'GetReadableDepthFormat'],
      [360, 'GetFormat'],
      [363, 'GetMaxBones'],
    ].map(([line, method]): SdkPatchCase => {
      const parameter = method === 'GetFormat' ? 'formatName' : ''
      const argument = method === 'GetFormat' ? '"rgba"' : ''
      return {
        patch: {
          file: 'Graphics.d.lua',
          line: Number(line),
          before: `function Graphics:${method}(${parameter}) end`,
          after: `function Graphics.${method}(self${parameter ? ', ' + parameter : ''}) end`,
        },
        defect: `observation = bindingError(function() graphics:${method}(${argument}) end, '${method}', 'Graphics')`,
        corrected: `assert(type(Graphics.${method}(Graphics${argument ? ', ' + argument : ''})) == 'number')`,
      }
    }),
    ...[
      [28, 'GetSystemTime', 'number'],
      [31, 'GetTimeSinceEpoch', 'number'],
      [34, 'GetTimeSinceEpochMs', 'number'],
      [37, 'GetTimeStamp', 'string'],
      [41, 'Sleep', 'nil'],
    ].map(([line, method, result]): SdkPatchCase => ({
      patch: {
        file: 'Timer.d.lua',
        line: Number(line),
        before: `function Time:${method}(${method === 'Sleep' ? 'mSec' : ''}) end`,
        after: `function Time.${method}(self${method === 'Sleep' ? ', mSec' : ''}) end`,
      },
      defect: `observation = bindingError(function() time:${method}(${method === 'Sleep' ? '0' : ''}) end, '${method}', 'Time')`,
      corrected: `local result = Time.${method}(Time${method === 'Sleep' ? ', 0' : ''}); assert(type(result) == '${result}')`,
    })),
    {
      patch: {
        file: 'Achievement.d.lua',
        line: 85,
        before: '---@type SDK',
        after: '---@type SDK?',
      },
      defect:
        "observation = GetPlatform() .. ' sdk=' .. type(sdk); assert(GetPlatform() == 'Web'); assert(sdk == nil, '当前 Web 引擎已提供 sdk，需重新评估补丁')",
      corrected: "assert(type(sdk) == 'nil')",
    },
    ...[
      {
        line: 7,
        before: '---@field sound Sound Resource currently assigned to the source.',
        after: '---@field sound Sound? Resource currently assigned to the source.',
        expression: 'source.sound',
      },
      {
        line: 113,
        before: '---@return Sound',
        after: '---@return Sound?',
        expression: 'source:GetSound()',
      },
    ].map(({ line, before, after, expression }): SdkPatchCase => ({
      patch: { file: 'SoundSource.d.lua', line, before, after },
      defect: `local scene = Scene(); local source = scene:CreateChild('sound'):CreateComponent('SoundSource'); observation = type(${expression}); assert(${expression} == nil)`,
      corrected: `local sound = Sound(); sound:SetSize(2048); sound:SetFormat(22050, true, false); source:Play(sound); assert(tolua.type(${expression}) == 'Sound' and ${expression}:GetDataSize() == 2048)`,
    })),
    {
      patch: {
        file: 'LuaScriptObject.manual.d.lua',
        line: 137,
        before: '---@return LuaScriptObject # A new script object class',
        after: '---@return {GetNode: function} # A new script object class',
      },
      defect:
        "local prototype = ScriptObject(); observation = 'node=' .. type(prototype.node) .. ' instance=' .. type(prototype.instance); assert(prototype.node == nil and prototype.instance == nil)",
      corrected:
        "assert(type(prototype) == 'table' and type(prototype.GetNode) == 'function'); PatchEvidenceObject = prototype; local scene = Scene(); local node = scene:CreateChild('script'); local object = node:CreateScriptObject('PatchEvidenceObject'); assert(object.node == node and object:GetNode() == node and tolua.type(object.instance) == 'LuaScriptInstance')",
    },
    {
      patch: {
        file: 'LuaScriptObject.manual.d.lua',
        line: 9,
        before: '---@class LuaScriptObject',
        after: '---@class LuaScriptObject : table',
      },
      defect:
        "PatchEvidenceTable = ScriptObject(); local scene = Scene(); local node = scene:CreateChild('table'); local object = node:CreateScriptObject('PatchEvidenceTable'); observation = tolua.type(object); assert(observation == 'table' and object.node == node)",
      corrected:
        "object.patchEvidence = 7; assert(rawget(object, 'patchEvidence') == 7 and type(getmetatable(object)) == 'table')",
    },
    {
      patch: {
        file: 'JSONFile.d.lua',
        line: 20,
        before: '---@return JSONValue',
        after: '---@return JSONValue # const',
      },
      defect:
        'local file = jsonFile(); local root = file:GetRoot(); observation = constValue(root)',
      corrected:
        "assert(root:Get('n'):GetInt() == 3); local copy = JSONValue(root); copy:SetInt(7); assert(copy:GetInt() == 7 and root:Get('n'):GetInt() == 3)",
    },
    {
      patch: {
        file: 'JSONValue.d.lua',
        line: 208,
        before: '---@return JSONValue',
        after: '---@return JSONValue # const',
      },
      defect:
        "local file = jsonFile(); local root = file:GetRoot(); local child = root:Get('n'); observation = constValue(child)",
      corrected:
        'assert(child:GetInt() == 3); local copy = JSONValue(child); copy:SetInt(7); assert(copy:GetInt() == 7 and child:GetInt() == 3)',
    },
    {
      patch: {
        file: 'JSONValue.d.lua',
        line: 49,
        before: '---@field EMPTY JSONValue',
        after: '---@field EMPTY JSONValue # const',
      },
      defect: 'observation = constValue(JSONValue.EMPTY)',
      corrected:
        'assert(JSONValue.EMPTY:IsNull()); local copy = JSONValue(JSONValue.EMPTY); copy:SetInt(7); assert(copy:GetInt() == 7 and JSONValue.EMPTY:IsNull())',
    },
    ...[
      {
        line: 47,
        before: '---@overload fun(value: JSONValue): JSONValue',
        after: '---@overload fun(value: JSONValue): JSONValue # const value',
        input: "file:GetRoot():Get('n')",
        expression: 'JSONValue(input)',
        check: 'copy:GetInt() == 3',
      },
      {
        line: 69,
        before: '---@overload fun(self: JSONValue, value: JSONValue): JSONValue',
        after: '---@overload fun(self: JSONValue, value: JSONValue): JSONValue # const value',
        input: "file:GetRoot():Get('n')",
        expression: 'JSONValue:new(input)',
        check: 'copy:GetInt() == 3',
      },
    ].map(({ line, before, after, input, expression, check }): SdkPatchCase => ({
      patch: { file: 'JSONValue.d.lua', line, before, after },
      defect: `local file = jsonFile(); local input = ${input}; observation = constValue(input)`,
      corrected: `local copy = ${expression}; assert(tolua.type(copy) == 'JSONValue' and ${check}); copy:SetInt(7); assert(copy:GetInt() == 7)`,
    })),
    {
      patch: {
        file: 'JSONValue.d.lua',
        line: 41,
        before: '---@class JSONValue',
        after:
          '---@class JSONValue # const members EMPTY,emptyArray,emptyObject,null,valueType,numberType,valueTypeName,numberTypeName,GetValueType,GetNumberType,GetValueTypeName,GetNumberTypeName,IsNull,IsBool,IsNumber,IsString,IsArray,IsObject,GetBool,GetInt,GetUInt,GetFloat,GetDouble,GetString,GetArray,GetObject,GetVariant,GetVariantMap,Size,Get,Contains',
      },
      defect:
        'local file = jsonFile(); local root = file:GetRoot(); observation = constValue(root)',
      corrected: `for _, field in ipairs({'EMPTY','emptyArray','emptyObject','null','valueType','numberType','valueTypeName','numberTypeName'}) do assert(root[field] ~= nil, field) end
for _, method in ipairs({'GetValueType','GetNumberType','GetValueTypeName','GetNumberTypeName','IsNull','IsBool','IsNumber','IsString','IsArray','IsObject','GetBool','GetInt','GetUInt','GetFloat','GetDouble','GetString','GetArray','GetObject','GetVariant','GetVariantMap','Size'}) do assert(root[method](root) ~= nil, method) end
assert(root:Get('n'):GetInt() == 3 and root:Contains('n'))`,
    },
    ...[
      { file: 'FileSystem.d.lua', line: 67, type: 'string', call: 'fileSystem:GetCurrentDir()' },
      { file: 'FileSystem.d.lua', line: 99, type: 'string', call: 'fileSystem:GetProgramDir()' },
      {
        file: 'FileSystem.d.lua',
        line: 102,
        type: 'string',
        call: 'fileSystem:GetUserDocumentsDir()',
      },
      { file: 'FileSystem.d.lua', line: 110, type: 'string', call: 'fileSystem:GetTemporaryDir()' },
      {
        file: 'HttpManager.d.lua',
        line: 17,
        type: 'integer',
        call: 'http:GetActiveRequestCount()',
      },
    ].map(({ file, line, type, call }): SdkPatchCase => ({
      patch: {
        file,
        line,
        before: '---@return ' + type,
        after: '---@return ' + type + ' # Web Runtime: not allowed',
      },
      defect: `assert(GetPlatform() == 'Web'); local value = ${call}; observation = type(value) .. '=' .. tostring(value)`,
      corrected: `assert(value == ${type === 'integer' ? '0' : "''"}, '拒绝调用后的返回值已改变')`,
      engineErrors: [
        file.slice(0, -6) + ':' + call.split(':')[1]!.slice(0, -2) + ' is not allowed',
      ],
    })),
  ]
}
