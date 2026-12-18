import type { LikeC4LanguageServices } from '@likec4/language-server'
import { Option } from 'effect'
import { relative } from 'node:path'
import ts from 'typescript'
import { z, type ZodSafeParseResult } from 'zod'
import type { Project, ProjectReader } from './CheckService.ts'

export interface ArchitectureModelSource {
  read(root: string): string
  matchesCliEntrypoint(root: string, entrypoint: string): boolean
}

interface ArchitectureTopology {
  readonly cliEntrypoint: string
  readonly sourcePaths: ReadonlyMap<string, string>
  readonly dependencies: ReadonlySet<string>
}

interface ArchitectureReadResult {
  readonly topology: Option.Option<ArchitectureTopology>
  readonly diagnostics: readonly string[]
}

interface OwnershipResult {
  readonly owners: ReadonlyMap<string, string>
  readonly diagnostics: readonly string[]
}

interface ArchitectureModelParts {
  readonly cliEntrypoint: Option.Option<string>
  readonly sourcePaths: ReadonlyMap<string, string>
  readonly diagnostics: readonly string[]
}

interface ArchitectureWorkspaceFolder {
  readonly name: string
  readonly uri: string
}

interface LikeC4ModelDiagnostic {
  readonly line: number
  readonly message: string
}

// @need implementation: impl-maker-c4-architecture
export class ArchitectureCheckService {
  private readonly projects: ProjectReader
  private readonly modelSource: ArchitectureModelSource

  public constructor(projects: ProjectReader, modelSource: ArchitectureModelSource) {
    this.projects = projects
    this.modelSource = modelSource
  }

  public async check(root: string): Promise<readonly string[]> {
    const model: ArchitectureReadResult = await this.readModel(this.modelSource.read(root))
    if (Option.isNone(model.topology)) return model.diagnostics
    const topology: ArchitectureTopology = model.topology.value
    const cliDiagnostics: readonly string[] = this.modelSource.matchesCliEntrypoint(
      root,
      topology.cliEntrypoint,
    )
      ? []
      : [`package.json:bin 必须只有 C4 声明的 CLI 入口 ${topology.cliEntrypoint}`]
    const project: Project = this.projects.read(root)
    const program: Option.Option<ts.Program> = project.program
    if (Option.isNone(program))
      return [
        ...model.diagnostics,
        ...cliDiagnostics,
        ...project.errors.map((error: ts.Diagnostic): string =>
          ArchitectureCheckService.formatDiagnostic(error),
        ),
      ]
    const compilerErrors: readonly ts.Diagnostic[] = [
      ...project.errors,
      ...ts.getPreEmitDiagnostics(program.value),
    ]
    if (compilerErrors.length > 0)
      return [
        ...model.diagnostics,
        ...cliDiagnostics,
        ...compilerErrors.map((error: ts.Diagnostic): string =>
          ArchitectureCheckService.formatDiagnostic(error),
        ),
      ]
    const sourceFiles: ts.SourceFile[] = ArchitectureCheckService.sourceFiles(root, program.value)
    const ownership: OwnershipResult = ArchitectureCheckService.owners(root, sourceFiles, topology)
    const actualDependencies: ReadonlySet<string> = ArchitectureCheckService.dependencies(
      root,
      sourceFiles,
      ownership.owners,
      program.value.getTypeChecker(),
    )
    return [
      ...model.diagnostics,
      ...cliDiagnostics,
      ...ownership.diagnostics,
      ...ArchitectureCheckService.edgeDiagnostics(topology.dependencies, actualDependencies),
    ].sort()
  }

  private async readModel(source: string): Promise<ArchitectureReadResult> {
    const likeC4: typeof import('@likec4/language-server') = await import('@likec4/language-server')
    const services: ReturnType<typeof likeC4.createLanguageServices> =
      likeC4.createLanguageServices()
    const {
      WorkspaceManager,
      LangiumDocuments,
      DocumentBuilder,
    }: typeof services.shared.workspace = services.shared.workspace
    const workspace: ArchitectureWorkspaceFolder = {
      name: 'architecture',
      uri: 'virtual:///workspace',
    }
    WorkspaceManager.initialize({
      capabilities: {},
      processId: null,
      rootUri: workspace.uri,
      workspaceFolders: [workspace],
    })
    await WorkspaceManager.initializeWorkspace([workspace])
    const document: Awaited<ReturnType<typeof LangiumDocuments.createDocument>> =
      LangiumDocuments.createDocument(
        WorkspaceManager.workspaceUri.with({ path: '/workspace/architecture/model.c4' }),
        source,
      )
    await DocumentBuilder.build([document], { validation: true })
    const languageServices: LikeC4LanguageServices = services.likec4.likec4.LanguageServices
    const errors: ReturnType<LikeC4LanguageServices['getErrors']> = languageServices.getErrors()
    const diagnostics: string[] = errors.map(
      (error: LikeC4ModelDiagnostic): string =>
        `architecture/model.c4:${String(error.line + 1)} ${error.message}`,
    )
    if (diagnostics.length > 0) return { topology: Option.none(), diagnostics }

    const model: Awaited<ReturnType<LikeC4LanguageServices['computedModel']>> =
      await languageServices.computedModel()
    return ArchitectureCheckService.topology(model)
  }

