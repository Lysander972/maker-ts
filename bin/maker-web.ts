import {
  symlinkSync,
  existsSync,
  mkdirSync,
  readdirSync,
  realpathSync,
  renameSync,
  rmSync,
} from 'node:fs'
import { dirname, join, relative, sep } from 'node:path'
import { Option } from 'static-oop-for-aot'
import { z } from 'zod'

/**
 * @need implementation: impl-case-run
 */
export function missingValidationResources(root: string) {
  return [
    'Autoload/CoreData.pak',
    'Autoload/Data.pak',
    'Autoload/Res.pak',
    'Res/Fonts/MiSans-Regular.ttf',
  ].filter((file) => !existsSync(join(root, file)))
}

function validationResourcesReady(root: string): boolean {
  return missingValidationResources(root).length === 0
}

/**
 * @need implementation: impl-maker-workspace-commands
 */
export class ValidationResources {
  private constructor() {}

  public static native(executable: Option<string>): Option<string> {
    return executable.map(dirname).filter(validationResourcesReady)
  }

  public static select(executable: Option<string>, web: string): string {
    const native: Option<string> = ValidationResources.native(executable)
    if (native.isSome()) return native.value
    const directory: string = join(web, 'validation')
    return validationResourcesReady(directory) ? directory : ''
  }
}

/**
 * @need implementation: impl-maker-workspace-commands
 * @need implementation: impl-case-run
 */
export async function installValidationResources(
  root: string,
  signal: AbortSignal,
  engineCdn: string,
  download: (
    url: string,
    path: string,
    options: { signal: AbortSignal; expectedSize: number },
  ) => Promise<unknown>,
  assetName: (file: FontAsset) => string,
  extract: (directory: string) => Promise<void>,
) {
  const target = join(root, 'validation')
  if (validationResourcesReady(target)) return
  const staging = join(root, 'validation-install')
  const fonts = join(staging, 'Res/Fonts')
  rmSync(staging, { recursive: true, force: true })
  mkdirSync(fonts, { recursive: true })
  try {
    await extract(staging)
    for (const name of ['CoreData.pak', 'Data.pak', 'Res.pak'])
      if (!existsSync(join(staging, 'Autoload', name))) throw new Error('引擎发行包缺少 ' + name)
    const cdn = new URL('../engine-res/', engineCdn + '/')
    const stable: StableResourceManifest = await resourceManifest(
      'stable.json',
      cdn,
      signal,
      stableManifest,
    )
    const manifest: EngineResourceManifest = await resourceManifest(
      stable.version + '/manifest-' + stable.client + '.json',
      cdn,
      signal,
      engineManifest,
    )
    const font = manifest.files.find(
      (file: FontAsset) => file.fs_path === 'Fonts/MiSans-Regular.ttf',
    )
    if (!font) throw new Error('Web 引擎清单缺少 MiSans-Regular.ttf')
    await download(cdn + 'assets/' + assetName(font), join(fonts, 'MiSans-Regular.ttf'), {
      signal,
      expectedSize: font.size,
    })
    if (existsSync(target)) rmSync(target, { recursive: true })
    renameSync(staging, target)
  } catch (error) {
    rmSync(staging, { recursive: true, force: true })
    throw error
  }
}

interface FontAsset {
  fs_path: string
  size: number
  uuid: string
  hash: string
  ext: string
}

interface StableResourceManifest {
  readonly version: string
  readonly client: string
}

interface EngineResourceManifest {
  readonly files: readonly FontAsset[]
}

const stableManifest: z.ZodType<StableResourceManifest> = z.object({
  version: z.string(),
  client: z.string(),
})
const fontAsset: z.ZodType<FontAsset> = z.object({
  fs_path: z.string(),
  size: z.number().int().nonnegative(),
  uuid: z.string(),
  hash: z.string(),
  ext: z.string(),
})
const engineManifest: z.ZodType<EngineResourceManifest> = z.object({ files: z.array(fontAsset) })

