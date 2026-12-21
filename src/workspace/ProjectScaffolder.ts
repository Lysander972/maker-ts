import { readFileSync, readdirSync } from 'node:fs'
import { ApiReference } from '../sdk/ApiReference.ts'
import type { MakerApiFacts } from '../sdk/MakerApiFacts.ts'
import { TypeScriptDeclarationSerializer } from '../sdk/TypeScriptDeclarationSerializer.ts'

// @need implementation: impl-scaffold-complete
interface ProjectScaffolderFiles {
  readonly templates: readonly string[]
  readonly sdk: readonly string[]
  readonly checks: readonly string[]
  readonly build: readonly string[]
}

export class ProjectScaffolder {
  private readonly files: ProjectScaffolderFiles = {
    templates: [
      'config/assets.ts',
      'config/tsconfig.json',
      'package.json',
      'pnpm-lock.yaml', // impl-pnpm
      'pnpm-workspace.yaml',
      'src/main.ts',
      'test/main.test.ts',
      'requirements/index.rst',
      'AGENTS.md',
      '.agents/skills/maker-game-change/SKILL.md',
      '.agents/skills/maker-sdk-lookup/SKILL.md',
      '.gitignore',
      '.gitattributes',
      '.github/workflows/check.yml',
      'bin/maker-ts.ts',
      '.githooks/pre-commit',
      '.gitmodules',
      'tsconfig.json',
      '.maker/tsconfig.json',
      '.githooks/tsconfig.json',
      'bin/tsconfig.json',
      'test/tsconfig.json',
      '.maker/initialize.ts',
      '.maker/environment.ts',
      '.maker/runtime.ts',
      '.maker/dev.ts',
      ...[
        'README.md',
        'tsconfig.json',
        'maker-resources.d.ts',
        'src/components/Caption.tsx',
        'src/main.ts',
        'src/shop.tsx',
        'src/store-state.ts',
        'assets/data/price.txt',
        'assets/data/balance.txt',
      ].map((file: string): string => 'examples/store/' + file),
      ...readdirSync(new URL('../../templates/game/.maker/types/ui/', import.meta.url)).map(
        (file: string): string => '.maker/types/ui/' + file,
      ),
      '.maker/sdk/bin.ts',
    ],
    sdk: [
      'src/sdk/MakerApiFacts.ts',
      'src/sdk/maker-facts.ts',
      'src/sdk/TypeScriptDeclarationSerializer.ts',
      'src/sdk/ApiReference.ts',
      'src/sdk/maker-sdk.lock.json',
    ],
    checks: [
      'src/cli/CheckCommand.ts',
      'src/cli/CommandArguments.ts',
      'src/infrastructure/TypeScriptProject.ts',
      'src/infrastructure/CloneScanner.ts',
      'src/inspection/ArchitectureReachability.ts',
      'src/inspection/ArchitectureRules.ts',
      'src/inspection/CheckService.ts',
      'src/inspection/Diagnostic.ts',
      'src/inspection/StyleInspection.ts',
      'src/inspection/rules/BackgroundProcess.ts',
      'src/inspection/rules/CheckedExceptionRules.ts',
      'src/inspection/rules/CodebaseConfiguration.ts',
      'src/inspection/rules/CognitiveComplexity.ts',
      'src/inspection/rules/DuplicateKnowledge.ts',
      'src/inspection/rules/DuplicateScope.ts',
      'src/inspection/rules/FieldPresence.ts',
      'src/inspection/rules/ServiceConstruction.ts',
      'src/inspection/rules/StructuralRules.ts',
      'src/inspection/rules/TestFileIsolation.ts',
      'src/inspection/rules/TypeScriptPrograms.ts',
      'src/inspection/rules/TypeScriptSource.ts',
    ],
    build: [
      'src/compiler/AssetConfig.ts',
      'src/compiler/AssetBuild.ts',
      'src/compiler/AssetDependencies.ts',
      'src/cli/BuildCommand.ts',
      'src/cli/ImportUiCommand.ts',
      ...['TypeScriptToLuaCompiler', 'UiTsxCompiler', 'AuthorProject', 'StaticResources'].map(
        (name: string): string => 'src/compiler/' + name + '.ts',
      ),
    ],
  }
  public async create(facts: MakerApiFacts): Promise<ReadonlyMap<string, string>> {
    const reference: ApiReference = new ApiReference(facts)
    const files: Map<string, string> = new Map([
      ['.githooks/check-index.ts', this.read('.githooks/check-index.ts')],
      ['tsconfig.node.json', this.read('templates/game/tsconfig.node.base.json')],
      ['GLOSSARY.toml', this.read('GLOSSARY.toml')],
      ['.maker/types/maker-operators.d.ts', await reference.operators()],
      ['.maker/types/maker-ui.d.ts', this.read('templates/game/.maker/types/maker-ui.d.ts')],
      ['docs/maker-api.md', reference.manual()],
    ])
    for (const [path, content] of await new TypeScriptDeclarationSerializer().serialize(facts))
      files.set('.maker/types/' + path, content)
    for (const name of readdirSync(new URL('../sdk/facts/', import.meta.url))) {
      const path: string = 'src/sdk/facts/' + name
      files.set('.maker/sdk/' + path, this.read(path))
    }
    for (const path of this.files.templates) files.set(path, this.read('templates/game/' + path))
    for (const path of this.files.sdk) files.set('.maker/sdk/' + path, this.read(path))
    for (const path of this.files.checks) files.set('.maker/tool/' + path, this.read(path))
    for (const path of this.files.build) files.set('.maker/tool/' + path, this.read(path))
    return files
  }
  private read(path: string): string {
    return readFileSync(new URL('../../' + path, import.meta.url), 'utf8').replaceAll('\r\n', '\n')
  }
}
