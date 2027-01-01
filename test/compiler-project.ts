import { AuthorWorkspace } from './author-workspace.ts'

import { writeFileSync } from 'node:fs'

import { join } from 'node:path'

export class CompilerProject {
  private constructor() {}
  public static configure(root: string, module = 'main') {
    AuthorWorkspace.configuration(root)
    writeFileSync(
      join(root, '.project/project.json'),
      JSON.stringify({ version: '1.0.0', entry: module + '.lua' }),
    )
    const configPath = join(root, 'tsconfig.json')
    writeFileSync(
      configPath,
      JSON.stringify({
        compilerOptions: {
          target: 'ES2022',
          module: 'NodeNext',
          moduleResolution: 'NodeNext',
          strict: true,
          noEmit: true,
        },
        include: ['*.ts'],
      }),
    )
    return configPath
  }
}
