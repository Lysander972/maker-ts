import { Option } from 'static-oop-for-aot'
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import prettier from 'prettier'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { LuaDeclarationAnalyzer } from '../sdk/LuaDeclarationAnalyzer.ts'
import type { MakerApiEntry, MakerApiFacts } from '../sdk/MakerApiFacts.ts'
import type { TypeScriptDeclarationSerializer } from '../sdk/TypeScriptDeclarationSerializer.ts'
import { ApiReference } from '../sdk/ApiReference.ts'
import { MakerPackage } from '../../bin/package-context.ts'

/**
 * @need implementation: impl-sdk-init-maker
 */
export class SyncSdkCommand {
  /**
   * @need implementation: impl-bun-aot
   */
  private readonly output: URL = pathToFileURL(resolve('src/sdk') + '/')
  private readonly analyzer: LuaDeclarationAnalyzer
  private readonly serializer: TypeScriptDeclarationSerializer
  public constructor(
    analyzer: LuaDeclarationAnalyzer,
    serializer: TypeScriptDeclarationSerializer,
  ) {
    this.analyzer = analyzer
    this.serializer = serializer
  }
  /** @fallback Lua 文件可仅含说明而无声明。 */
  public async run(): Promise<number> {
    const facts: MakerApiFacts = this.analyzer.analyze()
    const imports: string[] = []
    const entries: string[] = []
    mkdirSync(new URL('facts/', this.output), { recursive: true })
    mkdirSync(new URL('api/', this.output), { recursive: true })
    const groups: Map<string, MakerApiEntry[]> = Map.groupBy(
      facts.entries,
      (item: MakerApiEntry): string => item.source,
    )
    for (const file of readdirSync(
      new URL('../../workspaces/maker-empty-sdk/.emmylua/', this.output),
    ).sort()) {
      const source: string = '.emmylua/' + file
      const items: readonly MakerApiEntry[] = Array.from(
        Option.fromUndefined(groups.get(source)).getOr([]),
      )
      const name: string = source.slice(9, -6)
      const symbol: string = 'part' + String(imports.length)
      const path: string = 'facts/' + name + '.ts'
      imports.push('import { SourceFacts as ' + symbol + " } from './" + path + "'")
      entries.push('...' + symbol + '.entries')
      const original: string = readFileSync(
        new URL('../../workspaces/maker-empty-sdk/' + source, this.output),
        'utf8',
      ).replaceAll('\r\n', '\n')
      const notes: string = original
        .split('\n')
        .filter((line: string): boolean => line.includes('--'))
        .map((line: string): string => '// ' + line)
        .join('\n')
      writeFileSync(
        new URL(path, this.output),
        await this.format(
          "import type { MakerApiEntry } from '../MakerApiFacts.ts'\n" +
            notes +
            '\nexport class SourceFacts {private constructor() {} public static readonly entries: readonly MakerApiEntry[] = ' +
            JSON.stringify(items) +
            '}',
        ),
      )
    }
    const source: string = await this.format(
      "import type { MakerApiFacts } from './MakerApiFacts.ts'\n" +
        imports.join('\n') +
        '\nexport class MakerFacts {private constructor() {} public static readonly data: MakerApiFacts = {sourceVersion:' +
        JSON.stringify(facts.sourceVersion) +
        ', declarationHash:' +
        JSON.stringify(facts.declarationHash) +
        ', entries:[' +
        entries.join(',') +
        ']}}',
    )
    for (const [path, content] of await this.serializer.serialize(facts))
      writeFileSync(new URL(path, this.output), content)
    writeFileSync(
      new URL('maker-operators.d.ts', this.output),
      await new ApiReference(facts).operators(),
    )
    writeFileSync(new URL('maker-facts.ts', this.output), source)
    writeFileSync(
      new URL('maker-sdk.lock.json', this.output),
      JSON.stringify(
        {
          sourceVersion: facts.sourceVersion,
          declarationHash: facts.declarationHash,
          generatorVersion: MakerPackage.version(),
        },
        null,
        2,
      ) + '\n',
    )
    return 0
  }
  private async format(source: string): Promise<string> {
    return prettier.format(source, {
      parser: 'typescript',
      singleQuote: true,
      semi: false,
      printWidth: 100,
    })
  }
}
