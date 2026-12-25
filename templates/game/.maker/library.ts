import { createRequire } from 'node:module'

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

// 未绑定的离线构建与工程检查不加载 Maker。AOT 静态链接和 Node 模块缓存复用同一份产物。
export function makerLibrary(): MakerLibrary {
  return process.versions.bun
    ? require('./vendor/maker.bundle')
    : createRequire(import.meta.url)('./vendor/maker.bundle')
}
