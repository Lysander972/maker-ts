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

class WebResourceError extends Error {
  private readonly label: string = 'WebResourceError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
interface DownloadOptions {
  signal: AbortSignal
  expectedSize: number
}
interface ResourceEntry {
  fs_path: string
}
interface FontAsset extends ResourceEntry {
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
  readonly files: readonly ResourceEntry[]
}

export class ValidationResources {
  private constructor() {}
  /**
   * @need implementation: impl-case-run
   */
  public static missingValidationResources(root: string): string[] {
    return [
      'Autoload/CoreData.pak',
      'Autoload/Data.pak',
      'Autoload/Res.pak',
      'Res/Fonts/MiSans-Regular.ttf',
    ].filter((file: string): boolean => !existsSync(join(root, file)))
  }

  private static validationResourcesReady(this: void, root: string): boolean {
    return ValidationResources.missingValidationResources(root).length === 0
  }

  /**
   * @need implementation: impl-maker-workspace-commands
   */

  public static native(executable: Option<string>): Option<string> {
    return executable.map(dirname).filter(ValidationResources.validationResourcesReady)
  }

  public static select(executable: Option<string>, web: string): string {
    const native: Option<string> = ValidationResources.native(executable)
    if (native.isSome()) return native.get()
    const directory: string = join(web, 'validation')
    return ValidationResources.validationResourcesReady(directory) ? directory : ''
  }

  /**
   * @need implementation: impl-maker-workspace-commands
   * @need implementation: impl-case-run
   */
  public static async installValidationResources(
    root: string,
    signal: AbortSignal,
    engineCdn: string,
    download: (url: string, path: string, options: DownloadOptions) => Promise<void>,
    assetName: (file: FontAsset) => string,
    extract: (directory: string) => Promise<void>,
  ): Promise<void> {
    const target: string = join(root, 'validation')
    if (ValidationResources.validationResourcesReady(target)) return
    const staging: string = join(root, 'validation-install')
    const fonts: string = join(staging, 'Res/Fonts')
    rmSync(staging, { recursive: true, force: true })
    mkdirSync(fonts, { recursive: true })
    try {
      await extract(staging)
      for (const name of ['CoreData.pak', 'Data.pak', 'Res.pak'])
        if (!existsSync(join(staging, 'Autoload', name)))
          throw new WebResourceError('引擎发行包缺少 ' + name)
      const cdn: URL = new URL('../engine-res/', engineCdn + '/')
      const stable: StableResourceManifest = await ValidationResources.resourceManifest(
        'stable.json',
        cdn,
        signal,
        ValidationResources.stableManifest,
      )
      const manifest: EngineResourceManifest = await ValidationResources.resourceManifest(
        stable.version + '/manifest-' + stable.client + '.json',
        cdn,
        signal,
        ValidationResources.engineManifest,
      )
      const entry: Option<ResourceEntry> = Option.fromUndefined(
        manifest.files.find(
          (file: ResourceEntry): boolean => file.fs_path === 'Fonts/MiSans-Regular.ttf',
        ),
      )
      if (entry.isNone()) throw new WebResourceError('Web 引擎清单缺少 MiSans-Regular.ttf')
      const font: FontAsset = ValidationResources.fontAsset.parse(entry.value)
      const url: URL = new URL('assets/' + assetName(font), cdn)
      await download(url.href, join(fonts, 'MiSans-Regular.ttf'), {
        signal,
        expectedSize: font.size,
      })
      if (existsSync(target)) rmSync(target, { recursive: true })
      renameSync(staging, target)
    } finally {
      rmSync(staging, { recursive: true, force: true })
    }
  }

  private static readonly stableManifest: z.ZodType<StableResourceManifest> = z.object({
    version: z.string(),
    client: z.string(),
  })
  private static readonly fontAsset: z.ZodType<FontAsset> = z.object({
    fs_path: z.string(),
    size: z.number().int().nonnegative(),
    uuid: z.string(),
    hash: z.string(),
    ext: z.string(),
  })
  private static readonly engineManifest: z.ZodType<EngineResourceManifest> = z.object({
    files: z.array(z.looseObject({ fs_path: z.string() })),
  })

  private static async resourceManifest<T>(
    path: string,
    cdn: URL,
    signal: AbortSignal,
    schema: z.ZodType<T>,
  ): Promise<T> {
    const response: Response = await fetch(new URL(path, cdn), { signal })
    if (!response.ok)
      throw new WebResourceError('下载 Web 引擎资源清单失败 HTTP ' + String(response.status))
    return schema.parse(await response.json())
  }

  /**
   * Runtime 固定读取 tapcode_dir 下的 scripts 和 assets，后者只能指向编译后的资源。
   * @need implementation: impl-maker-workspace-commands
   */
  public static workspaceRuntimeRoot(project: string): string {
    const root: string = join(project, '_build/verification/runtime')
    mkdirSync(root, { recursive: true })
    const outputs: readonly [string, string][] = [
      ['scripts', 'scripts'],
      ['assets', 'built-assets'],
    ]
    for (const [name, output] of outputs) {
      const target: string = join(project, output)
      const link: string = join(root, name)
      mkdirSync(target, { recursive: true })
      if (!existsSync(link)) symlinkSync(target, link, 'junction')
      else if (realpathSync(link) !== realpathSync(target))
        throw new WebResourceError('运行时目录指向错误 ' + link)
    }
    return root
  }

  public static runtimePath(name: string): string {
    return name.startsWith('built-assets/') ? 'assets/' + name.slice('built-assets/'.length) : name
  }

  /**
   * 路由只接受索引内的编码路径，文件来自当前工程的脚本、资源和引擎配置。
   * @need implementation: impl-maker-workspace-commands
   */
  public static workspaceWebFiles(project: string): Map<string, string> {
    const files: Map<string, string> = new Map<string, string>()
    for (const directory of ['scripts', 'built-assets', '.project']) {
      const root: string = join(project, directory)
      if (!existsSync(root)) continue
      for (const file of readdirSync(root, { recursive: true, withFileTypes: true })) {
        if (!file.isFile() || file.name.endsWith('.meta') || file.name.endsWith('.map')) continue
        const path: string = join(file.parentPath, file.name)
        if (realpathSync(path) !== path)
          throw new WebResourceError('预览资源必须是项目内实际文件 ' + path)
        const name: string = relative(project, path).split(sep).join('/')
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
        files.set('/game/' + encodeURIComponent(ValidationResources.runtimePath(name)), path)
      }
    }
    return files
  }

  // 官方 Web 宿主通过 preRun 装载本地文件。使用和桌面引擎相同的入口与目录参数。
  public static workspacePlayer(source: string): string {
    const start: number = source.indexOf('let gameLatest;')
    const end: number = source.indexOf('async function loadProjectInfo()', start)
    const boot: string = 'await loadProjectInfo();'
    if (start < 0 || end < 0 || !source.includes(boot))
      throw new WebResourceError('Web Runtime 启动接口已变化，请核对内置 Maker 版本')
    const engine: string =
      'await load({base_url:"/web-runtime/engine/",tag:"stable"});bootstrapMode=false;}'
    const mount: string = [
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
}
