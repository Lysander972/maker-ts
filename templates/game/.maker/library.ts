import { createRequire } from 'node:module'

// @need implementation: impl-maker-workspace-commands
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
  runtime?: string
  screenshot_frame?: string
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
export interface SvgContract {
  usage: string
  flags: { flag: string; argument?: string }[]
}
interface MakerLibrary {
  readonly booleanOptions: ReadonlySet<string>
  declarations(): {
    ui: Record<string, string[]>
    canvas: Record<string, string[]>
    'project-check': Record<string, string[]>
    svg: Record<string, SvgContract>
  }
  descriptions: Record<string, () => Record<string, unknown>>
  PreviewOwner: new () => PreviewOwner
  invokeLocal(
    request: Request,
    dispatch: (task: WorkbenchTask, owner: PreviewOwner) => Promise<TaskResult>,
  ): Promise<void>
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
  runPatSet(request: Request, context: { json: true }): Promise<void>
  runInit(request: Request, context: { json: true; silent: true }): Promise<string>
  closeConsole(): Promise<void>
  listMakerTools(): Promise<{ tools: ToolSchema[] }>
  workspaceTool(
    name: string,
    input: Record<string, unknown>,
  ): Promise<{ isError?: boolean; content: { text: string }[] }>
  generateResourceMeta(
    input: { target_dir: string; paths: string[] },
    signal: AbortSignal,
  ): Promise<{ success: boolean }>
  inspectMakerProjectHealth(target: string, mode: 'status'): { status: string; issues: unknown[] }
  inspectMakerProjectInitialization(target: string): { status: string }
  previewInstallation(target: string): { install_state: string; executable?: string }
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

// 普通构建与工程检查不加载 Maker。AOT 静态链接和 Node 模块缓存复用同一份产物。
export function makerLibrary(): MakerLibrary {
  return process.versions.bun
    ? require('./vendor/maker.bundle')
    : createRequire(import.meta.url)('./vendor/maker.bundle')
}
