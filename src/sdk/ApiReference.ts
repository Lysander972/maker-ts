import prettier from 'prettier'
import { TypeScriptDeclarationSerializer } from './TypeScriptDeclarationSerializer.ts'
import { MakerApiKind, type MakerApiEntry, type MakerApiFacts } from './MakerApiFacts.ts'

/**
 * @need implementation: impl-scaffold-complete
 */
export class ApiReference {
  private readonly facts: MakerApiFacts
  public constructor(facts: MakerApiFacts) {
    this.facts = facts
  }
  public async operators(): Promise<string> {
    const lines: string[] = []
    for (const entry of new TypeScriptDeclarationSerializer().effective(this.facts.entries)) {
      if (entry.kind !== MakerApiKind.Operator) continue
      lines.push(this.signature(entry))
    }
    return prettier.format(
      "import type * as SDK from 'maker/internal'\nexport interface MakerOperators {\n" +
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