async function resourceManifest<T>(
  path: string,
  cdn: URL,
  signal: AbortSignal,
  schema: z.ZodType<T>,
): Promise<T> {
  const response = await fetch(cdn + path, { signal })
  if (!response.ok) throw new Error('下载 Web 引擎资源清单失败 HTTP ' + response.status)
  return schema.parse(await response.json())
}

/**
 * Runtime 固定读取 tapcode_dir 下的 scripts 和 assets，后者只能指向编译后的资源。
 * @need implementation: impl-maker-workspace-commands
 */
export function workspaceRuntimeRoot(project: string) {
  const root = join(project, '.maker/verification/runtime')
  mkdirSync(root, { recursive: true })
  for (const [name, output] of [
    ['scripts', 'scripts'],
    ['assets', 'built-assets'],
  ] as const) {
    const target = join(project, output)
    const link = join(root, name)
    mkdirSync(target, { recursive: true })
    if (!existsSync(link)) symlinkSync(target, link, 'junction')
    else if (realpathSync(link) !== realpathSync(target))
      throw new Error('运行时目录指向错误 ' + link)
  }
  return root
}

export function runtimePath(name: string) {
  return name.startsWith('built-assets/') ? 'assets/' + name.slice('built-assets/'.length) : name
}

/**
 * 路由只接受索引内的编码路径，文件来自当前工程的脚本、资源和引擎配置。
 * @need implementation: impl-maker-workspace-commands
 */
export function workspaceWebFiles(project: string) {
  const files = new Map<string, string>()
  for (const directory of ['scripts', 'built-assets', '.project']) {
    const root = join(project, directory)
    if (!existsSync(root)) continue
    for (const file of readdirSync(root, { recursive: true, withFileTypes: true })) {
      if (!file.isFile() || file.name.endsWith('.meta') || file.name.endsWith('.map')) continue
      const path = join(file.parentPath, file.name)
      if (realpathSync(path) !== path) throw new Error('预览资源必须是项目内实际文件 ' + path)
      const name = relative(project, path).split(sep).join('/')
      if (
        directory === '.project' &&
        ![
          '.project/project.json',
          '.project/settings.json',
          '.project/resources.json',
          '.project/i18n.json',
        ].includes(name)
      )
        continue
      files.set('/game/' + encodeURIComponent(runtimePath(name)), path)
    }
  }
  return files
}

// 官方 Web 宿主通过 preRun 装载本地文件。使用和桌面引擎相同的入口与目录参数。
export function workspacePlayer(source: string) {
  const start = source.indexOf('let gameLatest;')
  const end = source.indexOf('async function loadProjectInfo()', start)
  const boot = 'await loadProjectInfo();'
  if (start < 0 || end < 0 || !source.includes(boot))
    throw new Error('Web Runtime 启动接口已变化，请核对内置 Maker 版本')
  const engine = 'await load({base_url:"/web-runtime/engine/",tag:"stable"});bootstrapMode=false;}'
  const mount = [
    'const files=await fetchJson("/game/files");',
    'const assets=await Promise.all(files.map(async url=>{',
    'const r=await fetch(url);if(!r.ok)throw new Error("读取预览资源失败 "+url);',
    'return ["/project/"+decodeURIComponent(url.slice(6)),new Uint8Array(await r.arrayBuffer())]}));',
    'const host=window.Module ||= {};',
    'const config=await fetchJson("/game/project.json");host.arguments=[(config["entry@client"]||config.entry),"-tapcode_dir=/project",...(host.arguments||[])];',
    'host.preRun=[].concat(host.preRun||[],function(){const fs=window.Module.FS;',
    'for(const [path,data] of assets){fs.mkdirTree(path.slice(0,path.lastIndexOf("/")));fs.writeFile(path,data)}assets.length=0});',
    boot,
  ].join('')
  return (source.slice(0, start) + engine + source.slice(end)).replace(boot, mount)
}
