#!/usr/bin/env node
/**
 * @need implementation: impl-npm-publish
 */
import { existsSync, readFileSync, readdirSync, realpathSync } from 'node:fs'
import { setSourceMapsSupport } from 'node:module'

import { z } from 'zod'
interface InstalledPackage {
  readonly version: string
  readonly optional: boolean
}
interface RootLock {
  readonly packages: RootPackages
}
interface RootPackages {
  readonly '': Declarations
}
interface Declarations {
  readonly dependencies: Map<string, string>
  readonly devDependencies: Map<string, string>
}
interface PackageLock {
  readonly packages: Map<string, InstalledPackage>
}
interface ProjectFlag {
  readonly maker: boolean
}
class InstallCheck {
  private constructor() {}
  private static readonly versions: z.ZodType<Map<string, string>> = z
    .record(z.string(), z.string())
    .default({})
    .transform(Object.entries<string>)
    .transform(
      (entries: readonly (readonly [string, string])[]): Map<string, string> => new Map(entries),
    )
  private static readonly declarations: z.ZodType<Declarations> = z.object({
    dependencies: InstallCheck.versions,
    devDependencies: InstallCheck.versions,
  })
  private static readonly installedSchema: z.ZodType<InstalledPackage> = z.object({
    version: z.string().default(''),
    optional: z.boolean().default(false),
  })
  private static readonly lockSchema: z.ZodType<PackageLock> = z.object({
    packages: z
      .record(z.string(), InstallCheck.installedSchema)
      .transform(Object.entries<InstalledPackage>)
      .transform(
        (
          entries: readonly (readonly [string, InstalledPackage])[],
        ): Map<string, InstalledPackage> => new Map(entries),
      ),
  })
  private static readonly rootSchema: z.ZodType<Declarations> = z
    .object({ packages: z.object({ '': InstallCheck.declarations }) })
    .transform(({ packages: { '': root } }: RootLock): Declarations => root)
  private static readonly projectSchema: z.ZodType<ProjectFlag> = z.object({
    maker: z.coerce.boolean(),
  })
  private static manifest(file: string): object {
    return z.looseObject({}).parse(JSON.parse(readFileSync(file, 'utf8')))
  }
  private static compare(
    declared: ReadonlyMap<string, string>,
    locked: ReadonlyMap<string, string>,
  ): void {
    for (const [name, version] of declared) {
      if (!locked.has(name) || locked.get(name) !== version)
        InstallCheck.fail(
          'package.json 与 package-lock.json 的依赖声明不一致 ' + name + '，请先同步锁文件',
        )
    }
    for (const name of locked.keys())
      if (!declared.has(name))
        InstallCheck.fail(
          'package.json 与 package-lock.json 的依赖声明不一致 ' + name + '，请先同步锁文件',
        )
  }

  private static fail(message: string): never {
    console.error(message + '。请运行 npm ci --include=dev')
    process.exit(1)
  }

  private static installedPackages(directory: string): string[] {
    const packages: string[] = []
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || entry.isFile()) continue
      const path: string = directory + '/' + entry.name
      if (entry.name.startsWith('@')) packages.push(...InstallCheck.installedPackages(path))
      else {
        packages.push(path)
        if (existsSync(path + '/node_modules'))
          packages.push(...InstallCheck.installedPackages(path + '/node_modules'))
      }
    }
    return packages
  }

  /**
   * @need implementation: impl-build-artifact-agents
   * @need implementation: impl-game-install
   */
  public static run(directory: string): void {
    if (!(
      process.argv.slice(2, 3).join('') !== 'init' &&
      (existsSync('node_modules/maker-ts') ||
        (existsSync('package.json') &&
          InstallCheck.projectSchema.parse(InstallCheck.manifest('package.json')).maker))
    ))
      return

    const cli: string = 'node_modules/maker-ts'
    if (!existsSync(cli) || realpathSync(cli) !== directory)
      InstallCheck.fail('请使用游戏工作区安装的 maker-ts')
    if (!existsSync('package-lock.json')) InstallCheck.fail('游戏工作区缺少 package-lock.json')
    const lock: object = InstallCheck.manifest('package-lock.json')
    const packages: ReadonlyMap<string, InstalledPackage> =
      InstallCheck.lockSchema.parse(lock).packages
    const project: Declarations = InstallCheck.declarations.parse(
      InstallCheck.manifest('package.json'),
    )
    const locked: Declarations = InstallCheck.rootSchema.parse(lock)
    InstallCheck.compare(project.dependencies, locked.dependencies)
    InstallCheck.compare(project.devDependencies, locked.devDependencies)
    InstallCheck.checkPackages(packages)
  }
  private static checkPackages(packages: ReadonlyMap<string, InstalledPackage>): void {
    const installed: Set<string> = new Set(InstallCheck.installedPackages('node_modules'))
    for (const path of installed) {
      const expected: z.ZodSafeParseResult<InstalledPackage> =
        InstallCheck.installedSchema.safeParse(packages.get(path))
      if (!expected.success) InstallCheck.fail('实际安装的 ' + path + ' 未登记在 package-lock.json')
      const file: string = path + '/package.json'
      if (!existsSync(file)) InstallCheck.fail(path + ' 缺少 package.json')
      const actual: string = InstallCheck.installedSchema.parse(InstallCheck.manifest(file)).version
      if (actual !== expected.data.version)
        InstallCheck.fail(path + ' 已安装 ' + actual + '，锁文件指定 ' + expected.data.version)
    }
    for (const [path, record] of packages) {
      if (path.startsWith('node_modules/') && !record.optional && !installed.has(path))
        InstallCheck.fail('缺少 ' + path + '，锁文件指定 ' + record.version)
    }
  }
}
InstallCheck.run(import.meta.dirname)
/**
 * @need implementation: impl-cli-error-stack
 */
setSourceMapsSupport(true, { nodeModules: true })
await import(['./', process.platform, '-', process.arch, '.mjs'].join(''))
