/**
 * Node ESM 命令入口。测试和工作区安装复用同一份包清单与发布函数。
 * @need implementation: impl-npm-publish
 */
import { NpmPackage, type NpmManifest } from './npm-package.ts'
export const platforms: readonly string[] = NpmPackage.platforms
export const manifest: NpmManifest = NpmPackage.manifest()
export const archive: string = NpmPackage.archive
export const npmReadme: () => string = NpmPackage.readme
export const publishOnce: (
  check: () => Promise<boolean>,
  accepted: () => boolean,
  upload: () => Promise<void>,
  wait?: () => Promise<void>,
) => Promise<string> = NpmPackage.publishOnce
export const requireOidc: (ok: boolean, log: string) => void = NpmPackage.requireOidc
if (import.meta.main) await NpmPackage.main()
