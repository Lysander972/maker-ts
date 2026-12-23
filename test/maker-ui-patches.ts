import type { MakerUiInput } from './maker-ui.ts'
import records from './maker-ui-patches.json' with { type: 'json' }
import { isDeepStrictEqual } from 'node:util'
import assert from 'node:assert/strict'

/**
 * @need verification: verification-author-types
 */
export class UiPatches {
  private constructor() {}
  public static apply(raw: ReturnType<typeof MakerUiInput.read>, registry = records) {
    const issues: string[] = []
    const result = structuredClone(raw)
    const seen = new Set<string>()
    for (const { id, source, before, after, reason } of registry) {
      const label = source + '.' + id
      assert.ok(!seen.has(label), '重复补丁 ' + label)
      seen.add(label)
      if (source === 'parameters') continue
      assert.ok(source === 'props' || source === 'inspector', label)
      const [name, key] = id.split('.') as [string, string]
      const fields = raw.components[name]
      if (!fields) {
        issues.push('复核 ' + label + ' 组件消失')
        continue
      }
      const matches = (line: string) => line.split(' ')[0]!.replace('?', '') === key
      const actual = source === 'props' ? fields.filter(matches) : raw.schema[name]?.[key]
      const equal = (values: string[]) =>
        Array.isArray(actual) && isDeepStrictEqual([...actual].sort(), [...values].sort())
      const repaired =
        equal(after) ||
        (source === 'props' &&
          Array.isArray(actual) &&
          after.length === 1 &&
          actual.some((line) => line.startsWith(after[0]! + ' ')))
      if (repaired || !equal(before)) {
        issues.push(
          (repaired ? '可淘汰 ' : '复核 ') +
            label +
            ' ' +
            reason +
            ' 当前 ' +
            JSON.stringify(actual),
        )
        continue
      }
      if (source === 'props')
        result.components[name] = result.components[name]!.filter((line) => !matches(line)).concat(
          after,
        )
      else result.schema[name]![key] = after
    }
    assert.deepEqual(issues, [], 'test/maker-ui-patches.json\n' + issues.join('\n'))
    return result
  }
  public static checkParameters(differences: string[]) {
    const pending = new Set(differences)
    const issues: string[] = []
    for (const { source, id, before, after } of records) {
      if (source !== 'parameters') continue
      const finding = differences.find((line) => line.startsWith('形参 ' + id + ' '))
      if (!finding) {
        issues.push('可淘汰 parameters.' + id + '，原错序已消失')
        continue
      }
      if (
        !finding.includes('[' + before.join(',') + '] / ') ||
        !finding.endsWith('[' + after.join(',') + ']')
      )
        issues.push('复核 ' + finding)
      pending.delete(finding)
    }
    assert.deepEqual(
      [...issues, ...pending],
      [],
      'test/maker-ui-patches.json\n' + [...issues, ...pending].join('\n'),
    )
  }
  public static verifyInstalled(
    installed: ReturnType<typeof MakerUiInput.read>,
    differences: string[],
  ) {
    const errors: string[] = []
    for (const verify of [
      () => UiPatches.apply(installed),
      () => UiPatches.checkParameters(differences),
    ]) {
      try {
        verify()
      } catch (error) {
        errors.push(String(error))
      }
    }
    assert.deepEqual(errors, [], errors.join('\n'))
  }
}
