import { Option } from 'static-oop-for-aot'
import assert from 'node:assert/strict'
import { hash } from 'node:crypto'
import { existsSync, readdirSync } from 'node:fs'
import { AssetError } from './AssetConfig.ts'
import ts from 'typescript'
import { basename, extname, dirname, isAbsolute, relative, resolve, sep } from 'node:path'

export interface TypeCheck {
  readonly program: ts.Program
  readonly diagnostics: readonly ts.Diagnostic[]
}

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
  public readonly scripts: string
  public readonly builtAssets: string
  public readonly base: string
  public readonly libraries: Set<string> = new Set()
  public readonly virtualSources: Map<string, ts.SourceFile> = new Map()
  public readonly entry: string
  public readonly config: ts.ParsedCommandLine
  public readonly root: string
  public readonly scenario: string
  private readonly pages: Map<string, ts.SourceFile> = new Map()
  public page(file: string): ts.SourceFile {
    const key: string = resolve(file)
    const current: Option<ts.SourceFile> = Option.fromUndefined(this.pages.get(key))
    if (current.isSome()) return current.value
    const text: Option<string> = Option.fromUndefined(this.virtualSources.get(key))
      .map((source: ts.SourceFile): string => source.text)
      .orElse(Option.fromUndefined(this.system.readFile(file)))
    assert.ok(text.isSome())
    const source: ts.SourceFile = ts.createLanguageServiceSourceFile(
      file,
      ts.ScriptSnapshot.fromString(text.value),
      ts.ScriptTarget.Latest,
      hash('sha256', text.value),
      true,
      ts.ScriptKind.TSX,
    )
    this.pages.set(key, source)
    return source
  }
  private readonly system: ts.System = ts.sys
  /** @fallback 未指定 rootDir 时，以配置文件所在目录为源码根目录。 */
  public constructor(configFile: string, scenario: string = '') {
    this.scenario = scenario
    const base: string = dirname(resolve(configFile))
    this.base = base
    this.scripts = resolve(base, 'scripts')
    this.builtAssets = resolve(base, 'built-assets')
    const source: ts.JsonSourceFile = ts.readJsonConfigFile(
      resolve(configFile),
      this.system.readFile.bind(this.system),
    )
    this.config = ts.parseJsonSourceFileConfigFileContent(
      source,
      {
        ...this.system,
        readDirectory: (...args: Parameters<ts.System['readDirectory']>): string[] => {
          const directoryArgs: Parameters<ts.System['readDirectory']> = [...args]
          directoryArgs[2] = [
            ...Option.fromUndefined(args[2]).getOr([
              'node_modules',
              'bower_components',
              'jspm_packages',
            ]),
            this.scripts,
            this.builtAssets,
          ]
          return this.system.readDirectory(...directoryArgs)
        },
      },
      base,
      undefined,
      source.fileName,
    )
    this.root = resolve(base, Option.fromUndefined(this.config.options.rootDir).getOr('.'))
    this.entry =
      scenario === '' ? resolve(this.root, 'main.ts') : resolve(base, 'test', scenario + '.ts')
  }
  public outside(directory: string, file: string): boolean {
    const path: string = relative(directory, file)
    return path === '..' || path.startsWith('..' + sep) || isAbsolute(path)
  }
  /**
   * @need implementation: impl-build-artifact-agents
   * 作者文件必须放在规定的目录。
   * @throws {AssetError}
   */
  public checkLayout(translations: string = resolve(this.base, 'i18n')): void {
    if (this.root !== resolve(this.base, 'src'))
      throw new AssetError('tsconfig.json', 'rootDir 必须为 src/')
    this.checkDirectory('', translations)
  }
  /**
   * 检查未被 tsconfig 收录的文件。
   * @throws {AssetError}
   */
  private checkDirectory(dir: string, translations: string): void {
    for (const entry of readdirSync(resolve(this.base, dir), { withFileTypes: true })) {
      const file: string = dir + entry.name
      if (entry.isFile() && file.endsWith('.json') && resolve(this.base, dir) === translations)
        continue
      if (entry.isDirectory()) {
        if (
          ['node_modules', 'bower_components', 'jspm_packages', '.git'].includes(entry.name) ||
          (entry.name.startsWith('.') && file !== '.project') ||
          [
            'scripts',
            'built-assets',
            'tools',
            '_build',
            'docs',
            'dist',
            'logs',
            'coverage',
          ].includes(file)
        )
          continue
        this.checkDirectory(file + '/', translations)
      } else if (entry.isFile() && !entry.name.startsWith('.')) this.checkPath(file)
    }
  }
  /**
   * 作者文件归属错误。
   * @throws {AssetError}
   */
  private checkPath(file: string): void {
    // 根目录 ESLint flat config 是工程配置，由 ESLint 发现和加载。
    if (
      file.endsWith('.d.ts') ||
      [
        'config/assets.ts',
        'config/image-lock.json',
        'eslint.config.ts',
        'eslint.config.mts',
        'eslint.config.cts',
        'eslint.config.js',
        'eslint.config.mjs',
        'eslint.config.cjs',
      ].includes(file)
    )
      return
    const ext: string = extname(file).toLowerCase()
    if (['.ts', '.tsx', '.mts', '.cts', '.js', '.mjs', '.cjs', '.jsx'].includes(ext)) {
      if (file.startsWith('test/')) return
      const name: string = file.slice(0, -ext.length)
      if (
        name.endsWith('.test') ||
        name.endsWith('.spec') ||
        file.includes('/__tests__/') ||
        file.startsWith('src/test/')
      )
        throw new AssetError(file, '测试必须放在 test/')
      if (!file.startsWith('src/'))
        throw new AssetError(file, '游戏逻辑必须放在 src/，测试必须放在 test/')
      return
    }
    if (file.startsWith('assets/') || file.startsWith('test/fixtures/')) return
    if (file.startsWith('.project/') && ext === '.json') return
    const name: string = basename(file)
    if (
      [
        'package.json',
        'package-lock.json',
        'npm-shrinkwrap.json',
        'maker.json',
        'config/image-lock.json',
        'jsconfig.json',
        'tsconfig.json',
      ].includes(name) ||
      (name.startsWith('tsconfig.') && name.endsWith('.json'))
    )
      return
    if (AuthorProject.assetExtensions.has(ext))
      throw new AssetError(file, '游戏资产必须放在 assets/')
  }
  private static readonly assetExtensions: ReadonlySet<string> = new Set(
    'png webp jpg jpeg gif bmp dds svg tga ktx ktx2 wav ogg mp3 m4a flac mp4 webm glb gltf fbx obj mdl ani xml atlas ttf otf bin txt csv fsm blendspace json jsonc skel scene prefab material'
      .split(' ')
      .map((ext: string): string => '.' + ext),
  )
  public isOutput(file: string): boolean {
    return !this.outside(this.scripts, file) || !this.outside(this.builtAssets, file)
  }
  public inputs(ui: boolean): string[] {
    return this.config.fileNames.filter(
      (file: string): boolean => file.endsWith('.tsx') === ui && !this.isOutput(file),
    )
  }
  public uiResource(file: string): string {
    return 'ui/' + relative(this.root, file).slice(0, -4).split(sep).join('/') + '.ui.json'
  }
  /**
   * @need implementation: impl-tool-cache
   */
  public static typeCheck(
    rootNames: readonly string[],
    options: ts.CompilerOptions,
    host: ts.CompilerHost,
  ): TypeCheck {
    const builder: ts.EmitAndSemanticDiagnosticsBuilderProgram = ts.createIncrementalProgram({
      rootNames,
      options: { incremental: true, ...options, noEmit: true },
      host,
    })
    const diagnostics: readonly ts.Diagnostic[] = ts.sortAndDeduplicateDiagnostics([
      ...builder.getConfigFileParsingDiagnostics(),
      ...builder.getOptionsDiagnostics(),
      ...builder.getSyntacticDiagnostics(),
      ...builder.getGlobalDiagnostics(),
      ...builder.getSemanticDiagnostics(),
      ...(Option.fromUndefined(options.declaration).getOr(false) ||
      Option.fromUndefined(options.composite).getOr(false)
        ? builder.getDeclarationDiagnostics()
        : []),
    ])
    const buildInfo: Option<string> = Option.fromUndefined(
      ts.getTsBuildInfoEmitOutputFilePath(builder.getCompilerOptions()),
    )
    // noEmit 下由 TypeScript 自行决定是否更新构建信息。
    if (
      buildInfo.isSome() &&
      Option.fromUndefined(process.permission)
        .map((permission: NodeJS.ProcessPermission): boolean =>
          permission.has('fs.write', buildInfo.value),
        )
        .getOr(true)
    )
      builder.emit()
    return { program: builder.getProgram(), diagnostics }
  }

  /**
   * @need implementation: impl-tool-cache
   */
  public luaHost(options: ts.CompilerOptions): ts.CompilerHost {
    const allowed = (file: string): boolean => !this.isOutput(file)
    const directories: Set<string> = new Set()
    for (const file of this.virtualSources.keys()) {
      let folder: string = dirname(file)
      while (!this.outside(this.root, folder) && folder !== this.root) {
        directories.add(folder)
        folder = dirname(folder)
      }
    }
    const host: ts.CompilerHost = ts.createIncrementalCompilerHost(options, {
      ...this.system,
      directoryExists: (path: string): boolean =>
        directories.has(resolve(path)) || this.system.directoryExists(path),
      fileExists: (file: string): boolean =>
        allowed(file) && (this.virtualSources.has(resolve(file)) || this.system.fileExists(file)),
      readFile: (file: string): ReturnType<ts.System['readFile']> => {
        if (!allowed(file)) return undefined
        const key: string = resolve(file)
        const source: Option<ts.SourceFile> = Option.fromUndefined(this.virtualSources.get(key))
        if (source.isSome()) return source.value.text
        const disk: Option<string> = Option.fromUndefined(this.system.readFile(file))
        if (disk.isSome()) return disk.value
        return undefined
      },
    })
    return {
      ...host,
      getSourceFile: (
        ...args: Parameters<ts.CompilerHost['getSourceFile']>
      ): ReturnType<ts.CompilerHost['getSourceFile']> => {
        if (args[0].endsWith('.tsx') && allowed(args[0])) return this.page(args[0])
        const source: Option<ts.SourceFile> = Option.fromUndefined(host.getSourceFile(...args))
        if (source.isSome()) return source.value
        return undefined
      },
    }
  }
}
