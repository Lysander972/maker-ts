import { readFileSync } from 'node:fs'
import prettier from 'prettier'
import manifest from '../../package.json' with { type: 'json' }

// @need implementation: impl-sdk-init-maker
export class ProjectScaffolder {
  private readonly sources: readonly string[] = [
    'src/sdk/maker-facts.ts',
    'src/sdk/MakerApiFacts.ts',
    'src/sdk/TypeScriptDeclarationSerializer.ts',
  ]
  public async create(declaration: string): Promise<ReadonlyMap<string, string>> {
    const {
      prettier: version,
      tsx,
      typescript,
    }: typeof manifest.dependencies = manifest.dependencies
    const files: Map<string, string> = new Map([
      ['.maker/types/maker-sdk.d.ts', declaration],
      [
        'package.json',
        JSON.stringify({
          name: 'maker-game',
          private: true,
          type: 'module',
          scripts: {
            typecheck: 'tsc --noEmit',
            'sync-sdk': 'node --import=tsx .maker/sdk/bin.mjs',
          },
          devDependencies: { prettier: version, tsx, typescript },
          prettier: manifest.prettier,
        }),
      ],
      [
        'tsconfig.json',
        JSON.stringify({
          compilerOptions: {
            target: 'ES2022',
            lib: ['ES2022'],
            types: [],
            module: 'NodeNext',
            strict: true,
            noEmit: true,
            noUncheckedIndexedAccess: true,
            exactOptionalPropertyTypes: true,
            noImplicitOverride: true,
            noUnusedLocals: true,
            noUnusedParameters: true,
            noFallthroughCasesInSwitch: true,
            verbatimModuleSyntax: true,
            jsx: 'preserve',
            paths: { maker: ['./.maker/types/maker-sdk.d.ts'] },
          },
          include: ['src/**/*.ts', 'src/**/*.tsx', '.maker/types/**/*.d.ts'],
        }),
      ],
      ['.githooks/pre-commit', '#!/bin/sh\nset -eu\nnpm run typecheck\n'],
      [
        '.gitmodules',
        '[submodule "build-artifacts"]\n\tpath = build-artifacts\n\turl = .maker/build-artifacts.bundle\n',
      ],
      [
        '.maker/sdk/bin.mjs',
        `import {writeFileSync} from 'node:fs'
import {MakerFacts} from './src/sdk/maker-facts.ts'
import {TypeScriptDeclarationSerializer} from './src/sdk/TypeScriptDeclarationSerializer.ts'

writeFileSync('.maker/types/maker-sdk.d.ts',await new TypeScriptDeclarationSerializer().serialize(MakerFacts.data))
`,
      ],
    ])
    for (const [path, content] of files) {
      if (!path.endsWith('.json') && !path.endsWith('.mjs')) continue
      files.set(
        path,
        await prettier.format(content, {
          filepath: path,
          singleQuote: true,
          semi: false,
          printWidth: 100,
        }),
      )
    }
    for (const source of this.sources)
      files.set(
        '.maker/sdk/' + source,
        readFileSync(new URL('../../' + source, import.meta.url), 'utf8').replaceAll('\r\n', '\n'),
      )
    return files
  }
}
