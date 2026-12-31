import { CheckedException, Option } from 'static-oop-for-aot'
import { existsSync, lstatSync } from 'node:fs'
import { extname, join } from 'node:path'

export class MakerDestinationError extends CheckedException {
  private readonly detail: string

  public constructor(detail: string) {
    super(detail)
    this.detail = detail
  }

  public override get name(): string {
    return 'MakerDestinationError'
  }

  public messageText(): string {
    return this.detail
  }
}

/**
 * --output 是本地选项。先于计费请求检查位置，写入时由官方素材登记使用同一路径。
 * @need implementation: impl-maker-workspace-commands
 */
export class MakerDestination {
  private constructor() {}

  /**
   * @throws {MakerDestinationError}
   */
  public static asset(root: string, path: string, directory: boolean, extension: string): string {
    const name: string = path.replaceAll('\\', '/')
    const parts: readonly string[] = name.split('/')
    MakerDestination.checkParts(parts)
    const current: string = MakerDestination.walk(root, name, parts)
    if (directory) MakerDestination.checkDirectory(current)
    else MakerDestination.checkFile(name, current, extension)
    return name
  }

  /**
   * @throws {MakerDestinationError}
   */
  private static checkParts(parts: readonly string[]): void {
    const head: Option<string> = Option.fromUndefined(parts[0])
    if (
      head.isNone() ||
      head.get() !== 'assets' ||
      parts.length < 2 ||
      parts.some((part: string): boolean => MakerDestination.badPart(part))
    )
      throw new MakerDestinationError('--output 请填写游戏根目录下的 assets/ 相对路径')
  }

  private static badPart(part: string): boolean {
    return (
      part.length === 0 ||
      part.startsWith('.') ||
      part.includes(':') ||
      part.endsWith(' ') ||
      part.endsWith('.')
    )
  }

  /**
   * @throws {MakerDestinationError}
   */
  private static walk(root: string, name: string, parts: readonly string[]): string {
    let current: string = root
    for (const part of parts) {
      current = join(current, part)
      if (existsSync(current) && lstatSync(current).isSymbolicLink())
        throw new MakerDestinationError('--output 路径包含链接 ' + name)
    }
    return current
  }

  /**
   * @throws {MakerDestinationError}
   */
  private static checkDirectory(current: string): void {
    if (existsSync(current) && !lstatSync(current).isDirectory())
      throw new MakerDestinationError('--output 需要模型目录')
  }

  /**
   * @throws {MakerDestinationError}
   */
  private static checkFile(name: string, current: string, extension: string): void {
    const ext: string = extname(name).toLowerCase()
    if (extension.length > 0 && ext !== extension)
      throw new MakerDestinationError('--output 文件扩展名应为 ' + extension)
    if (extension.length === 0 && !['.mp3', '.wav', '.ogg', '.pcm', '.m4a', '.aac'].includes(ext))
      throw new MakerDestinationError('--output 需要音频文件名')
    if (existsSync(current)) throw new MakerDestinationError('目标文件已存在 ' + name)
  }

  /**
   * @throws {MakerDestinationError}
   */
  public static selected(
    targetDir: string,
    destination: string,
    index: Option<number>,
    extension: string,
  ): string {
    const ext: string = extname(destination)
    const name: string =
      index.isSome() && index.value > 0
        ? destination.slice(0, -ext.length) + '-' + String(index.get() + 1) + ext
        : destination
    return MakerDestination.asset(targetDir, name, false, '.' + extension.toLowerCase())
  }
}
