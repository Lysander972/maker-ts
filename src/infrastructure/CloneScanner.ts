import assert from 'node:assert/strict'
import { runJscpd } from 'jscpd'
import { mkdtempDisposableSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'
import { Option } from '@bloodyowl/boxed'
import { z } from 'zod'
import type { SpawnSyncReturns } from 'node:child_process'
import type { Diagnostic } from '../inspection/Diagnostic.ts'
import type { CloneInspection } from '../inspection/CheckService.ts'
import { DuplicateScope } from '../inspection/rules/DuplicateScope.ts'
import { TypeScriptSource } from '../inspection/rules/TypeScriptSource.ts'

interface Location {
  readonly position: number
}
interface Site {
  readonly name: string
  readonly start: number
  readonly startLoc: Location
  readonly endLoc: Location
}
interface Duplicate {
  readonly kind: string
  readonly firstFile: Site
  readonly secondFile: Site
}
interface Report {
  readonly duplicates: readonly Duplicate[]
}

/**
 * @need implementation: impl-governance-checker
 * @need implementation: impl-tsx-duplicate-exclusion
 * @need implementation: impl-author-projection
 */
export class CloneScanner implements CloneInspection {
  private static readonly location: z.ZodType<Location> = z.object({ position: z.number() })
  private static readonly site: z.ZodType<Site> = z.object({
    name: z.string(),
    start: z.number(),
    startLoc: CloneScanner.location,
    endLoc: CloneScanner.location,
  })
  private readonly report: z.ZodType<Report> = z.object({
    duplicates: z.array(
      z.object({ kind: z.string(), firstFile: CloneScanner.site, secondFile: CloneScanner.site }),
    ),
  })

  public scan(root: string, files: readonly string[]): readonly Diagnostic[] {
    using output: ReturnType<typeof mkdtempDisposableSync> = mkdtempDisposableSync(
      join(tmpdir(), 'maker-clones-'),
    )
    const originals: Map<string, DuplicateScope> = new Map()
    for (const file of files) {
      if (file.startsWith('test/') || file.startsWith('tests/') || !DuplicateScope.includes(file))
        continue
      const text: string = readFileSync(join(root, file), 'utf8')
      const scope: DuplicateScope = new DuplicateScope(TypeScriptSource.parse(text, file))
      const code: string = scope.implementation()
      if (code.trim().length === 0) continue
      const name: string = String(originals.size) + '-' + basename(file)
      originals.set(name, scope)
      writeFileSync(join(output.path, name), code)
    }
    if (originals.size === 0) return []
    const result: SpawnSyncReturns<string> = runJscpd(
      [
        output.path,
        '--format=typescript',
        '--cross-formats=typescript',
        '--skip-comments',
        '--ignore-identifiers=consistent',
        '--ignore-literals',
        '--ignore-annotations',
        '--max-gap-lines=3',
        '--similarity=0.8',
        '--min-nodes=20',
        '--absolute',
        '--no-colors',
        '--no-tips',
        '--no-gitignore',
        '--reporters=json',
        '--output',
        output.path,
      ],
      { cwd: root, encoding: 'utf8', windowsHide: true },
    )
    if (result.status !== 0)
      return [{ file: 'tsconfig.json', line: 1, column: 1, rule: 'jscpd', message: result.stderr }]
    const report: Report = this.report.parse(
      JSON.parse(readFileSync(join(output.path, 'jscpd-report.json'), 'utf8')),
    )
    const local: (site: Site) => DuplicateScope = (site: Site): DuplicateScope => {
      const scope: Option<DuplicateScope> = Option.fromUndefined(originals.get(basename(site.name)))
      assert.ok(scope.isSome())
      return scope.value
    }
    return report.duplicates
      .filter(CloneScanner.independent)
      .filter(({ kind, firstFile, secondFile }: Duplicate): boolean => {
        if (kind !== 'renamed') return true
        const first: ReadonlySet<string> = local(firstFile).mappedFields(
          firstFile.startLoc.position,
          firstFile.endLoc.position,
        )
        if (first.size === 0) return true
        const second: ReadonlySet<string> = local(secondFile).mappedFields(
          secondFile.startLoc.position,
          secondFile.endLoc.position,
        )
        return (
          second.size === 0 || Array.from(first).some((key: string): boolean => second.has(key))
        )
      })
      .map(({ firstFile, secondFile }: Duplicate): Diagnostic => {
        const first: DuplicateScope = local(firstFile)
        const second: DuplicateScope = local(secondFile)
        return {
          file: first.path,
          line: first.line(firstFile.start),
          column: 1,
          rule: 'jscpd',
          message:
            '代码与 ' +
            second.path +
            ':' +
            String(second.line(secondFile.start)) +
            ' 重复，请提取公共实现。',
        }
      })
  }
  // 连续声明错位匹配时会复用同一段源码。按偏移比较，保留同一行内相邻的独立实现。
  private static independent(this: void, { firstFile, secondFile }: Duplicate): boolean {
    return (
      firstFile.name !== secondFile.name ||
      firstFile.endLoc.position <= secondFile.startLoc.position ||
      secondFile.endLoc.position <= firstFile.startLoc.position
    )
  }
}
