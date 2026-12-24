import { existsSync, readdirSync, realpathSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

/**
 * 路由只接受索引内的编码路径，文件来自当前工程的脚本、资源和引擎配置。
 * @need implementation: impl-maker-workspace-commands
 */
export function workspaceWebFiles(project: string) {
  const files = new Map<string, string>()
  for (const directory of ['build-artifacts/scripts', 'build-artifacts/assets', '.project']) {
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
      files.set('/game/' + encodeURIComponent(name), path)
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
    'const config=await fetchJson("/game/project.json");host.arguments=[(config["entry@client"]||config.entry).slice("build-artifacts/scripts/".length),"-tapcode_dir=/project/build-artifacts",...(host.arguments||[])];',
    'host.preRun=[].concat(host.preRun||[],function(){const fs=window.Module.FS;',
    'for(const [path,data] of assets){fs.mkdirTree(path.slice(0,path.lastIndexOf("/")));fs.writeFile(path,data)}assets.length=0});',
    boot,
  ].join('')
  return (source.slice(0, start) + engine + source.slice(end)).replace(boot, mount)
}
