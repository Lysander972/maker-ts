import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path'
import { AuthorProject } from '../compiler/AuthorProject.ts'
import { UiTsxCompiler, type UiJsonFile } from '../compiler/UiTsxCompiler.ts'

// @need implementation: impl-tsx-ui-json-transpiler
export class ImportUiCommand {
  private readonly projectRoot: string
  private readonly compiler: UiTsxCompiler = new UiTsxCompiler()

  public constructor(projectRoot: string) {
    this.projectRoot = projectRoot
  }

  public async run(args: readonly string[]): Promise<number> {
    const file: string = args.slice(1).join('')
    const target: string = resolve(this.projectRoot, 'build-artifacts')
    const uiRoot: string = resolve(target, 'assets/ui')
    const uiFile: string = resolve(target, file)
    const uiRelative: string = relative(uiRoot, uiFile)
    if (
      args.length !== 2 ||
      args[0] !== 'import' ||
      !file.endsWith('.ui.json') ||
      uiRelative === '..' ||
      uiRelative.startsWith('..' + sep) ||
      isAbsolute(uiRelative)
    ) {
      console.error('用法 maker-tool import assets/ui/<相对路径>.ui.json')
      return 2
    }
    const project: AuthorProject = new AuthorProject(resolve(this.projectRoot, 'tsconfig.json'))
    const source: UiJsonFile = this.compiler.importTsx(
      await readFile(uiFile, 'utf8'),
      uiFile,
      project.root,
      uiRelative,
    )
    await mkdir(dirname(source.path), { recursive: true })
    await writeFile(source.path, source.contents)
    console.log('已导入 ' + uiFile + ' 到 ' + source.path)
    return 0
  }
}
