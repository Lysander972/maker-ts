import { DevKit } from '../src/sdk/DevKit.ts'
import { MakerVendor } from '../src/infrastructure/maker/vendor.ts'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { WebEngine } from '../src/infrastructure/WebEngine.ts'
import { MakerAdapter } from '../src/infrastructure/maker/library.ts'
import { SdkPatches } from '../src/sdk/SdkPatches.ts'
import { LuaDeclarationAnalyzer } from '../src/sdk/LuaDeclarationAnalyzer.ts'
import type { ValidationReport } from '../src/application/maker/protocol.ts'
import { SdkPatchEvidence, type SdkPatchResult } from './sdk-patch-evidence.ts'

/**
 * @need verification: ver-sdk-patch-evidence
 */
test('SDK 补丁凭证拒绝缺失、重复、失配和过期结果', () => {
  const sample = SdkPatchEvidence.cases[0]!
  const patch = sample.patch
  const id = SdkPatchEvidence.id(patch)
  SdkPatchEvidence.validate([patch], [sample])
  assert.throws(
    () => SdkPatchEvidence.validate([patch], []),
    (error) => String(error).includes('缺少真实引擎'),
  )
  assert.throws(
    () => SdkPatchEvidence.validate([patch], [sample, sample]),
    (error) => String(error).includes('重复 SDK 补丁用例'),
  )
  assert.throws(
    () => SdkPatchEvidence.validate([patch, patch], [sample]),
    (error) => String(error).includes('重复 SDK 补丁'),
  )
  assert.throws(
    () => SdkPatchEvidence.validate([], [sample]),
    (error) => String(error).includes('没有对应补丁'),
  )
  for (const field of ['before', 'after', 'line'] as const) {
    const changed = {
      ...patch,
      [field]: field === 'line' ? patch.line + 1 : patch[field] + ' changed',
    }
    assert.throws(() => SdkPatchEvidence.validate([changed], [sample]))
  }
  for (const field of ['defect', 'corrected'] as const)
    assert.throws(
      () => SdkPatchEvidence.validate([patch], [{ ...sample, [field]: '' }]),
      (error) => String(error).includes('缺少'),
    )
  const passed = { id, passed: true, stage: 'corrected', error: '', observation: 'sample' }
  SdkPatchEvidence.verify([sample], [passed])
  assert.throws(
    () => SdkPatchEvidence.verify([sample], []),
    (error) => String(error).includes('缺失'),
  )
  assert.throws(
    () => SdkPatchEvidence.verify([sample], [passed, passed]),
    (error) => String(error).includes('重复'),
  )
  assert.throws(
    () => SdkPatchEvidence.verify([sample], [{ ...passed, id: 'unknown' }]),
    (error) => String(error).includes('多余'),
  )
  assert.throws(
    () => SdkPatchEvidence.verify([sample], [{ ...passed, passed: false }]),
    (error) => String(error).includes('无法复现'),
  )
  assert.throws(
    () => SdkPatchEvidence.verify([sample], [{ ...passed, observation: '' }]),
    (error) => String(error).includes('无法复现'),
  )
  assert.throws(
    () => SdkPatchEvidence.verify([sample], [{ ...passed, stage: 'defect' }]),
    (error) => String(error).includes('无法复现'),
  )
})

/**
 * @need verification: ver-sdk-patch-evidence
 */
test('每条 SDK 手工补丁都必须在当前真实引擎复现缺陷并验证修正', { timeout: 180000 }, async (t) => {
  const cases = SdkPatchEvidence.cases
  const results: SdkPatchResult[] = []
  const logs: string[] = []
  const hash = (data: Uint8Array) => createHash('sha256').update(data).digest('hex')
  const source = SdkPatchEvidence.source(cases)
  const reportPath = '_build/sdk/patch-evidence.json'
  const evidence = {
    status: 'running',
    startedAt: new Date().toISOString(),
    sdk: { version: '', hash: '' },
    engine: { version: '', script: '', scriptHash: '', wasm: '', wasmHash: '' },
    cases,
    source,
    results,
    report: {} as Partial<ValidationReport>,
    logs,
    error: '',
  }
  const save = () => t.diagnostic('SDK patches ' + JSON.stringify(evidence, null, 2))
  save()
  try {
    SdkPatchEvidence.validate(SdkPatches.registry, cases)
    const kit = await DevKit.load(MakerVendor.load())
    const facts = new LuaDeclarationAnalyzer(kit.version).analyze(kit.originals)
    evidence.sdk = { version: facts.sourceVersion, hash: facts.declarationHash }
    const runtime = new WebEngine(MakerAdapter.load)
    const engine = runtime.engineFiles('')
    evidence.engine = {
      version: engine.version,
      script: engine.script,
      scriptHash: hash(readFileSync(engine.script)),
      wasm: engine.wasm,
      wasmHash: hash(readFileSync(engine.wasm)),
    }
    const report = await runtime.execute(
      engine,
      'sdk-patch-evidence.lua',
      new Map([['scripts/sdk-patch-evidence.lua', Buffer.from(source)]]),
      480,
      800,
      5,
      t.signal,
      (line) => {
        logs.push(line)
        const marker = ']INFOSDK_PATCH_EVIDENCE '
        const index = line.indexOf(marker)
        if (index >= 0) results.push(JSON.parse(line.slice(index + marker.length)))
      },
    )
    evidence.report = report
    SdkPatchEvidence.verifyReport(report, cases)
    const denied = report.phases.init!.errors
    // 用本次真实报告验证缺失或额外的拒绝诊断均会阻止通过。
    for (const [index, diagnostic] of denied.entries())
      for (const errors of [denied.toSpliced(index, 1), [...denied, diagnostic]]) {
        const phases = { ...report.phases, init: { ...report.phases.init!, errors } }
        assert.throws(() => SdkPatchEvidence.verifyReport({ ...report, phases }, cases))
      }
    SdkPatchEvidence.verify(cases, results)
    evidence.status = 'passed'
    t.diagnostic(String(results.length) + ' 条真实引擎凭证通过，报告 ' + reportPath)
  } catch (error) {
    evidence.status = 'failed'
    evidence.error = error instanceof Error ? String(error.stack) : String(error)
    throw error
  } finally {
    save()
  }
})