  private static topology(
    model: Awaited<ReturnType<LikeC4LanguageServices['computedModel']>>,
  ): ArchitectureReadResult {
    const parts: ArchitectureModelParts = ArchitectureCheckService.modelParts(model)
    const dependencies: Set<string> = ArchitectureCheckService.modelDependencies(
      model,
      new Set(parts.sourcePaths.keys()),
    )
    if (parts.diagnostics.length > 0 || Option.isNone(parts.cliEntrypoint))
      return { topology: Option.none(), diagnostics: parts.diagnostics }
    return {
      topology: Option.some({
        cliEntrypoint: parts.cliEntrypoint.value,
        sourcePaths: parts.sourcePaths,
        dependencies,
      }),
      diagnostics: parts.diagnostics,
    }
  }

  private static modelParts(
    model: Awaited<ReturnType<LikeC4LanguageServices['computedModel']>>,
  ): ArchitectureModelParts {
    const diagnostics: string[] = []
    const entrypoints: string[] = []
    const sourcePaths: Map<string, string> = new Map()
    for (const element of model.elements()) {
      if (element.id === 'maker') {
        const entrypoint: ZodSafeParseResult<string> = z
          .string()
          .safeParse(element.getMetadata('cliEntry'))
        if (entrypoint.success) entrypoints.push(entrypoint.data)
        else diagnostics.push('C4 根系统必须声明 metadata.cliEntry')
      }
      if (element.kind === 'container') {
        const sourcePath: ZodSafeParseResult<string> = z
          .string()
          .safeParse(element.getMetadata('sourcePath'))
        if (sourcePath.success) sourcePaths.set(element.id, sourcePath.data)
        else diagnostics.push(`${element.id}: C4 容器必须声明 metadata.sourcePath`)
      }
    }
    if (entrypoints.length !== 1)
      diagnostics.push(`C4 架构必须声明唯一 CLI 入口，当前为 ${String(entrypoints.length)} 个`)
    return {
      cliEntrypoint: Option.fromUndefinedOr(entrypoints[0]),
      sourcePaths,
      diagnostics,
    }
  }

  private static modelDependencies(
    model: Awaited<ReturnType<LikeC4LanguageServices['computedModel']>>,
    containerIds: ReadonlySet<string>,
  ): Set<string> {
    const dependencies: Set<string> = new Set()
    for (const relationship of model.relationships())
      if (containerIds.has(relationship.source.id) && containerIds.has(relationship.target.id))
        dependencies.add(`${relationship.source.id}->${relationship.target.id}`)
    return dependencies
  }

  private static sourceFiles(root: string, program: ts.Program): ts.SourceFile[] {
    return program.getSourceFiles().filter((source: ts.SourceFile): boolean => {
      const file: string = relative(root, source.fileName).replaceAll('\\', '/')
      return file.startsWith('src/')
    })
  }

