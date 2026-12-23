import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { z, type ZodSafeParseResult } from 'zod'
import type { ArchitectureModelSource } from '../inspection/ArchitectureCheck.ts'

interface PackageBinary {
  readonly 'maker-ts': string
}

interface PackageManifest {
  readonly bin: PackageBinary
}

/**
 * @need implementation: impl-maker-c4-architecture
 */
export class ArchitectureModelFile {
  private constructor() {}

  public static readonly source: ArchitectureModelSource = {
    read: (root: string): string => readFileSync(join(root, 'architecture/model.c4'), 'utf8'),
    matchesCliEntrypoint: (root: string, entrypoint: string): boolean => {
      const schema: z.ZodType<PackageManifest> = z.object({
        bin: z.object({ 'maker-ts': z.literal(entrypoint) }).strict(),
      })
      const manifest: ZodSafeParseResult<PackageManifest> = schema.safeParse(
        JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')),
      )
      return manifest.success
    },
  }
}
