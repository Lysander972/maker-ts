import { Option } from 'effect'
import { relative, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import type { CheckService, CheckResult } from '../inspection/CheckService.ts'

interface Options {
  readonly project: string
  readonly json: boolean
  readonly 'game-entry': string
}

interface Arguments {
  readonly values: Options
  readonly positionals: readonly string[]
}

export class CheckCommand {
  private readonly service: CheckService

  public constructor(service: CheckService) {
    this.service = service
  }

  // @need implementation: impl-governance-checker
  public async run(args: readonly string[]): Promise<number> {
    const { values, positionals }: Arguments = parseArgs({
      args: [...args],
      allowPositionals: true,
      options: {
        json: { type: 'boolean', default: false },
        project: { type: 'string', default: '.' },
        'game-entry': { type: 'string', default: '' },
      },
    })
    if (positionals.length !== 1 || positionals[0] !== 'check') {
      console.error('用法 maker-tool check [--project 目录] [--game-entry 相对路径] [--json]')
      return 2
    }
    const root: string = resolve(values.project)
    const { 'game-entry': entry }: Options = values
    const report: CheckResult = await this.service.check(
      root,
      entry === ''
        ? Option.none()
        : Option.some(relative(root, resolve(root, entry)).replaceAll('\\', '/')),
    )
    if (values.json) console.log(JSON.stringify(report))
    else {
      for (const item of report.diagnostics)
        console.error(
          `${item.file}:${String(item.line)}:${String(item.column)} ${item.rule} ${item.message}`,
        )
      console.log(
        `检查了 ${String(report.files)} 个文件，发现 ${String(report.diagnostics.length)} 个问题。`,
      )
    }
    return report.diagnostics.length > 0 ? 1 : 0
  }
}
