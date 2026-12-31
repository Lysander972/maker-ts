import { createRequire } from 'node:module'
import { realpathSync } from 'node:fs'
import { ValidationResources } from '../maker-web.ts'
import { MakerPackage } from '../package-context.ts'
import { CheckedException, Dict, Option } from 'static-oop-for-aot'
import { z } from 'zod'
import { MakerProxy, type MakerProxyManager } from './proxy.ts'

/**
 * @need implementation: impl-maker-workspace-commands
 */
interface ToolSchema {
  name: string
  inputSchema: {
    type: string
    properties: Record<string, unknown>
    required?: string[]
  }
}

export interface ValidationOptions {
  entry: string
  mode: string
  validate_frames: string
  nosound: boolean
  network?: boolean
  runtime?: string
  screenshot_frame?: string
  case_root?: string
  width?: string
  height?: string
}

export interface Request {
  command: string[]
  positionals: string[]
  options: Record<string, unknown>
}

export interface WorkbenchTask {
  project: string
  action: string
  signal?: AbortSignal
  confirmedOrientation?: string
  publication?: Record<string, unknown>
  confirmedBuild?: boolean
  previewTarget?: string
  previewAuthMode?: string
  onOutput?(message: string): void
  onProgress?(progress: unknown): void
}

export interface TaskResult {
  ok: boolean
  error?: string
  errors?: string[]
  logs?: { cursor: number; text: string }[]
  [key: string]: unknown
}
export interface PreviewOwner {
  close(): Promise<void>
}
interface MakerLibrary {
  PreviewOwner: new () => PreviewOwner
  getCloudGitStatus(appId: string): Promise<{
    head: string
    branch: string
    files: { path: string; indexStatus: string; worktreeStatus: string }[]
  }>
  getCloudGitDiff(
    appId: string,
    options: { path: string; staged: boolean },
  ): Promise<{ patch: string }>
  commitCloudGit(
    appId: string,
    input: { message: string; paths: string[]; expectedHead: string },
  ): Promise<{ commitSha: string }>
  submitWorkspace(
    directory: string,
    options: { message: string },
  ): Promise<{
    committed: boolean
    pushed: boolean
    failure?: { classification: string; message: string; nextAction: string }
  }>
  invokeLocal(request: Request, write: (value: unknown) => void): Promise<void>
  createConsoleExecutor(options: {
    previewOwner: PreviewOwner
    dispatch: (task: WorkbenchTask, owner: PreviewOwner) => Promise<TaskResult>
  }): (task: WorkbenchTask) => Promise<TaskResult>
  executePreviewOperation(
    action: string,
    options: Record<string, unknown>,
    signal?: AbortSignal,
    owner?: PreviewOwner,
    onOutput?: WorkbenchTask['onOutput'],
    positionals?: string[],
    onProgress?: WorkbenchTask['onProgress'],
  ): Promise<TaskResult>
  executeQrcodeCommand(
    target: string,
    orientation: WorkbenchTask['confirmedOrientation'],
    injected: undefined,
    choices: WorkbenchTask,
  ): Promise<TaskResult>
  readonly version: string
  parseArgs(argv: string[]): Request
  runPatSet(request: Request, context: { json: true; silent: true }): Promise<void>
  runInit(request: Request, context: { json: true; silent: true }): Promise<string>
  listMakerTools(): Promise<{ tools: ToolSchema[] }>
  workspaceTool(
    name: string,
    input: Record<string, unknown>,
    destination?: string,
  ): Promise<{
    isError?: boolean
    content: { type?: string; text?: string }[]
    structuredContent?: unknown
  }>
  buildPreview(
    target: string,
    options: { scriptsPath: string; entry?: string; entryClient?: string; entryServer?: string },
  ): Promise<unknown>
  generateResourceMeta(
    input: { target_dir: string; paths: string[] },
    signal: AbortSignal,
  ): Promise<{ success: boolean; results: { path: string; status: string }[] }>
  prepareWorkspaceArgs(request: {
    toolName: string
    targetDir: string
    args: Record<string, unknown>
  }): Promise<Record<string, unknown>>
  saveWorkspaceResult(request: {
    toolName: string
    targetDir: string
    destination?: string
    fetchImpl?: typeof fetch
    result: { content: { type: string; text: string }[] }
  }): Promise<{ content: { text: string }[] }>
  inspectMakerProjectHealth(
    target: string,
    mode: 'status',
  ): {
    status: string
    issues: { path: string; message: string }[]
    canBuild: boolean
    canGenerateTestQrcode: boolean
  }
  inspectMakerProjectInitialization(target: string): {
    status: string
    missingFields?: string[]
    error?: string
  }
  previewInstallation(target: string): { install_state: string; executable?: string }
  webRuntimeInstallation(): {
    install_state: string
    directory?: string
    version?: string
    client_hash?: string
  }
  validationResources(project: string, web: string): string
  previewSession(project: string): { target?: string }
  runSkillValidation(
    target: string,
    options: ValidationOptions,
    signal: AbortSignal,
  ): Promise<{
    ok: boolean
    run_id: string
    evidence_directory: string
    error?: string
    report?: { result: string; phases: unknown }
  }>
}

