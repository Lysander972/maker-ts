import { existsSync, lstatSync } from 'node:fs'
import { extname, join } from 'node:path'

/**
 * --output 是本地选项。先于计费请求检查位置，写入时由官方素材登记使用同一路径。
 * @need implementation: impl-maker-workspace-commands
 */
export function assetDestination(
  root: string,
  path: string,
  directory: boolean,
  extension: string,
): string {
  const name = path.replaceAll('\\', '/')
  const parts = name.split('/')
  if (
    parts[0] !== 'assets' ||
    parts.length < 2 ||
    parts.some(
      (p) => !p || p.startsWith('.') || p.includes(':') || p.endsWith(' ') || p.endsWith('.'),
    )
  )
    throw new Error('--output 请填写游戏根目录下的 assets/ 相对路径')
  let current = root
  for (const part of parts) {
    current = join(current, part)
    if (existsSync(current) && lstatSync(current).isSymbolicLink())
      throw new Error('--output 路径包含链接 ' + name)
  }
  if (directory) {
    if (existsSync(current) && !lstatSync(current).isDirectory())
      throw new Error('--output 需要模型目录')
  } else {
    const ext = extname(name).toLowerCase()
    if (extension && ext !== extension) throw new Error('--output 文件扩展名应为 ' + extension)
    if (!extension && !['.mp3', '.wav', '.ogg', '.pcm', '.m4a', '.aac'].includes(ext))
      throw new Error('--output 需要音频文件名')
    if (existsSync(current)) throw new Error('目标文件已存在 ' + name)
  }
  return name
}

export function selectedAssetPath({
  targetDir,
  destination,
  index,
  extension,
}: {
  targetDir: string
  destination: string
  index?: number
  extension: string
}): string {
  const ext = extname(destination)
  const name = index ? destination.slice(0, -ext.length) + '-' + (index + 1) + ext : destination
  return assetDestination(targetDir, name, false, '.' + extension.toLowerCase())
}
