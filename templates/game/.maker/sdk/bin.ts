import { mkdirSync, writeFileSync } from 'node:fs'
import { MakerFacts } from './src/sdk/maker-facts.ts'
import { ApiReference } from './src/sdk/ApiReference.ts'
import { TypeScriptDeclarationSerializer } from './src/sdk/TypeScriptDeclarationSerializer.ts'

const reference = new ApiReference(MakerFacts.data)
mkdirSync('.maker/types/api', { recursive: true })
for (const [path, content] of await new TypeScriptDeclarationSerializer().serialize(
  MakerFacts.data,
))
  writeFileSync('.maker/types/' + path, content)
writeFileSync('.maker/types/maker-operators.d.ts', await reference.operators())
writeFileSync('docs/maker-api.md', reference.manual())
