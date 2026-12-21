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
      ...[
        'LICENSE',
        'README.md',
        'lua-ui-to-json/LICENSE',
        'lua-ui-to-json/SKILL.md',
        'lua-ui-to-json/references/conversion.md',
        'lua-ui-to-json/references/diagnostics.md',
        'lua-ui-to-json/references/nanovg.md',
        'maker-game-change/SKILL.md',
        'maker-hd2d-scene-workflow/SKILL.md',
        'maker-project-check/SKILL.md',
        'maker-scene-furniture-workflow/SKILL.md',
        'maker-scene-furniture-workflow/assets/royal-room-recipe.json',
        'maker-scene-furniture-workflow/references/game-integration.md',
        'maker-scene-furniture-workflow/references/recipe.md',
        'maker-sdk-lookup/SKILL.md',
        'maker-sprite-stack-workflow/SKILL.md',
        'maker-ui-bbox-workflow/SKILL.md',
        'maker-ui-workflow/SKILL.md',
        'maker-ui-workflow/references/recognition.md',
        'maker-ui-workflow/references/layout.md',
        'maker-ui-workflow/references/responsive.md',
        'maker-ui-workflow/references/workflow.md',
        'seedream-ui-workflow/SKILL.md',
        'taptap-maker-dev-kit-guide/SKILL.md',
        'taptap-maker-local/SKILL.md',
        'taptap-maker-local/references/assets.md',
        'taptap-maker-local/references/canvas-video.md',
        'taptap-maker-local/references/canvas.md',
        'taptap-maker-local/references/console.md',
        'taptap-maker-local/references/dev-kit.md',
        'taptap-maker-local/references/diagnostics.md',
        'taptap-maker-local/references/git.md',
        'taptap-maker-local/references/initialize.md',
        'taptap-maker-local/references/preview-windows.md',
        'taptap-maker-local/references/preview.md',
        'taptap-maker-local/references/project.md',
        'taptap-maker-local/references/svg-editor.md',
        'taptap-maker-local/references/ui-motion.md',
        'taptap-maker-local/references/validation.md',
        'taptap-maker-plugin-lifecycle/SKILL.md',
        'taptap-maker-plugin-lifecycle/agents/openai.yaml',
        'ui-split/SKILL.md',
        'ui-split/scripts/prompts.json',
        'update-taptap-mcp/SKILL.md',
      ].map((file: string): string => '.agents/skills/' + file),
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
      '.maker/maker.ts',
      '.maker/library.ts',
      '.maker/stack.ts',
      '.maker/vendor/maker.bundle',
      '.maker/vendor/LICENSE',
      '.maker/vendor/THIRD_PARTY_NOTICES.md',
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
      'src/bootstrap/ProjectCommand.ts',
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
