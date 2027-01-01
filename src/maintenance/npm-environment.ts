import project from '../../package.json' with { type: 'json' }

/**
 * npm 打包只在工具仓库内运行，构建补丁按需加载。
 * @need implementation: impl-npm-publish
 */
export class NpmEnvironment {
  private constructor() {}
  public static readonly manifest: typeof project = project
  public static entry(): string {
    const { 'maker-ts': entry }: typeof project.bin = project.bin
    return entry
  }
  public static locate(): URL {
    return new URL('../../', import.meta.url)
  }
  public static resolveNpm(): string {
    return import.meta.resolve('npm/package.json')
  }
  public static async buildVendor(): Promise<void> {
    await import('./build-maker.ts')
  }
}
