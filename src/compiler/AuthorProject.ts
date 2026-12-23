import { Option } from 'effect'
import { existsSync } from 'node:fs'
import ts from 'typescript'
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path'

/**
 * @need implementation: impl-tsx-ui-json-transpiler
 */
export class AuthorProject {
  // 临时目录中的独立 Maker 工程自行管理脚本和官方库，普通临时文件仍需检查。
  public static isTemporaryProject(root: string, directory: string): boolean {
    const path: string = relative(resolve(root, '.tmp'), directory)
    return (
      path.length > 0 &&
      path !== '..' &&
      !path.startsWith('..' + sep) &&
      !isAbsolute(path) &&
      existsSync(resolve(directory, '.maker-mcp/config.json')) &&
      existsSync(resolve(directory, '.maker/ai-dev-kit-version.json'))
    )
  }
  /**
   * @need implementation: impl-case-run
   */
  public readonly target: string
  public readonly base: string
  public readonly virtualSources: Map<string, ts.SourceFile> = new Map()
  public readonly entry: string
  public readonly config: ts.ParsedCommandLine
  public readonly root: string
  private readonly pages: Map<string, ts.SourceFile> = new Map()
  public page(file: string): ts.SourceFile {
    const key: string = resolve(file)
    const current: Option.Option<ts.SourceFile> = Option.fromUndefinedOr(this.pages.get(key))
    if (Option.isSome(current)) return current.value
    const source: ts.SourceFile = ts.createSourceFile(
      file,
      Option.getOrThrow(Option.fromUndefinedOr(this.system.readFile(file))),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    )
    this.pages.set(key, source)
    return source
  }
  private readonly system: ts.System = ts.sys
  /** @fallback 未指定 rootDir 时，以配置文件所在目录为源码根目录。 */
  public constructor(
    configFile: string,
    public readonly scenario: string = '',
  ) {
    const base: string = dirname(resolve(configFile))
    this.base = base
    this.target = resolve(base, 'build-artifacts')
    const source: ts.JsonSourceFile = ts.readJsonConfigFile(
      resolve(configFile),
      this.system.readFile.bind(this.system),
    )
    this.config = ts.parseJsonSourceFileConfigFileContent(
      source,
      {
        ...this.system,
        readDirectory: (
          ...[dir, extensions, excludes, includes, depth]: Parameters<ts.System['readDirectory']>
        ): string[] =>
          this.system.readDirectory(
            dir,
            extensions,
            [
              ...(Option.isNone(Option.fromUndefinedOr(excludes))
                ? ['node_modules', 'bower_components', 'jspm_packages']
                : Option.getOrThrow(Option.fromUndefinedOr(excludes))),
              this.target,
            ],
            includes,
            depth,
          ),
      },
      base,
    )
    this.root = resolve(
      base,
      Option.getOrElse(Option.fromUndefinedOr(this.config.options.rootDir), (): string => '.'),
    )
    this.entry =
      scenario === '' ? resolve(this.root, 'main.ts') : resolve(base, 'test', scenario + '.ts')
  }
  public outside(directory: string, file: string): boolean {
    const path: string = relative(directory, file)
    return path === '..' || path.startsWith('..' + sep) || isAbsolute(path)
  }
  public inputs(ui: boolean): string[] {
    return this.config.fileNames.filter(
      (file: string): boolean => file.endsWith('.tsx') === ui && this.outside(this.target, file),
    )
  }
  public uiResource(file: string): string {
    return 'ui/' + relative(this.root, file).slice(0, -4).split(sep).join('/') + '.ui.json'
  }
  public luaHost(options: ts.CompilerOptions): ts.CompilerHost {
    const host: ts.CompilerHost = ts.createCompilerHost(options, true)
    const allowed: (file: string) => boolean = (file: string): boolean =>
      this.outside(this.target, file)
    return {
      ...host,
      fileExists: (file: string): boolean =>
        allowed(file) && (this.virtualSources.has(resolve(file)) || host.fileExists(file)),
      readFile: (file: string): ReturnType<ts.CompilerHost['readFile']> =>
        this.virtualSources.has(resolve(file))
          ? this.virtualSources.get(resolve(file))?.text
          : allowed(file)
            ? host.readFile(file)
            : undefined,
      getSourceFile: (
        ...[file, version]: Parameters<ts.CompilerHost['getSourceFile']>
      ): ReturnType<ts.CompilerHost['getSourceFile']> =>
        this.virtualSources.has(resolve(file))
          ? this.virtualSources.get(resolve(file))
          : allowed(file)
            ? file.endsWith('.tsx')
              ? this.page(file)
              : host.getSourceFile(file, version)
            : undefined,
    }
  }
}
