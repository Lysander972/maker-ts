import { writeFileSync } from 'node:fs'
import prettier from 'prettier'
import type { LuaDeclarationAnalyzer } from '../sdk/LuaDeclarationAnalyzer.ts'
import type { MakerApiFacts } from '../sdk/MakerApiFacts.ts'
import type { TypeScriptDeclarationSerializer } from '../sdk/TypeScriptDeclarationSerializer.ts'
import { ApiReference } from '../sdk/ApiReference.ts'
import manifest from '../../package.json' with { type: 'json' }

// @need implementation: impl-sdk-init-maker
export class SyncSdkCommand {
  private readonly output: URL = new URL('../sdk/', import.meta.url)
  public constructor(
    private readonly analyzer: LuaDeclarationAnalyzer,
    private readonly serializer: TypeScriptDeclarationSerializer,
  ) {}
  public async run(): Promise<number> {
    const facts: MakerApiFacts = this.analyzer.analyze()
    const source: string = await prettier.format(
      `import type { MakerApiFacts } from './MakerApiFacts.ts'

export class MakerFacts {
 private constructor() {}
 public static readonly data: MakerApiFacts = ${JSON.stringify(facts, null, 2)}
}
`,
      { parser: 'typescript', singleQuote: true, semi: false, printWidth: 100 },
    )
    const dts: string = await this.serializer.serialize(facts)
    writeFileSync(
      new URL('maker-operators.d.ts', this.output),
      await new ApiReference(facts).operators(),
    )
    writeFileSync(new URL('maker-facts.ts', this.output), source)
    writeFileSync(new URL('maker-sdk.d.ts', this.output), dts)
    writeFileSync(
      new URL('maker-sdk.lock.json', this.output),
      JSON.stringify(
        {
          sourceVersion: facts.sourceVersion,
          declarationHash: facts.declarationHash,
          generatorVersion: manifest.version,
        },
        null,
        2,
      ) + '\n',
    )
    return 0
  }
}