  private static owners(
    root: string,
    sourceFiles: readonly ts.SourceFile[],
    topology: ArchitectureTopology,
  ): OwnershipResult {
    const owners: Map<string, string> = new Map()
    const ownedFiles: Map<string, string[]> = new Map(
      [...topology.sourcePaths.keys()].map((container: string): [string, string[]] => [
        container,
        [],
      ]),
    )
    const diagnostics: string[] = []
    for (const source of sourceFiles) {
      const file: string = relative(root, source.fileName).replaceAll('\\', '/')
      const matches: readonly [string, string][] = [...topology.sourcePaths].filter(
        ([, sourcePath]: [string, string]): boolean => file.startsWith(sourcePath + '/'),
      )
      if (matches.length !== 1) {
        diagnostics.push(
          `${file}: C4 源码必须且只能归属一个容器，当前匹配 ${String(matches.length)} 个`,
        )
        continue
      }
      const match: [string, string] = Option.getOrThrow(Option.fromUndefinedOr(matches.at(0)))
      owners.set(file, match[0])
      Option.getOrThrow(Option.fromUndefinedOr(ownedFiles.get(match[0]))).push(file)
    }
    for (const [container, files] of ownedFiles)
      if (files.length === 0)
        diagnostics.push(
          `${container}: C4 源码路径没有实际源码 ${Option.getOrThrow(Option.fromUndefinedOr(topology.sourcePaths.get(container)))}`,
        )
    return { owners, diagnostics }
  }

  private static dependencies(
    root: string,
    sourceFiles: readonly ts.SourceFile[],
    owners: ReadonlyMap<string, string>,
    checker: ts.TypeChecker,
  ): ReadonlySet<string> {
    const dependencies: Set<string> = new Set()
    for (const source of sourceFiles) {
      const sourcePath: string = relative(root, source.fileName).replaceAll('\\', '/')
      const sourceContainer: Option.Option<string> = Option.fromUndefinedOr(owners.get(sourcePath))
      if (Option.isNone(sourceContainer)) continue
      for (const specifier of ArchitectureCheckService.moduleSpecifiers(source)) {
        const declaration: Option.Option<ts.Declaration> = Option.fromUndefinedOr(
          checker.getSymbolAtLocation(specifier)?.declarations?.[0],
        )
        if (Option.isNone(declaration)) continue
        const targetPath: string = relative(
          root,
          declaration.value.getSourceFile().fileName,
        ).replaceAll('\\', '/')
        const targetContainer: Option.Option<string> = Option.fromUndefinedOr(
          owners.get(targetPath),
        )
        if (Option.isNone(targetContainer) || sourceContainer.value === targetContainer.value)
          continue
        dependencies.add(`${sourceContainer.value}->${targetContainer.value}`)
      }
    }
    return dependencies
  }

  private static moduleSpecifiers(source: ts.SourceFile): ts.StringLiteralLike[] {
    const specifiers: ts.StringLiteralLike[] = []
    const visit: (node: ts.Node) => void = (node: ts.Node): void => {
      const specifier: Option.Option<ts.StringLiteralLike> =
        ArchitectureCheckService.moduleSpecifier(node)
      if (Option.isSome(specifier)) specifiers.push(specifier.value)
      ts.forEachChild(node, visit)
    }
    visit(source)
    return specifiers
  }

  private static moduleSpecifier(node: ts.Node): Option.Option<ts.StringLiteralLike> {
    if (ts.isImportDeclaration(node) && ts.isStringLiteralLike(node.moduleSpecifier))
      return Option.some(node.moduleSpecifier)
    if (ts.isExportDeclaration(node)) {
      const exportSpecifier: Option.Option<ts.Expression> = Option.fromUndefinedOr(
        node.moduleSpecifier,
      )
      if (Option.isSome(exportSpecifier) && ts.isStringLiteralLike(exportSpecifier.value))
        return Option.some(exportSpecifier.value)
    }
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
      const argument: Option.Option<ts.Expression> = Option.fromUndefinedOr(node.arguments[0])
      if (Option.isSome(argument) && ts.isStringLiteralLike(argument.value))
        return Option.some(argument.value)
    }
    if (ts.isImportEqualsDeclaration(node) && ts.isExternalModuleReference(node.moduleReference)) {
      const expression: ts.Expression = Option.getOrThrow(
        Option.fromUndefinedOr(node.moduleReference.expression),
      )
      if (ts.isStringLiteralLike(expression)) return Option.some(expression)
    }
    return Option.none()
  }

  private static edgeDiagnostics(
    declared: ReadonlySet<string>,
    actual: ReadonlySet<string>,
  ): string[] {
    const diagnostics: string[] = []
    for (const dependency of actual)
      if (!declared.has(dependency))
        diagnostics.push(`${dependency}: TypeScript 导入边未在 architecture/model.c4 声明`)
    for (const dependency of declared)
      if (!actual.has(dependency))
        diagnostics.push(`${dependency}: architecture/model.c4 声明了不存在的 TypeScript 导入边`)
    return diagnostics
  }

  private static formatDiagnostic(diagnostic: ts.Diagnostic): string {
    return ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n')
  }
}
