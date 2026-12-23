import prettier from 'prettier'
import {
  MakerApiKind,
  MakerInvocation,
  type MakerApiEntry,
  type MakerApiFacts,
} from './MakerApiFacts.ts'

/**
 * @need implementation: impl-scaffold-complete
 */
export class ApiReference {
  public constructor(private readonly facts: MakerApiFacts) {}
  private readonly title: string = '# Maker API'
  public manual(): string {
    const lines: string[] = [
      this.title,
      '',
      'SDK ' + this.facts.sourceVersion + ' · ' + this.facts.declarationHash,
      '',
      '按原始文件和行号检索。冒号表示实例调用，点表示静态调用。运算符对应 maker-operators.d.ts 中的类型契约。',
      '',
    ]
    let source: string = ''
    for (const entry of this.facts.entries) {
      if (source !== entry.source) {
        source = entry.source
        lines.push('## ' + source, '')
      }
      const prefix: string =
        entry.owner === ''
          ? ''
          : entry.owner + (entry.invocation === MakerInvocation.Instance ? ':' : '.')
      lines.push(
        '### ' + prefix + entry.name + ' · L' + String(entry.line),
        '',
        entry.documentation,
        '~~~lua',
        ...entry.annotations,
        entry.declaration,
        '~~~',
        '',
      )
    }
    return lines.join('\n')
  }
  public async operators(): Promise<string> {
    const lines: string[] = []
    for (const entry of this.facts.entries) {
      if (entry.kind !== MakerApiKind.Operator) continue
      lines.push(this.signature(entry))
    }
    return prettier.format(
      "import type * as SDK from './maker-sdk.js'\nexport interface MakerOperators {\n" +
        lines.join('\n') +
        '\n}',
      { parser: 'typescript', semi: false, singleQuote: true, printWidth: 100 },
    )
  }
  private signature(entry: MakerApiEntry): string {
    const open: number = entry.name.indexOf('(')
    const name: string = open < 0 ? entry.name : entry.name.slice(0, open)
    const right: string = open < 0 ? '' : ', right: ' + this.operand(entry.name.slice(open + 1, -1))
    const result: string = this.operand(
      entry.declaration.slice(entry.declaration.indexOf(':') + 1).trim(),
    )
    return name + '(left: SDK.' + entry.owner + right + '): ' + result + ';'
  }
  private operand(name: string): string {
    if (name.includes('|'))
      return name
        .split('|')
        .map((part: string): string => this.operand(part))
        .join('|')
    if (name === 'integer') return 'number'
    return name === 'number' || name === 'boolean' || name === 'string' ? name : 'SDK.' + name
  }
}
