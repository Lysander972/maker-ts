import ts from 'typescript'
import { existsSync } from 'node:fs'
import { z } from 'zod'
import prettier from 'prettier'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path'
import { StaticResources } from '../compiler/StaticResources.ts'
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
    const map: string = resolve(this.projectRoot, '.maker/ui-references', uiRelative)
    const source: UiJsonFile = this.compiler.importTsx(
      await readFile(uiFile, 'utf8'),
      project.root,
      uiRelative,
      new Set(
        existsSync(map) ? z.array(z.string()).parse(JSON.parse(await readFile(map, 'utf8'))) : [],
      ),
      new StaticResources(project),
    )
    const options: ts.CompilerOptions = {
      ...project.config.options,
      jsx: ts.JsxEmit.Preserve,
      noEmit: true,
    }
    const host: ts.CompilerHost = project.luaHost(options)
    const read: ts.CompilerHost['getSourceFile'] = host.getSourceFile.bind(host)
    host.getSourceFile = (
      file: string,
      version: Parameters<ts.CompilerHost['getSourceFile']>[1],
    ): ReturnType<ts.CompilerHost['getSourceFile']> =>
      resolve(file) === source.path
        ? ts.createSourceFile(file, source.contents, version, true, ts.ScriptKind.TSX)
        : read(file, version)
    const program: ts.Program = ts.createProgram(
      [...project.inputs(false), ...project.inputs(true), source.path],
      options,
      host,
    )
    const diagnostics: readonly ts.Diagnostic[] = program.getSemanticDiagnostics(
      program.getSourceFile(source.path),
    )
    if (diagnostics.length > 0) {
      for (const issue of diagnostics)
        console.error(uiFile + ' ' + ts.flattenDiagnosticMessageText(issue.messageText, '\n'))
      return 1
    }
    await mkdir(dirname(source.path), { recursive: true })
    await writeFile(
      source.path,
      await prettier.format(source.contents, {
        filepath: source.path,
        singleQuote: true,
        semi: false,
        printWidth: 100,
      }),
    )
    console.log('已导入 ' + uiFile + ' 到 ' + source.path)
    return 0
  }
}
