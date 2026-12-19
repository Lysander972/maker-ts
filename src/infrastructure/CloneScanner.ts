import { runJscpd } from 'jscpd'
import { mkdtempDisposableSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative, toNamespacedPath } from 'node:path'
import { z } from 'zod'
import type { SpawnSyncReturns } from 'node:child_process'
import type { Diagnostic } from '../inspection/Diagnostic.ts'
import type { CloneInspection } from '../inspection/CheckService.ts'

interface Site {
  readonly name: string
  readonly start: number
}
interface Duplicate {
  readonly firstFile: Site
  readonly secondFile: Site
}
interface Report {
  readonly duplicates: readonly Duplicate[]
}

// @need implementation: impl-governance-checker
export class CloneScanner implements CloneInspection {
  private static readonly site: z.ZodType<Site> = z.object({ name: z.string(), start: z.number() })
  private readonly report: z.ZodType<Report> = z.object({
    duplicates: z.array(z.object({ firstFile: CloneScanner.site, secondFile: CloneScanner.site })),
  })

  public scan(root: string, files: readonly string[]): readonly Diagnostic[] {
    const paths: string[] = files.filter(
      // @need implementation: impl-author-projection
      // 同步生成的事实表和索引按来源逐项校验。生成器和序列化器仍参与代码重复检查。
      (file: string): boolean =>
        !file.startsWith('test/') &&
        !file.startsWith('tests/') &&
        !file.startsWith('src/sdk/facts/') &&
        file !== 'src/sdk/maker-facts.ts' &&
        !file.endsWith('.tsx'),
    )
    if (paths.length === 0) return []
    using output: ReturnType<typeof mkdtempDisposableSync> = mkdtempDisposableSync(
      join(tmpdir(), 'maker-clones-'),
    )
    const result: SpawnSyncReturns<string> = runJscpd(
      [
        ...paths,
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
    const local: (site: Site) => string = (site: Site): string =>
      relative(toNamespacedPath(root), site.name).replaceAll('\\', '/')
    return report.duplicates.map(({ firstFile, secondFile }: Duplicate): Diagnostic => ({
      file: local(firstFile),
      line: firstFile.start,
      column: 1,
      rule: 'jscpd',
      message:
        '代码与 ' + local(secondFile) + ':' + String(secondFile.start) + ' 重复，请提取公共实现。',
    }))
  }
}
