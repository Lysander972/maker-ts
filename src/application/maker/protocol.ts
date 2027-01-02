import type { DevKitSource } from '../../sdk/DevKit.ts'
import { Option } from 'static-oop-for-aot'
export interface MakerProxyManager {
  closeAll(): Promise<void>
}
/**
 * @need implementation: impl-maker-workspace-commands
 */
export interface ToolSchema {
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
  readonly onOutput?: (message: string) => void
  readonly onProgress?: (progress: unknown) => void
}

export interface TaskResult {
  ok: boolean
  summary?: string
  code?: number
  process_alive?: boolean
  error?: string
  errors?: string[]
  logs?: CommandLog[]
  [key: string]: unknown
}
export interface PreviewOwner {
  close(): Promise<void>
}
export interface MakerLibrary {
  PreviewOwner: new () => PreviewOwner
  getCloudGitStatus(appId: string): Promise<{
    head: string
    branch: string
    files: CloudFile[]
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
  runInit(this: void, request: Request, context: { json: true; silent: true }): Promise<string>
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
    issues: HealthIssue[]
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

export interface LocalOutput {
  write(value: unknown): void
}

export interface CanvasCharacterOptions {
  readonly target_dir?: string | undefined
  readonly q?: string | undefined
  readonly with_lines?: boolean | undefined
}

export interface MakerLibraryExports
  extends
    DevKitSource,
    Omit<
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

/** 官方 Maker 工具声明决定请求键，parseArgs 直接读写这些对象。 */
export type Values = Record<string, unknown>
/**
 * @need implementation: impl-maker-workspace-commands
 */
export interface Field {
  label: string
  description: string
  required: boolean
  multiple: boolean
  choices: readonly string[]
  number: boolean
  target: string
  negative: boolean
}

export type Fields = Record<string, Field>
export interface PreviewProject {
  entry?: string
  'entry@client'?: string
  'entry@server'?: string
}
export interface PreviewArguments {
  scriptsPath: string
  entry?: string
  entry_client?: string
  entry_server?: string
}
export interface MetadataResult {
  path: string
  status: string
  metaPath?: string
  uuid?: string
}

export type ExitCode = number | null
export type ExitSignal = NodeJS.Signals | null

export interface ProjectMetadata {
  readonly author?: object
  readonly project_id?: string
  readonly taptap_publish?: object
}

/**
 * @need implementation: impl-cloud-workflow
 */
export interface Failure {
  category: string
  message: string
}
export interface Phase {
  result: string
  errors: Failure[]
}
export interface Summary {
  lua_errors: number
  js_errors?: number
  resource_errors: number
  engine_errors: number
  total_errors: number
}
export interface ValidationReport {
  result: string
  frames_completed: number
  phases: Record<string, Phase>
  summary: Summary
  test_result?: string
  missing_resources: import('zod').z.util.JSONType[]
  missing_engine_resources?: import('zod').z.util.JSONType[]
}
export interface RuntimeArguments {
  case: string
  built: boolean
  scenario: string
  frames?: string
  width?: string
  height?: string
  expect: string[]
  json: boolean
  runtime: string
  network: boolean
  'screenshot-frame'?: string
}

export type ToolResponse = Awaited<ReturnType<MakerLibrary['workspaceTool']>>
export interface WorkspaceStatus extends ReturnType<MakerLibrary['inspectMakerProjectHealth']> {
  initialization: ReturnType<MakerLibrary['inspectMakerProjectInitialization']>
  appId: string
  residue: string[]
  cloud: boolean
  version: string
  engine: string
  workspace: boolean
  diff: string[]
}
export interface ServiceRequest {
  payload: Values
  destination: Option<string>
}
export interface ServiceResult {
  readonly ok: boolean
  readonly summary: string
}
export interface WorkspaceCommit {
  ok: boolean
  pushed: boolean
  committed: boolean
  summary: string
}
export interface SourceMapReceiver {
  receive(maps: ReadonlyMap<string, string>): void
}
export interface ProjectRunner {
  commit(root: string, message: string): WorkspaceCommit
  build(directory: string, receive: Option<SourceMapReceiver>): Promise<number>
  check(root: string): Promise<number>
  sourceMaps(directory: string): ReadonlyMap<string, string>
}
export interface CloudFile {
  path: string
  indexStatus: string
  worktreeStatus: string
}
export interface CommandLog {
  cursor: number
  text: string
}
export interface HealthIssue {
  path: string
  message: string
}

/** 将 Option 转为上游接口约定的位置参数。
 * @need implementation: impl-maker-workspace-commands
 */
export class MakerCalls {
  private constructor() {}
  public static output({ onOutput }: WorkbenchTask): Option<(message: string) => void> {
    return Option.fromUndefined(onOutput)
  }
  public static preview(
    lib: MakerLibrary,
    action: string,
    options: Values,
    signal: Option<AbortSignal>,
    session: Option<PreviewOwner>,
    output: Option<(message: string) => void>,
    task: Option<WorkbenchTask>,
    translate: (value: string) => string,
  ): Promise<TaskResult> {
    return lib.executePreviewOperation(
      action === 'update' ? 'install' : action,
      options,
      signal.toUndefined(),
      session.toUndefined(),
      output
        .map(
          (write: (message: string) => void): ((message: string) => void) =>
            (message: string): void => {
              write(translate(message))
            },
        )
        .toUndefined(),
      [],
      task
        .flatMap(
          ({ onProgress }: WorkbenchTask): Option<NonNullable<WorkbenchTask['onProgress']>> =>
            Option.fromUndefined(onProgress),
        )
        .toUndefined(),
    )
  }
  public static qrcode(
    lib: MakerLibrary,
    target: string,
    task: WorkbenchTask,
  ): Promise<TaskResult> {
    return lib.executeQrcodeCommand(target, task.confirmedOrientation, undefined, task)
  }
  public static callTool(
    lib: MakerLibrary,
    tool: string,
    request: Values,
    destination: Option<string>,
  ): ReturnType<MakerLibrary['workspaceTool']> {
    return lib.workspaceTool(tool, request, destination.toUndefined())
  }
}