interface MakerLibraryRuntime {
  readonly CheckedException: typeof CheckedException
  readonly Dict: typeof Dict
  readonly Option: typeof Option
}

interface LocalOutput {
  write(value: unknown): void
}

interface CanvasCharacterOptions {
  readonly target_dir?: string | undefined
  readonly q?: string | undefined
  readonly with_lines?: boolean | undefined
}

interface MakerLibraryExports extends Omit<
  MakerLibrary,
  'invokeLocal' | 'workspaceTool' | 'buildPreview' | 'previewSession' | 'validationResources'
> {
  readPreviewRecord(project: string): { readonly target?: string } | undefined
  createMakerRemoteProxyManager(): MakerProxyManager
  invokeMaker(
    name: string,
    input: Record<string, unknown>,
    manager: MakerProxyManager,
    destination?: string,
  ): ReturnType<MakerLibrary['workspaceTool']>
  runRemoteBuildCurrentDirectory(
    options: Parameters<MakerLibrary['buildPreview']>[1] & {
      remoteProxyManager: MakerProxyManager
    },
    target: string,
  ): Promise<unknown>
  runApps(request: Request, output: LocalOutput): Promise<void>
  runLogsWatch(request: Request, output: LocalOutput): Promise<void>
  queryCharacters(target?: string, query?: string, withLines?: boolean): unknown
}

interface MakerLibraryBundle {
  create(runtime: MakerLibraryRuntime): MakerLibraryExports
}

/**
 * @need implementation: impl-maker-workspace-commands
 */
class MakerLocalOperations {
  private constructor() {}

  private static readonly characterOptions: z.ZodType<CanvasCharacterOptions> = z.object({
    target_dir: z.string().optional(),
    q: z.string().optional(),
    with_lines: z.boolean().optional(),
  })

  public static async run(
    library: MakerLibraryExports,
    request: Request,
    output: LocalOutput,
  ): Promise<void> {
    const name: string = request.command.join(' ')
    if (name === 'apps') return library.runApps(request, output)
    if (name === 'logs watch') return library.runLogsWatch(request, output)
    if (name !== 'canvas audio-characters') throw new Error('未公开的 Maker 操作')
    const options: CanvasCharacterOptions = MakerLocalOperations.characterOptions.parse(
      request.options,
    )
    output.write(library.queryCharacters(options.target_dir, options.q, options.with_lines))
  }
}

// 未绑定的离线构建与工程检查不加载 Maker。
let loaded: Option<MakerLibrary> = Option.None()

export function makerLibrary(): MakerLibrary {
  if (loaded.isSome()) return loaded.value
  const bundle: MakerLibraryBundle = process.versions.bun
    ? require('../../templates/game/.maker/vendor/maker.bundle')
    : createRequire(new URL('package.json', MakerPackage.locate()))(
        './templates/game/.maker/vendor/maker.bundle',
      )
  const upstream: MakerLibraryExports = bundle.create({ CheckedException, Dict, Option })
  const library: MakerLibrary = {
    ...upstream,
    validationResources(project: string, web: string): string {
      return ValidationResources.select(
        Option.fromUndefined(upstream.previewInstallation(project).executable),
        web,
      )
    },
    previewSession(project: string): { target?: string } {
      const record = upstream.readPreviewRecord(realpathSync.native(project))
      return record?.target === undefined ? {} : { target: record.target }
    },
    workspaceTool(
      name: string,
      input: Record<string, unknown>,
      destination?: string,
    ): ReturnType<MakerLibrary['workspaceTool']> {
      return MakerProxy.run(
        upstream.createMakerRemoteProxyManager(),
        (manager: MakerProxyManager) => upstream.invokeMaker(name, input, manager, destination),
      )
    },
    buildPreview(
      target: string,
      options: Parameters<MakerLibrary['buildPreview']>[1],
    ): Promise<unknown> {
      return MakerProxy.run(
        upstream.createMakerRemoteProxyManager(),
        (remoteProxyManager: MakerProxyManager) =>
          upstream.runRemoteBuildCurrentDirectory({ ...options, remoteProxyManager }, target),
      )
    },
    invokeLocal(request: Request, write: (value: unknown) => void): Promise<void> {
      return MakerLocalOperations.run(upstream, request, { write })
    },
  }
  loaded = Option.Some(library)
  return library
}
