import { resolve } from 'node:path'
import { existsSync, writeFileSync, readFileSync, readdirSync } from 'node:fs'
import { ApiReference } from '../sdk/ApiReference.ts'
import type { MakerApiFacts } from '../sdk/MakerApiFacts.ts'
import { TypeScriptDeclarationSerializer } from '../sdk/TypeScriptDeclarationSerializer.ts'
import { MakerPackage } from '../../bin/package-context.ts'

/**
 * @need implementation: impl-scaffold-complete
 */
interface ProjectScaffolderFiles {
  readonly templates: readonly string[]
  readonly sdk: readonly string[]
}

export class ProjectScaffolder {
  /**
   * 仅替换有闭合标记的模板段。原文缺少标记或标记不完整时在末尾追加。
   * @need implementation: impl-scaffold-complete
   */
  public static updateGuide(root: string, template: string): void {
    const path: string = resolve(root, 'AGENTS.md')
    const previous: string = existsSync(path) ? readFileSync(path, 'utf8') : ''
    const begin: string = '<!-- maker-ts:begin -->'
    const end: string = '<!-- maker-ts:end -->'
    let start: number = -1
    let finish: number = -1
    let offset: number = 0
    for (const line of previous.split('\n')) {
      const marker: string = line.endsWith('\r') ? line.slice(0, -1) : line
      if (marker === begin) start = offset
      if (marker === end && start >= 0) {
        finish = offset
        break
      }
      offset += line.length + 1
    }
    const block: string = template.trimEnd()
    const next: string =
      start >= 0 && finish >= 0
        ? previous.slice(0, start) + block + previous.slice(finish + end.length)
        : previous + (previous.length === 0 || previous.endsWith('\n') ? '' : '\n') + block + '\n'
    if (next !== previous) writeFileSync(path, next)
  }

  private readonly files: ProjectScaffolderFiles = {
    /**
     * @need implementation: impl-pnpm
     * @need implementation: impl-requirements-trace
     * @need implementation: impl-game-jscpd
     */
    templates: [
      '.project/project.json',
      '.maker/schemas/project.schema.json',
      '.project/settings.json',
      '.maker/schemas/settings.schema.json',
      '.project/i18n.json',
      '.maker/schemas/i18n.schema.json',
      '.project/resources.json',
      '.maker/schemas/resources.schema.json',
      'config/assets.ts',
      'config/tsconfig.json',
      'package.json',
      'eslint.config.ts',
      'package-lock.json',
      'src/main.ts',
      'test/main.test.ts',
      'test/project.test.ts',
      '.maker/environment.ts',
      '.maker/jscpd.json',
      '.maker/test.ts',
      'docs/requirements/index.rst',
      'docs/requirements/sources/game.rst',
      'docs/architecture/model.c4',
      'docs/requirements/ubproject.toml',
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
        'taptap-maker-local/references/dev-kit.md',
        'taptap-maker-local/references/diagnostics.md',
        'taptap-maker-local/references/git.md',
        'taptap-maker-local/references/initialize.md',
        'taptap-maker-local/references/preview-windows.md',
        'taptap-maker-local/references/preview.md',
        'taptap-maker-local/references/project.md',
        'taptap-maker-local/references/ui-motion.md',
        'taptap-maker-local/references/validation.md',
        'taptap-maker-plugin-lifecycle/SKILL.md',
        'taptap-maker-plugin-lifecycle/agents/openai.yaml',
        'ui-split/SKILL.md',
        'ui-split/scripts/prompts.json',
        'update-taptap-mcp/SKILL.md',
      ].map((file: string): string => '.agents/skills/' + file),
      '.gitattributes',
      '.githooks/pre-commit',
      'tsconfig.json',
      '.maker/tsconfig.json',
      '.githooks/tsconfig.json',
      'test/tsconfig.json',
      '.maker/vendor/LICENSE',
      '.maker/vendor/THIRD_PARTY_NOTICES.md',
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
      ].map((file: string): string => '.maker/examples/store/' + file),
      ...readdirSync(new URL('templates/game/.maker/types/ui/', MakerPackage.locate())).map(
        (file: string): string => '.maker/types/ui/' + file,
      ),
    ],
    sdk: ['src/sdk/MakerApiFacts.ts', 'src/sdk/maker-facts.ts', 'src/sdk/maker-sdk.lock.json'],
  }
  public async create(facts: MakerApiFacts): Promise<ReadonlyMap<string, string>> {
    const declarations: ReadonlyMap<string, string> = await this.declarations(facts)
    const files: Map<string, string> = new Map([
      ['.gitignore', readFileSync(MakerPackage.gameIgnore(), 'utf8').replaceAll('\r\n', '\n')],
      ['.githooks/check-index.ts', this.read('.githooks/check-index.ts')],
      ['tsconfig.node.json', this.read('templates/game/tsconfig.node.base.json')],
      ['config/AssetOptions.d.ts', this.read('src/compiler/AssetOptions.d.ts')],
      ['GLOSSARY.toml', this.read('GLOSSARY.toml')],
      ['.maker/types/maker-ui.d.ts', this.read('templates/game/.maker/types/maker-ui.d.ts')],
    ])
    for (const [path, content] of declarations) files.set(path, content)
    for (const name of readdirSync(new URL('src/sdk/facts/', MakerPackage.locate()))) {
      const path: string = 'src/sdk/facts/' + name
      files.set('.maker/sdk/' + path, this.read(path))
    }
    for (const path of this.files.templates) files.set(path, this.read('templates/game/' + path))
    for (const path of this.files.sdk) files.set('.maker/sdk/' + path, this.read(path))
    return files
  }
  public async declarations(facts: MakerApiFacts): Promise<ReadonlyMap<string, string>> {
    const reference: ApiReference = new ApiReference(facts)
    const files: Map<string, string> = new Map([
      ['.maker/types/maker-operators.d.ts', await reference.operators()],
    ])
    for (const [path, content] of await new TypeScriptDeclarationSerializer().serialize(facts))
      files.set('.maker/types/' + path, content)
    return files
  }
  private read(path: string): string {
    return readFileSync(new URL(path, MakerPackage.locate()), 'utf8').replaceAll('\r\n', '\n')
  }
}
