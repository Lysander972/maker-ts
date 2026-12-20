import { AuthorWorkspace } from './author-workspace.ts'
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { Main } from '../src/bootstrap/main.ts'
import { ArchitectureCheckService } from '../src/inspection/ArchitectureCheck.ts'
import { ArchitectureModelFile } from '../src/infrastructure/ArchitectureModelFile.ts'
import { TypeScriptProject } from '../src/infrastructure/TypeScriptProject.ts'

// @need verification: verification-maker-c4-architecture
test('the C4 graph matches source ownership and actual TypeScript imports', async () => {
  const root = mkdtempSync(join(tmpdir(), 'maker-architecture-'))
  try {
    mkdirSync(join(root, 'architecture'), { recursive: true })
    mkdirSync(join(root, 'src/alpha'), { recursive: true })
    mkdirSync(join(root, 'src/beta'), { recursive: true })
    const model = (dependency: string) => `
specification { element system element container }
model {
  maker = system 'Fixture' {
    metadata { cliEntry 'bin/maker-tool.ts' }
    alpha = container 'Alpha' { metadata { sourcePath 'src/alpha' } }
    beta = container 'Beta' { metadata { sourcePath 'src/beta' } }
  }
  ${dependency}
}
views { view architecture { include * autoLayout LeftRight } }
`
    writeFileSync(
      join(root, 'tsconfig.json'),
      JSON.stringify({
        compilerOptions: {
          target: 'ES2022',
          module: 'NodeNext',
          moduleResolution: 'NodeNext',
          strict: true,
          noEmit: true,
          allowImportingTsExtensions: true,
        },
        include: ['src/**/*.ts'],
      }),
    )
    writeFileSync(
      join(root, 'package.json'),
      JSON.stringify({ bin: { 'maker-tool': 'bin/maker-tool.ts' } }),
    )
    writeFileSync(join(root, 'architecture/model.c4'), model("maker.alpha -> maker.beta 'uses'"))
    writeFileSync(join(root, 'src/alpha/main.ts'), 'export const alpha = 1')
    writeFileSync(join(root, 'src/beta/main.ts'), 'export const beta = 1')
    const service = new ArchitectureCheckService(
      new TypeScriptProject(),
      ArchitectureModelFile.source,
    )

    writeFileSync(
      join(root, 'package.json'),
      JSON.stringify({
        bin: {
          'maker-tool': 'bin/maker-tool.ts',
          'other-tool': 'bin/other.mjs',
        },
      }),
    )
    const multipleEntrypoints = await service.check(root)
    assert.ok(
      multipleEntrypoints.some((message) => message.includes('bin 必须只有 C4 声明的 CLI 入口')),
    )
    writeFileSync(
      join(root, 'package.json'),
      JSON.stringify({ bin: { 'maker-tool': 'bin/maker-tool.ts' } }),
    )

    const stale = await service.check(root)
    assert.ok(stale.some((message) => message.includes('声明了不存在的 TypeScript 导入边')))

    writeFileSync(
      join(root, 'src/alpha/main.ts'),
      "import { beta } from '../beta/main.ts'\nexport const alpha = beta",
    )
    assert.deepEqual(await service.check(root), [])

    writeFileSync(join(root, 'architecture/model.c4'), model(''))
    const missing = await service.check(root)
    assert.ok(
      missing.some((message) =>
        message.includes('TypeScript 导入边未在 architecture/model.c4 声明'),
      ),
    )

    mkdirSync(join(root, 'src/orphan'), { recursive: true })
    writeFileSync(join(root, 'src/orphan/main.ts'), 'export const orphan = 1')
    const unowned = await service.check(root)
    assert.ok(unowned.some((message) => message.includes('src/orphan/main.ts')))
  } finally {
    AuthorWorkspace.close(root)
  }
})

test('architecture is routed through the shared Main CLI dispatcher', async () => {
  assert.equal(await Main.run(['architecture']), 0)
})
